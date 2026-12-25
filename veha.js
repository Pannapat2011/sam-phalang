// Veha: winged raptor armour, energy blades and feather storm.
import {T,D,lerp,clamp,v3,calm,rng,toCreasedNormals,tuv,add,grp,surf,plate,off,quill,spike,cyl,ridge,body as coreBody,skin,reach,key,player,Trail} from './core.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export function makeVeha(scene,fx){
const {rnd,rr}=rng(11),root=new T.Group();scene.add(root);
const TS=512,cv=()=>{const c=document.createElement('canvas');c.width=TS*4;c.height=TS*2;return c.getContext('2d')},cC=cv(),cH=cv(),cR=cv();
cC.fillStyle='#fff';cH.fillStyle='#999';cR.fillStyle='#999';for(const c of[cC,cH,cR])c.fillRect(0,0,TS*4,TS*2);
function tile(n,fn){
  const all=[cC,cH,cR];for(const c of all){c.save();c.beginPath();c.rect(n%4*TS,(n>>2)*TS,TS,TS);c.clip();c.translate(n%4*TS,(n>>2)*TS);c.scale(TS/100,TS/100);c.lineJoin='miter'}
  for(let i=0;i<70;i++){const x=rnd()*100,y=rnd()*100,r=4+rnd()*20,g=cR.createRadialGradient(x,y,0,x,y,r),v=rnd()>.5?'255,255,255':'40,40,40';g.addColorStop(0,`rgba(${v},.22)`);g.addColorStop(1,`rgba(${v},0)`);cR.fillStyle=g;cR.fillRect(0,0,100,100)}
  const line=(p,w=1,close)=>{for(const[c,s,k]of[[cC,'rgba(8,18,24,.82)',1],[cH,'#111',1.25],[cR,'#eee',1.6]]){c.strokeStyle=s;c.lineWidth=w*k;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath();c.stroke()}
    cC.strokeStyle='rgba(255,255,255,.5)';cC.lineWidth=w*.4;cC.save();cC.translate(w*.7,w*.7);cC.beginPath();p.forEach((q,i)=>i?cC.lineTo(...q):cC.moveTo(...q));if(close)cC.closePath();cC.stroke();cC.restore()};
  const riv=(x,y,r=1.5)=>{for(const[c,s,k]of[[cC,'rgba(8,18,24,.75)',1.35],[cC,'#c8d0d2',1],[cH,'#222',1.4],[cH,'#fff',1]]){c.fillStyle=s;c.beginPath();c.arc(x,y,r*k,0,7);c.fill()}};
  const slot=(x,y,w,h)=>{for(const[c,s]of[[cC,'#0a1216'],[cH,'#000'],[cR,'#fff']]){c.fillStyle=s;c.beginPath();c.moveTo(x+h*.6,y);c.lineTo(x+w,y);c.lineTo(x+w-h*.6,y+h);c.lineTo(x,y+h);c.fill()}};
  const shade=(p,a)=>{cC.fillStyle=`rgba(10,24,30,${a})`;cC.beginPath();p.forEach((q,i)=>i?cC.lineTo(...q):cC.moveTo(...q));cC.fill()};
  fn({line,riv,slot,shade});
  for(let i=0;i<26;i++){const e=i%4,q=rnd()*100,o=rnd()*5,l=1+rnd()*6;cC.strokeStyle=`rgba(${rnd()>.4?'20,32,38':'255,255,255'},${.15+rnd()*.35})`;cC.lineWidth=.25+rnd()*.5;cC.beginPath();const a=e<2?[q,e?100-o:o]:[e==2?o:100-o,q];cC.moveTo(...a);cC.lineTo(a[0]+(rnd()-.5)*l,a[1]+(rnd()-.5)*l);cC.stroke()}
  for(const c of all)c.restore();
}
tile(0,o=>{o.shade([[60,10],[90,10],[90,46],[74,46]],.16);o.line([[22,10],[78,10],[90,22],[90,78],[78,90],[22,90],[10,78],[10,22]],1,1);o.line([[60,10],[74,46],[90,46]]);o.line([[10,62],[34,62],[44,74],[44,90]]);o.riv(18,18);o.riv(82,84);o.riv(18,82);o.riv(82,18);o.slot(16,67,20,3);o.slot(16,73,20,3)});
tile(1,o=>{o.shade([[34,8],[66,8],[58,40],[42,40]],.18);o.line([[8,12],[92,12]],.8);o.line([[34,12],[42,42],[42,70],[30,92]]);o.line([[66,12],[58,42],[58,70],[70,92]]);o.line([[8,56],[42,56]]);o.line([[58,56],[92,56]]);for(const y of[64,70,76]){o.slot(12,y,18,3);o.slot(70,y,18,3)}for(const x of[14,86]){o.riv(x,20);o.riv(x,48)}});
tile(2,o=>{o.shade([[50,58],[90,30],[90,48],[50,76],[10,48],[10,30]],.2);o.line([[10,30],[50,58],[90,30]]);o.line([[10,48],[50,76],[90,48]]);o.line([[50,76],[50,96]]);o.line([[50,6],[50,58]],.7);o.line([[8,8],[92,8],[92,92],[8,92]],.7,1);for(const x of[16,84]){o.riv(x,16);o.riv(x,84);o.riv(x,64,1.1)}});
tile(3,o=>{o.shade([[10,66],[50,66],[50,90],[10,90]],.22);o.line([[10,10],[70,10],[90,30],[90,90],[10,90]],1,1);o.line([[90,44],[62,44],[50,56],[50,90]]);o.line([[10,66],[50,66]]);o.line([[18,18],[46,18],[46,40],[18,40]],.7,1);for(const[x,y]of[[21,21],[43,21],[21,37],[43,37],[82,84],[56,84]])o.riv(x,y,1.2);for(let i=0;i<5;i++)o.slot(15+i*6,74,4,9)});
tile(4,o=>{o.shade([[50,96],[30,4],[70,4]],.13);o.line([[30,4],[46,80],[46,96]]);o.line([[70,4],[54,80],[54,96]]);o.line([[6,24],[33,24]]);o.line([[67,24],[94,24]]);o.line([[6,70],[24,70],[40,54]]);o.line([[94,70],[76,70],[60,54]]);for(const y of[32,38,44]){o.slot(11,y,14,3);o.slot(75,y,14,3)}for(const x of[12,88]){o.riv(x,14);o.riv(x,80)}});
tile(5,o=>{for(let i=0;i<9;i++)o.slot(12,8+i*10,76,4.5);for(const x of[6,94])for(let i=0;i<5;i++)o.riv(x,12+i*19,1.2)});
tile(6,o=>{o.shade([[0,50],[100,50],[100,100],[0,100]],.1);o.line([[0,46],[100,46]],.6);o.line([[0,54],[100,54]],.6);for(let i=0;i<9;i++){const x=6+i*11;o.line([[x,54],[x+9,100]],.7);o.line([[x,46],[x+9,0]],.7)}for(let i=0;i<4;i++)o.riv(9+i*22,50,1.3)});
tile(7,()=>{});
const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const mapC=tex(cC,1),mapH=tex(cH),mapR=tex(cR);
const weave=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,64,64);
  for(let i=0;i<4;i++){x.fillStyle='#ccc';x.fillRect(0,i*16,64,8);x.fillStyle='#222';x.fillRect(0,i*16+11,64,4);x.fillRect(i*16+(i%2)*4,i*16,2,8)}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,5);t.anisotropy=4;return t})();
const eye=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#0b2a20';x.fillRect(0,0,256,64);const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#000');g.addColorStop(.3,'#5f9');g.addColorStop(.5,'#fff');g.addColorStop(.7,'#5f9');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,256,64);
  const h=x.createLinearGradient(0,0,256,0);h.addColorStop(0,'rgba(0,0,0,.9)');h.addColorStop(.25,'rgba(0,0,0,0)');h.addColorStop(.75,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,.9)');x.fillStyle=h;x.fillRect(0,0,256,64);return new T.CanvasTexture(c)})();
