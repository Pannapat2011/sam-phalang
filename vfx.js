// Building blocks for the powers. Every one is worked out from the film's clock alone,
// so any moment can be paused, slowed down or jumped to.
import {T,v3} from './core.js';
import {G,LIB} from './world.js';
export const Q={k:1}; // how many particles this device gets
const many=[];export const thin=k=>{for(const[g,n]of many)g.instanceCount=Math.round(n*k)}; // slower devices draw fewer of the numerous ones
const base=o=>({tN:G.tN,T:G.T,t:{value:0},on:{value:1},...o});
const inst=(geo,n,A)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);for(const k in A){const a=A[k];g.setAttribute(k,new T.InstancedBufferAttribute(a,a.length/n))}g.instanceCount=n;if(n>300)many.push([g,n]);return g};
export const seeds=(n,w=4)=>{const a=new Float32Array(n*w);for(let i=0;i<a.length;i++)a[i]=Math.random();return a};
const done=(scene,m,order)=>{m.frustumCulled=false;m.renderOrder=order;m.matrixAutoUpdate=false;scene.add(m);m.u=m.material.uniforms;return m};
const NEAR='float nearF(float z){return smoothstep(1.2,4.5,z);}';
/* sprites that face the viewer and stretch along their motion.
   body: void P(float t,out vec3 p,out float s,out vec4 c) */
