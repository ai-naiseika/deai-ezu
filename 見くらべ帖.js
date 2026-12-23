(function(){'use strict';const M=window.MAP3D,D=window.MIKURABE,IN=window.INTRO;if(!M||!D||!IN||window.MIKU)return;const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};const btn=(cls,text,f)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',f);return b;};const NS='http://www.w3.org/2000/svg';const svg=(tag,attrs)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);return e;};const R=(e,s,pref)=>(window.RUBY?RUBY.text(e,s,pref,true):((e.textContent=s),e));const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const byN=new Map(M.P.map((p)=>[p.n,p])),nameOf=(n)=>byN.get(n).name;const REG=[['北海道・東北',1,7],['関東',8,14],['中部',15,23],['近畿',24,30],['中国',31,35],['四国',36,39],['九州・沖縄',40,47]];const spotAt=new Map((IN.spots||[]).map((s)=>[s.pref + '|' + s.name,s]));const label=(q)=>q.h||q.n;const eraName=(e)=>(e==='年不詳'?'年のわからない話':e + '時代');const css=el('style');css.textContent=`
  #mikurabe, #hito.side { position: fixed; z-index: 7; left: auto; right: 16px; top: 16px; bottom: max(calc(var(--bar-h, 74px) + 22px), 104px); width: 372px; max-height: none; transform: none; box-sizing: border-box;
    background: rgba(250,244,226,.98); border: 1.6px solid var(--gold); box-shadow: 0 8px 22px rgba(60,40,10,.22); color: var(--ink); }
  #mikurabe { display: flex; flex-direction: column; visibility: hidden; }
  #mikurabe.open { visibility: visible; }
  #mikurabe.away { visibility: hidden; }
  #mikurabe button { font-family: inherit; color: var(--ink); cursor: pointer; }
  #mikurabe .top { flex: none; display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-bottom: 1px solid #e0d3b0; }
  #mikurabe .top button, #hito.side .back { min-height: 34px; padding: 3px 11px; font-size: 14px; font-weight: 700; border: 1.4px solid var(--ink); background: #fffdf6; white-space: nowrap; cursor: pointer; color: var(--ink); }
  #mikurabe .top button[aria-pressed="true"] { background: var(--shu); border-color: var(--shu); color: #fffaf0; }
  #mikurabe .top .x { margin-left: auto; min-width: 36px; padding: 3px 0; font-size: 18px; line-height: 1; border-color: #b9ad8f; }
  #mikurabe .top b { font-size: 18px; color: var(--shu); }
  #mikurabe .body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-anchor: none; padding: 8px 12px 14px; overscroll-behavior: contain; }
  #mikurabe .body:focus { outline: none; }
  #mikurabe .foot { flex: none; display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-top: 1px solid #e0d3b0; }
  #mikurabe .foot[hidden] { display: none; }
  #mikurabe .foot button { flex: 1 1 0; min-height: 40px; font-size: 15px; font-weight: 700; border: 1.4px solid var(--ink); background: #fffdf6; white-space: nowrap; }
  #mikurabe .foot span { flex: none; font-size: 13px; color: #6a6250; font-weight: 700; }
  #mikurabe .lead { margin: 0 0 8px; font-size: 13.5px; line-height: 1.75; color: #5a5242; }
  #mikurabe .lead .ruby-tg { margin-left: 6px; }
  #mikurabe .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 0 0 10px; }
  #mikurabe .tabs button { min-height: 42px; font-size: 17px; font-weight: 700; border: 1.6px solid var(--ink); background: #fffdf6; }
  #mikurabe .tabs button[aria-selected="true"] { background: var(--ink); color: #fffaf0; }
  #mikurabe .pick { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 0 0 10px; }
  #mikurabe .pick button { min-height: 50px; padding: 5px 8px; text-align: left; border: 1.3px solid #b9ad8f; background: #fffdf6; line-height: 1.35; }
  #mikurabe .pick button b { display: block; font-size: 16px; }
  #mikurabe .pick button small { font-size: 12px; color: #6a6250; }
  #mikurabe .pick button.last { border-color: var(--shu); box-shadow: inset 3px 0 0 var(--shu); }
  #mikurabe .pg { margin: 0 0 4px; font-size: 13px; font-weight: 700; color: #6a6250; }
  #mikurabe .reg { display: flex; width: 100%; align-items: baseline; gap: 8px; margin: 12px 0 4px; padding: 5px 2px; border: 0; border-bottom: 1.6px solid var(--gold); background: none; font-size: 15px; font-weight: 700; text-align: left; }
  #mikurabe .reg small { margin-left: auto; font-size: 12px; font-weight: 400; color: #2a5a8a; }
  #mikurabe .pf { display: grid; grid-template-columns: 3.4em 1fr; gap: 4px; padding: 4px 0; border-bottom: 1px dotted #d8c89c; }
  #mikurabe .pf > b { padding-top: 9px; font-size: 13px; color: #8a3a2a; white-space: nowrap; }
  #mikurabe .its { display: flex; flex-wrap: wrap; gap: 4px; }
  #mikurabe .it { min-height: 36px; max-width: 100%; box-sizing: border-box; padding: 3px 9px; border: 1.2px solid #cdbf97; background: #fffdf6; font-size: 14px; font-weight: 700; line-height: 1.35; text-align: left; }
  #mikurabe .it .yo { display: block; font-size: 10px; font-weight: 400; color: #6a6250; line-height: 1.2; }
  #mikurabe .it .more { display: block; font-size: 10.5px; font-weight: 400; color: #6a6250; }
  #mikurabe .it.q { min-width: 44px; text-align: center; color: #8a7d60; border-style: dashed; }
  #mikurabe .it.on, #mikurabe .row.on { border-color: var(--shu); background: #fbe9c6; }
  body.no-ruby #mikurabe .yo { display: none; }
  #mikurabe h3 { margin: 2px 0 0; font-size: 23px; line-height: 1.45; }
  #mikurabe h3.long { font-size: 18px; }
  #mikurabe .yomi { display: block; font-size: 12.5px; font-weight: 400; color: #6a6250; line-height: 1.4; }
  body.no-ruby #mikurabe .yomi { display: none; }
  #mikurabe .where { margin: 2px 0 8px; font-size: 16px; font-weight: 700; color: var(--shu); }
  #mikurabe .note { margin: 0 0 10px; font-size: 16px; line-height: 1.95; }
  #mikurabe dl { display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; margin: 0 0 10px; font-size: 13.5px; line-height: 1.7; }
  #mikurabe dt { color: #6a6250; white-space: nowrap; } #mikurabe dd { margin: 0; font-weight: 700; }
  #mikurabe details { font-size: 12.5px; color: #6a6250; } #mikurabe summary { cursor: pointer; padding: 6px 0; color: #2a5a8a; }
  #mikurabe details ul { margin: 0 0 4px; padding-left: 1.3em; line-height: 1.7; } #mikurabe details a { color: #2a5a8a; word-break: break-all; }
  #mikurabe .src { margin: 12px 0 0; font-size: 12px; line-height: 1.7; color: #6a6250; } #mikurabe .src a { color: #2a5a8a; }
  #mikurabe .big { display: block; width: 100%; min-height: 46px; margin: 8px 0; font-size: 17px; font-weight: 700; border: 0; background: var(--shu); color: #fffaf0; }
  #mikurabe h3.q { font-size: 54px; line-height: 1.3; text-align: center; color: #b9ad8f; }
  #mikurabe .ask { margin: 6px 0; font-size: 15px; line-height: 1.8; }
  #mikurabe .row { display: block; width: 100%; margin: 0 0 5px; padding: 6px 9px 7px; border: 1.2px solid #ddcfa8; background: #fffdf6; text-align: left; font-weight: 400; }
  #mikurabe .row .hd { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: 13.5px; font-weight: 700; line-height: 1.7; }
  #mikurabe .row .yr { font-size: 16px; color: var(--shu); } #mikurabe .row .pr { font-size: 12px; font-weight: 400; color: #6a6250; }
  #mikurabe .row .tx { display: block; font-size: 13.5px; line-height: 1.95; }
  #mikurabe .noyr { margin: 14px 0 6px; padding-bottom: 4px; border-bottom: 1.6px solid var(--gold); font-size: 14px; font-weight: 700; }
  #hito.side { overflow-y: auto; padding: 10px 14px; }
  #hito.side .back { position: sticky; top: -10px; z-index: 1; display: block; width: calc(100% + 28px); margin: -10px -14px 10px; min-height: 42px; border: 0; border-bottom: 1.4px solid var(--gold); text-align: left; }
  #hito.side .head b { font-size: 21px; } #hito.side .head .pr { margin-left: auto; font-size: 15px; font-weight: 700; color: var(--shu); white-space: nowrap; } #hito.side p { font-size: 15px; }
  #hito.side details.hist summary { font-size: 15px; } #hito.side details.hist li { font-size: 14.5px; line-height: 1.85; padding: 2px 6px; }
  #hito.side details.hist li.now { background: #fbe9c6; box-shadow: inset 3px 0 0 var(--shu); }
  #mikurabe-t { position: fixed; left: 34px; top: 26px; pointer-events: none; display: none; }
  body.mikurabe #mikurabe-t { display: block; }
  #mikurabe-t b { display: inline-block; font-size: 40px; color: var(--shu); border: 2.5px solid var(--shu); padding: 0 12px 3px; line-height: 1.25; background: rgba(250,244,226,.9); }
  #mikurabe-t span { display: table; margin: 5px 0 0; padding: 1px 9px 2px; font-size: 15px; font-weight: 700; background: rgba(250,244,226,.9); }
  #mikurabe-l { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: hidden; display: none; }
  body.mikurabe #mikurabe-l { display: block; }
  #mikurabe-l path { fill: none; stroke-linecap: round; }
  #mikurabe-l .rim { stroke: #fffaf0; } #mikurabe-l .dot { stroke: var(--shu); } #mikurabe-l.era .dot { stroke: #35507a; }
  #mikurabe-l .halo { stroke: rgba(255,226,120,.5); } #mikurabe-l .hrim { stroke: var(--ink); } #mikurabe-l .hot { stroke: #ffd24a; }
  #mikurabe-l circle { fill: none; stroke: var(--shu); stroke-width: 3.2; } #mikurabe-l circle.in { stroke: #fffaf0; stroke-width: 7; }
  #mikurabe-l text { font-size: 13px; font-weight: 700; fill: var(--ink); stroke: #fffaf0; stroke-width: 3.6px; stroke-linejoin: round; paint-order: stroke; }
  #mikurabe-l text.on { font-size: 15px; fill: #a42c1a; } #mikurabe-l text.ken { font-size: 12px; fill: #fffaf0; stroke: rgba(42,49,70,.8); stroke-width: 4.5px; }
  body.mikurabe :is(#title, #search, #deai-open, #mame-open, #fuda-open, #fuda, #mame, #lamp, #ranks, #pins, #note, #place, .kasumi) { display: none !important; }
  @media (max-width: 1100px) and (min-width: 701px) { #mikurabe, #hito.side { width: 320px; } #mikurabe-t b { font-size: 30px; } }
  @media (max-width: 700px) and (orientation: portrait), (max-width: 700px) and (min-height: 521px) {
    #mikurabe, #hito.side { left: 6px; right: 6px; top: auto; bottom: 6px; width: auto; height: 45vh; }
    #mikurabe-t { left: 10px; top: 8px; } #mikurabe-t b { font-size: 24px; padding: 0 8px 2px; border-width: 2px; } #mikurabe-t span { margin: 3px 0 0 2px; font-size: 12.5px; max-width: 46vw; line-height: 1.45; }
    body.mikurabe #bar { display: none; }
    body.mikurabe #compass { top: 8px; } body.mikurabe #zoom { top: 60px; }
    #mikurabe .top { padding: 5px 7px; } #mikurabe .body { padding: 7px 10px 12px; } #mikurabe .foot { padding: 5px 7px; }
  }
  @media (max-height: 520px) and (orientation: landscape) {
    #mikurabe, #hito.side { right: 8px; top: 8px; bottom: 8px; width: clamp(270px, 42vw, 360px); }
    #mikurabe-t { left: 12px; top: 8px; } #mikurabe-t b { font-size: 24px; padding: 0 8px 2px; border-width: 2px; } #mikurabe-t span { margin: 3px 0 0 2px; font-size: 12px; max-width: 30vw; line-height: 1.45; }
    body.mikurabe #bar { display: none; }
    body.mikurabe #compass { right: calc(clamp(270px, 42vw, 360px) + 16px); }
    #mikurabe .top { padding: 4px 6px; gap: 4px; } #mikurabe .top button { padding: 3px 8px; font-size: 13px; } #mikurabe .foot { padding: 4px 6px; } #mikurabe .foot button { min-height: 36px; }
    #mikurabe .body { padding: 6px 9px 12px; }
  }
`;document.head.appendChild(css);const layer=svg('svg',{id:'mikurabe-l','aria-hidden':'true'});const L={},WIDTH={rim:11.5,dot:7.5,halo:24,hrim:14,hot:10.5};for(const k of['rim','dot','halo','hrim','hot']){L[k]=svg('path',{class:k});layer.appendChild(L[k]);}
const ringIn=svg('circle',{class:'in',r:12}),ring=svg('circle',{r:12}),texts=svg('g',{});layer.append(ringIn,ring,texts);document.getElementById('labels').before(layer);const title=el('div');title.id='mikurabe-t';const win=el('div'),top=el('div','top'),body=el('div','body'),foot=el('div','foot');win.id='mikurabe';win.setAttribute('role','dialog');win.setAttribute('aria-label','見くらべ帖');body.tabIndex= -1;foot.hidden=true;win.append(top,body,foot);document.body.append(title,win);const icon=document.getElementById('mikurabe-open');const S={mode:'menu',tab:'種類',K:null,E:null,i: -1,row: -1,hide:false,seen:new Set(),reg: -1};let on=false,P=[],order=[],lit=new Set(),hov= -1,ui=[],before=null,rest=null,token=0,wait=false,offAt= -1e9,topKeep=0;const E={};D.got=(e,ver,d)=>{if(ver===D.ver){E[e]=d;if(window.RUBY)RUBY.more(d.yomi);}};const toast=(s)=>{const t=document.getElementById('mame-toast');t.textContent=s;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),5000);};const rect=(q)=>{const e=typeof q==='string'?document.querySelector(q):q;if(!e||!e.offsetWidth)return null;const s=getComputedStyle(e);return s.display==='none'?null:e.getBoundingClientRect();};function measure(){ui=[];for(const q of[win,title,'#bar','#compass','#zoom']){const r=rect(q);if(r)ui.push([r.left,r.top,r.right,r.bottom]);}
}
function area(){const W=M.vw,H=M.vh,w=win.getBoundingClientRect(),side=w.left>W*0.35;let l=10,t=10,r=W - 10,b=H - 10;if(side)r=w.left - 12;else b=w.top - 8;const bar=rect('#bar'),zoom=rect('#zoom'),cp=rect('#compass');if(bar)b=Math.min(b,bar.top - 8);if(zoom){if(zoom.left<W*0.3)l=zoom.right + 4;else if(!side)r=Math.min(r,zoom.left - 4);}
if(cp&&!side&&cp.left>W*0.6)r=Math.min(r,cp.left - 4);return[l / W*2 - 1,r / W*2 - 1,1 - b / H*2,1 - t / H*2];}
const whole=()=>M.fit(0,1.15,null,area());function near(ns,p){const d=25,at_=[];for(const[x0,z0,x1,z1]of ns.map((n)=>byN.get(n).frame))at_.push([x0,z0],[x1,z0],[x0,z1],[x1,z1]);at_.push([p.x - d,p.z - d,p.y],[p.x + d,p.z - d,p.y],[p.x - d,p.z + d,p.y],[p.x + d,p.z + d,p.y]);return M.fit(0,1.05,at_,area());}
const wide=(s)=>[...s].reduce((a,c)=>a + (c.charCodeAt(0)<256?7.5:13),0) + 4;function setPoints(list){const same=new Map();P=list.map((q)=>{const key=q.x + '|' + q.z,j=same.get(key)||0;same.set(key,j + 1);return{x:q.x,z:q.z,k:byN.get(q.n).k,y:M.groundY(byN.get(q.n).k,q.x,q.z),j,name:q.name,w:wide(q.name),sx:0,sy:0,ok:false,side:0};});lit=new Set();hov= -1;shown.clear();texts.textContent='';ring.style.display=ringIn.style.display='none';dirty=true;}
const shown=new Map(),kens=[];let dirty=true,sig='',laid=0,late=false;const hidden=(i)=>S.hide&&!S.seen.has(i);const SIDES=[[8,4.5,0],[-8,4.5,1],[0, -9,0.5],[0,18,0.5],[0, -9,0.5],[0,18,0.5],[0,36,0.5],[0, -26,0.5]];function box(p,s,w,h){const q=SIDES[s],x0=p.sx + q[0] - w*q[2],x=s>3?clamp(x0,4,M.vw - w - 4):x0,y=p.sy + q[1];return[x,y - h*0.82,x + w,y + h*0.24];}
const hits=(a,L_)=>{for(const q of L_)if(a[0]<q[2]&&a[2]>q[0]&&a[1]<q[3]&&a[3]>q[1])return true;return false;};function place(){const gap=clamp(7.8 - Math.log2(M.cam.D / 500)*1.35,3,8.5);const f=clamp(1.12 - Math.log2(M.cam.D / 700)*0.11,0.55,1.1)*(M.vw<700?0.88:1);for(const k in WIDTH)L[k].style.strokeWidth=(WIDTH[k]*f*(S.E&&(k==='rim'||k==='dot')?0.78:1)).toFixed(2);let d='',h='';P.forEach((p,i)=>{const s=M.project(p.x,p.y + M.liftY(p.k),p.z),r=gap*Math.sqrt(p.j),a=p.j*2.39996;p.ok=s.ok;p.sx=s.x + r*Math.cos(a);p.sy=s.y + r*Math.sin(a);if(!s.ok)return;const c=`M${p.sx.toFixed(1)} ${p.sy.toFixed(1)}h.01`;if(lit.has(i)||(S.hide&&S.seen.has(i)))h +=c;else d +=c;});L.rim.setAttribute('d',d);L.dot.setAttribute('d',d);L.halo.setAttribute('d',S.E?h:'');L.hrim.setAttribute('d',h);L.hot.setAttribute('d',h);const c=P[S.i];for(const e of[ring,ringIn]){e.style.display=c&&c.ok?'':'none';if(c&&c.ok){e.setAttribute('cx',c.sx.toFixed(1));e.setAttribute('cy',c.sy.toFixed(1));}
}
}
function ken(q){const[x,y]=M.screenOf(q.p.k);q.t.setAttribute('x',x.toFixed(1));q.t.setAttribute('y',(y + 4).toFixed(1));}
function put(e,b,h){e.setAttribute('x',b[0].toFixed(1));e.setAttribute('y',(b[1] + h*0.82).toFixed(1));}
function layout(){const W=M.vw,H=M.vh,used=ui.slice(),next=new Map(),now=performance.now();for(const e of document.querySelectorAll('#isles .isle')){const r=e.getBoundingClientRect();if(r.width&&e.style.display!=='none')used.push([r.left,r.top,r.right,r.bottom]);}
const pts=P.filter((p)=>p.ok&&p.sx> -20&&p.sx<W + 20&&p.sy> -20&&p.sy<H + 20);const crowd=(b,me)=>{for(const p of pts)if(p!==me&&p.sx>b[0] - 4&&p.sx<b[2] + 4&&p.sy>b[1] - 4&&p.sy<b[3] + 4)return true;return false;};const name=(i)=>{const p=P[i];if(!p||!p.ok||next.has(i)||hidden(i)||(S.E&&!lit.has(i)&&i!==S.i&&i!==hov))return;const strong=i===S.i||i===hov,w=strong?p.w*1.2:p.w,h=strong?18:15;for(const s of strong?[p.side,0,1,2,3,4,5,6,7]:[p.side>3?2:p.side,0,1,2,3]){const b=box(p,s,w,h);if(b[0]<3||b[2]>W - 3||b[1]<3||b[3]>H - 3||hits(b,used)||(!strong&&!S.E&&crowd(b,p)))continue;used.push(b);p.side=s;p.box=b;next.set(i,[b,strong,h]);break;}
};let k=0;const prefs=()=>{for(const p of M.P){const[x,y]=M.screenOf(p.k),w=p.name.length*12 + 6,b=[x - w / 2,y - 9,x + w / 2,y + 7];if(b[0]<3||b[2]>W - 3||b[1]<3||b[3]>H - 3||hits(b,used)||crowd(b,null))continue;used.push(b);const q=kens[k]||(kens[k]={t:svg('text',{class:'ken','text-anchor':'middle'})});k++;q.p=p;if(q.t.textContent!==p.name)q.t.textContent=p.name;ken(q);if(!q.t.isConnected)texts.appendChild(q.t);}
};const near_=0.4987*M.cam.D / H<2.1;name(S.i);name(hov);if(near_&&S.mode!=='menu')prefs();for(const i of new Set([...shown.keys(), ...(S.E?lit:order)]))name(i);if(!near_&&S.mode!=='menu')prefs();for(const[i,t]of shown)if(!next.has(i)){t.remove();shown.delete(i);}
for(const[i,[b,strong,h]]of next){let t=shown.get(i);if(!t){t=svg('text',{});t.textContent=P[i].name;shown.set(i,t);texts.appendChild(t);}
t.setAttribute('class',strong?'on':'');put(t,b,h);}
for(;k<kens.length;k++)kens[k].t.remove();laid=now;late=false;}
M.on('frame',()=>{if(!on)return;const c=M.cam,s=[c.x,c.y,c.z,c.D,c.th,c.ph].map((v)=>v.toFixed(3)).join(),moved=s!==sig;if(!moved&&!dirty&&!late)return;sig=s;if(moved||dirty)place();if(dirty||!moved||performance.now() - laid>140)layout();else{for(const[i,t]of shown){const p=P[i],strong=i===S.i||i===hov,h=strong?18:15;put(t,box(p,p.side,strong?p.w*1.2:p.w,h),h);}
for(const q of kens)if(q.t.isConnected)ken(q);late=true;}
dirty=false;});const coarse=matchMedia('(pointer: coarse)');const at={x:0,y:0};function closest(x,y,lim){let best= -1,d=lim;P.forEach((p,i)=>{if(!p.ok)return;const r=Math.hypot(p.sx - x,p.sy - y);if(r<d){d=r;best=i;}});if(best>=0)return best;for(const i of shown.keys()){const r=P[i].box;if(x>r[0] - 3&&x<r[2] + 3&&y>r[1] - 3&&y<r[3] + 3)return i;}
return -1;}
addEventListener('pointerup',(e)=>{at.x=e.clientX;at.y=e.clientY;},true);addEventListener('pointermove',(e)=>{if(!on||e.pointerType==='touch'||e.buttons)return;const i=e.target.id==='gl'?closest(e.clientX,e.clientY,13): -1;document.getElementById('gl').style.cursor=i>=0?'pointer':'';if(i!==hov){hov=i;dirty=true;}
},{passive:true});M.onDismiss(()=>{if(!on)return false;if(performance.now() - offAt<80)return true;const i=S.mode==='menu'? -1:closest(at.x,at.y,coarse.matches?22:14);if(i>=0){press(i);return true;}
if(S.mode!=='menu'&&closest(at.x,at.y,44)>=0)return true;if(S.mode==='item')back();else close();return true;});function press(i){if(S.E){goRow(E[S.E].rows.findIndex((r)=>r[0]===i));return;}
if(S.hide)S.seen.add(i);item(i,S.hide);}
function show(mode){S.mode=mode;win.classList.toggle('s-list',mode==='list');win.classList.toggle('s-item',mode==='item');foot.hidden=mode!=='item';icon.classList.toggle('on',on);}
function head(back_,label_){top.textContent='';if(back_)top.appendChild(btn('bk',label_,back_));else top.appendChild(el('b',null,'どれを見くらべる？'));if(S.K&&S.mode!=='menu'){const h=btn('hd',S.hide?'名前を出す':'名前をかくす',()=>hide(!S.hide));h.setAttribute('aria-pressed',S.hide?'true':'false');top.appendChild(h);}
const x=btn('x','×',close);x.setAttribute('aria-label','見くらべ帖をとじる');top.appendChild(x);}
function named(big,small){title.textContent='';title.append(el('b',null,big),el('span',null,small));win.setAttribute('aria-label','見くらべ帖：' + big);}
function lead(text){const p=el('p','lead');p.append(R(el('span'),text,null));if(window.RUBY)p.append(RUBY.button());return p;}
function menu(){token++;wait=false;S.K=null;S.E=null;S.i= -1;S.row= -1;S.hide=false;S.seen.clear();rest=null;show('menu');setPoints([]);layer.classList.remove('era');M.highlight(null);head(null);body.textContent='';named('見くらべ帖','同じ仲間を、日本地図で');const tabs=el('div','tabs');tabs.setAttribute('role','tablist');for(const t of['種類','時代']){const b=btn(null,t,()=>{S.tab=t;menu();});b.setAttribute('role','tab');b.setAttribute('aria-selected',S.tab===t?'true':'false');tabs.appendChild(b);}
body.appendChild(tabs);if(S.tab==='種類'){for(const pg of[...new Set(D.kinds.map((k)=>k.page))]){const g=el('div','pick');for(const K of D.kinds.filter((k)=>k.page===pg)){const b=btn(S.last===K.id?'last':null,null,()=>kind(K));b.dataset.kind=K.id;b.append(R(el('b'),K.short,null),el('small',null,`${K.items.length}${K.unit}`));g.appendChild(b);}
body.append(el('p','pg',pg),g);}
}else{const g=el('div','pick');for(const[e,n,m]of D.eras){const b=btn(S.last===e?'last':null,null,()=>era(e));b.dataset.era=e;b.append(R(el('b'),eraName(e),null),el('small',null,`${n}の話・${m}か所`));g.appendChild(b);}
body.append(g);}
body.appendChild(el('p','lead',S.tab==='種類'?'選んだ後に「名前をかくす」を押すと、点だけの地図で自分を試せます。':'選ぶと、その時代の話がある名所が、年の順に並びます。'));body.scrollTop=0;measure();M.view(whole());}
function kind(K){S.K=K;S.E=null;S.last=K.id;S.i= -1;S.reg= -1;rest=null;order=K.items.map((_,i)=>i);layer.classList.remove('era');setPoints(K.items.map((q)=>({x:q.x,z:q.z,n:q.p[0],name:label(q)})));M.view(whole());list(0,true);}
function list(at_,slow){const K=S.K,my= ++token;S.i= -1;dirty=true;show('list');M.highlight(null);head(menu,'‹ 目次');count();measure();body.scrollTop=0;body.textContent='';body.appendChild(lead(S.hide?'点を押すと、名前が出ます。先に頭の中で答えてから、どうぞ。':K.lead));let had= -1;const step=(n)=>{if(my!==token)return;let put_=0;for(;n<=47&&!(slow&&put_>=8);n++){const mine=order.filter((i)=>K.items[i].p.includes(n));if(!mine.length)continue;put_ +=mine.length;const g=REG.findIndex(([,a,b])=>n>=a&&n<=b);if(g!==had){had=g;const r=btn('reg',REG[g][0],()=>region(g));r.dataset.reg=g;r.append(el('small'));body.appendChild(r);regLabel(r);}
const row=el('div','pf'),its=el('div','its');for(const i of mine)its.appendChild(chip(i,n));row.append(el('b',null,nameOf(n)),its);body.appendChild(row);}
if(n>47)tail();else requestAnimationFrame(()=>step(n));};const tail=()=>{const src=el('p','src','一覧：'),u=M.safeUrl(K.list.url),a=el(u?'a':'span',null,K.list.title);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}
src.append(a,`（${K.list.asof}）。点は、代表の市町村などの場所です。`);body.appendChild(src);};if(slow)requestAnimationFrame(()=>step(1));else step(1);if(at_)body.scrollTop=at_;}
function chip(i,n){const q=S.K.items[i],b=btn('it',null,()=>item(i));b.dataset.i=i;if(hidden(i)){b.classList.add('q');b.textContent='？';b.setAttribute('aria-label',nameOf(n) + 'の点へ');return b;}
if(q.y)b.append(el('span','yo',q.y),el('span','nm',label(q)));else b.append(R(el('span','nm'),label(q),q.p[0]));const rest_=q.p.filter((x)=>x!==n);if(rest_.length)b.append(el('span','more',rest_.length>2?`ほか${rest_.length}都道府県にも`:rest_.map(nameOf).join('・') + 'にも'));return b;}
function count(){const K=S.K,n=K.items.length;named(K.short,S.hide?`名前をあけた数 ${S.seen.size} / ${n}`:`${K.name === K.short ? '' : K.name + '　'}${n}${K.unit}`);}
function region(g){S.reg=S.reg===g? -1:g;for(const r of body.querySelectorAll('.reg'))regLabel(r);if(S.reg<0){M.view(whole());return;}
const[,a,b]=REG[g],here=(n)=>n>=a&&n<=b,pts=[...M.P.filter((p)=>here(p.n)).map((p)=>[p.ax,p.az]), ...P.filter((p)=>here(M.P[p.k].n)).map((p)=>[p.x,p.z])];const xs=pts.map((p)=>p[0]),zs=pts.map((p)=>p[1]),x0=Math.min(...xs) - 40,x1=Math.max(...xs) + 40,z0=Math.min(...zs) - 40,z1=Math.max(...zs) + 40;M.view(M.fit(0,1.15,[[x0,z0],[x1,z0],[x0,z1],[x1,z1]],area()));}
function regLabel(r){const me= +r.dataset.reg===S.reg;r.setAttribute('aria-pressed',me?'true':'false');r.lastChild.textContent=me?'‹ 日本全体へ':'この地方へ寄る ›';}
function hide(v){S.hide=v;S.seen.clear();for(const[i,t]of shown){t.remove();shown.delete(i);}
dirty=true;if(S.mode==='item')item(S.i,true);else list(0,true);}
function item(i,stay){const K=S.K,q=K.items[i],n=K.items.length;if(S.mode==='list')topKeep=body.scrollTop;if(!stay&&!rest)rest=Object.assign({},M.goal);token++;S.i=i;dirty=true;show('item');head(back,'‹ 一覧へ');count();measure();body.scrollTop=0;body.textContent='';const where=el('p','where',q.p.map(nameOf).join('・'));if(hidden(i)){body.append(el('h3','q','？'),where,el('p','ask','丸で囲んだ点は、何でしょう？'),btn('big','名前を見る',()=>{S.seen.add(i);item(i,true);}));}else{const h=q.y?el('h3',null,q.n):R(el('h3'),q.n,q.p[0]);if(q.n.length>14)h.classList.add('long');if(q.y&&q.y!==q.n)h.appendChild(el('span','yomi',q.y));const dl=el('dl');let far=null;K.facts.forEach((f,j)=>{if(!q.f[j])return;if(q.f[j].length>60){far=el('details');far.append(el('summary',null,`${f}（${q.p.length}都道府県）`),R(el('p'),q.f[j],q.p[0]));return;}
dl.append(R(el('dt'),f,null),R(el('dd'),q.f[j],q.p[0]));});const src=el('details'),ul=el('ul');for(const[t,url]of[...q.s,[K.list.title,K.list.url]]){const li=el('li'),u=M.safeUrl(url),a=el(u?'a':'span',null,t);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}
li.appendChild(a);ul.appendChild(li);}
src.append(el('summary',null,`出どころ（${ul.children.length}）`),ul);body.append(h,where,R(el('p','note'),q.t,q.p[0]),dl, ...(far?[far]:[]),src);if(window.RUBY)body.appendChild(RUBY.button());}
foot.textContent='';foot.append(btn(null,'‹ 前へ',()=>item((i + n - 1)%n)),el('span',null,`${i + 1} / ${n}`),btn(null,'次へ ›',()=>item((i + 1)%n)));const hl={};for(const k of q.p)hl[byN.get(k).k]=1;M.highlight(hl);if(!stay)M.view(near(q.p,P[i]));}
function back(){const i=S.i;list(topKeep);const c=body.querySelector(`.it[data-i="${i}"]`);if(c){c.classList.add('on');const r=c.getBoundingClientRect(),w=body.getBoundingClientRect();if(r.top<w.top||r.bottom>w.bottom)c.scrollIntoView({block:'center'});}
if(rest)M.view(rest);rest=null;}
const CH=4,todo=new Set();let seen=null,fills=null,busy=false;function era(e){const my= ++token;S.K=null;S.E=e;S.last=e;S.i= -1;S.row= -1;S.hide=false;rest=null;show('list');setPoints([]);layer.classList.add('era');M.highlight(null);head(menu,'‹ 目次');const[,n,m]=D.eras.find((x)=>x[0]===e);named(eraName(e),`${n}の話・${m}か所`);body.textContent='';if(!E[e])body.appendChild(el('p','lead',eraName(e) + 'の話を読み込んでいます…'));measure();M.view(whole());M.loadJs(`見くらべ_時代/${e}.js?v=${D.ver}`).then(()=>{if(token===my&&E[e])rows(e);},()=>{if(token!==my)return;body.textContent='';body.append(el('p','lead','読み込めませんでした（通信を確かめてください）。'),btn('big','もう一度',()=>era(e)));});}
function rows(e){const d=E[e];if(seen){seen.disconnect();fills.disconnect();todo.clear();}
order=d.spots.map((_,i)=>i);setPoints(d.spots.map(([n,name])=>{const s=spotAt.get(n + '|' + name);return{x:s.x,z:s.z,n,name};}));measure();body.scrollTop=0;body.textContent='';body.appendChild(lead(e==='年不詳'?'言い伝えや、大地のなりたちなど、時代を1つに決められない話です。':'年の順に並んでいます。読んでいる所の名所が、地図で灯ります。'));seen=new IntersectionObserver((L_)=>{for(const x of L_){const s=d.rows[+x.target.dataset.r][0];x.target.dataset.v=x.isIntersecting?'1':'';if(x.isIntersecting)lit.add(s);else if(!body.querySelector(`.row[data-s="${s}"][data-v="1"]`))lit.delete(s);}
dirty=true;},{root:body,threshold:0.55});fills=new IntersectionObserver((L_)=>{for(const x of L_)if(x.isIntersecting)todo.add(x.target);else todo.delete(x.target);if(!busy)next_();},{root:body,rootMargin:'500px 0px'});for(let r=0;r<d.rows.length;r +=CH){const c=el('div','ch');c.dataset.c=r;c.style.minHeight=Math.min(CH,d.rows.length - r)*92 + 'px';body.appendChild(c);fills.observe(c);}
}
function next_(){let c;for(c of todo){todo.delete(c);if(c.isConnected&&!c.dataset.done)break;c=null;}
busy=!!c;if(c){fill(c);requestAnimationFrame(next_);}
}
function fill(c){if(c.dataset.done)return;c.dataset.done='1';fills.unobserve(c);const d=E[S.E],a= +c.dataset.c,h0=c.offsetHeight,up=c.offsetTop + h0<body.scrollTop + body.offsetTop;for(let r=a;r<Math.min(d.rows.length,a + CH);r++){const[s,,y,text,dai]=d.rows[r],[n,name]=d.spots[s];if(y==null&&S.E!=='年不詳'&&(r===0||d.rows[r - 1][2]!=null))c.appendChild(el('p','noyr','年の書いていない話'));const b=btn('row',null,()=>goRow(r)),hd=el('span','hd');b.dataset.r=r;b.dataset.s=s;if(y!=null)hd.append(el('span','yr',(y<0?'紀元前' + -y:y) + '年' + (dai?'代':'')));hd.append(R(el('span','nm'),name,n),el('span','pr',nameOf(n)));b.append(hd,R(el('span','tx'),text,n));c.appendChild(b);seen.observe(b);}
c.style.minHeight='';if(up)body.scrollTop +=c.offsetHeight - h0;}
function goRow(r){const d=E[S.E],[s,j]=d.rows[r],[n,name]=d.spots[s],my= ++token;for(const x of body.querySelectorAll('.row.on'))x.classList.remove('on');let c=body.querySelector(`.row[data-r="${r}"]`);if(!c){fill(body.querySelector(`.ch[data-c="${r - r % CH}"]`));c=body.querySelector(`.row[data-r="${r}"]`);c.scrollIntoView({block:'center'});}
c.classList.add('on');if(!rest)rest=Object.assign({},M.goal);wait=true;S.i=s;S.row=r;dirty=true;M.highlight({[P[s].k]:1});M.view(near([n],P[s]));M.loadIntro(n).then(()=>{if(my!==token||!on)return;win.classList.add('away');HITO.open(spotAt.get(n + '|' + name),ring,'名所',{row:j,where:nameOf(n),back:`‹ ${eraName(S.E)}の一覧へ`,off:()=>{offAt=performance.now();win.classList.remove('away');if(on)unrow();}});},()=>{if(my===token){unrow();toast('説明を読めませんでした（通信を確かめてください）');}});}
function unrow(){token++;wait=false;S.i= -1;dirty=true;M.highlight(null);if(rest)M.view(rest);rest=null;}
function open(at_){if(on)return;if(window.SUGO&&SUGO.playing){toast('すごろくの途中です。× ですごろくを終えると、見くらべ帖をひらけます');return;}
for(let k=0,s;k<6&&(s=M.layers());k++){const e=new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true});e.fromBack=true;document.body.dispatchEvent(e);if(M.layers()===s)break;}
if(M.sel>=0)M.back();before=Object.assign({},M.goal);on=true;document.body.classList.add('mikurabe');win.classList.add('open');M.labels(false);if(at_&&at_.kind&&D.kinds.some((k)=>k.id===at_.kind)){S.tab='種類';kind(D.kinds.find((k)=>k.id===at_.kind));if(at_.i>=0&&at_.i<P.length)item(at_.i);return;}
if(at_&&at_.era&&D.eras.some((x)=>x[0]===at_.era)){S.tab='時代';era(at_.era);return;}
show(S.mode);dirty=true;if(S.K&&S.mode==='item'){rest=whole();item(S.i);}else if(S.K){M.view(whole());list(body.scrollTop);}else if(S.E&&body.querySelector('.ch')){measure();M.view(whole());}else if(S.E)era(S.E);else menu();}
function close(keep){if(!on)return;token++;wait=false;on=false;rest=null;if(S.E)S.i= -1;if(win.classList.contains('away'))HITO.close();document.body.classList.remove('mikurabe');win.classList.remove('open','s-list','s-item','away');icon.classList.remove('on');document.getElementById('gl').style.cursor='';M.highlight(null);M.labels(true);if(keep!==true&&before)M.view(before);}
function stepBack(){if(wait){unrow();return;}
if(S.mode==='item')back();else if(S.mode==='list')menu();else close();}
addEventListener('keydown',(e)=>{if(e.code!=='Escape'||!on||e.target.closest('input, textarea'))return;stepBack();e.stopImmediatePropagation();},true);M.on('select',()=>close(true));M.on('world',(w)=>{if(w)close(true);});document.getElementById('bar').addEventListener('click',(e)=>{const b=e.target.closest('button');if(on&&b&&(['quiz-open','sugo-open','takara-open','cal-open','tour-nat','pop-open'].includes(b.id)||b.dataset.v==='all'))close(true);},true);let size=[M.vw,M.vh],rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const big=Math.abs(M.vw - size[0])>60||Math.abs(M.vh - size[1])>120;size=[M.vw,M.vh];if(!on)return;measure();dirty=true;if(big){if(rest)rest=whole();M.view(S.i>=0&&P[S.i]?near(S.K?S.K.items[S.i].p:[M.P[P[S.i].k].n],P[S.i]):whole());}
},250);});window.MIKU={open,close,get on(){return on;},get place(){return on?{kind:S.K&&S.K.id,era:S.E,i:S.mode==='item'?S.i: -1}:null;},get state(){return{mode:S.mode,kind:S.K&&S.K.id,era:S.E,i:S.i,row:S.row,hide:S.hide,seen:S.seen.size,wait,lit:[...lit],n:P.length,names:[...shown.keys()]};},pts:()=>P.map((p)=>[p.sx,p.sy,p.ok]),data:E,};})();
