(function(){'use strict';const KEY='zenkoku3d-miru-v1';const GENRES=[['kihon','基本データ'],['tetsudo','鉄道'],['nou','農畜産'],['gyo','魚介'],['shoku','食べ物'],['kanko','観光'],['rekishi','歴史・文化'],['shizen','自然・生きもの']];const ALL=GENRES.map(([k])=>k);const on=new Set(ALL);try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(s)&&s.some((g)=>ALL.includes(g))){on.clear();s.forEach((g)=>ALL.includes(g)&&on.add(g));}
}catch(e){}
const all=()=>on.size===ALL.length;const save=()=>{try{if(all())localStorage.removeItem(KEY);else localStorage.setItem(KEY,JSON.stringify([...on]));}catch(e){}};const any=(g)=>all()||!g||!g.length||g.some((x)=>on.has(x));const boxes=[];function press(k){if(k==='all'){ALL.forEach((g)=>on.add(g));}
else if(all()){on.clear();on.add(k);}
else if(on.has(k)){on.delete(k);if(!on.size)ALL.forEach((g)=>on.add(g));}
else{on.add(k);if(all()){}}
save();sync();dispatchEvent(new Event('miru'));}
function sync(){for(const box of boxes)for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.g==='all'?all():!all()&&on.has(b.dataset.g)));}
function chipsInto(box){for(const[k,name]of[['all','全部']].concat(GENRES)){const b=document.createElement('button');b.type='button';b.dataset.g=k;b.textContent=name;b.addEventListener('click',()=>press(k));box.appendChild(b);}
boxes.push(box);sync();}
const label=()=>(all()?'全部':GENRES.filter(([k])=>on.has(k)).map(([,n])=>n).join('・'));for(const q of['#o-miru','#fuda .chips.miru']){const box=document.querySelector(q);if(box)chipsInto(box);}
window.MIRU={GENRES,any,chipsInto,label,has:(g)=>on.has(g),get all(){return all();},get state(){return all()?['all']:[...on];},set:(list)=>{on.clear();(list&&list.length?list:ALL).forEach((g)=>ALL.includes(g)&&on.add(g));if(!on.size)ALL.forEach((g)=>on.add(g));save();sync();dispatchEvent(new Event('miru'));},};})();