const plateMat=(color,metalness,roughness,cc,b=3)=>{const m=new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:cc,clearcoatRoughness:.18,map:mapC,bumpMap:mapH,bumpScale:b,roughnessMap:mapR,side:T.DoubleSide});m.userData.atlas=1;return m};
const M={
  pearl:plateMat('#cdd5d5',.35,.6,.7), petrol:plateMat('#0a4657',.8,.55,.8), gun:plateMat('#39454c',.95,.62,.2), steel:plateMat('#93a2a8',1,.52,0),
  suit:new T.MeshStandardMaterial({color:'#10161b',metalness:.4,roughness:.6,bumpMap:weave,bumpScale:2.5,side:T.DoubleSide}),
  dark:new T.MeshStandardMaterial({color:'#080c0f',metalness:.7,roughness:.42,side:T.DoubleSide}),
  glow:new T.MeshStandardMaterial({color:'#0a2a22',emissive:'#2fffae',emissiveIntensity:2.3,roughness:.3,side:T.DoubleSide}),
  visor:new T.MeshPhysicalMaterial({color:'#04120f',emissive:'#4dffbe',emissiveMap:eye,emissiveIntensity:3,roughness:.08,clearcoat:1,side:T.DoubleSide}),
  blade:new T.MeshBasicMaterial({color:new T.Color('#b9ffe4').multiplyScalar(1.7),side:T.DoubleSide}),
  halo:new T.MeshBasicMaterial({color:'#1fe89c',transparent:true,opacity:.38,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
};
const body=(p,S,m=M.suit,...a)=>coreBody(p,S,m,...a);
const duo=(p,S,m,a0,a1,y0,y1,th=.09,o={},b=M.gun)=>{plate(p,S,b,off(a0,-(o.g??4)),off(a1,o.g??4),off(y0,-.035),off(y1,.035),th*.55,{f:o.f,t:7});plate(p,S,m,a0,a1,y0,y1,th,o)};
const slats=(p,S,a0,a1,y0,y1,n,m=M.gun,th=.07)=>{for(let i=0;i<n;i++){const h=(y1-y0)/n;plate(p,S,m,a0,a1,[y0+i*h,y0+i*h+h*.35],[y0+(i+.62)*h,y0+(i+.97)*h],th,{t:7,bev:.015})}};
function rod(p,a,b,r,m){a=v3(...a);b=v3(...b);const o=cyl(p,r,r,a.distanceTo(b),m,0,0,0,14);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(v3(0,1,0),b.clone().sub(a).normalize());return o}
const piston=(p,a,b,r=.05)=>{const m=a.map((q,i)=>lerp(q,b[i],.55));rod(p,a,m,r,M.gun);rod(p,a.map((q,i)=>lerp(q,b[i],.4)),a.map((q,i)=>lerp(q,b[i],.5)),r*1.35,M.steel);rod(p,m,b,r*.55,M.steel)};
const cable=(p,pts,r=.035,m=M.dark)=>add(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>v3(...q))),18,r,8),m);
const bolt=(p,S,a,y,h,r=.03)=>{const n=S.n(a*D,y),o=cyl(p,r*.8,r,.04,M.steel,0,0,0,6);o.position.copy(S(a*D,y)).addScaledVector(n,h);o.quaternion.setFromUnitVectors(v3(0,1,0),n)};
const hub=(p,x,y,z,r,w,glow)=>{const g=grp(p,x,y,z);g.rotation.z=-Math.PI/2;cyl(g,r,r*1.08,w,M.gun,0,0,0,12);cyl(g,r*.72,r*.82,w+.07,M.petrol,0,0,0,12);if(glow){const t=add(g,new T.TorusGeometry(r*.56,.014,6,28),M.glow,false);t.rotation.x=Math.PI/2;t.position.y=w/2+.04}cyl(g,r*.3,r*.36,w+.12,M.steel,0,0,0,6);for(let i=0;i<6;i++){const a=i*Math.PI/3;cyl(g,.018,.018,w+.03,M.steel,Math.sin(a)*r*.88,0,Math.cos(a)*r*.88,6)}return g};
/* ---------- the hero ---------- */
const hero=grp(root),hips=grp(hero,0,4.2),torso=grp(hips,0,.42),head=grp(torso,0,2.42,.05),J={L:{},R:{}};
{ // torso
  const S=surf([[-.2,.54,.39,.41,2.6],[.25,.52,.37,.39,2.6],[.7,.72,.49,.47,2.6],[1.2,1.0,.63,.56,2.7],[1.6,1.1,.64,.61,2.8],[1.9,.97,.5,.54,2.6],[2.12,.6,.35,.42],[2.34,.3,.26,.3]]);
  body(torso,S);
  duo(torso,S,M.petrol,[-3,-8,-14,-19,-12],[3,8,14,19,12],[.6,.5,.6],[1.96,2.06,1.96],.13,{f:ridge(.15),t:4,g:5});
  plate(torso,S,M.glow,[-.5,-1.1,-.3],[.5,1.1,.3],1.2,1.72,.292,{bev:.006});
  for(const k of[1,-1]){const g=grp(torso);g.scale.x=k;
    duo(g,S,M.pearl,[27,25],[90,72],[1.44,1.36,1.52],[1.99,2.03,1.93],.14,{f:(s,t)=>.05*(1-s)*(1-t),t:0});
    duo(g,S,M.pearl,[17,26],[62,86],[.98,.94,1.16],[1.33,1.25,1.42],.1,{f:(s,t)=>.06*(1-s)*t,t:3});
    plate(g,S,M.petrol,[34,38],[60,66],[1.5,1.46],[1.8,1.78],.18,{t:2});
    plate(g,S,M.glow,[8,11,16,22],[11,14,19,25],.68,1.86,.05,{bev:.01});
    slats(g,S,42,88,.72,1.0,3,M.gun,.07);
    for(let i=0;i<4;i++){const y=-.17+i*.195;plate(g,S,i%2?M.gun:M.petrol,2.5,[30-i,35-i],[y-.05,y+.03],[y+.1,y+.18],.1,{f:s=>.045*(1-s),t:7,bev:.025})}
    duo(g,S,M.pearl,[44,40,60],[94,98,100],[-.06,.1],[.6,.86],.09,{f:ridge(.05),t:0});
    plate(g,S,M.petrol,[56,56],[84,88],[.14,.2],[.44,.56],.14,{t:7});
    duo(g,S,M.petrol,[90,92],[124,128],[1.02,1.1],[1.76,1.7],.08);
    duo(g,S,M.pearl,[132,132],[168,168],[1.0,.8],[2.0,2.04],.1,{t:3});
    slats(g,S,[112,126],168,.06,.8,5,M.gun,.06);
    duo(g,S,M.pearl,[30,42],[150,140],[1.99,1.96,1.99],[2.12,2.15,2.12],.1,{t:7,g:2});
    piston(g,[.5,-.16,-.3],[.66,.72,-.4],.055);piston(g,[.42,-.16,-.38],[.5,.72,-.48],.045);
    cable(g,[[.2,2.12,.2],[.3,2.3,.24],[.24,2.52,.2],[.16,2.62,.12]],.04);cable(g,[[.3,2.1,.05],[.38,2.3,.06],[.28,2.55,.04]],.045,M.gun);
    for(const[a,y,h]of[[32,1.92,.14],[80,1.86,.14],[78,1.58,.14],[58,1.24,.1],[24,1.06,.12],[50,.72,.09],[88,.66,.09]])bolt(g,S,a,y,h);
    const C=surf([[2.0,.54,.44,.48],[2.2,.48,.42,.48],[2.66,.56,.46,.62]]);
    duo(g,C,M.petrol,[24,36],[174,174],2.04,[2.2,2.42,2.62,2.66],.07,{t:4});plate(g,C,M.glow,[40,44],[150,150],[2.12,2.2],[2.15,2.23],.085,{bev:.008});
  }
  for(let i=0;i<7;i++){plate(torso,S,i%2?M.gun:M.steel,170,190,[-.14+i*.29,-.18+i*.29,-.14+i*.29],.1+i*.29,.12,{t:7});}
}
{ // helmet: raptor mask
  const S=surf([[-.06,.13,.3,.16,2.2,.04],[.1,.25,.44,.32,2.3],[.32,.35,.5,.45,2.3],[.6,.39,.5,.52,2.3],[.84,.34,.41,.47,2.2],[1.0,.21,.27,.32,2.1],[1.08,.03,.05,.06,2,-.02]]);
  body(head,S,M.dark);
  plate(head,S,M.visor,-78,78,[.665,.62,.54,.44,.345,.44,.54,.62,.665],[.72,.7,.64,.555,.46,.555,.64,.7,.72],.035,{bev:.008});
  duo(head,S,M.petrol,[-4,-9,-11,-6],[4,9,11,6],[.52,.43,.52],1.03,.13,{f:ridge(.09),t:4});
  duo(head,S,M.petrol,[-8,-12,-4],[8,12,4],[.24,.14,.24],[.4,.32,.4],.1,{f:ridge(.13),t:7},M.gun);
  duo(head,S,M.gun,[-17,-13,-6],[17,13,6],[.02,-.1,.02],[.17,.08,.17],.11,{f:ridge(.13),t:7});
  for(const k of[1,-1]){const g=grp(head);g.scale.x=k;
    duo(g,S,M.pearl,[9,12,13],[86,82,54],[.5,.61,.71,.77],[1.0,1.01],.09,{f:(s,t)=>.075*(1-t),t:0,g:2});
    plate(g,S,M.petrol,[24,26],[52,44],[.74,.8],.95,.17,{t:7});
    duo(g,S,M.pearl,[15,19,16],[66,78,92],[-.03,.07,.17],[.29,.44,.57],.085,{f:(s,t)=>.07*(1-s)*(1-t*.6),t:7,g:2});
    for(let i=0;i<3;i++)plate(g,S,M.dark,25+i*13,34+i*13,[.07+i*.045,.09+i*.045],[.2+i*.055,.24+i*.055],.165,{bev:.012});
    duo(g,S,M.pearl,[94,92,70],[172,172,172],[.12,.2],.98,.06,{t:3});plate(g,S,M.petrol,[104,102],[164,164],[.3,.36],.62,.11,{t:5});
    const hb=hub(g,.44,.46,-.04,.15,.1,1);hb.rotation.y=.1;
    const fg=quill(g,spike(.26,.05,.05),.03,M.steel,1);fg.position.set(.13,.1,.5);fg.rotation.x=1.35;
    [[.1,1.25,.62,.02],[-.02,1.12,.44,-.05],[-.13,.92,.26,-.11],[-.22,.66,.08,-.15]].forEach(([y,l,r,z],i)=>{const f=quill(g,spike(l,.1,.12),.035,i%2?M.petrol:M.pearl,-1);f.position.set(.45,.55+y,z+.08);f.rotation.set(r,.2+.05*i,0,'YXZ')});
  }
  [[.34,.93,1.45,.13,.42],[.12,1.02,1.15,.11,.2],[-.16,.98,.9,.1,-.05]].forEach(([z,y,l,w,r],i)=>{const f=quill(head,spike(l,w,.16),.05,i==1?M.pearl:M.petrol,-1);f.position.set(0,y,z);f.rotation.x=r});
}
{ // hips
  const S=surf([[-.55,.2,.24,.28],[-.35,.46,.38,.44],[-.05,.68,.46,.52],[.2,.64,.43,.47],[.38,.55,.39,.41]]);body(hips,S);
  duo(hips,S,M.petrol,[-5,-12,-20],[5,12,20],[-.5,-.6,-.5],[.24,.16,.24],.13,{f:ridge(.09),t:2});plate(hips,S,M.pearl,[-4,-12],[4,12],[-.16,-.24,-.16],[.2,.26,.2],.2,{f:ridge(.08),t:7});
  for(const k of[1,-1]){const g=grp(hips);g.scale.x=k;
    slats(g,S,25,172,.09,.34,2,M.gun,.09);for(const a of[34,58,82,110,140])bolt(g,S,a,.215,.09,.026);
    duo(g,S,M.pearl,[30,28],[78,60],[-.3,-.16,.0],[.04,.06],.08,{t:7});duo(g,S,M.petrol,[112,100],[172,172],[-.2,-.36],[.06,.06],.09,{t:3});
    const H=surf([[-1.0,.54,.5,.5],[-.3,.52,.52,.52],[.16,.36,.4,.42]]),q=J[k>0?'R':'L'].tas=grp(g,.42,.04);
    duo(q,H,M.petrol,[58,46,46],[122,134,134],[-.78,-1.06,-.78],[-.2,-.16,-.2],.04,{f:ridge(.05),t:2});duo(q,H,M.pearl,[62,50,48],[118,130,132],[-.44,-.66,-.44],[.12,.17,.12],.1,{f:ridge(.06),t:0});
    plate(q,H,M.glow,[87,88.5],[93,91.5],-.6,-.08,.175,{bev:.008});
  }
}
function leg(k){
  const root=grp(hips);root.scale.x=k;const j=J[k>0?'R':'L'],th=j.hip=grp(root,.4,0),sh=j.knee=grp(th,0,-2.05),ft=j.ank=grp(sh,0,-1.95);
  const A=surf([[.2,.32,.38,.4],[-.3,.41,.46,.46],[-.9,.39,.44,.42],[-1.5,.3,.35,.32],[-2.1,.25,.27,.26]]);body(th,A);
  duo(th,A,M.pearl,[-46,-50,-40],[52,60,66],[-1.0,-1.14,-1.0],[-.38,-.26,-.12],.1,{f:ridge(.06),t:0});
  duo(th,A,M.pearl,[-34,-44,-46],[36,46,52],[-1.6,-1.8,-1.6],[-1.08,-1.22,-1.08],.08,{f:ridge(.07),t:7});
  duo(th,A,M.petrol,[68,78],[126,134],[-1.5,-1.64,-1.36],-.5,.09,{t:4});slats(th,A,78,116,-1.2,-.72,4,M.gun,.13);
  duo(th,A,M.gun,142,218,-1.5,-.5,.06,{t:5});plate(th,A,M.glow,[60,68],[63,71],-1.5,-.55,.05,{bev:.008});piston(th,[.16,-1.3,-.3],[.16,-2.0,-.3],.05);piston(th,[-.16,-1.3,-.3],[-.16,-2.0,-.3],.05);
  for(const[a,y,h]of[[-38,-.5,.1],[48,-.36,.1],[-30,-1.0,.1],[36,-1.5,.08],[-26,-1.5,.08]])bolt(th,A,a,y,h);
  hub(sh,.27,0,-.02,.2,.1,1);hub(sh,-.27,0,-.02,.18,.08).rotation.z=Math.PI/2;
  const B=surf([[.14,.24,.27,.25],[-.35,.3,.31,.38],[-.8,.32,.31,.43],[-1.3,.25,.27,.31],[-1.7,.19,.22,.22],[-2.02,.19,.24,.21]]);body(sh,B);
  const K=surf([[-.42,.29,.34,.3],[0,.32,.4,.3],[.4,.25,.32,.3]]);
  duo(sh,K,M.petrol,[-16,-46,-20],[16,46,20],[-.32,-.46,-.32],[.32,.46,.32],.08,{f:ridge(.12),t:2});
  const ks=quill(sh,spike(.6,.11,.08),.06,M.steel,1);ks.position.set(0,.22,.42);ks.rotation.x=-1.05;
  duo(sh,B,M.pearl,[-46,-50,-56],[46,50,56],[-1.2,-1.36,-1.2],[-.4,-.56,-.4],.15,{f:ridge(.13),t:4});duo(sh,B,M.pearl,[-58,-48],[58,48],[-1.9,-1.84,-1.9],[-1.24,-1.42,-1.24],.12,{f:ridge(.1),t:7});
  plate(sh,B,M.petrol,[-16,-22,-10],[16,22,10],[-1.02,-1.14,-1.02],[-.62,-.72,-.62],.24,{f:ridge(.1),t:7});
  duo(sh,B,M.pearl,[66,62],[148,160],[-1.5,-1.66],[-.36,-.22],.12,{f:ridge(.06),t:3});duo(sh,B,M.petrol,[-160,-148],[-62,-66],-1.55,-.3,.1,{t:1});slats(sh,B,84,132,-1.2,-.66,4,M.gun,.19);
  plate(sh,B,M.glow,57,60,-1.5,-.5,.08,{bev:.008});duo(sh,B,M.gun,68,292,-1.92,-1.7,.09,{t:7});
  for(const[a,y,h]of[[-38,-.56,.15],[38,-.56,.15],[-34,-1.7,.12],[34,-1.7,.12],[74,-.5,.12],[140,-.5,.12],[80,-1.44,.12]])bolt(sh,B,a,y,h);
  const n=grp(sh,0,-.98,-.52);n.rotation.x=.12;cyl(n,.15,.12,.6,M.petrol,0,0,0,12);cyl(n,.165,.165,.07,M.steel,0,.14,0,12);cyl(n,.165,.165,.05,M.steel,0,-.08,0,12);cyl(n,.12,.18,.22,M.gun,0,-.4,0,16,true);
  const c=add(n,new T.CircleGeometry(.12,20),M.glow,false);c.rotation.x=Math.PI/2;c.position.y=-.34;j.jet=grp(n,0,-.45);
  [[.17,1.05,1.0,M.pearl],[.24,.78,.72,M.petrol],[-.17,.8,.9,M.petrol]].forEach(([x,l,r,m])=>{const f=quill(sh,spike(l,.11,.14),.035,m,-1);f.position.set(x,-1.5,-.2);f.rotation.set(r,x*1.2,0,'YXZ')});
  const Fo=surf([[-.36,.13,.26,.12,3],[-.2,.2,.27,.3,3],[.05,.23,.27,.34,3],[.35,.25,.27,.18,3],[.62,.22,.27,.04,3],[.8,.1,.26,-.08,3]]);
  const b=grp(ft);b.rotation.x=Math.PI/2;body(b,Fo,M.dark);
  duo(b,Fo,M.pearl,[106,100,96],[254,260,264],.4,.72,.06,{f:ridge(.05),t:7});duo(b,Fo,M.petrol,102,258,.14,.36,.08,{f:ridge(.06),t:7});duo(b,Fo,M.pearl,[92,98],[268,262],-.33,.06,.07,{t:7});
  for(const x of[-.15,0,.15]){const f=quill(ft,[[0,-.12,0,.1],[.16,-.1,.03,.13],[.34,-.12,-.03,.05],[.5,-.24,-.24,-.24]],.075,M.steel,1);f.position.set(x,-.1,.62-Math.abs(x)*.5);f.rotation.y=x*1.3}
  const sp=quill(ft,[[0,-.09,0,.09],[.14,-.07,.02,.09],[.34,-.18,-.18,-.18]],.06,M.steel,-1);sp.position.set(0,-.08,-.3);
}
const tips={};
function arm(k){
  const root=grp(torso);root.scale.x=k;const s=k>0?'R':'L',j=J[s],up=j.sho=grp(root,1.22,1.62),fo=j.elb=grp(up,0,-1.28),ha=j.wri=grp(fo,0,-1.22);
  add(up,new T.SphereGeometry(.33,24,16),M.suit);
  const A=surf([[.1,.25,.28,.28],[-.25,.29,.32,.32],[-.65,.28,.31,.3],[-1.05,.21,.23,.22],[-1.32,.19,.21,.2]]);body(up,A);
  duo(up,A,M.petrol,[14,24],[156,146],[-1.0,-1.1,-1.0],-.4,.08,{f:ridge(.05),t:2});duo(up,A,M.pearl,[-84,-74],[-8,2],[-.98,-1.04],-.5,.07,{t:7});piston(up,[.1,-.5,-.3],[.08,-1.2,-.26],.05);piston(up,[-.1,-.5,-.3],[-.08,-1.2,-.26],.05);
  hub(fo,.2,0,0,.19,.1,1);hub(fo,-.2,0,0,.17,.08).rotation.z=Math.PI/2;
  const es=quill(fo,spike(.62,.12,.1),.06,M.steel,-1);es.position.set(0,.02,-.16);es.rotation.x=.55;
  const B=surf([[.14,.2,.22,.21],[-.28,.28,.29,.31],[-.65,.26,.27,.28],[-1.05,.19,.21,.2],[-1.26,.16,.18,.17]]);body(fo,B);
  duo(fo,B,M.pearl,[22,12],[158,170],[-1.14,-1.22,-1.14],[-.16,-.02,-.16],.11,{f:ridge(.08),t:3});duo(fo,B,M.petrol,[-150,-156],[-14,-18],-1.14,-.28,.09,{t:0});
  duo(fo,B,M.pearl,[-6,-8],[14,6],-1.1,-.3,.06,{t:7,g:1});plate(fo,B,M.glow,14,17,-1.05,-.34,.09,{bev:.008});for(let i=0;i<2;i++)plate(fo,B,M.gun,-180,180,-1.26+i*.07,-1.21+i*.07,.1,{t:7,bev:.01});
  for(const[a,y,h]of[[44,-.3,.11],[136,-.3,.11],[52,-1.04,.11],[128,-1.04,.11],[-60,-.4,.09],[-110,-1.0,.09]])bolt(fo,B,a,y,h,.026);
  [[.02,1.15,1.12],[-.22,.92,1.02],[-.44,.7,.92]].forEach(([y,l,r],i)=>{const f=quill(fo,spike(l,.1,.16),.032,i%2?M.petrol:M.pearl,-1);f.position.set(.2+i*.05,-.5+y,-.16);f.rotation.set(r,-.2-i*.08,0,'YXZ')});
  // blade housing and energy blade
  const h=grp(fo,.4,-.62,0);const bx=add(h,new RoundedBoxGeometry(.13,.62,.24,2,.03),M.gun);bx.position.y=0;cyl(h,.05,.05,.7,M.steel,.05,0,.08,10);cyl(h,.05,.05,.7,M.steel,.05,0,-.08,10);const mo=add(h,new RoundedBoxGeometry(.15,.1,.28,2,.03),M.steel);mo.position.y=-.33;
  const bl=j.blade=grp(h,0,-.36);const e=[[0,-.07,0,.07],[.25,-.12,.02,.15],[1.3,-.1,.05,.17],[2.0,.02,.1,.15],[2.45,.16,.16,.16]],bg=quill(bl,e,.022,M.blade,1),ho=quill(bl,e.map(q=>[q[0]*1.03,q[1]*1.7-.02,q[2],q[3]*1.5+.03]),.05,M.halo,1);
  bg.rotation.x=ho.rotation.x=Math.PI/2;bg.castShadow=ho.castShadow=bg.receiveShadow=ho.receiveShadow=false;tips[s]=[grp(bl,0,-.35),grp(bl,0,-2.45,.16)];
  // pauldron
  const P=surf([[-.66,.4,.46,.46],[-.3,.48,.53,.53],[.05,.49,.53,.53],[.3,.37,.43,.43],[.44,.17,.21,.21],[.48,.03,.04,.04]]),pd=j.pad=grp(root,1.24,1.72);body(pd,P,M.dark);
  duo(pd,P,M.petrol,[14,-2],[166,182],[-.5,-.64,-.8,-.64,-.5],-.28,.04,{t:2});duo(pd,P,M.gun,[8,-10],[172,190],[-.28,-.38,-.52,-.38,-.28],-.06,.09,{t:7});
  duo(pd,P,M.pearl,[-20,-34],[200,214],[-.04,-.1,-.26,-.1,-.04],[.43,.455,.43],.15,{f:(s,t)=>.1*Math.max(0,1-Math.abs(s-.5)*4),t:4});
  duo(pd,P,M.petrol,[212,218],[328,322],[-.16,-.22,-.16],.42,.1,{t:7,g:2});plate(pd,P,M.glow,[34,32],[146,148],[-.13,-.19,-.33,-.19,-.13],[-.1,-.16,-.3,-.16,-.1],.175,{bev:.006});for(const a of[10,45,135,170])bolt(pd,P,a,.12,.15,.034);
  [[.12,1.15,.62,.1],[-.1,.98,.74,-.04],[-.3,.78,.84,-.16]].forEach(([z,l,r,y],i)=>{const f=quill(pd,spike(l,.12,.16),.045,i==1?M.petrol:M.pearl);f.position.set(.24,.24+y*.5,z);f.rotation.set(0,.5+i*.16,r,'YZX')});
  // clawed gauntlet
  const pm=add(ha,new RoundedBoxGeometry(.17,.36,.36,3,.05),M.dark);pm.position.y=-.2;const bk=add(ha,new RoundedBoxGeometry(.08,.32,.38,2,.025),M.pearl);bk.position.set(.1,-.2,0);const kn=add(ha,new RoundedBoxGeometry(.1,.09,.4,2,.025),M.petrol);kn.position.set(.11,-.36,0);
  for(let i=0;i<4;i++){let g=grp(ha,.04,-.38,.138-i*.092);g.rotation.z=-.25;for(let q=0;q<3;q++){const l=[.18,.15,.24][q];const f=q<2?add(g,new RoundedBoxGeometry(.095,l,.08,2,.025),q?M.gun:M.steel):cyl(g,.045,.004,l,M.steel,0,0,0,5);f.position.y=-l/2;g=grp(g,0,-l);g.rotation.z=[-1.05,-.95,0][q]}}
  let t=grp(ha,-.05,-.16,.19);t.rotation.set(-.5,0,-.5);for(const l of[.17,.22]){const f=l<.2?add(t,new RoundedBoxGeometry(.09,l,.09,2,.03),M.steel):cyl(t,.045,.004,l,M.steel,0,0,0,5);f.position.y=-l/2;t=grp(t,0,-l);t.rotation.set(.7,0,-.5)}
}
leg(1);leg(-1);arm(1);arm(-1);
const jets=[J.L.jet,J.R.jet],wings=[],bones=[hips,torso,head];
for(const s of'RL')bones.push(...['hip','knee','ank','sho','elb','wri','pad','tas','blade'].map(n=>J[s][n]));
{ // flight pack
  const pk=grp(torso,0,1.35,-.74),S=surf([[-.62,.2,.2,.14],[-.3,.36,.24,.22],[.2,.46,.24,.26],[.55,.36,.22,.2],[.7,.16,.16,.1]]);body(pk,S,M.dark);
  duo(pk,S,M.petrol,[168,154,152],[192,206,208],[-.5,-.6,-.5],[.6,.66,.6],.1,{f:ridge(.1),t:4});plate(pk,S,M.glow,[178,177],[182,183],-.3,.4,.24,{bev:.01});
  for(const k of[1,-1]){const g=grp(pk);g.scale.x=k;duo(g,S,M.pearl,[100,96],[148,140],[-.1,-.2],.54,.08,{t:3});slats(g,S,102,146,-.5,-.18,3,M.gun,.07);
    const n=grp(g,.3,-.55,-.12);n.rotation.z=.12;cyl(n,.15,.13,.5,M.gun,0,0,0,12);cyl(n,.17,.17,.07,M.steel,0,-.08,0,12);cyl(n,.13,.2,.26,M.petrol,0,-.35,0,16,true);const c=add(n,new T.CircleGeometry(.13,20),M.glow,false);c.rotation.x=Math.PI/2;c.position.y=-.28;jets.push(grp(n,0,-.42));}
}
function wing(k){
  const root=grp(torso);root.scale.x=k;const w=grp(root,.36,1.62,-.88),fs=[];
  const bar=(l,r)=>{const g=grp(w);const s=new T.Shape([[-.12,-r],[-.12,r],[l*.45,r*1.15],[l,r*.7],[l+.1,0],[l,-r*.7],[l*.4,-r*.9]].map(q=>new T.Vector2(...q)));
    for(const[z,q,m]of[[0,1,M.gun],[.075,.8,M.petrol],[-.075,.8,M.petrol]]){let e=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1});e.translate(0,0,-.045);e=toCreasedNormals(e,.3);const o=add(g,e,m);o.scale.set(z?.86:1,q,1);o.position.set(z?.05:0,0,z)}
    const gl=add(g,new T.BoxGeometry(l*.62,.022,.29),M.glow,false);gl.position.x=l*.5;for(const z of[.15,-.15]){rod(g,[.05,-r*.95,z*.6],[l*.9,-r*.95,z*.6],.035,M.steel);for(const x of[.12,l*.86]){const b=cyl(g,.035,.035,.05,M.steel,x,0,z*.95,6);b.rotation.x=Math.PI/2}}return g};
  const b1=bar(1.15,.15),b2=bar(1.25,.12),k0=grp(w),k1=grp(w);for(const[q,r]of[[k0,.22],[k1,.19]]){q.rotation.y=-Math.PI/2;hub(q,0,0,0,r,.3,1);const o=hub(q,-.02,0,0,r*.9,.3,1);o.rotation.z=Math.PI/2}
  const cg=grp(w),cl=quill(cg,spike(.75,.13,-.12),.06,M.steel);cl.rotation.z=1.25;
  const N=10;
  for(let i=0;i<N;i++){const u=i/(N-1),L=lerp(3.8,1.6,u**.85),g=grp(w),a=.185;
    quill(g,[[0,-.05,0,.05],[.1*L,-.12,0,.13],[.55*L,-a,0,a*.9],[.8*L,-a,-.02,a*.8],[.82*L,-.05,-.02,.02]],.05,M.pearl);
    quill(g,[[.7*L,-a*.7,-.01,a*.6],[.78*L,-a*1.22,-.015,a*1.05],[.88*L,-a*1.1,-.05,a*.75],[L,-.15,-.15,-.15]],.062,M.petrol);
    const s=add(g,new T.BoxGeometry(L*.4,.014,.092),M.glow,false);s.position.set(L*.42,0,0);
    fs.push({g,u,z:-.12-i*.04,s:lerp(1,.05,u),a:[lerp(-84,-98,u),lerp(14,-76,u)]})}
  for(let i=0;i<8;i++){const u=i/7,L=lerp(1.7,.9,u),g=grp(w);quill(g,spike(L,.17,-.05),.05,i%2?M.pearl:M.petrol);fs.push({g,u,z:.1+(7-i)*.018,s:lerp(.97,.1,u),a:[lerp(-80,-94,u),lerp(20,-64,u)]})}
  for(let i=0;i<7;i++){const u=i/6,L=lerp(.85,.55,u),g=grp(w);quill(g,spike(L,.14,-.03),.045,M.gun);fs.push({g,u,z:.27+(6-i)*.014,s:lerp(.93,.16,u),a:[lerp(-76,-90,u),lerp(24,-54,u)]})}
  wings.push({w,b1,b2,k1,cg,fs});bones.push(w,b1,b2,k1,cg,...fs.map(f=>f.g));
}
wing(1);wing(-1);
function setWings(f,sweep,raise,flap){
  for(const o of wings){const A=lerp(66,38,f)*D+raise+flap,B=lerp(8,14,f)*D+raise*1.2+flap*1.7,l1=1.15,l2=1.25,ex=Math.cos(A)*l1,ey=Math.sin(A)*l1;
    o.b1.rotation.z=A;o.b2.position.set(ex,ey,0);o.b2.rotation.z=B;o.k1.position.set(ex,ey,0);o.cg.position.set(ex,ey+.1,0);o.w.rotation.set(lerp(.1,0,f),lerp(.42,.26,f)+sweep,0);
    for(const q of o.fs){const t=q.s*(l1+l2),i=t<l1;q.g.position.set(i?Math.cos(A)*t:ex+Math.cos(B)*(t-l1),i?Math.sin(A)*t:ey+Math.sin(B)*(t-l1),q.z);q.g.rotation.z=lerp(q.a[0],q.a[1],f)*D+(raise*f+flap*2.2)*(1-q.u*.6)}}
}