export function swarm(scene,{n,A={},U={},head='',body,frag,stretch=0,blend=T.AdditiveBlending,spin=0,order=6,depthTest=true}){
  const geo=new T.PlaneGeometry(1,1),names=Object.entries(A).map(([k,a])=>`attribute ${['float','vec2','vec3','vec4'][a.length/n-1]} ${k};`).join('');
  return done(scene,new T.Mesh(inst(geo,n,{s:seeds(n),...A}),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest,blending:blend,uniforms:base(U),
    vertexShader:`attribute vec4 s;${names}uniform float t,on;varying vec2 v;varying vec4 c;varying vec4 sd;varying float ln;${LIB}${NEAR}${head}
    ${body}
    void main(){v=position.xy*2.;sd=s;vec3 a,b;float z,z2;vec4 c2;P(t,a,z,c);if(z<=0.||c.a<=.002||on<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
     vec4 A=viewMatrix*vec4(a,1.);vec2 x=vec2(1.,0.);float L=z;ln=1.;
     ${stretch?`P(t-.02,b,z2,c2);vec4 B=viewMatrix*vec4(b,1.);vec2 d=A.xy-B.xy;float l=length(d);if(l>1e-5)x=d/l;L=z+min(l*${stretch.toFixed(2)},z*14.);ln=L/z;`:spin?`float w=s.w*6.283+t*(s.y-.5)*${spin.toFixed(2)};x=vec2(cos(w),sin(w));`:''}
     A.xy+=x*position.x*L+vec2(-x.y,x.x)*position.y*z;c.a*=nearF(-A.z);gl_Position=projectionMatrix*A;}`,
    fragmentShader:`varying vec2 v;varying vec4 c;varying vec4 sd;varying float ln;uniform float t;${LIB}${frag??'void main(){float r=length(v);float a=pow(max(0.,1.-r),2.4)+.6*pow(max(0.,1.-r*2.6),2.);gl_FragColor=vec4(c.rgb*c.a*a,1.);}'}`})),order);
}
/* solid little things with their own direction and roll. body also gives f (forward) and r (roll) */
export function pieces(scene,{n,geo,A={},U={},head='',body,frag,vary='',blend=T.NormalBlending,transparent=false,side=T.DoubleSide,order=2,depthWrite=true}){
  const names=Object.entries(A).map(([k,a])=>`attribute ${['float','vec2','vec3','vec4'][a.length/n-1]} ${k};`).join('');
  return done(scene,new T.Mesh(inst(geo,n,{s:seeds(n),...A}),new T.ShaderMaterial({transparent,depthWrite,blending:blend,side,uniforms:base(U),
    vertexShader:`attribute vec4 s;${names}uniform float t,on;varying vec3 wp,lp;varying vec4 c;varying vec4 sd;varying vec2 vu;${vary}${LIB}${NEAR}${head}
    ${body}
    void main(){vu=uv;sd=s;lp=position;vec3 p,f;float r;vec3 z;P(t,p,f,r,z,c);if(max(z.x,z.y)<=0.||on<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
     f=normalize(f);vec3 h=abs(f.y)>.98?vec3(1.,0.,0.):vec3(0.,1.,0.);vec3 a=normalize(cross(h,f)),b=cross(f,a);float k=cos(r),q=sin(r);vec3 a2=a*k+b*q,b2=b*k-a*q;
     ${transparent?'':'z*=nearF(-(viewMatrix*vec4(p,1.)).z*1.4);'}vec3 l=position*z;wp=p+f*l.x+a2*l.y+b2*l.z;vec4 m=viewMatrix*vec4(wp,1.);${transparent?'c.a*=nearF(-m.z);':''}gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying vec3 wp,lp;varying vec4 c;varying vec4 sd;varying vec2 vu;uniform float t;${vary}${LIB}${frag}`})),order);
}
/* bands of light swept along a curve. C(k,i,t) centre line, W(k,i,t) half width; k runs 0..1 along band i */
export function ribbons(scene,{n,seg=64,U={},head='',C,W,frag,order=5,blend=T.AdditiveBlending,depthTest=true}){
  const P=[],ix=[];for(let i=0;i<n;i++)for(let j=0;j<=seg;j++){const b=(i*(seg+1)+j)*2;P.push(j/seg,-1,i,j/seg,1,i);if(j<seg)ix.push(b,b+1,b+3,b,b+3,b+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);
  return done(scene,new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest,side:T.DoubleSide,blending:blend,uniforms:base(U),
    vertexShader:`uniform float t,on;varying vec3 q;varying float nf;${LIB}${NEAR}${head}
    vec3 C(float k,float i,float t){${C}}float W(float k,float i,float t){${W}}
    void main(){q=position;float k=position.x,i=position.z;vec3 a=C(k,i,t),b=C(k+.004,i,t);vec3 x=b-a;x=length(x)>1e-6?normalize(x):vec3(0.,1.,0.);vec3 y=cross(x,normalize(cameraPosition-a));y=length(y)>1e-4?normalize(y):vec3(1.,0.,0.);a+=y*position.y*W(k,i,t)*on;vec4 m=viewMatrix*vec4(a,1.);nf=nearF(-m.z);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying vec3 q;varying float nf;uniform float t,on;${LIB}${Object.entries(U).map(([k,u])=>typeof u.value==='number'?`uniform float ${k};`:u.value.isColor||u.value.isVector3?`uniform vec3 ${k};`:'').join('')}${frag}`})),order);
}
/* any mesh with a shader of its own */
export function form(scene,geo,{U={},vert,frag,blend=T.AdditiveBlending,side=T.DoubleSide,order=5,transparent=true,depthWrite=false,depthTest=true}){
  return done(scene,new T.Mesh(geo,new T.ShaderMaterial({transparent,depthWrite,depthTest,side,blending:blend,uniforms:base(U),vertexShader:`uniform float t,on;varying vec3 wp,nn,lp;varying vec2 vu;${LIB}${vert}`,fragmentShader:`uniform float t,on;varying vec3 wp,nn,lp;varying vec2 vu;${LIB}${frag}`})),order);
}
/* a star of light: core, halo and a wide thin streak */
export function flare(scene,order=9){
  const m=done(scene,new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,uniforms:base({p:{value:v3()},z:{value:1},k:{value:0},col:{value:new T.Color(1,1,1)},st:{value:1}}),
    vertexShader:'uniform vec3 p;uniform float z,st;varying vec2 v;void main(){v=position.xy*vec2(4.,1.);vec4 m=viewMatrix*vec4(p,1.);m.xy+=v*z;gl_Position=projectionMatrix*m;}',
    fragmentShader:`varying vec2 v;uniform float k,st;uniform vec3 col;${LIB}void main(){float r=length(v),a=atan(v.y,v.x);float h=pow(max(0.,1.-r),3.);float c=exp(-r*r*46.);float s=exp(-abs(v.y)*42.)*pow(max(0.,1.-abs(v.x)*.25),3.)*st;float ry=pow(texture2D(tN,vec2(a*.318*3.,T*.01)).r,3.)*pow(max(0.,1.-r),2.2)*1.4;gl_FragColor=vec4(k*(col*(h*.5+s*.9+ry*.7)+(col*.4+.8)*c*2.2),1.);}`})),order);
  m.set=(x,y,z,s,k,c,st=1)=>{m.visible=k>.002;m.u.p.value.set(x,y,z);m.u.z.value=s;m.u.k.value=k;if(c)m.u.col.value.setRGB(...c);m.u.st.value=st};return m;
}
/* an expanding skin of light */
export const shell=(scene,col,order=7,fine=5)=>{const m=form(scene,new T.IcosahedronGeometry(1,fine),{U:{p:{value:v3()},z:{value:1},k:{value:0},col:{value:new T.Color(...col)}},order,vert:'uniform vec3 p;uniform float z;void main(){nn=normalize(position);wp=p+position*z;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
  frag:'uniform float k;uniform vec3 col;void main(){float f=1.-abs(dot(normalize(cameraPosition-wp),nn));float n=texture2D(tN,nn.xy*1.3+t*.05).r;gl_FragColor=vec4(col*k*(pow(f,3.5)*1.6+pow(f,9.)*3.)*(.5+n)*smoothstep(-.05,.6,wp.y),1.);}'});m.set=(x,y,z,s,k)=>{m.visible=k>.002;m.u.p.value.set(x,y,z);m.u.z.value=s;m.u.k.value=k};return m};
/* soft banks of mist lying on the ground */
export const mist=(scene,{n,body,col,U={},order=4,blend=T.NormalBlending,head=''})=>swarm(scene,{n,U:{col:{value:new T.Color(...col)},...U},head,body,blend,order,frag:'uniform vec3 col;void main(){float r=length(v);if(r>1.)discard;float a=texture2D(tN,v*.22+sd.xy+vec2(T*.012,0.)).r*.65+texture2D(tN,v*.5+sd.zw-vec2(T*.02,0.)).g*.35;a=smoothstep(.32,.95,a+(1.-r)*.45)*pow(1.-r,1.2);gl_FragColor=vec4(c.rgb*col,a*c.a);}'});
