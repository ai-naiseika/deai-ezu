(function(){'use strict';const M=window.MAP3D,C=window.CHOKAN;if(!M||!C)return;M.on('ready',()=>{try{build();}catch(e){console.error(e);}});const S=1.5;const K={broad:0,conifer:1,alpine:2,sub:3,house:4,apple:5,ume:6,building:7,factory:8};const hash=(a,b,c=0)=>{let h=(a*374761393 + b*668265263 + c*2147483647)>>>0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return((h^(h>>>16))>>>0) / 4294967296;};const PAL=[
['#9ccf6a','#3f9a52','#4e8a52','#4f7f56'],['#86c45e','#4ea65a','#5a9458','#5b8a5c'],['#2f7a5a','#226e50','#2c6e52','#3a7062'],['#8fbf86','#6fae6a','#d07a40','#fbfbf8'],'#f6b6c6','#e0472c','#f08a2a','#f0be34','#d23a2a','#ec9a30','#6a4a30',['#4fae62','#3f9e58','#4aa25c','#4f9a60'],['#fbe2ea','#66ae52','#66aa50','#c7ae90'],['#f9c4d4','#7ec064','#a8b65a','#c4ab90'],'#e0302a','#ffffff','#fbfbf8','#fff8ea','#d2482e','#3a5aa0','#c46a2a','#5a6270','#2a3146',['#3d8fd6','#2f86d4','#3d88cc','#78a8cc'],'#cfc6b4',['#8f97a3','#8f97a3','#8f97a3','#f4f6f7'],];function palTex(T){const d=new Uint8Array(32*4*4);PAL.forEach((v,i)=>{for(let s=0;s<4;s++){const c=new T.Color(Array.isArray(v)?v[s]:v),o=(s*32 + i)*4;d[o]=c.r*255;d[o + 1]=c.g*255;d[o + 2]=c.b*255;d[o + 3]=255;}
});const t=new T.DataTexture(d,32,4,T.RGBAFormat,T.UnsignedByteType);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t;}
function blob(cx,cy,rx,ry,n,wob,seed,pointTop=0){const pts=[];for(let i=0;i<n;i++){const a= -Math.PI / 2 + i / n*Math.PI*2;const w=1 + wob*(Math.sin(a*3 + seed*1.7)*0.6 + Math.sin(a*5 + seed*3.1)*0.4);const top=pointTop*Math.max(0, -Math.sin(a))**6;pts.push([cx + Math.cos(a)*rx*w,cy + Math.sin(a)*ry*w - top*ry]);}
return pts;}
const SH={broad(s,seed){const h=9*s,r=4.6*s;return{trunk:[[-0.7*s,0],[-0.5*s, -h*0.55],[0.5*s, -h*0.55],[0.7*s,0]],crown:blob(0, -h*0.62,r,r*0.92,18,0.12,seed,0.35)};},conifer(s,seed){const h=12*s,w=3.8*s,pts=[[0, -h]];for(let k=1;k<=4;k++){const y= -h + h*0.86*k / 4,ww=w*(0.35 + 0.65*k / 4)*(0.9 + 0.2*Math.sin(seed*7 + k));pts.push([ww,y],[ww*0.55,y - h*0.05]);}
const L=pts.slice(1).map(([x,y])=>[-x*(0.92 + 0.1*Math.sin(seed)),y]).reverse();return{trunk:[[-0.6*s,0],[-0.6*s, -h*0.16],[0.6*s, -h*0.16],[0.6*s,0]],crown:[...pts,[0, -h*0.16], ...L].map(([x,y],i)=>i===0?[x,y]:[x,Math.min(y, -h*0.14)])};},alpine(s,seed){return{crown:blob(0, -1.6*s,3.4*s,1.8*s,14,0.18,seed)};},apple(s,seed){const h=7*s;return{trunk:[[-0.7*s,0],[-0.5*s, -h*0.5],[0.5*s, -h*0.5],[0.7*s,0]],crown:blob(0, -h*0.66,3.8*s,3.3*s,16,0.08,seed),dots:Array.from({length:6},(_,i)=>[Math.cos(i*2.3 + seed)*2.3*s, -h*0.66 + Math.sin(i*1.7 + seed)*2*s])};},ume(s,seed){const h=6*s;return{trunk:[[-0.6*s,0],[-0.3*s, -h*0.55],[0.3*s, -h*0.55],[0.6*s,0]],crown:blob(0, -h*0.68,4.2*s,2.6*s,16,0.2,seed),dots:Array.from({length:8},(_,i)=>[Math.cos(i*1.9 + seed)*3.2*s, -h*0.68 + Math.sin(i*2.7 + seed)*1.8*s])};},house(s,seed){const w=(4 + 2*((seed*7)%1))*s,h=2.6*s,rh=2.4*s,d=1.6*s;return{wall:[[-w / 2,0],[-w / 2, -h],[w / 2, -h],[w / 2,0]],roof:[[-w / 2 - 0.5*s, -h],[-w / 2 + d, -h - rh],[w / 2 - d, -h - rh],[w / 2 + 0.5*s, -h]]};},};const CELLS=8,PX=128;function atlas(T){const cv=document.createElement('canvas');cv.width=cv.height=CELLS*PX;const x=cv.getContext('2d');const R='rgb(255,0,0)',G='rgb(0,255,0)',B='rgb(0,0,255)',W='rgb(0,0,0)';const poly=(pts)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();};const fill=(pts,c)=>{poly(pts);x.fillStyle=c;x.fill();};const ink=(pts,w=1.5)=>{poly(pts);x.strokeStyle=B;x.lineWidth=w;x.lineJoin='round';x.stroke();};const line=(pts,c,w)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.stroke();};const cell=(k,f)=>{x.save();x.setTransform(2,0,0,2,(k%CELLS)*PX + PX / 2,Math.floor(k / CELLS)*PX + PX - 4);f();x.restore();};const tree=(sh,dots)=>{if(sh.trunk)fill(sh.trunk,G);fill(sh.crown,R);ink(sh.crown);if(dots)for(const[a,b]of sh.dots){x.beginPath();x.arc(a,b,1.5,0,7);x.fillStyle=W;x.fill();}
};const s=4.9;for(let v=0;v<3;v++)cell(v,()=>tree(SH.broad(s*(0.95 + v*0.04),1.3 + v*2.1)));for(let v=0;v<3;v++)cell(3 + v,()=>{const sh=SH.conifer(s*(0.92 + v*0.05),0.7 + v*1.9);fill(sh.trunk,G);x.save();poly(sh.crown);x.clip();fill(sh.crown,W);x.translate(0,3.2);fill(sh.crown,R);x.restore();ink(sh.crown);});cell(6,()=>tree(SH.alpine(s*1.1,2.2)));cell(7,()=>tree(SH.apple(s*1.05,1.1),true));cell(8,()=>tree(SH.ume(s*1.05,0.4),true));for(let v=0;v<2;v++)cell(9 + v,()=>{const h=9*s*(0.95 + v*0.08);line([[0,0],[0, -h*0.62]],G,2.6);for(let k=0;k<5;k++){const a= -Math.PI / 2 + (k - 2)*0.38 + (hash(v,k) - 0.5)*0.3,y0= -h*(0.3 + 0.1*k),L=h*(0.3 + 0.14*hash(v,k + 9));const tip=[Math.cos(a)*L,y0 + Math.sin(a)*L];line([[0,y0],tip],G,1.6);x.beginPath();x.arc(tip[0],tip[1] - 0.4,1.4,0,7);x.fillStyle=W;x.fill();}
});for(let v=0;v<4;v++)cell(11 + v,()=>{const sh=SH.house(s*1.75,0.13 + v*0.31);fill(sh.wall,W);ink(sh.wall,1.3);fill(sh.roof,R);ink(sh.roof,1.3);});cell(15,()=>tree(SH.broad(s*1.0,4.4)));for(const[v,w,h]of[[0,16,28],[1,13,46],[2,30,20]])cell(16 + v,()=>{const d=7,rise=4,x0= -(w + d) / 2;const front=[[x0,0],[x0, -h],[x0 + w, -h],[x0 + w,0]];const side=[[x0 + w,0],[x0 + w, -h],[x0 + w + d, -h - rise],[x0 + w + d, -rise]];const roof=[[x0, -h],[x0 + d, -h - rise],[x0 + w + d, -h - rise],[x0 + w, -h]];fill(front,W);ink(front,1.3);fill(side,G);ink(side,1.3);fill(roof,R);ink(roof,1.3);x.fillStyle=B;for(let yy= -h + 4;yy< -3;yy +=5.5)for(let xx=x0 + 2.5;xx<x0 + w - 2;xx +=4.2)x.fillRect(xx,yy,2.2,2.6);});cell(19,()=>{const w=30,h=12,d=7,rise=4,x0= -(w + d) / 2;const chim=[[x0 + w - 6, -h - rise],[x0 + w - 6, -h - 26],[x0 + w - 3, -h - 26],[x0 + w - 3, -h - rise]];fill(chim,G);ink(chim,1.2);const front=[[x0,0],[x0, -h],[x0 + w, -h],[x0 + w,0]];const side=[[x0 + w,0],[x0 + w, -h],[x0 + w + d, -h - rise],[x0 + w + d, -rise]];fill(front,W);ink(front,1.3);fill(side,G);ink(side,1.3);for(let k=0;k<5;k++){const t0=[[x0 + k*6, -h],[x0 + k*6 + d*0.6, -h - rise - 3],[x0 + k*6 + d*0.6, -h - rise + 1],[x0 + k*6 + 6, -h]];fill(t0,R);ink(t0,1.1);}
});cell(20,()=>{const w=32,h=10,d=8,rise=4,x0= -(w + d) / 2;const front=[[x0,0],[x0, -h],[x0 + w, -h],[x0 + w,0]];const side=[[x0 + w,0],[x0 + w, -h],[x0 + w + d, -h - rise],[x0 + w + d, -rise]];const roof=[[x0, -h],[x0 + d, -h - rise],[x0 + w + d, -h - rise],[x0 + w, -h]];fill(front,W);ink(front,1.3);fill(side,G);ink(side,1.3);fill(roof,R);ink(roof,1.3);for(let k=0;k<3;k++){const dr=[[x0 + 3 + k*10,0],[x0 + 3 + k*10, -6.5],[x0 + 9 + k*10, -6.5],[x0 + 9 + k*10,0]];fill(dr,G);ink(dr,1);}
});cell(21,()=>{for(const[cx,r,hg]of[[-10,9,13],[9,7,10]]){const body=[[cx - r,0],[cx - r, -hg],[cx + r, -hg],[cx + r,0]];fill(body,W);ink(body,1.2);x.beginPath();x.ellipse(cx,0,r,r*0.35,0,0,Math.PI);x.fillStyle=W;x.fill();x.strokeStyle=B;x.lineWidth=1.2;x.stroke();x.beginPath();x.ellipse(cx, -hg,r,r*0.35,0,0,Math.PI*2);x.fillStyle=R;x.fill();x.stroke();}
});const t=new T.CanvasTexture(cv);t.premultiplyAlpha=true;t.anisotropy=4;return t;}
const VS_PT=(X,o)=>`${X.STATE}
uniform sampler2D uPal; uniform float uSeason, uPpk, uDpr, uHideId, uSnowLine, uSnowN, uPop, uInY, uPtK, uPxMax, uNear3D, uNearR; uniform vec2 uRes;
attribute float aId; attribute vec4 aD;
varying vec3 vS, vA, vB, vC; varying float vDist, vCell;
${o.fade ? 'attribute float aF; varying float vF;' : ''}
vec3 pal(float i) { return texture2D(uPal, vec2((i + 0.5) / 32.0, (uSeason + 0.5) / 4.0)).rgb; }
void main() {
vec4 s = stateOf(aId);
float kind = aD.x, lv = aD.y, r = aD.z, h = aD.w;
vec3 p = position; p.y = p.y * uInY + s.r;
vec4 mv = modelViewMatrix * vec4(p, 1.0);
float dist = max(-mv.z, 0.05), ppk = uPpk / dist;
float vis = lv < 0.5 ? 1.0 : smoothstep(5.5, 9.0, ${o.S.toFixed(3)} * exp2(3.0 - lv) * ppk);
float snowy = step(uSnowLine + position.z * uSnowN, h + 120.0);
float v3 = floor(fract(r * 13.0) * 3.0), size = 1.0;
vec3 A, B = pal(10.0), C;
if (kind < 0.5) {
bool dec = r < 0.7;
if (uSeason > 2.5 && dec) { vCell = 9.0 + step(0.35, r); A = B; C = snowy > 0.5 ? pal(16.0) : B; }
else {
vCell = v3;
A = (uSeason > 1.5 && uSeason < 2.5 && dec) ? pal(5.0 + floor(fract(r * 7.0) * 5.0))
: (uSeason < 0.5 && r < 0.08 && h < 900.0) ? pal(4.0) : (fract(r * 5.0) < 0.5 ? pal(0.0) : pal(1.0));
C = A;
}
size = 0.95;
} else if (kind < 1.5) { vCell = 3.0 + v3; A = pal(2.0); C = (uSeason > 2.5 && snowy > 0.5) ? pal(16.0) : A; }
else if (kind < 2.5) { vCell = 6.0; A = pal(3.0); C = A; size = 0.6; }
else if (kind < 3.5) { vCell = 15.0; A = pal(11.0); C = A; }
else if (kind < 4.5) { vCell = 11.0 + v3 + step(0.85, r); A = pal(18.0 + floor(fract(r * 3.0) * 4.0)); B = A; C = pal(17.0); size = 0.9; }
else if (kind < 5.5) { vCell = 7.0; A = pal(12.0); C = uSeason > 1.5 && uSeason < 2.5 ? pal(14.0) : A; size = 0.85; }
else if (kind < 6.5) { vCell = 8.0; A = pal(13.0); C = uSeason < 0.5 ? pal(15.0) : A; size = 0.85; }
else if (kind < 7.5) { vCell = 16.0 + v3; A = pal(25.0); B = pal(24.0); C = pal(17.0); size = 1.25; }
else { vCell = 19.0 + v3; A = pal(25.0); B = pal(24.0); C = pal(17.0); size = 1.2; }
if (lv > 4.5) size *= exp2((4.0 - lv) * 0.5);
vA = A; vB = B; vC = C; vS = s.gba; vDist = dist;
${o.fade ? 'vF = aF;' : ''}
float px = clamp(ppk * ${o.km.toFixed(3)} * uPtK, ${o.px[0].toFixed(1)}, max(${o.px[1].toFixed(1)}, uPxMax)) * size * (0.86 + 0.28 * fract(r * 31.0)) * mix(0.35, 1.0, vis) * uDpr;
vec4 c = projectionMatrix * vec4(mv.xyz * (1.0 - clamp(1.5 * px / (uDpr * uPpk), 0.0005, 0.3)), 1.0);
c.y += px * 0.47 / uRes.y * 2.0 * c.w;
gl_PointSize = px;
bool popHide = uPop > 0.5 && ((!(kind > 3.5 && kind < 4.5) && (kind < 6.5 || kind > 7.5)) || lv > 4.5);
popHide = popHide || (uNear3D > 0.5 && ((kind > 3.5 && kind < 4.5) || (kind > 6.5 && kind < 7.5)) && distance(vec3(position.x, p.y, position.z), cameraPosition) < 2.25);
popHide = popHide || (uNearR > 0.0 && kind < 1.5 && distance(vec3(position.x, p.y, position.z), cameraPosition) < uNearR * 0.55 - 0.1);
gl_Position = (vis < 0.02 || popHide || abs(aId - uHideId) < 0.5${o.fade ? ' || aF < 0.02' : ''}) ? vec4(2.0, 2.0, 2.0, 1.0) : c;
}`;const FS_PT=(X,o)=>`
uniform sampler2D uAtlas; uniform vec3 uInk;
${X.FINISH}
varying vec3 vS, vA, vB, vC; varying float vDist, vCell;
${o.fade ? 'varying float vF;' : ''}
void main() {
vec2 q = gl_PointCoord;
vec2 mg = min(fwidth(q) * 1.5, vec2(0.25));
q = clamp(q, mg, 1.0 - mg);
float cell = floor(vCell + 0.5);
float col = mod(cell, ${CELLS}.0), row = floor(cell / ${CELLS}.0);
vec4 t = texture2D(uAtlas, vec2((col + q.x) / ${CELLS}.0, 1.0 - (row + q.y) / ${CELLS}.0));
float k = clamp((t.a - 0.42) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0);
if (k <= 0.0) discard;
float w = max(t.a - t.r - t.g - t.b, 0.0);
vec3 c = finish((t.r * vA + t.g * vB + t.b * uInk + w * vC) / t.a, vS, vDist);
if (uNight > 0.01) {
float house = step(10.5, cell) * step(cell, 14.5), bldg = step(15.5, cell) * step(cell, 21.5);
vec2 g = q * 9.0, gf = fract(g);
float win = step(0.5, hash2(floor(g) + cell * 3.1)) * step(0.3, gf.x) * step(gf.x, 0.7) * step(0.3, gf.y) * step(gf.y, 0.72);
float near = smoothstep(0.03, 0.015, fwidth(q).x);
float lit = house * w * mix(0.22, win * 0.95, near) + bldg * (t.b * 0.9 + w * 0.08), fog = 1.0 - smoothstep(uFogNear, uFogFar, vDist);
c += vec3(1.0, 0.78, 0.42) * lit / t.a * uNight * fog;
float small = smoothstep(0.055, 0.085, fwidth(q).x);
c = mix(c, vec3(1.0, 0.80, 0.48), (house + bldg) * mix(0.18, 0.6, small) * (1.0 - near) * uNight * fog);
k *= 1.0 - (1.0 - house - bldg) * (1.0 - near) * 0.85 * uNight;
}
${o.fade ? 'gl_FragColor = vec4(c * vF * k, vF * k);' : 'gl_FragColor = vec4(c * k, k);'}
}`;const PT_MAT=(X)=>({blending:X.T.CustomBlending,blendSrc:X.T.OneFactor,blendDst:X.T.OneMinusSrcAlphaFactor});const VS_RV=(X,o)=>`${X.STATE}
uniform sampler2D uPal; uniform float uSeason, uPpk, uDpr, uHideId, uOut, uMaxW, uFly, uInY, uNear3D, uThin; uniform vec2 uRes; uniform vec3 uCol;
attribute vec3 aB; attribute vec2 aSE; attribute float aId, aIdB, aW;
varying vec3 vS, vC; varying float vDist;
${o.fade ? 'attribute float aF; varying float vF;' : ''}
${o.dash ? 'attribute vec2 aL; varying float vL;' : ''}
${o.thin ? 'varying float vT;' : ''}
void main() {
vec4 sa = stateOf(aId), sb = stateOf(aIdB);
vec3 A = position, B = aB; A.y = A.y * uInY + sa.r; B.y = B.y * uInY + sb.r;
vec4 ma = modelViewMatrix * vec4(A, 1.0), mb = modelViewMatrix * vec4(B, 1.0);
ma.xyz *= 0.999; mb.xyz *= 0.999;
vec4 ca = projectionMatrix * ma, cb = projectionMatrix * mb;
vec2 d = cb.xy / cb.w * uRes - ca.xy / ca.w * uRes;
float L = length(d); d = L > 1e-5 ? d / L : vec2(1.0, 0.0);
float ppk = uPpk / max(-(aSE.y < 0.5 ? ma.z : mb.z), 0.05), aw = abs(aW);
${o.km ? 'float w = (clamp(aw * ppk, 1.1, uMaxW) + uOut) * uDpr;' : 'float w = (aw * clamp(pow(ppk / 0.6, 0.55), 1.0, 2.8) + uOut) * uDpr;'}
${o.thin ? 'vT = aW < 0.0 || uNear3D > 0.5 || uThin < 0.5 ? 1.0 : clamp(aw * ppk / 1.1, 0.0, 1.0);' : ''}
vec4 c = aSE.y < 0.5 ? ca : cb;
c.xy += (vec2(-d.y, d.x) * aSE.x + d * (aSE.y < 0.5 ? -1.0 : 1.0)) * w / uRes * c.w;
${o.km ? `
if (uNear3D > 0.5) {
vec2 g = B.xz - A.xz; float gl = length(g); g = gl > 1e-6 ? g / gl : vec2(1.0, 0.0);
float hw = 0.5 * (${o.dash ? '0.02' : 'clamp(aw * uFly, 0.006, 0.4)'} + uOut / ppk);
vec3 P = (aSE.y < 0.5 ? A : B) + vec3(-g.y, 0.0, g.x) * aSE.x * hw + vec3(g.x, 0.0, g.y) * (aSE.y < 0.5 ? -1.0 : 1.0) * hw;
vec4 mw = modelViewMatrix * vec4(P, 1.0); mw.xyz *= 0.999;
c = projectionMatrix * mw;
}` : ''}
vS = aSE.y < 0.5 ? sa.gba : sb.gba; vDist = c.w;
vC = uOut > 0.0 ? vec3(0.165, 0.192, 0.275) : uCol.r >= 0.0 ? uCol : texture2D(uPal, vec2(23.5 / 32.0, (uSeason + 0.5) / 4.0)).rgb;
${o.fade ? 'vF = aF;' : ''}
${o.dash ? 'vL = aSE.y < 0.5 ? aL.x : aL.y;' : ''}
bool hide = abs(sa.r - sb.r) > 0.5 || abs(aId - uHideId) < 0.5 || abs(aIdB - uHideId) < 0.5${o.fade ? ' || aF < 0.02' : ''};
gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : c;
}`;const FS_RV=(X,o)=>`
${X.FINISH}
uniform float uOut;
varying vec3 vS, vC; varying float vDist;
${o.fade ? 'varying float vF;' : ''}
${o.dash ? 'varying float vL;' : ''}
${o.thin ? 'varying float vT;' : ''}
void main() {
${o.dash ? 'if (uOut <= 0.0 && fract(vL / 0.9) < 0.5) discard;' : ''}
vec3 c = finish(vC, vS, vDist);
${o.ghost ? `float a = ${o.ghost.toFixed(3)}${o.fade ? ' * vF' : ''}; gl_FragColor = vec4(c * a, a);`
: o.thin ? `float a = vT${o.fade ? ' * vF' : ''}; if (a < 0.3) discard; gl_FragColor = vec4(c * a, a);` : o.fade ? 'gl_FragColor = vec4(c * vF, vF);' : 'gl_FragColor = vec4(c, 1.0);'}
}`;function locator(X){const idx=X.G.top.index.array,pos=X.POS,aH=X.G.top.attributes.aH.array,aId=X.G.top.attributes.aId.array;const B=8,x0= -1700,z0= -1500,NW=400,NH=420;const head=new Int32Array(NW*NH).fill(-1),next=new Int32Array(idx.length / 3);for(let t=0;t<idx.length / 3;t++){const a=idx[t*3]*3;const c=Math.floor((pos[a] - x0) / B),r=Math.floor((pos[a + 2] - z0) / B);if(c<0||r<0||c>=NW||r>=NH)continue;next[t]=head[r*NW + c];head[r*NW + c]=t;}
return(x,z)=>{const c0=Math.floor((x - x0) / B),r0=Math.floor((z - z0) / B);for(const dr of[0, -1,1])for(const dc of[0, -1,1]){const r=r0 + dr,c=c0 + dc;if(c<0||r<0||c>=NW||r>=NH)continue;for(let t=head[r*NW + c];t>=0;t=next[t]){const a=idx[t*3],b=idx[t*3 + 1],d=idx[t*3 + 2];const ax=pos[a*3],az=pos[a*3 + 2],bx=pos[b*3],bz=pos[b*3 + 2],cx=pos[d*3],cz=pos[d*3 + 2];const det=(bz - cz)*(ax - cx) + (cx - bx)*(az - cz);if(!det)continue;const w0=((bz - cz)*(x - cx) + (cx - bx)*(z - cz)) / det,w1=((cz - az)*(x - cx) + (ax - cx)*(z - cz)) / det,w2=1 - w0 - w1;if(w0< -1e-6||w1< -1e-6||w2< -1e-6)continue;return{y:w0*pos[a*3 + 1] + w1*pos[b*3 + 1] + w2*pos[d*3 + 1],h:w0*aH[a] + w1*aH[b] + w2*aH[d],k:aId[a]};}
}
return null;};}
const LK=window.MIZUUMI,LC=LK?LK.cell:1;const LAKES=(LK?LK.lakes:[]).map(([x,z,w,h,runs])=>{const g=new Float32Array(w*h);let i=0;for(const[,c,n]of runs.matchAll(/([A-P])([0-9]*)/g)){const j=i + (+n||1);g.fill((c.charCodeAt(0) - 65) / 15,i,j);i=j;}
return{x,z,w,h,g};});const LB=new Map(),lb=(c,r)=>c*1000 + r;for(const L of LAKES)for(let c=Math.floor(L.x / 16);c*16<=L.x + L.w*LC;c++)for(let r=Math.floor(L.z / 16);r*16<=L.z + L.h*LC;r++)LB.set(lb(c,r),[...(LB.get(lb(c,r))||[]),L]);function lakeAt(x,z){const near=LB.get(lb(Math.floor(x / 16),Math.floor(z / 16)));if(!near)return 0;for(const L of near){const u=(x - L.x) / LC,v=(z - L.z) / LC;if(u<0||v<0||u>=L.w - 1||v>=L.h - 1)continue;const c=Math.floor(u),r=Math.floor(v),a=u - c,b=v - r,o=r*L.w + c;const q=(L.g[o]*(1 - a) + L.g[o + 1]*a)*(1 - b) + (L.g[o + L.w]*(1 - a) + L.g[o + L.w + 1]*a)*b;if(q>0)return q;}
return 0;}
const SEA={y:0.2,k:63};function lakes(X,at){const P=[],I=[],IX=[],A=[],B=[],SE=[],LI=[],W=[],LX=[];for(const L of LAKES){const gs=new Array(L.w*L.h),vi=new Int32Array(L.w*L.h).fill(-1);const g=(c,r)=>gs[r*L.w + c]||(gs[r*L.w + c]=at(L.x + c*LC,L.z + r*LC)||SEA);for(let r=0;r<L.h - 1;r++)for(let c=0;c<L.w - 1;c++){const o=r*L.w + c,v0=L.g[o] - 0.5,v1=L.g[o + 1] - 0.5,v2=L.g[o + L.w + 1] - 0.5,v3=L.g[o + L.w] - 0.5;if(v0<=0&&v1<=0&&v2<=0&&v3<=0)continue;const x0=L.x + c*LC,z0=L.z + r*LC,G=[g(c,r),g(c + 1,r),g(c + 1,r + 1),g(c,r + 1)];if(v0>0&&v1>0&&v2>0&&v3>0&&G[0].k===G[1].k&&G[1].k===G[2].k&&G[2].k===G[3].k){const id=(j,x,z,q)=>{if(vi[j]<0){vi[j]=P.length / 3;P.push(x,q.y,z);I.push(q.k);}return vi[j];};const a=id(o,x0,z0,G[0]),b=id(o + 1,x0 + LC,z0,G[1]),e=id(o + L.w + 1,x0 + LC,z0 + LC,G[2]),f=id(o + L.w,x0,z0 + LC,G[3]);IX.push(a,e,b,a,f,e);continue;}
const v=[v0,v1,v2,v3],k=G[v.findIndex((q)=>q>0)].k;const K4=[[x0,G[0].y,z0],[x0 + LC,G[1].y,z0],[x0 + LC,G[2].y,z0 + LC],[x0,G[3].y,z0 + LC]],ring=[];for(let e=0;e<4;e++){const f=(e + 1)%4,a=K4[e],b=K4[f],t=v[e] / (v[e] - v[f]);if(v[e]>0)ring.push([a,0]);if((v[e]>0)!==(v[f]>0))ring.push([a.map((q,i)=>q + (b[i] - q)*t),v[e]>0?1:2]);}
const n0=P.length / 3;ring.forEach(([p,side],i)=>{P.push(...p);I.push(k);if(i>1)IX.push(n0,n0 + i,n0 + i - 1);if(side!==1)return;const q=ring[(i + 1)%ring.length][0],n=W.length;for(let e=0;e<4;e++){A.push(...p);B.push(...q);SE.push(e%2?1: -1,e<2?0:1);LI.push(k);W.push(0);}
LX.push(n,n + 2,n + 1,n + 1,n + 2,n + 3);});}
}
const id=new Float32Array(LI);return{water:X.geo([['position',new Float32Array(P),3],['aId',new Float32Array(I),1]],new Uint32Array(IX)),shore:X.geo([['position',new Float32Array(A),3],['aB',new Float32Array(B),3],['aSE',new Float32Array(SE),2],['aId',id,1],['aIdB',id,1],['aW',new Float32Array(W),1]],new Uint32Array(LX)),};}
function hushCoast(X,at){const a=X.G.line.attributes,A=a.position.array,B=a.aB.array,SE=a.aSE;for(let v=0;v<SE.count;v +=4){const i=v*3,dx=B[i] - A[i],dz=B[i + 2] - A[i + 2],l=Math.hypot(dx,dz)||1,x=A[i] + dx / 2,z=A[i + 2] + dz / 2;if(lakeAt(x,z)<0.5||(at(x - dz / l,z + dx / l)&&at(x + dz / l,z - dx / l)))continue;for(let e=0;e<4;e++)SE.setX(v + e,0);}
SE.needsUpdate=true;}
const VS_LK=(X)=>`${X.STATE}
uniform float uHideId, uInY; attribute float aId;
varying vec3 vS; varying float vDist; varying vec2 vW;
void main() {
vec4 s = stateOf(aId);
vec3 p = position; p.y = p.y * uInY + s.r;
vec4 mv = modelViewMatrix * vec4(p, 1.0); mv.xyz *= 0.999;
vS = s.gba; vDist = -mv.z; vW = p.xz;
gl_Position = abs(aId - uHideId) < 0.5 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;const FS_LK=(X)=>`
uniform sampler2D uPal; uniform float uSeason;
${X.FINISH}
varying vec3 vS; varying float vDist; varying vec2 vW;
void main() {
vec3 c = mix(texture2D(uPal, vec2(23.5 / 32.0, (uSeason + 0.5) / 4.0)).rgb, vec3(1.0), 0.18);
gl_FragColor = vec4(finish(wash(c, vW, length(fwidth(vW))), vS, vDist), 1.0);
}`;function points(X){const T=X.T,idx=X.G.top.index.array,pos=X.POS,aH=X.G.top.attributes.aH.array,aId=X.G.top.attributes.aId.array;const tw=X.U.uTown.value.image,tb=X.U.uTownBox.value;const townAt=(x,z)=>{const c=Math.floor((x - tb.x) / tb.z*tw.width),r=Math.floor((z - tb.y) / tb.w*tw.height);return c<0||r<0||c>=tw.width||r>=tw.height?0:tw.data[r*tw.width + c];};const GX= -1700,GZ= -1500,NI=Math.ceil(2800 / S),NJ=Math.ceil(3100 / S);const seen=new Uint8Array(NI*NJ);const P=[],I=[],D=[];const FO=[];for(let t=0;t<idx.length;t +=3){const a=idx[t],b=idx[t + 1],d=idx[t + 2];const ax=pos[a*3],ay=pos[a*3 + 1],az=pos[a*3 + 2],bx=pos[b*3],by=pos[b*3 + 1],bz=pos[b*3 + 2];const cx=pos[d*3],cy=pos[d*3 + 1],cz=pos[d*3 + 2];const det=(bz - cz)*(ax - cx) + (cx - bx)*(az - cz);if(Math.abs(det)<1e-9)continue;const ux=bx - ax,uy=by - ay,uz=bz - az,vx=cx - ax,vy=cy - ay,vz=cz - az;const nx=uy*vz - uz*vy,ny=uz*vx - ux*vz,nz=ux*vy - uy*vx;const up=Math.abs(ny) / Math.hypot(nx,ny,nz);const i0=Math.ceil((Math.min(ax,bx,cx) - GX) / S),i1=Math.floor((Math.max(ax,bx,cx) - GX) / S);const j0=Math.ceil((Math.min(az,bz,cz) - GZ) / S),j1=Math.floor((Math.max(az,bz,cz) - GZ) / S);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const px=GX + i*S,pz=GZ + j*S;const w0=((bz - cz)*(px - cx) + (cx - bx)*(pz - cz)) / det,w1=((cz - az)*(px - cx) + (ax - cx)*(pz - cz)) / det;if(w0< -1e-7||w1< -1e-7||1 - w0 - w1< -1e-7)continue;const key=j*NI + i;if(seen[key])continue;seen[key]=1;const r=hash(i,j),qx=px + (hash(i,j,1) - 0.5)*S*0.7,qz=pz + (hash(i,j,2) - 0.5)*S*0.7;const v0=((bz - cz)*(qx - cx) + (cx - bx)*(qz - cz)) / det,v1=((cz - az)*(qx - cx) + (ax - cx)*(qz - cz)) / det,v2=1 - v0 - v1;const h=v0*aH[a] + v1*aH[b] + v2*aH[d];if(lakeAt(qx,qz)>0.3)continue;const town=townAt(qx,qz);let kind= -1;if(town>=26||(town>=8&&r<(town - 8) / 18))kind=K.house;else if(up>0.985&&h<200){if(r<0.04)kind=K.broad;}
else if(h>2600)kind= -1;else if(h>1900){if(r<0.5)kind=K.alpine;}
else{kind=K.broad;FO.push(D.length,aId[a],h>1300?1:0,r,qz);}
if(kind===K.broad&&qz>700)kind=K.sub;if(kind<0)continue;const lv=i%8===0&&j%8===0?0:i%4===0&&j%4===0?1:i%2===0&&j%2===0?2:3;P.push(qx,v0*ay + v1*by + v2*cy,qz);I.push(aId[a]);D.push(kind,lv,hash(i,j,3),h);}
}
const byOdds=(q,m)=>m*q / (1 - q + m*q),BASE=[0.28,0.65],cnt=new Map(),mk=new Map();for(let f=0;f<FO.length;f +=5){const k=FO[f + 1],c=cnt.get(k)||[0,0];c[FO[f + 2]]++;cnt.set(k,c);}
for(const[k,c]of cnt){const pr=M.P.find((q)=>q.k===k),sh=window.SHINRIN&&pr&&SHINRIN.prefs[pr.n];if(!sh){mk.set(k,1);continue;}
let lo= -6,hi=6;for(let it=0;it<50;it++){const mid=(lo + hi) / 2,m=Math.exp(mid);if((c[0]*byOdds(BASE[0],m) + c[1]*byOdds(BASE[1],m)) / (c[0] + c[1])<sh.conifer)lo=mid;else hi=mid;}
mk.set(k,Math.exp((lo + hi) / 2));}
const real=new Map();for(let f=0;f<FO.length;f +=5){const conifer=FO[f + 3]<byOdds(BASE[FO[f + 2]],mk.get(FO[f + 1]));D[FO[f]]=conifer?K.conifer:FO[f + 4]>700?K.sub:K.broad;const c=real.get(FO[f + 1])||[0,0];c[0] +=conifer?1:0;c[1]++;real.set(FO[f + 1],c);}
M.forestNat=[...real].map(([k,c])=>{const pr=M.P.find((q)=>q.k===k),n0=cnt.get(k);return{name:pr&&pr.name,conifer:c[0],n:c[1],target:pr&&window.SHINRIN&&SHINRIN.prefs[pr.n]?SHINRIN.prefs[pr.n].conifer:null,base:(n0[0]*BASE[0] + n0[1]*BASE[1]) / (n0[0] + n0[1])};});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('aId',new T.BufferAttribute(new Float32Array(I),1));g.setAttribute('aD',new T.BufferAttribute(new Float32Array(D),4));return g;}
function rivers(X,at){const T=X.T,A=[],B=[],SE=[],IA=[],IB=[],W=[],IX=[];let n=0;for(const L of C.rivers){let prev=null;for(let q=0;q<L.length;q +=3){const x=L[q] / 10,z=L[q + 1] / 10,acc=L[q + 2];const g=at(x,z);const cur={x,z,acc,y:g?g.y:0,k:g?g.k:prev?prev.k:0};if(prev){const w=0.45 + 0.4*Math.log2(Math.max(prev.acc,250) / 250);for(let e=0;e<4;e++){A.push(prev.x,prev.y,prev.z);B.push(cur.x,cur.y,cur.z);SE.push(e%2?1: -1,e<2?0:1);IA.push(prev.k);IB.push(cur.k);W.push(w);}
IX.push(n,n + 2,n + 1,n + 1,n + 2,n + 3);n +=4;}
prev=cur;}
}
return X.geo([['position',new Float32Array(A),3],['aB',new Float32Array(B),3],['aSE',new Float32Array(SE),2],['aId',new Float32Array(IA),1],['aIdB',new Float32Array(IB),1],['aW',new Float32Array(W),1]],new Uint32Array(IX));}
function line(X,o,out,col,maxW=34,fly=0.35){const U=Object.assign({},X.U,{uOut:{value:out},uCol:{value:new X.T.Color()},uMaxW:{value:maxW},uFly:{value:fly},uThin:{value:1}});if(col==null)U.uCol.value.setRGB(-1, -1, -1);else U.uCol.value.set(col);return X.mat(VS_RV(X,o),FS_RV(X,o),Object.assign({depthWrite:false,side:X.T.DoubleSide,uniforms:U},o.thin||o.ghost?PT_MAT(X):{},o.ghost?{depthTest:false}:{}));}
function build(){const X=M.inner,T=X.T,U=X.U,t0=performance.now();U.uPal={value:palTex(T)};U.uAtlas={value:atlas(T)};const at=locator(X);const pg=points(X);const add=(o,ro)=>{o.frustumCulled=false;o.renderOrder=ro;X.nat.add(o);return o;};const NAT={S:S,px:[8,46],km:2.0};add(new T.Points(pg,X.mat(VS_PT(X,NAT),FS_PT(X,NAT),PT_MAT(X))),2);const lg=lakes(X,at);hushCoast(X,at);add(new T.Mesh(lg.shore,line(X,{},2.6)),1.4);add(new T.Mesh(lg.water,X.mat(VS_LK(X),FS_LK(X),{depthWrite:false,side:T.DoubleSide})),1.65);const rg=rivers(X,at);add(new T.Mesh(rg,line(X,{},1.6)),1.5);add(new T.Mesh(rg,line(X,{},0)),1.6);M.chokan={points:pg.attributes.position.count,rivers:C.rivers.length,ms:Math.round(performance.now() - t0),at,lakeAt};M.draw={VS_PT,FS_PT,PT_MAT,line,K,hash};}
})();
