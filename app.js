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
sonst:P('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>')};
const CAT={uni:['Uni','#6b88a8'],lernen:['Lernen','#8a3b5c'],arbeit:['Arbeit','#2e4a6b'],gym:['Gym','#d0714f'],fussball:['Fußball','#6f9a4a'],arzt:['Arzt','#3f8f9b'],pruefung:['Prüfung','#b53b3b'],pendeln:['Pendeln','#8d939c'],auto:['Auto','#8d939c'],morgen:['Morgenroutine','#e8877f'],essen:['Essen','#c99a2e'],geburtstag:['Geburtstag','#d9a72e'],friseur:['Friseur','#7a6bb0'],herz:['Partner/in','#d4577a'],planung:['Planung','#2e4a6b'],reise:['Reise','#4b7bbf'],sonst:['Sonstiges','#7d818a']};
const KW=[[/arzt|doktor|zahn|praxis|physio|ortho/i,'arzt'],[/fu(ß|ss)ball|training|spiel\b/i,'fussball'],[/gym|fitness|kraft/i,'gym'],[/prüfung|klausur/i,'pruefung'],[/lernen|\bbib\b|bibliothek|lernplan/i,'lernen'],[/uni\b|vorlesung|mathe|tutorium|übung|seminar/i,'uni'],[/arbeit|werkstudent|vorstellungsgespr|meeting/i,'arbeit'],[/geburtstag|bday/i,'geburtstag'],[/friseur|barber/i,'friseur'],[/pendeln|öffis|s-bahn|bahn\b/i,'pendeln'],[/\bauto\b|fahrt/i,'auto'],[/morgenroutine/i,'morgen'],[/essen|dinner|mittag|frühstück|restaurant/i,'essen'],[/jahrestag|date\b/i,'herz'],[/wochenplanung|recap|planung/i,'planung'],[/flug|flughafen|urlaub|reise/i,'reise']];
const userKW=()=>String(S.settings.keywords||'').split('\n').map(l=>l.split('=')).filter(x=>x.length===2&&x[0].trim()&&CAT[x[1].trim()]).map(([w,c])=>[w.trim().toLowerCase(),c.trim()]);
const guess=t=>{const l=String(t).toLowerCase();for(const[w,c]of userKW())if(l.includes(w))return c;for(const[r,c]of KW)if(r.test(t))return c;return'sonst'};
const cat=c=>CAT[c]?c:'sonst';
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
const num=v=>{if(v==null||v==='')return null;const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};

/* Sammlungen in der Datenbank (Tabelle docs: col, id, data) */
const COLS={events:'events',plans:'plans',checks:'checks',recaps:'recaps',modules:'modules',timetable:'ttc',settings:'settingsc',health:'health'};
let S={tab:'kal',zoom:'tag',usub:'lern',cur:TODAY(),rate:0,user:null,events:{},plans:{},checks:{},recaps:{},modules:{},ttc:{},settingsc:{},health:{},tt:null,settings:{}};
try{const z=localStorage.getItem('orga.zoom');if(z)S.zoom=z;const t=localStorage.getItem('orga.tab');if(t)S.tab=t;const u=localStorage.getItem('orga.usub');if(u)S.usub=u}catch(e){}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};

if(!CFG.supabaseUrl||!CFG.supabaseKey||!window.supabase){$('#main').innerHTML='<div class="auth"><h1>Orga</h1><p class="lead">Die App ist noch nicht eingerichtet: In <code>config.js</code> fehlen die Supabase-Daten.</p></div>';throw new Error('config fehlt')}
const sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'orga-auth'}});

