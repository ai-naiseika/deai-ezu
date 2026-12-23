(function(){'use strict';let VW=window.innerWidth,VH=window.innerHeight;const T=window.THREE,J=window.JAPAN;const $=(s)=>document.querySelector(s);T.ColorManagement.enabled=false;const EX=10 / 1000;const DEPTH=22;const LIFT=34;const SEA_Y= -0.15;const NS=64;const PH=[0.36,1.45];const DR=[140,12000];const HOME={th:0,ph:0.52,D:3800,x: -130,y:0,z:150};const OVER={th:0,ph:1.3};const PAL={plain:['#d9e48a','#b8d86a','#e8c95a','#d8c79a'],hill:['#a8d07a','#7cbf63','#e09a4a','#c4b190'],mount:['#79b49a','#4f9a86','#c46f45','#b3a99a'],high:['#8fa9c0','#6f8fb0','#9a7f86','#c4c4cc'],bare:['#a9a68a','#a19f7c','#b4916a','#b9b1a6'],sea:['#86bedd','#6cb0dc','#7caccc','#8eb0c6'],shallow:['#bfe0e6','#a8dcd8','#b4d4d8','#c4d6dc'],sky:['#bcdcf2','#a8d4f2','#cfe0ee','#d4e2ee'],rice:['#a9d4e0','#9ad36a','#f0c84a','#d8b98a'],cab:['#cbb48c','#a6d589','#b8d28f','#f2f4f4'],wheat:['#b5d870','#f2c040','#d4b88a','#c4d696'],veg:['#c2e07a','#7ec45c','#b4cc6a','#a8bc74'],};const SNOW=[1650,99999,2300,650];const SNOW_N=[1.3,0,1.0,0.95];const SEASON=['春','夏','秋','冬'];const FULL=(n)=>n==='北海道'?n:n==='東京'?'東京都':(n==='京都'||n==='大阪')?n + '府':n + '県';const EKI=(s)=> /駅$/.test(s)?s:s + '駅';const msg=(t)=>{const m=$('#msg');m.textContent=t;m.style.display='block';$('#wait').style.display='none';document.body.classList.remove('boot');};if(!T||!J)return msg('地図のデータが読めませんでした。フォルダの中身がそろっているか確かめてください。');if(!window.DecompressionStream)return msg('このブラウザでは開けません。Chrome か Edge で開いてください。');async function inflate(b64){const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();}
function unpack(z){const buf=new ArrayBuffer(J.rawBytes),small=J.small||[];let o=0;for(const[key,items,k]of[['pos',J.prefs,3],['idx',J.prefs,1],['seg',J.prefs,1],['g',small,1]]){const as=items.map((e)=>new Uint16Array(buf,e[key][0],e[key][1]));for(let c=0;c<k;c++){for(const a of as)for(let i=c;i<a.length;i +=k)a[i]=z[o++];for(const a of as)for(let i=c,v=0;i<a.length;i +=k){const d=a[i]|z[o++]<<8;a[i]=v +=(d>>1)^ -(d&1);}
}
}
return buf;}
const P=J.prefs;let POS;function build(buf){let nv=0,ni=0,ns=0;for(const p of P){const I=p.big?Uint32Array:Uint16Array;p.P=new Int16Array(buf,p.pos[0],p.pos[1]);p.I=new I(buf,p.idx[0],p.idx[1]);p.S=new I(buf,p.seg[0],p.seg[1]);nv +=p.P.length / 3;ni +=p.I.length;ns +=p.S.length / 2;}
const pos=POS=new Float32Array(nv*3),aH=new Float32Array(nv),aId=new Float32Array(nv),idx=new Uint32Array(ni);const wPos=new Float32Array(ns*12),wNor=new Float32Array(ns*12),wId=new Float32Array(ns*4),wTop=new Float32Array(ns*4),wIdx=new Uint32Array(ns*6);const lA=new Float32Array(ns*12),lB=new Float32Array(ns*12),lSE=new Float32Array(ns*8),lId=new Float32Array(ns*4),lIdx=new Uint32Array(ns*6);let v=0,i=0,s=0;P.forEach((p,k)=>{const n=p.P.length / 3;p.k=k;p.v0=v;p.nv=n;p.s0=s;p.ns=p.S.length / 2;let best=1e9;for(let j=0;j<n;j++){const x=p.P[j*3]*J.q,z=p.P[j*3 + 1]*J.q,y=p.P[j*3 + 2]*EX;pos.set([x,y,z],(v + j)*3);aH[v + j]=p.P[j*3 + 2];aId[v + j]=k;const d=(x - p.ax)**2 + (z - p.az)**2;if(d<best){best=d;p.ay=y;}
}
for(let j=0;j<p.I.length;j++)idx[i + j]=p.I[j] + v;const FR={'東京':90,'長崎':120,'鹿児島':160,'沖縄':{r:500,lonMax:129}}[p.name]||380;const f=[1e9,1e9, -1e9, -1e9],R=FR.r||FR,xMax=FR.lonMax?(FR.lonMax - 137.5)*111.32*Math.cos(36*Math.PI / 180):Infinity;p.fr=R;p.inFr=(x,z)=>(x - p.ax)**2 + (z - p.az)**2<=R*R&&x<=xMax;for(let j=0;j<n;j++){const x=pos[(v + j)*3],z=pos[(v + j)*3 + 2];if(!p.inFr(x,z))continue;f[0]=Math.min(f[0],x);f[1]=Math.min(f[1],z);f[2]=Math.max(f[2],x);f[3]=Math.max(f[3],z);}
p.frame=f;for(let j=0;j<p.S.length;j +=2,s++){const a=(p.S[j] + v)*3,b=(p.S[j + 1] + v)*3;const ax=pos[a],ay=pos[a + 1],az=pos[a + 2],bx=pos[b],by=pos[b + 1],bz=pos[b + 2];let nx=bz - az,nz=ax - bx;const L=Math.hypot(nx,nz)||1;nx /=L;nz /=L;wPos.set([ax,ay,az,bx,by,bz,bx, -DEPTH,bz,ax, -DEPTH,az],s*12);for(let q=0;q<4;q++){wNor.set([nx,0,nz],s*12 + q*3);wId[s*4 + q]=k;lA.set([ax,ay,az],s*12 + q*3);lB.set([bx,by,bz],s*12 + q*3);lId[s*4 + q]=k;}
wTop.set([ay,by,by,ay],s*4);wIdx.set([s*4,s*4 + 1,s*4 + 2,s*4,s*4 + 2,s*4 + 3],s*6);lSE.set([-1,0,1,0, -1,1,1,1],s*8);lIdx.set([s*4,s*4 + 2,s*4 + 1,s*4 + 1,s*4 + 2,s*4 + 3],s*6);}
v +=n;i +=p.I.length;});const vn=new Float32Array(nv*2),wv=new Uint32Array(ns*4);s=0;for(const p of P)for(let j=0;j<p.S.length;j +=2,s++){const a=p.S[j] + p.v0,b=p.S[j + 1] + p.v0,o=s*12;vn[a*2] +=wNor[o];vn[a*2 + 1] +=wNor[o + 2];vn[b*2] +=wNor[o];vn[b*2 + 1] +=wNor[o + 2];wv.set([a,b,b,a],s*4);}
for(let q=0;q<ns*4;q++){const a=wv[q],L=Math.hypot(vn[a*2],vn[a*2 + 1]);if(L<0.2)continue;wNor[q*3]=vn[a*2] / L;wNor[q*3 + 2]=vn[a*2 + 1] / L;}
for(const s of J.small||[]){const p=P.find((p)=>p.n===s.pref),f=p.frame;if(!p.inFr(s.x,s.z))continue;f[0]=Math.min(f[0],s.x - 30);f[1]=Math.min(f[1],s.z - 30);f[2]=Math.max(f[2],s.x + 30);f[3]=Math.max(f[3],s.z + 30);}
const top=geo([['position',pos,3],['aH',aH,1],['aId',aId,1]],idx);top.computeVertexNormals();return{top,wall:geo([['position',wPos,3],['normal',wNor,3],['aId',wId,1],['aTop',wTop,1]],wIdx),line:geo([['position',lA,3],['aB',lB,3],['aSE',lSE,2],['aId',lId,1]],lIdx),lA,lB,lSE,lId,lIdx,};}
function geo(attrs,index){const G=new T.BufferGeometry();for(const[k,a,n]of attrs)G.setAttribute(k,new T.BufferAttribute(a,n));G.setIndex(new T.BufferAttribute(index,1));return G;}
const U={uState:{value:null},uLdir:{value:new T.Vector3(0,1,0)},uFogCol:{value:new T.Color('#f1e6cb')},uFogNear:{value:3000},uFogFar:{value:8000},uPlain:{value:new T.Color()},uHill:{value:new T.Color()},uMount:{value:new T.Color()},uHigh:{value:new T.Color()},uBare:{value:new T.Color()},uPlainS:{value:new T.Color(PAL.plain[1])},uHillS:{value:new T.Color(PAL.hill[1])},uMountS:{value:new T.Color(PAL.mount[1])},uHighS:{value:new T.Color(PAL.high[1])},uSnow:{value:new T.Color('#fbfbf8')},uDark:{value:new T.Color('#28406a')},uLight:{value:new T.Color('#fff6c8')},uSnowLine:{value:99999},uSnowN:{value:0},uSea:{value:new T.Color()},uShallow:{value:new T.Color()},uFoam:{value:new T.Color('#f7f6ee')},uInk:{value:new T.Color('#2a3146')},uMask:{value:null},uBox:{value:new T.Vector4()},uRes:{value:new T.Vector2(1,1)},uW:{value:1.8},uExag:{value:EX*1000},uFarm:{value:new T.Vector4()},uCab:{value:new T.Color()},uSeason:{value:1},uRice:{value:new T.Color()},uWheat:{value:new T.Color()},uVeg:{value:new T.Color()},uTown:{value:null},uTownBox:{value:new T.Vector4(0,0,1,1)},uTownK:{value:1},uPpk:{value:1},uDpr:{value:1},uHideId:{value: -1},uPop:{value:0},uNight:{value:0},uDusk:{value:0},uTime:{value:0},uCloud:{value:1},uWind:{value:new T.Vector2(1,0)},uLand:{value:null},uLuOn:{value:0},uNear3D:{value:0},uPatK:{value:0.01},uConOdds:{value:1},uInY:{value:1},uPtK:{value:1},uPxMax:{value:0},uNearR:{value:0},uNearK:{value:0},uNana:{value:new T.Vector2(0,0)},uBuff:{value:new T.Vector4(0,0,0,0)},};const TOWN=window.CHOKAN&&window.CHOKAN.town;U.uTown.value=new T.DataTexture(new Uint8Array(1),1,1,T.RedFormat,T.UnsignedByteType);U.uTown.value.needsUpdate=true;U.uLand.value=new T.DataTexture(new Uint8Array(4),1,1,T.RGBAFormat,T.UnsignedByteType);U.uLand.value.needsUpdate=true;U.uCrown={value:U.uLand.value};const STATE=`
uniform sampler2D uState;
vec4 stateOf(float id) { return texture2D(uState, vec2((id + 0.5) / ${NS}.0, 0.5)); }
`;const FINISH=`
uniform vec3 uFogCol; uniform float uFogNear, uFogFar, uNight, uDusk; uniform vec4 uBuff;
vec3 finish(vec3 c, vec3 S, float dist) {
float lum = dot(c, vec3(0.299, 0.587, 0.114));
c = mix(c, vec3(lum) * 0.5 + vec3(0.43, 0.42, 0.40), S.x * 0.7);
c = mix(c, min(c * 1.1 + vec3(0.07, 0.06, 0.02), vec3(1.0)), S.y * 0.9);
c = mix(c, min(c * 1.12 + vec3(0.14, 0.10, -0.02), vec3(1.0)), S.z * 0.85);
c = mix(c, c * vec3(0.27, 0.32, 0.50) + vec3(0.012, 0.017, 0.042), uNight);
c = mix(c, c * vec3(1.06, 0.84, 0.70) + vec3(0.05, 0.02, 0.0), uDusk * 0.55);
return mix(c, uFogCol, smoothstep(uFogNear, uFogFar, dist));
}
float hash2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 wash(vec3 c, vec2 p, float kmpp) {
float a = vnoise(p / 9.0) * 0.6 + vnoise(p / 3.1 + 7.3) * 0.4;
float b = vnoise(p / 0.9 + 3.1);
float fine = 1.0 - smoothstep(0.08, 0.5, kmpp);
float k = (a - 0.5) * 0.16 + (b - 0.5) * 0.08 * fine;
c *= 1.0 + k;
return mix(c, c * vec3(1.04, 1.0, 0.93), smoothstep(0.55, 0.8, a) * 0.6);
}
`;const VS_SOLID=`${STATE}
attribute float aId; attribute float aH; attribute float aTop;
varying vec3 vN; varying vec3 vW; varying float vH; varying float vTop; varying vec3 vS; varying float vDist;
void main() {
vec4 s = stateOf(aId);
vec3 p = position; p.y += s.r;
vN = normal; vW = position; vH = aH; vTop = aTop; vS = s.gba;
vec4 mv = modelViewMatrix * vec4(p, 1.0);
vDist = -mv.z;
gl_Position = projectionMatrix * mv;
}`;const GROUND=`
uniform vec3 uPlain, uHill, uMount, uHigh, uBare, uPlainS, uHillS, uMountS, uHighS, uSnow, uDark, uLight, uLdir, uInk;
uniform vec3 uRice, uWheat, uVeg;
uniform sampler2D uTown; uniform vec4 uTownBox; uniform float uTownK;
uniform float uSnowLine, uSnowN, uExag;
uniform vec4 uFarm; uniform vec3 uCab;
uniform float uTime, uCloud; uniform vec2 uWind;
uniform sampler2D uLand, uCrown; uniform float uLuOn; uniform float uSeason;
uniform float uPatK, uConOdds;
float gRice = 0.6;
vec3 crownCol(float r, float conifer) {
if (conifer > 0.5) return vec3(0.15, 0.40, 0.29) * (0.85 + 0.3 * r);
if (uSeason < 0.5) return r > 0.94 ? vec3(0.93, 0.74, 0.80) : mix(vec3(0.58, 0.78, 0.40), vec3(0.44, 0.69, 0.33), r);
if (uSeason < 1.5) return mix(vec3(0.22, 0.52, 0.27), vec3(0.34, 0.62, 0.31), r);
if (uSeason < 2.5) return r < 0.3 ? vec3(0.80, 0.25, 0.15) : r < 0.58 ? vec3(0.89, 0.50, 0.15) : r < 0.8 ? vec3(0.90, 0.72, 0.22) : vec3(0.36, 0.52, 0.28);
return mix(vec3(0.47, 0.40, 0.35), vec3(0.56, 0.49, 0.43), r);
}
vec3 forestAt(vec2 p, float S, vec3 under, float conShare) {
vec4 t = texture2D(uCrown, p / (S * 8.0), -1.0);
float d = t.a * 1.2; vec2 bc = t.gb * 2.0 - 1.0;
vec3 n = vec3(bc.x, sqrt(max(0.0, 1.0 - dot(bc, bc))), bc.y);
vec3 col = crownCol(fract(t.r * 7.13), step(fract(t.r * 3.71), conShare)) * (0.72 + 0.42 * clamp(dot(n, uLdir), 0.0, 1.0));
col = mix(col, col * 0.6, smoothstep(0.75, 1.0, d));
return mix(under, col, 1.0 - smoothstep(0.95, 1.05, d));
}
vec3 crownAvg(float con) {
vec3 b = uSeason < 0.5 ? vec3(0.51, 0.735, 0.365) : uSeason < 1.5 ? vec3(0.28, 0.57, 0.29) : uSeason < 2.5 ? vec3(0.76, 0.48, 0.19) : vec3(0.515, 0.445, 0.39);
return mix(b, vec3(0.15, 0.40, 0.29), con);
}
vec3 forestLv(vec2 p, float k, vec3 under, float con) {
float lv = max(log2(uPatK * 14.0), log2(0.007)), l0 = floor(lv);
vec3 a = mix(forestAt(p, exp2(l0), under, con), forestAt(p, exp2(l0 + 1.0), under, con), smoothstep(0.8, 1.0, lv - l0));
return mix(mix(under, crownAvg(con) * 0.82, 0.75), a, smoothstep(2.5, 5.0, exp2(l0) / k));
}
float cloudShade(vec2 p) {
vec2 q = p * 0.018 - uWind * (uTime * 0.0126);
float n = vnoise(q) * 0.65 + vnoise(q * 2.3 + 7.1) * 0.35;
return smoothstep(0.58, 0.78, n) * 0.16 * uCloud;
}
vec3 parcel(vec2 p, float S, float kmpp, out float edge) {
vec2 sz = vec2(S * 1.25, S * 0.85);
vec2 q = mat2(0.993, 0.12, -0.12, 0.993) * p / sz;
vec2 id = floor(q), f = fract(q);
float r = hash2(id);
vec3 c = r < gRice ? uRice : r < gRice + (1.0 - gRice) * 0.6 ? uVeg : uWheat;
if (r < gRice && uSeason > 1.5 && uSeason < 2.5 && hash2(id + 9.1) < 0.4) c = vec3(0.74, 0.63, 0.44);
c *= 0.93 + 0.12 * hash2(id + 3.7);
vec2 d = min(f, 1.0 - f) * sz / kmpp;
edge = 1.0 - smoothstep(0.25, 1.0, min(d.x, d.y));
vec2 dm = min(f, 1.0 - f) * sz;
float ridge = (1.0 - smoothstep(0.0012, 0.0012 + kmpp, min(dm.x, dm.y))) * (1.0 - smoothstep(0.0006, 0.0015, kmpp));
c = mix(c, uSeason > 1.5 && uSeason < 2.5 ? vec3(0.62, 0.62, 0.38) : vec3(0.42, 0.58, 0.30), ridge * 0.85);
return c;
}
vec3 ground(vec3 vW, float h, vec3 n) {
float sub = smoothstep(640.0, 820.0, vW.z);
vec3 c = mix(uPlain, uPlainS, sub);
c = mix(c, mix(uHill, uHillS, sub), clamp((h - 200.0) / 240.0, 0.0, 1.0));
c = mix(c, mix(uMount, uMountS, sub), clamp((h - 830.0) / 240.0, 0.0, 1.0));
c = mix(c, mix(uHigh, uHighS, sub), clamp((h - 1630.0) / 240.0, 0.0, 1.0));
float kmpp = max(length(fwidth(vW.xz)), 1e-4);
float town = texture2D(uTown, (vW.xz - uTownBox.xy) / uTownBox.zw).r * 255.0 * uTownK;
float urban = smoothstep(7.0, 28.0, town);
if (uLuOn > 0.5) urban = max(urban, smoothstep(0.35, 0.7, texture2D(uLand, (vW.xz - uTownBox.xy) / uTownBox.zw).a) * smoothstep(1.0, 3.0, town));
float slope = sqrt(max(1.0 - n.y * n.y, 0.0)) / max(n.y, 0.05) / uExag;
float level = (1.0 - smoothstep(0.010, 0.022, slope)) * (1.0 - smoothstep(800.0, 980.0, h));
vec4 luv = uLuOn > 0.5 ? texture2D(uLand, (vW.xz - uTownBox.xy) / uTownBox.zw) : vec4(0.0);
if (uLuOn > 0.5) {
level = smoothstep(0.15, 0.5, luv.r + luv.g) * (1.0 - smoothstep(0.012, 0.05, slope));
gRice = luv.r / (luv.r + luv.g + 0.001);
}
vec3 tw = pow(abs(n), vec3(4.0)); tw /= tw.x + tw.y + tw.z;
float kf = max(length(fwidth(vW.xz)), 1e-4), kx = max(length(fwidth(vW.zy)), 1e-4), kz = max(length(fwidth(vW.xy)), 1e-4);
float bareK = uLuOn > 0.5 ? (1.0 - smoothstep(0.25, 0.75, luv.r + luv.g + luv.b + luv.a)) * smoothstep(700.0, 900.0, h) : 0.0;
c = mix(c, uBare * (0.92 + 0.12 * vnoise(vW.xz * 4.0)), bareK);
if (uLuOn > 0.5 && luv.b > 0.03) {
float c0 = h > 1150.0 ? 0.6 : 0.27, con = uConOdds * c0 / (1.0 - c0 + uConOdds * c0);
vec3 under = c * 0.5, fc = vec3(0.0);
if (tw.y > 0.02) fc += forestLv(vW.xz, kf, under, con) * tw.y;
if (tw.x > 0.02) fc += forestLv(vW.zy, kx, under, con) * tw.x;
if (tw.z > 0.02) fc += forestLv(vW.xy, kz, under, con) * tw.z;
fc /= (tw.y > 0.02 ? tw.y : 0.0) + (tw.x > 0.02 ? tw.x : 0.0) + (tw.z > 0.02 ? tw.z : 0.0);
c = mix(c, fc, smoothstep(0.08, 0.55, luv.b) * (1.0 - urban));
}
float hi = uFarm.z > 0.0 ? (1.0 - smoothstep(uFarm.z * 0.75, uFarm.z, distance(vW.xz, uFarm.xy))) * smoothstep(820.0, 900.0, h)
* (1.0 - smoothstep(1450.0, 1550.0, h)) * (1.0 - smoothstep(0.08, 0.14, slope)) : 0.0;
if (hi > 0.0) {
float lv = max(log2(uPatK * 11.0), log2(0.032)), S = exp2(floor(lv)), e0;
vec3 a = parcel(vW.xz, S, kmpp, e0);
vec2 q = mat2(0.993, 0.12, -0.12, 0.993) * vW.xz / vec2(S * 1.25, S * 0.85);
float row = smoothstep(0.35, 0.5, abs(fract(q.y * 5.0) - 0.5));
vec3 fc = uCab * (0.9 + 0.2 * hash2(floor(q) + 1.3)) * mix(1.0, 0.86, row);
c = mix(c, mix(uCab, mix(fc, uInk, e0 * 0.2), smoothstep(2.0, 5.0, S * 0.85 / kmpp)), hi * 0.92);
}
if (level > 0.0) {
float lv = max(log2(uPatK * 11.0), log2(0.032)), l0 = floor(lv), fr = smoothstep(0.8, 1.0, lv - l0), e0, e1;
vec3 a = parcel(vW.xz, exp2(l0), kmpp, e0), b = parcel(vW.xz, exp2(l0 + 1.0), kmpp, e1);
vec3 rice = uSeason > 1.5 && uSeason < 2.5 ? mix(uRice, vec3(0.74, 0.63, 0.44), 0.4) : uRice;
vec3 avg = mix(mix(uVeg, uWheat, 0.4), rice, gRice) * 0.99;
vec3 fc = mix(avg, mix(mix(a, b, fr), uInk, mix(e0, e1, fr) * 0.2), smoothstep(2.0, 5.0, exp2(l0) * 0.85 / kmpp));
c = mix(c, fc, level * (1.0 - urban) * 0.92);
}
float ind = uLuOn > 0.5 ? smoothstep(0.35, 0.7, luv.a) * (1.0 - smoothstep(1.0, 3.0, town)) : 0.0;
if (ind > 0.0) {
float lv = max(log2(uPatK * 4.0), log2(0.06)), S = exp2(floor(lv)) * 1.6;
vec2 b0 = fract(vW.xz / S);
float st = mix(0.26, step(0.86, max(b0.x, b0.y)), smoothstep(2.0, 4.0, S / kmpp));
c = mix(c, mix(vec3(0.80, 0.78, 0.74), vec3(0.62, 0.60, 0.57), st), ind * 0.85);
}
if (urban > 0.0) {
float lv = max(log2(uPatK * 6.0), log2(0.06)), S = exp2(floor(lv));
vec2 b0 = fract(vW.xz / S), b1 = fract(vW.xz / (S * 2.0));
float st = mix(step(0.84, max(b0.x, b0.y)), step(0.92, max(b1.x, b1.y)), smoothstep(0.8, 1.0, fract(lv)));
st = mix(0.29, st, smoothstep(2.0, 4.0, S / kmpp));
c = mix(c, mix(vec3(0.91, 0.86, 0.76), vec3(0.76, 0.70, 0.62), st), urban * 0.85);
}
float line = uSnowLine + vW.z * uSnowN;
float sn = clamp((h - line + 90.0) / 180.0, 0.0, 1.0) * smoothstep(0.3, 0.65, n.y) * (1.0 - sub);
c = mix(c, uSnow, sn);
c = mix(c, c * vec3(1.25, 0.62, 0.62) + vec3(0.2, 0.04, 0.05), uBuff.y * uDusk * smoothstep(1100.0, 2000.0, h));
float l = dot(n, uLdir);
float sh = mix(floor((l - 0.72) * 2.2 + 0.5) / 2.2, l - 0.72, 0.45);
c = sh > 0.0 ? mix(c, uLight, min(0.5, sh * 1.2)) : mix(c, mix(uDark, c * 0.45, bareK * (1.0 - sn)), min(0.5, -sh * 1.1));
c *= 1.0 - cloudShade(vW.xz);
return wash(c, vW.xz, kmpp);
}
vec3 lights(vec3 vW, float dist) {
if (uNight < 0.01) return vec3(0.0);
float town = texture2D(uTown, (vW.xz - uTownBox.xy) / uTownBox.zw).r * 255.0 * uTownK;
if (town < 0.5) return vec3(0.0);
float kmpp = max(length(fwidth(vW.xz)), 1e-4), S = 0.15 * exp2(max(ceil(log2(uPatK * 4.0 / 0.15)), -2.0));
vec2 q = vW.xz / S, i = floor(q), f = fract(q) - 0.5;
float on = step(1.0 - clamp(town / 30.0, 0.04, 0.9), hash2(i + 7.1));
float spot = on * (1.0 - smoothstep(0.1, 0.3, length(f))) * smoothstep(0.004, 0.02, kmpp) * smoothstep(2.0, 4.0, S / kmpp);
float glow = sqrt(smoothstep(0.5, 60.0, town)) * mix(0.18, 0.75, smoothstep(0.3, 3.0, kmpp));
vec3 lc = mix(vec3(1.0, 0.80, 0.45), vec3(1.0, 0.36, 0.14) * (0.8 + 0.2 * sin(uTime * 3.1 + hash2(i + 3.3) * 6.2832)), uBuff.x);
return lc * (spot * 0.85 + glow) * uNight * (1.0 - smoothstep(uFogNear, uFogFar, dist));
}`;const FS_TOP=`
${FINISH}
${GROUND}
varying vec3 vN; varying vec3 vW; varying float vH; varying vec3 vS; varying float vDist;
void main() { gl_FragColor = vec4(finish(ground(vW, vH, normalize(vN)), vS, vDist) + lights(vW, vDist) * (1.0 - vS.x * 0.8), 1.0); }`;const FS_WALL=`
uniform vec3 uLdir, uHill;
${FINISH}
varying vec3 vN; varying vec3 vW; varying float vTop; varying vec3 vS; varying float vDist;
void main() {
vec3 n = normalize(vN);
float d = vTop - vW.y;
float wave = 1.6 * sin(vW.x * 0.011 + vW.z * 0.007) + 0.8 * sin(vW.x * 0.029 - vW.z * 0.023 + 1.7);
float g = d + wave * smoothstep(1.0, 6.0, d);
vec3 c = uHill;
c = mix(c, vec3(0.33, 0.26, 0.21), smoothstep(0.1, 0.6, g));
c = mix(c, vec3(0.62, 0.40, 0.26), smoothstep(1.0, 2.8, g));
c = mix(c, vec3(0.80, 0.66, 0.45), smoothstep(3.5, 7.5, g));
c = mix(c, vec3(0.62, 0.56, 0.50), smoothstep(8.5, 13.5, g));
c = mix(c, vec3(0.47, 0.45, 0.50), smoothstep(14.5, 21.0, g));
c *= 1.0 + 0.03 * sin(g * 2.2 + wave);
c = n.y < -0.5 ? vec3(0.40, 0.39, 0.43) : c;
c *= n.y < -0.5 ? 1.0 : 0.80 + 0.22 * smoothstep(-0.3, 0.5, dot(n, uLdir));
gl_FragColor = vec4(finish(c, vS, vDist), 1.0);
}`;const VS_FLOOR=`${STATE}
attribute float aId;
varying vec3 vS; varying float vDist; varying vec3 vW;
void main() {
vec4 s = stateOf(aId);
vS = s.gba; vW = position;
vec4 mv = modelViewMatrix * vec4(position, 1.0);
vDist = -mv.z;
gl_Position = s.r < 0.6 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;const FS_FLOOR=`
${FINISH}
varying vec3 vS; varying float vDist; varying vec3 vW;
void main() {
vec3 c = vec3(0.34, 0.29, 0.25) * (0.94 + 0.08 * hash2(floor(vW.xz / 3.0)));
gl_FragColor = vec4(finish(c, vec3(0.3, 0.0, 0.0), vDist), 1.0);
}`;const VS_LINE=`${STATE}
attribute vec3 aB; attribute vec2 aSE; attribute float aId;
uniform vec2 uRes; uniform float uW;
varying vec3 vS; varying float vDist;
void main() {
vec4 s = stateOf(aId);
vec3 A = position, B = aB; A.y += s.r; B.y += s.r;
vec4 ma = modelViewMatrix * vec4(A, 1.0), mb = modelViewMatrix * vec4(B, 1.0);
ma.xyz *= 0.9993; mb.xyz *= 0.9993;
vec4 ca = projectionMatrix * ma, cb = projectionMatrix * mb;
vec2 dir = cb.xy / cb.w * uRes - ca.xy / ca.w * uRes;
float L = length(dir);
dir = L > 0.00001 ? dir / L : vec2(1.0, 0.0);
vec4 c = aSE.y < 0.5 ? ca : cb;
c.xy += vec2(-dir.y, dir.x) * aSE.x * uW * (1.0 - s.g * 0.35) / uRes * c.w;
vS = s.gba; vDist = c.w;
gl_Position = c;
}`;const FS_LINE=`
uniform vec3 uInk;
${FINISH}
varying vec3 vS; varying float vDist;
void main() { gl_FragColor = vec4(finish(uInk, vec3(vS.x, 0.0, 0.0), vDist), 0.92 - vS.x * 0.45); }`;const VS_SEA=`
varying vec3 vW; varying float vDist;
void main() {
vec4 w = modelMatrix * vec4(position, 1.0);
vW = w.xyz;
vec4 mv = viewMatrix * w;
vDist = -mv.z;
gl_Position = projectionMatrix * mv;
}`;const FS_SEA=`
uniform sampler2D uMask; uniform vec4 uBox; uniform vec3 uSea, uShallow, uFoam; uniform float uTime, uDpr; uniform vec2 uNana;
${FINISH}
varying vec3 vW; varying float vDist;
float land(vec2 p) { return texture2D(uMask, vec2((p.x - uBox.x) / uBox.z, 1.0 - (p.y - uBox.y) / uBox.w)).r; }
vec3 starsAt(vec2 p, float cell, float prob, float seed, float pxw, float bright) {
if (cell / pxw < 2.5) return vec3(0.0);
vec2 i = floor(p / cell), f = p - (i + 0.5) * cell;
if (hash2(i + seed) > prob) return vec3(0.0);
float m = hash2(i + seed + 3.7);
vec2 d = (f - (vec2(hash2(i + seed + 1.3), hash2(i + seed + 7.1)) - 0.5) * cell * 0.6) / pxw;
float rpx = mix(0.6, 1.6, m * m) * max(1.0, uDpr * 0.8), r = length(d);
float lit = 1.0 - smoothstep(rpx * 0.4, rpx * 1.2, r);
lit += exp(-r * r / (rpx * rpx * 5.0)) * 0.3 * m;
lit += step(0.9, m) * bright * (exp(-abs(d.y) / 0.7 - abs(d.x) / (rpx * 4.0)) + exp(-abs(d.x) / 0.7 - abs(d.y) / (rpx * 4.0))) * 0.5;
float tw = 0.72 + 0.28 * sin(uNana.y * (0.5 + m) + hash2(i + seed + 5.5) * 6.2832);
vec3 tint = mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.88, 0.72), hash2(i + seed + 9.9));
return tint * bright * (0.3 + 0.7 * m * m) * lit * tw * smoothstep(2.5, 6.0, cell / pxw);
}
vec3 galaxyAt(vec2 p, float pxw) {
vec2 i = floor(p / 650.0), f = p - (i + 0.5) * 650.0;
if (hash2(i + 3.1) > 0.3) return vec3(0.0);
vec2 d = f - (vec2(hash2(i + 5.7), hash2(i + 9.2)) - 0.5) * 380.0;
float an = hash2(i + 2.2) * 6.2832, sn = sin(an), cs = cos(an);
d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
float R = max(26.0 + 34.0 * hash2(i + 4.4), pxw * 10.0);
vec2 e = vec2(d.x, d.y / (0.3 + 0.6 * hash2(i + 7.7))) / R;
float r = length(e);
if (r > 2.2) return vec3(0.0);
float arm = 0.5 + 0.5 * cos(2.0 * atan(e.y, e.x) - log(r + 0.04) * 5.0);
float disk = exp(-r * 2.6) * mix(1.0, 0.25 + 0.75 * arm * arm, step(0.35, hash2(i + 8.8)));
vec3 tint = mix(vec3(0.62, 0.72, 1.0), vec3(0.95, 0.68, 0.9), hash2(i + 1.3));
return vec3(1.0, 0.93, 0.8) * exp(-r * r * 12.0) * 0.95 + tint * disk * 0.7;
}
float glintAt(vec2 p, float cell, float prob, float seed, float pxw) {
if (cell / pxw < 2.5) return 0.0;
vec2 i = floor(p / cell), f = p - (i + 0.5) * cell;
if (hash2(i + seed) > prob) return 0.0;
float r = length(f - (vec2(hash2(i + seed + 1.3), hash2(i + seed + 7.1)) - 0.5) * cell * 0.6) / pxw;
return (1.0 - smoothstep(0.5, 1.4 * max(1.0, uDpr * 0.8), r)) * (0.5 + 0.5 * sin(uNana.y * 1.7 + hash2(i + seed + 5.5) * 6.2832));
}
vec3 nightSky(vec2 p, float h, float pxw, float near, float a, float wide, float cw, float cwBig) {
float w = dot(p - vec2(300.0, 700.0), normalize(vec2(0.55, 1.0))) + (vnoise(p / 420.0) - 0.5) * 260.0;
float band = exp(-w * w / 115600.0);
float dl = (w + (vnoise(p / 160.0) - 0.5) * 120.0) / 55.0;
float milk = band * (0.35 + 0.65 * (vnoise(p / 90.0) * 0.5 + vnoise(p / 37.0) * 0.3 + vnoise(p / 15.0) * 0.2))
* (1.0 - 0.75 * exp(-dl * dl) * smoothstep(0.35, 0.65, vnoise(p / 70.0 + 4.0)));
float cloud = clamp(vnoise(p / 520.0 + 9.0) * 0.6 + vnoise(p / 190.0) * 0.4, 0.0, 1.0);
float calmL = 1.0 - 0.55 * smoothstep(0.0, 0.2, cwBig);
vec3 col = vec3(0.016, 0.022, 0.07) + (mix(0.5 + 0.5 * cos(6.2832 * (h + vec3(0.0, 0.333, 0.667))), vec3(0.5, 0.55, 0.8), 0.4) * cloud * cloud * cloud * 0.2
+ vec3(0.62, 0.66, 0.85) * milk * 0.36) * calmL;
float sk = (1.0 - 0.65 * smoothstep(0.0, 0.3, wide)) * calmL;
col += (starsAt(p, 170.0, 0.6, 0.0, pxw, 0.45) + starsAt(p, 55.0, 0.5 + band * 0.4, 11.0, pxw, 0.27)
+ starsAt(p, 18.0, 0.4 + band * 0.5, 23.0, pxw, 0.15) + galaxyAt(p, pxw) * 0.7) * sk;
float halo = smoothstep(0.0, 0.4, wide), coastB = smoothstep(0.02, 0.5, a);
float wave = 0.5 + 0.5 * sin(wide * 40.0 + a * 10.0 - uNana.y * 1.3 + vnoise(p / 55.0) * 5.0);
float swell = 0.6 + 0.4 * vnoise(p / 140.0 + vec2(uNana.y * 0.05, 0.0));
col += mix(vec3(0.14, 0.36, 0.95), vec3(0.42, 0.86, 1.0), wave) * (halo * (0.14 + 0.24 * wave * wave) + coastB * (0.45 + 0.5 * wave * wave)) * swell;
col += vec3(0.5, 0.85, 1.0) * smoothstep(0.25, 0.6, near) * (0.6 + 0.3 * wave);
col += mix(vec3(0.2, 0.5, 1.0), vec3(0.5, 0.9, 1.0), wave) * smoothstep(0.04, 0.35, cw) * (0.6 + 0.4 * wave * wave) * swell;
col += vec3(0.45, 0.85, 1.0) * (glintAt(p, 30.0, coastB * 0.7, 41.0, pxw) + glintAt(p, 9.0, coastB * 0.6, 53.0, pxw) * 0.8) * swell;
return col;
}
void main() {
vec2 p = vW.xz;
vec2 q = p / 28.0 + vec2(uTime * 0.006, 0.0), id = floor(q), f = fract(q) - 0.5;
float px = length(fwidth(q));
float a = 0.0;
for (int i = 0; i < 8; i++) {
float t = float(i) * 0.7854;
vec2 o = vec2(cos(t), sin(t));
a += land(p + o * 10.0) + 0.6 * land(p + o * 24.0);
}
a /= 12.8;
float rr = 3.5 + 1.6 * (0.5 + 0.5 * sin(uTime * 0.9 + (p.x + p.y) * 0.05));
float near = max(max(land(p + vec2(rr, 0.0)), land(p - vec2(rr, 0.0))), max(land(p + vec2(0.0, rr)), land(p - vec2(0.0, rr))));
vec2 uv = vec2((p.x - uBox.x) / uBox.z, 1.0 - (p.y - uBox.y) / uBox.w);
float wide = textureLod(uMask, uv, 6.0).r;
vec3 c = mix(uSea * vec3(0.80, 0.86, 0.92), uSea, smoothstep(0.0, 0.25, wide));
c = mix(c, uShallow, smoothstep(0.02, 0.45, a));
vec3 rb = vec3(0.0), sc = vec3(0.0);
float spark = 0.0, h = 0.0, pxw = length(fwidth(p));
if (uNana.x > 0.001) {
h = fract(dot(p, vec2(0.0006, 0.0004)) + vnoise(p / 700.0) * 0.25 + uNana.y / 60.0);
rb = mix(0.5 + 0.5 * cos(6.2832 * (h + vec3(0.0, 0.333, 0.667))), vec3(1.0), 0.42);
vec3 y = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312) * c;
float ang = atan(y.z, y.y) + 6.2832 * h, ch = length(y.yz) * 0.5;
float yel = max(0.0, cos(ang + 0.77));
vec3 turned = clamp(mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703) * vec3(y.x + 0.06 + 0.11 * yel * yel, ch * cos(ang), ch * sin(ang)), 0.0, 1.0);
c = mix(c, turned, uNana.x * (0.9 - 0.3 * smoothstep(0.02, 0.45, a)));
vec2 gq = p / 110.0, gi = floor(gq), gf = (fract(gq) - 0.5) * 110.0;
vec2 go = (vec2(hash2(gi + 1.7), hash2(gi + 8.3)) - 0.5) * 80.0;
float tw = 0.5 + 0.5 * sin(uNana.y * 0.9 + hash2(gi + 4.4) * 6.2832);
spark =(1.0 - smoothstep(pxw * 0.8, pxw * 2.4, length(gf - go))) * step(hash2(gi + 6.1), 0.3) * smoothstep(0.55, 1.0, tw)
* uNana.x * (1.0 - smoothstep(0.02, 0.3, a)) * (1.0 - smoothstep(uFogNear, uFogNear * 1.35, vDist));
sc = mix(rb, vec3(1.0), 0.55);
c = mix(c, sc, spark);
}
vec2 g = f - (vec2(hash2(id), hash2(id + 5.3)) - 0.5) * 0.4;
float arc = abs(length(g - vec2(0.0, 0.12)) - 0.16);
float on = (1.0 - smoothstep(0.0, px * 1.2 + 0.01, arc - 0.012)) * step(g.y, 0.08) * step(hash2(id + 2.1), 0.35)
* (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 0.7 + hash2(id + 9.7) * 6.283)));
c = mix(c, uFoam, on * 0.55 * (1.0 - smoothstep(0.1, 0.4, a)) * (1.0 - smoothstep(0.05, 0.11, px)));
c = mix(c, uFoam, smoothstep(0.25, 0.6, near) * 0.75);
vec3 col = finish(c, vec3(0.0), vDist);
if (uNana.x > 0.001 && uNight > 0.01) col = mix(col, mix(nightSky(p, h, pxw, near, a, wide, textureLod(uMask, uv, clamp(log2(pxw * 6.0 * 2048.0 / uBox.z), 0.0, 6.0)).r,
textureLod(uMask, uv, clamp(log2(pxw * 24.0 * 2048.0 / uBox.z), 0.0, 8.0)).r), uFogCol, smoothstep(uFogNear, uFogFar, vDist)), uNana.x * uNight);
if (uBuff.z > 0.001) {
float band = smoothstep(0.3, 0.7, near) * uBuff.z * (1.0 - smoothstep(uFogNear, uFogFar, vDist));
vec2 gq2 = floor(p / max(pxw * 2.5, 0.02));
float glit = step(0.86, hash2(gq2 + floor(uTime * 1.3 + hash2(gq2) * 4.0)));
col = mix(col, vec3(1.0, 0.82, 0.32), band * (0.18 + 0.75 * glit));
}
gl_FragColor = vec4(col, 1.0);
}`;const FS_PICK=`
varying vec3 vS; varying float vId;
void main() { gl_FragColor = vec4((vId + 1.0) / 255.0, 0.0, 0.0, 1.0); }`;const VS_PICK=`${STATE}
attribute float aId;
varying vec3 vS; varying float vId;
void main() {
vec4 s = stateOf(aId);
vec3 p = position; p.y += s.r;
vS = s.gba; vId = aId;
gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;const mat=(vs,fs,o={})=>new T.ShaderMaterial(Object.assign({uniforms:U,vertexShader:vs,fragmentShader:fs},o));const cv=$('#gl');const renderer=new T.WebGLRenderer({canvas:cv,antialias: /[?&]ink=0/.test(location.search),alpha:true});let lostT=0;cv.addEventListener('webglcontextlost',()=>{let n=0;lostT=setInterval(()=>{if(document.hidden|| ++n<4)return;clearInterval(lostT);msg('地図を描き直せませんでした。ここを押すと読み直します。');$('#msg').onclick=()=>location.reload();},1000);});cv.addEventListener('webglcontextrestored',()=>{clearInterval(lostT);$('#msg').style.display='none';$('#msg').onclick=null;});renderer.setClearColor(0x000000,0);renderer.debug.onShaderError=(gl,prog,vs,fs)=>{console.error(gl.getShaderInfoLog(vs)||'',gl.getShaderInfoLog(fs)||'',gl.getProgramInfoLog(prog)||'');msg('地図の絵の具（シェーダー）の用意に失敗しました。別のブラウザ（Chrome・Edge）で開いてください。');};const scene=new T.Scene(),pickScene=new T.Scene(),maskScene=new T.Scene();const nat=new T.Group();scene.add(nat);const camera=new T.PerspectiveCamera(28,1,10,20000);const stData=new Float32Array(NS*4);const stTex=new T.DataTexture(stData,NS,1,T.RGBAFormat,T.FloatType);stTex.magFilter=stTex.minFilter=T.NearestFilter;stTex.needsUpdate=true;U.uState.value=stTex;const M={};let G;let free=null;const lift=new Float32Array(NS),grey=new Float32Array(NS),glow=new Float32Array(NS);const hl=new Float32Array(NS),hlT=new Float32Array(NS);let hlOn=false;const ON={};const DONE=new Set();let autoN=0;const emit=(e,a)=>{if(e==='ready'||e==='shown')DONE.add(e);(ON[e]||[]).forEach((f)=>f(a));};const liftV=new Float32Array(NS),greyV=new Float32Array(NS);const bobA=new Float32Array(NS),bobAV=new Float32Array(NS),bobY=new Float32Array(NS),BOB_PX=8,BOB_T=5.2;const calm=matchMedia('(prefers-reduced-motion: reduce)');let nanaOn= /[?&]nanairo=1/.test(location.search)?1:0;const liftY=(k)=>lift[k] + bobY[k];function assemble(){M.top=mat(VS_SOLID,FS_TOP);M.wall=mat(VS_SOLID,FS_WALL);M.floor=mat(VS_FLOOR,FS_FLOOR);M.line=mat(VS_LINE,FS_LINE,{transparent:true,depthWrite:false,side:T.DoubleSide});M.sea=mat(VS_SEA,FS_SEA);M.pick=mat(VS_PICK,FS_PICK,{side:T.DoubleSide});const add=(sc,g,m,ro=0)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=ro;sc.add(o);return o;};const sea=add(nat,new T.PlaneGeometry(12000,12000),M.sea,0);sea.rotation.x= -Math.PI / 2;sea.position.set(-200,SEA_Y,200);add(nat,G.top,M.top,1);add(nat,G.wall,M.wall,1);add(nat,G.line,M.line,5);add(pickScene,G.top,M.pick);add(pickScene,G.wall,M.pick);let x0=1e9,z0=1e9,x1= -1e9,z1= -1e9;for(const p of P){x0=Math.min(x0,p.bbox[0]);z0=Math.min(z0,p.bbox[1]);x1=Math.max(x1,p.bbox[2]);z1=Math.max(z1,p.bbox[3]);}
x0 -=60;z0 -=60;x1 +=60;z1 +=60;const rt=new T.WebGLRenderTarget(2048,2048,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:false});const oc=new T.OrthographicCamera(-(x1 - x0) / 2,(x1 - x0) / 2,(z1 - z0) / 2, -(z1 - z0) / 2,1,1000);oc.position.set((x0 + x1) / 2,500,(z0 + z1) / 2);oc.up.set(0,0, -1);oc.lookAt((x0 + x1) / 2,0,(z0 + z1) / 2);add(maskScene,G.top,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));renderer.setRenderTarget(rt);renderer.setClearColor(0x000000,1);renderer.clear();renderer.render(maskScene,oc);renderer.setRenderTarget(null);renderer.setClearColor(0x000000,0);U.uMask.value=rt.texture;U.uBox.value.set(x0,z0,x1 - x0,z1 - z0);}
function extras(p){if(p.ex)return p.ex;const n=p.nv,bp=new Float32Array(n*3),bn=new Float32Array(n*3),bt=new Float32Array(n),bi=new Float32Array(n),fp=new Float32Array(n*3);for(let j=0;j<n;j++){const o=(p.v0 + j)*3;bp.set([POS[o], -DEPTH,POS[o + 2]],j*3);bn[j*3 + 1]= -1;bt[j]=POS[o + 1];bi[j]=p.k;fp.set([POS[o],0.4,POS[o + 2]],j*3);}
const up=Uint32Array.from(p.I),down=new Uint32Array(up.length);for(let j=0;j<up.length;j +=3){down[j]=up[j];down[j + 1]=up[j + 2];down[j + 2]=up[j + 1];}
const s0=p.s0*12,s1=(p.s0 + p.ns)*12;const la=G.lA.slice(s0,s1),lb=G.lB.slice(s0,s1);for(let j=1;j<la.length;j +=3){la[j]= -DEPTH;lb[j]= -DEPTH;}
const li=G.lIdx.slice(p.s0*6,(p.s0 + p.ns)*6).map((x)=>x - p.s0*4);const g=new T.Group();const add=(geom,m,ro)=>{const o=new T.Mesh(geom,m);o.frustumCulled=false;o.renderOrder=ro;g.add(o);};add(geo([['position',bp,3],['normal',bn,3],['aTop',bt,1],['aId',bi,1]],down),M.wall,1);add(geo([['position',fp,3],['aId',bi,1]],up),M.floor,1);add(geo([['position',la,3],['aB',lb,3],['aSE',G.lSE.slice(p.s0*8,(p.s0 + p.ns)*8),2],['aId',G.lId.slice(p.s0*4,(p.s0 + p.ns)*4),1]],li),M.line,5);g.visible=false;nat.add(g);return(p.ex=g);}
let season=1;const want={};function setSeason(i,now){if(!(i>=0&&i<=3))return;season=i;want.uPlain=PAL.plain[i];want.uHill=PAL.hill[i];want.uMount=PAL.mount[i];want.uHigh=PAL.high[i];want.uBare=PAL.bare[i];want.uSea=PAL.sea[i];want.uShallow=PAL.shallow[i];want.uCab=PAL.cab[i];want.uRice=PAL.rice[i];want.uWheat=PAL.wheat[i];want.uVeg=PAL.veg[i];for(const k in want)want[k]=new T.Color(want[k]);U.uSeason.value=i;U.uSnowLine.value=SNOW[i];U.uSnowN.value=SNOW_N[i];if(now)for(const k in want)U[k].value.copy(want[k]);document.documentElement.style.setProperty('--sky',PAL.sky[i]);(window.requestIdleCallback||setTimeout)(()=>{for(const I of ISLES)if(I.drawn!==season){drawIsle(I);I.drawn=season;}});$('#season-name').textContent=SEASON[i] + (isNightNow?'の夜':'の巻');document.querySelectorAll('#seasons button').forEach((b)=>b.classList.toggle('on', +b.dataset.s===i));emit('season',i);}
let nightT=0,duskT=0,tod=12,todDay=new Date(),isNightNow=false;const sun={e:1,A:Math.PI},moon={e: -1,A:0,phase:0};const DAY_FOG=new T.Color('#f1e6cb'),DUSK_FOG=new T.Color('#ecbf98'),NIGHT_FOG=new T.Color('#16223f');const RAD=Math.PI / 180,LAT=36*RAD,NEW_MOON=Date.UTC(2000,0,6,18,14);function sunPath(day,h){const n=Math.floor((day - new Date(day.getFullYear(),0,0)) / 864e5);const dec=23.44*RAD*Math.sin(2*Math.PI*(284 + n) / 365),H=(h - 12)*15*RAD;const e=Math.asin(Math.sin(LAT)*Math.sin(dec) + Math.cos(LAT)*Math.cos(dec)*Math.cos(H));const A=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(LAT) - Math.tan(dec)*Math.cos(LAT)) + Math.PI;return{e,A};}
function sunTimes(day){const cross=(a,b,up)=>{for(let i=0;i<30;i++){const m=(a + b) / 2;if((sunPath(day,m).e>0)===up)b=m;else a=m;}return(a + b) / 2;};return{rise:cross(0,12,true),set:cross(12,24,false)};}
function setTime(h,day=todDay){tod=((h%24) + 24)%24;todDay=day;Object.assign(sun,sunPath(day,tod));moon.phase=(((day - NEW_MOON) / 864e5 / 29.530588)%1 + 1)%1;Object.assign(moon,sunPath(day,tod - moon.phase*24));const e=sun.e / RAD;nightT=Math.max(0,Math.min(1,(4 - e) / 12));duskT=Math.exp(-(((e - 1) / 7)**2));const n=nightT>0.5;if(n!==isNightNow){isNightNow=n;document.body.classList.toggle('night',n);$('#night').classList.toggle('on',n);$('#season-name').textContent=SEASON[season] + (n?'の夜':'の巻');emit('night',n);}
emit('time',tod);}
function setNight(on){setTime(on?21:12);}
const lsrc=new T.Vector3();function fogColor(){U.uFogCol.value.lerpColors(DAY_FOG,DUSK_FOG,U.uDusk.value*(1 - U.uNight.value)).lerp(NIGHT_FOG,U.uNight.value);}
let skyAt=0;const sunEl=$('#sun'),moonEl=$('#moon'),rootS=document.documentElement.style;function sky(dt){if((skyAt +=dt)<0.2)return;skyAt=0;rootS.setProperty('--dusk',(U.uDusk.value*(1 - U.uNight.value)).toFixed(2));for(const[el,b,on]of[[sunEl,sun,!isNightNow],[moonEl,moon,isNightNow&&moon.phase>0.04&&moon.phase<0.96]]){const rel=Math.atan2(Math.sin(b.A - cam.th),Math.cos(b.A - cam.th)) / RAD,e=b.e / RAD;const show=on&&!free&&!inside&&Math.abs(rel)<70&&e> -3;el.style.display=show?'block':'none';if(show)el.style.transform=`translate(${(50 + rel / 70 * 46).toFixed(1)}vw, ${(24 - Math.min(e, 60) / 60 * 20).toFixed(1)}vh)`;}
const k=moon.phase<0.5?1 - moon.phase*2:(moon.phase - 0.5)*2;moonEl.style.setProperty('--ph',((moon.phase<0.5? -1:1)*(1 - k)*100).toFixed(0) + '%');}
const cam=Object.assign({},HOME),goal=Object.assign({},HOME),camV={};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));function spring(s,v,key,target,w,dt){const e=s[key] - target,v0=v[key]||0,a=v0 + w*e,x=Math.exp(-w*dt);s[key]=target + (e + a*dt)*x;v[key]=(v0 - w*a*dt)*x;}
function keepIn(o){o.ph=clamp(o.ph,PH[0],PH[1]);if(inside){const b=inside.box;o.D=clamp(o.D,inside.D[0],inside.D[1]);o.x=clamp(o.x,b[0],b[2]);o.z=clamp(o.z,b[1],b[3]);clearView(o);return;}
o.D=clamp(o.D,DR[0],DR[1]);o.x=clamp(o.x, -1400,950);o.z=clamp(o.z, -1200,1450);}
const SIGHT=[[1,2],[0.8,1.5],[0.6,1.5],[0.45,1.2],[0.3,0.8],[0.2,0.6]];function clearView(o,step=0.02){if(!inside||!inside.heightAt)return o;for(let n=0;n<60;n++){const cp=Math.cos(o.ph),sp=Math.sin(o.ph);let ok=true;for(const[t,m]of SIGHT){const x=o.x - Math.sin(o.th)*cp*o.D*t,z=o.z + Math.cos(o.th)*cp*o.D*t,y=o.y + sp*o.D*t;if(y<inside.heightAt(x,z) + m){ok=false;break;}
}
if(ok||o.ph>=PH[1])break;o.ph=Math.min(PH[1],o.ph + step);}
return o;}
function place(){const cp=Math.cos(cam.ph),sp=Math.sin(cam.ph);camera.position.set(cam.x - Math.sin(cam.th)*cp*cam.D,cam.y + sp*cam.D,cam.z + Math.cos(cam.th)*cp*cam.D);camera.lookAt(cam.x,cam.y,cam.z);camera.near=free?0.02:cam.D*0.05;camera.far=free?160:cam.D*8;camera.updateProjectionMatrix();camera.updateMatrixWorld();const fx=Math.sin(cam.th),fz= -Math.cos(cam.th),rx=Math.cos(cam.th),rz=Math.sin(cam.th);U.uLdir.value.set(-rx*0.62 + fx*0.38,0.69, -rz*0.62 + fz*0.38).normalize();const src=sun.e>0?sun:moon.e>0?moon:null;if(src){const ce=Math.cos(src.e);lsrc.set(Math.sin(src.A)*ce,Math.max(Math.sin(src.e),0.25), -Math.cos(src.A)*ce).normalize();U.uLdir.value.lerp(lsrc,0.3).normalize();}
U.uFogNear.value=free?24 - 22*U.uNearK.value:cam.D*0.9;U.uFogFar.value=free?75 - 45*U.uNearK.value:cam.D*2.2;$('#needle').setAttribute('transform',`rotate(${-cam.th * 180 / Math.PI})`);}
const ray=new T.Raycaster(),ndc=new T.Vector2();function ground(cx,cy,y=0){ndc.set(cx / VW*2 - 1, -(cy / VH)*2 + 1);ray.setFromCamera(ndc,camera);const o=ray.ray.origin,d=ray.ray.direction,t=(y - o.y) / d.y;return t>0?new T.Vector3(o.x + d.x*t,y,o.z + d.z*t):null;}
const near=(from,to)=>from + Math.atan2(Math.sin(to - from),Math.cos(to - from));function landPts(ks,near){const pts=[];for(const k of ks){const p=P[k],r=p.name==='東京'?380:Infinity;for(let j=0;j<p.nv;j +=6){const o=(p.v0 + j)*3,x=POS[o],z=POS[o + 2];if(near?p.inFr(x,z):(x - p.ax)**2 + (z - p.az)**2<r*r)pts.push([x,z]);}
}
return pts;}
let fitPts=null;const PHONE=()=>VW<700&&!(VH<=520&&VW>VH);const SHEET=()=>PHONE()?[-0.9,0.9,0.1,0.66]:undefined;function fitAll(th,ph,pts,area=[-0.95,0.95, -0.665,0.785]){if(!pts)pts=fitPts=fitPts||landPts(P.map((p)=>p.k));const keep=Object.assign({},cam),v=new T.Vector3();Object.assign(cam,{th,ph,y:0,x:HOME.x,z:HOME.z,D:HOME.D});for(let it=0;it<10;it++){place();let x0=1e9,x1= -1e9,y0=1e9,y1= -1e9;for(const[x,z,y]of pts){v.set(x,y||0,z).project(camera);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}
const[ax0,ax1,ay0,ay1]=area;const g=ground(((x0 + x1) / 2 - (ax0 + ax1) / 2 + 1) / 2*VW,(1 - ((y0 + y1) / 2 - (ay0 + ay1) / 2)) / 2*VH);if(g){cam.x=g.x;cam.z=g.z;}
cam.D=clamp(cam.D*Math.max((x1 - x0) / (ax1 - ax0),(y1 - y0) / (ay1 - ay0)),DR[0],DR[1]);}
const out={th,ph,y:0,x:cam.x,z:cam.z,D:cam.D};Object.assign(cam,keep);place();return out;}
const pickRT=new T.WebGLRenderTarget(1,1);const px=new Uint8Array(4);function pick(x,y){camera.setViewOffset(VW,VH,x,y,1,1);renderer.setRenderTarget(pickRT);renderer.clear();renderer.render(pickScene,camera);renderer.setRenderTarget(null);camera.clearViewOffset();renderer.readRenderTargetPixels(pickRT,0,0,1,1,px);return px[0] - 1;}
const SIDE=['#card','#tour','#mame-card','#eki-card','#en-card','#quiz','#sugo'];function rightPad(open){let w=0;for(const q of SIDE){const e=$(q);if(!e||!e.offsetWidth||(open&&getComputedStyle(e).visibility==='hidden'))continue;const r=e.getBoundingClientRect();if(r.left>VW*0.4&&r.right>VW - 40&&r.top<VH*0.3)w=Math.max(w,VW - r.left);}
return w;}
const PXK=2*Math.tan(14*Math.PI / 180);let sel= -1,hov= -1,saved=null,tourK= -1;function select(k,how){if(k===sel)return;if(sel<0)saved=Object.assign({},goal);sel=k;const p=P[k],f=p.frame;extras(p);const size=Math.max(f[2] - f[0],f[3] - f[1]);if(!SHEET()){const D=clamp(size*1.9 + 240,420,2200),pad=rightPad(false),s=pad?pad / 2*PXK / VH:0.1;Object.assign(goal,{x:(f[0] + f[2]) / 2 + Math.cos(goal.th)*D*s,z:(f[1] + f[3]) / 2 + Math.sin(goal.th)*D*s,y:LIFT*0.55,D,ph:0.6});}
if(how)writeHist({sel:k},how);$('#c-name').textContent=FULL(p.name);emit('select',k);$('#card').classList.add('open');$('#tip').style.display='none';if(SHEET()){const a=SHEET(),top=$('#card').offsetTop;if(top>0)a[2]=Math.max(a[2],1 - (top - 10) / VH*2);Object.assign(goal,fitAll(goal.th,0.6,landPts([k],true).map(([x,z])=>[x,z,LIFT]),a));}
}
function deselect(){for(const I of ISLES)I.pinned=false;if(sel<0)return;sel= -1;if(saved)Object.assign(goal,saved);$('#card').classList.remove('open');emit('deselect');}
let popping=false,popAt=0,later=null;const selfGo=(n)=>{popping=true;popAt=performance.now();history.go(n);};const pend=()=>{if(popping&&performance.now() - popAt>1000)popping=false;return popping;};const steps=[];const stepIn=()=>steps.some((f)=>f());function back(){if(pend()){later=back;return;}
const st=history.state,g=st&&st.layer?1:0;if(inside){leave();if(st&&st.inside){layered=false;selfGo(-1 - g);}
return;}
deselect();if(st&&st.sel!=null){layered=false;selfGo(-1 - g);}
}
const WINS=['body.touring','body.flying','body.again','#card.open:not(.mini) #c-intro .detail','#deai.open','#deai .pic','#quiz.open','#mame-book.open','#mame-card.open','#eki-card.open','#credits.open','#cal.open','#legend.open','#natdata.open','#fuda.open','#hito.open','#mikurabe.open','#mikurabe.open.s-list','#mikurabe.open.s-item','#bar .dock.open','#en-card.open','#mame-pic.open','#sugo.open','#takara.open'];const layerSig=()=>WINS.filter((q)=>document.querySelector(q)).join();let layered=false,stuck='',under='';const where=(o)=>(o&&o.sel!=null?o.sel: -1) + '|' + (o&&o.inside?o.inside:'');function writeHist(st,how){if(history.state&&history.state.layer){history.replaceState(st,'');history.pushState(Object.assign({},st,{layer:1}),'');under=where(st);}
else if(how==='push')history.pushState(st,'');else history.replaceState(st,'');}
function layerSync(){if(pend())return;const sig=layerSig();if(sig!==stuck)stuck='';if(sig&&!layered&&!stuck){under=where(history.state);history.pushState(Object.assign({},history.state,{layer:1}),'');layered=true;}
else if(!sig&&layered){layered=false;if(history.state&&history.state.layer)selfGo(-1);}
}
setInterval(layerSync,300);for(const t of['click','keyup'])addEventListener(t,()=>setTimeout(layerSync,0),true);addEventListener('popstate',(e)=>{if(popping){popping=false;e.selfPop=true;if(later){const f=later;later=null;setTimeout(f,0);}return;}
let s=e.state;if(layered&&!(s&&s.layer)){layered=false;const sig=layerSig(),k=new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true});k.fromBack=true;document.body.dispatchEvent(k);if(layerSig()===sig)stuck=sig;if(where(s)===under){layerSync();return;}
}
if(s&&s.layer){s=Object.assign({},s);delete s.layer;history.replaceState(s,'');}
if(inside&&!(s&&s.inside)){leave(()=>{if(s&&s.sel!=null)select(s.sel,null);else deselect();});return;}
if(!inside&&s&&s.inside&&lastWorld){if(s.sel!==sel)select(s.sel,null);enter(lastWorld,null);return;}
if(s&&s.sel!=null)select(s.sel,null);else deselect();});let inside=null,lastWorld=null,outView=null,veilT=0,veilAt=0;function veil(on,then,text){const v=$('#veil');if(on&&!v.classList.contains('on'))veilAt=performance.now();v.classList.toggle('on',on);v.textContent=on?(text||''):'';clearTimeout(veilT);if(then)veilT=setTimeout(then,on?Math.max(0,360 - (performance.now() - veilAt)):0);}
function enter(w,how='push'){if(inside||sel<0)return;lastWorld=w;outView=Object.assign({},goal);if(how==='push')writeHist({sel,inside:w.name},'push');veil(true,()=>{inside=w;nat.visible=false;w.group.visible=true;Object.assign(goal,w.home);keepIn(goal);Object.assign(cam,goal);for(const k in camV)camV[k]=0;lift.fill(0);liftV.fill(0);grey.fill(0);greyV.fill(0);for(const I of ISLES)I.pinned=false;place();setHover(-1);document.body.classList.add('inside');$('#c-back').textContent='全国の地図へ（Esc）';if(w.warpIn)w.warpIn();emit('world',w);if(w.fitHome){w.fitHome();Object.assign(goal,w.home);keepIn(goal);Object.assign(cam,goal);place();}
veil(false);});}
function leave(then){if(!inside){if(then)then();return;}
const w=inside;if(history.state&&history.state.inside)writeHist({sel},'replace');veil(true,()=>{inside=null;nat.visible=true;w.group.visible=false;if(outView){Object.assign(goal,outView);Object.assign(cam,outView);for(const k in camV)camV[k]=0;}
place();document.body.classList.remove('inside');$('#c-back').textContent='もどる（Esc）';if(w.warpOut)w.warpOut();emit('world',null);if(then)then();veil(false);});}
if(history.state&&(history.state.sel!=null||history.state.layer))history.replaceState(null,'');const dismissers=[];function click(x,y){if(document.body.classList.contains('ui-wait'))return;if(dismissers.map((f)=>f()).some(Boolean))return;if(inside){if(inside.click)inside.click(x,y);return;}
for(const I of ISLES)I.pinned=false;const k=pick(x,y);if(k<0||k>=P.length){if(sel>=0)back();return;}
if(k===sel)back();else select(k,sel<0?'push':'replace');}
const ptrs=new Map();let drag=null,hoverAt=null;cv.addEventListener('contextmenu',(e)=>e.preventDefault());const unselect=()=>{const s=getSelection&&getSelection();if(s&&s.rangeCount)s.removeAllRanges();};addEventListener('keydown',(e)=>{if(e.code==='Escape')unselect();},true);const READ='#card, #tour, #mame-card, #eki-card, #en-card, #quiz, input, textarea';const inRead=(t)=>{t=t&&t.nodeType===3?t.parentElement:t;return!!(t&&t.closest&&t.closest(READ));};document.addEventListener('selectstart',(e)=>{if(!inRead(e.target))e.preventDefault();});document.addEventListener('mousedown',(e)=>{if(e.detail>1&&!inRead(e.target))e.preventDefault();});const LAYERS='#labels, #pins, #inlabels, #mame, #isles, #ranks';let eatAt= -1e9;const down=(e)=>{unselect();if(e.pointerType==='mouse'){e.preventDefault();if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();}
if(free)return;if(e.target===cv)cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size===1){drag={x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,moved:false,cv:e.target===cv,mode:e.pointerType!=='mouse'||e.button===2||e.button===1||e.shiftKey?'pan':'rot'};}else if(ptrs.size===2){const[a,b]=[...ptrs.values()],mx=(a.x + b.x) / 2,my=(a.y + b.y) / 2,d=Math.hypot(a.x - b.x,a.y - b.y),an=Math.atan2(b.y - a.y,b.x - a.x);drag={mode:'pinch',kind:'',moved:true,d,mx,my,an,d0:d,mx0:mx,my0:my,an0:an};}
};cv.addEventListener('pointerdown',down);addEventListener('pointerdown',(e)=>{if(e.pointerType!=='mouse'&&e.target!==cv&&e.target.closest&&e.target.closest(LAYERS))down(e);},true);const turn=(an)=>{let d=an;while(d>Math.PI)d -=2*Math.PI;while(d< -Math.PI)d +=2*Math.PI;return d;};addEventListener('pointermove',(e)=>{if(free)return;if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!drag){if(e.target===cv)hoverAt={x:e.clientX,y:e.clientY,fresh:true};return;}
if(!ptrs.has(e.pointerId))return;if(drag.mode==='pinch'){if(ptrs.size<2)return;const[a,b]=[...ptrs.values()];const d=Math.hypot(a.x - b.x,a.y - b.y),mx=(a.x + b.x) / 2,my=(a.y + b.y) / 2,an=Math.atan2(b.y - a.y,b.x - a.x);if(!drag.kind){const sx=mx - drag.mx0,sy=my - drag.my0,sr=Math.abs(Math.log(d / drag.d0)),sa=Math.abs(turn(an - drag.an0));if(Math.hypot(sx,sy)>14||sr>0.08||sa>0.12){drag.kind=Math.abs(sy)>2*Math.abs(sx)&&sr<0.08&&sa<0.12?'tilt':'zoom';Object.assign(drag,{d:drag.d0,mx:drag.mx0,my:drag.my0,an:drag.an0});}
}
if(drag.kind==='tilt')goal.ph=clamp(goal.ph + (my - drag.my)*0.004,PH[0],PH[1]);else if(drag.kind==='zoom'){zoomAt(mx,my,drag.d / d);panBy(drag.mx,drag.my,mx,my);}
Object.assign(drag,{d,mx,my,an});return;}
const dx=e.clientX - drag.x,dy=e.clientY - drag.y;if(!drag.moved&&Math.hypot(e.clientX - drag.x0,e.clientY - drag.y0)>5){drag.moved=true;cv.classList.add('drag');$('#tip').style.display='none';}
if(drag.moved){if(drag.mode==='rot'){goal.th -=dx*0.006;goal.ph=clamp(goal.ph + dy*0.004,PH[0],PH[1]);}
else panBy(drag.x,drag.y,e.clientX,e.clientY);}
drag.x=e.clientX;drag.y=e.clientY;});const up=(e)=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(drag&&!drag.moved&&ptrs.size===0&&e.type==='pointerup'&&drag.cv)click(e.clientX,e.clientY);if(drag&&drag.moved)eatAt=performance.now();if(ptrs.size===0){drag=null;cv.classList.remove('drag');}
};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('click',(e)=>{if(performance.now() - eatAt<400&&e.target.closest&&e.target.closest(LAYERS)){e.stopPropagation();e.preventDefault();}},true);cv.addEventListener('pointerleave',()=>{if(!drag){hoverAt=null;setHover(-1);}});cv.addEventListener('wheel',(e)=>{e.preventDefault();if(free)return;zoomAt(e.clientX,e.clientY,Math.exp(e.deltaY*0.0012));},{passive:false});$('#zoom-in').addEventListener('click',()=>{if(!free)zoomAt(VW / 2,VH*0.45,1 / 1.6);});$('#zoom-out').addEventListener('click',()=>{if(!free)zoomAt(VW / 2,VH*0.45,1.6);});function panBy(x0,y0,x1,y1){const a=ground(x0,y0,cam.y),b=ground(x1,y1,cam.y);if(!a||!b)return;cam.x +=a.x - b.x;cam.z +=a.z - b.z;keepIn(cam);goal.x=cam.x;goal.z=cam.z;camV.x=camV.z=0;place();}
function zoomAt(x,y,f){const lim=inside?inside.D:DR,D=clamp(goal.D*f,lim[0],lim[1]),r=D / goal.D,p=ground(x,y,goal.y);if(p){goal.x=p.x + (goal.x - p.x)*r;goal.z=p.z + (goal.z - p.z)*r;}
goal.D=D;keepIn(goal);}
function setHover(k){if(k===hov)return;hov=k;cv.classList.toggle('on',k>=0);const tip=$('#tip');if(k<0||k===sel){tip.style.display='none';return;}
tip.textContent=FULL(P[k].name);tip.style.display='block';}
addEventListener('keydown',(e)=>{if(free||(e.target.closest&&e.target.closest('input, textarea')))return;if(e.code==='Escape'){if(e.fromBack)stepIn();else if(!stepIn()){for(const I of ISLES)I.pinned=false;back();}}
else if(e.code==='ArrowLeft')goal.th +=0.26;else if(e.code==='ArrowRight')goal.th -=0.26;else if(e.code==='ArrowUp')goal.ph=clamp(goal.ph + 0.1,PH[0],PH[1]);else if(e.code==='ArrowDown')goal.ph=clamp(goal.ph - 0.1,PH[0],PH[1]);else if(/^Digit[1-4]$/.test(e.code))setSeason(+e.code.slice(5) - 1);else if(e.code==='KeyN')setNight(!isNightNow);else if(PAN[e.code]){held.set(e.code,[performance.now(),e.repeat?450:800]);panFast=e.shiftKey;e.preventDefault();}
});const PAN={KeyW:[0,1],KeyS:[0, -1],KeyA:[-1,0],KeyD:[1,0]},held=new Map();let panFast=false;addEventListener('keyup',(e)=>{held.delete(e.code);});addEventListener('blur',()=>held.clear());function pan(dt){if(!held.size)return;const now=performance.now();let f=0,r=0;for(const[k,[t0,wait]]of held){if(now - t0>wait){held.delete(k);continue;}f +=PAN[k][1];r +=PAN[k][0];}
if(!f&&!r)return;const v=goal.D*0.6*(panFast?2.5:1)*dt,s=Math.sin(goal.th),c=Math.cos(goal.th);goal.x +=(s*f + c*r)*v;goal.z +=(-c*f + s*r)*v;keepIn(goal);}
document.querySelectorAll('#seasons button[data-s]').forEach((b)=>b.addEventListener('click',()=>setSeason(+b.dataset.s)));document.querySelectorAll('#views button[data-v]').forEach((b)=>b.addEventListener('click',()=>{if(b.dataset.v==='all'){const go=()=>{back();Object.assign(goal,fitAll(near(goal.th,OVER.th),OVER.ph));saved=null;};if(inside)leave(go);else go();return;}
goal.th=near(goal.th,[0, -Math.PI / 2,Math.PI,Math.PI / 2][+b.dataset.v]);}));$('#compass').addEventListener('click',()=>{goal.th=near(goal.th,0);});$('#c-back').addEventListener('click',()=>{if(!stepIn())back();});const labels=[];let labelsOn=true;function makeLabels(){const box=$('#labels');for(const p of P){const d=document.createElement('div');d.textContent=p.name;box.appendChild(d);labels.push({p,d,w:p.name.length*12 + 12});}
labels.sort((a,b)=>b.p.area_km2 - a.p.area_km2);}
const tmp=new T.Vector3();let uiBox=[];setInterval(()=>(window.requestIdleCallback||setTimeout)(()=>{uiBox=['#title','#search','#bar','#card.open','#o-title','#o-regions'].map((q)=>$(q)).filter((e)=>e&&e.offsetWidth)
.map((e)=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom];});}),500);let labelsOff=false;function placeLabels(){const off=inside||sel>=0||!labelsOn;if(off!==labelsOff){labelsOff=off;$('#labels').style.display=off?'none':'';}
if(off)return;const put=uiBox.slice();for(const L of labels){const p=L.p;tmp.set(p.ax,p.ay + liftY(p.k) + 1.5,p.az).project(camera);const x=(tmp.x + 1) / 2*VW,y=(1 - tmp.y) / 2*VH;let ok=!inside&&sel<0&&labelsOn&&(tourK<0||p.k===tourK)&&tmp.z<1&&x>0&&x<VW&&y>0&&y<VH;const r=[x - L.w / 2,y - 9,x + L.w / 2,y + 9];if(ok)for(const q of put)if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){ok=false;break;}
if(ok)put.push(r);L.d.style.opacity=ok?1:0;if(ok)L.d.style.transform=`translate(${(x - L.w / 2).toFixed(1)}px, ${(y - 9).toFixed(1)}px)`;}
}
const ISLES=[];function makeIsles(buf){const box=$('#isles'),svg=$('#leaders');for(const s of J.small||[]){const I={s,k:P.find((p)=>p.n===s.pref).k,g:new Int16Array(buf,s.g[0],s.g[1]),pinned:false,hover:false,drawn: -1};I.mark=document.createElement('div');I.mark.className='isle';I.mark.append(document.createElement('i'),document.createElement('span'));I.mark.lastChild.textContent=s.name;I.bub=document.createElement('div');I.bub.className='bubble';const h=document.createElement('h3'),p=document.createElement('p'),sm=document.createElement('small');h.textContent=s.name;p.textContent=s.where;sm.textContent='日本全体の地図の細かさでは見えない大きさなので、拡大して描いています（国土地理院 標高タイル）';I.cv=document.createElement('canvas');I.cv.width=s.w*2;I.cv.height=s.h*2;I.bub.append(h,p,I.cv,sm);I.line=document.createElementNS('http://www.w3.org/2000/svg','line');svg.appendChild(I.line);box.append(I.mark,I.bub);I.mark.addEventListener('click',()=>{I.pinned=!I.pinned;});ISLES.push(I);}
}
function drawIsle(I){const{w,h,wkm}=I.s,g=I.g,m=wkm*1000 / w;const at=(x,y)=>(x<0||y<0||x>=w||y>=h)? -1:g[y*w + x];const C=(c)=>{const k=new T.Color(c);return[k.r*255,k.g*255,k.b*255];};const S=I.s.z>730?1:season;const sea=C(PAL.shallow[season]),b0=C(PAL.plain[S]),b1=C(PAL.hill[S]),b2=C(PAL.mount[S]);const ink=C('#2a3146'),foam=C('#f7f6ee'),rock=C('#b9a58c'),light=C('#fff6c8'),dark=C('#28406a');const off=document.createElement('canvas');off.width=w;off.height=h;const ox=off.getContext('2d'),im=ox.createImageData(w,h),D=im.data,c=[0,0,0];const mix=(q,f)=>{c[0] +=(q[0] - c[0])*f;c[1] +=(q[1] - c[1])*f;c[2] +=(q[2] - c[2])*f;};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=at(x,y),l=at(x - 1,y),r=at(x + 1,y),u=at(x,y - 1),d=at(x,y + 1);if(v<0){const s=l>=0||r>=0||u>=0||d>=0?foam:sea;c[0]=s[0];c[1]=s[1];c[2]=s[2];}
else if(l<0||r<0||u<0||d<0){c[0]=ink[0];c[1]=ink[1];c[2]=ink[2];}
else{c[0]=b0[0];c[1]=b0[1];c[2]=b0[2];mix(b1,clamp((v - 60) / 120,0,1));mix(b2,clamp((v - 220) / 120,0,1));const gx=(r - l) / (2*m),gy=(d - u) / (2*m);mix(rock,clamp((Math.hypot(gx,gy) - 0.6) / 0.6,0,1)*0.8);const sh=Math.round(((0.6*gx + 0.5*gy + 0.62) / Math.hypot(gx,gy,1) - 0.62)*2.2) / 2.2;if(sh>0)mix(light,Math.min(0.5,sh*1.2));else mix(dark,Math.min(0.5, -sh*1.1));}
const o=(y*w + x)*4;D[o]=c[0];D[o + 1]=c[1];D[o + 2]=c[2];D[o + 3]=255;}
ox.putImageData(im,0,0);const ctx=I.cv.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,w*2,h*2);const pk=w*2 / wkm,len=[0.1,0.2,0.5,1,2,5,10].filter((k)=>k*pk<=w*0.7).pop(),L=len*pk,x0=14,y0=h*2 - 14;ctx.strokeStyle='#2a3146';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,y0 - 8);ctx.lineTo(x0,y0);ctx.lineTo(x0 + L,y0);ctx.lineTo(x0 + L,y0 - 8);ctx.stroke();ctx.font='700 22px "Yu Mincho", "YuMincho", serif';ctx.fillStyle='#2a3146';ctx.fillText(len<1?len*1000 + 'm':len + 'km',x0 + L + 8,y0 + 2);}
let ptr=null;addEventListener('pointermove',(e)=>{ptr={x:e.clientX,y:e.clientY};},{passive:true});const CELL=16,BUDGET=6;let landGrid=null,landKey='',landJob=null;function landOnScreen(){const key=[cam.th,cam.ph,cam.D,cam.x,cam.y,cam.z,sel,sel>=0?lift[sel]:0,VW,VH].map((v)=>(+v).toFixed(2)).join();if(key===landKey&&landGrid)return landGrid;if(!landJob||frames - landJob.at>2){const GW=Math.ceil(VW / CELL) + 1,GH=Math.ceil(VH / CELL) + 1,W=GW + 1;const m=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements;const S=(x,y,z)=>{const cw=m[3]*x + m[7]*y + m[11]*z + m[15];return cw<=0?null
:[((m[0]*x + m[4]*y + m[8]*z + m[12]) / cw + 1) / 2*VW,(1 - (m[1]*x + m[5]*y + m[9]*z + m[13]) / cw) / 2*VH];};const tasks=[];for(const p of P){const b=p.bbox,ly=lift[p.k];let x0=1e9,y0=1e9,x1= -1e9,y1= -1e9,behind=false;for(const[cx,cz]of[[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]]])for(const cy of[0,ly + 40]){const q=S(cx,cy,cz);if(!q){behind=true;continue;}
x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);}
if(!behind&&(x1<0||y1<0||x0>VW||y0>VH))continue;tasks.push({p,ly,step:p.k===sel?1:4,wt:p.k===sel?40:4});}
landJob={key,GW,GH,W,g:new Float32Array(W*(GH + 1)),m,tasks,ti:0,j:0};}
const J=landJob,{g,W,m}=J,t0=performance.now();J.at=frames;while(J.ti<J.tasks.length){const{p,ly,step,wt}=J.tasks[J.ti],end=Math.min(p.nv,J.j + 3000*step);let j=J.j;for(;j<end;j +=step){const o=(p.v0 + j)*3,x=POS[o],y=POS[o + 1] + ly,z=POS[o + 2];const cw=m[3]*x + m[7]*y + m[11]*z + m[15];if(cw<=0)continue;const sx=((m[0]*x + m[4]*y + m[8]*z + m[12]) / cw + 1) / 2*VW;const sy=(1 - (m[1]*x + m[5]*y + m[9]*z + m[13]) / cw) / 2*VH;if(sx<0||sy<0||sx>=VW||sy>=VH)continue;g[(Math.floor(sy / CELL) + 1)*W + Math.floor(sx / CELL) + 1] +=wt;}
J.j=j;if(J.j>=p.nv){J.ti++;J.j=0;}
if(J.ti<J.tasks.length&&performance.now() - t0>BUDGET)return null;}
const{GW,GH}=J;for(let r=1;r<=GH;r++)for(let c=1;c<=GW;c++)g[r*W + c] +=g[(r - 1)*W + c] + g[r*W + c - 1] - g[(r - 1)*W + c - 1];landKey=J.key;landJob=null;return(landGrid={g,GW,GH,W});}
function landIn(L,x0,y0,x1,y1){const c0=clamp(Math.floor(x0 / CELL),0,L.GW),c1=clamp(Math.ceil(x1 / CELL),0,L.GW);const r0=clamp(Math.floor(y0 / CELL),0,L.GH),r1=clamp(Math.ceil(y1 / CELL),0,L.GH);return L.g[r1*L.W + c1] - L.g[r0*L.W + c1] - L.g[r1*L.W + c0] + L.g[r0*L.W + c0];}
function placeAt(x,y,a,d,bw,bh){const ang=a*Math.PI / 6;return{bx:clamp(x + Math.cos(ang)*(d + bw / 2) - bw / 2,12,VW - bw - 12),by:clamp(y + Math.sin(ang)*(d + bh / 2) - bh / 2,70,VH - bh - 90)};}
function spot(I,x,y,bw,bh,card){let best=null;const L=landOnScreen();if(!L)return null;for(let a=0;a<12;a++)for(const d of[60,130,220,320]){const{bx,by}=placeAt(x,y,a,d,bw,bh);let s=d*0.004;if(x>bx - 8&&x<bx + bw + 8&&y>by - 8&&y<by + bh + 8)s +=30;if(card&&bx + bw>card.left - 8&&by<card.bottom + 8)s +=50;if(bx<300&&by<260)s +=20;s +=Math.min(landIn(L,bx - 10,by - 10,bx + bw + 10,by + bh + 10),12000)*0.03;const ex=clamp(x,bx,bx + bw),ey=clamp(y,by,by + bh);for(let t=0.1;t<1;t +=0.2){const lx=x + (ex - x)*t,ly=y + (ey - y)*t;s +=landIn(L,lx - 8,ly - 8,lx + 8,ly + 8)*0.01;}
if(I.at&&I.at.a===a&&I.at.d===d)s -=0.6;if(!best||s<best.s)best={s,a,d,bx,by};}
return best;}
const still=()=>!drag&&Math.abs(camV.th||0)<0.02&&Math.abs(camV.ph||0)<0.02&&Math.abs(camV.D||0)<5
&&Math.abs(camV.x||0)<5&&Math.abs(camV.z||0)<5&&Math.abs(camV.y||0)<1&&(sel<0||Math.abs(liftV[sel])<1.5);const isleBoxes=[];function placeIsles(){isleBoxes.length=0;for(const I of ISLES){tmp.set(I.s.x,liftY(I.k) + 0.4,I.s.z).project(camera);const x=(tmp.x + 1) / 2*VW,y=(1 - tmp.y) / 2*VH;const vis=!inside&&tmp.z<1&&x>0&&x<VW&&y>0&&y<VH;I.mark.style.display=vis?'flex':'none';I.mark.style.transform=`translate(${(x - 7).toFixed(1)}px, ${(y - 7).toFixed(1)}px)`;I.mark.style.opacity=sel>=0&&sel!==I.k?0.5:1;if(vis&&!I.mw)I.mw=I.mark.offsetWidth;I.hover=!!(vis&&ptr&&!drag&&ptr.x>=x - 13&&ptr.x<=x - 1 + (I.mw||60)&&ptr.y>=y - 13&&ptr.y<=y + 13);let open=vis&&(I.hover||I.pinned||sel===I.k);if(!open)I.at=null;if(open&&!I.at&&!still())open=false;I.bub.classList.toggle('open',open);I.line.style.display=open?'':'none';if(!open)continue;if(I.drawn!==season){drawIsle(I);I.drawn=season;}
if(!I.bw){I.bw=I.bub.offsetWidth;I.bh=I.bub.offsetHeight;}
const bw=I.bw,bh=I.bh;if(!still())I.dirty=true;else if(!I.at||I.dirty){const card=$('#card').classList.contains('open')?$('#card').getBoundingClientRect():null;const at=spot(I,x,y,bw,bh,card);if(at){I.at=at;I.dirty=false;}
}
if(!I.at){I.bub.classList.remove('open');I.line.style.display='none';continue;}
const{bx,by}=placeAt(x,y,I.at.a,I.at.d,bw,bh);I.bub.style.transform=`translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px)`;isleBoxes.push([bx,by,bx + bw,by + bh]);I.line.setAttribute('x1',x.toFixed(1));I.line.setAttribute('y1',y.toFixed(1));I.line.setAttribute('x2',clamp(x,bx,bx + bw).toFixed(1));I.line.setAttribute('y2',clamp(y,by,by + bh).toFixed(1));}
}
const INK=!/[?&]ink=0/.test(location.search);const PU={tColor:{value:null},tDepth:{value:null},uTexel:{value:new T.Vector2()},uNear:{value:1},uFar:{value:10},uFogNear:U.uFogNear,uFogFar:U.uFogFar,uInk:U.uInk,uR:{value:1.3},uK:{value:0.012},};const FS_INK=`
uniform sampler2D tColor, tDepth; uniform vec2 uTexel; uniform float uNear, uFar, uFogNear, uFogFar, uR, uK; uniform vec3 uInk;
varying vec2 vUv;
float W(vec2 o) {
float d = texture2D(tDepth, vUv + o * uTexel).r;
return d >= 0.99999 ? 0.0 : (uFar - d * (uFar - uNear)) / (uNear * uFar);
}
float bend(float w0, vec2 o) { return smoothstep(uK, uK * 3.0, (2.0 * w0 - W(o * uR) - W(-o * uR)) / max(w0, 1e-9)); }
void main() {
vec4 c = texture2D(tColor, vUv);
float w0 = W(vec2(0.0));
float e = max(max(bend(w0, vec2(1.0, 0.0)), bend(w0, vec2(0.0, 1.0))), max(bend(w0, vec2(0.7071, 0.7071)), bend(w0, vec2(0.7071, -0.7071))));
e *= (1.0 - 0.7 * smoothstep(uFogNear, uFogFar, 1.0 / max(w0, 1e-9))) * step(1e-9, w0);
gl_FragColor = vec4(mix(c.rgb, uInk * c.a, e * 0.82), c.a);
}`;let inkRT=null;const inkScene=new T.Scene(),inkCam=new T.OrthographicCamera(-1,1,1, -1,0,1);if(INK){const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:PU,depthTest:false,depthWrite:false,vertexShader:'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',fragmentShader:FS_INK}));q.frustumCulled=false;inkScene.add(q);}
function inkSize(w,h){if(!INK)return;if(!inkRT){const dt=new T.DepthTexture(w,h,T.UnsignedInt248Type);dt.format=T.DepthStencilFormat;inkRT=new T.WebGLRenderTarget(w,h,{samples:4,stencilBuffer:true,depthTexture:dt});PU.tColor.value=inkRT.texture;PU.tDepth.value=inkRT.depthTexture;}else inkRT.setSize(w,h);PU.uTexel.value.set(1 / w,1 / h);}
const NC=14,CL=3200,CW=3000,CC=[-260,160];const cloudSeed= /[?&]cloudseed=(\d+)/.exec(location.search);const cloudRnd=cloudSeed?((s)=>()=>((s=Math.imul(s^(s>>>15),2246822507) + 0x9e3779b9|0)>>>0) / 4294967296)(+cloudSeed[1]):Math.random;const wa=(cloudRnd()*2 - 1)*25*Math.PI / 180,wd=[Math.cos(wa), -Math.sin(wa)],wp=[-wd[1],wd[0]];U.uWind.value.set(wd[0],wd[1]);const clouds=Array.from({length:NC},(_,i)=>({s:(i + cloudRnd()*0.8) / NC*CL,t:(cloudRnd() - 0.5)*CW,y:85 + cloudRnd()*35,w:260 + cloudRnd()*200,v:9 + cloudRnd()*5,vi:i%2,a:0.62 + cloudRnd()*0.25}));const cPos=new Float32Array(NC*4),cInf=new Float32Array(NC*2);const cg=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));cg.instanceCount=NC;cg.setAttribute('aCloud',new T.InstancedBufferAttribute(cPos,4).setUsage(T.DynamicDrawUsage));cg.setAttribute('aInfo',new T.InstancedBufferAttribute(cInf,2).setUsage(T.DynamicDrawUsage));const CU={tCloud:{value:null},tDepth:PU.tDepth,uRes:U.uRes,uNight:U.uNight,uDusk:U.uDusk,uFogCol:U.uFogCol,uFogNear:U.uFogNear,uFogFar:U.uFogFar};const cloudMesh=new T.Mesh(cg,new T.ShaderMaterial({uniforms:CU,transparent:true,premultipliedAlpha:true,depthWrite:false,depthTest:!INK,defines:INK?{DEPTH_TEX:1}:{},vertexShader:`
attribute vec4 aCloud; attribute vec2 aInfo;
varying vec2 vUv; varying float vA, vDist;
void main() {
vec4 mv = modelViewMatrix * vec4(aCloud.xyz, 1.0);
mv.xy += position.xy * vec2(aCloud.w, aCloud.w * 0.2667);
vDist = -mv.z;
vA = aInfo.x;
vUv = vec2(uv.x, uv.y * 0.5 + 0.5 * (1.0 - aInfo.y));
gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
#ifdef DEPTH_TEX
uniform sampler2D tDepth;
#endif
uniform sampler2D tCloud; uniform vec2 uRes; uniform float uNight, uDusk, uFogNear, uFogFar; uniform vec3 uFogCol;
varying vec2 vUv; varying float vA, vDist;
void main() {
vec4 t = texture2D(tCloud, vUv);
float a = t.a * vA * (1.0 - 0.72 * uNight);
#ifdef DEPTH_TEX
if (gl_FragCoord.z > texture2D(tDepth, gl_FragCoord.xy / uRes).r) a = 0.0;
#endif
if (a < 0.004) discard;
vec3 c = t.rgb / max(t.a, 1e-4);
c = mix(c, vec3(0.40, 0.45, 0.60), uNight * 0.8);
c = mix(c, vec3(1.0, 0.84, 0.70), uDusk * (1.0 - uNight) * 0.35);
c = mix(c, uFogCol, smoothstep(uFogNear, uFogFar, vDist) * 0.85);
gl_FragColor = vec4(c * a, a);
}`,}));cloudMesh.frustumCulled=false;cloudMesh.visible=false;const cloudScene=new T.Scene();cloudScene.add(cloudMesh);let cloudIn= -1;(async()=>{try{const cv=document.createElement('canvas');cv.width=600;cv.height=320;const g2=cv.getContext('2d');for(const[i,q]of['.cloud.c1','.cloud.c2'].entries()){const m= /^url\("(.*)"\)$/s.exec(getComputedStyle($(q)).backgroundImage.trim());if(!m)throw new Error('雲の絵の住所が読めない');const img=new Image();img.src=m[1];await img.decode();g2.drawImage(img,0,i*160,600,160);}
const tex=new T.CanvasTexture(cv);tex.premultiplyAlpha=true;CU.tCloud.value=tex;cloudIn=0;}catch(e){console.warn('空の雲を出せませんでした：' + e.message);}
})();function moveClouds(dt){cloudMesh.visible=cloudIn>=0&&!inside&&!free;if(!cloudMesh.visible)return;cloudIn=Math.min(1,cloudIn + dt / 2);const go=calm.matches?0:dt,sm=(x)=>x*x*(3 - 2*x),cp=camera.position,fit=Math.min(VW,VH);for(let i=0;i<NC;i++){const c=clouds[i];c.s +=c.v*go;if(c.s>CL){c.s -=CL;c.t=(cloudRnd() - 0.5)*CW;}
const u=c.s / CL,o=c.s - CL / 2,x=CC[0] + wd[0]*o + wp[0]*c.t,z=CC[1] + wd[1]*o + wp[1]*c.t;const px=c.w*U.uPpk.value / Math.max(1,Math.hypot(x - cp.x,c.y - cp.y,z - cp.z));cPos[i*4]=x;cPos[i*4 + 1]=c.y;cPos[i*4 + 2]=z;cPos[i*4 + 3]=c.w;cInf[i*2]=c.a*sm(cloudIn)*sm(Math.min(1,u / 0.1,(1 - u) / 0.1))*(1 - sm(clamp((px / fit - 0.35) / 0.25,0,1)));cInf[i*2 + 1]=c.vi;}
cg.attributes.aCloud.needsUpdate=cg.attributes.aInfo.needsUpdate=true;}
function drawClouds(){if(!cloudMesh.visible)return;const ac=renderer.autoClear;renderer.autoClear=false;renderer.render(cloudScene,camera);renderer.autoClear=ac;}
function draw(){if(!inkRT){renderer.render(scene,camera);drawClouds();return;}
renderer.setRenderTarget(inkRT);renderer.render(scene,camera);renderer.setRenderTarget(null);PU.uNear.value=camera.near;PU.uFar.value=camera.far;renderer.render(inkScene,inkCam);drawClouds();}
function resize(){VW=window.innerWidth;VH=window.innerHeight;const dpr=Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(dpr);renderer.setSize(VW,VH,false);camera.aspect=VW / VH;U.uRes.value.set(VW*dpr,VH*dpr);U.uW.value=1.8*dpr;U.uDpr.value=dpr;U.uPpk.value=VH / (2*Math.tan(camera.fov*Math.PI / 360));inkSize(Math.round(VW*dpr),Math.round(VH*dpr));PU.uR.value=1.3*dpr;if(G)homeFit();}
addEventListener('resize',resize);function homeFit(){const port=PHONE()&&VH>VW;Object.assign(HOME,fitAll(0,port?1.0:0.52));}
let last=performance.now(),frames=0,stir=0;let awake=0;for(const e of['pointerdown','wheel','keydown'])addEventListener(e,()=>{awake=performance.now() + 600;},{capture:true,passive:true});const next=(t)=>(frames>3&&resting()?setTimeout(()=>requestAnimationFrame(frame),Math.max(0,19 - (performance.now() - t))):requestAnimationFrame(frame));const resting=()=>performance.now()>awake&&!drag&&!free&&(!inside||cam.D>30)&&stir<0.02&&['th','ph'].every((k)=>Math.abs(camV[k]||0)<0.002&&Math.abs(goal[k] - cam[k])<0.002)
&&['D','x','y','z'].every((k)=>Math.abs(camV[k]||0)<cam.D*0.001&&Math.abs(goal[k] - cam[k])<cam.D*0.001);let tStop=null;function frame(t){const dt=Math.min(0.1,(t - last) / 1000);last=t;if(free)free(dt);else{pan(dt);if(inside){if(inside.heightAt)goal.y=inside.heightAt(goal.x,goal.z);clearView(goal,0.01);}
for(const key of['th','ph','D','x','y','z'])spring(cam,camV,key,goal[key],6,dt);if(inside){const ph0=cam.ph;clearView(cam,0.01);if(cam.ph>ph0){camV.ph=Math.max(camV.ph||0,0);goal.ph=Math.max(goal.ph,cam.ph);}}
}
place();if(!free)U.uPatK.value=cam.D / U.uPpk.value;if(hoverAt&&hoverAt.fresh&&!drag){hoverAt.fresh=false;setHover(inside? -1:pick(hoverAt.x,hoverAt.y));}
const tip=$('#tip');if(hoverAt&&tip.style.display==='block')tip.style.transform=`translate(${hoverAt.x + 16}px, ${hoverAt.y - 34}px)`;const ts=performance.now() / 1000*Math.PI*2 / BOB_T,wave=(Math.sin(ts) + 0.2*Math.sin(ts*2.3 + 1.3)) / 1.2,bobK=BOB_PX*cam.D / U.uPpk.value;stir=0;for(const p of P){const i=p.k,up=(i===sel||(sel<0&&i===tourK))&&!inside;spring(lift,liftV,i,up?LIFT:0,4,dt);spring(bobA,bobAV,i,up&&!calm.matches&&lift[i]>LIFT*0.97?bobK:0,1.6,dt);bobY[i]=bobA[i]*wave;spring(grey,greyV,i,inside?0:sel>=0?(i!==sel?1:0):tourK>=0?(i!==tourK?0.45:0):(hlOn&&!hlT[i]?0.72:0),5,dt);stir=Math.max(stir,Math.abs(liftV[i]),Math.abs(greyV[i]));hl[i] +=(hlT[i] - hl[i])*(1 - Math.exp(-dt*6));glow[i] +=((i===hov&&i!==sel?1:0) - glow[i])*(1 - Math.exp(-dt*12));stData[i*4]=liftY(i);stData[i*4 + 1]=grey[i]*(1 - glow[i]*0.6);stData[i*4 + 2]=glow[i];stData[i*4 + 3]=hl[i];if(p.ex)p.ex.visible=lift[i]>0.05;}
stTex.needsUpdate=true;for(const key in want)U[key].value.lerp(want[key],1 - Math.exp(-dt*4));U.uNight.value +=(nightT - U.uNight.value)*(1 - Math.exp(-dt*2.5));if(Math.abs(nightT - U.uNight.value)<1e-3)U.uNight.value=nightT;U.uTime.value=tStop!=null?tStop:(performance.now() / 1000)%3600;U.uNana.value.x +=(nanaOn - U.uNana.value.x)*(1 - Math.exp(-dt*1.2));if(!calm.matches)U.uNana.value.y=U.uTime.value;U.uCloud.value=1 - U.uNight.value;U.uDusk.value +=(duskT - U.uDusk.value)*(1 - Math.exp(-dt*2.5));if(Math.abs(duskT - U.uDusk.value)<1e-3)U.uDusk.value=duskT;fogColor();sky(dt);moveClouds(dt);if(inside&&inside.frame)inside.frame(dt);draw();placeLabels();placeIsles();emit('frame');if(++frames===3){window.__shown=true;$('#wait').style.display='none';document.body.classList.remove('boot');emit('shown');}
next(t);}
const parsed=new Promise((ok)=>(document.readyState==='loading'?addEventListener('DOMContentLoaded',ok,{once:true}):ok()));Promise.all([inflate(J.bin),TOWN?inflate(TOWN.bin):null,parsed]).then(async([bin,town])=>{const buf=unpack(new Uint8Array(bin));G=build(buf);if(town){const t=new T.DataTexture(new Uint8Array(town),TOWN.w,TOWN.h,T.RedFormat,T.UnsignedByteType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;U.uTown.value=t;U.uTownBox.value.set(TOWN.x0,TOWN.z0,TOWN.w*TOWN.cell,TOWN.h*TOWN.cell);}
resize();Object.assign(cam,HOME);Object.assign(goal,HOME);setSeason(1,true);assemble();const warm=extras(P[9]);warm.visible=true;place();const paint=(sc,rt,cam=camera)=>{renderer.setRenderTarget(rt);const done=renderer.compileAsync(sc,cam);renderer.setRenderTarget(null);return done;};const paints=[paint(scene,inkRT||null),paint(pickScene,pickRT),INK&&paint(inkScene,null,inkCam),paint(cloudScene,null)];makeLabels();makeIsles(buf);emit('ready');for(const I of ISLES){drawIsle(I);I.drawn=season;I.bw=I.bub.offsetWidth;I.bh=I.bub.offsetHeight;}
await Promise.all(paints.concat(paint(scene,inkRT||null)));const wrt=new T.WebGLRenderTarget(64,64);stData[P[9].k*4]=LIFT;stTex.needsUpdate=true;renderer.setRenderTarget(wrt);renderer.render(scene,camera);renderer.setRenderTarget(null);stData[P[9].k*4]=0;stTex.needsUpdate=true;wrt.dispose();pick(VW / 2,VH / 2);warm.visible=false;requestAnimationFrame(frame);const idle=window.requestIdleCallback||((f)=>setTimeout(()=>f({timeRemaining:()=>10}),200));const pre=new T.WebGLRenderTarget(1,1),todo=P.filter((p)=>!p.ex);const warmOne=(dl)=>{if(dl.timeRemaining()>6&&todo.length){const p=todo.shift();if(!p.ex){const g=extras(p);g.visible=true;renderer.setRenderTarget(pre);renderer.render(g,camera);renderer.setRenderTarget(null);g.visible=false;}
}
if(todo.length)idle(warmOne);else pre.dispose();};idle(warmOne);}).catch((e)=>{console.error(e);msg('地図をひろげる途中で失敗しました：' + e.message);});window.MAP3D={on(e,f){(ON[e]=ON[e]||[]).push(f);if(DONE.has(e))setTimeout(f,0);},FULL,EKI,off(e,f){const L=ON[e],i=L?L.indexOf(f): -1;if(i>=0)L.splice(i,1);},forget(w){if(lastWorld===w)lastWorld=null;},labelOf(k){const L=labels.find((q)=>q.p.k===k);return L&&L.d;},inner:{T,U,STATE,FINISH,GROUND,EX,scene,nat,renderer,camera,mat,geo,get POS(){return POS;},get G(){return G;},get season(){return season;}},project(x,y,z){tmp.set(x,y,z).project(camera);return{x:(tmp.x + 1) / 2*VW,y:(1 - tmp.y) / 2*VH,ok:tmp.z<1};},reveal(x,y,z){const pad=rightPad(true);if(!pad||free)return false;const keep=Object.assign({},cam);Object.assign(cam,goal);place();tmp.set(x,y,z).project(camera);const sx=(tmp.x + 1) / 2*VW,front=tmp.z<1;const d=tmp.set(x,y,z).sub(camera.position).dot(camera.getWorldDirection(new T.Vector3()));Object.assign(cam,keep);place();if(!front||sx<VW - pad - 30)return false;const L=(sx - (VW - pad) / 2)*PXK / VH*d;goal.x +=Math.cos(goal.th)*L;goal.z +=Math.sin(goal.th)*L;keepIn(goal);return true;},roomWhole(){const pad=rightPad(true);if(!pad||inside||sel>=0||free)return;const b=$('#bar').getBoundingClientRect(),low=b.height?Math.max(-0.665,1 - (b.top - 8) / VH*2): -0.665;Object.assign(goal,fitAll(HOME.th,HOME.ph,null,[-0.95,(VW - pad - 12) / VW*2 - 1,low,0.785]));},groundY(k,x,z){if(inside&&inside.heightAt)return inside.heightAt(x,z);const p=P[k];let best=1e18,y=0;for(let j=0;j<p.nv;j++){const o=(p.v0 + j)*3,d=(POS[o] - x)**2 + (POS[o + 2] - z)**2;if(d<best){best=d;y=POS[o + 1];}}
return y;},fly(v){leave(()=>{if(sel>=0)back();Object.assign(goal,{y:0},v);keepIn(goal);});},fitPrefs(ks){leave(()=>{if(sel>=0)back();Object.assign(goal,fitAll(goal.th,Math.max(goal.ph,0.75),landPts(ks),SHEET()));});},fitRegion(ks,whole){const pts=[],med=(a)=>a.slice().sort((p,q)=>p - q)[a.length>>1];for(const k of ks){const q=landPts([k]);if(whole||q.length<8){pts.push(...q);continue;}
const mx=med(q.map((p)=>p[0])),mz=med(q.map((p)=>p[1])),d=q.map((p)=>Math.hypot(p[0] - mx,p[1] - mz)),lim=med(d)*2.5 + 15;q.forEach((p,i)=>{if(d[i]<=lim)pts.push(p);});}
leave(()=>{if(sel>=0)back();Object.assign(goal,fitAll(HOME.th,HOME.ph,pts));});},highlight(m){hlT.fill(0);hlOn=!!m;if(m)for(const k in m)hlT[k]=m[k];},get ready(){return!!G;},labels(on){labelsOn=on;},get vw(){return VW;},get vh(){return VH;},P,cam,goal,HOME,OVER,LIFT,onDismiss:(f)=>dismissers.push(f),sheet:()=>!!SHEET(),phone:PHONE,onStep:(f)=>steps.push(f),layers:layerSig,shot(k,x,z){const keep={x:cam.x,y:cam.y,z:cam.z},y=this.groundY(k,x,z) + (inside?0:liftY(k));if(!free){cam.x=x;cam.z=z;if(inside)cam.y=y;}
place();draw();const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);const s=this.project(x,y,z),r=cv.width / VW;Object.assign(cam,keep);place();draw();return{c,x:s.x*r,y:s.y*r};},view(v,now){Object.assign(goal,v);keepIn(goal);if(now){Object.assign(cam,goal);for(const k in camV)camV[k]=0;place();}},free(f){free=f||null;if(!f){Object.assign(goal,cam);keepIn(goal);for(const k in camV)camV[k]=0;}},get freeOn(){return!!free;},auto(f){autoN++;try{return f();}finally{autoN--;}},get isAuto(){return autoN>0;},select(k){leave(()=>select(k,sel<0?'push':'replace'));},back,season:setSeason,pick,night(on,now){setNight(on);if(now){U.uNight.value=nightT;U.uDusk.value=duskT;fogColor();}},get isNight(){return isNightNow;},time(h,day,now){setTime(h,day||todDay);if(now){U.uNight.value=nightT;U.uDusk.value=duskT;fogColor();}},get clock(){return{h:tod,night:nightT,dusk:duskT,sun:{ ...sun},moon:{ ...moon}};},enter,leave,veil,clearView,get inside(){return inside;},tourLift(k){tourK=k;if(k>=0)extras(P[k]);},settle(){Object.assign(cam,goal);for(const k in camV)camV[k]=0;for(const p of P){lift[p.k]=p.k===sel?LIFT:0;grey[p.k]=sel>=0&&p.k!==sel?1:0;liftV[p.k]=greyV[p.k]=0;}
},lift:(k)=>inside?0:lift[k],fit:fitAll,liftY:(k)=>inside?0:liftY(k),get bob(){return{a:Array.from(bobA),y:Array.from(bobY)};},stopTime(on){tStop=typeof on==='number'?on:on?U.uTime.value:null;},buff(k,on){const i={chochin:'x',alpen:'y',gold:'z'}[k];if(i)U.uBuff.value[i]=on?1:0;},get buffs(){return U.uBuff.value.toArray();},nanairo(on,now){nanaOn=on?1:0;if(now)U.uNana.value.x=nanaOn;},sunTimes:(day)=>sunTimes(day||todDay),get clouds(){return{on:cloudMesh.visible,wind:wd.slice(),pos:Array.from(cPos),inf:Array.from(cInf),base:clouds.map((c)=>c.a),cam:camera.position.toArray()};},screenOf(k){const p=P[k];tmp.set(p.ax,p.ay + liftY(k),p.az).project(camera);return[(tmp.x + 1) / 2*VW,(1 - tmp.y) / 2*VH];},screenBox(k){const p=P[k],st=Math.max(1,Math.floor(p.nv / 300));let x0=1e9,y0=1e9,x1= -1e9,y1= -1e9;for(let j=0;j<p.nv;j +=st){const o=(p.v0 + j)*3;if(!p.inFr(POS[o],POS[o + 2]))continue;tmp.set(POS[o],POS[o + 1] + liftY(k),POS[o + 2]).project(camera);const sx=(tmp.x + 1) / 2*VW,sy=(1 - tmp.y) / 2*VH;if(sx<x0)x0=sx;if(sx>x1)x1=sx;if(sy<y0)y0=sy;if(sy>y1)y1=sy;}
return[x0,y0,x1,y1];},normals(){const n=G.top.attributes.normal.array;let zero=0,down=0;for(let i=0;i<n.length;i +=3){const L=Math.hypot(n[i],n[i + 1],n[i + 2]);if(L<0.5)zero++;else if(n[i + 1]<=0)down++;}
return{zero,down,all:n.length / 3};},hover(k){hoverAt=null;setHover(k);},isleBoxes:()=>isleBoxes,isles:()=>ISLES.map((I)=>({name:I.s.name,k:I.k,shown:I.mark.style.display!=='none',open:I.bub.classList.contains('open'),pin:()=>{I.pinned=!I.pinned;}})),coverSel(i){const I=ISLES[i];if(sel<0||!I.bub.classList.contains('open'))return -1;const r=I.bub.getBoundingClientRect(),p=P[sel];let n=0;for(let j=0;j<p.nv;j++){const o=(p.v0 + j)*3;tmp.set(POS[o],POS[o + 1] + liftY(sel),POS[o + 2]).project(camera);const sx=(tmp.x + 1) / 2*VW,sy=(1 - tmp.y) / 2*VH;if(sx>r.left&&sx<r.right&&sy>r.top&&sy<r.bottom)n++;}
return n;},get sel(){return sel;},get hov(){return hov;},normalsUp(){const n=G.top.attributes.normal.array;let up=0;for(let i=1;i<n.length;i +=3)up +=n[i]>0;return up / (n.length / 3);},};})();
