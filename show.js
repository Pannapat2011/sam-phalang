// The film: what happens when, where the camera goes, and the buttons.
import {T,v3,lerp,clamp,calm} from './core.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {makeWorld,makeLens,G,ss} from './world.js';
import {Q,thin} from './vfx.js';
import {makeVeha} from './veha.js';import {makeHemant} from './hemant.js';import {makeKhacha} from './khacha.js';
import * as pv from './p_veha.js';import * as ph from './p_hemant.js';import * as pk from './p_khacha.js';import * as pf from './p_fight.js';import * as pa from './p_all.js';
import {sound} from './sound.js';

const $=i=>document.getElementById(i),low=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<1100;Q.k=low?.5:1;
const R=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=!low;R.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(R.domElement);
const step=(p,m)=>{$('msg').textContent='กำลังโหลด '+p+'%';marks[p]=Math.round(performance.now())},marks={},scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,700),rest=()=>new Promise(r=>setTimeout(r));
step(5);await rest();const W=makeWorld(R,scene,low);step(15);await rest();
const mute=new Proxy({},{get:()=>()=>{}}),rigs={};
for(const[k,f]of[['veha',makeVeha],['hemant',makeHemant],['khacha',makeKhacha]]){rigs[k]=f(scene,mute);rigs[k].root.scale.x=1;rigs[k].flip(false);step(15+Object.keys(rigs).length*12);await rest()}

/* ---------- chapters ---------- */
const CH=[{id:'open',d:6.4,pal:[.2,0,0,.85],cast:[],m:pa.open},{id:'veha',d:17,pal:[1,0,0,0],env:'veha',cast:['veha'],m:pv},{id:'hemant',d:17.6,pal:[0,1,0,0],env:'hemant',cast:['hemant'],m:ph},{id:'khacha',d:18,pal:[0,0,1,0],env:'khacha',cast:['khacha'],m:pk},{id:'fight',d:pf.LEN,pal:[.3,0,0,.9],floor:'torn',far:.8,env:'all',cast:['veha','hemant','khacha'],m:pf},{id:'all',d:20,pal:[.12,0,0,1],env:'all',cast:['veha','hemant','khacha'],m:pa}];
let at=0;for(const c of CH){c.t0=at;at+=c.d;c.fx=c.m.make(scene,low);if(c.fx.poses)for(const k of c.cast)c.fx.poses(rigs[k],k);await rest()}const END=at;step(60);await rest();
{const o=(i,L)=>L.map(([t,...q])=>[CH[i].t0+t,...q]);sound.cues([...o(0,[[2.3,'drop',0],[2.75,'drop',1],[3.2,'drop',2]]),...o(1,[[1.7,'gather'],[4.2,'gather'],[6.4,'wings'],[8.6,'chime'],[10.2,'wings'],[10.9,'rise',1.2],[pv.IM,'boom'],[pv.IM+.05,'splash'],[13.4,'chime']]),...o(2,[[1.5,'rise',1.2],[ph.ST,'freeze'],[4.2,'freeze'],[ph.OP,'bloom'],[8,'chime'],[ph.SH-.7,'rise',.6],[ph.SH,'shatter'],[12.6,'chime']]),...o(3,[[1.3,'fire'],...pk.HITS.map(t=>[t,'hit']),[5,'fire'],[pk.EB,'rise',1.6],[8.6,'roar'],[pk.GO,'step'],[10.5,'step'],[10.85,'step'],[11.2,'step'],[11.5,'step'],[11.8,'step'],[pk.IK,'boom'],[pk.IK+.1,'fire'],[13.6,'fire']]),...o(4,pf.CUES),...o(5,[[1.9,'gather'],[3.4,'meet'],[7.1,'rise',1],[pa.NV,'nova'],[11,'chime'],[15,'chime']])])}
const CAM={
  open:[[0,0,2.2,26,0,9,-10,44],[3.2,-1,2,22,0,5,-8,44],[6.4,1,3,16,0,4,-6,40]],
  veha:[[0,-6.4,1.1,8.6,0,5,0,36],[2.2,-2.4,1.5,13.4,0,4.8,0,37],[5.6,7,2.4,20,0,6.4,0,41],[7,3.5,2.8,29,0,9.4,0,45],[8.8,-3,5,50,0,8,-2,47],[10.2,-8,5,51,0,9,-2,47],[11.5,-3,7,50,0,15,-2,48],[12.2,0,5,42,0,7.5,0,47],[13.1,3,4.4,35,0,6.2,0,45],[15,8,2.8,22,0,5,0,39],[17,9.4,2.4,15.5,0,4.7,0,35]],
  hemant:[[0,5,1.2,9,0,5,0,36],[17.6,5,4,20,0,5,0,40]],khacha:[[0,5,1.2,9,0,5,0,36],[18,5,4,20,0,5,0,40]],all:[[0,0,3,24,0,6,0,40],[20,0,3,30,0,12,0,46]],...ph.CAM&&{hemant:ph.CAM},...pk.CAM&&{khacha:pk.CAM},fight:pf.CAM,...pa.CAM&&{all:pa.CAM},...pa.open.CAM&&{open:pa.open.CAM}};
