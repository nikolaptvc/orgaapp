/* Orga – persönliche Planer-App. Enthält KEINE persönlichen Daten: alles liegt geschützt in Supabase (Login + Row Level Security). */
{
const CFG=window.ORGA_CONFIG||{};
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON={
uni:P('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>'),
lernen:P('<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-1 .2"/><path d="M20 4v14h-6a2 2 0 0 0-1 .3"/>'),
arbeit:P('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
gym:P('<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>'),
stadion:P('<ellipse cx="12" cy="9.5" rx="10" ry="4.5"/><ellipse cx="12" cy="9.5" rx="5" ry="2"/><path d="M2 9.5v5c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5v-5"/><path d="M6 13.4l-.8 4.3M10 14l-.4 4.9M14 14l.4 4.9M18 13.4l.8 4.3"/>'),
fussball:P('<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 3-1.5 4.5h-5L8 10.5z"/><path d="M12 3v4.5M16 10.5l4.5-1.5M14.5 15l2.5 4M9.5 15L7 19M8 10.5L3.5 9"/>'),
arzt:P('<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>'),
pruefung:P('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 11l2 2 4-4M9 17h6"/>'),
pendeln:P('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".5"/><circle cx="15" cy="14" r=".5"/>'),
auto:P('<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="13.5" r=".5"/><circle cx="16.5" cy="13.5" r=".5"/>'),
morgen:P('<circle cx="12" cy="13" r="4"/><path d="M12 3v3M4.2 6.2l2 2M19.8 6.2l-2 2M2 13h3M19 13h3M3 20h18"/>'),
essen:P('<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 7h3v11"/>'),
geburtstag:P('<path d="M4 21h16v-8H4zM4 16c2 1.5 4-1.5 6 0s4 1.5 6 0 2-1 4 0"/><path d="M12 13V9M12 6.5c-1-1 0-2.5 0-3.5 0 1 1 2.5 0 3.5z"/>'),
friseur:P('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L20 18M8.5 16.5L20 6"/>'),
herz:P('<path d="M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20z"/>'),
planung:P('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>'),
reise:P('<path d="M10 14l-7-3 1.5-1.5 8 1 4.5-4.5a2 2 0 0 1 3 3L15.5 13.5l1 8L15 23l-3-7-3 3v2l-1.5 1.5-1-3.5L3 18l1.5-1.5h2l3-3"/>'),
tennis:P('<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8"/>'),
padel:P('<path d="M14.5 3a6.5 6.5 0 0 1 0 13H13l-6 6-2.5-2.5 6-6v-1.5A6.5 6.5 0 0 1 14.5 3z"/><path d="M13 8h.01M16 8h.01M13 11h.01M16 11h.01"/>'),
laufen:P('<circle cx="14" cy="4.5" r="2"/><path d="M6 21l3.5-6 3 2.5V22M9.5 15l1.5-6 4 3.5 3.5-1M11 9l-3.5 1.5L6 14"/>'),
schwimmen:P('<circle cx="17" cy="6.5" r="2"/><path d="M2 17c1.7 1.2 3.3 1.2 5 0s3.3-1.2 5 0 3.3 1.2 5 0 3.3-1.2 5 0M2 21c1.7 1.2 3.3 1.2 5 0s3.3-1.2 5 0 3.3 1.2 5 0 3.3-1.2 5 0M5 13.5l5.5-5 2.5 3"/>'),
kino:P('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 7l3-4M9 7l3-4M15 7l3-4"/><path d="M10 11v5l4-2.5z"/>'),
konzert:P('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
party:P('<path d="M4 21l4-12 7 7z"/><path d="M8 9l7 7"/><path d="M14 3v2M19 4l-1.5 1.5M21 9h-2M17 11l2 1"/>'),
bar:P('<path d="M5 4h14l-7 8z"/><path d="M12 12v8M8 20h8"/>'),
kaffee:P('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>'),
freunde:P('<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 14.5c.9-.4 1.9-.5 3-.5 2.8 0 5 2 5 5"/>'),
familie:P('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 18s-3-1.8-3-3.8a1.5 1.5 0 0 1 3-.7 1.5 1.5 0 0 1 3 .7c0 2-3 3.8-3 3.8z"/>'),
einkaufen:P('<path d="M3 4h2l2.5 11h11L21 7H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>'),
wandern:P('<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="5" r="2"/>'),
fahrrad:P('<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9 9h6l3.5 7.5M9 9l3 7.5 3-7.5M8 6h3M15 9l-1-3h2.5"/>'),
yoga:P('<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M5 10l7 2 7-2M7 20l5-7 5 7M4 20h16"/>'),
lesen:P('<path d="M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1z"/><path d="M12 6v14"/>'),
gaming:P('<path d="M7 8h10a5 5 0 0 1 4.8 6.4l-.8 2.8a2.3 2.3 0 0 1-4 .8L15 16H9l-2 2a2.3 2.3 0 0 1-4-.8l-.8-2.8A5 5 0 0 1 7 8z"/><path d="M7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01"/>'),
museum:P('<path d="M3 9l9-5 9 5"/><path d="M4 9h16M6 9v9M10 9v9M14 9v9M18 9v9M3 20h18"/>'),
spazieren:P('<path d="M12 22V12M8 13l4-4 4 4M7 9.5a5 5 0 1 1 10 0c0 2-1.5 3-1.5 3h-7S7 11.5 7 9.5z"/>'),
haushalt:P('<path d="M14 3l-4 9"/><path d="M8 12h8l2 9H6z"/><path d="M10 16v5M14 16v5"/>'),
behoerde:P('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>'),
telefon:P('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
feier:P('<path d="M12 2l2.6 6.3 6.4.5-4.9 4.2 1.5 6.5L12 16l-5.6 3.5 1.5-6.5L3 8.8l6.4-.5z"/>'),
sonst:P('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>')};
const CAT={uni:['Uni','#6b88a8'],lernen:['Lernen','#8a3b5c'],arbeit:['Arbeit','#2e4a6b'],gym:['Gym','#d0714f'],fussball:['Fußball','#6f9a4a'],stadion:['Stadion','#c03a44'],tennis:['Tennis','#b8a22a'],padel:['Padel','#2f9a8a'],laufen:['Laufen','#5b6fd6'],schwimmen:['Schwimmen','#2b8fd0'],arzt:['Arzt','#3f8f9b'],pruefung:['Prüfung','#b53b3b'],pendeln:['Pendeln','#8d939c'],auto:['Auto','#8d939c'],morgen:['Morgenroutine','#e8877f'],essen:['Essen','#c99a2e'],geburtstag:['Geburtstag','#d9a72e'],friseur:['Friseur','#7a6bb0'],herz:['Partner/in','#d4577a'],planung:['Planung','#2e4a6b'],reise:['Reise','#4b7bbf'],kino:['Kino','#7a4fb0'],konzert:['Konzert','#b04f8a'],party:['Party','#d0507a'],bar:['Bar','#c0802e'],kaffee:['Kaffee','#8a5a3b'],freunde:['Freunde','#e08a3a'],familie:['Familie','#c9693a'],einkaufen:['Einkaufen','#3f8f6a'],wandern:['Wandern','#5a7d3a'],fahrrad:['Fahrrad','#2f7f9a'],yoga:['Yoga','#9a6fc0'],lesen:['Lesen','#6a5a9a'],gaming:['Gaming','#4a5fc0'],museum:['Museum','#8a7a5a'],spazieren:['Spazieren','#5f9a6f'],haushalt:['Haushalt','#6f8090'],behoerde:['Behörde/Bank','#55606e'],telefon:['Call','#3a8fb0'],feier:['Feiertag','#d0a02e'],sonst:['Sonstiges','#7d818a']};
const KW=[[/arzt|doktor|zahn|praxis|physio|ortho/i,'arzt'],[/tennis/i,'tennis'],[/padel/i,'padel'],[/laufen|joggen|\blauf\b|\brun\b|halbmarathon|marathon/i,'laufen'],[/schwimm/i,'schwimmen'],[/allianz|arena|stadion|\bfcb\b|\baa$|heimspiel|ausw(ä|ae)rtsspiel|bayern/i,'stadion'],[/fu(ß|ss)ball|training|spiel\b/i,'fussball'],[/gym|fitness|kraft/i,'gym'],[/prüfung|klausur/i,'pruefung'],[/lernen|\bbib\b|bibliothek|lernplan/i,'lernen'],[/uni\b|vorlesung|mathe|tutorium|übung|seminar/i,'uni'],[/arbeit|werkstudent|vorstellungsgespr|meeting/i,'arbeit'],[/geburtstag|bday/i,'geburtstag'],[/friseur|barber/i,'friseur'],[/pendeln|öffis|s-bahn|bahn\b/i,'pendeln'],[/\bauto\b|fahrt/i,'auto'],[/morgenroutine/i,'morgen'],[/essen|dinner|mittag|frühstück|restaurant/i,'essen'],[/jahrestag|date\b/i,'herz'],[/wochenplanung|recap|planung/i,'planung'],[/flug|flughafen|urlaub|reise/i,'reise'],[/kino|film|cinema|imax/i,'kino'],[/konzert|festival|gig\b/i,'konzert'],[/party|feiern|club\b|disco|geburtstagsfeier/i,'party'],[/\bbar\b|drinks|cocktail|bier|wein|kneipe/i,'bar'],[/kaffee|caf(é|e)\b|coffee|brunch/i,'kaffee'],[/freunde|treffen|kumpel|jungs|mädels/i,'freunde'],[/familie|eltern|mama|papa|oma|opa|bruder|schwester/i,'familie'],[/einkauf|shopping|supermarkt|rewe|edeka|aldi|lidl|dm\b/i,'einkaufen'],[/wander|hütte|bergtour/i,'wandern'],[/fahrrad|\brad\b|radtour|bike/i,'fahrrad'],[/yoga|pilates|stretching|meditation/i,'yoga'],[/lesen|buch|bibliothek/i,'lesen'],[/gaming|zocken|playstation|ps5|xbox|switch|fifa/i,'gaming'],[/museum|ausstellung|galerie/i,'museum'],[/spazier/i,'spazieren'],[/putzen|haushalt|wäsche|aufräumen/i,'haushalt'],[/\bamt\b|behörde|bürgerbüro|bank|steuer|versicherung/i,'behoerde'],[/telefon|anruf|call\b|zoom|teams/i,'telefon'],[/feiertag|weihnacht|silvester|ostern/i,'feier']];
const userKW=()=>String(S.settings.keywords||'').split('\n').map(l=>l.split('=')).filter(x=>x.length===2&&x[0].trim()&&CAT[x[1].trim()]).map(([w,c])=>[w.trim().toLowerCase(),c.trim()]);
const guess=t=>{const l=String(t).toLowerCase();for(const[w,c]of userKW())if(l.includes(w))return c;for(const[r,c]of KW)if(r.test(t))return c;return'sonst'};
const cat=c=>CAT[c]?c:'sonst';
const SPORTS=['gym','fussball','tennis','padel','laufen','schwimmen'];
const DN=['So','Mo','Di','Mi','Do','Fr','Sa'],MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const mon=d=>add(d,-((d.getDay()+6)%7));
const mins=s=>{if(!s)return null;const[h,m]=s.split(':').map(Number);return h*60+m};
const minToS=m=>`${pad(Math.floor(m/60))}:${pad(m%60)}`;
const dur=(a,b)=>{const m=mins(b)-mins(a);if(!(m>0))return'';return m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?' '+m%60+' min':''}`};
const isoWeek=d=>{const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+3-((d.getDay()+6)%7));const w1=new Date(t.getFullYear(),0,4);return[t.getFullYear(),1+Math.round(((t-w1)/864e5-3+((w1.getDay()+6)%7))/7)]};
const wkId=d=>{const[y,w]=isoWeek(d);return`${y}-W${pad(w)}`};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const TODAY=()=>ds(new Date());


/* Sammlungen in der Datenbank (Tabelle docs: col, id, data) */
const COLS={events:'events',plans:'plans',checks:'checks',recaps:'recaps',modules:'modules',timetable:'ttc',settings:'settingsc'};
let S={tab:'kal',zoom:'tag',usub:'lern',world:null,jump:null,cur:TODAY(),rate:0,user:null,events:{},plans:{},checks:{},recaps:{},modules:{},ttc:{},settingsc:{},tt:null,settings:{}};
try{const z=localStorage.getItem('orga.zoom');if(z)S.zoom=z;const t=localStorage.getItem('orga.tab');if(t)S.tab=t;const u=localStorage.getItem('orga.usub');if(u)S.usub=u;S.world=localStorage.getItem('orga.world')}catch(e){}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};

if(!CFG.supabaseUrl||!CFG.supabaseKey||!window.supabase){$('#main').innerHTML='<div class="auth"><h1>Orga</h1><p class="lead">Die App ist noch nicht eingerichtet: In <code>config.js</code> fehlen die Supabase-Daten.</p></div>';throw new Error('config fehlt')}
const sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'orga-auth'}});

function derive(){S.tt=S.ttc.current||null;S.settings=S.settingsc.main||{};applyTheme(S.settings.theme,S.settings.mode)}
function applyRow(r,del){const k=COLS[r.col];if(!k)return;if(del){delete S[k][r.id]}else{S[k][r.id]={...r.data,id:r.data?.id||r.id}}}
async function loadAll(){
  const {data,error}=await sb.from('docs').select('col,id,data');
  if(error){$('#st').textContent='Laden fehlgeschlagen: '+error.message;return}
  for(const k of Object.values(COLS))S[k]={};
  for(const r of data)applyRow(r);
  derive();$('#st').textContent='';render();
}
let chan=null;
function live(){
  if(chan)sb.removeChannel(chan);
  chan=sb.channel('docs-'+S.user.id).on('postgres_changes',{event:'*',schema:'public',table:'docs',filter:'owner=eq.'+S.user.id},p=>{
    if(p.eventType==='DELETE')applyRow(p.old,true);else applyRow(p.new);
    derive();if(!$('#sheet').classList.contains('open'))render();
  }).subscribe();
}
async function write(col,id,data){
  const {error}=await sb.from('docs').upsert({owner:S.user.id,col,id,data,updated_at:new Date().toISOString()});
  if(error){toast('Speichern fehlgeschlagen');return false}
  applyRow({col,id,data});derive();return true;
}
async function del(col,id){const {error}=await sb.from('docs').delete().match({owner:S.user.id,col,id});if(error){toast('Löschen fehlgeschlagen');return false}applyRow({col,id},true);derive();return true}

/* ---------- Kalender ---------- */
function occ(date){
  const d=pd(date),out=[];
  for(const e of Object.values(S.events)){
    if(!e||!e.d)continue;
    if(e.rep==='weekly'){
      if(date<e.d||(e.until&&date>e.until)||pd(e.d).getDay()!==d.getDay())continue;
      if((e.skip||[]).includes(date))continue;
      if((e.pause||[]).some(p=>date>=p[0]&&date<=p[1]))continue;
    }else if(e.d!==date)continue;
    out.push({id:e.id,t:e.t,c:cat(e.c||guess(e.t)),s:e.s,e:e.e,note:e.note,rep:e.rep,src:'ev'});
  }
  const T=S.tt;
  if(T&&T.showInCal&&(!T.from||date>=T.from)&&(!T.until||date<=T.until)&&!(T.pause||[]).some(p=>date>=p[0]&&date<=p[1]))
    for(const l of T.lectures||[])if(+l.wd===d.getDay())out.push({id:'tt-'+l.id,t:'Uni · '+l.t,c:'uni',s:l.s,e:l.e,src:'tt'});
  for(const p of Object.values(S.plans))for(const x of p.sessions||[])if(x.d===date){const li=x.lv?(p.levels||[]).findIndex(l=>l.id===x.lv):-1;out.push({id:p.id+':'+x.id,t:`${p.subject} · ${li>=0?'Level '+(li+1)+' · ':''}${x.topic}`,c:'lernen',s:x.s,e:x.e,src:'plan',done:!!x.done,col:p.color})}
  out.sort((a,b)=>(mins(a.s)??-1)-(mins(b.s)??-1));
  const ck=S.checks[date]||{};
  for(const o of out)if(o.src!=='plan')o.done=!!ck[o.id];
  return out;
}
const dot=(c,sz)=>`<i style="background:${CAT[c][1]}">${ICON[c].replace(/width="22" height="22"/,`width="${sz||14}" height="${sz||14}"`)}</i>`;
const CHK=P('<path d="M5 12l5 5 9-10"/>').replace('stroke-width="2"','stroke-width="3"').replace(/22/g,'14');

function vTag(){
  const cur=pd(S.cur),m=mon(cur),t=TODAY();
  let h=`<div class="strip">`;
  for(let i=0;i<7;i++){const d=add(m,i),k=ds(d);h+=`<button data-day="${k}" class="${k===S.cur?'on':''} ${k===t?'today':''}" aria-label="${DN[d.getDay()]} ${d.getDate()}."><small>${DN[d.getDay()]}</small><strong>${d.getDate()}</strong>${occ(k).length?'<i></i>':''}</button>`}
  h+=`</div><div class="chips">${chips()}</div>`;
  const L=occ(S.cur);
  if(!L.length)return h+`<div class="panel"><p class="empty">Nichts geplant. Tipp auf + oder sag Claude, was ansteht.</p></div>`;
  h+=`<div class="panel tl">`;let last=null;
  for(const o of L){
    const st=mins(o.s),en=mins(o.e);
    if(last!=null&&st!=null&&st-last>=60)h+=`<div class="gap">${dur(minToS(last),o.s)} frei</div>`;
    const col=o.col||CAT[o.c][1],hgt=Math.max(56,Math.min(120,((en??st+30)-(st??0))*0.9||56));
    h+=`<div class="row ${o.done?'done':''}"><div class="t">${esc(o.s||'ganztags')}</div><div class="pill" data-open="${esc(o.id)}" data-src="${o.src}" style="background:${col};height:${o.s?hgt:56}px;cursor:pointer">${ICON[o.c]}</div><div class="info" data-open="${esc(o.id)}" data-src="${o.src}" role="button" tabindex="0"><small>${o.s?esc(o.s)+(o.e?' – '+esc(o.e)+` (${dur(o.s,o.e)})`:''):'ganztags'}</small><b>${esc(o.t)}</b>${o.src==='ev'?'<small class="edh">Tippen zum Bearbeiten oder Löschen</small>':''}</div><button class="chk" style="color:${col}" data-chk="${esc(o.id)}" data-src="${o.src}" aria-label="Erledigt"><span>${CHK}</span></button></div>`;
    last=en??st;
  }
  return h+`</div>`;
}
function chips(){
  const out=[],m=mon(pd(S.cur));
  const ex=Object.values(S.plans).filter(p=>p.exam&&p.exam>=TODAY()).sort((a,b)=>a.exam<b.exam?-1:1)[0];
  if(ex){const n=Math.round((pd(ex.exam)-pd(TODAY()))/864e5);out.push(`<div class="chip"><div class="ic" style="color:${CAT.pruefung[1]}"><b>${n}</b></div>Tage bis ${esc(ex.subject)}</div>`)}
  const lern=occ(S.cur).filter(o=>o.src==='plan');
  if(lern.length)out.push(`<div class="chip"><div class="ic" style="color:${CAT.lernen[1]}">${ICON.lernen}</div>${lern.length} Lerneinheit${lern.length>1?'en':''}</div>`);
  if(pd(S.cur).getDay()===0&&!S.recaps[wkId(pd(S.cur))])out.push(`<button class="chip" data-tab="recap" data-rgo="${wkId(pd(S.cur))}"><div class="ic" style="color:${CAT.planung[1]}">${ICON.planung}</div>Weekly Recap</button>`);
  return out.join('');
}
function vWoche(){
  const m=mon(pd(S.cur)),t=TODAY();let h=`<div class="wg">`;
  for(let i=0;i<7;i++){const d=add(m,i),k=ds(d),L=occ(k);
    h+=`<div class="wc ${k===t?'today':''}"><button class="wh" data-goday="${k}"><small>${DN[d.getDay()]}</small><b>${d.getDate()}</b></button>${L.length?L.map(o=>`<button class="we ${o.done?'done':''}" style="--c:${o.col||CAT[o.c][1]}" ${o.src==='ev'?`data-open="${esc(o.id)}" data-src="ev" data-date="${k}"`:`data-goday="${k}"`} aria-label="${esc(o.t)} ${esc(o.s||'')}"><span class="wi">${ICON[o.c].replace(/width="22" height="22"/,'width="15" height="15"')}</span>${o.s?`<em>${esc(o.s)}</em>`:''}<span class="wt" lang="de">${esc(o.t.split(' · ').pop())}</span></button>`).join(''):'<span class="wfree">frei</span>'}</div>`}
  return h+`</div>`;
}
function vMonat(){
  const c=pd(S.cur),f=new Date(c.getFullYear(),c.getMonth(),1),st=mon(f),t=TODAY();
  let h=`<div class="mg">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<div class="h">${x}</div>`).join('')}`;
  for(let i=0;i<42;i++){const d=add(st,i),k=ds(d);if(i===35&&d.getMonth()!==c.getMonth())break;const L=occ(k),U=[...new Set(L.map(o=>o.c))];
    h+=`<button class="mc ${d.getMonth()!==c.getMonth()?'out':''} ${k===t?'today':''}" data-goday="${k}" aria-label="${d.getDate()}. ${MN[d.getMonth()]}, ${L.length} Termine"><b>${d.getDate()}</b><span class="dots">${U.slice(0,3).map(x=>dot(x,11)).join('')}</span>${U.length>3?`<span class="more">+${U.length-3}</span>`:''}</button>`}
  return h+`</div>`;
}
function vJahr(){
  const y=pd(S.cur).getFullYear(),t=new Date();let h=`<div class="yr">`;
  for(let mo=0;mo<12;mo++){const f=new Date(y,mo,1),off=(f.getDay()+6)%7,n=new Date(y,mo+1,0).getDate();
    let g='';for(let i=0;i<off;i++)g+='<span class="e"></span>';
    for(let d=1;d<=n;d++){const L=occ(ds(new Date(y,mo,d)));const ex=L.some(o=>o.c==='pruefung');g+=`<span class="${ex?'x':L.length>4?'l3':L.length>2?'l2':L.length?'l1':''}"></span>`}
    h+=`<button class="ym ${y===t.getFullYear()&&mo===t.getMonth()?'cur':''}" data-gomonth="${y}-${pad(mo+1)}-01"><b>${MN[mo]}</b><div class="g">${g}</div></button>`}
  return h+`</div><p class="meta" style="margin-top:10px">Je kräftiger, desto voller der Tag. Blau markiert Prüfungen.</p>`;
}
function vKal(){
  const c=pd(S.cur),[,ww]=isoWeek(c);
  const title=S.zoom==='jahr'?`<span>${c.getFullYear()}</span>`:`${MN[c.getMonth()]} <span>${c.getFullYear()}</span>`;
  const lbl={tag:`${DN[c.getDay()]}, ${c.getDate()}. ${MN[c.getMonth()]}`,woche:`KW ${ww}`,monat:MN[c.getMonth()],jahr:String(c.getFullYear())}[S.zoom];
  const nm=S.settings.name;
  return `<header><div><h1>${title}</h1><p class="sub">${nm?'Hallo '+esc(nm):'&nbsp;'}</p></div>${avatarBtn()}</header>
  <div class="seg" role="group" aria-label="Zoom">${['tag','woche','monat','jahr'].map(z=>`<button data-zoom="${z}" aria-pressed="${S.zoom===z}">${z[0].toUpperCase()+z.slice(1)}</button>`).join('')}</div>
  <div class="nav"><button data-step="-1" aria-label="Zurück">‹</button><b>${lbl}</b><button data-step="1" aria-label="Weiter">›</button></div>`+({tag:vTag,woche:vWoche,monat:vMonat,jahr:vJahr}[S.zoom]||vTag)();
}

const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function avatarBtn(){const a=S.settings.avatar,nm=S.settings.name;return `<button class="avatar" data-settings aria-label="Einstellungen">${okImg(a)?`<img src="${a}" alt="">`:esc((nm||'?')[0].toUpperCase())}</button>`}
const top=(t,sub)=>`<header class="th"><div><h2>${t}</h2>${sub?`<p class="sub">${sub}</p>`:''}</div>${avatarBtn()}</header>`;
/* ---------- Uni ---------- */
const GRADES=['1,0','1,3','1,7','2,0','2,3','2,7','3,0','3,3','3,7','4,0','5,0'];
const g2n=g=>g?+String(g).replace(',','.'):null,n2g=n=>n==null?'':n.toFixed(1).replace('.',',');
function vUni(){
  const subs=[['lern','Lernpläne'],['plan','Stundenplan'],['noten','Noten']];
  const st=S.settings;
  return top('Uni',st.studyName?esc(st.studyName)+(st.uniName?' · '+esc(st.uniName):''):'')+`<div class="seg s3" role="group" aria-label="Bereich">${subs.map(([k,l])=>`<button data-usub="${k}" aria-pressed="${S.usub===k}">${l}</button>`).join('')}</div>`+({lern:vLern,plan:vPlan,noten:vNoten}[S.usub]||vLern)();
}
function vLern(){
  const ps=Object.values(S.plans).sort((a,b)=>(a.exam||'9')<(b.exam||'9')?-1:1);
  let h=`<p class="lead">Claude erstellt und pflegt diese Pläne. Jedes Fach ist eine Welt, jedes Kapitel ein Level. Sag im Chat, was sich ändert.</p>`;
  if(!ps.length)return h+`<div class="panel"><p class="empty">Noch keine Lernpläne.</p></div>`;
  if(!S.plans[S.world])S.world=ps[0].id;
  h+=`<div class="wsel">${ps.map(p=>{const L=p.levels||[],dn=L.filter(lvDone).length;return `<button data-world="${esc(p.id)}" aria-pressed="${S.world===p.id}" style="--wc:${p.color||CAT.lernen[1]}"><b>${esc(p.subject)}</b><small>${L.length?dn+'/'+L.length+' Level':'noch leer'}</small></button>`}).join('')}</div>`;
  const p=S.plans[S.world];
  {
    const se=(p.sessions||[]).slice().sort((a,b)=>(a.d+(a.s||''))<(b.d+(b.s||''))?-1:1),dn=se.filter(x=>x.done).length,col=p.color||CAT.lernen[1];
    const up=se.filter(x=>!x.done&&x.d>=TODAY()).slice(0,3);
    if((p.levels||[]).length)h+=vWorld(p);
    h+=`<article class="plan"><header><div><h3>${esc(p.subject)}</h3><div class="meta">${p.exam?'Prüfung am '+pd(p.exam).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'long'}):'Prüfungstermin noch offen'}</div></div></header>
    <div class="meta">${dn} von ${se.length} Lerneinheiten erledigt${p.note?' · '+esc(p.note):''}</div>`;
    if(!(p.levels||[]).length)h+=`<div class="miss">Hier entsteht deine Lernwelt: Sobald Claude die Kapitel kennt, wird jedes Kapitel ein Level, und am Ende wartet die Prüfung.</div>`;
    if(up.length)h+=`<div style="margin-top:12px">${up.map(x=>ses(p,x,col)).join('')}</div>`;
    if(se.length>up.length)h+=`<details><summary>Alle ${se.length} Einheiten</summary>${se.map(x=>ses(p,x,col)).join('')}</details>`;
    h+=`</article>`;
  }
  return h;
}
const ses=(p,x,col)=>`<div class="ses ${x.done?'done':''}"><button class="chk" style="color:${col}" data-chk="${esc(p.id+':'+x.id)}" data-src="plan" aria-label="Erledigt"><span>${CHK}</span></button><div><b>${esc(x.topic)}</b><small>${pd(x.d).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'})}${x.s?' · '+esc(x.s)+(x.e?'–'+esc(x.e):''):''}</small></div></div>`;
/* ---------- Lernwelt: jedes Fach ist eine Welt, jedes Kapitel ein Level ---------- */
const PIX=(()=>{const G=['....HHHHH....','...HHHHHHH...','..HHHHHHHHH..','..HHSSSSSHH..','..HSSESSESH..','..HSSSSSSSs..','...BSSnSSB...','...BBSmSBB...','....BBBBB....','..WWWWWWWWW..','.WWWWWWWWWWW.','.WWwWWWWWwWW.','.SW.WWWWW.WS.','...UUUUUUU...','...UUU.UUU...','...SS...SS...','...KK...KK...','...KK...KK...','..OOO...OOO..'],C={H:'#2a1c16',S:'#d9a27c',s:'#b9845f',E:'#1b1b1b',B:'#3a2a22',n:'#c08a66',m:'#8a4b3c',W:'#f6f6f4',w:'#d5d9df',U:'#2563c9',K:'#ffffff',O:'#e8e2d4'};
  let r='';G.forEach((row,y)=>[...row].forEach((c,x)=>{if(C[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${C[c]}"/>`}));
  return `<svg viewBox="0 0 13 19" width="48" height="70" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`})();
const DECO={ebau:['Ω','pn','µF','Uᴰ','β','⏚'],westr:['∿','φ','Z','jω','cos φ','Û'],mathe1:['∑','∫','π','√','∞','ℂ']};
const wr=l=>{const f=pd(l.from),t=l.to?pd(l.to):null,m=d=>d.toLocaleDateString('de-DE',{month:'short'});if(!t)return f.getDate()+'. '+m(f);return f.getMonth()===t.getMonth()?`${f.getDate()}.–${t.getDate()}. ${m(t)}`:`${f.getDate()}. ${m(f)} – ${t.getDate()}. ${m(t)}`};
const lvDone=l=>!!l.done||(l.items?.length>0&&l.items.every(i=>i.done));
const lvCur=p=>{const L=p.levels||[];const i=L.findIndex(l=>!lvDone(l));return i<0?L.length:i};
const lvPos=(i,n)=>({x:50+34*Math.sin(i*1.15),y:(n-i)*130+150});
function vWorld(p){
  const L=p.levels||[],n=L.length,col=p.color||CAT.lernen[1],cur=lvCur(p),H=(n+1)*130+90;
  const pts=L.map((_,i)=>lvPos(i,n)),boss={x:50,y:64};
  const all=[...pts,boss];let d='';
  all.forEach((q,i)=>{if(!i){d=`M${q.x*3.4} ${q.y}`;return}const a=all[i-1],my=(a.y+q.y)/2;d+=` C${a.x*3.4} ${my} ${q.x*3.4} ${my} ${q.x*3.4} ${q.y}`});
  const dec=DECO[p.id]||['★','✦','✧'];let deco='';
  for(let k=0;k<Math.ceil(H/70);k++){const s=dec[k%dec.length],x=(k*137)%300+20,y=40+k*70;deco+=`<text x="${x}" y="${y}" font-size="${18+(k*7)%14}" fill="${col}" opacity=".13" font-weight="700">${esc(s)}</text>`}
  const doneN=L.filter(lvDone).length,days=p.exam?Math.round((pd(p.exam)-pd(TODAY()))/864e5):null;
  const jp=S.jump&&S.jump.pid===p.id?S.jump.from:null,heroAt=jp!=null?jp:Math.min(cur,n);
  const hp=heroAt>=n?boss:pts[heroAt];
    let h=`<div class="world" id="world" style="--wc:${col}"><div class="wmap" style="height:${H}px">
  <svg viewBox="0 0 340 ${H}" preserveAspectRatio="none" aria-hidden="true">${deco}<path d="${d}" fill="none" stroke="${col}" stroke-opacity=".25" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  L.forEach((l,i)=>{const q=pts[i],st=lvDone(l)?'ok':i===cur?'now':'lock',left=q.x>50;
    h+=`<button class="lv ${st}" style="left:${q.x}%;top:${q.y}px" data-lv="${esc(p.id+'|'+l.id)}" aria-label="Level ${i+1}: ${esc(l.title)}">${st==='ok'?'★':i+1}</button>
    <div class="lvl ${left?'l':'r'}" style="${left?'right:'+(100-q.x+9):'left:'+(q.x+9)}%;top:${q.y}px"><small>Level ${i+1}${l.from?' · '+wr(l):''}</small><b>${esc(l.title)}</b></div>`});
  h+=`<button class="boss ${cur>=n&&n?'ready':''}" style="left:${boss.x}%;top:${boss.y}px" data-lvboss="${esc(p.id)}">${ICON.pruefung}<span>${p.exam?pd(p.exam).toLocaleDateString('de-DE',{day:'numeric',month:'short'}):'Prüfung'}</span></button>`;
  h+=`<div class="wh" id="hero" style="left:${hp.x}%;top:${hp.y}px"><div class="hb">${PIX}</div><i></i></div>`;
  h+=`</div></div><div class="wstat"><span><b>${doneN}</b>/${n} Level</span>${days!=null?`<span><b>${days}</b> Tage bis zur Prüfung</span>`:''}</div>`;
  return h;
}
function worldAfter(){
  const w=$('#world');if(!w)return;
  const hero=$('#hero'),p=S.plans[S.world];
  if(S.jump&&p&&S.jump.pid===p.id){
    const n=(p.levels||[]).length,to=lvCur(p),A=hero.getBoundingClientRect(),q=to>=n?{x:50,y:64}:lvPos(to,n),W=w.firstElementChild.clientWidth;
    const dx=(q.x-parseFloat(hero.style.left))/100*W,dy=q.y-parseFloat(hero.style.top);S.jump=null;
    w.scrollTo({top:hero.offsetTop-w.clientHeight/2+dy/2,behavior:'smooth'});
    const an=hero.animate([{transform:'translate(-50%,-100%)'},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-100% + ${dy*.5-70}px))`,offset:.5},{transform:`translate(calc(-50% + ${dx}px),calc(-100% + ${dy}px))`}],{duration:900,easing:'cubic-bezier(.3,.7,.4,1)',delay:350});
    an.onfinish=()=>{hero.style.left=q.x+'%';hero.style.top=q.y+'px';hero.classList.add('land');setTimeout(()=>hero.classList.remove('land'),500)};
  }else w.scrollTop=hero.offsetTop-w.clientHeight*.55;
}
function openLevel(pid,lid){
  const p=S.plans[pid],L=p.levels||[],i=L.findIndex(l=>l.id===lid),l=L[i];if(!l)return;
  const col=p.color||CAT.lernen[1],dn=lvDone(l),se=(p.sessions||[]).filter(x=>x.lv===lid).sort((a,b)=>a.d<b.d?-1:1);
  $('#sheetIn').innerHTML=`<h3><span class="prev" style="background:${col}">${dn?'★':i+1}</span>Level ${i+1} · ${esc(l.title)}</h3>
  ${l.note?`<p class="lead">${esc(l.note)}</p>`:''}
  <h4 class="lvh">Was zu tun ist</h4>
  ${(l.items||[]).length?`<div class="lvi">${l.items.map(it=>`<button class="ses ${it.done?'done':''}" data-litem="${esc(pid+'|'+lid+'|'+it.id)}"><span class="chk" style="color:${col}"><span>${CHK}</span></span><div><b>${esc(it.t)}</b></div></button>`).join('')}</div>`:'<p class="meta">Noch keine Aufgaben eingetragen.</p>'}
  <h4 class="lvh">Wann</h4>${l.from?`<p class="meta" style="margin:0 0 6px"><b>${pd(l.from).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'long'})}${l.to?' bis '+pd(l.to).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'long'}):''}</b></p>`:''}
  ${se.length?`<div class="lvi">${se.map(x=>`<button class="ses ${x.done?'done':''}" data-chk="${esc(pid+':'+x.id)}" data-src="plan" data-relv="${esc(pid+'|'+lid)}"><span class="chk" style="color:${col}"><span>${CHK}</span></span><div><b>${pd(x.d).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}</b><small>${x.s?esc(x.s)+(x.e?' – '+esc(x.e):'')+' · ':''}${esc(x.topic)}</small></div></button>`).join('')}</div>`:(l.from?'<p class="meta">Die genauen Lerntage plant Claude bei der Wochenplanung ein.</p>':'<p class="meta">Noch keine Lerntage eingeplant.</p>')}
  <button class="btn" type="button" data-ldone="${esc(pid+'|'+lid)}">${dn?'Level wieder öffnen':'Level geschafft'}</button>
  <button class="btn ghost" type="button" data-close>Schließen</button>`;
  $('#sheet').classList.add('open');
}
async function setLevel(pid,lid,fn){
  const p=S.plans[pid],before=lvCur(p),levels=p.levels.map(l=>l.id===lid?fn(l):l),np={...p,levels};
  S.plans[pid]=np;const after=lvCur(np);
  if(after>before){S.jump={pid,from:before};S.world=pid;closeSheet();render();toast(after>=levels.length?'Alle Level geschafft. Bereit für die Prüfung!':`Level ${before+1} geschafft! Weiter zu Level ${after+1}`)}
  else{render();if($('#sheet').classList.contains('open'))openLevel(pid,lid)}
  await write('plans',pid,np);
}
function stats(){
  const M=Object.values(S.modules),ok=M.filter(m=>m.status==='bestanden'),gr=ok.filter(m=>g2n(m.grade)&&g2n(m.grade)<=4);
  const ects=ok.reduce((s,m)=>s+(+m.ects||0),0),w=gr.reduce((s,m)=>s+(+m.ects||0),0);
  return{M,ects,avg:w?gr.reduce((s,m)=>s+g2n(m.grade)*(+m.ects||0),0)/w:null};
}
function vNoten(){
  const{M,ects,avg}=stats(),TOT=+S.settings.ectsTotal||210;
  let h=`<button class="hero" data-study aria-label="Studiengang bearbeiten" style="width:100%;text-align:left;border:0;cursor:pointer"><div><small>Notenschnitt</small><b>${avg==null?'–':n2g(Math.floor(avg*10+1e-9)/10)}</b><span class="sm">${avg==null?'noch keine Noten':'genau '+avg.toFixed(2).replace('.',',')+', nach ECTS gewichtet'}</span></div><div><small>ECTS erreicht</small><b>${ects}</b><span class="sm">von ${TOT} ECTS</span></div><div class="hb"><i style="width:${Math.min(100,ects/TOT*100)}%"></i></div><span class="sm" style="grid-column:1/-1">${S.settings.studyName?esc(S.settings.studyName)+(S.settings.uniName?' · '+esc(S.settings.uniName):''):'Studiengang festlegen'} · tippen zum Ändern</span></button>`;
  const by={};for(const m of M)(by[m.sem||0]??=[]).push(m);
  for(const s of Object.keys(by).sort((a,b)=>a-b)){
    const L=by[s].sort((a,b)=>a.name<b.name?-1:1),e=L.reduce((x,m)=>x+(+m.ects||0),0);
    h+=`<div class="sem"><span>${+s?s+'. Semester':'Ohne Semester'}</span><span>${e} ECTS</span></div>`;
    h+=L.map(m=>{const g=g2n(m.grade);const st=m.status==='bestanden'?`<span class="gr ok">${g?esc(n2g(g)):'✓'}</span>`:m.status==='nb'?`<span class="gr nb">${g?esc(n2g(g)):'nicht best.'}</span>`:`<span class="gr open">offen</span>`;
      return `<button class="mod" data-mod="${esc(m.id)}"><div><b>${esc(m.name)}</b><small>${esc(m.ects)} ECTS${m.note?' · '+esc(m.note):''}</small></div>${st}</button>`}).join('');
  }
  if(!M.length)h+=`<div class="panel"><p class="empty">Noch keine Fächer eingetragen.</p></div>`;
  return h+`<button class="addb" data-mod="">+ Fach hinzufügen</button><p class="meta" style="margin-top:10px">Der Schnitt zählt nur bestandene Fächer mit Note, gewichtet nach ECTS. Die erste Nachkommastelle zählt, der Rest wird abgeschnitten.</p>`;
}
function vPlan(){
  const T=S.tt||{lectures:[]},L=T.lectures||[];
  let h=`<div class="ttop"><button class="tog" data-sem style="text-align:left"><div><b style="display:block;font-size:17px">${esc(T.semester||'Semester festlegen')}</b><small class="meta">${T.until?'gilt bis '+pd(T.until).toLocaleDateString('de-DE'):'Tippen zum Bearbeiten'}</small></div></button>
  <button class="tog" data-ttcal aria-pressed="${!!T.showInCal}"><span></span>Im Kalender</button></div><div class="wg" style="grid-template-columns:repeat(5,minmax(0,1fr))">`;
  for(let wd=1;wd<=5;wd++){const D=L.filter(l=>+l.wd===wd).sort((a,b)=>mins(a.s)-mins(b.s));
    h+=`<div class="wc" style="min-height:160px"><div class="wh"><b>${DN[wd]}</b></div>${D.map(l=>`<button class="we" style="--c:${CAT.uni[1]}" data-lec="${esc(l.id)}"><em>${esc(l.s)}–${esc(l.e)}</em><span class="wt" lang="de">${esc(l.t)}</span>${l.room?`<em>${esc(l.room)}</em>`:''}</button>`).join('')}</div>`}
  return h+`</div><button class="addb" data-lec="">+ Veranstaltung</button><p class="meta" style="margin-top:10px">${T.showInCal?'Die Vorlesungen stehen jede Woche im Kalender.':'Die Vorlesungen stehen nur hier, nicht im Kalender. Für einzelne Tage trägt Claude sie bei der Wochenplanung ein.'}</p>`;
}

