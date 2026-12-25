// Shared modelling and animation tools for both fighters.
import * as T from 'three';
import {toCreasedNormals,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T,toCreasedNormals,mergeGeometries};
export const D=Math.PI/180,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),v3=(...a)=>new T.Vector3(...a),Y=v3(0,1,0);
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const rng=seed=>{const rnd=()=>(seed=seed*16807%2147483647)/2147483647;return{rnd,rr:(a,b)=>lerp(a,b,rnd())}};
export const NOISE=`float h31(vec3 p){p=fract(p*.3183+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

/* ---------- materials: hoarfrost on upward faces, and ice with depth ---------- */
const VARY='varying vec3 vFp,vFn,vCm;\n',VBODY=`#include <begin_vertex>
 vFp=position;vFn=normal;mat4 mM=modelMatrix;
 #ifdef USE_INSTANCING
 mM=modelMatrix*instanceMatrix;
 #endif
 #ifdef USE_SKINNING
 mM=modelMatrix*bindMatrixInverse*boneMatX;
 #endif
 vCm=(inverse(mM)*vec4(cameraPosition,1.)).xyz-position;`;
export const frosty=(m,a)=>{m.onBeforeCompile=s=>{s.vertexShader=VARY+s.vertexShader.replace('#include <begin_vertex>',VBODY);
  s.fragmentShader=VARY+s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
  {float q=vn(vFp*4.)*.6+vn(vFp*11.)*.3+vn(vFp*31.)*.18;float f=smoothstep(.66,.98,vFn.y*.62+q*.8-.1)*${a.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.83,.97),f);roughnessFactor=mix(roughnessFactor,.8,f);metalnessFactor=mix(metalnessFactor,.0,f);}`).replace('#include <opaque_fragment>','outgoingLight=min(outgoingLight,vec3(1.9));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'fr'+a;return m};
export const iceMat=glow=>{const m=new T.MeshPhysicalMaterial({color:'#8fbfe8',metalness:0,roughness:.2,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.8,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.vertexShader=VARY+s.vertexShader.replace('#include <begin_vertex>',VBODY);
  s.fragmentShader=VARY+s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {vec3 V=normalize(vCm),N=normalize(vFn+vec3(1e-5));float nv=dot(V,N);N*=nv<0.?-1.:1.;nv=clamp(abs(nv),0.,1.);vec3 rd=refract(-V,N,.76);float cr=0.;
   for(int i=1;i<4;i++){float f=float(i);vec3 q=vFp*2.3+rd*f*.42;float w=vn(q)*.7+vn(q*2.7)*.3;cr+=(1.-smoothstep(0.,.045,abs(w-.5)))*(1.05-f*.25);}
   float cl=vn(vFp*1.4+rd*.9)*.65+vn(vFp*5.+rd*1.6)*.35;float fr=pow(1.-nv,2.6);
   diffuseColor.rgb=mix(vec3(.008,.035,.12),vec3(.2,.42,.74),smoothstep(.35,.85,cl)*.7+fr*.3);
   totalEmissiveRadiance+=(mix(vec3(.002,.02,.09),vec3(.03,.17,.42),cl)*.6+vec3(.42,.74,1.)*cr*.26+vec3(.3,.6,1.)*fr*.6)*${glow.toFixed(2)};}`).replace('#include <opaque_fragment>','outgoingLight=min(outgoingLight,vec3(1.5));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'ice'+glow;return m};

/* ---------- surface tools ----------
   surf   body from cross-sections [y, half width, front depth, back depth, squareness, z shift]
   plate  faceted armour panel with a hard chamfer, following a surf
   quill  knife-edged blade with a raised spine: rows [x, low, spine, high] */
export const tuv=(n,u,v)=>[(n%4+.012+u*.976)/4,1-((n>>2)+1-(.012+v*.976))/2];
export const add=(p,g,m,s=true)=>{if(m.userData.atlas&&!g.userData.art){const u=g.attributes.uv,q=tuv(7,.5,.5);for(let i=0;i<u.count;i++)u.setXY(i,...q)}
  const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=s;p.add(o);return o};
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
export function surf(rows){
  rows=rows.map(r=>[r[0],r[1],r[2],r[3],r[4]??2.4,r[5]??0]).sort((a,b)=>a[0]-b[0]);
  const at=y=>{let i=0;while(i<rows.length-2&&y>rows[i+1][0])i++;const p1=rows[i],p2=rows[i+1],p0=rows[i-1]??p1,p3=rows[i+2]??p2,t=clamp((y-p1[0])/(p2[0]-p1[0]),0,1);
    return p1.map((_,k)=>{const a=p0[k],b=p1[k],c=p2[k],d=p3[k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)})};
  const f=(a,y)=>{const q=at(y),s=Math.sin(a),c=Math.cos(a),e=2/q[4];return v3(Math.sign(s)*Math.abs(s)**e*Math.max(q[1],.001),y,Math.sign(c)*Math.abs(c)**e*Math.max(c>0?q[2]:q[3],.001)+q[5])};
  f.y0=rows[0][0];f.y1=rows.at(-1)[0];
  f.n=(a,y)=>{const e=.02,n=f(a+e,y).sub(f(a-e,y)).cross(f(a,y+e).sub(f(a,y-e))).normalize();if(n.x*Math.sin(a)+n.z*Math.cos(a)<0)n.negate();return n};
  return f;
}
export function grid(nu,nv,fn){
  const p=[],uv=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const v=fn(i,j);p.push(v.x,v.y,v.z);uv.push(...(v.uv??[i/nu,j/nv]));if(i<nu&&j<nv){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,d,a,d,c)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
export function body(p,S,m,nu=30,nv=18){
  const g=grid(nu,nv,(i,j)=>S(i/nu*Math.PI*2,lerp(S.y0,S.y1,j/nv))),n=g.attributes.normal,w=nu+1;
  for(let j=0;j<=nv;j++){const a=j*w,b=a+nu,v=v3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
  return add(p,g,m);
}
const F=v=>Array.isArray(v)?t=>{const x=t*(v.length-1),i=Math.min(v.length-2,Math.floor(x));return lerp(v[i],v[i+1],x-i)}:()=>v;
const gcd=(a,b)=>b?gcd(b,a%b):a,seg=v=>Array.isArray(v)?v.length-1:1,lcm=(a,b)=>a*b/gcd(a,b),sum=v=>Array.isArray(v)?v.reduce((a,b)=>a+b,0):v;
export const off=(v,d)=>Array.isArray(v)?v.map(x=>x+d):v+d;
export function plate(p,S,m,a0,a1,y0,y1,th=.07,o={}){
  const id=o.t??Math.floor(Math.abs(sum(a0)*7.3+sum(y0)*31+sum(y1)*17))%5;
  let nv=Math.max(2,lcm(seg(a0),seg(a1))),nu=lcm(seg(y0),seg(y1));const ku=nu;a0=F(a0);a1=F(a1);y0=F(y0);y1=F(y1);
  const span=Math.max(...[0,.5,1].map(t=>Math.abs(a1(t)-a0(t))));while(span/nu>36)nu+=ku;
  const C=[],N=[];
  for(let l=0;l<=nv;l++)for(let k=0;k<=nu;k++){const s=k/nu,t=l/nv,a=lerp(a0(t),a1(t),s)*D,y=lerp(y0(s),y1(s),t),n=S.n(a,y);C.push(S(a,y).addScaledVector(n,o.f?o.f(s,t):0));N.push(n)}
  const bi=(A,s,t)=>{const i=Math.min(nu-1,Math.floor(s*nu)),j=Math.min(nv-1,Math.floor(t*nv)),u=s*nu-i,v=t*nv-j,q=j*(nu+1)+i;return A[q].clone().multiplyScalar((1-u)*(1-v)).addScaledVector(A[q+1],u*(1-v)).addScaledVector(A[q+nu+1],(1-u)*v).addScaledVector(A[q+nu+2],u*v)};
  let W=0,H=0;for(let i=0;i<8;i++){W+=bi(C,i/8,.5).distanceTo(bi(C,(i+1)/8,.5));H+=bi(C,.5,i/8).distanceTo(bi(C,.5,(i+1)/8))}
  const bev=Math.min(o.bev??.035,W*.3,H*.3),smp=(L,n)=>{const b=bev/L,r=[0,b*.25,b,1-b,1-b*.25,1];for(let i=1;i<n;i++)r.push(i/n);return[...new Set(r)].sort((a,b)=>a-b)},us=smp(W,nu),vs=smp(H,nv);
  const g=toCreasedNormals(grid(us.length-1,vs.length-1,(i,j)=>{const s=us[i],t=vs[j],d=clamp(Math.min(Math.min(s,1-s)*W,Math.min(t,1-t)*H)/bev,0,1),q=bi(C,s,t).addScaledVector(bi(N,s,t).normalize(),d<.25?lerp(-.03,th*.66,d*4):lerp(th*.66,th,(d-.25)/.75));q.uv=m.userData.atlas?tuv(id,s,t):[s,t];return q}),.36);
  g.userData.art=1;return add(p,g,m);
}
export function quill(p,st,th,m,dir=0){
  const L=st.at(-1)[0]-st[0][0],P=[],U=[],x0=st[0][0];
  const pt=(i,k)=>{const r=st[i],z=th*(1-.75*(r[0]-x0)/L)*(i==st.length-1?0:1);return k==0?[r[0],r[1],0]:k==1?[r[0],r[3],0]:[r[0],r[2],k==2?z:-z]},uv=(i,k)=>L<1.35?tuv(7,.5,.5):tuv(6,(st[i][0]-x0)/L,k==0?.02:k==1?.98:.5);
  const tri=(...q)=>q.forEach(([i,k])=>{P.push(...pt(i,k));U.push(...uv(i,k))}),quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
  for(let i=0;i<st.length-1;i++){const j=i+1;quad([i,0],[j,0],[j,2],[i,2]);quad([i,2],[j,2],[j,1],[i,1]);quad([i,3],[j,3],[j,0],[i,0]);quad([i,1],[j,1],[j,3],[i,3])}
  quad([0,0],[0,2],[0,1],[0,3]);
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(dir)g.rotateY(-dir*Math.PI/2);g.computeVertexNormals();g=toCreasedNormals(g,.3);g.userData.art=1;return add(p,g,m);
}
export const spike=(l,w,c=0)=>[[0,-w*.6,0,w*.6],[l*.22,-w,c*.1,w],[l*.65,-w*.55+c*.45,c*.5,w*.55+c*.55],[l,c,c,c]];
export const cyl=(p,a,b,h,m,x=0,y=0,z=0,s=20,open=false)=>{const o=add(p,new T.CylinderGeometry(a,b,h,s,1,open),m);o.position.set(x,y,z);return o};
export const ridge=(k,w=.5)=>s=>k*Math.max(0,1-Math.abs(s-.5)/w);
export function crystalGeo(L,r,n=6,R=rng(5)){
  const {rnd,rr}=R,ph=rnd()*6.28,tl=rr(.25,.5),k=Array.from({length:n},()=>rr(.78,1.18)),tip=v3(rr(-.3,.3)*r,L,rr(-.3,.3)*r),ring=(y,s,sl)=>k.map((q,i)=>{const a=i/n*6.283+ph;return v3(Math.cos(a)*r*s*q,y+Math.cos(a-ph)*r*sl,Math.sin(a)*r*s*q)}),
    rs=[ring(-.05*L,.7,0),ring(L*.14,1,0),ring(L*.68,.8,tl*1.6)],P=[],tri=(...q)=>q.forEach(v=>P.push(v.x,v.y,v.z));
  for(let j=0;j<2;j++)for(let i=0;i<n;i++){const a=rs[j][i],b=rs[j][(i+1)%n],c=rs[j+1][i],d=rs[j+1][(i+1)%n];tri(a,c,b);tri(b,c,d)}for(let i=0;i<n;i++)tri(rs[2][i],tip,rs[2][(i+1)%n]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.computeVertexNormals();return g;
}

/* ---------- one skinned mesh per material ----------
   Every rigid part follows exactly one joint, so a whole fighter costs about ten draws. */
/* corners that are identical are kept once, so the graphics card works out each of them only once */
function weld(g){
  const p=g.attributes.position.array,m=g.attributes.normal.array,u=g.attributes.uv.array,b=g.attributes.skinIndex.array,n=p.length/3,K=new Int32Array(n*9);
  for(let i=0;i<n;i++){const k=i*9;for(let j=0;j<3;j++){K[k+j]=Math.round(p[i*3+j]*1e4);K[k+3+j]=Math.round(m[i*3+j]*500)}K[k+6]=Math.round(u[i*2]*8192);K[k+7]=Math.round(u[i*2+1]*8192);K[k+8]=b[i*4]}
  let S=1;while(S<n*2)S*=2;const H=new Int32Array(S),ix=new Uint32Array(n),own=new Uint32Array(n);let c=0;
  for(let i=0;i<n;i++){const k=i*9;let h=7;for(let j=0;j<9;j++)h=Math.imul(h^K[k+j],16777619)^h>>>13;h=(h^h>>>15)&S-1;
    for(;;){const e=H[h];if(!e){own[c]=i;H[h]=++c;ix[i]=c-1;break}const q=own[e-1]*9;let same=true;for(let j=0;j<9;j++)if(K[q+j]!==K[k+j]){same=false;break}if(same){ix[i]=e-1;break}h=h+1&S-1}}
  for(const[a,t]of Object.entries(g.attributes)){const z=t.itemSize,o=new t.array.constructor(c*z);for(let i=0;i<c;i++)for(let j=0;j<z;j++)o[i*z+j]=t.array[own[i]*z+j];g.setAttribute(a,new T.BufferAttribute(o,z))}
  g.setIndex(new T.BufferAttribute(ix,1));return g;
}
export function skin(scene,root,bones){
  scene.updateMatrixWorld(true);const set=new Set(bones),by=new Map();
  bones.forEach((b,bi)=>{const inv=b.matrixWorld.clone().invert(),mir=b.matrixWorld.determinant()<0;
    const walk=o=>{for(const c of[...o.children]){if(set.has(c))continue;if(c.isMesh){const k=c.material.uuid+c.castShadow;by.has(k)||by.set(k,{m:c.material,s:c.castShadow,g:[]});
        const m=inv.clone().multiply(c.matrixWorld);let g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const a of Object.keys(g.attributes))if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);
        g.applyMatrix4(m);const n=g.attributes.normal,N=n.count;for(let i=0;i<N;i++)if(!(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))>.5))n.setXYZ(i,0,1,0);
        if((m.determinant()<0)!==mir)for(const a of Object.values(g.attributes)){const s=a.itemSize,r=a.array;for(let i=0;i<N;i+=3)for(let q=0;q<s;q++){const x=r[(i+1)*s+q];r[(i+1)*s+q]=r[(i+2)*s+q];r[(i+2)*s+q]=x}}
        const si=new Uint16Array(N*4),sw=new Float32Array(N*4);for(let i=0;i<N;i++){si[i*4]=bi;sw[i*4]=1}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));by.get(k).g.push(g);c.userData.gone=1}walk(c)}};walk(b);
    const drop=o=>{for(const c of[...o.children]){if(set.has(c))continue;if(c.userData.gone)c.removeFromParent();else drop(c)}};drop(b)});
  const sk=new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),out=[];
  for(const l of by.values()){const o=new T.SkinnedMesh(weld(mergeGeometries(l.g)),l.m);o.bindMode='detached';o.bind(sk,new T.Matrix4());o.updateMatrixWorld=T.Mesh.prototype.updateMatrixWorld; // flip() owns bindMatrixInverse
    o.castShadow=o.receiveShadow=l.s;o.frustumCulled=false;scene.add(o);out.push(o)}
  return{meshes:out,flip(f){for(const o of out){o.scale.x=f?-1:1;o.bindMatrixInverse.makeScale(f?-1:1,1,1)}}};
}

/* ---------- posing ---------- */
const bx=v3(),by=v3(),bz=v3(),dir=v3(),per=v3(),bm=new T.Matrix4();
/* two-bone reach: puts a boot or a fist exactly on its target */
export function reach(jt,low,L1,L2,tg,hint,sg){
  const d=clamp(tg.length(),.7,L1+L2-.004);dir.copy(tg).normalize();const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));
  per.copy(hint).addScaledVector(dir,-hint.dot(dir)).normalize();by.copy(dir).multiplyScalar(-a).addScaledVector(per,-h).normalize();bz.copy(per).multiplyScalar(sg);bz.addScaledVector(by,-bz.dot(by)).normalize();bx.crossVectors(by,bz);
  jt.quaternion.setFromRotationMatrix(bm.makeBasis(bx,by,bz));low.rotation.set(sg*(Math.PI-Math.acos(clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1))),0,0);
}
export const key=(d,p,e='io',o={})=>({d,p,e,...o});
const E={io:x=>x*x*(3-2*x),o:x=>1-(1-x)**3.2,i:x=>x**2.2,l:x=>x},copy=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,[...v]])),va=v3(),vb=v3();
/* Plays clips made of keys {d seconds, p pose, e easing, ev event on arrival, tr trails}. arc names the fields that swing on a sphere. */
export function player({clips,guard,arc,apply,event,trails}){
  const A=new Set(arc);
  const mix=(a,b,t,o)=>{for(const k in b){const P=a[k],B=b[k],O=o[k];
    if(A.has(k)){va.set(...P);vb.set(...B);const la=va.length(),lb=vb.length();va.normalize();vb.normalize();const w=Math.acos(clamp(va.dot(vb),-1,1)),s=Math.sin(w);if(s>.02)va.multiplyScalar(Math.sin((1-t)*w)/s).addScaledVector(vb,Math.sin(t*w)/s);else va.lerp(vb,t).normalize();va.multiplyScalar(lerp(la,lb,t));O[0]=va.x;O[1]=va.y;O[2]=va.z}
    else for(let i=0;i<B.length;i++)O[i]=lerp(P[i],B[i],t)}return o};
  let cur=copy(guard),from=copy(guard),out=copy(guard),clip=clips.guard,ki=0,kt=9,t=0,ph=0,gait=0,name='guard';
  const step=(dt,o)=>{t+=dt;kt+=dt;let k=clip[ki];
    while(kt>=k.d&&ki<clip.length-1){mix(from,k.p,1,cur);if(k.ev){apply(cur,t,.0001);S.root.updateMatrixWorld(true);event(k.ev)}from=copy(k.p);kt-=k.d;k=clip[++ki]}
    mix(from,k.p,E[k.e](clamp(kt/k.d,0,1)),cur);const tr=kt<k.d?k.tr??'':'';
    // footwork while guarding: the planted boot stays put on the ice, the other one steps
    const mv=o.mv||0;gait=lerp(gait,name==='guard'&&Math.abs(mv)>.3?1:0,1-Math.exp(-dt*14));ph+=mv*dt/.92;
    let p=cur;if(gait>.01){p=out;for(const q in cur)for(let i=0;i<cur[q].length;i++)p[q][i]=cur[q][i];for(const[f,q]of[['rf',0],['lf',Math.PI]]){const b=p[f],a=ph+q;b[2]=b[2]*lerp(1,.5,gait)+Math.cos(a)*1.02*gait;b[1]+=Math.max(0,-Math.sin(a))*.62*gait;b[4]+=Math.max(0,-Math.sin(a))*16*gait}p.h[1]+=(.12-.16*Math.abs(Math.cos(ph)))*gait;p.t[0]+=clamp(mv,-8,9)*1.1*gait}
    apply(p,t,dt);if(trails){S.root.updateMatrixWorld(true);for(const n in trails)trails[n].tick(dt,tr.includes(n))}};
  const S={root:null,freeze:0,
    play(n,at=0){from=copy(cur);from.x[0]=((from.x[0]+180)%360+360)%360-180;clip=clips[n];name=n;ki=0;kt=0;if(at>.02)step(Math.min(at,1.5),{})},
    len:n=>clips[n].reduce((a,k)=>a+k.d,0),
    update(dt,o={}){if(S.freeze>0){S.freeze-=dt;dt*=.06}const n=clip[ki].tr||clip[ki+1]?.tr?4:1;for(let i=0;i<n;i++)step(dt/n,o)}};
  return S;
}
/* ribbon swept by a blade edge, a boot or a tail */
export class Trail{
  constructor(scene,a,b,inner,outer){this.a=a;this.b=b;this.i=inner;this.o=outer;this.n=56;this.h=[];const g=this.g=new T.BufferGeometry(),n=this.n;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*6),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*6),3));const ix=[];for(let i=0;i<n-1;i++)ix.push(i*2,i*2+1,i*2+3,i*2,i*2+3,i*2+2);g.setIndex(ix);
    this.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));this.m.frustumCulled=false;this.m.renderOrder=6;scene.add(this.m)}
  tick(dt,on){for(const q of this.h)q.t+=dt;if(on||this.live){this.h.unshift({a:this.a.getWorldPosition(v3()),b:this.b.getWorldPosition(v3()),t:0,w:on?1:0});this.h.length=Math.min(this.h.length,this.n)}
    const p=this.g.attributes.position,c=this.g.attributes.color,[r,g,b]=this.i,[R,G,B]=this.o;let any=0;for(let i=0;i<this.n&&this.h.length;i++){const q=this.h[Math.min(i,this.h.length-1)],k=q.w*Math.max(0,1-q.t/.2)**1.5;any+=k;p.setXYZ(i*2,q.a.x,q.a.y,q.a.z);p.setXYZ(i*2+1,q.b.x,q.b.y,q.b.z);c.setXYZ(i*2,r*k,g*k,b*k);c.setXYZ(i*2+1,R*k,G*k,B*k)}p.needsUpdate=c.needsUpdate=true;this.live=any>.01;this.m.visible=this.live;if(!this.live)this.h.length=0}
}