/* smooth path through the keys; two keys at the same moment make a cut */
function path(K,u){let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0];if(h<=0||u>=b[0])return b.slice(1);if(u<=a[0])return a.slice(1);const p=K[i-1],n=K[i+2],s=(u-a[0])/h,s2=s*s,s3=s2*s,cutA=!p||p[0]===a[0],cutB=!n||n[0]===b[0];
  return a.slice(1).map((v,j)=>{const w=b[j+1],d=(w-v)/h,ma=cutA?d*.6:(w-p[j+1])/(b[0]-p[0]),mb=cutB?d*.6:(n[j+1]-v)/(n[0]-a[0]);return(2*s3-3*s2+1)*v+(s3-2*s2+s)*h*ma+(3*s2-2*s3)*w+(s3-s2)*h*mb})}

/* ---------- picture ---------- */
const comp=new EffectComposer(R,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:low?0:4})),bloom=new UnrealBloomPass(new T.Vector2(4,4),.5,.6,.95),lens=makeLens(),lu=lens.uniforms;{const m=bloom.materialHighPassFilter;m.fragmentShader=m.fragmentShader.replace(/vec4 texel = texture2D\( tDiffuse, vUv \);/,'vec4 texel=texture2D(tDiffuse,vUv);texel.rgb=(texel.r+texel.g+texel.b<1e5)?clamp(texel.rgb,0.,9.):vec3(0.);')}comp.addPass(new RenderPass(scene,cam));comp.addPass(bloom);comp.addPass(new OutputPass());comp.addPass(lens);
const MAX=Math.min(devicePixelRatio||1,low?1.5:2);let pr=MAX,level=0;
/* four levels of detail. The device is timed on a heavy moment before the film starts, and again while it plays */
const LV=[{s:low?0:4,m:low?384:896,sh:!low,p:MAX,n:1},{s:low?0:4,m:low?384:640,sh:false,p:Math.min(MAX,1.25),n:.85},{s:low?0:2,m:low?320:512,sh:false,p:Math.min(MAX,1),n:.7,h:1},{s:0,m:384,sh:false,p:Math.min(MAX,.8),n:.55,h:1},{s:0,m:256,sh:false,p:Math.min(MAX,.62),n:.4,h:1}];
function detail(l){level=l;const q=LV[l];pr=q.p;W.half=!!q.h;thin(q.n);W.gr.getRenderTarget().setSize(q.m,q.m);if(R.shadowMap.enabled!==q.sh){R.shadowMap.enabled=q.sh;W.sun.castShadow=q.sh;scene.traverse(o=>{if(o.material?.lights!==false&&o.material)o.material.needsUpdate=true})}for(const t of[comp.renderTarget1,comp.renderTarget2])if(t.samples!==q.s){t.samples=q.s;t.dispose()}size()}
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr);comp.setPixelRatio(pr);R.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h;lu.as.value=w/h}

