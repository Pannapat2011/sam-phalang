// Khacha: a Muay Thai fighter with rope-bound fists, light iron guards and ivory tusks.
import {T,D,lerp,clamp,v3,calm,rng,toCreasedNormals,crystalGeo,tuv,add,grp,surf,grid,plate,off,quill,spike,cyl,ridge,body as coreBody,skin,reach,key,player,Trail} from './core.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export function makeKhacha(scene,fx){
const {rnd,rr}=rng(57),root=new T.Group();scene.add(root);
const TS=512,cv=(w=4,h=2)=>{const c=document.createElement('canvas');c.width=TS*w;c.height=TS*h;return c.getContext('2d')};

/* ---------- engraved iron: copper inlay on black, 4 x 2 tiles ---------- */
const cC=cv(),cH=cv(),cR=cv();cC.fillStyle='#22262b';cH.fillStyle='#999';cR.fillStyle='#999';for(const c of[cC,cH,cR])c.fillRect(0,0,TS*4,TS*2);
function tile(n,fn){
  const all=[cC,cH,cR];for(const c of all){c.save();c.beginPath();c.rect(n%4*TS,(n>>2)*TS,TS,TS);c.clip();c.translate(n%4*TS,(n>>2)*TS);c.scale(TS/100,TS/100);c.lineCap=c.lineJoin='round'}
  for(let i=0;i<70;i++){const x=rnd()*100,y=rnd()*100,r=4+rnd()*20;for(const[c,v]of[[cR,rnd()>.5?'255,255,255':'40,40,40'],[cC,rnd()>.5?'86,84,80':'6,7,9']]){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${v},.22)`);g.addColorStop(1,`rgba(${v},0)`);c.fillStyle=g;c.fillRect(0,0,100,100)}}
  const path=(c,p,close)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath()};
  const line=(p,w=1,close)=>{for(const[c,s,k]of[[cC,'#050505',2.1],[cC,'#e2a25c',1],[cH,'#111',2.2],[cH,'#ddd',.9],[cR,'#555',1.2]]){c.strokeStyle=s;c.lineWidth=w*k;path(c,p,close);c.stroke()}};
  const curl=(x,y,s,rot,f=1,w=.9)=>{const p=[];for(let i=0;i<=34;i++){const t=i/34,a=rot+f*t*5.2,r=s*(1-t)**.8;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}line(p,w);const q=[];for(let i=0;i<=12;i++){const t=i/12,a=rot-f*t*.9;q.push([x+Math.cos(a)*s*(1+t*.75),y+Math.sin(a)*s*(1+t*.75)])}line(q,w)};
  const riv=(x,y,r=2)=>{for(const[c,s,k]of[[cC,'#050505',1.5],[cC,'#c9b79c',1],[cH,'#111',1.5],[cH,'#fff',1]]){c.fillStyle=s;c.beginPath();c.arc(x,y,r*k,0,7);c.fill()}};
  const slot=(x,y,w,h)=>{for(const[c,s]of[[cC,'#030303'],[cH,'#000'],[cR,'#fff']]){c.fillStyle=s;c.fillRect(x,y,w,h)}};
  fn({line,curl,riv,slot});
  for(let i=0;i<34;i++){const e=i%4,q=rnd()*100,o=rnd()*5,l=1+rnd()*8;cC.strokeStyle=`rgba(210,200,185,${.12+rnd()*.38})`;cC.lineWidth=.2+rnd()*.5;const a=e<2?[q,e?100-o:o]:[e==2?o:100-o,q];cC.beginPath();cC.moveTo(...a);cC.lineTo(a[0]+(rnd()-.5)*l,a[1]+(rnd()-.5)*l);cC.stroke()}
  for(const c of all)c.restore();
}
tile(0,o=>{o.line([[10,10],[90,10],[90,90],[10,90]],.9,1);o.curl(30,62,15,2.2);o.curl(70,62,15,.95,-1);o.curl(50,30,12,1.6);for(const x of[16,84])for(const y of[16,84])o.riv(x,y,1.6)});
tile(1,o=>{o.line([[50,8],[50,92]],.7);o.curl(28,36,13,2.5);o.curl(72,36,13,.6,-1);o.curl(28,74,9,2.5);o.curl(72,74,9,.6,-1);o.riv(50,12);o.riv(50,88)});
tile(2,o=>{for(const y of[18,30,42])o.line([[8,y],[50,y+30],[92,y]],.9);o.curl(50,22,10,1.57);o.riv(50,86,2.4)});
tile(3,o=>{o.line([[9,9],[91,9],[91,91],[9,91]],.9,1);o.curl(42,44,22,2.6);o.curl(70,72,12,.4,-1);o.riv(82,18);o.riv(18,82)});
tile(4,o=>{o.line([[26,5],[46,88],[50,96],[54,88],[74,5]],.9);o.curl(17,34,9,2.4);o.curl(83,34,9,.7,-1);o.riv(50,20,2.6);o.riv(50,40,2)});
tile(5,o=>{for(let i=0;i<8;i++)o.slot(14,8+i*11.4,72,4.6)});tile(6,()=>{});tile(7,()=>{});
const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},mapC=tex(cC,1),mapH=tex(cH),mapR=tex(cR);

/* ---------- body: muscles are bumps [angle, height, spread in degrees, spread in units, size, hardness] on a surf ---------- */
const mirror=l=>l.flatMap(m=>m[0]===0||m[0]===180?[m]:[m,[-m[0],...m.slice(1)]]);
const relief=(S,L)=>{const h=(a,y)=>{let s=0;a=a/D;for(const m of L){let d=((a-m[0])%360+540)%360-180;const u=d/m[2],v=(y-m[1])/m[3],q=u*u+v*v;if(q<6)s+=m[4]*Math.exp(-(q**(m[5]??1.4)))}return s};h.S=S;return h};
const SK=cv(),SE=cv();SK.fillStyle='#a3683f';SK.fillRect(0,0,TS*4,TS*2);SE.fillStyle='#000';SE.fillRect(0,0,TS*4,TS*2);
const noiseAt=(()=>{const g=Array.from({length:4096},rnd);return(x,y)=>{const X=Math.floor(x),Y0=Math.floor(y),u=x-X,v=y-Y0,q=(a,b)=>g[((a&63)+(b&63)*64)];return lerp(lerp(q(X,Y0),q(X+1,Y0),u),lerp(q(X,Y0+1),q(X+1,Y0+1),u),v)}})();
function paint(n,S,h,o={}){ // skin tone follows the relief, so muscles read even in flat light
  const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N);
  for(let r=0;r<N;r++)for(let k=0;k<N;k++){const a=k/N*Math.PI*2,y=lerp(S.y1,S.y0,r/(N-1)),H=h(a,y),nn=noiseAt(k*.35,r*.35)*.5+noiseAt(k*.09,r*.09)*.5,w=clamp(.8+H*3.4+(nn-.5)*.2-(o.dark?o.dark(a/D,y):0),.42,1.14),i=(r*N+k)*4;I.data[i]=172*w+6;I.data[i+1]=110*w**1.12;I.data[i+2]=68*w**1.2;I.data[i+3]=255}
  x.putImageData(I,0,0);SK.imageSmoothingQuality='high';SK.drawImage(c,n%4*TS,(n>>2)*TS,TS,TS);
  const at=(a,y)=>[(n%4+((a%360+360)%360)/360)*TS,((n>>2)+(S.y1-y)/(S.y1-S.y0))*TS];
  const ink=(p,w=5,lit=0)=>{for(const s of[1,-1]){const q=p.map(([a,y])=>at(s*a,y));for(const[c,col,k,b]of[[SK,'rgba(26,16,12,.78)',1,0],...(lit?[[SE,'#ff9a30',.34,8],[SE,'#fff0c8',.2,0]]:[])]){c.save();c.strokeStyle=c.shadowColor=col;c.shadowBlur=b;c.lineWidth=w*k;c.lineJoin=c.lineCap='round';c.beginPath();q.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.stroke();c.restore()}}};
  o.ink?.(ink);
}
function flesh(p,S,h,n,nu=36,nv=26){
  const g=grid(nu,nv,(i,j)=>{const a=i/nu*Math.PI*2,y=lerp(S.y0,S.y1,j/nv),q=S(a,y).addScaledVector(S.n(a,y),h(a,y));q.uv=tuv(n,i/nu,j/nv);return q}),N=g.attributes.normal,w=nu+1;
  for(let j=0;j<=nv;j++){const a=j*w,b=a+nu,v=v3(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}
  g.userData.art=1;return add(p,g,M.skin);
}
const rope=(()=>{const c=cv(.25,.125);c.fillStyle='#e6d6b6';c.fillRect(0,0,128,64);for(let i=-4;i<12;i++){c.strokeStyle='#8f7750';c.lineWidth=5;c.beginPath();c.moveTo(i*16,64);c.lineTo(i*16+26,0);c.stroke();c.strokeStyle='#fff6e0';c.lineWidth=2;c.beginPath();c.moveTo(i*16+7,64);c.lineTo(i*16+33,0);c.stroke()}const t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const satin=(()=>{const c=cv(2,1),W=TS*2;c.fillStyle='#17181c';c.fillRect(0,0,W,TS);const X=a=>a/360*W; // u 0..1 is once round the leg, 90 degrees faces outward
  c.fillStyle='#e0791f';c.beginPath();c.moveTo(X(66),0);c.lineTo(X(114),0);c.lineTo(X(134),TS);c.lineTo(X(46),TS);c.fill();c.strokeStyle='#f0e4c8';c.lineWidth=9;for(const[a,b]of[[66,46],[114,134]]){c.beginPath();c.moveTo(X(a),0);c.lineTo(X(b),TS);c.stroke()}
  c.fillStyle='#e0791f';c.fillRect(0,TS-54,W,26);c.fillStyle='#f0e4c8';c.fillRect(0,TS-22,W,22);
  for(const m of[24,156,336]){c.strokeStyle='#e0791f';c.lineWidth=8;for(const s of[1,-1]){c.beginPath();c.arc(X(m)+s*34,TS*.5,46,s>0?Math.PI*.62:Math.PI*.38,s>0?Math.PI*1.35:-Math.PI*.35,s<0);c.stroke()}}
  const t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
const strand=(()=>{const c=cv(.5,.5);c.fillStyle='#777';c.fillRect(0,0,256,256);for(let i=0;i<240;i++){c.strokeStyle=rnd()>.5?'#ddd':'#111';c.globalAlpha=.5;c.lineWidth=1+rnd()*2;const x=rnd()*256;c.beginPath();c.moveTo(x,0);c.lineTo(x+(rnd()-.5)*14,256);c.stroke()}const t=new T.CanvasTexture(c.canvas);return t})();
const pm=o=>new T.MeshPhysicalMaterial({side:T.DoubleSide,...o}),plateMat=o=>{const m=pm({bumpMap:mapH,bumpScale:3,roughnessMap:mapR,clearcoatRoughness:.22,...o});m.userData.atlas=1;return m};
const M={
  iron:plateMat({map:mapC,metalness:.75,roughness:.62,clearcoat:.55}), trim:plateMat({color:'#c9772e',metalness:1,roughness:.5,clearcoat:.3}), steel:plateMat({color:'#8b8d8f',metalness:1,roughness:.52}),
  ivory:pm({color:'#efe2c4',roughness:.34,clearcoat:.7,clearcoatRoughness:.2}), skin:null, rope:pm({map:rope,bumpMap:rope,bumpScale:2,roughness:.85}), satin:pm({map:satin,roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:new T.Color('#6a5648')}),
  cloth:pm({color:'#e0791f',roughness:.6,sheen:1,sheenRoughness:.4,sheenColor:new T.Color('#ffb070')}), leather:pm({color:'#2a1b12',roughness:.55,clearcoat:.3}), dark:new T.MeshStandardMaterial({color:'#0a0a0b',metalness:.6,roughness:.5,side:T.DoubleSide}),
  hair:pm({color:'#14100e',roughness:.5,bumpMap:strand,bumpScale:4,clearcoat:.25}), glow:new T.MeshStandardMaterial({color:'#2a1404',emissive:'#ff8f1f',emissiveIntensity:2,side:T.DoubleSide}), eye:new T.MeshStandardMaterial({color:'#2a1404',emissive:'#ffb340',emissiveIntensity:3.6,side:T.DoubleSide})
};
rope.repeat.set(1,1);
const body=(p,S,m=M.dark,...a)=>coreBody(p,S,m,...a);
const duo=(p,S,m,a0,a1,y0,y1,th=.09,o={},b=M.trim)=>{const e=o.e??.035;plate(p,S,b,off(a0,-(o.g??4)),off(a1,o.g??4),off(y0,-e),off(y1,e),th*.6,{f:o.f,t:7});plate(p,S,m,a0,a1,y0,y1,th,o)};
/* strap or cord lying on a surface along [angle, height] points */
const lay=(S,pts,n,h)=>{const c=new T.CatmullRomCurve3(pts.map(q=>v3(q[0],q[1]*40,0)));return Array.from({length:n+1},(_,i)=>{const q=c.getPoint(i/n),a=q.x*D,y=q.y/40;return{p:S(a,y).addScaledVector(S.n(a,y),h),n:S.n(a,y)}})};
function strap(p,S,pts,w,h,m,n=30){const L=lay(S,pts,n,h),g=grid(n,3,(i,j)=>{const t=L[Math.min(n,i+1)].p.clone().sub(L[Math.max(0,i-1)].p).normalize(),s=L[i].n.clone().cross(t).normalize(),k=j/3*2-1;return L[i].p.clone().addScaledVector(s,k*w).addScaledVector(L[i].n,Math.abs(k)>.9?-.03:0)});return add(p,toCreasedNormals(g,.5),m)}
function wind(p,S,y0,y1,turns,r,h=.02,m=M.rope,a0=0){const n=Math.round(turns*16),c=new T.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>{const t=i/n,a=a0+t*turns*Math.PI*2,y=lerp(y0,y1,t);return S(a,y).addScaledVector(S.n(a,y),h+rr(-.006,.006))}));
  const g=new T.TubeGeometry(c,n,r,6),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*turns*7);return add(p,g,m)}
const ringRope=(p,rx,rz,y,r=.045,m=M.rope,t=0)=>{const g=new T.TorusGeometry(1,r/((rx+rz)/2),6,28),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*8);const o=add(p,g,m);o.rotation.set(Math.PI/2+t,0,0);o.scale.set(rx,rz,(rx+rz)/2);o.position.y=y;return o};
function rod(p,a,b,r,m){a=v3(...a);b=v3(...b);const o=cyl(p,r,r,a.distanceTo(b),m,0,0,0,12);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(v3(0,1,0),b.clone().sub(a).normalize());return o}
const piston=(p,a,b,r=.045)=>{const m=(k)=>a.map((q,i)=>lerp(q,b[i],k));rod(p,a,m(.56),r,M.iron);rod(p,m(.42),m(.52),r*1.4,M.trim);rod(p,m(.56),b,r*.55,M.steel);for(const q of[a,b]){const o=add(p,new T.SphereGeometry(r*1.5,10,8),M.steel);o.position.set(...q)}};
const hub=(p,x,y,z,r,w,s=1)=>{const g=grp(p,x,y,z);g.rotation.z=-s*Math.PI/2;cyl(g,r,r*1.08,w,M.iron,0,0,0,12);cyl(g,r*.7,r*.8,w+.05,M.trim,0,0,0,12);const t=add(g,new T.TorusGeometry(r*.52,.013,6,24),M.glow,false);t.rotation.x=Math.PI/2;t.position.y=w/2+.03;cyl(g,r*.28,r*.34,w+.09,M.steel,0,0,0,6)};
const tusk=(p,L,r,bend,m=M.ivory)=>{const c=new T.CatmullRomCurve3([0,.35,.7,1].map(t=>v3(0,bend*t*t*L,t*L))),g=new T.TubeGeometry(c,14,r,10),P=g.attributes.position,q=v3();for(let i=0;i<=14;i++){c.getPoint(i/14,q);const k=(1-(i/14)**1.8)*.97+.03;for(let j=0;j<=10;j++){const n=i*11+j;P.setXYZ(n,q.x+(P.getX(n)-q.x)*k,q.y+(P.getY(n)-q.y)*k,q.z+(P.getZ(n)-q.z)*k)}}g.computeVertexNormals();return add(p,g,m)};

/* ---------- build ---------- */
const hero=grp(root),hips=grp(hero,0,4.2),torso=grp(hips,0,.42),head=grp(torso,0,2.5,.06),J={L:{},R:{}},SX=1.1,SY=1.6,HX=.42;
const TB=surf([[-.4,.55,.4,.45],[0,.55,.37,.42],[.35,.56,.37,.4],[.75,.71,.45,.45],[1.15,.9,.54,.51,2.5],[1.5,.99,.55,.54,2.5],[1.8,.9,.46,.5],[2.0,.63,.35,.44],[2.16,.4,.3,.37],[2.32,.3,.28,.31],[2.75,.27,.27,.28]]);
const tb=relief(TB,mirror([[25,1.44,23,.27,.11,2.4],[52,1.55,14,.2,.05],[0,1.42,5,.36,-.055],[28,1.12,26,.05,-.035],[11.5,.88,9,.1,.05,2],[11.5,.62,9,.11,.052,2],[11.5,.34,9,.12,.05,2],[11,.03,9,.15,.04,2],[0,.45,3,.72,-.035,3],[26,.5,4.5,.6,-.022,2],[48,.36,15,.34,.04],[52,.86,7,.055,.04],[58,1.0,7,.055,.045],[64,1.14,7,.055,.045],[104,1.16,26,.45,.1],[150,1.9,22,.26,.08],[142,1.42,17,.26,.055],[165,1.35,8,.3,.03],[180,1.0,6,1.1,-.07,2],[167,.25,8,.5,.05],[36,1.93,24,.032,.035],[30,2.38,11,.26,.035]]));
const AU=surf([[.24,.16,.22,.22],[.05,.33,.37,.36],[-.25,.36,.39,.37],[-.6,.28,.31,.31],[-.95,.225,.25,.25],[-1.3,.2,.2,.22]]),au=relief(AU,[[90,-.12,62,.27,.075,2],[70,-.44,10,.1,-.03],[110,-.44,10,.1,-.03],[0,-.74,36,.27,.1,1.8],[180,-.64,42,.32,.08,1.8],[92,-.78,9,.28,-.04],[-92,-.78,9,.28,-.04]]);
const AF=surf([[.12,.2,.21,.21],[-.25,.26,.26,.25],[-.6,.215,.22,.21],[-1.0,.155,.175,.165],[-1.28,.15,.17,.16]]),af=relief(AF,[[45,-.24,40,.27,.06],[-50,-.3,34,.27,.05],[180,-.3,30,.3,.03]]);
const LT=surf([[.25,.42,.46,.5],[-.4,.44,.49,.5],[-1.0,.37,.43,.41],[-1.6,.28,.33,.3],[-2.1,.25,.26,.27]]),lt=relief(LT,[[8,-.9,20,.6,.05],[56,-1.0,24,.55,.055],[-34,-1.62,20,.24,.075,1.8],[44,-1.62,16,.2,.06,1.8],[28,-1.1,6,.6,-.03],[178,-1.0,40,.6,.05]]);
const LS=surf([[.12,.25,.27,.27],[-.4,.255,.25,.35],[-.75,.255,.235,.37],[-1.2,.19,.195,.25],[-1.7,.145,.17,.18],[-1.98,.16,.18,.18]]),ls=relief(LS,[[150,-.55,26,.36,.075],[-150,-.6,26,.34,.07],[180,-.8,7,.35,-.04],[0,-.9,10,.7,.02],[90,-1.85,20,.08,.04],[-90,-1.85,20,.08,.04]]);
const FO=surf([[-.36,.14,.26,.12,3],[-.2,.18,.27,.28,3],[.05,.2,.27,.32,3],[.35,.235,.27,.12,3],[.62,.24,.27,-.03,3],[.76,.16,.26,-.12,3]]),fo_=relief(FO,[[180,.0,20,.3,.02]]);
const HD=surf([[-.1,.15,.26,.16,2.2,.05],[.06,.27,.42,.3,2.3],[.3,.345,.46,.42,2.3],[.55,.365,.46,.49,2.3],[.8,.34,.4,.47,2.2],[1.0,.22,.27,.33],[1.08,.03,.05,.06,2,-.02]]),hd=relief(HD,[]);
paint(0,TB,tb,{ink(k){k([[4,1.98],[14,1.72],[34,1.62],[56,1.72]],6,1);k([[5,1.86],[16,1.58],[38,1.46],[64,1.52]],6);k([[4,1.2],[13,1.0],[30,.94]],5);k([[180,2.0],[166,1.8],[150,1.72],[132,1.74]],6,1);k([[178,1.76],[164,1.55],[142,1.44],[122,1.5]],6);k([[177,1.5],[165,1.22],[146,1.06]],6,1);k([[176,1.2],[166,.9],[152,.74]],5);k([[60,.62],[74,.44],[64,.22],[80,.02]],5)}});
paint(1,AU,au,{ink(k){k([[30,-.5],[60,-.42],[90,-.5],[120,-.42],[150,-.5]],6,1);k([[30,-.6],[60,-.52],[90,-.62],[120,-.52],[150,-.6]],5);k([[70,.0],[90,-.3],[110,.0]],6)}});paint(2,AF,af);paint(3,LT,lt,{ink(k){k([[40,-1.15],[64,-1.35],[88,-1.15],[112,-1.35]],6,1);k([[40,-1.28],[64,-1.48],[88,-1.28],[112,-1.48]],5)}});paint(4,LS,ls);paint(5,HD,hd);paint(6,FO,fo_,{dark:(a,y)=>Math.abs(a)<50?.12:0});
M.skin=pm({map:tex(SK,1),emissiveMap:tex(SE,1),emissive:'#ff9a30',emissiveIntensity:1.1,roughness:.46,clearcoat:.35,clearcoatRoughness:.38,sheen:.5,sheenRoughness:.5,sheenColor:new T.Color('#7a2c12')});M.skin.userData.atlas=1;

{ // torso, collar, strap, exo-spine
  flesh(torso,TB,tb,0,60,52);
  strap(torso,TB,[[-52,2.02],[-34,1.72],[2,1.3],[40,.92],[78,.62],[120,.5],[165,.62],[200,.95],[240,1.45],[282,1.94],[306,2.03]],.1,.125,M.leather,60);
  strap(torso,TB,[[-52,2.03],[-34,1.73],[2,1.31],[40,.93],[78,.63]],.03,.15,M.trim,30);
  plate(torso,TB,M.iron,-1,15,[1.1,1.02],[1.36,1.28],.2,{t:2});plate(torso,TB,M.glow,5,9,1.13,1.25,.23,{bev:.01});
  wind(torso,surf([[1.9,.62,.5,.5],[2.05,.5,.42,.46],[2.2,.42,.36,.42]]),2.06,2.0,1,.022,.03,M.leather);const pd=grp(torso,0,1.86,.5);pd.rotation.x=1.35;tusk(pd,.42,.05,-.35);cyl(pd,.06,.06,.07,M.trim,0,0,0,8).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++){const y=.02+i*.255;duo(torso,TB,i%2?M.steel:M.iron,[173,170,173],[187,190,187],[y+.03,y-.03,y+.03],y+.2,.15,{t:7,e:.015,g:1.5});if(i%2===0)plate(torso,TB,M.glow,178.6,181.4,y+.05,y+.15,.175,{bev:.006})}
  const bp=add(torso,new RoundedBoxGeometry(.62,.5,.2,2,.05),M.iron);bp.position.set(0,1.62,-.72);const bt=add(torso,new RoundedBoxGeometry(.5,.38,.24,2,.04),M.trim);bt.position.set(0,1.62,-.72);const bq=add(torso,new RoundedBoxGeometry(.4,.3,.27,2,.03),M.iron);bq.position.set(0,1.62,-.73);
  for(const y of[1.54,1.62,1.7]){const b=add(torso,new T.BoxGeometry(.26,.03,.29),M.glow,false);b.position.set(0,y,-.73)}
  for(const s of[1,-1]){piston(torso,[s*.24,1.42,-.66],[s*.34,.2,-.5],.045)}
}
{ // head: topknot, sacred headband, elephant-warrior mask
  flesh(head,HD,hd,5,36,24);
  const HR=surf([[.28,.35,.47,.46],[.55,.385,.49,.53],[.8,.365,.44,.52],[1.0,.25,.31,.38],[1.12,.04,.06,.07,2,-.02]]);plate(head,HR,M.hair,[84,64],[276,296],.24,.84,.02,{bev:.06});const cap=body(head,surf([[.78,.372,.455,.525],[.95,.29,.36,.43],[1.08,.14,.17,.22],[1.12,.03,.04,.05,2,-.02]]),M.hair,28,8);
  const bun=grp(head,0,1.2,-.2),bs=add(bun,new T.SphereGeometry(.2,18,14),M.hair);bs.scale.set(1,1.15,1);bs.position.y=.1;ringRope(bun,.14,.14,-.05,.04,M.cloth);const pin=rod(bun,[-.36,.06,.02],[.36,.16,.02],.018,M.ivory);
  for(const[y,r,m,o]of[[.77,.05,M.rope,.0],[.85,.04,M.cloth,.6]]){const g=grp(head,0,0,0);g.rotation.x=-.07;wind(g,surf([[.6,.4,.51,.55],[.9,.39,.47,.54]]),y,y+.012,1,r,.04,m,o)}
  const tl=grp(head,0,.82,-.58);tl.rotation.x=-.5;for(const s of[1,-1]){const t=add(tl,new T.TubeGeometry(new T.CatmullRomCurve3([v3(0,0,0),v3(s*.05,.02,-.2),v3(s*.02,.04,-.44),v3(0,.05,-.56)]),12,.035,6),M.rope)}const kn=add(tl,new T.SphereGeometry(.075,12,10),M.trim);kn.position.z=-.04;
  plate(head,HD,M.eye,-62,62,[.49,.47,.43,.47,.49],[.57,.55,.5,.55,.57],.05,{bev:.012});
  duo(head,HD,M.iron,[-70,-74],[70,74],[.54,.545,.47,.545,.54],[.71,.72,.76,.72,.71],.1,{f:ridge(.06),t:1,g:2});
  for(let i=0;i<5;i++){const y=.56-i*.125,w=10.5-i*1.1;duo(head,HD,i%2?M.steel:M.iron,[-w+1.5,-w],[w-1.5,w],[y-.12,y-.15,y-.12],y,.12+i*.014,{f:s=>ridge(.075)(s)+Math.max(0,i-2)*.035,t:7,e:.012,g:1.5})}
  for(const k of[1,-1]){const g=grp(head);g.scale.x=k;
    duo(g,HD,M.iron,[15,17,15],[62,78,80],[-.05,.04,.12],[.38,.4,.45],.085,{f:(s,t)=>.05*(1-s),t:3,g:2});for(let i=0;i<3;i++)plate(g,HD,M.glow,24+i*8,28+i*8,.09+i*.02,.2+i*.02,.12,{bev:.008});
    const t=grp(g,.25,.12,.42);t.rotation.set(.35,.42,0);tusk(t,.62,.07,.75);const tb_=cyl(t,.09,.1,.1,M.trim,0,0,.03,12);tb_.rotation.x=Math.PI/2;
    const e=grp(g,.37,.5,-.02);e.rotation.set(0,.55,.12);e.scale.setScalar(1.12);quill(e,[[0,-.16,0,.2],[.2,-.3,.01,.3],[.42,-.34,.0,.24],[.58,-.2,-.05,.06],[.64,-.12,-.12,-.12]],.05,M.iron);quill(e,[[-.02,-.18,0,.22],[.2,-.34,.01,.34],[.44,-.39,0,.28],[.62,-.22,-.05,.08],[.7,-.13,-.13,-.13]],.03,M.trim);
  }
}
{ // hips: satin shorts, wide belt
  const S=surf([[-.72,.16,.2,.22],[-.45,.5,.44,.5],[-.05,.66,.5,.58],[.25,.6,.44,.5],[.46,.57,.42,.47]]);const b=body(hips,S,M.satin,36,14);const u=b.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.0,.62);
  plate(hips,S,M.cloth,-180,180,.16,.46,.05,{bev:.03});for(const y of[.19,.43])wind(hips,S,y,y+.004,1,.022,.055);
  duo(hips,S,M.iron,[-13,-20,-13],[13,20,13],[.1,.04,.1],[.5,.56,.5],.12,{f:ridge(.05),t:0});for(const s of[1,-1]){const t=grp(hips,s*.07,.26,.62);t.rotation.set(-1.1,s*.5,0);t.scale.setScalar(.6);tusk(t,.42,.05,.7)}const c=add(hips,new T.OctahedronGeometry(.06),M.glow,false);c.position.set(0,.33,.63);
  for(const s of[1,-1]){plate(hips,S,M.iron,s>0?70:-110,s>0?110:-70,.12,.5,.09,{t:3})}
}
const tips={};
function leg(k){
  const g0=grp(hips);g0.scale.x=k;const s=k>0?'R':'L',j=J[s],th=j.hip=grp(g0,HX,0),sh=j.knee=grp(th,0,-2.05),ft=j.ank=grp(sh,0,-1.95);
  flesh(th,LT,lt,3,36,24);
  const SS=surf([[.34,.46,.5,.56],[-.1,.53,.56,.62],[-.6,.57,.62,.64],[-1.1,.63,.68,.68]]),hem=a=>-1.06+.42*Math.exp(-(((a/D-90)/20)**2)),g=grid(48,14,(i,j)=>{const a=i/48*Math.PI*2,v=j/14,y=lerp(hem(a),.34,v),f=(1-v)**1.4*(.035*Math.sin(a*7+1)+.02*Math.sin(a*12)),q=S0(SS,a,y,f);q.uv=[i/48,v];return q});g.userData.art=1;add(th,g,M.satin);
  flesh(sh,LS,ls,4,32,24);hub(sh,.27,0,-.03,.15,.08);hub(sh,-.27,0,-.03,.13,.06,-1);
  const K=surf([[-.42,.28,.33,.3],[0,.31,.4,.3],[.42,.27,.33,.3]]);duo(sh,K,M.iron,[-24,-54,-30],[24,54,30],[-.3,-.42,-.3],[.3,.44,.3],.07,{f:ridge(.09),t:2});const kt=grp(sh,0,.1,.46);kt.rotation.x=-.5;tusk(kt,.36,.1,.5);cyl(kt,.12,.13,.08,M.trim,0,0,.02,12).rotation.x=Math.PI/2;plate(sh,K,M.glow,[-3,-3],[3,3],-.3,-.12,.17,{bev:.008});
  strap(sh,LS,[[0,-.16],[90,-.14],[180,-.12],[270,-.14],[360,-.16]],.045,.05,M.leather);
  duo(sh,LS,M.iron,[-44,-50,-52],[44,50,52],[-1.6,-1.72,-1.6],[-.5,-.62,-.5],.1,{f:ridge(.09),t:4});plate(sh,LS,M.trim,[-14,-20,-8],[14,20,8],[-1.3,-1.44,-1.3],[-.74,-.84,-.74],.17,{f:ridge(.07),t:7});plate(sh,LS,M.glow,[-1.6,-1.6],[1.6,1.6],-1.2,-.9,.27,{bev:.006});
  for(const y of[-.72,-1.42])strap(sh,LS,[[40,y],[110,y+.03],[180,y+.04],[250,y+.03],[320,y]],.05,.07,M.leather,24);piston(sh,[.33,-.04,-.1],[.3,-1.3,-.06],.04);
  wind(sh,LS,-1.62,-1.95,4,.042,.03);const b=grp(ft);b.rotation.x=Math.PI/2;flesh(b,FO,fo_,6,26,18);wind(b,FO,-.02,.24,2.2,.036,.02);
  for(let i=0;i<5;i++){const x=(-.19+i*.095),L=[.2,.17,.16,.14,.12][i],t=add(ft,new T.SphereGeometry(1,12,10),M.skin);t.scale.set(i?.05:.07,i?.055:.065,L);t.position.set(x,-.2,.7-i*.045+(i?0:.02));const n=add(ft,new T.SphereGeometry(1,8,6),M.ivory);n.scale.set(i?.03:.045,.02,.045);n.position.set(x,-.155,.7-i*.045+L*.72)}
  tips[s+'n']=[grp(sh,0,-.5,.1),grp(sh,0,.25,.75)];tips[s+'f']=[grp(sh,0,-.9,0),grp(ft,0,-.15,k>0?.8:-.4)];
}
function S0(S,a,y,f){const q=S(a,y);return q.addScaledVector(S.n(a,y),f)}
function arm(k){
  const g0=grp(torso);g0.scale.x=k;const s=k>0?'R':'L',j=J[s],up=j.sho=grp(g0,SX,SY),fo=j.elb=grp(up,0,-1.28),ha=j.wri=grp(fo,0,-1.22);
  flesh(up,AU,au,1,34,24);flesh(fo,AF,af,2,28,18);
  // armband on one arm, small layered shoulder guard on the other
  if(k>0){wind(up,AU,-.46,-.6,2,.05,.05);wind(up,AU,-.53,-.535,1,.055,.075,M.cloth);const n=grp(up,.4,-.52,.05);for(const[r,l]of[[.35,.5],[-.1,.42]]){const q=quill(n,[[0,-.05,0,.05],[l*.5,-.07,0,.07],[l,-.09,0,.09]],.012,M.cloth);q.rotation.z=-1.35+r;q.rotation.y=r}}
  else{const P=surf([[-.62,.42,.47,.47],[-.2,.48,.52,.52],[.1,.47,.5,.5],[.34,.32,.36,.36],[.42,.1,.12,.12]]),pd=j.pad=grp(g0,SX+.04,SY+.08);for(let i=0;i<3;i++){const y=-.5+i*.2;duo(pd,P,i%2?M.steel:M.iron,[26-i*8,12-i*8],[154+i*8,168+i*8],[y,y-.1,y-.18,y-.1,y],y+.23,.03+i*.045,{t:i%2?7:1,e:.02})}duo(pd,P,M.iron,[-24,-40],[204,220],[.02,-.02,-.1,-.02,.02],[.38,.41,.38],.14,{t:0,f:(s,t)=>.07*Math.max(0,1-Math.abs(s-.5)*4)});plate(pd,P,M.glow,80,100,.0,.03,.2,{bev:.006})}
  plate(up,AU,M.iron,-180,180,-1.04,-.92,.045,{t:7});piston(up,[.0,-.4,-.44],[.0,-1.1,-.36],.045);
  const el=surf([[-.3,.27,.28,.29],[0,.28,.3,.34],[.28,.25,.27,.28]]);duo(fo,el,M.iron,[132,108,132],[228,252,228],[-.26,-.38,-.26],[.2,.32,.2],.06,{f:ridge(.08),t:2});const et=grp(fo,0,.0,-.38);et.rotation.set(0,Math.PI,0);tusk(et,.34,.095,.35);const ec=cyl(et,.115,.125,.08,M.trim,0,0,.02,12);ec.rotation.x=Math.PI/2;for(const a of[150,210])plate(fo,el,M.glow,a-4,a+4,-.2,.02,.11,{bev:.008});hub(fo,.23,0,0,.13,.06);
  strap(fo,AF,[[0,-.24],[90,-.22],[180,-.2],[270,-.22],[360,-.24]],.045,.075,M.leather);
  // rope-bound forearm and fist
  wind(fo,AF,-.42,-1.24,10,.044,.03);wind(fo,AF,-.46,-1.2,2.5,.03,.085,M.cloth,1);
  const pm_=add(ha,new RoundedBoxGeometry(.28,.38,.4,4,.1),M.skin);pm_.position.y=-.2;for(let i=0;i<4;i++){const z=.145-i*.097,a=add(ha,new RoundedBoxGeometry(.2,.13,.092,3,.04),M.skin);a.position.set(.02,-.42,z);const b=add(ha,new RoundedBoxGeometry(.13,.2,.09,3,.04),M.skin);b.position.set(-.13,-.34,z)}const tm=add(ha,new RoundedBoxGeometry(.11,.3,.12,3,.05),M.skin);tm.position.set(-.13,-.24,.2);tm.rotation.x=.5;
  for(const[y,x,z]of[[-.04,.185,.215],[-.115,.195,.235],[-.19,.2,.245],[-.265,.2,.245]])ringRope(ha,x,z,y,.045,M.rope,rr(-.09,.09));const x1=ringRope(ha,.2,.25,-.17,.036,M.cloth,.42);x1.position.x=.01;
  const kg=add(ha,new RoundedBoxGeometry(.2,.12,.44,2,.03),M.iron);kg.position.set(.09,-.43,0);const gb=add(ha,new T.BoxGeometry(.012,.03,.34),M.glow,false);gb.position.set(.195,-.42,0);
  for(let i=0;i<4;i++){const q=grp(ha,.05,-.49,.145-i*.097),a=add(q,new T.TorusGeometry(.034,.018,6,12),M.rope);a.rotation.x=Math.PI/2;const b=add(q,new T.ConeGeometry(.028,.07,8),M.ivory);b.rotation.x=Math.PI;b.position.y=-.03}
  tips[s+'p']=[grp(fo,0,-.7,0),grp(ha,0,-.5,0)];tips[s+'e']=[grp(up,0,-.7,0),grp(fo,0,0,-.72)];
}
leg(1);leg(-1);arm(1);arm(-1);
// ribbons tied to the headband, simulated as light cloth
const NR=10,RL=.27,ribs=[];for(const s of[1,-1]){const seg=[];for(let i=0;i<NR;i++){const g=grp(root),w=lerp(.045,.075,i/NR),q=add(g,new T.BoxGeometry(w*2,RL*1.12,.018),i===NR-1?M.rope:M.cloth);q.position.y=RL*.5;seg.push({g,p:v3(),o:v3()})}ribs.push({s,seg,tip:v3(),tipo:v3(),live:0})}
const bones=[hips,torso,head,...ribs.flatMap(r=>r.seg.map(q=>q.g))];for(const s of'RL')bones.push(...['hip','knee','ank','sho','elb','wri'].map(n=>J[s][n]));if(J.L.pad)bones.push(J.L.pad);
const sk=skin(scene,root,bones);

/* ---------- poses ----------
   h hips position; hr t n rotation of hips, torso, head (degrees); rf lf foot [x,y,z,yaw,pitch]
   rh lh wrist from the shoulder [out,up,forward]; re le elbow direction; x [turn, power] */
const guard={h:[.05,3.66,-.1],hr:[4,32,0],t:[8,-10,0],n:[0,-20,0],lf:[-.6,.28,1.15,-10,0],rf:[.85,.36,-1.15,50,14],lh:[-.05,.62,1.62],le:[.8,-1,0],rh:[-.28,.5,1.0],re:[1,-.9,0],x:[0,0]};
const g=o=>({...guard,...o});
const stand={h:[0,4.18,0],hr:[0,16,0],t:[-3,2,0],n:[4,-10,0],rf:[.7,.28,-.2,28,0],lf:[-.72,.28,.25,-12,0],rh:[.55,-2.25,.35],re:[.6,-.2,-1],lh:[.6,-2.2,.45],le:[.6,-.2,-1],x:[0,0]};
const wai=o=>({...stand,h:[0,1.95,-.1],hr:[2,14,0],t:[2,-4,0],n:[8,-8,0],lf:[-.6,.28,1.25,-8,0],rf:[.55,.3,-1.55,12,70],rh:[-.93,.2,.95],re:[.62,-1,-.1],lh:[-.93,.2,.95],le:[.62,-1,-.1],...o});
const cross=g({h:[.05,3.7,.35],hr:[8,-6,0],t:[8,-26,0],n:[-4,28,0],lf:[-.5,.28,1.25,-8,0],rf:[.6,.5,-1.05,20,30],rh:[-.6,.35,2.35],re:[.6,-1,-.1],lh:[-.6,.5,.75],x:[0,.8]});
const elbow=g({h:[.05,3.35,.6],hr:[10,-18,0],t:[16,-34,0],n:[-10,44,0],lf:[-.6,.28,1.5,-10,0],rf:[.6,.5,-1.1,12,34],rh:[-.95,-.1,.5],re:[-.25,-.05,1],lh:[-.45,1.0,1.0],le:[.8,-.6,.3],x:[0,1]});
const teep=g({h:[0,4.02,-.2],hr:[-24,8,0],t:[18,-6,0],n:[4,-2,0],lf:[-.3,.3,-.15,-32,0],rf:[.05,4.55,3.3,-2,-62],lh:[-.2,.75,1.15],rh:[-.2,.7,1.2],x:[0,.7]});
const upper=g({h:[.05,4.3,.7],hr:[-6,-20,0],t:[-12,-26,0],n:[-18,36,0],lf:[-.5,.28,1.35,-10,0],rf:[.5,.62,-.6,10,40],rh:[-.75,1.3,1.35],re:[.1,-1,.7],lh:[-.45,.1,.9],x:[0,1]});
const knee=(y=0)=>g({h:[0,4.1+y,.5],hr:[-20,-10,0],t:[16,8,0],n:[-6,4,0],lf:[-.3,.5+y,-.35,-20,24],rf:[.1,3.15+y,.55,0,46],rh:[-.95,.05,1.15],re:[1,-.7,.2],lh:[-.95,.1,1.2],le:[1,-.7,.2],x:[0,1]});
const flyK=g({h:[0,4.7,.3],hr:[-18,-14,0],t:[4,10,0],n:[-2,6,0],lf:[-.4,1.7,-1.0,-10,55],rf:[.1,4.0,.55,0,50],rh:[.4,.9,-.5],re:[1,.2,-.3],lh:[-.55,.6,1.1],x:[0,1]});
const air=g({h:[0,4.3,0],hr:[4,26,0],lf:[-.45,2.3,.55,-8,20],rf:[.6,1.5,-.7,30,46]});
const lie=g({h:[0,.62,-.3],hr:[-86,8,0],t:[-4,8,0],n:[-6,18,0],lf:[-.6,.4,3.4,-14,-70],rf:[.65,.4,3.2,20,-66],rh:[1.6,-1.2,-.3],re:[.2,-1,-.3],lh:[1.5,-.9,-.25],le:[.2,-1,-.3],x:[0,0]});
const croc=[g({h:[.1,3.55,.15],hr:[10,14,0],t:[10,-24,0],n:[-6,20,0],lf:[-.15,.28,.85,-60,0],rf:[.45,.4,-.55,20,16],rh:[-.5,.5,.9],lh:[-.6,.4,1.0],x:[-46,.2]}),g({h:[.15,3.85,.0],hr:[26,-6,-6],t:[8,-20,0],n:[-10,-34,0],lf:[-.5,2.6,-1.2,-10,46],rf:[.2,.3,.05,20,0],rh:[-.4,.3,.9],lh:[-.2,.2,1.0],x:[-130,.6]}),
  g({h:[.2,3.95,.25],hr:[52,0,-10],t:[-4,-24,0],n:[-26,-58,0],lf:[-.95,5.35,-3.05,-14,96],rf:[.15,.3,.1,30,0],rh:[.3,-.6,1.0],lh:[.5,-.5,.9],x:[-206,1]}),g({h:[.15,3.9,.15],hr:[34,14,-10],t:[2,-20,0],n:[-16,-30,0],lf:[-2.5,4.1,-1.5,-40,80],rf:[.15,.3,.05,40,0],rh:[-.1,.2,1.0],lh:[.3,-.1,1.0],x:[-292,.6]})];
const slump=s=>g({h:[s*.12,3.5,-.2],hr:[4,24,s*5],t:[18,0,s*7],n:[24,-10,-s*13],rh:[.4,-1.9,.5],re:[.6,0,-1],lh:[.4,-1.8,.6],le:[.6,0,-1],x:[0,0]});
const clips={
  guard:[key(.2,guard)],stand:[key(.6,stand)],
  jump:[key(.08,g({h:[0,3.0,0],hr:[14,28,0]})),key(.18,air,'o')],
  dash:[key(.09,g({h:[0,3.5,.45],hr:[22,16,0],t:[14,-6,0],n:[-26,-8,0],lf:[-.5,.32,1.6,-8,0],rf:[.6,1.0,-1.6,20,50],x:[0,.8]}),'o')],
  block:[key(.08,g({h:[.1,3.95,-.25],hr:[-6,24,4],t:[16,-10,0],n:[8,-14,0],lf:[-.65,2.35,.85,-6,14],rf:[.45,.28,-.35,40,0],lh:[-.75,.95,.95],le:[.8,-1,.5],rh:[-.75,.85,1.0],re:[.8,-1,.5],x:[0,.3]}),'o')],
  L1:[key(.07,g({h:[.05,3.72,-.2],hr:[2,42,0],t:[8,0,0],n:[2,-38,0],rh:[-.3,.35,.7]})),key(.08,cross,'o',{tr:'P',ev:'sw'}),key(.1,{...cross,rh:[-.6,.35,2.2]}),key(.17,guard)],
  L2:[key(.07,g({h:[.05,3.45,.3],hr:[8,24,0],t:[12,4,0],n:[-4,-20,0],rh:[-.5,.0,.4],re:[.9,-.1,-.3],lh:[-.4,.8,1.2]})),key(.09,elbow,'o',{tr:'E',ev:'sw'}),key(.13,{...elbow,t:[17,-40,0]}),key(.18,guard)],
  L3:[key(.13,g({h:[0,3.95,-.15],hr:[-10,14,0],t:[14,-8,0],n:[0,-8,0],lf:[-.3,.3,-.05,-32,0],rf:[.2,3.5,1.3,4,-26],lh:[-.2,.85,1.05],rh:[-.2,.8,1.1],x:[0,.3]})),key(.1,teep,'o',{tr:'F',ev:'push'}),key(.15,{...teep,h:[0,4.0,-.25]}),key(.24,guard)],
  A:[key(.08,g({...air,rh:[.2,.7,-.4],lh:[-.5,.6,1.2]})),key(.12,flyK,'o',{tr:'N',ev:'sw'}),key(.3,{...flyK,h:[0,4.7,.35]}),key(.18,air)],
  H:[key(.12,croc[0]),key(.13,croc[1],'i'),key(.12,croc[2],'o',{tr:'K',ev:'croc'}),key(.12,croc[3],'l',{tr:'K'}),key(.2,g({h:[.05,3.7,0],hr:[8,30,0],lf:[-.9,1.0,.5,-20,20],x:[-352,.1]}),'o'),key(.14,g({x:[-360,0]}))],
  S:[key(.2,g({h:[.1,2.45,.35],hr:[24,30,0],t:[26,8,0],n:[-34,-30,0],lf:[-.65,.28,1.4,-10,0],rf:[.8,.42,-1.1,46,24],rh:[-.1,-1.4,.75],re:[.7,-.2,-1],lh:[-.4,.7,1.0],x:[0,.5]}),'o'),key(.12,upper,'o',{tr:'P',ev:'sumeru'}),key(.26,{...upper,h:[.05,4.36,.7],rh:[-.75,1.42,1.15]}),key(.3,guard)],
  U:[key(.17,g({h:[0,3.6,.6],hr:[18,10,0],t:[10,-8,0],n:[-18,-4,0],lf:[-.5,.32,1.7,-8,0],rf:[.55,.9,-1.5,16,46],rh:[-.85,.75,2.0],re:[1,-.4,0],lh:[-.85,.75,2.05],le:[1,-.4,0],x:[0,1]}),'o'),key(.12,knee(),'o',{tr:'N',ev:'knee'}),key(.11,{...knee(),h:[0,3.85,.2],rf:[.4,.9,-.7,10,30]}),key(.1,knee(.05),'o',{tr:'N',ev:'knee'}),key(.11,{...knee(),h:[0,3.8,.2],rf:[.4,.9,-.7,10,30]}),key(.1,knee(.1),'o',{tr:'N',ev:'knee'}),
    key(.16,g({h:[0,2.9,.1],hr:[18,16,0],t:[16,-4,0],n:[-20,-8,0],rf:[.6,.5,-1.0,20,30],lf:[-.5,.28,.9,-10,0],rh:[.5,-.9,-.6],lh:[-.3,-.2,1.2],x:[0,.8]})),key(.14,{...flyK,h:[0,6.0,.9],lf:[-.4,2.9,-.7,-10,58],rf:[.1,5.35,1.15,0,50]},'o',{tr:'N',ev:'erawan'}),key(.2,{...flyK,h:[0,6.2,.9],lf:[-.4,3.0,-.6,-10,58],rf:[.1,5.4,1.1,0,50],x:[0,.5]}),key(.2,g({h:[0,3.1,.2],hr:[14,24,0]}),'i'),key(.2,guard)],
  T:[key(.09,g({h:[.1,2.7,.3],hr:[22,30,0],t:[22,8,0],n:[-30,-30,0],lf:[-.6,.28,1.4,-10,0],rh:[-.1,-1.3,.8],re:[.7,-.2,-1],lh:[-.4,.7,1.0],x:[0,.5]}),'o'),key(.09,upper,'o',{tr:'P',ev:'sw'}),key(.22,{...upper,h:[.05,4.36,.7]}),key(.16,guard)],
  A2:[key(.07,g({...air,rf:[.2,3.6,1.0,4,-20],lh:[-.3,.7,1.0],rh:[-.3,.6,1.1]})),key(.09,g({...air,h:[0,4.3,-.1],hr:[-24,8,0],t:[16,-6,0],n:[4,-2,0],lf:[-.4,2.6,.2,-10,30],rf:[.05,4.8,3.3,-2,-50],lh:[.2,.4,.8],rh:[.6,-.2,.2],x:[0,1]}),'o',{tr:'F',ev:'sw'}),key(.2,g({...air,h:[0,4.3,-.1],hr:[-20,8,0],t:[14,-6,0],lf:[-.4,2.6,.2,-10,30],rf:[.05,4.6,3.1,-2,-50],lh:[.2,.4,.8],rh:[.6,-.2,.2],x:[0,.6]})),key(.16,air)],
  A3:[key(.1,g({...air,h:[0,4.7,0],hr:[-12,20,0],t:[-16,20,0],n:[8,-20,0],rh:[.1,1.9,-.2],re:[1,.2,.4],lh:[-.4,.8,1.2],x:[0,.7]})),key(.1,g({...air,h:[0,4.1,.4],hr:[36,-10,0],t:[28,-30,0],n:[-44,20,0],lf:[-.5,2.0,-.9,-8,50],rf:[.5,2.6,-.5,10,40],rh:[-.8,-.6,.7],re:[-.1,-.8,1],lh:[.3,.5,-.1],x:[0,1]}),'o',{tr:'E',ev:'sw'}),key(.24,g({...air,h:[0,4.1,.4],hr:[32,-6,0],t:[26,-28,0],n:[-40,18,0],lf:[-.5,2.0,-.9,-8,50],rf:[.5,2.6,-.5,10,40],rh:[-.8,-.8,.6],re:[-.1,-.8,1],lh:[.3,.5,-.1],x:[0,.6]})),key(.16,air)],
  G:[key(.1,g({h:[0,3.6,.6],hr:[16,10,0],t:[12,-8,0],n:[-18,-4,0],lf:[-.5,.28,1.7,-8,0],rh:[-.85,.75,2.0],re:[1,-.4,0],lh:[-.85,.75,2.05],le:[1,-.4,0],x:[0,.6]}),'o'),key(.1,{...knee(),h:[0,4.0,.45]},'o',{tr:'N',ev:'knee'}),key(.16,g({h:[0,3.7,-.1],hr:[-10,-36,0],t:[-10,-50,0],n:[0,50,0],rh:[.3,1.1,-.5],re:[1,0,-.4],lh:[-.9,1.2,.5],le:[1,0,.2],x:[0,.7]}),'o'),key(.18,guard)],
  crush:[key(.12,slump(1),'o'),key(.5,slump(-1)),key(.5,slump(1)),key(.3,slump(-1))],
  charge:[key(.14,g({h:[0,3.0,0],hr:[12,20,0],t:[16,-4,0],n:[4,-16,0],lf:[-.9,.28,.7,-20,0],rf:[1,.28,-.6,40,0],rh:[-.93,-.2,1.0],re:[1,-.4,-.1],lh:[-.93,-.2,1.0],le:[1,-.4,-.1],x:[0,.2]}),'o'),key(.18,g({h:[0,3.35,0],hr:[-4,20,0],t:[-12,-4,0],n:[-6,-18,0],lf:[-1,.28,.7,-20,0],rf:[1.1,.28,-.6,40,0],rh:[1.2,-.9,.5],re:[.6,0,-1],lh:[1.2,-.9,.5],le:[.6,0,-1],x:[0,1]}),'o',{ev:'roar'}),key(.4,g({h:[0,3.4,0],hr:[-4,20,0],t:[-14,-4,0],n:[-8,-18,0],lf:[-1,.28,.7,-20,0],rf:[1.1,.28,-.6,40,0],rh:[1.25,-.85,.45],re:[.6,0,-1],lh:[1.25,-.85,.45],le:[.6,0,-1],x:[0,1]}))],
  burst:[key(.06,g({h:[0,3.1,0],t:[26,-6,0],rh:[-.8,.4,.8],lh:[-.8,.4,.8]})),key(.1,g({h:[0,3.9,0],hr:[-8,20,0],t:[-20,0,0],n:[-14,-10,0],rh:[1.7,.1,.5],re:[.2,-1,-.3],lh:[1.7,.1,.5],le:[.2,-1,-.3],x:[0,1]}),'o',{ev:'roar'}),key(.24,guard)],
  hurt:[key(.06,g({h:[0,3.7,-.4],hr:[-12,28,4],t:[-22,10,8],n:[-24,-6,12],lf:[-.55,.28,.8,-10,0],rh:[.6,-.2,1.0],lh:[.5,-.1,1.2]}),'o'),key(.24,g({h:[0,3.6,-.25],hr:[4,30,2],t:[8,2,4],n:[6,-10,4]}))],
  fall:[key(.1,g({h:[0,3.4,-.2],hr:[-46,14,0],t:[-16,8,0],n:[-16,0,0],lf:[-.6,2.3,2.7,-8,-40],rf:[.7,3.0,2.5,14,-30],rh:[.9,.9,1.5],re:[1,.2,-.4],lh:[.9,.6,1.6],le:[1,.2,-.4]}),'o'),key(.45,{...lie,h:[0,1.5,-.2],hr:[-74,10,0],lf:[-.6,1.4,3.3,-8,-60],rf:[.7,1.9,3.1,14,-50]})],
  down:[key(.1,lie,'o'),key(.1,{...lie,h:[0,.8,-.3]}),key(.12,lie)],
  up:[key(.2,g({h:[0,2.1,0],hr:[24,14,0],t:[24,-10,0],n:[-18,0,0],lf:[-.7,.28,1.0,-10,0],rf:[.6,.4,-1.1,14,60],rh:[.0,-1.6,1.0],re:[1,.2,-.4]})),key(.2,guard)],
  win:[key(.45,wai({}),'o'),key(.7,wai({t:[-6,-4,0],n:[4,-8,0],rh:[-.93,.92,.92],lh:[-.93,.92,.92]}))],
  // the paying of respect before a bout
  waikru:[key(.8,wai({})),key(.8,wai({n:[14,-8,0]})),key(.9,wai({t:[16,-4,0],n:[18,-6,0],rh:[-.93,.92,.95],lh:[-.93,.92,.95]})),key(.6,wai({})),key(.9,wai({t:[-6,-4,0],n:[-4,-8,0],rh:[1.7,.5,.9],re:[.2,-1,-.3],lh:[1.7,.5,.9],le:[.2,-1,-.3]})),
    key(.8,{...stand,h:[0,4.1,0],hr:[-2,20,0],t:[-4,-4,0],lf:[-.35,2.55,1.05,-6,30],rf:[.3,.3,-.05,30,0],rh:[1.5,.9,.9],re:[.4,-1,-.2],lh:[1.5,.3,1.2],le:[.4,-1,-.2]}),key(.5,{...stand,h:[0,4.05,0],hr:[-2,20,0],t:[-4,-4,0],lf:[-.35,2.6,1.1,-6,30],rf:[.3,.3,-.05,30,0],rh:[-.6,.4,1.5],lh:[-.5,.7,1.2],re:[.9,-.5,.2],le:[.9,-.5,.2]}),key(.5,{...stand,h:[0,4.1,0],hr:[-2,20,0],t:[-4,-4,0],lf:[-.35,2.55,1.05,-6,30],rf:[.3,.3,-.05,30,0],rh:[-.5,.8,1.2],lh:[-.6,.35,1.5],re:[.9,-.5,.2],le:[.9,-.5,.2]}),key(.7,guard)]
};
clips.teep=[...clips.L3.slice(0,2),key(.32,{...teep,h:[0,4.0,-.25]}),key(.36,guard)];clips.elbow=[...clips.L2.slice(0,2),key(.34,{...elbow,t:[17,-40,0]}),key(.34,guard)];
clips.fly=[key(.2,g({h:[0,2.9,0],hr:[18,20,0],t:[16,-4,0],n:[-18,-10,0],rh:[.5,-.9,-.6],lh:[-.3,-.2,1.2]})),key(.24,{...flyK,h:[0,6.6,.6],lf:[-.4,3.5,-.9,-10,58],rf:[.1,5.95,.9,0,50]},'o',{tr:'N',ev:'jump'}),key(.24,{...flyK,h:[0,6.9,.8],lf:[-.4,3.7,-.8,-10,58],rf:[.1,6.15,1.0,0,50]}),key(.24,g({h:[0,2.8,.2],hr:[18,26,0],t:[14,-8,0]}),'i',{ev:'land'}),key(.4,guard)];
const W=o=>o.getWorldPosition(v3()),loc=(x,y,z)=>root.localToWorld(v3(x,y,z)),R=Math.random,rq=(a,b)=>lerp(a,b,R()),col=[1.25,.62,.16];
const EV={
  sw(){},roar(){const p=loc(0,.1,0);fx.ring(p,col,6);fx.burst(p,14,4,1.1,.28);fx.sparks(loc(0,3.6,1),24,5,1,col)},push(){fx.puff(W(J.R.ank),v3(0,.4,0),.9,.6,.2)},jump(){const p=loc(0,.1,0);fx.burst(p,10,2.6,.9,.24);fx.ring(p,col,3.5)},land(){fx.burst(loc(0,.1,0),12,2.8,.9,.24)},
  croc(){fx.burst(loc(0,.1,.2),6,2.2,.8,.2)},
  sumeru(){const c=loc(0,.05,2.6);fx.sparks(W(J.R.wri),26,4,1,col);fx.burst(c,16,3.2,1.2,.3);fx.crack(c,col);for(let i=0;i<9;i++){const q=loc(rq(-1.1,1.1),0,1.7+i*.42);fx.rise(q.x,q.z,rq(1.0,1.6)+Math.sin(i/8*Math.PI)*1.6,i*.014,.62,.24,root.rotation.y+rq(-.6,.6))}fx.shake(.4)},
  knee(){fx.sparks(loc(0,4.2,2.4),14,4,1,col);fx.ring(loc(0,.1,.4),col,2.6)},
  erawan(){const c=loc(0,.05,1.4);fx.ring(c,col,9);fx.burst(c,20,5,1.4,.3);fx.sparks(loc(0,5.6,2.6),50,6.5,1,col);for(let i=0;i<8;i++){const a=i/8*6.283,q=3+rq(-.3,.3);fx.rise(c.x+Math.sin(a)*q,c.z+Math.cos(a)*q,rq(.9,1.7),.02,.6,.4,a)}fx.shake(.5)}
};
const hi=new T.Matrix4(),hq=new T.Quaternion(),fq=new T.Quaternion(),tq=new T.Quaternion(),eu=new T.Euler(),dn=v3(0,-1,0),va=v3(),vb=v3(),vc=v3(),bx=v3(),by=v3(),bz=v3(),bm=new T.Matrix4();
let hum=0;
function apply(p,t,dt){
  const c=calm?0:1,live=p.h[1]>3.2&&p.h[1]<4?1:.35,br=Math.sin(t*4.6)*c*live; // light bounce on the toes
  hum=lerp(hum,p.x[1],1-Math.exp(-Math.max(dt,.0001)*20));M.glow.emissiveIntensity=1.5+hum*4;M.skin.emissiveIntensity=.7+hum*3;
  hero.rotation.y=p.x[0]*D;hips.position.set(p.h[0],p.h[1]+br*.035,p.h[2]);hips.rotation.set(p.hr[0]*D,p.hr[1]*D,p.hr[2]*D,'YXZ');
  torso.rotation.set(p.t[0]*D+br*.012,p.t[1]*D,p.t[2]*D,'YXZ');head.rotation.set(p.n[0]*D-br*.01,p.n[1]*D,p.n[2]*D,'YXZ');
  hips.updateMatrix();hi.copy(hips.matrix).invert();hq.copy(hips.quaternion).invert();
  for(const s of'RL'){const j=J[s],m=s=='R'?1:-1,f=p[s=='R'?'rf':'lf'],y=(f[3]+m*8)*D;va.set(f[0],f[1],f[2]).applyMatrix4(hi);va.x=va.x*m-HX;vb.set(Math.sin(y),.3,Math.cos(y)).applyQuaternion(hq);vb.x*=m;reach(j.hip,j.knee,2.05,1.95,va,vb,1);
    fq.copy(hq).multiply(tq.setFromEuler(eu.set(f[4]*D,f[3]*D,0,'YXZ')));if(m<0){fq.y*=-1;fq.z*=-1}j.ank.quaternion.copy(tq.copy(j.hip.quaternion).multiply(j.knee.quaternion).invert()).multiply(fq);
    const H=p[s=='R'?'rh':'lh'],E=p[s=='R'?'re':'le'];va.set(H[0],H[1]+br*.03,H[2]);reach(j.sho,j.elb,1.28,1.22,va,vb.set(...E),-1);
    if(j.pad){va.copy(dn).applyQuaternion(j.sho.quaternion);j.pad.quaternion.identity().slerp(tq.setFromUnitVectors(dn,va),.5)}}
  if(dt>.0005)cloth(dt,t);
}
function cloth(dt,t){
  root.updateMatrixWorld(true);const h=Math.min(dt,.03),bk=v3(0,0,-1).transformDirection(root.matrixWorld);
  for(const r of ribs){const A=head.localToWorld(va.set(r.s*.09,.82,-.62)),L=r.seg.map(q=>q.p).concat(r.tip),O=r.seg.map(q=>q.o).concat(r.tipo);
    if(!r.live||A.distanceTo(L[0])>4){L.forEach((q,i)=>{q.copy(A).addScaledVector(bk,i*.1);q.y-=i*RL*.9;O[i].copy(q)});r.live=1}
    for(let i=1;i<L.length;i++){vc.copy(L[i]).sub(O[i]).multiplyScalar(calm?.5:.965);O[i].copy(L[i]);L[i].add(vc);L[i].y-=15*h*h;L[i].addScaledVector(bk,(2.6+Math.sin(t*3.1+i*.7+r.s)*2.2)*h*h);L[i].z+=Math.sin(t*2.3+i*.9+r.s*2)*1.2*h*h}
    for(let k=0;k<6;k++){L[0].copy(A);for(let i=1;i<L.length;i++){vb.copy(L[i]).sub(L[i-1]);const d=vb.length()||.001,e=(d-RL)/d;if(i===1)L[i].addScaledVector(vb,-e);else{L[i].addScaledVector(vb,-e*.5);L[i-1].addScaledVector(vb,e*.5)}if(L[i].y<.05)L[i].y=.05}}
    r.seg.forEach((q,i)=>{const a=root.worldToLocal(va.copy(L[i])),b=root.worldToLocal(vb.copy(L[i+1]));by.copy(b).sub(a).normalize();bx.set(1,0,0).addScaledVector(by,-by.x);if(bx.lengthSq()<.02)bx.set(0,0,1);bx.normalize();bz.crossVectors(bx,by);q.g.position.copy(a);q.g.quaternion.setFromRotationMatrix(bm.makeBasis(bx,by,bz))})}
}
const am=[[.06,.03,.005],[1.1,.5,.12]],trails={P:new Trail(scene,...tips.Rp,...am),E:new Trail(scene,...tips.Re,...am),N:new Trail(scene,...tips.Rn,...am),F:new Trail(scene,...tips.Rf,...am),K:new Trail(scene,...tips.Lf,...am)};
const rig=player({clips,guard,arc:['rh','lh'],apply,event:e=>EV[e](),trails});
rig.clips=clips;rig.g=g;rig.stand=stand;rig.at={r:()=>W(J.R.wri),l:()=>W(J.L.wri),f:()=>W(J.R.ank)};rig.root=root;rig.col=col;rig.mats=M;rig.chest=()=>torso.localToWorld(v3(0,1.2,.5));rig.flip=sk.flip;rig.air=()=>{};rig.head=()=>W(head);rig.show=v=>{root.visible=v;for(const o of sk.meshes)o.visible=v;if(!v)for(const k in trails){const q=trails[k];q.h.length=0;q.live=false;q.m.visible=false}};
rig.stats={name:'คชา',walk:8,back:6.4,jump:23.5,jumps:1,glide:0,dash:27,parry:.17};
/* same fields as Veha's moves */
rig.moves={
  L1:{hit:[{a:.09,b:.19,x:[-.5,4.1],y:[0,7],d:5,st:.4,kb:3}],lu:[[0,.16,13]],can:.17,next:'L2'},
  L2:{hit:[{a:.08,b:.2,x:[-.5,3.7],y:[0,7],d:5,st:.44,kb:3}],lu:[[0,.18,14]],can:.19,next:'L3'},
  L3:{hit:[{a:.14,b:.29,x:[-.5,5],y:[0,7],d:9,st:.55,kb:21,up:8}],lu:[[.05,.22,9]]},
  T:{hit:[{a:.1,b:.24,x:[-.5,4],y:[0,9],d:8,st:.5,kb:2.4,up:22}],lu:[[0,.18,11]]},
  G:{hit:[{a:.09,b:.2,x:[-.5,3.9],y:[0,6],d:15,st:.5,kb:12,thr:1}],lu:[[0,.14,16]]},
  A2:{hit:[{a:.08,b:.26,x:[-1,4.6],y:[-3,7],d:7,st:.45,kb:3,up:12}],air:1},
  A3:{hit:[{a:.1,b:.32,x:[-1,4],y:[-5,6],d:11,st:.5,kb:5,sp:1}],air:1},
  A:{hit:[{a:.09,b:.4,x:[-.8,3.8],y:[-3,7],d:7,st:.48,kb:3,up:12}],air:1},
  H:{hit:[{a:.27,b:.46,x:[-1,5.2],y:[0,8],d:12,st:.6,kb:15,up:9}],lu:[[.04,.36,10]]},
  S:{hit:[{a:.22,b:.36,x:[-.5,4.2],y:[0,8],d:8,st:.6,kb:5,up:15},{a:.24,b:.42,line:16,x:[3.4,0],y:[0,3.4],d:7,st:.55,kb:6,up:13,far:1}],lu:[[.02,.28,12]],cost:35},
  U:{hit:[{a:.2,b:.32,x:[-.5,4.4],y:[0,7],d:6,st:.75,kb:2.4},{a:.42,b:.54,x:[-.5,4.8],y:[0,7],d:5,st:.75,kb:2.4},{a:.63,b:.75,x:[-.5,5],y:[0,7],d:5,st:.75,kb:2.4},{a:.94,b:1.08,x:[-.8,5.4],y:[0,9],d:11,st:.8,kb:14,up:14,chip:.3}],lu:[[0,.2,21],[.3,.8,5],[.8,1.05,12]],cost:100}
};
return rig;
}
