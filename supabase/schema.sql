-- Orga: Datenbank-Schema für Supabase. Einmal im SQL Editor ausführen.
-- Alle Daten gehören einem angemeldeten Nutzer. Row Level Security sorgt dafür,
-- dass niemand außer dir (und dem Server mit dem geheimen Schlüssel) sie lesen kann.

create extension if not exists pgcrypto;

-- Alle App-Daten als Dokumente: col = Sammlung (events, plans, modules, ...), id = Schlüssel
create table if not exists public.docs (
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  col text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (owner, col, id)
);
alter table public.docs enable row level security;
drop policy if exists "eigene Dokumente" on public.docs;
create policy "eigene Dokumente" on public.docs for all to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
alter table public.docs replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- Push-Abos der Geräte
create table if not exists public.push_subs (
  endpoint text primary key,
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sub jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "eigene Abos" on public.push_subs;
create policy "eigene Abos" on public.push_subs for all to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

-- Bereits verschickte Erinnerungen (nur für den Server, keine Policy = kein Zugriff aus dem Browser)
create table if not exists public.notified (
  key text primary key,
  at timestamptz not null default now()
);
alter table public.notified enable row level security;

-- Schlüssel für den Apple-Health-Kurzbefehl (gespeichert nur als Hash)
create table if not exists public.health_tokens (
  token_hash text primary key,
  owner uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.health_tokens enable row level security;

-- Neuen Health-Schlüssel erzeugen (alter wird ungültig). Nur für angemeldete Nutzer.
create or replace function public.new_health_token() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare t text;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet'; end if;
  t := encode(gen_random_bytes(24), 'hex');
  delete from health_tokens where owner = auth.uid();
  insert into health_tokens(token_hash, owner) values (encode(digest(t, 'sha256'), 'hex'), auth.uid());
  return t;
end $$;
revoke all on function public.new_health_token() from public, anon;
grant execute on function public.new_health_token() to authenticated;

-- Health-Werte vom Kurzbefehl annehmen. Aufruf: POST /rest/v1/rpc/ingest_health mit Header "apikey"
-- Body (alle Felder außer token optional): {"token":"...","sleep":7.2,"rhr":52,"hrv":64,"steps":8000,"vo2":48.5,"energy":520,"day":"2026-12-15"}
drop function if exists public.ingest_health(text, jsonb);
create or replace function public.ingest_health(token text, sleep text default null, rhr text default null, hrv text default null,
  steps text default null, vo2 text default null, energy text default null, weight text default null, day text default null) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare o uuid; d text; raw jsonb; clean jsonb := '{}'::jsonb; k text; v text;
begin
  select h.owner into o from health_tokens h where h.token_hash = encode(digest(token, 'sha256'), 'hex');
  if o is null then raise exception 'ungültiger Schlüssel'; end if;
  d := coalesce(nullif(day,''), to_char(now() at time zone 'Europe/Berlin', 'YYYY-MM-DD'));
  if d !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'ungültiges Datum'; end if;
  raw := jsonb_build_object('sleep',sleep,'rhr',rhr,'hrv',hrv,'steps',steps,'vo2',vo2,'energy',energy,'weight',weight);
  -- Zahlen säubern: Einheiten weg, "8.000" -> 8000, "7,2" -> 7.2
  foreach k in array array['sleep','rhr','hrv','steps','vo2','energy','weight'] loop
    v := trim(coalesce(raw->>k,''));
    v := regexp_replace(v, '[^0-9.,\-]', '', 'g');
    if v ~ '^\d{1,3}(\.\d{3})+(,\d+)?$' then v := replace(v, '.', ''); end if;
    v := replace(v, ',', '.');
    if v ~ '^-?\d+(\.\d+)?$' then clean := clean || jsonb_build_object(k, v::numeric); end if;
  end loop;
  insert into docs(owner, col, id, data) values (o, 'health', d, clean || jsonb_build_object('at', now()))
  on conflict (owner, col, id) do update set data = docs.data || excluded.data, updated_at = now();
  return 'ok ' || d || ' ' || (select string_agg(key, ',') from jsonb_object_keys(clean) key);
end $$;
revoke all on function public.ingest_health(text,text,text,text,text,text,text,text,text) from public;
grant execute on function public.ingest_health(text,text,text,text,text,text,text,text,text) to anon, authenticated;

-- Zugriffsrechte für die Data API ausdrücklich setzen
-- (nötig, wenn "Grant API access to new tables automatically" beim Anlegen aus war).
-- Was jeder Nutzer davon wirklich sieht, regelt weiterhin Row Level Security.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.docs, public.push_subs to authenticated;
grant all on public.docs, public.push_subs, public.notified, public.health_tokens to service_role;