/* ---------- looking around ---------- */
const eye={yaw:0,pitch:0,zoom:1,y:0,p:0,z:1},fingers=new Map();let gap=0;
const cv=R.domElement;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
cv.onpointermove=e=>{const f=fingers.get(e.pointerId);if(!f)return;const dx=e.clientX-f[0],dy=e.clientY-f[1];fingers.set(e.pointerId,[e.clientX,e.clientY]);if(fingers.size===1){eye.yaw-=dx*.0062;eye.pitch=clamp(eye.pitch+dy*.005,-1.2,1.35)}else{const[a,b]=[...fingers.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)eye.zoom=clamp(eye.zoom*gap/g,.35,2.4);gap=g}turned()};
cv.onpointerup=cv.onpointercancel=e=>{fingers.delete(e.pointerId);gap=0};cv.addEventListener('wheel',e=>{e.preventDefault();eye.zoom=clamp(eye.zoom*Math.exp(e.deltaY*.0011),.35,2.4);turned()},{passive:false});
const turned=()=>{$('back').hidden=Math.abs(eye.yaw)+Math.abs(eye.pitch)+Math.abs(eye.zoom-1)<.02};
$('back').onclick=()=>{eye.y=Math.atan2(Math.sin(eye.y),Math.cos(eye.y));eye.yaw=eye.pitch=0;eye.zoom=1;turned()};

/* ---------- one moment of the film ---------- */
const tg=v3(),pos=v3(),dv=v3();let now=0,cur=null,shake=0,clockT=0;
const F={at(L,c,u){W.ripples(L.filter(q=>q[0]<=u&&u-q[0]<9).slice(-8).map(q=>[q[1],q[2],cur.t0+q[0],q[3],q[4]??c]))},
  kick(k){shake=calm?0:Math.max(shake,k)},bend(x,y,z,e,sp,k){dv.set(x,y,z).project(cam);if(dv.z<1&&!calm)lu.sh.value.set(dv.x*.5+.5,dv.y*.5+.5,e*sp,k*Math.exp(-e*2.4))},
  zoom(k,x,y,z){if(k<=.01||calm)return;dv.set(x,y,z).project(cam);lu.zb.value=k;lu.zc.value.set(dv.x*.5+.5,dv.y*.5+.5)},flash(c,a){lu.wh.value.set(...c,a*(calm?.2:.8))}};
function cast(k,L,u,dt,jump){const r=rigs[k];let i=0;while(i<L.length-1&&u>=L[i+1][0])i++;if(jump||r.cue!==i||r.ch!==cur.id){r.cue=i;r.ch=cur.id;const e=u-L[i][0];if(jump&&i)r.play(L[i-1][1],1.4);r.play(L[i][1]);if(jump){for(let s=Math.min(e,3);s>0;s-=.05)r.update(Math.min(.05,s));return}}if(dt>0)r.update(dt)}
function show(t,dt,jump){
  const c=CH.findLast(q=>t>=q.t0)??CH[0],u=t-c.t0;now=t;G.T.value=t;
  if(c!==cur){for(const q of CH)if(q!==c)q.fx.hide?.();for(const q of CH)if(q!==c)for(const m of q.fx.all??=q.fx.list())m.visible=false;cur=c;jump=true;for(const k in rigs)rigs[k].show(c.cast.includes(k));scene.environment=W.envs[c.env??'all'];W.place(c.pal,c.floor);title(c)}
  W.aurora(jump);W.clear();W.ripples([]);lu.sh.value.w=0;lu.zb.value=0;lu.wh.value.w=0;shake=0;lu.t.value=t;
  // camera
  const k=path(CAM[c.id],u),as=cam.aspect,far=as<1.6?(1.6/as)**(c.far??.62):1;tg.set(k[3],k[4],k[5]);pos.set(k[0],k[1],k[2]).sub(tg);const a=1-Math.exp(-clockD*9);eye.y=lerp(eye.y,eye.yaw,a);eye.p=lerp(eye.p,eye.pitch,a);eye.z=lerp(eye.z,eye.zoom,a);
  let r=pos.length()*far*eye.z,az=Math.atan2(pos.x,pos.z)+eye.y,el=clamp(Math.asin(clamp(pos.y/pos.length(),-1,1))+eye.p,-1.3,1.45);pos.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(r).add(tg);if(pos.y<.5)pos.y=.5;
  cam.fov=k[6];cam.position.copy(pos);cam.lookAt(tg);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  for(const q of c.cast){const g=c.fx.roots?.[q]??c.fx.root;g?.(rigs[q].root,u,q);cast(q,c.fx.cast?.[q]??c.fx.clips,u,dt,jump)}
  c.fx.look(W,u,F,rigs,t);
  if(shake>.01){const q=shake*shake*.5;clockT+=clockD;cam.position.x+=(Math.sin(t*71)+Math.sin(t*113+2))*q;cam.position.y=Math.max(.4,cam.position.y+(Math.sin(t*89+1)+Math.sin(t*131))*q);cam.rotateZ(Math.sin(t*97)*q*.02);cam.updateMatrixWorld()}
  lu.fd.value=Math.max(1-ss(0,.55,u),c===CH.at(-1)?0:ss(c.d-.5,c.d-.04,u));lu.ca.value=.0011+lu.sh.value.w*.004;
}
const draw=()=>comp.render();