const sk=skin(scene,root,bones);
const jetU={t:{value:0},p:{value:0}};
const jetMat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:jetU,
  vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying vec2 v;varying vec3 n,e;uniform float t,p;void main(){float r=abs(dot(normalize(n+vec3(1e-5)),e)),y=clamp(v.y,0.,1.);r=clamp(r,0.,1.);float f=pow(y,1.7)*pow(r,1.6)*(.85+.15*sin(y*38.+t*42.));gl_FragColor=vec4(mix(vec3(.1,.95,.6),vec3(1.,1.,.85),pow(y,5.)*r)*f*p*2.8,f*p);}'});
jets.forEach((j,i)=>{const L=i<2?1.6:2.3,g=new T.ConeGeometry(i<2?.16:.18,L,28,12,true);g.rotateX(Math.PI);g.translate(0,-L/2,0);const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setY(k,1-u.getY(k));add(j,g,jetMat,false).renderOrder=5});



/* ---------- poses ----------
   h hips position, hr/t/n rotation of hips, torso, head (degrees)
   rf lf foot [x,y,z,yaw,pitch]; rh lh hand from the shoulder [out,up,forward]; re le elbow direction
   w wings [open, sweep, raise]; x [turn, blades, jets] */
const guard={h:[-.05,3.3,-.05],hr:[10,32,0],t:[14,-8,0],n:[-14,-24,0],lf:[-.7,.28,1.55,-6,0],rf:[1.05,.28,-1.35,62,0],lh:[.75,-.45,1.55],le:[1,-.6,-.1],rh:[.95,.75,.35],re:[1,.1,-.9],w:[.62,.25,.2],x:[0,1,0]};
const g=o=>({...guard,...o});
const stand={h:[0,4.14,0],hr:[0,14,0],t:[-3,4,0],n:[4,-8,0],rf:[.82,.28,-.3,30,0],lf:[-.92,.28,.35,-10,0],rh:[.7,-2.2,.4],re:[.7,0,-1],lh:[.75,-2.15,.5],le:[.7,0,-1],w:[.12,.1,.1],x:[0,0,0]};
const airUp=g({h:[0,4.3,0],hr:[6,20,0],t:[6,-6,0],n:[-10,-12,0],lf:[-.6,1.5,-.7,-6,48],rf:[.7,2.4,.25,20,24],rh:[1.2,-1.5,-.5],re:[.6,0,-1],lh:[1.1,-1.2,.6],le:[.8,-.4,-.7],w:[1,-.05,-.1],x:[0,.7,.9]});
const lie=g({h:[0,.78,-.3],hr:[-86,8,0],t:[-4,10,0],n:[-8,20,0],lf:[-.75,.45,3.3,-14,-76],rf:[.8,.45,3.1,20,-70],rh:[2.0,-1.0,-.35],re:[.2,-1,-.3],lh:[1.9,-.7,-.3],le:[.2,-1,-.3],w:[.9,.35,.1],x:[0,0,0]});
const storm=(f,w,y=5.4)=>g({h:[0,y,-.1],hr:[-8,16,0],t:[-16,0,0],n:[14,-12,0],lf:[-.6,y-3.8,-.9,-8,55],rf:[.65,y-2.6,-.2,10,30],rh:[1.95,.2,.75],re:[0,-1,-.4],lh:[1.95,.2,.75],le:[0,-1,-.4],w:[1,f,w],x:[0,.6,1]});
const strikeR=g({h:[0,3.05,.5],hr:[14,4,0],t:[20,-44,0],n:[-18,30,0],lf:[-.7,.28,1.75,-6,0],rh:[-1.0,-.9,1.7],re:[1,-.2,-.2],lh:[-.75,.25,1.05],le:[.6,.3,.6],w:[.9,-.1,.1]});
const strikeL=g({h:[0,3.2,.55],hr:[8,-14,0],t:[10,-20,0],n:[-8,26,0],lf:[-.7,.28,1.75,-6,0],lh:[1.55,-.1,1.55],le:[.4,-1,-.4],rh:[.3,-.8,1.1],w:[.85,.2,.2]});
const cross=g({h:[0,2.85,.7],hr:[18,6,0],t:[28,-6,0],n:[-34,0,0],lf:[-.75,.28,1.95,-6,0],rf:[.95,.5,-1.6,30,36],rh:[-.55,-.95,1.85],re:[1,-.1,-.4],lh:[-.55,-1.15,1.7],le:[1,-.1,-.4],w:[1,-.25,-.05]});
const rise=g({h:[0,4.35,.5],hr:[-8,4,0],t:[-16,-10,0],n:[-14,0,0],rf:[.6,1.0,-.5,20,40],lf:[-.5,.28,1.2,-6,0],rh:[-.2,1.6,1.4],re:[1,-.3,.2],lh:[-.2,1.45,1.5],le:[1,-.3,.2],w:[1,-.1,-.3]});
const grab=g({h:[0,3.3,.6],hr:[16,10,0],t:[12,-8,0],n:[-20,0,0],lf:[-.7,.28,1.7,-6,0],rh:[-.3,.3,2.1],re:[1,-.4,0],lh:[-.3,.3,2.1],le:[1,-.4,0],x:[0,0,.4]}),toss=g({h:[0,3.7,-.2],hr:[-14,-30,0],t:[-12,-50,0],n:[0,44,0],rh:[.4,1.5,-.4],re:[1,0,-.4],lh:[-.9,1.5,.5],le:[1,0,.2],w:[1,.2,.2],x:[0,0,.6]});
const slump=s=>g({h:[s*.12,3.25,-.2],hr:[4,22,s*5],t:[18,0,s*7],n:[26,-10,-s*12],rh:[.4,-1.9,.5],re:[.6,0,-1],lh:[.4,-1.8,.7],le:[.6,0,-1],w:[.15,.2,-.2],x:[0,0,0]});
const clips={
  guard:[key(.22,guard)],stand:[key(.7,stand)],
  jump:[key(.09,g({h:[0,2.8,0],hr:[18,20,0],w:[.8,0,.5]})),key(.2,airUp,'o')],
  dash:[key(.1,g({h:[0,3.3,.4],hr:[30,10,0],t:[16,0,0],n:[-34,-6,0],lf:[-.6,1.2,-1.3,-6,50],rf:[.6,1.9,-.6,10,40],rh:[1.2,-1.2,-1.1],re:[.6,0,-1],lh:[1.2,-1.2,-1.1],le:[.6,0,-1],w:[.7,.9,.1],x:[0,1,1]}),'o')],
  block:[key(.09,g({h:[0,3.15,-.35],hr:[6,20,0],t:[10,-10,0],n:[-2,-10,0],lh:[-.55,.35,1.35],le:[1,-.5,.1],rh:[-.55,.15,1.5],re:[1,-.5,.1],w:[.62,-1.05,-.1]}),'o')],
  L1:[key(.09,g({h:[.1,3.2,-.3],hr:[8,48,0],t:[10,22,0],n:[-10,-62,0],rh:[1.25,.9,-.85],re:[.6,.5,-1],lh:[-.2,-.3,1.3],w:[.75,.5,.3]})),key(.1,strikeR,'o',{tr:'R',ev:'sw'}),key(.16,{...strikeR,rh:[-1.1,-1.05,1.55]}),key(.2,guard)],
  L2:[key(.07,{...strikeR,lh:[-.95,.45,1.0]}),key(.11,strikeL,'o',{tr:'L',ev:'sw'}),key(.16,{...strikeL,lh:[1.7,-.1,1.3]}),key(.2,guard)],
  L3:[key(.17,g({h:[0,3.9,.2],hr:[-6,6,0],t:[-16,0,0],n:[6,-6,0],lf:[-.75,.28,1.3,-6,0],rf:[1.0,.42,-1.1,40,18],rh:[.75,1.75,-.75],re:[1,.4,.3],lh:[.75,1.75,-.75],le:[1,.4,.3],w:[1,.45,.4]})),key(.12,cross,'o',{tr:'RL',ev:'sw2'}),key(.24,{...cross,h:[0,2.8,.72]}),key(.26,guard)],
  A:[key(.09,{...airUp,rh:[.75,1.75,-.6],re:[1,.4,.3],lh:[.75,1.75,-.6],le:[1,.4,.3],t:[-12,0,0],w:[1,.4,.5],x:[0,1,1]}),key(.13,{...airUp,h:[0,4.2,.3],hr:[26,4,0],t:[24,-4,0],n:[-34,0,0],rh:[-.5,-1.0,1.85],re:[1,-.1,-.4],lh:[-.5,-1.2,1.7],le:[1,-.1,-.4],w:[1,-.2,-.2],x:[0,1,1]},'o',{tr:'RL',ev:'sw'}),key(.3,{...airUp,h:[0,4.2,.3],hr:[24,8,0],t:[20,-4,0],n:[-30,0,0],rh:[-.1,-1.3,1.6],re:[1,-.1,-.4],lh:[-.1,-1.4,1.5],le:[1,-.1,-.4],w:[1,0,0],x:[0,1,.8]}),key(.2,airUp)],
  H:[key(.14,g({h:[-.1,2.95,.1],hr:[14,46,0],t:[12,26,0],n:[-14,-58,0],lf:[-.3,.28,.5,10,0],rf:[.9,.28,-1.2,60,0],rh:[.5,-.3,1.0],lh:[.6,-.2,1.1],w:[.4,.5,.1],x:[20,0,0]})),
    key(.14,g({h:[-.15,3.7,.05],hr:[-6,0,-10],t:[6,-26,0],n:[0,-10,0],lf:[-.15,.32,.05,-20,6],rf:[.95,2.7,.5,30,30],rh:[1.0,-1.2,-.6],lh:[.3,-.2,1.1],w:[.8,.2,.2],x:[-190,0,.3]}),'i'),
    key(.13,g({h:[-.2,3.95,-.1],hr:[-34,40,-12],t:[16,-24,6],n:[16,-26,0],lf:[-.1,.3,.0,-40,0],rf:[.35,5.2,3.35,20,58],rh:[1.5,-1.2,-.7],re:[.5,.3,-1],lh:[.8,-.4,1.3],w:[1,.35,.15],x:[-356,0,.5]}),'o',{tr:'K',ev:'kick'}),
    key(.16,g({h:[-.2,3.95,-.05],hr:[-35,42,-12],t:[17,-26,6],n:[16,-26,0],lf:[-.1,.3,.0,-42,0],rf:[.35,5.25,3.4,20,56],rh:[1.5,-1.2,-.7],re:[.5,.3,-1],lh:[.8,-.4,1.3],w:[1,.3,.2],x:[-361,0,.3]})),
    key(.2,g({h:[-.1,3.6,-.1],hr:[0,30,-4],t:[8,-10,0],lf:[-.4,.28,.6,-10,0],rf:[.9,1.4,-.1,40,20],w:[.8,.2,.2],x:[-360,.4,0]})),key(.18,g({x:[-360,1,0]}))],
  S:[key(.3,g({h:[0,5.1,0],hr:[10,16,0],t:[18,0,0],n:[-6,-10,0],lf:[-.5,1.5,-.8,-6,50],rf:[.55,2.7,-.3,8,30],rh:[-.75,-.35,1.15],re:[1,-.4,.1],lh:[-.75,-.55,1.05],le:[1,-.4,.1],w:[.35,-.5,.1],x:[0,.6,1]})),key(.12,storm(.1,.35),'o',{ev:'volley'}),key(.2,storm(-.12,.22,5.5),'io',{ev:'volley'}),key(.2,storm(.12,.35,5.55),'io',{ev:'volley'}),key(.22,storm(0,.3,5.3)),key(.34,guard)],
  U:[key(.2,g({h:[0,2.65,-.1],hr:[26,10,0],t:[24,0,0],n:[-34,0,0],lf:[-.85,.28,.4,-14,0],rf:[.85,.28,-.4,18,0],rh:[.95,-1.1,-1.35],re:[.5,.4,-1],lh:[.95,-1.1,-1.35],le:[.5,.4,-1],w:[.5,.1,.7]}),'io',{ev:'boost'}),
    key(.32,g({h:[0,7.6,-.5],hr:[-4,14,0],t:[-6,0,0],n:[-2,-10,0],lf:[-.55,3.8,-1.1,-6,55],rf:[.55,4.3,-.9,6,50],rh:[.9,-1.9,.2],re:[.5,0,-1],lh:[.9,-1.9,.2],le:[.5,0,-1],w:[1,-.1,-.5],x:[0,1,1]}),'o'),
    key(.24,g({h:[0,8.2,-.6],hr:[-10,24,0],t:[-14,22,0],n:[30,-34,0],lf:[-.6,5.4,-1.5,-6,45],rf:[.6,6.1,-.5,10,30],rh:[.75,1.5,-1.1],re:[1,.3,.1],lh:[.7,-.3,1.65],le:[1,-.5,0],w:[1,.3,.75],x:[0,1,1]})),
    key(.15,g({h:[-.1,2.3,.35],hr:[30,-8,0],t:[34,-22,0],n:[-44,18,0],lf:[-.95,.28,1.35,-14,0],rf:[.7,.5,-1.2,14,52],rh:[-.1,-1.15,1.55],re:[1,.2,-.4],lh:[1.45,.75,-.95],le:[.4,.3,-1],w:[1,.7,.7],x:[0,0,1]}),'i',{ev:'slam'}),
    key(.5,g({h:[-.1,2.22,.38],hr:[31,-8,0],t:[35,-22,0],n:[-48,20,0],lf:[-.95,.28,1.35,-14,0],rf:[.7,.5,-1.2,14,52],rh:[-.1,-1.2,1.52],re:[1,.2,-.4],lh:[1.5,.85,-.85],le:[.4,.3,-1],w:[1,.5,.45],x:[0,0,0]}),'o'),key(.34,guard)],
  T:[key(.09,g({h:[0,2.7,.2],hr:[20,26,0],t:[20,6,0],n:[-24,-24,0],rh:[.3,-1.6,.6],re:[.8,-.2,-1],lh:[.3,-1.5,.8],le:[.8,-.2,-1],w:[.5,.1,.6]})),key(.1,rise,'o',{tr:'RL',ev:'sw2'}),key(.22,{...rise,h:[0,4.4,.5]}),key(.16,guard)],
  A2:[key(.07,{...airUp,lh:[-.95,.45,1.0],le:[.6,.3,.6],t:[4,-30,0],x:[0,1,.8]}),key(.1,{...airUp,h:[0,4.3,.3],hr:[18,-10,0],t:[12,-14,0],n:[-24,20,0],lh:[1.5,-.2,1.6],le:[.4,-1,-.4],rh:[.4,-.6,1.1],w:[1,.2,0],x:[0,1,1]},'o',{tr:'L',ev:'sw'}),key(.2,{...airUp,h:[0,4.3,.3],hr:[16,-6,0],lh:[1.7,-.2,1.2],le:[.4,-1,-.4],x:[0,1,.8]}),key(.16,airUp)],
  A3:[key(.1,{...airUp,h:[0,4.6,0],hr:[-14,10,0],t:[-20,0,0],n:[10,-6,0],rh:[.6,1.8,-.7],re:[1,.4,.3],lh:[.6,1.8,-.7],le:[1,.4,.3],w:[1,.5,.7],x:[0,1,1]}),key(.11,{...airUp,h:[0,4.0,.5],hr:[44,0,0],t:[30,-4,0],n:[-50,0,0],rh:[-.5,-1.3,1.6],re:[1,-.1,-.4],lh:[-.5,-1.4,1.5],le:[1,-.1,-.4],w:[1,-.3,-.5],x:[0,1,1]},'o',{tr:'RL',ev:'sw2'}),key(.24,{...airUp,h:[0,4.0,.5],hr:[36,4,0],t:[26,-4,0],n:[-42,0,0],rh:[-.2,-1.5,1.3],lh:[-.2,-1.6,1.2],re:[1,-.1,-.4],le:[1,-.1,-.4],x:[0,1,.8]}),key(.16,airUp)],
  G:[key(.11,grab,'o'),key(.1,{...grab,rh:[-.5,.4,1.8],lh:[-.5,.4,1.8]}),key(.16,toss,'o'),key(.2,guard)],
  crush:[key(.12,slump(1),'o'),key(.5,slump(-1)),key(.5,slump(1)),key(.3,slump(-1))],
  charge:[key(.12,g({h:[0,3.0,-.1],hr:[16,20,0],t:[20,0,0],n:[-10,-20,0],rh:[-.6,-.2,1.1],lh:[-.6,-.4,1.2],w:[.2,-.5,.2],x:[0,.2,0]}),'o'),key(.2,{...stand,h:[0,4.5,0],hr:[-6,24,0],t:[-16,0,0],n:[4,-24,0],lf:[-.7,.6,.4,-10,30],rf:[.8,.9,-.4,24,40],rh:[1.8,.9,.3],re:[.2,-1,-.3],lh:[1.8,.9,.3],le:[.2,-1,-.3],w:[1,.05,.35],x:[0,1,1]},'o',{ev:'boost'}),key(.4,{...stand,h:[0,4.7,0],hr:[-6,24,0],t:[-18,0,0],n:[2,-24,0],lf:[-.7,.8,.4,-10,30],rf:[.8,1.1,-.4,24,40],rh:[1.85,1.0,.2],re:[.2,-1,-.3],lh:[1.85,1.0,.2],le:[.2,-1,-.3],w:[1,0,.4],x:[0,1,1]})],
  burst:[key(.06,g({h:[0,3.2,0],t:[24,0,0],w:[.2,-.8,0],rh:[-.6,0,1],lh:[-.6,0,1]})),key(.1,{...stand,h:[0,4.0,0],hr:[-10,20,0],t:[-20,0,0],n:[-14,-10,0],rh:[1.9,.3,.5],re:[.2,-1,-.3],lh:[1.9,.3,.5],le:[.2,-1,-.3],w:[1,.1,.4],x:[0,1,1]},'o',{ev:'boost'}),key(.24,guard)],
  hurt:[key(.06,g({h:[0,3.35,-.45],hr:[-12,26,4],t:[-22,14,8],n:[-20,-6,10],lf:[-.7,.28,1.25,-6,0],rh:[1.4,.3,.6],re:[1,.2,-.4],lh:[1.5,.1,.8],le:[1,.2,-.4],w:[.8,-.2,.5]}),'o'),key(.24,g({h:[0,3.2,-.3],hr:[4,28,2],t:[6,4,4],n:[4,-10,4],rh:[1.1,-.5,.7],lh:[1.1,-.7,.9],w:[.5,.1,.1]}))],
  fall:[key(.1,g({h:[0,3.3,-.2],hr:[-46,14,0],t:[-16,8,0],n:[-14,0,0],lf:[-.7,2.1,2.7,-8,-40],rf:[.8,2.9,2.5,14,-30],rh:[1.3,.9,1.5],re:[1,.2,-.4],lh:[1.3,.6,1.6],le:[1,.2,-.4],w:[.9,-.4,.5],x:[0,0,0]}),'o'),key(.45,{...lie,h:[0,1.6,-.2],hr:[-74,10,0],lf:[-.7,1.5,3.2,-8,-60],rf:[.8,2.0,3.0,14,-50]})],
  down:[key(.1,lie,'o'),key(.1,{...lie,h:[0,.95,-.3]}),key(.12,lie)],
  up:[key(.2,g({h:[0,1.9,0],hr:[24,10,0],t:[24,-10,0],n:[-20,0,0],lf:[-.9,.28,1.0,-10,0],rf:[.7,.5,-.9,14,52],rh:[.3,-1.7,1.0],re:[1,.2,-.4],w:[.7,.3,.4],x:[0,0,0]})),key(.2,guard)],
  win:[key(.25,g({h:[0,3.0,0],w:[.3,0,.5],x:[0,0,0]}),'io',{ev:'boost'}),key(.7,{...stand,h:[0,5.4,0],hr:[0,20,0],t:[-10,0,0],n:[-6,-14,0],lf:[-.62,1.6,-.7,-8,50],rf:[.6,2.9,.1,8,30],rh:[1.5,1.3,.1],re:[1,-.3,-.2],lh:[1.3,-1.6,-.4],w:[1,0,.15],x:[0,1,1]},'o')]
};
const W=o=>o.getWorldPosition(v3()),loc=(x,y,z)=>root.localToWorld(v3(x,y,z));
const EV={
  sw(){},sw2(){fx.puff(loc(0,.4,2.6),v3(0,.8,0),1.4,.7,.16)},
  kick(){},
  slam(){const p=W(J.R.wri);p.y=.05;fx.sparks(p,120,7.5,1.2,col);fx.ring(p,col,10);fx.crack(p);fx.burst(p,26,5.5,1.5,.3);fx.shake(.6)},
  volley(){for(const o of wings)for(let i=0;i<4;i++){const q=o.fs[Math.floor(Math.random()*10)];fx.dart(q.g.localToWorld(v3(1.6,0,0)),loc((Math.random()-.5)*3,1.8+Math.random()*3.4,18))}fx.shake(.08)},
  boost(){const p=loc(0,.1,0);fx.sparks(p,40,4,.35,col);fx.ring(p,col,5);fx.burst(p,10,3,1.1,.2)}
};
const col=[.35,1,.7];
const hi=new T.Matrix4(),hq=new T.Quaternion(),fq=new T.Quaternion(),tq=new T.Quaternion(),eu=new T.Euler(),dn=v3(0,-1,0),va=v3(),vb=v3();
const ws={v:[0,0,0],p:[0,0,0]};let py=4;
function apply(p,t,dt){
  const c=calm?0:1,br=Math.sin(t*2.1)*c,jet=p.x[2];
  hero.rotation.y=p.x[0]*D;hips.position.set(p.h[0],p.h[1]+br*lerp(.022,.08,jet),p.h[2]);hips.rotation.set(p.hr[0]*D,p.hr[1]*D,p.hr[2]*D,'YXZ');
  torso.rotation.set(p.t[0]*D+br*.012,p.t[1]*D,p.t[2]*D,'YXZ');head.rotation.set(p.n[0]*D-br*.01,p.n[1]*D,p.n[2]*D,'YXZ');
  hips.updateMatrix();hi.copy(hips.matrix).invert();hq.copy(hips.quaternion).invert();
  for(const s of'RL'){const j=J[s],m=s=='R'?1:-1,f=p[s=='R'?'rf':'lf'];
    const y=(f[3]+m*10)*D;va.set(f[0],f[1]+br*.08*jet,f[2]).applyMatrix4(hi);va.x=va.x*m-.4;vb.set(Math.sin(y),.3,Math.cos(y)).applyQuaternion(hq);vb.x*=m;reach(j.hip,j.knee,2.05,1.95,va,vb,1);
    fq.copy(hq).multiply(tq.setFromEuler(eu.set(f[4]*D,f[3]*D,0,'YXZ')));if(m<0){fq.y*=-1;fq.z*=-1}
    j.ank.quaternion.copy(tq.copy(j.hip.quaternion).multiply(j.knee.quaternion).invert()).multiply(fq);
    va.copy(dn).applyQuaternion(j.hip.quaternion);j.tas.rotation.set(-Math.atan2(va.z,Math.max(.2,-va.y))*.62,0,.12+Math.max(0,va.x)*.75);
    const H=p[s=='R'?'rh':'lh'],El=p[s=='R'?'re':'le'];va.set(H[0],H[1]+br*.02,H[2]);reach(j.sho,j.elb,1.28,1.22,va,vb.set(...El),-1);
    va.copy(dn).applyQuaternion(j.sho.quaternion);j.pad.quaternion.identity().slerp(tq.setFromUnitVectors(dn,va),.42);j.wri.rotation.set(.06,0,-.08);
    const b=p.x[1];if(b>.02)j.blade.scale.set(1,b,lerp(.3,1,b));else j.blade.scale.setScalar(.001);
  }
  const vy=dt>.001?clamp((p.h[1]-py)/dt,-24,24):0;py=p.h[1];
  if(calm||dt<.001)ws.p=[...p.w];else for(let n=0;n<2;n++)for(let i=0;i<3;i++){const q=dt/2;ws.v[i]+=((p.w[i]-(i==2?vy*.02+vyRoot*.02:0)-ws.p[i])*260-ws.v[i]*20)*q;ws.p[i]+=ws.v[i]*q}
  setWings(clamp(ws.p[0],0,1.08),ws.p[1],ws.p[2],c*(Math.sin(t*2.1+.6)*.05*jet+Math.sin(t*1.7)*.012));
  jetU.t.value=t;jetU.p.value=jet;for(const o of jets){o.visible=jet>.02;o.scale.set(1,Math.max(.01,jet*(1+c*.08*Math.sin(t*31))),1)}
}
let vyRoot=0;
const trails={R:new Trail(scene,...tips.R,[0,.05,.03],[.16,.95,.6]),L:new Trail(scene,...tips.L,[0,.05,.03],[.16,.95,.6]),K:new Trail(scene,grp(J.R.knee,0,-1.0,.1),grp(J.R.ank,0,-.1,.95),[0,.05,.03],[.16,.95,.6])};
const rig=player({clips,guard,arc:['rh','lh'],apply,event:e=>EV[e](),trails});
rig.clips=clips;rig.g=g;rig.stand=stand;rig.at={r:()=>W(J.R.wri),l:()=>W(J.L.wri)};rig.root=root;rig.col=col;rig.mats=M;rig.chest=()=>torso.localToWorld(v3(0,1.2,.5));rig.flip=sk.flip;rig.air=v=>{vyRoot=v};rig.head=()=>W(head);
/* ---------- moves ----------
   hit windows: a..b seconds, x reach ahead, y height, d damage, st stagger, kb push, up launch, chip damage through a guard
   lu lunge [from, to, speed]; can when the next blow may start; cost power needed */
