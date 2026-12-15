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

-- Zugriffsrechte für die Data API ausdrücklich setzen
-- (nötig, wenn "Grant API access to new tables automatically" beim Anlegen aus war).
-- Was jeder Nutzer davon wirklich sieht, regelt weiterhin Row Level Security.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.docs, public.push_subs to authenticated;
grant all on public.docs, public.push_subs, public.notified to service_role;