/* ---------- Fitness (Training aus dem Kalender) ---------- */
function weekCount(m){const c=Object.fromEntries(SPORTS.map(s=>[s,0]));for(let i=0;i<7;i++)for(const o of occ(ds(add(m,i))))if(c[o.c]!=null)c[o.c]++;return c}
function vFit(){
  const goal=+S.settings.gymGoal||3,m=mon(new Date()),C=weekCount(m),gym=C.gym,r=2*Math.PI*46,f=Math.min(1,gym/goal);
  const W=[];for(let i=7;i>=0;i--){const wm=add(m,-7*i);W.push({kw:isoWeek(wm)[1],c:weekCount(wm)})}
  const used=SPORTS.filter(s=>W.some(w=>w.c[s]));const tot=w=>SPORTS.reduce((x,s)=>x+w.c[s],0);
  const mx=Math.max(goal,...W.map(tot)),other=SPORTS.filter(s=>s!=='gym');
  return top('Fitness','Dein Training aus dem Kalender')+`<div class="tiles"><div class="tile big"><svg class="ring" viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" fill="none" stroke="var(--bg)" stroke-width="12"/><circle cx="55" cy="55" r="46" fill="none" stroke="${CAT.gym[1]}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${r*f} ${r}" transform="rotate(-90 55 55)"/><text x="55" y="62" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">${gym}/${goal}</text></svg><div><b style="font-size:22px">Gym diese Woche</b><p class="meta" style="margin:6px 0 10px">${gym>=goal?'Ziel erreicht.':`Noch ${goal-gym} bis zum Ziel.`}</p><div class="stepper"><button data-goal="-1" aria-label="Ziel verringern">−</button><span>Ziel ${goal}× pro Woche</span><button data-goal="1" aria-label="Ziel erhöhen">+</button></div></div></div>
  ${other.map(s=>`<div class="tile sp"><span class="spi" style="background:${CAT[s][1]}">${ICON[s]}</span><b>${C[s]}</b><small>${CAT[s][0]} diese Woche</small></div>`).join('')}
  <div class="tile big" style="display:block;min-height:0"><small>Training der letzten 8 Wochen</small><div class="spark" style="height:120px">${W.map(w=>`<div class="col" title="KW ${w.kw}">${[...used].reverse().map(s=>`<i style="height:${w.c[s]/mx*100}%;background:${CAT[s][1]}"></i>`).join('')}</div>`).join('')}</div><div style="display:flex;gap:3px;margin-top:4px">${W.map(w=>`<small style="flex:1;text-align:center">${w.kw}</small>`).join('')}</div><p class="meta" style="margin:8px 0 0">${used.length?used.map(s=>`<span style="color:${CAT[s][1]}">■</span> ${CAT[s][0]}`).join(' · '):'Noch kein Training eingetragen.'}</p></div></div>
  <p class="note">Trag Termine wie „Tennis“, „Padel“, „Laufen“ oder „Schwimmen“ in den Kalender ein, dann zählen sie hier automatisch mit.</p>`;
}
/* ---------- Recap ---------- */
const wkStart=id=>{const[y,w]=id.split('-W').map(Number);return add(mon(new Date(y,0,4)),(w-1)*7)};
const range=m=>`${m.getDate()}.${m.getMonth()+1}. – ${add(m,6).getDate()}.${add(m,6).getMonth()+1}.`;
function weekStats(m){const C=weekCount(m);let ld=0,lt=0,dn=0,all=0;for(let i=0;i<7;i++)for(const o of occ(ds(add(m,i)))){all++;if(o.done)dn++;if(o.src==='plan'){lt++;if(o.done)ld++}}
  return{gym:C.gym,sport:SPORTS.filter(s=>s!=='gym').reduce((x,s)=>x+C[s],0),ld,lt,dn,all}}