rig.stats={name:'เวหา',walk:8.4,back:6.8,jump:23.5,jumps:2,glide:1,dash:27,airdash:1};
rig.moves={
  L1:{hit:[{a:.08,b:.21,x:[-.5,5.3],y:[0,7],d:6,st:.4,kb:3.6}],lu:[[0,.19,12]],can:.2,next:'L2'},
  L2:{hit:[{a:.07,b:.2,x:[-.5,5.2],y:[0,7],d:6,st:.42,kb:3.6}],lu:[[0,.18,11]],can:.19,next:'L3'},
  L3:{hit:[{a:.17,b:.33,x:[-.5,5.2],y:[0,7],d:9,st:.55,kb:15,up:9}],lu:[[0,.29,12]]},
  T:{hit:[{a:.1,b:.24,x:[-.5,4.8],y:[0,9],d:7,st:.5,kb:2.4,up:22}],lu:[[0,.18,9]]},
  G:{hit:[{a:.1,b:.2,x:[-.5,3.9],y:[0,6],d:14,st:.5,kb:12,thr:1}],lu:[[0,.14,15]]},
  A2:{hit:[{a:.08,b:.26,x:[-1,4.8],y:[-3,7],d:6,st:.45,kb:3,up:12}],air:1},
  A3:{hit:[{a:.1,b:.32,x:[-1,4.8],y:[-5,6],d:11,st:.5,kb:5,sp:1}],air:1},
  A:{hit:[{a:.09,b:.36,x:[-.8,4.6],y:[-3,7],d:7,st:.45,kb:3,up:12}],air:1},
  H:{hit:[{a:.29,b:.44,x:[-.5,5.2],y:[0,8],d:12,st:.55,kb:15,up:9}],lu:[[.1,.4,11]]},
  S:{hit:[0,1,2].map(i=>({a:.44+i*.2,b:1.35,shot:26,x:[0,0],y:[0,6.4],d:5,st:.3,kb:5,far:1})),cost:35},
  U:{hit:[{a:.9,b:1.04,x:[-5.2,6.2],y:[0,4],d:28,st:.7,kb:14,up:13,chip:.3}],home:[.2,.88],high:[.3,.84],cost:100}
};
rig.show=v=>{root.visible=v;for(const o of sk.meshes)o.visible=v;if(!v)for(const k in trails){const q=trails[k];q.h.length=0;q.live=false;q.m.visible=false}};
return rig;
}
