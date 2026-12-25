(function(){'use strict';const KEY='zenkoku3d-ruby',HIRA= /^[ぁ-ゖー]+$/;let on=true,data=null,loading=null;const KJ= /[一-龥﨑々〆ヶ]/,SUF='県府都道市町村区郡湾港駅線川湖沼池岳峠岬島城寺宮社藩沖麓産焼祭年時期',END='県府都道市町村区郡駅';let made= -1,byName={},byPref={},keyMemo={};try{on=localStorage.getItem(KEY)!=='0';}catch(e){}
const paint=()=>document.body.classList.toggle('no-ruby',!on);let bun=null;const extra=[];const perP={},perLoad={},day=new Date().toISOString().slice(0,10);window.YOMI_BUN=window.YOMI_BUN||{};YOMI_BUN.got=(n,d)=>{perP[n]=d;};const ready=()=>new Promise((ok)=>{const w=()=>(window.__ready?ok():setTimeout(w,80));w();});const script=(src)=>ready().then(()=>new Promise((ok)=>{const s=document.createElement('script');s.src=src + '?d=' + day;s.async=true;s.onload=()=>ok(true);s.onerror=()=>{s.remove();ok(false);};document.head.appendChild(s);}));const refill=(p)=>{for(const e of document.querySelectorAll('[data-ruby]'))if(e.isConnected&&(p==null||e.dataset.rubyPref===p))fill(e,e.dataset.ruby,e.dataset.rubyPref);};function load(){if(data||loading)return loading;loading=Promise.all([script('読み.js'),script('読み_文.js')]).then(([a,b])=>{if(!a){loading=null;return;}
data=window.YOMI||{};if(b&&YOMI_BUN.s)bun=YOMI_BUN;refill();});return loading;}
function needPref(p){if(p==null||p===''||perP[p]||perLoad[p])return;const P=window.MAP3D&&MAP3D.P&&MAP3D.P.find((q)=>String(q.n)===String(p));if(!P)return;perLoad[p]=script('読み_県ごと/' + P.name + '.js').then((ok)=>{if(!ok||!perP[p]){delete perLoad[p];return;}
if(data)refill(String(p));});}
function key(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}
return h.toString(36) + '.' + s.length.toString(36);}
function entry(s,p){const k=key(s);if(bun&&bun.s[k])return[bun,bun.s[k]];for(const x of extra)if(x.s[k])return[x,x.s[k]];const d=perP[p];return d&&d.s[k]?[d,d.s[k]]:null;}
function plain(s,p,marks){const put=(o,n,r)=>{const m={start:o,r};for(let x=o;x<o + n;x++)marks[x]=m;};const baked=(b,e)=>{let at=b;for(const u of e[1].split(' ')){const i=u.indexOf('.'),o=at + parseInt(u.slice(0,i),36),t=e[0].w[parseInt(u.slice(i + 1),36)];if(!t)break;const sp=t.indexOf(' '),w=t.slice(0,sp),r=t.slice(sp + 1);at=o + w.length;if(s.substr(o,w.length)===w&&HIRA.test(r)&&!marks.slice(o,o + w.length).some(Boolean))put(o,w.length,r);}
};const e=entry(s,p);if(e){baked(0,e);return;}
const cut=[0];for(let i=0;i<s.length;i++)if(s[i]==='。')cut.push(i + 1);if(cut[cut.length - 1]!==s.length)cut.push(s.length);const done=new Array(s.length).fill(false);for(let a=0;a<cut.length - 1;){let b0=cut[a];while(s[b0]===' ')b0++;let z=a + 1,hit=null;for(;z<cut.length&&!hit;z++)hit=entry(s.slice(b0,cut[z]),p);if(!hit){a++;continue;}
baked(b0,hit);done.fill(true,b0,cut[z - 1]);a=z - 1;}
const f=bun&&bun.f;if(!f)return;for(let i=0;i<s.length;){if(marks[i]||done[i]||!KJ.test(s[i])){i++;continue;}
let j=i;while(j<s.length&&!marks[j]&&!done[j]&&KJ.test(s[j]))j++;for(let x=i;x<j;){let n=Math.min(j - x,8);while(n>=2&&!f[s.substr(x,n)])n--;if(n<2){x++;continue;}
put(x,n,f[s.substr(x,n)]);x +=n;}
i=j;}
}
function index(){const n=Object.keys(data).length;if(n===made)return;made=n;byName={};byPref={};keyMemo={};for(const k of Object.keys(data)){const i=k.indexOf('|'),name=i<0?k:k.slice(0,i),ps=i<0?[]:k.slice(i + 1).split(',');(byName[name]=byName[name]||[]).push({ps,rows:data[k]});for(const p of ps)(byPref[p]=byPref[p]||{})[name]=data[k];}
}
function keysFor(p){if(!keyMemo[p])keyMemo[p]=Object.keys(byPref[p]||{}).filter((k)=>k.length>=2).sort((a,b)=>b.length - a.length);return keyMemo[p];}
function parts(s,pref){index();const p=pref==null?'':String(pref),marks=new Array(s.length).fill(null);const put=(i,k,rows)=>{let at=i;for(const[w,r]of rows){const j=s.indexOf(w,at);if(j<0||j + w.length>i + k.length||!HIRA.test(r)||marks.slice(j,j + w.length).some(Boolean))continue;const m={start:j,r};for(let x=j;x<j + w.length;x++)marks[x]=m;at=j + w.length;}
};const v=byName[s];if(v){const hit=v.length===1?v[0]:v.find((x)=>x.ps.includes(p));if(hit)put(0,s,hit.rows);}else{const own=byPref[p]||{};for(const k of keysFor(p)){for(let i=s.indexOf(k);i>=0;i=s.indexOf(k,i + k.length)){const j=i + k.length;if(marks.slice(i,j).some(Boolean))continue;if((i>0&&KJ.test(s[i - 1]))||(j<s.length&&KJ.test(s[j])&&!SUF.includes(s[j])&&!END.includes(k[k.length - 1])))continue;put(i,k,own[k]);}
}
}
plain(s,p,marks);for(const g of s.matchAll(/（[ぁ-ゖー]+）/g)){for(let x=g.index - 1;x>=0&&KJ.test(s[x]);x--){const m=marks[x];if(m)for(let y=m.start;y<s.length&&marks[y]===m;y++)marks[y]=null;}
}
const out=[];for(let i=0;i<s.length;){const m=marks[i];if(m&&m.start===i){let j=i;while(j<s.length&&marks[j]===m)j++;out.push([s.slice(i,j),m.r]);i=j;continue;}
let j=i;while(j<s.length&&!(marks[j]&&marks[j].start===j))j++;out.push([s.slice(i,j),null]);i=j;}
return out;}
function fill(el,s,pref){el.textContent='';if(!data){el.textContent=s;return;}
for(const[t,r]of parts(s,pref)){if(!r){el.append(t);continue;}
const rb=document.createElement('ruby'),rt=document.createElement('rt');rb.append(t);rt.textContent=r;rb.append(rt);el.append(rb);}
}
function text(el,s,pref,own){s=String(s==null?'':s);el.dataset.ruby=s;if(pref==null)delete el.dataset.rubyPref;else el.dataset.rubyPref=String(pref);fill(el,s,pref);if(!data)load();if(pref!=null&&!own&&(!bun||!bun.s[key(s)]))needPref(String(pref));return el;}
function button(){const b=document.createElement('button');b.type='button';b.className='ruby-tg';const sync=()=>{b.textContent=on?'ふりがな：あり':'ふりがな：なし';b.setAttribute('aria-pressed',on?'true':'false');};b.addEventListener('click',()=>{set(!on);});sync();document.addEventListener('ruby-change',sync);return b;}
function set(v){on=!!v;try{localStorage.setItem(KEY,on?'1':'0');}catch(e){}
paint();document.dispatchEvent(new Event('ruby-change'));}
paint();window.RUBY={text,more:(d)=>extra.push(d),button,set,load,need:(p)=>{needPref(String(p));return perLoad[String(p)]||Promise.resolve();},parts:(s,pref)=>(data?parts(String(s),pref):[[String(s),null]]),get on(){return on;},get ready(){return!!data;}};})();