/* ---------- words on screen ---------- */
const NAMES={open:['สามพลัง','เวหา เหมันต์ คชา'],veha:['เวหา','พายุขนนกแสง'],hemant:['เหมันต์','ดอกไม้น้ำแข็ง'],khacha:['คชา','ช้างเพลิง'],fight:['ต่อสู้','สามคน พร้อมกัน ไม่มีใครยอมใคร'],all:['สามพลัง','เมื่อทุกพลังมาพบกัน']},TIN={open:[3.5,6],veha:[.7,4.6],hemant:[.7,4.6],khacha:[.7,4.6],fight:[.4,3.1],all:[13.2,1e9]};
function title(c){const[a,b]=NAMES[c.id];$('t1').textContent=a;$('t2').textContent=b;const e=$('title');e.style.transition='none';e.classList.remove('on');e.dataset.c=c.id;void e.offsetWidth;e.style.transition=''}
const fmt=()=>{const c=cur,u=now-c.t0,[a,b]=TIN[c.id];$('title').classList.toggle('on',u>a&&u<b)};

/* ---------- playing ---------- */
let playing=true,slow=false,rate=1,film=0,clockD=0,last=0,idle=0,seen=0,was=0,settled=false;const past=[];
const seek=t=>{film=clamp(t,0,END+60);show(film,0,true);sound.jump(film)};
const setPlay=p=>{playing=p;$('play').setAttribute('aria-label',p?'หยุดภาพ':'เล่น');$('play').dataset.p=p?1:0;sound.run(p)};
function bar(){const v=Math.min(1,film/END),end=film>=END-.05;$('fill').style.transform=`scaleX(${v})`;if(document.activeElement!==$('seek')||playing)$('seek').value=Math.min(film,END);for(const b of document.querySelectorAll('#chap button'))b.setAttribute('aria-current',b.dataset.c===cur.id);$('again').hidden=!end;fmt()}
$('play').onclick=()=>{if(film>=END-.05)seek(0),setPlay(true);else setPlay(!playing)};$('slow').onclick=()=>{slow=!slow;$('slow').setAttribute('aria-pressed',slow)};$('again').onclick=()=>{seek(0);setPlay(true)};
$('seek').max=END;$('seek').oninput=()=>seek(+$('seek').value);for(const b of document.querySelectorAll('#chap button'))b.onclick=()=>{seek(CH.find(c=>c.id===b.dataset.c).t0+.02);setPlay(true)};
$('snd').onclick=()=>{const on=sound.toggle(film,playing);$('snd').setAttribute('aria-pressed',on);$('snd').textContent=on?'เสียงเปิด':'เปิดเสียง'};
let clean=false;$('hide').onclick=()=>{clean=true;document.body.classList.add('quiet')};
const awake=()=>{idle=0;document.body.classList.remove('quiet')};addEventListener('pointermove',e=>{if(!clean||e.pointerType!=='mouse')awake()});addEventListener('pointerdown',()=>{clean=false;awake()});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;awake();const k=e.code;if(k==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}else if(k==='KeyS')$('slow').click();else if(k==='KeyH')$('hide').click();else if((k==='ArrowLeft'||k==='ArrowRight')&&e.target!==$('seek')){e.preventDefault();seek(film+(k==='ArrowLeft'?-2:2))}else if(/^Digit[1-5]$/.test(k))document.querySelectorAll('#chap button')[+k.at(-1)-1].click()});