function derive(){S.tt=S.ttc.current||null;S.settings=S.settingsc.main||{}}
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
  for(const p of Object.values(S.plans))for(const x of p.sessions||[])if(x.d===date)out.push({id:p.id+':'+x.id,t:`${p.subject} · ${x.topic}`,c:'lernen',s:x.s,e:x.e,src:'plan',done:!!x.done,col:p.color});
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
    h+=`<div class="row ${o.done?'done':''}"><div class="t">${esc(o.s||'ganztags')}</div><div class="pill" style="background:${col};height:${o.s?hgt:56}px">${ICON[o.c]}</div><div class="info" data-open="${esc(o.id)}" data-src="${o.src}" role="button" tabindex="0"><small>${o.s?esc(o.s)+(o.e?' – '+esc(o.e)+` (${dur(o.s,o.e)})`:''):'ganztags'}</small><b>${esc(o.t)}</b></div><button class="chk" style="color:${col}" data-chk="${esc(o.id)}" data-src="${o.src}" aria-label="Erledigt"><span>${CHK}</span></button></div>`;
    last=en??st;
  }
  return h+`</div>`;
}
function chips(){
  const out=[],m=mon(pd(S.cur));
  let gym=0;for(let i=0;i<7;i++)gym+=occ(ds(add(m,i))).filter(o=>o.c==='gym').length;
  const goal=+S.settings.gymGoal||3;
  out.push(`<div class="chip"><div class="ic" style="color:${CAT.gym[1]}"><b>${gym}/${goal}</b></div>Gym diese Woche</div>`);
  const ex=Object.values(S.plans).filter(p=>p.exam&&p.exam>=TODAY()).sort((a,b)=>a.exam<b.exam?-1:1)[0];
  if(ex){const n=Math.round((pd(ex.exam)-pd(TODAY()))/864e5);out.push(`<div class="chip"><div class="ic" style="color:${CAT.pruefung[1]}"><b>${n}</b></div>Tage bis ${esc(ex.subject)}</div>`)}
  const lern=occ(S.cur).filter(o=>o.src==='plan');
  if(lern.length)out.push(`<div class="chip"><div class="ic" style="color:${CAT.lernen[1]}">${ICON.lernen}</div>${lern.length} Lerneinheit${lern.length>1?'en':''}</div>`);
  const hd=S.health[TODAY()];
  if(hd&&S.cur===TODAY()){const r=recovery(TODAY());if(r!=null)out.push(`<button class="chip" data-tab="fit"><div class="ic" style="color:${CAT.fussball[1]}"><b>${r}</b></div>Erholung</button>`)}
  if(pd(S.cur).getDay()===0&&!S.recaps[wkId(pd(S.cur))])out.push(`<button class="chip" data-tab="recap"><div class="ic" style="color:${CAT.planung[1]}">${ICON.planung}</div>Weekly Recap</button>`);
  return out.join('');
}
function vWoche(){
  const m=mon(pd(S.cur)),t=TODAY();let h=`<div class="wg">`;
  for(let i=0;i<7;i++){const d=add(m,i),k=ds(d),L=occ(k);
    h+=`<div class="wc ${k===t?'today':''}"><button class="wh" data-goday="${k}"><small>${DN[d.getDay()]}</small><b>${d.getDate()}</b></button>${L.length?L.map(o=>`<button class="we ${o.done?'done':''}" style="--c:${o.col||CAT[o.c][1]}" data-goday="${k}" aria-label="${esc(o.t)} ${esc(o.s||'')}"><span class="wi">${ICON[o.c].replace(/width="22" height="22"/,'width="15" height="15"')}</span>${o.s?`<em>${esc(o.s)}</em>`:''}<span class="wt" lang="de">${esc(o.t.split(' · ').pop())}</span></button>`).join(''):'<span class="wfree">frei</span>'}</div>`}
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
  return `<header><div><h1>${title}</h1><p class="sub">${nm?'Hallo '+esc(nm):'&nbsp;'}</p></div><button class="avatar" data-settings aria-label="Einstellungen">${esc((nm||'?')[0].toUpperCase())}</button></header>
  <div class="seg" role="group" aria-label="Zoom">${['tag','woche','monat','jahr'].map(z=>`<button data-zoom="${z}" aria-pressed="${S.zoom===z}">${z[0].toUpperCase()+z.slice(1)}</button>`).join('')}</div>
  <div class="nav"><button data-step="-1" aria-label="Zurück">‹</button><b>${lbl}</b><button data-step="1" aria-label="Weiter">›</button></div>`+({tag:vTag,woche:vWoche,monat:vMonat,jahr:vJahr}[S.zoom]||vTag)();
}