function vRecap(){
  if(!S.rcur)S.rcur=ds(mon(new Date()));
  const m=pd(S.rcur),wk=wkId(m),R=S.recaps[wk],goal=+S.settings.gymGoal||3,st=weekStats(m),thisWk=wkId(new Date());
  const prev=S.recaps[wkId(add(m,-7))];
  S.rate=R?.rating||0;
  const all=Object.entries(S.recaps).sort((a,b)=>a[0]<b[0]?1:-1);
  const last=all.slice(0,12).reverse(),rated=all.filter(([,r])=>r.rating),avg=rated.length?rated.reduce((s,[,r])=>s+ +r.rating,0)/rated.length:null;
  let h=top('Weekly Recap',wk===thisWk?'Diese Woche':'Rückblick')+`<div class="nav"><button data-rweek="-1" aria-label="Vorherige Woche">‹</button><b>KW ${isoWeek(m)[1]} · ${range(m)}</b><button data-rweek="1" aria-label="Nächste Woche" ${wk>=thisWk?'disabled style="opacity:.3"':''}>›</button></div>`;
  if(prev?.next)h+=`<div class="goal"><small>Dein Vorsatz für diese Woche</small><p>${esc(prev.next)}</p></div>`;
  h+=`<div class="stat s4"><div><b style="color:${CAT.gym[1]}">${st.gym}/${goal}</b><small>Gym</small></div><div><b style="color:${CAT.fussball[1]}">${st.sport}</b><small>Sport</small></div><div><b style="color:${CAT.lernen[1]}">${st.ld}/${st.lt}</b><small>Lernen</small></div><div><b>${st.dn}/${st.all}</b><small>Erledigt</small></div></div>
  <form class="panel" id="rf"><label>Wie war die Woche insgesamt?</label><div class="rate">${[1,2,3,4,5].map(n=>`<button type="button" data-rate="${n}" aria-pressed="${S.rate===n}">${n}</button>`).join('')}</div>
  <label for="r1">Was lief gut?</label><textarea id="r1">${esc(R?.good)}</textarea>
  <label for="r2">Was lief nicht so?</label><textarea id="r2">${esc(R?.bad)}</textarea>
  <label for="r3">Was nimmst du dir für nächste Woche vor?</label><textarea id="r3">${esc(R?.next)}</textarea>
  <button class="btn" type="submit">${R?'Recap aktualisieren':'Recap speichern'}</button></form>`;
  if(last.length){
    h+=`<h3 class="h3">Verlauf</h3><div class="panel"><div class="rbars">${last.map(([k,r])=>`<button data-rgo="${esc(k)}" class="${k===wk?'on':''}" aria-label="KW ${esc(k.split('-W')[1])}, ${esc(r.rating||'ohne')} von 5"><i style="height:${(+r.rating||0)/5*100}%"></i><small>${esc(+k.split('-W')[1])}</small></button>`).join('')}</div><p class="meta" style="margin:8px 0 0">${avg!=null?`Durchschnitt ${avg.toFixed(1).replace('.',',')} von 5 über ${rated.length} Woche${rated.length>1?'n':''}.`:''} Tipp auf eine Woche, um sie zu öffnen.</p></div>`;
    h+=`<h3 class="h3">Alle Recaps</h3>`+all.map(([k,r])=>{const s=r.stats;return `<button class="rc ${k===wk?'on':''}" data-rgo="${esc(k)}"><div class="rch"><b>KW ${esc(+k.split('-W')[1])} · ${range(wkStart(k))}</b><span class="rr">${r.rating?esc(r.rating)+'/5':'–'}</span></div>
      ${r.good?`<p><em>Gut:</em> ${esc(r.good)}</p>`:''}${r.bad?`<p><em>Nicht so:</em> ${esc(r.bad)}</p>`:''}${r.next?`<p><em>Vorsatz:</em> ${esc(r.next)}</p>`:''}${s?`<p class="meta">Gym ${esc(s.gym)} · Sport ${esc(s.sport)} · Lernen ${esc(s.ld)}/${esc(s.lt)}</p>`:''}</button>`}).join('');
  }
  return h;
}
/* ---------- Farben ---------- */
const THEMES={koralle:['Koralle','#e8877f','#e8877f','#2e4a6b','#8fb0d6','#f7e3e0','#3a2523','#f3f1ee','#121417'],
ozean:['Ozean','#2b8fd0','#5cb0e6','#0f3b57','#8cc4e8','#dcecf7','#1d2f3b','#eef3f6','#0f1418'],
wald:['Wald','#4f8a5b','#7cb887','#2f3e2c','#a9c7a0','#e1eedf','#1f2b20','#f1f2ec','#111511'],
lavendel:['Lavendel','#8a6fd1','#a993e6','#3b2f5e','#c3b5ee','#ebe5fa','#2a2440','#f4f2f8','#131218'],
sonne:['Sonne','#d9951a','#f0b443','#5a3d12','#f0cf86','#faeccd','#3a2c12','#f7f3ea','#15130e'],
rose:['Rosé','#d4577a','#e9819e','#4a2233','#eeb1c3','#f8dde6','#3a1f2a','#f7f1f3','#161113'],
graphit:['Graphit','#3d4450','#c5cad3','#1f242b','#9aa3b0','#e6e8ec','#262a31','#f2f3f5','#101214']};
function applyTheme(t,mode){const T=THEMES[t]||THEMES.koralle,r=document.documentElement.style;
  r.setProperty('--acc',`light-dark(${T[1]},${T[2]})`);r.setProperty('--acc2',`light-dark(${T[3]},${T[4]})`);r.setProperty('--soft',`light-dark(${T[5]},${T[6]})`);r.setProperty('--bg',`light-dark(${T[7]},${T[8]})`);
  if(mode==='hell'||mode==='dunkel')document.documentElement.dataset.theme=mode==='hell'?'light':'dark';else delete document.documentElement.dataset.theme;
  save('orga.theme',JSON.stringify([t,mode||'auto']));}
