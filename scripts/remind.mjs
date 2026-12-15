// Verschickt Erinnerungen per Web-Push. Läuft alle 5 Minuten als GitHub Action.
// Wichtig: Dieses Repository ist öffentlich, die Logs auch. Deshalb werden hier
// NIE Termin-Inhalte ausgegeben, nur Zahlen.
import webpush from 'web-push';
import fs from 'node:fs';

const URL_ = process.env.SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_KEY;
const VPRIV = process.env.VAPID_PRIVATE_KEY;
const VPUB = (fs.readFileSync(new URL('../config.js', import.meta.url), 'utf8').match(/vapidPublicKey:\s*'([^']+)'/) || [])[1];
if (!URL_ || !KEY || !VPRIV || !VPUB) { console.log('Nicht eingerichtet: Secrets fehlen.'); process.exit(0); }
webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'https://github.com', VPUB, VPRIV);

// Neue Schlüssel (sb_secret_…) nur als apikey senden, alte JWT-Schlüssel (eyJ…) zusätzlich als Bearer
const H = { apikey: KEY, 'Content-Type': 'application/json', ...(KEY.startsWith('eyJ') ? { Authorization: 'Bearer ' + KEY } : {}) };
const api = async (path, opt = {}) => {
  const r = await fetch(`${URL_}/rest/v1/${path}`, { ...opt, headers: { ...H, ...(opt.headers || {}) } });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  return r.status === 204 ? null : r.json().catch(() => null);
};

// Uhrzeit in Berlin
const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(p => [p.type, p.value]));
const today = `${parts.year}-${parts.month}-${parts.day}`;
const nowMin = (+parts.hour % 24) * 60 + +parts.minute;
const wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }, wd = wdMap[parts.weekday];
const mins = s => { if (!s) return null; const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const isoWeek = s => { const d = pd(s), day = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - day + 3); const y = d.getUTCFullYear(), w1 = new Date(Date.UTC(y, 0, 4)); return `${y}-W${String(1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getUTCDay() + 6) % 7)) / 7)).padStart(2, '0')}`; };

function occ(D, date) {
  const out = [], dayOf = pd(date).getUTCDay();
  for (const e of Object.values(D.events || {})) {
    if (!e || !e.d) continue;
    if (e.rep === 'weekly') {
      if (date < e.d || (e.until && date > e.until) || pd(e.d).getUTCDay() !== dayOf) continue;
      if ((e.skip || []).includes(date) || (e.pause || []).some(p => date >= p[0] && date <= p[1])) continue;
    } else if (e.d !== date) continue;
    out.push({ id: 'ev-' + e.id, t: e.t, s: e.s, remind: e.remind });
  }
  const T = (D.timetable || {}).current;
  if (T && T.showInCal && (!T.from || date >= T.from) && (!T.until || date <= T.until) && !(T.pause || []).some(p => date >= p[0] && date <= p[1]))
    for (const l of T.lectures || []) if (+l.wd === dayOf) out.push({ id: 'tt-' + l.id, t: l.t, s: l.s });
  for (const p of Object.values(D.plans || {})) for (const x of p.sessions || []) if (x.d === date && !x.done) out.push({ id: 'pl-' + p.id + x.id, t: `${p.subject}: ${x.topic}`, s: x.s });
  return out.sort((a, b) => (mins(a.s) ?? -1) - (mins(b.s) ?? -1));
}

const docs = await api('docs?select=owner,col,id,data&col=in.(events,plans,timetable,settings,recaps)');
const subs = await api('push_subs?select=endpoint,owner,sub');
const since = new Date(Date.now() - 3 * 864e5).toISOString();
const sent = new Set((await api(`notified?select=key&at=gte.${since}`)).map(r => r.key));
const byOwner = {};
for (const r of docs) ((byOwner[r.owner] ??= {})[r.col] ??= {})[r.id] = r.data;

let n = 0, gone = 0;
for (const owner of new Set(subs.map(s => s.owner))) {
  const D = byOwner[owner] || {}, set = (D.settings || {}).main || {}, lead = set.lead ?? 15;
  const msgs = [];
  const L = occ(D, today);
  for (const o of L) {
    const st = mins(o.s); if (st == null) continue;
    const before = o.remind == null ? lead : +o.remind; if (!before) continue;
    const diff = st - nowMin;
    if (diff <= before && diff > -2) msgs.push({ key: `${owner}|${o.id}|${today}|${o.s}`, title: o.t, body: diff > 0 ? `In ${diff} min · ${o.s} Uhr` : `Jetzt · ${o.s} Uhr`, tag: o.id, url: './' });
  }
  if (set.morning !== false && nowMin >= 7 * 60 && nowMin < 10 * 60) {
    const list = L.filter(o => o.s).slice(0, 5).map(o => `${o.s} ${o.t}`).join('\n');
    msgs.push({ key: `${owner}|morning|${today}`, title: L.length ? `Heute: ${L.length} Termin${L.length > 1 ? 'e' : ''}` : 'Heute ist nichts eingeplant', body: list || 'Genieß den freien Tag.', tag: 'morning', url: './' });
  }
  const wk = isoWeek(today);
  if (set.recapPush !== false && wd === 0 && nowMin >= 18 * 60 && !(D.recaps || {})[wk])
    msgs.push({ key: `${owner}|recap|${wk}`, title: 'Weekly Recap', body: 'Wie war deine Woche? Zwei Minuten zurückschauen, dann planen wir die nächste.', tag: 'recap', url: './?tab=recap' });

  for (const m of msgs) {
    if (sent.has(m.key)) continue;
    for (const s of subs.filter(x => x.owner === owner)) {
      try { await webpush.sendNotification(s.sub, JSON.stringify({ title: m.title, body: m.body, tag: m.tag, url: m.url }), { TTL: 3600 }); n++; }
      catch (e) { if (e.statusCode === 404 || e.statusCode === 410) { await api(`push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: 'DELETE' }); gone++; } else console.log('Push-Fehler', e.statusCode || ''); }
    }
    await api('notified', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates' }, body: JSON.stringify({ key: m.key }) });
  }
}
await api(`notified?at=lt.${new Date(Date.now() - 8 * 864e5).toISOString()}`, { method: 'DELETE' });
console.log(`Gesendet: ${n}, abgelaufene Geräte entfernt: ${gone}`);
