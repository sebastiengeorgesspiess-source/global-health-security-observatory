(()=>{
const params=new URLSearchParams(location.search),de=(params.get('read')||params.get('lang'))==='de',t=(a,b)=>de?a:b,loc=t('de-CH','en-GB');
const fmt=(v,d=2)=>Number.isFinite(v)?v.toLocaleString(loc,{maximumFractionDigits:d}):'—',esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const design=`*{box-sizing:border-box}:host([hidden]){display:none!important}:host{display:block;margin:18px 0;font:16px/1.48 system-ui,sans-serif;color:#eaf5ff;--a:#91ebd5;--b:#91ccff;--line:#2a485c;min-width:0;max-width:100%}
 h2,h3,p{margin:0}h2{font:clamp(24px,2.2vw,36px)/1.15 Georgia,serif;letter-spacing:-.02em}h3{font-size:18px;line-height:1.24}.kicker{font:bold 12px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.105em;color:var(--a);margin-bottom:9px}
 article{border:1px solid var(--line);border-radius:11px;padding:clamp(15px,1.6vw,28px);min-width:0;background:radial-gradient(ellipse at right top,#17344780,transparent 64%),linear-gradient(120deg,#0c1e2e,#07131f)}
 .row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.row>*{min-width:0}
 label,small,.note{font-size:14px;color:#bed0de;display:block}strong{color:#fff}button,select,input{box-sizing:border-box;max-width:100%;min-width:0;min-height:43px;font:inherit;font-size:16px;background:#0c2233;color:#e5f4fc;border-radius:6px;border:1px solid #46677d;padding:8px 11px;accent-color:var(--a)}input::placeholder{color:#aec2d1}button,select,input[type=range]{cursor:pointer}button:hover,button[aria-pressed=true]{color:#081925;background:var(--a)}:focus-visible{outline:3px solid #ffc179;outline-offset:3px}svg{display:block;width:100%;overflow:visible}a{color:var(--a)}.value{font:clamp(29px,2.8vw,45px)/1.15 Georgia,serif;color:var(--a);font-variant-numeric:lining-nums}.tools{display:flex;flex-wrap:wrap;gap:10px;margin:15px 0}.tools label{flex:1 1 132px;min-width:0}.tools select,.tools input{width:100%;display:block;margin-top:4px}.sep{border-top:1px solid var(--line);padding-top:12px;margin-top:14px}.num{font-variant-numeric:tabular-nums}.muted{color:#bed0de}
 @media(max-width:500px){.tools select{font-size:16px;padding:8px 4px}.tools label{flex-basis:118px}small,.note{font-size:13px}}`;
const mount=(node,html,css='',how='after')=>{const host=document.createElement('div');host.lang=t('de','en');host.setAttribute('translate','no');node[how](host);const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+design+css+'</style>'+html;return id=>root.getElementById(id)};

const feed=document.getElementById('feed'),country=document.getElementById('countryA'),sel=document.querySelector('.health-selection');
if(!feed||!country||!sel)return;
const box=mount(feed,`<small id="hx-latest"></small><details><summary>${t('Meldungen durchsuchen und filtern','Search and filter notices')}</summary><div class="tools"><label style="flex:3 1 215px">${t('WHO-Meldungen durchsuchen','Search WHO notices')}<input type="search" id="hx-query" placeholder="${t('Thema oder Land, z. B. China','Topic or country, e.g. China')}"></label><label>${t('Zeitraum','Published')}<select id="hx-age"><option value="0">${t('Alle im Datensatz','All in dataset')}</option><option value="30">${t('Letzte 30 Tage','Past 30 days')}</option><option value="90">${t('Letzte 90 Tage','Past 90 days')}</option></select></label><label>${t('Sortieren','Order')}<select id="hx-order"><option value="desc">${t('Neueste zuerst','Newest first')}</option><option value="asc">${t('Älteste zuerst','Oldest first')}</option></select></label></div><div class="row"><span id="hx-count" role="status"></span><button type="button" id="hx-reset">${t('Zurücksetzen','Reset')}</button></div></details>`,`summary{color:var(--a);min-height:44px;line-height:1.45;padding:11px 0;cursor:pointer;font-weight:600}details[open]{padding-bottom:12px;border-bottom:1px solid var(--line)}:host{margin:0 16px 18px}#hx-count{color:var(--a);font-weight:600}#hx-latest{display:block;font-size:14px;line-height:1.45}`,'before');
const profile=mount(sel,`<article><div class="row"><div><div class="kicker">${t('Länderprofil','Country profile')}　 /　${t('Weltbank','World Bank')}</div><h2 id="hx-name"></h2></div><button id="hx-goto" type="button"></button></div><div id="hx-grid"></div><div class="note sep" id="hx-note"></div></article>`,`#hx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:20px;margin-top:18px}#hx-grid section{border-top:2px solid #396b83;padding-top:10px}#hx-grid b{font-size:15px}#hx-grid .value{font-size:31px;margin:6px 0}#hx-grid .row{gap:4px}#hx-grid svg{margin:8px 0 3px}#hx-grid small{font-size:13px}.old{color:#ffd093}.drift{color:#9ae7da!important;margin-top:8px}.match{display:flex;align-items:baseline;justify-content:space-between;gap:6px;margin:12px 0 5px;font-size:15px}.match strong{color:var(--a);white-space:nowrap}.meter{background:#243947;border-radius:4px;height:8px;margin-bottom:10px}.meter i{height:100%;display:block;border-radius:4px}.match span{overflow-wrap:anywhere}#hx-grid section{min-width:0}#hx-grid small{line-height:1.45}#hx-grid .value{color:var(--a)}#hx-grid svg{width:100%;max-height:80px}#hx-grid{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:1020px){#hx-grid{grid-template-columns:1fr 1fr}}@media(max-width:525px){#hx-grid{grid-template-columns:1fr;gap:16px}article{padding:14px}#hx-grid section{padding-top:12px}#hx-grid svg{max-height:60px}#hx-goto{font-size:14px}}`);
const other=document.getElementById('countryB'),selectB=document.createElement('label');
selectB.className='od-pair';selectB.setAttribute('translate','no');selectB.textContent=t('Vergleichsland','Compare with');
other.parentElement.querySelector('span').hidden=true;
sel.append(selectB);selectB.append(other);selectB.hidden=true;
other.addEventListener('change',drawProfile);
function matched(a,b,k,unit){
 const values=x=>{const v=x?.values?.[k],m={...v?.timeline};if(Number.isFinite(v?.year)&&Number.isFinite(v?.value))m[v.year]=v.value;return m};
 const va=values(a),vb=values(b),year=Object.keys(va).filter(y=>/^\d{4}$/.test(y)&&Number.isFinite(va[y])&&Number.isFinite(vb[y])).sort().at(-1);
 if(!year)return '<small>'+t('Kein gemeinsames Messjahr','No common observation year')+'</small>';
 const max=unit==='%'?100:Math.max(va[year],vb[year],1e-9);
 return '<small>'+t('Gemeinsames Jahr','Common year')+' · '+year+'</small>'+[a,b].map((c,i)=>{
  const v=(i?vb:va)[year];return '<div class="match"><span>'+esc(countryName(c))+'</span><strong>'+fmt(v)+(unit==='%'?' %':'')+'</strong></div><div class="meter"><i style="width:'+Math.max(0,Math.min(100,v*100/max))+'%;background:'+(i?'#92c5ff':'#91ebd5')+'"></i></div>'
 }).join('')+'<small>'+(unit==='%'?t('Kinder, 12–23 Monate','Children, 12–23 months'):unit)+'</small>'
}
function change(r,unit){
 const entries=Object.entries(r?.timeline||{}).filter(([k,v])=>/^\d{4}$/.test(k)&&Number.isFinite(v)&&Number(k)<r?.year&&Number(k)>=r.year-10).sort();
 if(!entries.length||!Number.isFinite(r.value))return '';
 const [yr,val]=entries[0],delta=r.value-val;
 return '<small class="drift">'+(delta>0?'+':'')+fmt(delta)+(unit==='%'?t(' Prozentpunkte',' percentage points'):' '+unit)+' '+t('seit ','since ')+yr+'</small>'
}

const shell=profile('hx-grid').getRootNode().host;
const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const date=v=>new Date(v+'T00:00:00Z').toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const names=new Intl.DisplayNames([loc],{type:'region'});
const countryName=c=>/^[A-Z]{2}$/.test(c.iso2)?names.of(c.iso2):c.name;
let data,notices=[];
function renderFeed(){
 const group=new Map(),query=clean(box('hx-query').value),days=+box('hx-age').value,asc=box('hx-order').value==='asc';
 const today=Date.parse(new Date().toISOString().slice(0,10));
 const matches=notices.filter(n=>(!days||Date.parse(n.date)>=today-(days-1)*86400000)&&(!query||n.find.includes(query)));
 for(const rec of matches){const id=rec.title.trim().toLowerCase();if(!group.has(id))group.set(id,[]);group.get(id).push(rec)}
 box('hx-count').textContent=t(matches.length+(matches.length===1?' Meldung':' Meldungen')+' · '+group.size+(group.size===1?' Thema':' Themen'),matches.length+(matches.length===1?' notice':' notices')+' · '+group.size+(group.size===1?' topic':' topics'));
 box('hx-latest').textContent=(notices.length?t('Zuletzt veröffentlicht am ','Last published ')+date(notices[0].date)+' · ':'')+t('Titel und Kurztexte im englischen Original.','Titles and summaries in the original English.');
 feed.setAttribute('translate','no');feed.replaceChildren();
 const sorted=[...group.values()].sort((a,b)=>(asc?1:-1)*a[0].date.localeCompare(b[0].date));
 for(const entries of sorted){
   const item=document.createElement('details'),r=entries[0];item.className='notice-group';
   item.innerHTML='<summary><time datetime="'+esc(r.date)+'">'+esc(date(r.date))+'</time><strong lang="en">'+esc(r.title)+'</strong><span>'+(entries.length>1?entries.length+' × WHO':'WHO')+'</span></summary>';
   for(const n of entries){
    const a=document.createElement('a'),article=document.createElement('article'),p=document.createElement('p');
    p.lang='en';p.textContent=n.summary||'';a.textContent=date(n.date)+t(' · WHO-Meldung öffnen ↗',' · Open WHO notice ↗');
    try{const u=new URL(n.url);if(u.protocol==='https:'&&/(^|\.)who\.int$/i.test(u.hostname)){a.href=u.href;a.rel='noopener noreferrer';a.target='_blank';article.append(a)}}catch{}
    article.append(p);item.append(article);
   }
   if(!feed.childElementCount)item.open=true;feed.append(item)
 }
 if(!group.size)feed.textContent=t('Keine passenden Meldungen in diesem Datensatz.','No matching notices in this dataset.');
}
const metrics=[['measles',t('Masernimpfung','Measles vaccination'),'%'],['dtp3',t('DTP · 3 Dosen','DTP · 3 doses'),'%'],['beds',t('Spitalbetten','Hospital beds'),t('je 1’000 Personen','per 1,000 people')],['physicians',t('Ärztinnen und Ärzte','Physicians'),t('je 1’000 Personen','per 1,000 people')]];
function spark(r){
 const pts=Object.entries(r?.timeline||{}).filter(([k,v])=>/^\d{4}$/.test(k)&&Number.isFinite(v)).sort().slice(-12);
 if(pts.length<2)return '<small>'+t('Keine Zeitreihe','No series')+'</small>';
 const values=pts.map(v=>v[1]),min=Math.min(...values),delta=Math.max(...values)-min;
 const xy=pts.map(([k,v])=>[6+200*(k-pts[0][0])/(pts.at(-1)[0]-pts[0][0]),delta?39-30*(v-min)/delta:24]);
 return '<svg role="img" aria-label="'+esc(pts.map(([k,v])=>k+' · '+fmt(v)).join(', '))+'" viewBox="0 0 212 47"><path d="M6 40H206" stroke="#365468"/><path fill="none" stroke="#87ddce" stroke-width="2" d="'+xy.map(([x,y],i)=>(i&&pts[i][0]-pts[i-1][0]===1?'L':'M')+x+','+y).join(' ')+'"/>'+xy.map(([x,y],i)=>'<circle r="3" cx="'+x+'" cy="'+y+'" fill="#9deede"><title>'+pts[i][0]+' · '+fmt(pts[i][1])+'</title></circle>').join('')+'</svg><small class="row"><span>'+pts[0][0]+'</span><span>'+pts.at(-1)[0]+'</span></small>'
}
function drawProfile(){
 const choice=document.querySelector('[data-health-view][aria-pressed=true]')?.dataset.healthView;
 const c=data?.countries?.find(x=>x.iso3===country.value);shell.hidden=!c||choice==='outbreaks';
 selectB.hidden=choice!=='compare';if(shell.hidden)return;
  const peer=choice==='compare'?data?.countries?.find(x=>x.iso3===other.value):null;
 profile('hx-name').textContent=countryName(c)+(peer?' / '+countryName(peer):'');
 profile('hx-goto').textContent=choice==='compare'?t('Zum Länderprofil','View profile'):t('Länder vergleichen','Compare countries');
 profile('hx-goto').onclick=()=>document.querySelector('[data-health-view='+(choice==='compare'?'care':'compare')+']').click();
 profile('hx-grid').innerHTML=metrics.map(([k,title,unit])=>{
  if(peer)return '<section><b>'+title+'</b>'+matched(c,peer,k,unit)+'</section>';
  const r=c.values?.[k],available=Number.isFinite(r?.value)&&Number.isFinite(r?.year),older=available&&new Date().getUTCFullYear()-r.year>5;
  return '<section><b>'+title+'</b><div class="value">'+(available?fmt(r.value)+(unit==='%'?' %':''):'—')+'</div><small class="'+(older?'old':'')+'">'+(available?((unit==='%'?t('Kinder, 12–23 Monate','Children, 12–23 months'):unit)+' · '+r.year+(older?t(' · älter als 5 Jahre',' · over 5 years old'):'')):t('Keine Angabe','No data'))+'</small>'+spark(r)+change(r,unit)+'</section>'
 }).join('');
 profile('hx-note').textContent=peer?(c===peer?t('Beide Felder zeigen dasselbe Land.','Both selections show the same country.'):t('Je Kennzahl gilt das jüngste gemeinsame Jahr. Die Balken beginnen bei null. Impfquoten reichen bis 100 %, die übrigen Skalen bis zum höheren Wert.','Each indicator uses the latest year available for both countries. Bars start at zero and extend to 100% for vaccination rates or to the higher value for other indicators.')):t('Pro Kennzahl sind bis zu zwölf verfügbare Jahreswerte mit eigener Skala dargestellt. Lücken bleiben offen. Vergleichen Sie nur Werte mit gleichem Bezugsjahr.','Each indicator shows up to twelve available annual values on its own scale. Gaps are left open. Compare figures for the same year.');
}
function init(d){
 data=d;
  const options=d.countries.map(row=>[row.iso3,countryName(row)]).sort((a,b)=>a[1].localeCompare(b[1],loc));
  for(const input of [country,other]){
    const selected=input.value;input.setAttribute('translate','no');
    input.replaceChildren(...options.map(([iso,title])=>new Option(title,iso)));input.value=selected;
    input.setAttribute('aria-label',input===country?t('Land','Country'):t('Vergleichsland','Compare with'));
  }
 const places=d.countries.map(c=>[clean(c.name),clean(countryName(c))]).filter(([a,b])=>a.length>3&&a!==b);
 notices=d.notices.filter(n=>n.title&&Date.parse(n.date)<=Date.now()&&/^\d{4}-\d\d-\d\d$/.test(n.date)).map(n=>{const text=clean(n.title+' '+n.summary);return {...n,find:text+' '+places.filter(([name])=>text.includes(name)).map(v=>v[1]).join(' ')}}).sort((a,b)=>b.date.localeCompare(a.date));
 renderFeed();drawProfile()
}
box('hx-query').oninput=box('hx-age').onchange=box('hx-order').onchange=renderFeed;
box('hx-reset').onclick=()=>{box('hx-query').value='';box('hx-age').value='0';box('hx-order').value='desc';renderFeed()};
country.addEventListener('change',drawProfile);document.querySelector('.health-views').addEventListener('click',drawProfile);
window.addEventListener('health-ready',ev=>init(ev.detail));if(typeof dataset!=='undefined'&&dataset?.countries)init(dataset);
})()