try{const x=JSON.parse(localStorage.getItem('orga.theme')||'null');if(x)applyTheme(x[0],x[1])}catch(e){}
/* ---------- Gerüst ---------- */
const TABS=[['kal','Kalender','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],['uni','Uni','<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>'],['fit','Fitness','<path d="M3 12h4l3-8 4 16 3-8h4"/>'],['recap','Recap','<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>']];
function render(){
  if(!S.user)return;
  $('#nav').style.display='';
  $('#tabs').innerHTML=TABS.map(([k,l,d])=>`<button data-tab="${k}" ${S.tab===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>${l}</button>`).join('');
  $('#main').innerHTML=({kal:vKal,uni:vUni,fit:vFit,recap:vRecap}[S.tab]||vKal)();
  $('#fab').style.display=S.tab==='kal'?'':'none';
  if(S.tab==='uni'&&S.usub==='lern')worldAfter();
}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2400)}
function closeSheet(){$('#sheet').classList.remove('open')}
function sheetHtml(title,body,extra){
  $('#sheetIn').innerHTML=`<h3>${title}</h3><form id="xf">${body}<button class="btn" type="submit">Speichern</button>${extra||''}<button class="btn ghost" type="button" data-close>Abbrechen</button></form>`;
  $('#sheet').classList.add('open');
}
function openSheet(o){
  const e=o?S.events[o.id]:null,date=o?.date||S.cur,v=e||{t:'',d:date,s:'',e:'',c:'',note:''},c=cat(v.c||guess(v.t));
  sheetHtml(`<span class="prev" id="pv" style="background:${CAT[c][1]}">${ICON[c]}</span>${e?'Termin bearbeiten':'Neuer Termin'}`,
  `<label for="ft">Was?</label><input id="ft" value="${esc(v.t)}" placeholder="z.B. Arzt, Gym, Fußball · Spiel" required autocomplete="off">
  <label for="fc">Icon</label><select id="fc"><option value="">Automatisch erkennen</option>${Object.entries(CAT).map(([k,[n]])=>`<option value="${k}" ${v.c===k?'selected':''}>${n}</option>`).join('')}</select>
  <label for="fd">Datum</label><input id="fd" type="date" value="${esc(e?v.d:date)}" required>
  <div class="two"><div><label for="fs">Von</label><input id="fs" type="time" value="${esc(v.s)}"></div><div><label for="fe">Bis</label><input id="fe" type="time" value="${esc(v.e)}"></div></div>
  <label><input type="checkbox" id="fr" ${v.rep==='weekly'?'checked':''} style="width:auto;min-height:0;margin-right:8px">Jede Woche wiederholen</label>
  <label for="fm">Erinnerung</label><select id="fm">${[['','Standard'],['0','Keine'],['5','5 min vorher'],['15','15 min vorher'],['30','30 min vorher'],['60','1 h vorher'],['120','2 h vorher']].map(([k,l])=>`<option value="${k}" ${String(v.remind??'')===k?'selected':''}>${l}</option>`).join('')}</select>
  <label for="fn">Notiz</label><textarea id="fn">${esc(v.note)}</textarea>`,
  e?(e.rep==='weekly'?`<button class="btn ghost" type="button" data-delone="${esc(e.id)}" data-date="${esc(date)}">Nur am ${pd(date).getDate()}.${pd(date).getMonth()+1}. entfernen</button><button class="btn red" type="button" data-delall="${esc(e.id)}">Ganze Serie löschen</button>`:`<button class="btn red" type="button" data-delall="${esc(e.id)}">Löschen</button>`):'');
  const upd=()=>{const k=cat($('#fc').value||guess($('#ft').value));$('#pv').style.background=CAT[k][1];$('#pv').innerHTML=ICON[k]};
  $('#ft').addEventListener('input',upd);$('#fc').addEventListener('change',upd);
  $('#xf').addEventListener('submit',async ev=>{ev.preventDefault();
    const id=e?.id||uid(),rm=$('#fm').value;
    const d={...(e||{}),id,t:$('#ft').value.trim(),c:$('#fc').value||null,d:$('#fd').value,s:$('#fs').value||null,e:$('#fe').value||null,note:$('#fn').value.trim()||null,rep:$('#fr').checked?'weekly':null,remind:rm===''?null:+rm,src:e?.src||'app'};
    if(!d.t)return;
    if(await write('events',id,d)){closeSheet();S.cur=d.d;render();toast('Gespeichert')}
  });
  if(!o)setTimeout(()=>$('#ft').focus(),50);
}
function openMod(id){
  const m=S.modules[id]||{name:'',ects:5,sem:'',status:'offen',grade:null,note:''};
  sheetHtml(id?'Fach bearbeiten':'Neues Fach',`<label for="mn">Fach</label><input id="mn" value="${esc(m.name)}" required>
  <div class="two"><div><label for="me">ECTS</label><input id="me" type="number" min="0" max="30" step="1" value="${esc(m.ects)}" required></div><div><label for="ms">Semester</label><input id="ms" type="number" min="1" max="12" value="${esc(m.sem)}"></div></div>
  <label for="mst">Status</label><select id="mst">${[['offen','Noch offen'],['bestanden','Bestanden'],['nb','Nicht bestanden']].map(([k,l])=>`<option value="${k}" ${m.status===k?'selected':''}>${l}</option>`).join('')}</select>
  <label for="mg">Note</label><select id="mg"><option value="">Keine Note (oder unbenotet)</option>${GRADES.map(g=>`<option ${n2g(g2n(m.grade))===g?'selected':''}>${g}</option>`).join('')}</select>
  <label for="mo">Notiz</label><input id="mo" value="${esc(m.note)}" placeholder="z.B. Prüfung am …, 2. Versuch">`,id?`<button class="btn red" type="button" data-delmod="${esc(id)}">Fach löschen</button>`:'');
  $('#mg').addEventListener('change',()=>{const g=g2n($('#mg').value);if(g)$('#mst').value=g<=4?'bestanden':'nb'});
  $('#xf').addEventListener('submit',async e=>{e.preventDefault();const nid=id||uid();
    const d={id:nid,name:$('#mn').value.trim(),ects:+$('#me').value||0,sem:+$('#ms').value||null,status:$('#mst').value,grade:$('#mg').value||null,note:$('#mo').value.trim()||null};
    if(await write('modules',nid,d)){closeSheet();render();toast('Gespeichert')}});
}
async function saveTT(T){if(await write('timetable','current',T)){closeSheet();render();return true}}
function openLec(id){
  const T=S.tt||{lectures:[]},l=(T.lectures||[]).find(x=>x.id===id)||{t:'',wd:1,s:'08:15',e:'09:45',room:''};
  sheetHtml(id?'Veranstaltung bearbeiten':'Neue Veranstaltung',`<label for="lt">Veranstaltung</label><input id="lt" value="${esc(l.t)}" required>
  <label for="lw">Tag</label><select id="lw">${[1,2,3,4,5].map(w=>`<option value="${w}" ${+l.wd===w?'selected':''}>${['','Montag','Dienstag','Mittwoch','Donnerstag','Freitag'][w]}</option>`).join('')}</select>
  <div class="two"><div><label for="ls">Von</label><input id="ls" type="time" value="${esc(l.s)}" required></div><div><label for="le">Bis</label><input id="le" type="time" value="${esc(l.e)}" required></div></div>
  <label for="lr">Raum</label><input id="lr" value="${esc(l.room)}">`,id?`<button class="btn red" type="button" data-dellec="${esc(id)}">Löschen</button>`:'');
  $('#xf').addEventListener('submit',e=>{e.preventDefault();const nl={id:id||uid(),t:$('#lt').value.trim(),wd:+$('#lw').value,s:$('#ls').value,e:$('#le').value,room:$('#lr').value.trim()||null};
    const L=(T.lectures||[]).filter(x=>x.id!==nl.id);L.push(nl);saveTT({...T,lectures:L})});
}
function openSem(){
  const T=S.tt||{lectures:[]};
  sheetHtml('Semester',`<label for="sn">Name</label><input id="sn" value="${esc(T.semester)}" placeholder="z.B. SoSe 2027 · 3. Semester">
  <div class="two"><div><label for="sf">Vorlesungen ab</label><input id="sf" type="date" value="${esc(T.from)}"></div><div><label for="su">bis</label><input id="su" type="date" value="${esc(T.until)}"></div></div>
  <p class="meta">Neues Semester: Namen und Zeitraum ändern, alte Veranstaltungen löschen und die neuen eintragen, oder Claude den neuen Stundenplan schicken.</p>`);
  $('#xf').addEventListener('submit',e=>{e.preventDefault();saveTT({...T,semester:$('#sn').value.trim(),from:$('#sf').value||null,until:$('#su').value||null})});
}