/* ---------- Uni ---------- */
const GRADES=['1,0','1,3','1,7','2,0','2,3','2,7','3,0','3,3','3,7','4,0','5,0'];
const g2n=g=>g?+String(g).replace(',','.'):null,n2g=n=>n==null?'':n.toFixed(1).replace('.',',');
function vUni(){
  const subs=[['lern','Lernpläne'],['plan','Stundenplan'],['noten','Noten']];
  return `<h2>Uni</h2><div class="seg s3" role="group" aria-label="Bereich">${subs.map(([k,l])=>`<button data-usub="${k}" aria-pressed="${S.usub===k}">${l}</button>`).join('')}</div>`+({lern:vLern,plan:vPlan,noten:vNoten}[S.usub]||vLern)();
}
function vLern(){
  const ps=Object.values(S.plans).sort((a,b)=>(a.exam||'9')<(b.exam||'9')?-1:1);
  let h=`<p class="lead">Claude erstellt und pflegt diese Pläne. Sag im Chat, was sich ändert, dann ist es hier und im Kalender.</p>`;
  if(!ps.length)return h+`<div class="panel"><p class="empty">Noch keine Lernpläne.</p></div>`;
  for(const p of ps){
    const se=(p.sessions||[]).slice().sort((a,b)=>(a.d+(a.s||''))<(b.d+(b.s||''))?-1:1),dn=se.filter(x=>x.done).length,pc=se.length?Math.round(dn/se.length*100):0,col=p.color||CAT.lernen[1];
    const n=p.exam?Math.round((pd(p.exam)-pd(TODAY()))/864e5):null,up=se.filter(x=>!x.done&&x.d>=TODAY()).slice(0,3);
    h+=`<article class="plan"><header><div><h3>${esc(p.subject)}</h3><div class="meta">${p.exam?'Prüfung am '+pd(p.exam).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'long'}):'Prüfungstermin noch offen'}</div></div><div class="cd">${n!=null?`<b style="color:${col}">${n}</b><small>Tage</small>`:''}</div></header>
    <div class="bar"><i style="width:${pc}%;background:${col}"></i></div><div class="meta">${dn} von ${se.length} Einheiten erledigt${p.note?' · '+esc(p.note):''}</div>`;
    if(!se.length)h+=`<div class="miss">Sobald der Prüfungstermin feststeht, plant Claude rückwärts ab etwa einem Monat vorher die Lerneinheiten nach Themen.</div>`;
    if(up.length)h+=`<div style="margin-top:12px">${up.map(x=>ses(p,x,col)).join('')}</div>`;
    if(se.length>up.length)h+=`<details><summary>Alle ${se.length} Einheiten</summary>${se.map(x=>ses(p,x,col)).join('')}</details>`;
    h+=`</article>`;
  }
  return h;
}
const ses=(p,x,col)=>`<div class="ses ${x.done?'done':''}"><button class="chk" style="color:${col}" data-chk="${esc(p.id+':'+x.id)}" data-src="plan" aria-label="Erledigt"><span>${CHK}</span></button><div><b>${esc(x.topic)}</b><small>${pd(x.d).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'})}${x.s?' · '+esc(x.s)+(x.e?'–'+esc(x.e):''):''}</small></div></div>`;
function stats(){
  const M=Object.values(S.modules),ok=M.filter(m=>m.status==='bestanden'),gr=ok.filter(m=>g2n(m.grade)&&g2n(m.grade)<=4);
  const ects=ok.reduce((s,m)=>s+(+m.ects||0),0),w=gr.reduce((s,m)=>s+(+m.ects||0),0);
  return{M,ects,avg:w?gr.reduce((s,m)=>s+g2n(m.grade)*(+m.ects||0),0)/w:null};
}
function vNoten(){
  const{M,ects,avg}=stats(),TOT=+S.settings.ectsTotal||210;
  let h=`<div class="hero"><div><small>Notenschnitt</small><b>${avg==null?'–':n2g(Math.floor(avg*10+1e-9)/10)}</b><span class="sm">${avg==null?'noch keine Noten':'genau '+avg.toFixed(2).replace('.',',')+', nach ECTS gewichtet'}</span></div><div><small>ECTS erreicht</small><b>${ects}</b><span class="sm">von ${TOT} im Bachelor</span></div><div class="hb"><i style="width:${Math.min(100,ects/TOT*100)}%"></i></div></div>`;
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

/* ---------- Fitness ---------- */
function hv(date,k){const d=S.health[date];return d?num(d[k]):null}
function sleepH(date){const v=hv(date,'sleep');if(v==null)return null;return v>1440?v/3600:v>24?v/60:v}
function avgOf(date,k,days,fn){const a=[];for(let i=1;i<=days;i++){const x=(fn||((d)=>hv(d,k)))(ds(add(pd(date),-i)));if(x!=null)a.push(x)}return a.length>=3?a.reduce((s,x)=>s+x,0)/a.length:null}
function recovery(date){
  const hrv=hv(date,'hrv'),rhr=hv(date,'rhr'),sl=sleepH(date);
  if(hrv==null&&rhr==null&&sl==null)return null;
  const hA=avgOf(date,'hrv',30),rA=avgOf(date,'rhr',30);let s=60,n=0;
  if(hrv!=null&&hA){s+=(hrv/hA-1)*120;n++}
  if(rhr!=null&&rA){s-=(rhr/rA-1)*200;n++}
  if(sl!=null){s+=(Math.min(sl,9)-7.5)*8;n++}
  return n?Math.round(Math.max(1,Math.min(99,s))):null;
}
function lastVal(k){for(let i=0;i<60;i++){const d=ds(add(new Date(),-i)),v=hv(d,k);if(v!=null)return{v,d}}return null}
function fitAge(){
  const by=+S.settings.birthYear,v=lastVal('vo2');if(!by||!v)return null;
  const age=new Date().getFullYear()-by,male=S.settings.sex!=='w';
  const base=male?54:46,slope=male?.36:.3; /* grobe Normwerte (VO2max sinkt ab 20 jährlich) */
  return{age,fa:Math.round(Math.max(18,Math.min(90,20+(base-v.v)/slope))),vo2:v.v};
}
function vFit(){
  const m=mon(new Date()),goal=+S.settings.gymGoal||3;let gym=0,fb=0;
  for(let i=0;i<7;i++){const L=occ(ds(add(m,i)));gym+=L.filter(o=>o.c==='gym').length;fb+=L.filter(o=>o.c==='fussball').length}
  const r=2*Math.PI*46,f=Math.min(1,gym/goal),T=TODAY(),y=ds(add(new Date(),-1));
  const day=S.health[T]?T:y,rec=recovery(day),sl=sleepH(day),rhr=hv(day,'rhr'),hrv=hv(day,'hrv'),steps=hv(day,'steps'),FA=fitAge();
  const has=Object.keys(S.health).length>0;
  const bars=[];for(let i=13;i>=0;i--){const d=ds(add(new Date(),-i));bars.push(sleepH(d))}
  const mx=Math.max(9,...bars.filter(x=>x!=null));
  let h=`<h2>Fitness</h2><p class="lead">${has?'Daten aus Apple Health, zuletzt '+esc(Object.keys(S.health).sort().pop().split('-').reverse().join('.'))+'.':'Noch keine Health-Daten. Richte in den Einstellungen den Kurzbefehl ein.'}</p>
  <div class="tiles"><div class="tile big"><svg class="ring" viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" fill="none" stroke="var(--bg)" stroke-width="12"/><circle cx="55" cy="55" r="46" fill="none" stroke="${rec==null?CAT.gym[1]:rec>66?'#6f9a4a':rec>33?'#d9a72e':'#c4483d'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${r*(rec==null?f:rec/100)} ${r}" transform="rotate(-90 55 55)"/><text x="55" y="62" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">${rec==null?gym+'/'+goal:rec+'%'}</text></svg><div><b style="font-size:22px">${rec==null?'Gym diese Woche':'Erholung'}</b><p class="meta" style="margin:6px 0 0">${rec==null?`Dazu ${fb}× Fußball. Ziel sind ${goal} Gym-Einheiten.`:`Aus HRV und Ruhepuls im Vergleich zu deinem 30-Tage-Schnitt und dem Schlaf. Gym diese Woche ${gym}/${goal}, Fußball ${fb}×.`}</p></div></div>
  <div class="tile"><small>Schlaf</small><b>${sl==null?'–':sl.toFixed(1).replace('.',',')}</b><small>Stunden</small></div>
  <div class="tile"><small>Fitnessalter</small><b>${FA?FA.fa:'–'}</b><small>${FA?`Jahre · echt ${FA.age} · VO2max ${String(FA.vo2).replace('.',',')}`:S.settings.birthYear?'braucht VO2max':'Geburtsjahr in Einstellungen'}</small></div>
  <div class="tile"><small>Ruhepuls</small><b>${rhr==null?'–':Math.round(rhr)}</b><small>bpm</small></div>
  <div class="tile"><small>HRV</small><b>${hrv==null?'–':Math.round(hrv)}</b><small>ms${steps!=null?' · '+Math.round(steps).toLocaleString('de-DE')+' Schritte':''}</small></div>
  <div class="tile big" style="display:block;min-height:0"><small>Schlaf der letzten 14 Tage</small><div class="spark">${bars.map(x=>`<i class="${x!=null&&x<7?'lo':''}" style="height:${x==null?0:Math.max(4,x/mx*100)}%"></i>`).join('')}</div></div></div>
  <p class="note">Erholung und Fitnessalter sind eigene Schätzungen aus deinen Werten, keine medizinischen Angaben. Garmin kommt später dazu.</p>`;
  return h;
}

/* ---------- Recap ---------- */
function vRecap(){
  const now=pd(S.cur),wk=wkId(now),m=mon(now),R=S.recaps[wk],goal=+S.settings.gymGoal||3;
  let gym=0,fb=0,ld=0,lt=0;
  for(let i=0;i<7;i++){for(const o of occ(ds(add(m,i)))){if(o.c==='gym')gym++;if(o.c==='fussball')fb++;if(o.src==='plan'){lt++;if(o.done)ld++}}}
  S.rate=R?.rating||S.rate||0;
  let h=`<h2>Weekly Recap</h2><p class="lead">KW ${isoWeek(now)[1]} · ${m.getDate()}.${m.getMonth()+1}. bis ${add(m,6).getDate()}.${add(m,6).getMonth()+1}. Sonntagabend kurz zurückschauen, dann planen wir die nächste Woche.</p>
  <div class="stat"><div><b style="color:${CAT.gym[1]}">${gym}/${goal}</b><small>Gym</small></div><div><b style="color:${CAT.fussball[1]}">${fb}</b><small>Fußball</small></div><div><b style="color:${CAT.lernen[1]}">${ld}/${lt}</b><small>Lernen</small></div></div>
  <form class="panel" id="rf"><label>Wie war die Woche insgesamt?</label><div class="rate">${[1,2,3,4,5].map(n=>`<button type="button" data-rate="${n}" aria-pressed="${S.rate===n}">${n}</button>`).join('')}</div>
  <label for="r1">Was lief gut?</label><textarea id="r1">${esc(R?.good)}</textarea>
  <label for="r2">Was lief nicht so?</label><textarea id="r2">${esc(R?.bad)}</textarea>
  <label for="r3">Was nimmst du dir für nächste Woche vor?</label><textarea id="r3">${esc(R?.next)}</textarea>
  <button class="btn" type="submit">${R?'Recap aktualisieren':'Recap speichern'}</button></form>`;
  const old=Object.entries(S.recaps).filter(([k])=>k!==wk).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,8);
  if(old.length)h+=`<h2 style="font-size:20px">Frühere Wochen</h2>`+old.map(([k,r])=>`<div class="rc"><b>${esc(k.replace('-W',' · KW '))} · ${esc(r.rating||'–')}/5</b><p>${esc(r.good||'')}</p></div>`).join('');
  return h;
}