function tick(dt){clockD=dt;rate=lerp(rate,playing?(slow?.18:1):0,1-Math.exp(-dt*7));if(!playing&&rate<.004)rate=0;const d=dt*rate*(cur.m.pace?.(film-cur.t0)??1);film+=d;show(film,d,false);sound.tick(film,rate,cur.id,film-cur.t0);idle+=dt;if(idle>3.6&&playing&&film<END&&!document.querySelector('#ui :focus-visible'))document.body.classList.add('quiet');bar()}
size();addEventListener('resize',()=>{size()});document.addEventListener('visibilitychange',()=>sound.run(!document.hidden&&playing));
// every power is drawn once while the curtain is down, so nothing stutters later. Shadows come in only on fast devices, because turning them on means preparing every material again
detail(1);for(const c of CH){c.fx.all=c.fx.list();for(const m of c.fx.all)m.visible=true}
const extra=[...Object.values(W.skies),...Object.values(W.floors)].map(m=>{const o=new T.Mesh(W.sky.geometry,m);o.frustumCulled=false;scene.add(o);return o});
// prepared under the same conditions they are drawn in (a studio light set, an off-screen picture), otherwise all of it would be prepared twice
scene.environment=W.envs.all;R.setRenderTarget(comp.renderTarget1);{const ready=()=>{const P=R.info.programs;return P.filter(p=>p.isReady()).length/P.length},tm=setInterval(()=>{try{step(Math.round(60+26*ready()))}catch{}},200);try{await R.compileAsync(scene,cam)}catch{}clearInterval(tm)}R.setRenderTarget(null);for(const o of extra)scene.remove(o);step(86);await rest();
for(const c of CH)for(const m of c.fx.all)m.visible=false;
const gl=R.getContext(),px=new Uint8Array(4),timed=()=>{draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)};
const warm=async(a,b)=>{const J=CH.flatMap((c,i)=>{const n=Math.ceil(c.fx.all.length/6);return Array.from({length:Math.max(1,n)},(_,k)=>[c,k])});let i=0;for(const[c,k]of J){show(c.t0+c.d*.5,0,true);c.fx.all.forEach((m,j)=>m.visible=(j/6|0)===k);timed();step(Math.round(lerp(a,b,++i/J.length)));await rest()}for(const c of CH)for(const m of c.fx.all)m.visible=false;cur=null};
await warm(86,96);const bench=()=>{let w=0;for(const t of[CH[1].t0+5,CH[3].t0+9]){show(t,0,true);timed();const a=performance.now();timed();timed();w=Math.max(w,(performance.now()-a)/2)}return w};
{let l=1,ms=bench();await rest();if(ms<9){detail(0);if(LV[0].sh)await warm(96,98);if(bench()>15)detail(1)}
else{let was=ms;while(ms>=[0,24,29,29,99][l]&&l<LV.length-1){detail(++l);ms=bench();await rest();if(l>1&&ms>was*.88){detail(--l);break}was=ms}}} // stop where less detail no longer buys speed
show(0,0,true);draw();$('load').hidden=true;$('ui').hidden=false;setPlay(true);turned();
R.setAnimationLoop(n=>{const raw=(n-last)/1000||0;last=n;tick(Math.min(.1,raw));draw();if(!settled&&raw<.5&&++seen>30&&past.push(raw)>=90){const mid=past.sort((x,y)=>x-y)[45];past.length=seen=0;if(was&&mid>was*.88){detail(level-1);settled=true}else if(mid>.036&&level<LV.length-1){was=mid;detail(level+1)}else was=0}});
step(100);window.film={marks,detail,show:(t,d)=>{film=t;show(t,d,false)},get level(){return level},seek(t){film=t;clockD=0;show(t,0,true)},tick,draw,rigs,W,CH,END,eye,cam,R,scene,get t(){return film},stop(){R.setAnimationLoop(null)},info(){R.info.autoReset=false;R.info.reset();draw();return{calls:R.info.render.calls,tri:R.info.render.triangles}}};