/* ---------- Einstellungen, Push ---------- */
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
async function pushState(){
  if(!('serviceWorker'in navigator)||!('PushManager'in window))return'unsupported';
  const r=await navigator.serviceWorker.getRegistration();const s=r&&await r.pushManager.getSubscription();
  return s?'on':(Notification.permission==='denied'?'denied':'off');
}
async function enablePush(){
  if(!('serviceWorker'in navigator)||!('PushManager'in window)){toast('Auf dem iPhone: App erst zum Home-Bildschirm hinzufügen und von dort öffnen');return}
  if(!CFG.vapidPublicKey){toast('Push ist noch nicht eingerichtet');return}
  const perm=await Notification.requestPermission();if(perm!=='granted'){toast('Benachrichtigungen wurden nicht erlaubt');return}
  const reg=await navigator.serviceWorker.ready;
  const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(CFG.vapidPublicKey)});
  const j=sub.toJSON();
  const {error}=await sb.from('push_subs').upsert({endpoint:j.endpoint,owner:S.user.id,sub:j});
  toast(error?'Speichern fehlgeschlagen':'Benachrichtigungen sind an');openSettings();
}
async function disablePush(){const r=await navigator.serviceWorker.getRegistration();const s=r&&await r.pushManager.getSubscription();if(s){await sb.from('push_subs').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}toast('Benachrichtigungen aus');openSettings()}
async function openSettings(){
  const st=S.settings,ps=await pushState().catch(()=>'unsupported');
  sheetHtml('Einstellungen',`<div class="pf">${avatarBtn().replace('data-settings','data-pic')}<div><label class="btn ghost" for="spic" style="display:grid;place-items:center;margin:0">Profilbild wählen</label><input id="spic" type="file" accept="image/*" hidden>${okImg(st.avatar)?'<button class="btn ghost" type="button" data-nopic style="margin-top:6px">Bild entfernen</button>':''}</div></div>
  <label for="sn1">Dein Name</label><input id="sn1" value="${esc(st.name)}">
  <label>Farben</label><div class="themes">${Object.entries(THEMES).map(([k,T])=>`<button type="button" data-themepick="${k}" aria-pressed="${(st.theme||'koralle')===k}"><span style="background:linear-gradient(135deg,${T[1]} 50%,${T[3]} 50%)"></span>${T[0]}</button>`).join('')}</div>
  <label for="smode">Hell oder dunkel</label><select id="smode">${[['auto','Wie das iPhone'],['hell','Immer hell'],['dunkel','Immer dunkel']].map(([k,l])=>`<option value="${k}" ${(st.mode||'auto')===k?'selected':''}>${l}</option>`).join('')}</select>
  <div class="two"><div><label for="sgg">Gym-Ziel pro Woche</label><input id="sgg" type="number" min="0" max="14" value="${esc(st.gymGoal||3)}"></div><div><label for="slead">Erinnerung vorher (min)</label><input id="slead" type="number" min="0" max="240" value="${esc(st.lead??15)}"></div></div>
  <label><input type="checkbox" id="smorn" ${st.morning!==false?'checked':''} style="width:auto;min-height:0;margin-right:8px">Morgens um 7 Uhr Tagesüberblick</label>
  <label><input type="checkbox" id="srec" ${st.recapPush!==false?'checked':''} style="width:auto;min-height:0;margin-right:8px">Sonntag 18 Uhr an den Weekly Recap erinnern</label>
  <label for="skw">Eigene Icon-Wörter (eins pro Zeile, Wort=icon)</label><textarea id="skw" placeholder="zum Beispiel: kino=sonst">${esc(st.keywords)}</textarea>
  <p class="meta">Icons: ${Object.keys(CAT).join(', ')}</p>
  <div class="kv"><div>Benachrichtigungen<small>${{on:'An auf diesem Gerät',off:'Aus auf diesem Gerät',denied:'In den iPhone-Einstellungen blockiert',unsupported:'Nur in der installierten App (Home-Bildschirm)'}[ps]}</small></div>${ps==='on'?'<button class="btn ghost" type="button" data-push="off" style="width:auto;margin:0">Aus</button>':ps==='off'?'<button class="btn" type="button" data-push="on" style="width:auto;margin:0">Aktivieren</button>':''}</div>
  <div class="kv"><div>Angemeldet<small>${esc(S.user.email)}</small></div><button class="btn ghost" type="button" data-logout style="width:auto;margin:0">Abmelden</button></div>`);
  $('#xf').addEventListener('submit',async e=>{e.preventDefault();
    const d={...S.settings,name:$('#sn1').value.trim()||null,mode:$('#smode').value,gymGoal:+$('#sgg').value||3,lead:+$('#slead').value,morning:$('#smorn').checked,recapPush:$('#srec').checked,keywords:$('#skw').value.trim()||null};
    if(await write('settings','main',d)){closeSheet();render();toast('Gespeichert')}});
  $('#smode').addEventListener('change',()=>applyTheme(S.settings.theme,$('#smode').value));
  $('#spic').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const url=await shrink(f);if(await write('settings','main',{...S.settings,avatar:url})){toast('Profilbild gespeichert');render();openSettings()}}catch(x){toast('Bild konnte nicht geladen werden')}});
}
function shrink(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,n,n);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};im.onerror=no;im.src=u})}
function openStudy(){
  const st=S.settings;
  sheetHtml('Studiengang',`<label for="ys">Studiengang</label><input id="ys" value="${esc(st.studyName)}" placeholder="z.B. Elektrotechnik und Informationstechnik">
  <label for="yu">Hochschule</label><input id="yu" value="${esc(st.uniName)}" placeholder="z.B. Hochschule München">
  <div class="two"><div><label for="ya">Abschluss</label><select id="ya">${['Bachelor','Master','Staatsexamen','Diplom'].map(x=>`<option ${(st.degree||'Bachelor')===x?'selected':''}>${x}</option>`).join('')}</select></div><div><label for="ye">ECTS gesamt</label><input id="ye" type="number" min="1" max="400" value="${esc(st.ectsTotal||210)}"></div></div>
  <p class="meta">Üblich: Bachelor 180 oder 210, Master 90 oder 120.</p>`);
  $('#xf').addEventListener('submit',async e=>{e.preventDefault();
    const d={...S.settings,studyName:$('#ys').value.trim()||null,uniName:$('#yu').value.trim()||null,degree:$('#ya').value,ectsTotal:+$('#ye').value||210};
    if(await write('settings','main',d)){closeSheet();render();toast('Gespeichert')}});
}
/* ---------- Login ---------- */
function vAuth(msg){
  $('#nav').style.display='none';$('#fab').style.display='none';
  $('#main').innerHTML=`<form class="auth" id="af"><h1>Orga</h1><p class="lead">Melde dich an. Deine Daten sind nur für dich sichtbar.</p>
  <label for="ae">E-Mail</label><input id="ae" type="email" autocomplete="username" required>
  <label for="ap">Passwort</label><input id="ap" type="password" autocomplete="current-password" minlength="8" required>
  <button class="btn" type="submit">Anmelden</button><button class="btn ghost" type="button" data-signup>Konto erstellen (nur beim ersten Mal)</button><p class="err" id="aerr">${esc(msg||'')}</p></form>`;
  $('#af').addEventListener('submit',async e=>{e.preventDefault();const {error}=await sb.auth.signInWithPassword({email:$('#ae').value,password:$('#ap').value});if(error)$('#aerr').textContent='Anmeldung fehlgeschlagen: '+error.message});
}