/* ---------- Gerüst ---------- */
const TABS=[['kal','Kalender','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],['uni','Uni','<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>'],['fit','Fitness','<path d="M3 12h4l3-8 4 16 3-8h4"/>'],['recap','Recap','<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>']];
function render(){
  if(!S.user)return;
  $('#nav').style.display='';
  $('#tabs').innerHTML=TABS.map(([k,l,d])=>`<button data-tab="${k}" ${S.tab===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>${l}</button>`).join('');
  $('#main').innerHTML=({kal:vKal,uni:vUni,fit:vFit,recap:vRecap}[S.tab]||vKal)();
  $('#fab').style.display=S.tab==='kal'?'':'none';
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

/* ---------- Einstellungen, Push, Health-Token ---------- */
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
  sheetHtml('Einstellungen',`<label for="sn1">Dein Name</label><input id="sn1" value="${esc(st.name)}">
  <div class="two"><div><label for="sby">Geburtsjahr</label><input id="sby" type="number" min="1930" max="2020" value="${esc(st.birthYear)}"></div><div><label for="ssx">Für Fitnessalter</label><select id="ssx"><option value="m" ${st.sex!=='w'?'selected':''}>männlich</option><option value="w" ${st.sex==='w'?'selected':''}>weiblich</option></select></div></div>
  <div class="two"><div><label for="sgg">Gym-Ziel pro Woche</label><input id="sgg" type="number" min="0" max="14" value="${esc(st.gymGoal||3)}"></div><div><label for="slead">Erinnerung vorher (min)</label><input id="slead" type="number" min="0" max="240" value="${esc(st.lead??15)}"></div></div>
  <label><input type="checkbox" id="smorn" ${st.morning!==false?'checked':''} style="width:auto;min-height:0;margin-right:8px">Morgens um 7 Uhr Tagesüberblick</label>
  <label><input type="checkbox" id="srec" ${st.recapPush!==false?'checked':''} style="width:auto;min-height:0;margin-right:8px">Sonntag 18 Uhr an den Weekly Recap erinnern</label>
  <label for="skw">Eigene Icon-Wörter (eins pro Zeile, Wort=icon)</label><textarea id="skw" placeholder="zum Beispiel: kino=sonst">${esc(st.keywords)}</textarea>
  <p class="meta">Icons: ${Object.keys(CAT).join(', ')}</p>
  <div class="kv"><div>Benachrichtigungen<small>${{on:'An auf diesem Gerät',off:'Aus auf diesem Gerät',denied:'In den iPhone-Einstellungen blockiert',unsupported:'Nur in der installierten App (Home-Bildschirm)'}[ps]}</small></div>${ps==='on'?'<button class="btn ghost" type="button" data-push="off" style="width:auto;margin:0">Aus</button>':ps==='off'?'<button class="btn" type="button" data-push="on" style="width:auto;margin:0">Aktivieren</button>':''}</div>
  <div class="kv"><div>Apple-Health-Schlüssel<small>Für den Kurzbefehl. Ein neuer Schlüssel macht den alten ungültig.</small></div><button class="btn ghost" type="button" data-htok style="width:auto;margin:0">Neu erzeugen</button></div><div id="htok"></div>
  <div class="kv"><div>Angemeldet<small>${esc(S.user.email)}</small></div><button class="btn ghost" type="button" data-logout style="width:auto;margin:0">Abmelden</button></div>`);
  $('#xf').addEventListener('submit',async e=>{e.preventDefault();
    const d={...st,name:$('#sn1').value.trim()||null,birthYear:+$('#sby').value||null,sex:$('#ssx').value,gymGoal:+$('#sgg').value||3,lead:+$('#slead').value,morning:$('#smorn').checked,recapPush:$('#srec').checked,keywords:$('#skw').value.trim()||null};
    if(await write('settings','main',d)){closeSheet();render();toast('Gespeichert')}});
}
async function newHealthToken(){
  const {data,error}=await sb.rpc('new_health_token');if(error){toast('Fehlgeschlagen');return}
  $('#htok').innerHTML=`<p class="meta">Kopiere diesen Schlüssel in den Kurzbefehl (Feld „token“). Er wird nur jetzt angezeigt.</p><code class="tok">${esc(data)}</code><button class="btn ghost" type="button" data-copy="${esc(data)}">Kopieren</button>
  <p class="meta">Adresse für „Inhalte von URL abrufen“:</p><code class="tok">${esc(CFG.supabaseUrl+'/rest/v1/rpc/ingest_health')}</code><button class="btn ghost" type="button" data-copy="${esc(CFG.supabaseUrl+'/rest/v1/rpc/ingest_health')}">Adresse kopieren</button>
  <p class="meta">Öffentlicher Schlüssel für die Header „apikey“:</p><code class="tok">${esc(CFG.supabaseKey)}</code><button class="btn ghost" type="button" data-copy="${esc(CFG.supabaseKey)}">apikey kopieren</button>`;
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
  if(q.tab){S.tab=q.tab;save('orga.tab',S.tab);render();scrollTo(0,0);return}
  if(q.zoom){S.zoom=q.zoom;save('orga.zoom',S.zoom);render();return}
  if(q.step){const n=+q.step,c=pd(S.cur);S.cur=ds(S.zoom==='tag'?add(c,n):S.zoom==='woche'?add(c,7*n):S.zoom==='monat'?new Date(c.getFullYear(),c.getMonth()+n,1):new Date(c.getFullYear()+n,c.getMonth(),1));render();return}
  if(q.day){S.cur=q.day;render();return}
  if(q.goday){S.cur=q.goday;S.zoom='tag';save('orga.zoom','tag');render();return}
  if(q.gomonth){S.cur=q.gomonth;S.zoom='monat';render();return}
  if(q.rate){S.rate=+q.rate;document.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(q.close!==undefined){closeSheet();return}
  if(q.settings!==undefined){openSettings();return}
  if(q.push){q.push==='on'?enablePush().catch(e=>toast('Fehler: '+e.message)):disablePush();return}
  if(q.htok!==undefined){newHealthToken();return}
  if(q.copy){try{await navigator.clipboard.writeText(q.copy);toast('Kopiert')}catch(e){toast('Kopieren nicht möglich')}return}
  if(q.logout!==undefined){await sb.auth.signOut();closeSheet();return}
  if(q.usub){S.usub=q.usub;save('orga.usub',S.usub);render();return}
  if(q.mod!==undefined){openMod(q.mod);return}
  if(q.lec!==undefined){openLec(q.lec);return}
  if(q.sem!==undefined){openSem();return}
  if(q.ttcal!==undefined){const T=S.tt||{lectures:[]};await saveTT({...T,showInCal:!T.showInCal});return}
  if(q.delmod){if(await del('modules',q.delmod)){closeSheet();render();toast('Gelöscht')}return}
  if(q.dellec){const T=S.tt;await saveTT({...T,lectures:T.lectures.filter(x=>x.id!==q.dellec)});toast('Gelöscht');return}
  if(q.open){if(q.src==='ev')openSheet({id:q.open,date:S.cur});else{S.tab='uni';S.usub=q.src==='tt'?'plan':'lern';render()}return}
  if(q.chk){
    if(q.src!=='plan'){const date=S.cur,ck={...(S.checks[date]||{})};if(ck[q.chk])delete ck[q.chk];else ck[q.chk]=true;S.checks[date]=ck;render();await write('checks',date,ck)}
    else{const[pid,sid]=q.chk.split(':'),p=S.plans[pid];if(!p)return;const np={...p,sessions:p.sessions.map(x=>x.id===sid?{...x,done:!x.done}:x)};S.plans[pid]=np;render();await write('plans',pid,np)}
    return}
  if(q.delall){if(await del('events',q.delall)){closeSheet();render();toast('Gelöscht')}return}
  if(q.delone){const e=S.events[q.delone];const n={...e,skip:[...(e.skip||[]),q.date]};if(await write('events',e.id,n)){closeSheet();render();toast('Für diesen Tag entfernt')}return}
});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
$('#fab').addEventListener('click',()=>openSheet(null));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.dataset?.open)e.target.click()});
document.addEventListener('submit',async e=>{if(e.target.id!=='rf')return;e.preventDefault();
  const wk=wkId(pd(S.cur)),r={rating:S.rate||null,good:$('#r1').value.trim(),bad:$('#r2').value.trim(),next:$('#r3').value.trim(),saved:new Date().toISOString()};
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
