'use strict';
(()=> {
const BASE='/_site-traffic/', KEY='site-visitor-tab-v1', PRIOR={'/':true,'/index.html':true,'/news.html':true};
if(!PRIOR[location.pathname])return;
let started=false;
const fmt=new Intl.NumberFormat('en-US');
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
function safeNumber(x){return Number.isSafeInteger(x)&&x>=0}
function render(data){
if(!data||!safeNumber(data.total)||!safeNumber(data.today)||!safeNumber(data.sessionsApprox)||!Array.isArray(data.countries))throw Error('bad summary');
let name;try{name=new Intl.DisplayNames(['en'],{type:'region'})}catch{}
for(const w of document.querySelectorAll('[data-visitor-widget]')){
w.replaceChildren(el('h3','Site visits','sv-title'));
const grid=el('div',undefined,'sv-counts');
for(const [title,value] of [['Today (UTC)',data.today],['Total page views',data.total]]){const c=el('div',undefined,'sv-stat');c.append(el('strong',fmt.format(value)),el('small',title));grid.append(c)}
w.append(grid);
w.append(el('p','Approx. tab sessions: '+fmt.format(data.sessionsApprox),'sv-note'));
if(data.countries.length){w.append(el('h4','Visitors by country / region','sv-subtitle'));const list=el('ul',undefined,'sv-list');const max=Math.max(...data.countries.map(r=>safeNumber(r.views)?r.views:0),1);for(const v of data.countries){if(!/^[A-Z]{2}$/.test(v.country)||!safeNumber(v.views)||v.views<5)continue;const row=el('li',undefined,'sv-country');const head=el('div',undefined,'sv-country-top');let region;try{region=name?.of(v.country)}catch{}head.append(el('span',region||v.country),el('b',fmt.format(v.views)));const bar=el('div',undefined,'sv-track'),fill=el('span');fill.style.width=Math.min(100,v.views/max*100).toFixed(1)+'%';bar.append(fill);row.append(head,bar);list.append(row);}w.append(list);}
else w.append(el('p','Country / region statistics will appear after sufficient visits.','sv-note'));
w.append(el('p','First-party aggregate counts; approximate location from network metadata, no IP stored or tracking cookies. Low-volume locations hidden. Updates may be delayed.','sv-note'));
}}
function unavailable(){for(const w of document.querySelectorAll('[data-visitor-widget]')){w.replaceChildren(el('h3','Site visits','sv-title'),el('p','Visitor statistics temporarily unavailable.','sv-note'));}}
async function begin(){if(started||document.visibilityState==='hidden')return;started=true;document.removeEventListener('visibilitychange',begin);
const optOut=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
if(!optOut){let newTabSession=null;try{newTabSession=sessionStorage.getItem(KEY)!=='1'}catch{}
try{const r=await fetch(BASE+'view',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({newTabSession}),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true,signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(4500):undefined});if(r.ok&&newTabSession!==null){try{sessionStorage.setItem(KEY,'1')}catch{}}}catch{}}
if(!document.querySelector('[data-visitor-widget]'))return;
try{const r=await fetch(BASE+'summary',{credentials:'omit',referrerPolicy:'no-referrer',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(4500):undefined});if(!r.ok)throw Error('unavailable');render(await r.json());}catch{unavailable()}}
if(document.visibilityState==='hidden')document.addEventListener('visibilitychange',begin);else begin();
})();