/* ---------- Ereignisse ---------- */
document.addEventListener('click',async ev=>{
  const b=ev.target.closest('button,[data-open]');if(!b)return;const q=b.dataset;
  if(q.signup!==undefined){const em=$('#ae').value,pw=$('#ap').value;if(!em||pw.length<8){$('#aerr').textContent='E-Mail und Passwort (mind. 8 Zeichen) eingeben';return}
    const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});
    $('#aerr').textContent=error?error.message:(data.session?'':'Bestätige die E-Mail, die du gerade bekommen hast, und melde dich dann hier an.');return}
  if(q.tab){S.tab=q.tab;if(q.rgo)S.rcur=ds(wkStart(q.rgo));save('orga.tab',S.tab);render();scrollTo(0,0);return}
  if(q.zoom){S.zoom=q.zoom;save('orga.zoom',S.zoom);render();return}
  if(q.step){const n=+q.step,c=pd(S.cur);S.cur=ds(S.zoom==='tag'?add(c,n):S.zoom==='woche'?add(c,7*n):S.zoom==='monat'?new Date(c.getFullYear(),c.getMonth()+n,1):new Date(c.getFullYear()+n,c.getMonth(),1));render();return}
  if(q.day){S.cur=q.day;render();return}
  if(q.goday){S.cur=q.goday;S.zoom='tag';save('orga.zoom','tag');render();return}
  if(q.gomonth){S.cur=q.gomonth;S.zoom='monat';render();return}
  if(q.rate){S.rate=+q.rate;document.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(q.close!==undefined){closeSheet();return}
  if(q.settings!==undefined){openSettings();return}
  if(q.study!==undefined){openStudy();return}
  if(q.goal){const g=Math.max(0,Math.min(14,(+S.settings.gymGoal||3)+ +q.goal));await write('settings','main',{...S.settings,gymGoal:g});render();return}
  if(q.themepick){applyTheme(q.themepick,S.settings.mode);document.querySelectorAll('[data-themepick]').forEach(x=>x.setAttribute('aria-pressed',x===b));await write('settings','main',{...S.settings,theme:q.themepick});render();return}
  if(q.nopic!==undefined){const d={...S.settings};delete d.avatar;if(await write('settings','main',d)){render();openSettings()}return}
  if(q.pic!==undefined){$('#spic')?.click();return}
  if(q.rweek){S.rcur=ds(add(pd(S.rcur||ds(mon(new Date()))),7*q.rweek));render();scrollTo(0,0);return}
  if(q.rgo){S.rcur=ds(wkStart(q.rgo));render();scrollTo(0,0);return}
  if(q.push){q.push==='on'?enablePush().catch(e=>toast('Fehler: '+e.message)):disablePush();return}
  if(q.copy){try{await navigator.clipboard.writeText(q.copy);toast('Kopiert')}catch(e){toast('Kopieren nicht möglich')}return}
  if(q.logout!==undefined){await sb.auth.signOut();closeSheet();return}
  if(q.world){S.world=q.world;save('orga.world',q.world);render();return}
  if(q.lv){const[a,b]=q.lv.split('|');openLevel(a,b);return}
  if(q.lvboss){const p=S.plans[q.lvboss],n=(p.levels||[]).length,c=lvCur(p);toast(c>=n&&n?'Alle Level geschafft. Du bist bereit!':`Noch ${n-c} Level bis zur Prüfung`);return}
  if(q.litem){const[a,b,c]=q.litem.split('|');await setLevel(a,b,l=>({...l,items:l.items.map(i=>i.id===c?{...i,done:!i.done}:i)}));return}
  if(q.ldone){const[a,b]=q.ldone.split('|');await setLevel(a,b,l=>lvDone(l)?{...l,done:false,items:(l.items||[]).map(i=>({...i,done:false}))}:{...l,done:true});return}
  if(q.usub){S.usub=q.usub;save('orga.usub',S.usub);render();return}
  if(q.mod!==undefined){openMod(q.mod);return}
  if(q.lec!==undefined){openLec(q.lec);return}
  if(q.sem!==undefined){openSem();return}
  if(q.ttcal!==undefined){const T=S.tt||{lectures:[]};await saveTT({...T,showInCal:!T.showInCal});return}
  if(q.delmod){if(await del('modules',q.delmod)){closeSheet();render();toast('Gelöscht')}return}
  if(q.dellec){const T=S.tt;await saveTT({...T,lectures:T.lectures.filter(x=>x.id!==q.dellec)});toast('Gelöscht');return}
  if(q.open){if(q.src==='ev')openSheet({id:q.open,date:q.date||S.cur});else{S.tab='uni';S.usub=q.src==='tt'?'plan':'lern';render()}return}
  if(q.chk){
    if(q.src!=='plan'){const date=S.cur,ck={...(S.checks[date]||{})};if(ck[q.chk])delete ck[q.chk];else ck[q.chk]=true;S.checks[date]=ck;render();await write('checks',date,ck)}
    else{const[pid,sid]=q.chk.split(':'),p=S.plans[pid];if(!p)return;const np={...p,sessions:p.sessions.map(x=>x.id===sid?{...x,done:!x.done}:x)};S.plans[pid]=np;render();if(q.relv){const[a,b]=q.relv.split('|');openLevel(a,b)}await write('plans',pid,np)}
    return}
  if(q.delall){if(await del('events',q.delall)){closeSheet();render();toast('Gelöscht')}return}
  if(q.delone){const e=S.events[q.delone];const n={...e,skip:[...(e.skip||[]),q.date]};if(await write('events',e.id,n)){closeSheet();render();toast('Für diesen Tag entfernt')}return}
});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
$('#fab').addEventListener('click',()=>openSheet(null));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.dataset?.open)e.target.click()});
document.addEventListener('submit',async e=>{if(e.target.id!=='rf')return;e.preventDefault();
  const m=pd(S.rcur||ds(mon(new Date()))),wk=wkId(m),r={stats:weekStats(m),rating:S.rate||null,good:$('#r1').value.trim(),bad:$('#r2').value.trim(),next:$('#r3').value.trim(),saved:new Date().toISOString()};
  if(await write('recaps',wk,r)){render();toast('Recap gespeichert. Claude sieht ihn bei der Wochenplanung.')}});
{const Z=['tag','woche','monat','jahr'];let d0=0;
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
document.addEventListener('touchstart',e=>{if(e.touches.length===2&&S.tab==='kal')d0=dist(e.touches)},{passive:true});
document.addEventListener('touchmove',e=>{if(!d0||e.touches.length!==2)return;const r=dist(e.touches)/d0,i=Z.indexOf(S.zoom);
  if(r<.7&&i<3){S.zoom=Z[i+1];d0=dist(e.touches);render()}else if(r>1.4&&i>0){S.zoom=Z[i-1];d0=dist(e.touches);render()}},{passive:true});
document.addEventListener('touchend',()=>d0=0,{passive:true});}
/* Tageswechsel, Rückkehr in die App */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.user){loadAll()}});
const h0=new URLSearchParams(location.search);if(h0.get('tab'))S.tab=h0.get('tab');

if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
sb.auth.onAuthStateChange((evt,session)=>{
  const u=session?.user||null;
  if(u&&(!S.user||S.user.id!==u.id)){S.user=u;$('#main').innerHTML='<p class="empty">Lade deine Daten …</p>';loadAll().then(live)}
  else if(!u){S.user=null;if(chan){sb.removeChannel(chan);chan=null}vAuth()}
});
}
