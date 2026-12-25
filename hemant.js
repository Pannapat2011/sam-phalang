// Hemant: serpent ice knight, greatsword, tail and freezing breath.
import {T,D,lerp,clamp,v3,Y,calm,rng,frosty,iceMat,crystalGeo as cg,tuv,add,grp,surf,plate,off,quill,spike,cyl,ridge,body as coreBody,skin,reach,key,player,Trail} from './core.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export function makeHemant(scene,fx){
const RN=rng(29),{rnd,rr}=RN,root=new T.Group();scene.add(root);const crystalGeo=(L,r,n=6)=>cg(L,r,n,RN);
const TS=512,cv=()=>{const c=document.createElement('canvas');c.width=TS*4;c.height=TS*2;return c.getContext('2d')},cC=cv(),cH=cv(),cR=cv();
cC.fillStyle='#18233f';cH.fillStyle='#999';cR.fillStyle='#999';for(const c of[cC,cH,cR])c.fillRect(0,0,TS*4,TS*2);
function tile(n,fn){
  const all=[cC,cH,cR];for(const c of all){c.save();c.beginPath();c.rect(n%4*TS,(n>>2)*TS,TS,TS);c.clip();c.translate(n%4*TS,(n>>2)*TS);c.scale(TS/100,TS/100);c.lineCap='round';c.lineJoin='round'}
  for(let i=0;i<70;i++){const x=rnd()*100,y=rnd()*100,r=4+rnd()*20;for(const[c,v]of[[cR,rnd()>.5?'255,255,255':'40,40,40'],[cC,rnd()>.5?'60,84,140':'6,10,24']]){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${v},.2)`);g.addColorStop(1,`rgba(${v},0)`);c.fillStyle=g;c.fillRect(0,0,100,100)}}
  const path=(c,p,close)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(close)c.closePath()};
  const line=(p,w=1,close)=>{for(const[c,s,k]of[[cC,'#050915',2.1],[cC,'#a9bfe4',1],[cH,'#111',2.2],[cH,'#ddd',.9],[cR,'#555',1.2]]){c.strokeStyle=s;c.lineWidth=w*k;path(c,p,close);c.stroke()}};
  const curl=(x,y,s,rot,f=1,w=.9)=>{const p=[];for(let i=0;i<=34;i++){const t=i/34,a=rot+f*t*5.2,r=s*(1-t)**.8;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}line(p,w);const q=[];for(let i=0;i<=12;i++){const t=i/12,a=rot-f*t*.9;q.push([x+Math.cos(a)*s*(1+t*.75),y+Math.sin(a)*s*(1+t*.75)])}line(q,w)};
  const groove=(p,w=1)=>{for(const[c,s]of[[cC,'#04070f'],[cH,'#0a0a0a'],[cR,'#eee']]){c.strokeStyle=s;c.lineWidth=w;path(c,p);c.stroke()}};
  const gem=(x,y,r=2.4)=>line([[x,y-r*1.5],[x+r,y],[x,y+r*1.5],[x-r,y]],.7,1);
  fn({line,curl,groove,gem});
  for(let i=0;i<30;i++){const e=i%4,q=rnd()*100,o=rnd()*4,l=1+rnd()*7;cC.strokeStyle=`rgba(200,218,250,${.12+rnd()*.35})`;cC.lineWidth=.2+rnd()*.45;const a=e<2?[q,e?100-o:o]:[e==2?o:100-o,q];cC.beginPath();cC.moveTo(...a);cC.lineTo(a[0]+(rnd()-.5)*l,a[1]+(rnd()-.5)*l);cC.stroke()}
  for(const c of all)c.restore();
}
tile(0,o=>{o.line([[14,9],[86,9],[91,14],[91,86],[86,91],[14,91],[9,86],[9,14]],.9,1);o.curl(30,66,14,2.2);o.curl(70,66,14,.95,-1);o.curl(50,34,13,1.6);o.gem(50,78);o.gem(50,14)});
tile(1,o=>{o.line([[50,6],[50,94]],.7);o.line([[10,10],[42,10],[42,62],[26,90],[10,90]],.8,1);o.line([[90,10],[58,10],[58,62],[74,90],[90,90]],.8,1);o.curl(26,36,11,2.5);o.curl(74,36,11,.6,-1);o.gem(26,70);o.gem(74,70)});
tile(2,o=>{for(const y of[22,34,46])o.line([[8,y],[50,y+28],[92,y]],.9);o.curl(50,30,11,1.57);o.gem(50,88);o.groove([[8,8],[92,8]],1.6)});
tile(3,o=>{o.line([[9,9],[74,9],[91,28],[91,91],[9,91]],.9,1);o.curl(40,40,20,2.6);o.curl(68,70,13,.4,-1);o.curl(26,76,9,2.2);o.groove([[91,46],[70,46]],1.4);o.gem(80,20)});
tile(4,o=>{o.line([[28,5],[46,86],[50,95],[54,86],[72,5]],.9);o.curl(17,34,9,2.4);o.curl(83,34,9,.7,-1);o.curl(20,66,8,2.4);o.curl(80,66,8,.7,-1);o.gem(50,22,3);o.gem(50,46,2.2)});
{const n=5,ox=n%4*TS,oy=(n>>2)*TS;for(let j=11;j>=-1;j--)for(let i=-1;i<8;i++){const x=ox+(i+(j%2?.5:0))*TS/7+TS/14,y=oy+j*TS/11,r=TS/12.5;for(const[c,a,b,s]of[[cC,'#0a1022','#31456f','#8ea5cf'],[cH,'#333','#eee','#111'],[cR,'#bbb','#666','#eee']]){c.save();c.beginPath();c.rect(ox,oy,TS,TS);c.clip();const g=c.createLinearGradient(x,y-r*.6,x,y+r*1.5);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.beginPath();c.moveTo(x-r,y-r*.5);c.quadraticCurveTo(x-r,y+r*.8,x,y+r*1.6);c.quadraticCurveTo(x+r,y+r*.8,x+r,y-r*.5);c.fill();c.strokeStyle=s;c.lineWidth=c===cH?5:2.2;c.stroke();c.restore()}}}
tile(6,o=>{o.line([[0,40],[96,46]],.8);o.line([[0,60],[96,54]],.8);for(let i=0;i<5;i++)o.gem(10+i*17,50,2.6)});
tile(7,()=>{});
const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},mapC=tex(cC,1),mapH=tex(cH),mapR=tex(cR);
const mail=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#222';x.fillRect(0,0,128,128);for(let j=-1;j<9;j++)for(let i=-1;i<9;i++){const g=x.createRadialGradient(i*16+(j%2)*8,j*16,1,i*16+(j%2)*8,j*16,9);g.addColorStop(0,'#ddd');g.addColorStop(1,'#222');x.fillStyle=g;x.beginPath();x.arc(i*16+(j%2)*8,j*16,8,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,5);t.anisotropy=4;return t})();

const plateMat=(o,fr)=>{const m=frosty(new T.MeshPhysicalMaterial({bumpMap:mapH,bumpScale:3,roughnessMap:mapR,side:T.DoubleSide,clearcoatRoughness:.2,...o}),fr);m.userData.atlas=1;return m};
const M={
  night:plateMat({map:mapC,metalness:.7,roughness:.6,clearcoat:.8},.85),
  trim:plateMat({color:'#a3b4d0',metalness:1,roughness:.5,clearcoat:.2},.7),
  iron:plateMat({color:'#3b465e',metalness:.95,roughness:.6,clearcoat:.2},.6),
  suit:frosty(new T.MeshStandardMaterial({color:'#0d1222',metalness:.55,roughness:.55,bumpMap:mail,bumpScale:3,side:T.DoubleSide}),.25),
  dark:new T.MeshStandardMaterial({color:'#05070f',metalness:.7,roughness:.42,side:T.DoubleSide}),
  glow:new T.MeshStandardMaterial({color:'#0a1c33',emissive:'#5db9ff',emissiveIntensity:3,roughness:.3,side:T.DoubleSide}),
  eye:new T.MeshStandardMaterial({color:'#101830',emissive:'#cfeaff',emissiveIntensity:3.4,side:T.DoubleSide}),
  ice:iceMat(1),sword:iceMat(1.25)
};
const body=(p,S,m=M.suit,...a)=>coreBody(p,S,m,...a);
const duo=(p,S,m,a0,a1,y0,y1,th=.1,o={},b=M.trim)=>{const e=o.e??.045;plate(p,S,b,off(a0,-(o.g??4)),off(a1,o.g??4),off(y0,-e),off(y1,e),th*.62,{f:o.f,t:7});plate(p,S,m,a0,a1,y0,y1,th,o)};
const crystal=(p,L,r,pos,dir,m=M.ice)=>{const o=add(p,crystalGeo(L,r),m);o.position.set(...pos);o.quaternion.setFromUnitVectors(Y,v3(...dir).normalize());return o};
const grow=(p,S,a,y,L,r,j=.3,up=0)=>{const n=S.n(a*D,y),q=S(a*D,y);crystal(p,L,r,[q.x,q.y,q.z],[n.x+rr(-j,j),n.y+rr(-j,j)+up,n.z+rr(-j,j)])};
const bolt=(p,S,a,y,h,r=.035)=>{const n=S.n(a*D,y),o=add(p,new T.OctahedronGeometry(r),M.trim);o.position.copy(S(a*D,y)).addScaledVector(n,h)};
/* ---------- the ice knight ---------- */
const hero=grp(root),hips=grp(hero,0,4.2),torso=grp(hips,0,.42),head=grp(torso,0,2.44,.1),jaw=grp(head,0,.2,.04),J={L:{},R:{}},SX=1.46,SY=1.66,HX=.48;
const TS_=surf([[-.2,.66,.46,.48,2.6],[.25,.64,.45,.46,2.6],[.7,.86,.58,.55,2.6],[1.2,1.17,.75,.67,2.7],[1.6,1.27,.77,.73,2.8],[1.9,1.1,.6,.64,2.6],[2.12,.7,.42,.5],[2.36,.36,.3,.34]]);
{ // torso: serpent belly scutes under a split breastplate
  const S=TS_;body(torso,S);
  for(let i=0;i<5;i++){const y=-.2+i*.2,w=34+i*2;duo(torso,S,i%2?M.iron:M.night,[-w+4,-w],[w-4,w],[y+.09,y-.07,y+.09],[y+.22,y+.1,y+.22],.1+i*.006,{f:ridge(.06),t:7,e:.03,g:3})}
  duo(torso,S,M.night,[-4,-13,-17,-10],[4,13,17,10],[.92,.72,.92],[1.98,2.08,1.98],.17,{f:ridge(.13),t:4});
  for(const k of[1,-1]){const g=grp(torso);g.scale.x=k;
    duo(g,S,M.night,[18,24,26],[70,92,78],[1.1,1.0,1.18],[1.97,2.02,1.92],.14,{f:(s,t)=>.08*Math.sin(Math.PI*Math.min(1,t+.2))*(1-s*.4),t:k>0?3:0});
    duo(g,S,M.iron,[32,34],[74,90],[.72,.8],[.98,.9,1.06],.09,{t:7});
    duo(g,S,M.night,[42,40],[92,98],[.34,.46],[.68,.76],.09,{t:5});duo(g,S,M.night,[40,40],[96,100],[-.04,.08],[.3,.42],.09,{t:5});
    duo(g,S,M.night,[92,94],[132,136],[1.0,1.08],[1.78,1.74],.1,{t:1});duo(g,S,M.night,[140,140],[176,176],[.9,.76],[2.0,2.06],.12,{t:3,g:2});duo(g,S,M.iron,[104,120],[176,176],[.06,0],[.86,.7],.08,{t:5,g:2});
    duo(g,S,M.trim,[26,40],[156,146],[2.0,1.97,2.0],[2.13,2.16,2.13],.11,{t:7,g:2},M.iron);
    const C=surf([[2.02,.64,.52,.56],[2.24,.58,.5,.56],[2.8,.72,.6,.78]]);
    duo(g,C,M.night,[16,30],[92,100],2.05,[2.26,2.46,2.56],.08,{t:1});duo(g,C,M.night,[98,106],[176,176],2.05,[2.6,2.78,2.72],.08,{t:0});
    for(const[a,y,h]of[[34,1.9,.17],[66,1.86,.16],[82,1.5,.17],[36,1.12,.17]])bolt(g,S,a,y,h);
  }
  // ice breaking through the breastplate, from sternum to the left shoulder
  for(let i=0;i<15;i++){const u=i/14;grow(torso,S,lerp(-6,-66,u)+rr(-6,6),lerp(1.02,1.98,u)+rr(-.07,.07),rr(.34,.62)+u*.32,rr(.07,.12)+u*.03,.5,.3+u*.35)}
  plate(torso,S,M.glow,[-10,-34,-58],[-6,-29,-52],1.06,1.92,.165,{bev:.01});
  body(torso,surf([[2.1,.3,.3,.3],[2.72,.27,.27,.28]]));
}
{ // serpent mask
  const S=surf([[-.02,.24,.4,.24,2.2,.03],[.12,.31,.52,.36,2.3],[.32,.38,.6,.47,2.2],[.56,.41,.52,.54,2.2],[.82,.36,.41,.49,2.2],[1.0,.21,.25,.33],[1.09,.03,.05,.06,2,-.02]]);body(head,S,M.dark);
  duo(head,S,M.night,[-7,-15,-13,-5],[7,15,13,5],[.27,.2,.27],[.62,.7,.62],.09,{f:(s,t)=>ridge(.12)(s)+.22*(1-t)*(1-Math.abs(s-.5)),t:2,e:.025});
  duo(head,S,M.night,[-5,-10,-8],[5,10,8],[.66,.6,.66],1.06,.15,{f:ridge(.09),t:4,e:.03});
  for(const k of[1,-1]){const g=grp(head);g.scale.x=k;
    plate(g,S,M.eye,[17,19],[52,64],[.475,.545,.63],[.525,.61,.67],.05,{bev:.012});
    duo(g,S,M.night,[11,13,14],[82,84,58],[.55,.66,.77],[1.0,1.02],.13,{f:(s,t)=>.09*(1-t),t:3,g:2,e:.03});
    duo(g,S,M.night,[18,22,20],[80,92,96],[.14,.2,.24],[.41,.46,.56],.1,{f:(s,t)=>.05*(1-s),t:7,g:2,e:.03});
    duo(g,S,M.night,[94,90,74],[174,174,174],.1,1.0,.08,{t:5,g:2});
    for(const[y,l,r,z,m]of[[.3,.85,.3,.02,M.night],[.52,1.0,.55,-.06,M.ice],[.74,.9,.8,-.14,M.night]]){const f=quill(g,spike(l,.12,.12),.05,m,-1);f.position.set(.42,y,z);f.rotation.set(r,.34,0,'YXZ')}
    crystal(g,.34,.045,[.13,.2,.66],[.05,-1,.06]);crystal(g,.2,.035,[.23,.2,.56],[.1,-1,.05]);
    const n=add(g,new RoundedBoxGeometry(.05,.03,.05,1,.01),M.dark);n.position.set(.07,.34,.87);
  }
  // flame-shaped crown of ice down the midline
  [[.36,.82,.62,.12,1.25],[.2,1.0,1.05,.17,1.12],[-.02,1.06,1.45,.2,.95],[-.24,1.0,1.15,.17,.7],[-.42,.82,.85,.14,.4]].forEach(([z,y,l,w,r],i)=>{const f=quill(head,[[0,-w*.7,0,w*.7],[l*.25,-w,.02,w*1.05],[l*.55,-w*.35,w*.3,w*.95],[l*.8,w*.2,w*.45,w*.75],[l,-w*.1,-w*.1,-w*.1]],.075,M.ice,-1);f.position.set(0,y,z);f.rotation.x=r;const b=quill(head,spike(l*.42,w*.8,0),.09,M.trim,-1);b.position.copy(f.position);b.rotation.x=r});
  // lower jaw
  const Q=surf([[-.32,.16,.36,.2,2.2,.04],[-.18,.27,.5,.3,2.3],[-.02,.33,.56,.34,2.3]]);body(jaw,Q,M.dark,24,8);
  duo(jaw,Q,M.night,[-14,-20],[14,20],[-.26,-.34,-.26],[-.05,-.09,-.05],.09,{f:ridge(.13),t:7,e:.02});for(const k of[1,-1]){const g=grp(jaw);g.scale.x=k;duo(g,Q,M.night,[24,28],[88,92],[-.24,-.16],[-.07,.0],.08,{t:7,g:2,e:.02});for(const[a,l]of[[12,.17],[26,.13],[40,.11]]){const q=Q(a*D,-.04);crystal(g,l,.03,[q.x*.92,-.05,q.z*.95],[0,1,.1])}}
  const gl=add(head,new T.CircleGeometry(.2,12),M.glow,false);gl.position.set(0,.14,.42);
}
{ // hips and fauld
  const S=surf([[-.6,.24,.28,.32],[-.38,.54,.44,.5],[-.05,.8,.54,.6],[.2,.76,.5,.55],[.38,.67,.46,.48]]);body(hips,S);
  for(const k of[1,-1]){const g=grp(hips);g.scale.x=k;duo(g,S,M.night,20,172,.08,.32,.11,{t:0});for(const a of[32,56,80,104,128,152])bolt(g,S,a,.2,.12);duo(g,S,M.iron,[108,98],[172,172],[-.24,-.42],[.04,.04],.1,{t:5});
    const H=surf([[-1.3,.6,.58,.58],[-.4,.58,.58,.6],[.18,.44,.46,.48]]),q=J[k>0?'R':'L'].tas=grp(g,HX,.02);
    duo(q,H,M.night,[34,30,30],[132,138,138],[-1.04,-1.3,-1.02],[-.5,-.46,-.5],.05,{f:ridge(.06),t:2});duo(q,H,M.night,[34,30,32],[130,136,136],[-.7,-.94,-.68],[-.16,-.12,-.16],.12,{f:ridge(.07),t:4});duo(q,H,M.night,[38,34,36],[126,132,132],[-.34,-.54,-.32],[.14,.18,.14],.19,{f:ridge(.07),t:1})}
  duo(hips,S,M.trim,[-11,-15],[11,15],[.02,-.08,.02],[.34,.4,.34],.2,{f:ridge(.06),t:7},M.iron);crystal(hips,.26,.1,[0,.06,.78],[0,1,.25]);
  const W=surf([[-1.7,.5,.72,.5],[-.6,.5,.66,.6],[.1,.6,.6,.6]]);for(let i=2;i>=0;i--)duo(hips,W,M.night,[-14+i*2,-19+i*2],[14-i*2,19-i*2],[-.52-i*.42,-.72-i*.46,-.52-i*.42],[.02-i*.38,.0-i*.38,.02-i*.38],.1-i*.03,{f:ridge(.08),t:[4,2,7][i]});
}
function leg(k){
  const root=grp(hips);root.scale.x=k;const j=J[k>0?'R':'L'],th=j.hip=grp(root,HX,0),sh=j.knee=grp(th,0,-2.05),ft=j.ank=grp(sh,0,-1.95);
  const A=surf([[.2,.38,.44,.46],[-.3,.48,.53,.53],[-.9,.46,.5,.49],[-1.5,.37,.41,.39],[-2.1,.3,.32,.31]]);body(th,A);
  duo(th,A,M.night,[-52,-56,-44],[58,66,60],[-1.6,-1.84,-1.6],[-.46,-.34,-.2],.11,{f:ridge(.08),t:0});duo(th,A,M.iron,[68,76],[142,150],[-1.6,-1.7],-.4,.09,{t:5});plate(th,A,M.iron,154,206,-1.6,-.5,.07,{t:5});duo(th,A,M.night,[-148,-140],[-64,-60],-1.6,-.6,.08,{t:5});
  const B=surf([[.16,.3,.33,.31],[-.35,.38,.4,.46],[-.8,.39,.39,.5],[-1.3,.31,.34,.37],[-1.7,.26,.29,.29],[-2.02,.27,.31,.28]]);body(sh,B);
  const K=surf([[-.5,.36,.42,.36],[0,.4,.5,.36],[.48,.32,.4,.36]]);
  duo(sh,K,M.night,[-24,-62,-28],[24,62,28],[-.4,-.54,-.4],[.38,.54,.38],.08,{f:ridge(.14),t:2});
  crystal(sh,.62,.12,[0,.14,.56],[0,.75,.8]);crystal(sh,.42,.09,[.16,.05,.52],[.5,.6,.8]);crystal(sh,.36,.08,[-.15,.02,.54],[-.5,.5,.8]);
  duo(sh,B,M.night,[-62,-68,-74],[62,68,74],[-1.86,-1.78,-1.86],[-.44,-.66,-.44],.15,{f:ridge(.16),t:4});duo(sh,B,M.night,[78,74],[164,170],[-1.74,-1.84],[-.42,-.22],.13,{f:ridge(.06),t:3});duo(sh,B,M.night,[-172,-166],[-78,-74],-1.78,-.36,.11,{t:1});plate(sh,B,M.trim,-180,180,-2.0,-1.86,.12,{t:7});
  plate(sh,B,M.glow,[-2,-1],[2,1],-1.6,-.86,.325,{bev:.008});for(const[a,y]of[[-46,-.7],[46,-.7],[-42,-1.66],[42,-1.66]])bolt(sh,B,a,y,.17);
  for(let i=0;i<7;i++){const a=70+i*34;grow(sh,B,a,-1.55+rr(-.3,.1),rr(.4,.85),rr(.07,.12),.25,.95)}
  const Fo=surf([[-.42,.18,.26,.16,3],[-.22,.27,.27,.36,3],[.05,.31,.27,.42,3],[.4,.32,.27,.22,3],[.72,.26,.27,.06,3],[1.0,.08,.26,-.1,3]]),b=grp(ft);b.rotation.x=Math.PI/2;body(b,Fo,M.dark,28,14);
  for(let i=0;i<4;i++){const y=-.02+i*.2;duo(b,Fo,i%2?M.iron:M.night,[100-i,96-i],[260+i,264+i],y,[y+.17,y+.23,y+.17],.12-i*.018,{f:ridge(.06),t:7,e:.02,g:2})}duo(b,Fo,M.night,[92,96],[268,264],-.4,-.06,.08,{t:7});
  crystal(ft,.42,.09,[0,-.14,.86],[0,.12,1]);crystal(ft,.3,.07,[.19,-.16,.78],[.3,.08,1]);crystal(ft,.3,.07,[-.19,-.16,.78],[-.3,.08,1]);
}
const GO=v3(-.11,-.44,0);
function hand(p,open){
  const pm=add(p,new RoundedBoxGeometry(.2,.4,.44,3,.06),M.dark);pm.position.y=-.22;const bk=add(p,new RoundedBoxGeometry(.09,.38,.46,2,.03),M.night);bk.position.set(.12,-.22,0);const kn=add(p,new RoundedBoxGeometry(.13,.11,.48,2,.03),M.trim);kn.position.set(.12,-.42,0);
  for(let i=0;i<4;i++){let g=grp(p,.05,-.44,.165-i*.11);g.rotation.z=open?.15:-.55;g.rotation.x=open?(i-1.5)*.16:0;for(let q=0;q<3;q++){const l=[.2,.17,.26][q],f=q<2?add(g,new RoundedBoxGeometry(.11,l,.1,2,.03),q?M.iron:M.night):add(g,crystalGeo(l,.05,5),M.ice);if(q<2)f.position.y=-l/2;else f.rotation.x=Math.PI;g=grp(g,0,-l);g.rotation.z=(open?[-.55,-.5,0]:[-1.3,-1.2,0])[q]}}
  let t=grp(p,-.06,-.18,.23);t.rotation.set(open?-.9:-.4,0,-.6);for(const l of[.19,.2]){const f=l<.2?add(t,new RoundedBoxGeometry(.11,l,.11,2,.03),M.night):add(t,crystalGeo(l,.05,5),M.ice);if(l<.2)f.position.y=-l/2;else f.rotation.x=Math.PI;t=grp(t,0,-l);t.rotation.set(open?.3:.8,0,-.6)}
}
function arm(k){
  const root=grp(torso);root.scale.x=k;const s=k>0?'R':'L',j=J[s],up=j.sho=grp(root,SX,SY),fo=j.elb=grp(up,0,-1.32),ha=j.wri=grp(fo,0,-1.28);
  add(up,new T.SphereGeometry(.4,24,16),M.suit);
  const A=surf([[.1,.3,.34,.34],[-.25,.36,.39,.39],[-.65,.34,.37,.36],[-1.05,.27,.3,.28],[-1.36,.24,.27,.26]]);body(up,A);duo(up,A,M.night,[4,12],[172,164],[-1.06,-1.18,-1.06],-.4,.09,{f:ridge(.05),t:5});duo(up,A,M.iron,[-110,-100],[-10,-4],-1.0,-.5,.08,{t:5});
  add(fo,new T.SphereGeometry(.28,20,14),M.iron);const el=surf([[-.3,.34,.36,.36],[0,.37,.4,.42],[.3,.3,.34,.34]]);duo(fo,el,M.night,[128,112,128],[232,248,232],[-.24,-.34,-.24],[.24,.36,.24],.06,{f:ridge(.1),t:7});crystal(fo,.6,.1,[0,.06,-.42],[.1,.7,-1]);
  const B=surf([[.1,.24,.27,.26],[-.24,.4,.42,.43],[-.6,.36,.38,.38],[-1.0,.26,.28,.27],[-1.3,.2,.23,.22]]);body(fo,B);
  duo(fo,B,M.night,[-84,-70],[84,76],[-1.16,-1.26,-1.16],[-.3,-.12,-.3],.12,{f:ridge(.08),t:3});duo(fo,B,M.night,[90,84],[270,284],[-1.14,-1.2,-1.14],[-.24,-.06,-.24],.1,{f:ridge(.06),t:0});plate(fo,B,M.trim,-180,180,-1.3,-1.18,.13,{t:7});plate(fo,B,M.trim,-180,180,-.3,-.2,.14,{t:7});plate(fo,B,M.glow,[86,85],[89,88],-1.05,-.36,.1,{bev:.008});
  if(k>0){for(const[y,l]of[[-.12,.95],[-.4,.75],[-.66,.55]]){const f=quill(fo,spike(l,.12,.14),.05,M.ice,-1);f.position.set(.28,y,-.2);f.rotation.set(1.05,-.5,0,'YXZ')}hand(ha,0)}
  else{for(let i=0;i<16;i++)grow(fo,B,rr(20,170),lerp(-1.05,-.1,i/15),rr(.35,.6)+i*.03,rr(.07,.12),.3,.75);j.shut=grp(ha);hand(j.shut,0);j.open=grp(ha);hand(j.open,1)}
  // stacked pauldron
  const P=surf([[-.86,.5,.58,.58],[-.45,.6,.66,.66],[.0,.62,.68,.68],[.34,.48,.55,.55],[.52,.22,.27,.27],[.56,.03,.04,.04]]),pd=j.pad=grp(root,SX+.02,SY+.12);body(pd,P,M.dark,28,12);
  for(let i=0;i<3;i++){const y=-.66+i*.24;duo(pd,P,i%2?M.iron:M.night,[8-i*8,-10-i*6],[172+i*8,190+i*6],[y,y-.12,y-.24,y-.12,y],y+.26,.03+i*.055,{t:i%2?7:5,f:ridge(.05)})}
  duo(pd,P,M.night,[-40,-54],[220,234],[-.06,-.12,-.26,-.12,-.06],[.5,.53,.5],.2,{f:(s,t)=>.1*Math.max(0,1-Math.abs(s-.5)*4),t:4});duo(pd,P,M.night,[228,236],[312,304],[-.14,-.2,-.14],.48,.12,{t:7,g:2});for(const a of[6,40,140,174])bolt(pd,P,a,.06,.22,.045);
  if(k>0)for(const[z,l,r]of[[.26,.75,.75],[0,1.05,.95],[-.26,.85,1.1]]){const f=quill(pd,[[0,-.1,0,.1],[l*.3,-.15,.02,.15],[l*.7,-.02,.08,.17],[l,-.02,-.02,-.02]],.06,M.ice);f.position.set(.3,.36,z);f.rotation.set(0,z*-.7,r,'YZX')}
  else{for(const[a,y,L,r]of[[90,.42,1.75,.2],[40,.4,1.3,.17],[140,.4,1.45,.17],[70,.2,1.2,.16],[115,.22,1.1,.15],[10,.3,.95,.14],[170,.3,1.1,.14],[90,.0,.85,.13],[50,.02,.7,.12],[130,.0,.75,.12],[270,.46,.9,.13],[200,.42,.9,.12],[-10,.42,.8,.12]])grow(pd,P,a,y,L,r,.22,.75)}
}
leg(1);leg(-1);arm(1);arm(-1);
const bones=[hips,torso,head,jaw];for(const s of'RL')bones.push(...['hip','knee','ank','sho','elb','wri','pad','tas'].map(n=>J[s][n]));bones.push(J.L.shut,J.L.open);
// hood of crystal scales
const hood=grp(torso,0,1.72,-.8),scales=[];
for(let i=0;i<11;i++){const f=(i-5)/5,a=Math.abs(f),L=lerp(1.75,2.85,Math.sin(a*2.1))*(1-.18*a),w=lerp(.42,.36,a),g=grp(hood);
  quill(g,[[.1,-w*.35,0,w*.35],[L*.3,-w*.85,0,w*.85],[L*.62,-w,0,w],[L*.84,-w*.62,0,w*.62],[L,0,0,0]],.07,M.ice);
  quill(g,[[0,-w*.3,0,w*.3],[L*.24,-w*.4,0,w*.4],[L*.6,-w*.2,0,w*.2],[L*.8,0,0,0]],.13,i%2?M.iron:M.night);quill(g,[[.0,-w*.42,0,w*.42],[L*.2,-w*.56,0,w*.56],[L*.34,0,0,0]],.115,M.trim);
  const s=add(g,new T.BoxGeometry(L*.34,.018,.2),M.glow,false);s.position.x=L*.36;scales.push({g,f,z:-.05*a-(i%2)*.09});bones.push(g)}
{const b=add(hood,new RoundedBoxGeometry(.7,.6,.34,3,.08),M.iron);b.position.set(0,0,.02);const c=add(hood,new RoundedBoxGeometry(.4,.8,.3,3,.08),M.trim);c.position.z=-.08;bones.push(hood)}
function setHood(o){for(const s of scales){const a=s.f*lerp(.32,1.5,o);s.g.rotation.set(0,0,Math.PI/2-a);s.g.position.set(Math.sin(a)*.2,Math.cos(a)*.16,s.z)}hood.rotation.x=lerp(-.5,-.16,o)}
// tail
const NT=16,tail=[],TL=.4;
for(let i=0;i<NT;i++){const u=i/(NT-1),r=lerp(.42,.1,u**.85),g=grp(hero),S=surf([[-.06,r*.86,r*.86,r*.8],[TL*.4,r,r,r*.92],[TL+.05,r*.84,r*.84,r*.78]]);body(g,S,M.suit,18,4);
  duo(g,S,i%2?M.iron:M.night,[-72,-60],[72,60],[.0,-.07,.0],[TL*.82,TL*1.02,TL*.82],.07*(1-u*.5),{f:ridge(.05*(1-u)),t:i<9?5:7,e:.02,g:3});plate(g,S,M.trim,[120,112],[240,248],.02,TL*.86,.05,{t:7});
  if(i>0){const l=lerp(.72,.3,u),w=lerp(.17,.09,u),q=grp(g,0,TL*.4,r*.9);const f=quill(q,spike(l,w,w*1.4),.05,M.ice,1);f.rotation.x=-.75;}
  if(i==NT-1){const q=grp(g,0,TL*.7,0);q.rotation.z=Math.PI/2;const f=quill(q,[[0,-.12,0,.12],[.3,-.34,0,.3],[.62,-.2,.02,.22],[1.0,-.16,.04,.2],[1.75,.12,.12,.12]],.1,M.sword);f.rotation.x=Math.PI/2;q.userData.tip=1;tail.tip=[grp(q,.4,0,0),grp(q,1.75,0,.1)]}
  tail.push({g,r,p:-60,y:180});bones.push(g)}
// greatsword: +y runs up the blade, +z is the cutting edge
const sword=grp(torso),SL=4.5;bones.push(sword);
{
  const b=grp(sword);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(v3(0,1,0),v3(0,0,1),v3(1,0,0)));
  quill(b,[[.62,-.2,0,.22],[.95,-.34,0,.4],[1.25,-.28,0,.36],[1.4,-.36,0,.47],[2.1,-.31,0,.42],[2.25,-.4,0,.5],[3.0,-.3,0,.43],[3.16,-.36,0,.5],[3.8,-.2,.04,.4],[4.1,-.08,.1,.34],[SL,.2,.2,.2]],.17,M.sword);
  quill(b,[[.5,-.16,0,.16],[.8,-.2,0,.2],[2.3,-.1,0,.1],[2.7,0,0,0]],.23,M.night);quill(b,[[.5,-.2,0,.2],[.86,-.25,0,.25],[1.5,-.16,0,.16],[1.75,0,0,0]],.21,M.trim);
  const gl=add(b,new T.BoxGeometry(1.5,.022,.34),M.glow,false);gl.position.x=1.55;
  cyl(sword,.07,.075,1.5,M.suit,0,-.3,0,12);for(let i=0;i<8;i++){const t=add(sword,new T.TorusGeometry(.078,.016,5,14),M.trim);t.rotation.x=Math.PI/2-.25;t.position.y=-.95+i*.17}
  for(const k of[1,-1]){const q=quill(b,[[-.02,-.1,0,.1],[.28,-.12,.02,.14],[.62,.0,.1,.2],[1.0,.3,.3,.3]],.1,M.night);q.rotation.z=k*.98;if(k<0)q.rotation.x=Math.PI;q.position.set(.4,k*.08,0);if(k<0)q.rotation.set(Math.PI,0,-.98)}
  const h=add(b,new T.OctahedronGeometry(.26),M.trim);h.scale.set(1.1,1,.9);h.position.x=.46;crystal(sword,.3,.09,[0,.36,.12],[0,.2,1]);crystal(sword,.3,.09,[0,.36,-.12],[0,.2,-1]);
  crystal(sword,.5,.12,[0,-1.02,0],[0,-1,0]);cyl(sword,.12,.09,.12,M.trim,0,-1.03,0,8);
}
const tipA=grp(sword,0,1.5,.2),tipB=grp(sword,0,SL-.08,.2);
const sk=skin(scene,root,bones);
/* ---------- poses ----------
   h hips position; hr t n rotation of hips, torso, head (degrees); rf lf boot [x,y,z,yaw,pitch]
   gp sword grip from the middle of the chest; sd blade direction; se cutting-edge direction
   lh free left hand from the shoulder [out,up,forward]; re le elbow direction
   tl tail [pitch at root, pitch at tip, sideways at root, sideways at tip]; x [turn, breath, hood, left hand on grip, jaw] */
const guard={h:[-.05,3.45,-.1],hr:[8,34,0],t:[12,-14,0],n:[-12,-20,0],lf:[-.85,.28,1.45,-4,0],rf:[1.2,.28,-1.35,60,0],gp:[.5,-.5,1.3],sd:[-.38,.72,.62],se:[-.2,-.4,1],re:[1,-.35,-.3],lh:[.9,-.7,1.3],le:[1,-.5,-.2],tl:[-60,38,-14,-58],x:[0,0,.85,1,.12]};
const g=o=>({...guard,...o});
const stand={h:[0,4.16,0],hr:[0,14,0],t:[-3,2,0],n:[6,-8,0],rf:[.95,.28,-.2,28,0],lf:[-.95,.28,.1,-14,0],gp:[0,-1.42,1.42],sd:[0,-1,.03],se:[0,.03,1],re:[1,-.3,-.35],lh:[.6,-1.9,.8],le:[1,-.3,-.35],tl:[-78,22,22,58],x:[0,0,.62,1,0]};
const air=g({h:[0,4.2,0],hr:[4,24,0],t:[8,-8,0],n:[-10,-14,0],lf:[-.75,1.7,.3,-6,30],rf:[.95,1.3,-.8,30,46],gp:[.5,-.2,1.2],tl:[-20,-50,-8,-22],x:[0,0,.6,1,.1]});
const lie=g({h:[0,.95,-.3],hr:[-84,8,0],t:[-4,8,0],n:[-8,20,0],lf:[-.9,.5,3.3,-14,-76],rf:[.95,.5,3.1,20,-70],gp:[1.6,-1.2,.5],sd:[.8,.02,-.5],se:[0,1,0],re:[.4,-1,-.3],lh:[1.9,-.8,-.2],le:[.2,-1,-.3],tl:[6,2,30,70],x:[0,0,.7,0,.3]});
const cutA=g({h:[0,3.05,.55],hr:[16,8,0],t:[24,-16,0],n:[-30,6,0],lf:[-.9,.28,1.95,-6,0],rf:[1.15,.4,-1.5,46,20],gp:[-.15,-.95,1.6],sd:[-.12,-.12,1],se:[0,-1,-.12],re:[1,.1,-.4],le:[1,.1,-.4],tl:[-30,52,-4,-14],x:[0,0,.9,1,.4]});
const cutB=g({h:[0,3.65,.5],hr:[2,22,0],t:[-6,-10,0],n:[0,-10,0],lf:[-.9,.28,1.95,-6,0],rf:[1.15,.4,-1.5,46,20],gp:[.1,.45,1.55],sd:[-.1,.75,.7],se:[0,.7,-.75],re:[1,-.2,-.3],le:[1,-.3,-.2],tl:[-66,20,-10,-36],x:[0,0,1,1,.4]});
const spin={gp:[1.5,-.9,.4],sd:[.7,-.1,-.65],se:[0,-1,0],re:[.7,.1,-1],lh:[1.5,-.4,.8]};
const roar=(ny,b,o={})=>g({h:[0,3.1,.45],hr:[14,16,0],t:[22,-14,0],n:[ny,-14,0],lf:[-.95,.28,1.8,-6,0],rf:[1.2,.36,-1.5,52,14],gp:[1.5,-1.0,.1],sd:[.7,-.05,-.75],se:[0,-1,0],re:[.8,0,-1],lh:[1.7,.0,-.3],le:[.3,.2,-1],tl:[-26,44,-8,-30],x:[0,b,1.2,0,1],...o});
const stab=g({h:[0,2.9,.15],hr:[14,8,0],t:[19,-4,0],n:[-36,0,0],rf:[1.1,.28,-.6,34,0],lf:[-1.1,.28,.7,-18,0],gp:[0,-1.36,1.5],sd:[0,-1,.12],se:[0,.12,1],re:[1,.2,-.4],le:[1,.2,-.4],tl:[-46,50,20,56],x:[0,0,1.2,1,.7]});
const grab=g({h:[0,3.2,.6],hr:[14,-14,0],t:[14,-24,0],n:[-20,30,0],lf:[-.9,.28,1.9,-6,0],gp:[1.5,-1.0,.0],sd:[.6,-.2,-.8],se:[0,-1,0],re:[.7,.1,-1],lh:[-.6,.5,2.15],le:[1,-.4,0],tl:[-40,40,-8,-24],x:[0,0,.7,0,.8]}),toss=g({h:[0,3.8,-.2],hr:[-14,50,0],t:[-12,46,0],n:[0,-60,0],gp:[1.3,-1.0,.6],sd:[.6,-.3,-.6],se:[0,-1,0],re:[.7,.1,-1],lh:[1.3,1.5,-.5],le:[.6,-.4,-.8],tl:[-40,60,-20,-60],x:[0,0,1.1,0,1]});
const slump=s=>g({h:[s*.12,3.35,-.2],hr:[4,26,s*4],t:[20,-4,s*6],n:[26,-10,-s*12],gp:[.5,-1.3,1.1],sd:[-.1,-1,.15],se:[0,.1,1],lh:[.5,-1.9,.6],le:[.8,0,-1],tl:[-74,-6,-10,-30],x:[0,0,.05,0,.5]});
const clips={
  guard:[key(.24,guard)],stand:[key(.7,stand)],
  jump:[key(.1,g({h:[0,2.95,0],hr:[18,22,0]})),key(.22,air,'o')],
  dash:[key(.1,g({h:[0,3.2,.4],hr:[24,20,0],t:[20,-6,0],n:[-34,-10,0],lf:[-.85,.32,1.5,-6,0],rf:[1.1,.9,-1.7,40,40],gp:[1.1,-.9,.2],sd:[.35,-.05,-1],se:[0,-1,0],tl:[-10,14,-4,-10],x:[0,0,.45,.0,.3]}),'o')],
  block:[key(.1,g({h:[0,3.2,-.3],hr:[4,26,0],t:[8,-16,0],n:[-6,-10,0],gp:[.1,-.75,1.65],sd:[-.05,1,-.08],se:[1,0,0],re:[1,-.5,0],le:[1,-.5,0],tl:[-50,60,-20,-70],x:[0,0,1.2,1,0]}),'o')],
  L1:[key(.13,g({h:[0,3.75,-.2],hr:[-2,28,0],t:[-8,-4,0],n:[0,-18,0],gp:[.45,.75,.65],sd:[.02,.78,-.62],se:[0,.62,.78],re:[1,.3,0],le:[1,.3,0],tl:[-50,50,-8,-26],x:[0,0,1,1,.3]})),key(.11,cutA,'i',{tr:'S',ev:'cut'}),key(.17,{...cutA,gp:[-.2,-1.05,1.55],sd:[-.14,-.2,1]}),key(.22,guard)],
  L2:[key(.09,g({...cutA,gp:[.25,-1.25,1.15],sd:[.1,-.62,.6],se:[0,.7,.62]})),key(.13,cutB,'o',{tr:'S',ev:'sw'}),key(.16,{...cutB,gp:[.12,.6,1.45],sd:[-.08,.95,.35]}),key(.22,guard)],
  L3:[key(.17,g({h:[0,3.05,0],hr:[14,34,0],t:[10,22,0],n:[-14,-44,0],lf:[-.8,.28,.9,0,0],rf:[1.05,.28,-.9,50,0],...spin,tl:[-20,6,30,60],x:[30,0,.4,0,.2]})),key(.17,g({h:[0,3.1,.1],hr:[24,0,0],t:[12,-22,0],n:[-26,-24,0],lf:[-.7,.28,.45,-20,0],rf:[1.0,.3,-.4,60,10],...spin,tl:[4,4,-6,-10],x:[-168,0,.7,0,.7]}),'i',{tr:'T',ev:'whip'}),key(.17,g({h:[0,3.15,.1],hr:[22,0,0],t:[10,-24,0],n:[-24,-20,0],lf:[-.7,.28,.45,-20,0],rf:[1.0,.3,-.4,60,10],...spin,tl:[6,8,-6,-10],x:[-340,0,.8,0,.6]}),'l',{tr:'T'}),key(.3,g({x:[-360,0,.85,1,.12]}),'o')],
  A:[key(.12,{...air,h:[0,4.3,0],t:[-12,-4,0],gp:[.3,1.1,.6],sd:[.02,.7,-.7],se:[0,.7,.7],re:[1,.4,.2],le:[1,.4,.2],x:[0,0,1,1,.4]}),key(.13,{...air,h:[0,4.1,.3],hr:[22,8,0],t:[26,-6,0],n:[-34,0,0],gp:[0,-.95,1.6],sd:[-.05,-.6,1],se:[0,-1,-.6],re:[1,.1,-.4],le:[1,.1,-.4],tl:[20,50,0,0],x:[0,0,.7,1,.8]},'i',{tr:'S',ev:'sw'}),key(.3,{...air,h:[0,4.1,.3],hr:[22,10,0],t:[26,-6,0],n:[-34,0,0],gp:[0,-1.05,1.55],sd:[-.05,-.7,1],se:[0,-1,-.7],re:[1,.1,-.4],le:[1,.1,-.4],tl:[0,40,0,0],x:[0,0,.8,1,.6]}),key(.2,air)],
  H:[key(.36,g({h:[0,3.95,-.35],hr:[-8,24,0],t:[-16,4,0],n:[4,-24,0],lf:[-.85,.5,1.0,-4,-8],rf:[1.15,.28,-1.35,56,0],gp:[.1,1.28,.45],sd:[.05,.42,-1],se:[0,1,.42],re:[1,.5,.2],le:[1,.5,.2],tl:[-40,60,-6,-20],x:[0,0,1,1,.4]})),
    key(.15,g({h:[0,2.85,.65],hr:[22,6,0],t:[32,-6,0],n:[-42,0,0],lf:[-.9,.28,2.15,-6,0],rf:[1.1,.52,-1.5,34,34],gp:[0,-1.12,1.5],sd:[0,-.36,1],se:[0,-1,-.36],re:[1,.1,-.4],le:[1,.1,-.4],tl:[10,75,0,0],x:[0,0,.55,1,1]}),'i',{tr:'S',ev:'cleave'}),
    key(.32,g({h:[0,2.78,.68],hr:[23,8,0],t:[34,-6,0],n:[-46,0,0],lf:[-.9,.28,2.15,-6,0],rf:[1.1,.52,-1.5,34,34],gp:[0,-1.15,1.5],sd:[0,-.38,1],se:[0,-1,-.38],re:[1,.1,-.4],le:[1,.1,-.4],tl:[-44,48,6,26],x:[0,0,1,1,.6]}),'o'),key(.36,guard)],
  S:[key(.3,g({h:[0,3.85,-.5],hr:[-8,18,0],t:[-20,-2,0],n:[-14,-14,0],lf:[-.85,.28,1.2,-4,0],rf:[1.2,.28,-1.3,60,0],gp:[1.5,-1.15,.35],sd:[.75,-.2,-.65],se:[0,-1,0],re:[.8,0,-1],lh:[1.7,.1,.5],le:[.4,-1,-.5],tl:[-36,70,-8,-28],x:[0,0,1.3,0,.35]})),key(.12,roar(-26,1),'o'),key(.4,roar(-32,1)),key(.42,roar(-18,1)),key(.1,roar(-22,0,{x:[0,0,1,0,.1]}),'o'),key(.3,guard)],
  U:[key(.34,g({h:[0,4.05,0],hr:[-6,12,0],t:[-12,-4,0],n:[4,0,0],rf:[.95,.28,-.4,24,0],lf:[-.95,.28,.3,-20,0],gp:[0,.62,1.2],sd:[0,-1,.1],se:[0,.1,1],re:[1,.2,0],le:[1,.2,0],tl:[-46,62,8,26],x:[0,0,1.25,1,.5]})),key(.13,{...stab,tl:[6,78,6,14]},'i',{tr:'S',ev:'forest'}),key(.75,{...stab,h:[0,2.84,.15]},'o',{ev:'shatter'}),key(.4,guard)],
  T:[key(.12,g({...cutA,h:[0,2.85,.3],gp:[.25,-1.35,1.1],sd:[.1,-.62,.6],se:[0,.7,.62]})),key(.12,{...cutB,h:[0,4.2,.5],gp:[.05,.9,1.4]},'o',{tr:'S',ev:'lift'}),key(.22,{...cutB,h:[0,4.2,.5],gp:[.05,1.1,1.2],sd:[-.05,.98,.15]}),key(.18,guard)],
  A2:[key(.08,{...air,...spin,tl:[4,6,20,40],x:[24,0,.5,0,.3]}),key(.13,{...air,...spin,hr:[20,0,0],tl:[2,4,-6,-10],x:[-168,0,.8,0,.7]},'i',{tr:'T',ev:'sw'}),key(.13,{...air,...spin,hr:[18,0,0],tl:[4,6,-6,-10],x:[-340,0,.8,0,.6]},'l',{tr:'T'}),key(.16,{...air,x:[-360,0,.6,1,.1]})],
  A3:[key(.12,{...air,h:[0,4.5,0],hr:[-10,14,0],t:[-16,0,0],n:[10,-10,0],gp:[.15,1.4,.3],sd:[.05,.3,-1],se:[0,1,.3],re:[1,.5,.2],le:[1,.5,.2],x:[0,0,1.1,1,.6]}),key(.12,{...air,h:[0,4.0,.4],hr:[34,4,0],t:[32,-4,0],n:[-46,0,0],gp:[0,-1.1,1.5],sd:[0,-.8,.8],se:[0,-.8,-.8],re:[1,.1,-.4],le:[1,.1,-.4],tl:[30,60,0,0],x:[0,0,.7,1,1]},'i',{tr:'S',ev:'sw'}),key(.24,{...air,h:[0,4.0,.4],hr:[30,6,0],t:[30,-4,0],n:[-42,0,0],gp:[0,-1.2,1.4],sd:[0,-.9,.7],se:[0,-.7,-.9],re:[1,.1,-.4],le:[1,.1,-.4],x:[0,0,.8,1,.7]}),key(.16,air)],
  G:[key(.13,grab,'o'),key(.1,{...grab,lh:[-.4,.6,1.8]}),key(.18,toss,'o'),key(.22,guard)],
  crush:[key(.12,slump(1),'o'),key(.5,slump(-1)),key(.5,slump(1)),key(.3,slump(-1))],
  charge:[key(.14,g({h:[0,3.0,-.2],hr:[14,26,0],t:[22,-6,0],n:[-6,-20,0],gp:[.3,-1.2,1.3],sd:[-.1,-.8,.5],se:[0,.5,.8],x:[0,0,.3,1,.1]}),'o'),key(.2,g({h:[0,4.0,0],hr:[-8,20,0],t:[-16,-4,0],n:[-6,-20,0],gp:[1.7,-.5,.2],sd:[.75,.35,-.4],se:[0,-1,0],re:[.8,0,-1],lh:[1.8,.5,.3],le:[.3,-1,-.4],tl:[-30,70,16,50],x:[0,0,1.4,0,1]}),'o',{ev:'roar'}),key(.4,g({h:[0,4.05,0],hr:[-8,20,0],t:[-18,-4,0],n:[-8,-20,0],gp:[1.7,-.4,.1],sd:[.75,.4,-.4],se:[0,-1,0],re:[.8,0,-1],lh:[1.85,.6,.2],le:[.3,-1,-.4],tl:[-30,70,16,50],x:[0,0,1.45,0,1]}))],
  burst:[key(.06,g({h:[0,3.1,0],t:[24,-6,0],x:[0,0,.2,0,0]})),key(.1,g({h:[0,3.9,0],hr:[-10,20,0],t:[-20,0,0],n:[-12,-10,0],gp:[1.7,-.4,.3],sd:[.8,.3,-.3],se:[0,-1,0],re:[.8,0,-1],lh:[1.9,.3,.4],le:[.3,-1,-.4],x:[0,0,1.45,0,1]}),'o',{ev:'roar'}),key(.24,guard)],
  hurt:[key(.07,g({h:[0,3.4,-.45],hr:[-10,30,4],t:[-20,8,8],n:[-18,-6,10],lf:[-.85,.28,1.2,-4,0],gp:[.9,-.2,1.0],sd:[-.1,.9,.1],lh:[1.5,.1,.8],le:[1,.2,-.4],tl:[-30,10,-30,-90],x:[0,0,.45,.0,.6]}),'o'),key(.24,g({h:[0,3.3,-.3],hr:[4,32,2],t:[8,-4,4],n:[2,-10,4],gp:[.7,-.5,1.1],x:[0,0,.6,1,.2]}))],
  fall:[key(.1,g({h:[0,3.4,-.2],hr:[-44,16,0],t:[-14,6,0],n:[-14,0,0],lf:[-.85,2.1,2.7,-8,-40],rf:[.95,2.9,2.5,14,-30],gp:[1.4,.1,1.0],sd:[.5,.6,.4],se:[0,-1,.5],lh:[1.3,.7,1.5],le:[1,.2,-.4],tl:[30,60,10,20],x:[0,0,.5,0,.8]}),'o'),key(.45,{...lie,h:[0,1.7,-.2],hr:[-72,10,0],lf:[-.85,1.6,3.2,-8,-60],rf:[.95,2.0,3.0,14,-50],tl:[24,40,12,30]})],
  down:[key(.1,lie,'o'),key(.1,{...lie,h:[0,1.1,-.3]}),key(.12,lie)],
  up:[key(.22,g({h:[0,2.1,0],hr:[22,16,0],t:[24,-10,0],n:[-20,0,0],lf:[-1,.28,1.0,-10,0],rf:[.9,.5,-.9,14,52],gp:[.6,-1.0,1.3],sd:[.05,-.8,.5],se:[0,.5,.8],tl:[-20,40,10,40],x:[0,0,.6,0,.3]})),key(.22,guard)],
  win:[key(.4,g({h:[0,4.0,0],hr:[-6,16,0],t:[-14,-4,0],n:[-6,-8,0],rf:[.95,.28,-.4,24,0],lf:[-.95,.28,.3,-16,0],gp:[.2,1.3,.8],sd:[-.15,1,0],se:[0,0,1],re:[1,.2,0],le:[1,.2,0],tl:[-40,60,14,40],x:[0,0,1.35,1,1]}),'o'),key(.7,{...stand,x:[0,0,1.1,1,.3]})]
};
const W=o=>o.getWorldPosition(v3()),loc=(x,y,z)=>root.localToWorld(v3(x,y,z)),R=Math.random,rq=(a,b)=>lerp(a,b,R());
const EV={
  sw(){},lift(){const p=loc(0,.1,3);fx.burst(p,6,2,.8,.2);for(let i=0;i<4;i++){const q=loc(rq(-.6,.6),0,2.6+i*.6);fx.erupt(q.x,q.z,rq(1.1,1.8),i*.015,.45,.2,root.rotation.y)}},roar(){const p=loc(0,.1,0);fx.ring(p,col,7);fx.burst(p,16,5,1.2,.3);fx.shards(loc(0,4,1),14,6,.8,.8)},cut(){const p=loc(0,.05,4.4);fx.burst(p,6,1.8,.8,.18)},
  whip(){for(let i=0;i<9;i++){const a=lerp(-1,1,i/8),q=loc(Math.sin(a)*4.6,.4,Math.cos(a)*4.6);fx.puff(q,v3(rq(-1,1),rq(.3,1),rq(-1,1)),1.2,.8,.2)}},
  cleave(){const p=W(tipB);p.y=.1;fx.shards(p,26,5.5,1.1,1.1);fx.burst(p,20,3.4,1.4,.3);fx.frost(loc(0,0,7),10);for(let i=0;i<13;i++){const q=loc(rq(-.6,.6),0,4.4+i*.56);fx.erupt(q.x,q.z,rq(.9,1.4)+i*.1,i*.024,.75+i*.02,.4,root.rotation.y+rq(-.7,.7))}fx.shake(.5)},
  forest(){const c=loc(0,0,1.6);fx.shards(c,40,6,1.2);fx.burst(c,34,6.5,1.7,.34);fx.frost(c,19);fx.ring(c,col,16);[[3.3,8,1.6],[5.2,12,2.6],[7.4,14,3.6]].forEach(([r,n,h],k)=>{for(let i=0;i<n;i++){const a=i/n*6.283+k*.3+rq(-.12,.12),q=r+rq(-.35,.35);fx.erupt(c.x+Math.sin(a)*q,c.z+Math.cos(a)*q,h*rq(.65,1.2),.02+k*.07+R()*.05,9,.34,a)}});fx.shake(.65)},
  shatter(){fx.shatter()}
};
const col=[.45,.78,1.2];
/* close a fist round the hilt: G grip point and ax blade axis, both in torso space */
const hi=new T.Matrix4(),hq=new T.Quaternion(),tqi=new T.Quaternion(),fq=new T.Quaternion(),tq=new T.Quaternion(),qf=new T.Quaternion(),dn=v3(0,-1,0),ID=new T.Quaternion(),bm=new T.Matrix4(),eu=new T.Euler();
const G=v3(),ax=v3(),ed=v3(),wt=v3(),got=v3(),er=v3(),hint=v3(),fr=v3(),bx=v3(),by=v3(),bz=v3(),va=v3(),vb=v3();
function hold(j,m,w){
  const gx=G.x*m-SX,gy=G.y-SY,gz=G.z;if(w>=1)wt.set(gx,gy+.3,gz-.25);else wt.set(lerp(fr.x,gx,w),lerp(fr.y,gy+.3,w),lerp(fr.z,gz-.25,w));
  for(let n=0;n<4;n++){reach(j.sho,j.elb,1.32,1.28,wt,hint,-1);qf.copy(j.sho.quaternion).multiply(j.elb.quaternion);
    bz.set(ax.x*m,ax.y,ax.z).applyQuaternion(tq.copy(qf).invert());by.set(0,1,0).addScaledVector(bz,-bz.y);if(by.lengthSq()<.04)by.set(1,0,0).addScaledVector(bz,-bz.x);by.normalize();bx.crossVectors(by,bz);j.wri.quaternion.setFromRotationMatrix(bm.makeBasis(bx,by,bz));if(w<1)j.wri.quaternion.slerp(ID,1-w);
    got.set(0,-1.32,0).applyQuaternion(j.sho.quaternion).add(er.set(0,-1.28,0).applyQuaternion(qf)).add(er.copy(GO).applyQuaternion(j.wri.quaternion).applyQuaternion(qf));
    if(n<3)wt.add(er.set(gx,gy,gz).sub(got).multiplyScalar(w))}
  got.x+=SX;got.y+=SY;got.x*=m;
}
let pty=0,bl=0;
function apply(p,t,dt){
  const c=calm?0:1,br=Math.sin(t*1.7)*c;
  hero.rotation.y=p.x[0]*D;hips.position.set(p.h[0],p.h[1]+br*.022,p.h[2]);hips.rotation.set(p.hr[0]*D,p.hr[1]*D,p.hr[2]*D,'YXZ');
  torso.rotation.set(p.t[0]*D+br*.014,p.t[1]*D,p.t[2]*D,'YXZ');head.rotation.set(p.n[0]*D-br*.012,p.n[1]*D,p.n[2]*D,'YXZ');jaw.rotation.x=p.x[4]*.62+(p.x[1]>.3?Math.sin(t*40)*.03:0);
  hips.updateMatrix();torso.updateMatrix();hi.copy(hips.matrix).invert();hq.copy(hips.quaternion).invert();
  for(const s of'RL'){const j=J[s],m=s=='R'?1:-1,f=p[s=='R'?'rf':'lf'],y=(f[3]+m*12)*D;va.set(f[0],f[1],f[2]).applyMatrix4(hi);va.x=va.x*m-HX;vb.set(Math.sin(y),.3,Math.cos(y)).applyQuaternion(hq);vb.x*=m;reach(j.hip,j.knee,2.05,1.95,va,vb,1);
    fq.copy(hq).multiply(tq.setFromEuler(eu.set(f[4]*D,f[3]*D,0,'YXZ')));if(m<0){fq.y*=-1;fq.z*=-1}j.ank.quaternion.copy(tq.copy(j.hip.quaternion).multiply(j.knee.quaternion).invert()).multiply(fq);
    va.copy(dn).applyQuaternion(j.hip.quaternion);j.tas.rotation.set(-Math.atan2(va.z,Math.max(.2,-va.y))*.6,0,.1+Math.max(0,va.x)*.8)}
  tqi.copy(hips.quaternion).multiply(torso.quaternion).invert();ax.set(...p.sd).normalize().applyQuaternion(tqi);ed.set(...p.se).applyQuaternion(tqi);
  G.set(p.gp[0],p.gp[1]+1.5+br*.02,p.gp[2]);hint.set(...p.re);hold(J.R,1,1);
  G.copy(got);sword.position.copy(got);by.copy(ax);bz.copy(ed).addScaledVector(by,-ed.dot(by));if(bz.lengthSq()<1e-4)bz.set(by.y,by.z,by.x).addScaledVector(by,-(by.y*by.x+by.z*by.y+by.x*by.z));bz.normalize();bx.crossVectors(by,bz);sword.quaternion.setFromRotationMatrix(bm.makeBasis(bx,by,bz));
  const lw=clamp(p.x[3],0,1);G.addScaledVector(ax,-.62);fr.set(...p.lh);hint.set(...p.le);hold(J.L,-1,lw);J.L.shut.scale.setScalar(lw>.45?1:.001);J.L.open.scale.setScalar(lw<=.45?1:.001);
  for(const s of'RL'){va.copy(dn).applyQuaternion(J[s].sho.quaternion);J[s].pad.quaternion.identity().slerp(tq.setFromUnitVectors(dn,va),.36)}
  setHood(p.x[2]+Math.sin(t*1.7+.5)*.03*c+(p.x[1]>.3?Math.sin(t*34)*.025:0));
  // tail: each link chases the pose a little later than the one before it
  const ty=p.x[0]+180;if(Math.abs(ty-pty)>180){const s=Math.round((ty-pty)/360)*360;for(const q of tail)q.y+=s}pty=ty;
  va.set(0,-.02,-.6).applyMatrix4(hips.matrix);
  for(let i=0;i<NT;i++){const q=tail[i],u=i/(NT-1),k=dt>.001&&!calm?1-Math.exp(-dt*lerp(38,11,u)):dt>.001?1:0,w=Math.sin(t*1.5-i*.42)*c;
    q.p=lerp(q.p,lerp(p.tl[0],p.tl[1],u**1.15)+w*2.5*u,k);q.y=lerp(q.y,ty-lerp(p.tl[2],p.tl[3],u)+w*(3+7*u),k);const a=(q.y-p.x[0])*D,e=q.p*D;by.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
    vb.copy(va).addScaledVector(by,TL);const fl=q.r+.05;if(vb.y<fl){vb.y=fl;by.copy(vb).sub(va).normalize();vb.copy(va).addScaledVector(by,TL)}
    bz.set(0,1,0).addScaledVector(by,-by.y);if(bz.lengthSq()<.01)bz.set(0,0,-1);bz.normalize();bx.crossVectors(by,bz);q.g.position.copy(va);q.g.quaternion.setFromRotationMatrix(bm.makeBasis(bx,by,bz));va.copy(vb)}
  // breath
  if(p.x[1]>.4&&dt>.001){root.updateMatrixWorld(true);const o=head.localToWorld(v3(0,.2,.75)),d=v3(0,-.05,1).transformDirection(head.matrixWorld);for(let i=0;i<Math.ceil(dt*200);i++)fx.puff(o.clone().addScaledVector(d,rq(0,.6)),d.clone().multiplyScalar(rq(17,25)).add(v3(rq(-1,1),rq(-1,1),rq(-1,1)).multiplyScalar(1.6)),rq(.35,.6),rq(.42,.62),.5,3.8);if(R()<dt*40)fx.shot(o,d,17);
    bl+=dt;if(bl>.09){bl=0;const q=loc(rq(-1.2,1.2),0,rq(5.5,10));fx.erupt(q.x,q.z,rq(.6,1.3),.12,.7,.45,root.rotation.y+rq(-.4,.4))}}
}
const trails={S:new Trail(scene,tipA,tipB,[.01,.03,.07],[.3,.6,1.02]),T:new Trail(scene,...tail.tip,[.01,.03,.07],[.3,.6,1.02])};
const rig=player({clips,guard,arc:['gp','sd','se','lh'],apply,event:e=>EV[e](),trails});
rig.clips=clips;rig.g=g;rig.stand=clips.stand[0].p;rig.at={a:()=>W(tipA),b:()=>W(tipB),s:()=>W(sword)};rig.root=root;rig.col=col;rig.mats=M;rig.chest=()=>torso.localToWorld(v3(0,1.2,.6));rig.flip=sk.flip;rig.air=()=>{};rig.head=()=>W(head);
rig.stats={name:'เหมันต์',walk:7,back:5.6,jump:22.5,jumps:1,glide:0,dash:24};
/* same fields as Veha's moves */
rig.moves={
  L1:{hit:[{a:.17,b:.3,x:[-.5,6.4],y:[0,7],d:7,st:.44,kb:4}],lu:[[.05,.24,10]],can:.25,next:'L2'},
  L2:{hit:[{a:.12,b:.28,x:[-.5,6.2],y:[0,9],d:7,st:.46,kb:4}],lu:[[0,.22,9]],can:.24,next:'L3'},
  L3:{hit:[{a:.27,b:.44,x:[-1,6.6],y:[0,5],d:10,st:.55,kb:16,up:10}],lu:[[.1,.4,7]]},
  T:{hit:[{a:.13,b:.3,x:[-.5,5.8],y:[0,9],d:8,st:.5,kb:2.4,up:22}],lu:[[0,.22,8]]},
  G:{hit:[{a:.12,b:.23,x:[-.5,4.2],y:[0,6],d:16,st:.5,kb:12,thr:1}],lu:[[0,.16,13]]},
  A2:{hit:[{a:.12,b:.34,x:[-3,5.8],y:[-3,6],d:7,st:.45,kb:3,up:12}],air:1},
  A3:{hit:[{a:.13,b:.36,x:[-1,5.6],y:[-5,6],d:12,st:.5,kb:5,sp:1}],air:1},
  A:{hit:[{a:.16,b:.42,x:[-.8,5.8],y:[-4,8],d:8,st:.45,kb:3,up:12}],air:1},
  H:{hit:[{a:.46,b:.62,x:[-.5,6.6],y:[0,8],d:14,st:.6,kb:13,up:10},{a:.5,b:.86,line:19,x:[3.5,0],y:[0,1.6],d:9,st:.5,kb:7,up:8,far:1}],lu:[[.3,.5,9]],armor:[.06,.46]},
  S:{hit:[0,1,2,3].map(i=>({a:.42+i*.2,b:.6+i*.2,x:[1,10.5],y:[0,6.2],d:4.5,st:.32,kb:3.4,far:1})),cost:35},
  U:{hit:[{a:.48,b:.68,x:[-6.8,8.6],y:[0,2.6],d:28,st:.7,kb:11,up:14,chip:.3}],cost:100}
};
rig.show=v=>{root.visible=v;for(const o of sk.meshes)o.visible=v;if(!v)for(const k in trails){const q=trails[k];q.h.length=0;q.live=false;q.m.visible=false}};
return rig;
}
