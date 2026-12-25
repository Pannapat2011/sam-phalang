// Veha: a storm of light feathers gathers into giant wings, then falls as one green beam.
import {T,v3,lerp,clamp} from './core.js';
import {ss,bell} from './world.js';
import {Q,seeds,swarm,pieces,ribbons,form,flare,shell,mist} from './vfx.js';
export const IM=12.2;
const FN=`const float IM=12.2;
float VY(float t){if(t>IM)return 0.;float a=ez(6.,7.6,t)*2.4+sin(t*1.7)*.16*ez(6.,7.,t)*(1.-ez(10.,10.4,t))+ez(10.2,11.6,t)*20.;return t>11.8?a*(1.-pow((t-11.8)/.4,2.)):a;}
float FL(float t){return .045*sin(t*2.3)*ez(7.6,8.6,t)+.3*ez(9.5,10.15,t)-.85*ez(10.15,10.7,t)+.55*ez(10.8,11.5,t);}
vec3 WG(vec3 q,float t){float g=sign(q.x),a=FL(t)*(.3+.7*abs(q.x)/20.)*g;q.y-=6.;q.xy=rot(-a)*q.xy;q.y+=6.;q.z-=abs(q.x)*.16*(.5+.5*FL(t));q.y+=VY(t);return q;}`;
export const VYj=t=>{if(t>IM)return 0;const a=ss(6,7.6,t)*2.4+Math.sin(t*1.7)*.16*ss(6,7,t)*(1-ss(10,10.4,t))+ss(10.2,11.6,t)*20;return t>11.8?a*(1-((t-11.8)/.4)**2):a};
export const FEATHER=`void main(){float x=vu.x,y=(vu.y-.5)*2.;float w=pow(max(1e-4,sin(3.1416*pow(clamp(x,1e-4,1.),.62))),.75)*(1.-.25*x);float e=abs(y)/max(w,.02);if(e>1.)discard;
 float b=.55+.45*sin((x*1.1-abs(y)*.34)*92.);float nt=smoothstep(.02,.0,abs(x-.62-abs(y)*.2)-.004)*step(.35,abs(y));float sp=exp(-y*y*420.)*(1.-x*.7);float a=(1.-pow(e,5.))*(.34+.3*b)*(1.-nt*.8);a*=smoothstep(0.,.06,x);
 float ri=pow(e,7.)*.8;vec3 k=c.rgb*(a+ri*.7)+(c.rgb*.5+.5)*sp*1.5;gl_FragColor=vec4(k*c.a,1.);}`;
export function make(scene,low){
  const L=[],add=(m,a,b)=>{L.push([m,a,b]);return m},fg=new T.PlaneGeometry(1,1,6,2);{const p=fg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-((x+.5)*(x+.5))*.16-Math.abs(y)*.12)}}
  // where each feather sits in the giant wings
  const arm=new T.CatmullRomCurve3([v3(.9,6.4,-1.8),v3(4.6,11.2,-2.6),v3(9.6,13.8,-3),v3(14,13.4,-3)]),dirAt=a=>{const h=lerp(-92,14,a**1.25)*Math.PI/180;return v3(Math.cos(h),Math.sin(h),-.06)},lenAt=a=>lerp(4.2,11.5,a**.8);
  const n=Math.round(3400*Q.k),tg=new Float32Array(n*4),td=new Float32Array(n*3);
  for(let i=0;i<n;i++){const s=i%2?1:-1,q=Math.floor(Math.random()*30),a=clamp((q+.5)/30+(Math.random()-.5)*.012,0,1),r=Math.random()**.8,d=dirAt(a),p=arm.getPoint(a).addScaledVector(d,r*lenAt(a)*.96);tg.set([p.x*s,p.y+(Math.random()-.5)*.2,p.z+(Math.random()-.5)*.7-r*.4,a],i*4);td.set([d.x*s,d.y,d.z],i*3)}
  add(pieces(scene,{n,geo:fg,A:{tg,td},head:FN,blend:T.AdditiveBlending,transparent:true,depthWrite:false,order:6,frag:FEATHER,body:`void P(float t,out vec3 p,out vec3 f,out float r,out vec3 z,out vec4 c){
    float born=ez(0.,.8,t-1.6-s.w*3.4);float H=19.,y=mod(s.z*H+t*mix(1.4,4.2,s.w),H);float R=(4.6+10.5*s.x*sqrt(s.x))*(.55+.85*y/H);R*=1.+.9*(1.-born);float an=s.y*6.283+t*(2.5-1.55*s.x)+y*.12;
    vec3 a=vec3(cos(an)*R,y-.3+VY(t)*.4,sin(an)*R);vec3 fa=vec3(-sin(an),.32,cos(an));float ed=ez(0.,2.2,y)*(1.-ez(H-4.,H,y));
    float k=ez(0.,1.,(t-6.4-tg.w*.75-s.w*.5)/1.05);vec3 b=WG(tg.xyz,t);vec3 fb=td;p=mix(a,b,k);p+=vec3(-sin(an),.5,cos(an))*sin(k*3.1416)*4.;f=mix(fa,fb,k);r=s.x*6.283*(1.-k)+t*2.*(1.-k)+(s.y-.5)*.5*k;
    vec3 g=mix(vec3(.1,1.25,.62),vec3(.12,.85,1.15),s.x*s.x),gw=mix(vec3(.12,1.3,.6),vec3(.3,.55,1.5),smoothstep(.45,1.,tg.w)*(.6+.4*s.y));
    c=vec4(mix(g*.3,gw*(.17+.3*pow(s.z,4.))*(1.+.5*sin(t*3.-tg.w*9.)),k),born*mix(ed,1.,k));float sz=mix(.55,1.25,s.z);z=vec3(sz,sz*.27,sz)*mix(1.,1.35,k);
    // the wings fold and stream behind the dive
    float dv=ez(11.55,12.1,t);if(dv>0.&&t<=IM){vec3 q=vec3((s.x-.5)*1.6,VY(t)+3.+s.z*s.z*24.,(s.y-.5)*1.6);p=mix(p,q,dv);f=mix(f,vec3(0.,-1.,0.),dv);c.a*=1.+dv;}
    if(t>IM){float e=t-IM;float h=s.y*6.283;vec3 d=normalize(vec3(cos(h),.15+s.x*1.3,sin(h)));float v=mix(9.,40.,s.z);p=vec3(0.,1.4,0.)+d*v*(1.-exp(-e*1.7));p.y-=max(0.,e-.5)*mix(.5,1.5,s.w);p+=vec3(sin(e*1.3+s.w*20.),0.,cos(e*1.1+s.x*20.))*.8*min(1.,e*.7);if(p.y<.05)p.y=.05;
     f=normalize(vec3(sin(s.w*30.+e*(1.+s.x*2.)),cos(s.x*9.+e*(.6+s.y)),cos(s.w*30.+e*1.3)));r=e*(1.+s.y*3.);c=vec4(g*(.5*exp(-e*2.2)+.2),(1.-ez(3.6,5.2,e+s.x*.9))*(s.w<.3?1.:1.-ez(.5,1.5,e+s.w*.4)));}}`}),1.5,18);
  // long quills that give the wings their shape
  const m=34,bq=new Float32Array(m*2*4),bd=new Float32Array(m*2*4);let j=0;
  for(const s of[1,-1])for(let i=0;i<m;i++){const top=i>=22,a=top?(i-22+.5)/12:(i+.5)/22,p=arm.getPoint(a),d=dirAt(a),l=lenAt(a)*(top?.45:1.02);bq.set([p.x*s,p.y+(top?.12:0),p.z+(top?.3:0)-i*.012,a],j*4);bd.set([d.x*s,d.y,d.z,l],j*4);j++}
  add(pieces(scene,{n:m*2,geo:fg,A:{bq,bd},head:FN,blend:T.AdditiveBlending,transparent:true,depthWrite:false,order:5,frag:FEATHER,body:`void P(float t,out vec3 p,out vec3 f,out float r,out vec3 z,out vec4 c){float k=ez(0.,1.,(t-7.1-bq.w*.7)/.9);float out2=1.-ez(11.4,11.85,t);vec3 q=bq.xyz+bd.xyz*bd.w*.5*k;p=WG(q,t);vec3 q2=WG(bq.xyz,t);f=normalize(p-q2+vec3(1e-4));r=.12*sign(bq.x);z=vec3(bd.w*k,1.5+bq.w*.5,1.);
    c=vec4(mix(vec3(.1,1.05,.52),vec3(.28,.42,1.5),smoothstep(.4,1.,bq.w))*.27*(.8+.35*sin(t*2.6-bq.w*7.)),k*out2);}`}),7,12);
  // wind
  add(ribbons(scene,{n:low?9:16,seg:70,head:FN,U:{},C:`float a=k*(3.6+mod(i,3.))+i*2.4+t*(2.8+mod(i,4.)*.35);float R=(3.2+mod(i*1.7,6.))*(.7+k*.5)*(1.+.7*(1.-ez(1.6,4.,t)));return vec3(cos(a)*R,fract(i*.137+t*.09)*13.+k*2.6+VY(t)*.5,sin(a)*R);`,W:'return (.035+.11*fract(i*.37))*sin(k*3.1416)*ez(1.6,3.2,t)*(1.-ez(7.4,8.6,t));',frag:'void main(){float e=max(0.,1.-q.y*q.y);gl_FragColor=vec4(vec3(.14,.9,.62)*e*(.25+.6*texture2D(tN,vec2(q.x*1.4-t*.8,q.z*.13)).r)*.8*nf,1.);}'}),1.6,8.7);
  // the beam
  add(ribbons(scene,{n:1,seg:40,head:FN,C:'return vec3(0.,k*110.-.2,0.);',W:'float e=t-IM;return e<0.?mix(.2,.9,ez(-.45,0.,e)):(3.4*exp(-e*2.1)+.42)*(1.-ez(1.6,2.8,e))*(1.+.16*sin(k*40.-e*30.)*exp(-e*2.));',frag:`void main(){float e=t-12.2,y=min(1.,abs(q.y));float n=texture2D(tN,vec2(q.x*7.+t*2.6,q.y*.35)).r,n2=texture2D(tN,vec2(q.x*16.+t*4.4,q.y*.9)).g;float co=exp(-y*y*34.),bo=pow(1.-y,1.6)*(.25+.9*n*n2*2.);float k=e<0.?ez(-.45,-.05,e)*step(.0,q.x-0.):1.;gl_FragColor=vec4((vec3(.6,1.5,1.1)*co*2.+vec3(.05,.95,.45)*bo*1.1)*k*nf,1.);}`,order:7}),IM-.42,IM+3.5);
  add(ribbons(scene,{n:7,seg:90,C:'float e=max(0.,t-12.2);float a=k*16.+i*.9+e*5.;float R=(1.6+e*4.6*(1.-exp(-e*2.)))*(1.+k*.35)+.4*sin(k*30.+i);return vec3(cos(a)*R,k*34.*min(1.,e*2.6)-.1,sin(a)*R);',W:'float e=t-12.2;return .15*(1.-k*.6);',frag:'void main(){float e=max(0.,1.-q.y*q.y);gl_FragColor=vec4(vec3(.2,1.3,.75)*e*1.3*nf*exp(-(t-12.2)*1.25)*(1.-q.x)*(1.-ez(14.2,15.2,t)),1.);}',order:7}),IM,IM+3.1);
  // the water it opens
  add(form(scene,new T.CylinderGeometry(1,1,1,low?72:128,low?14:26,true).translate(0,.5,0),{order:6,vert:`varying float h;void main(){vu=uv;float e=t-12.2,a=uv.x*6.2832;h=uv.y;float n=texture2D(tN,vec2(uv.x*2.,.2)).r*.6+texture2D(tN,vec2(uv.x*7.,.6)).g*.5;float H=34.*e*exp(-e*1.55)*(.35+n*1.15),R=2.2+10.5*(1.-exp(-e*1.7));vec3 p=vec3(cos(a),0.,sin(a))*R*(1.+h*h*.42*(.7+n*.5));p.y=h*H;wp=p;nn=normalize(vec3(cos(a),-.3,sin(a)));lp=vec3(n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    frag:'varying float h;void main(){float e=t-12.2;float n=texture2D(tN,vec2(vu.x*9.,h*.55-e*.35)).r,m=texture2D(tN,vec2(vu.x*24.,h*1.1-e*.8)).g;float a=smoothstep(h*.85+e*.17,h*.85+e*.17+.22,n*.62+m*.5);float hh=clamp(h,0.,1.),f=1.-min(1.,abs(dot(normalize(cameraPosition-wp),nn)));float l=pow(max(0.,1.-abs(n-.5)*6.),2.);gl_FragColor=vec4((vec3(.12,.75,.6)*(.18+f*.55)+vec3(.55,1.3,1.1)*l*.5+vec3(.7,1.3,1.15)*pow(hh,5.)*.5)*a*(1.-ez(1.4,3.,e))*.75,1.);}'}),IM,IM+3);
  add(swarm(scene,{n:Math.round(2200*Q.k),stretch:5,order:7,body:'void P(float t,out vec3 p,out float z,out vec4 c){float e=(t-12.2-s.w*.16)*.82;if(e<0.){z=0.;p=vec3(0.);c=vec4(0.);return;}float a=s.x*6.283;vec3 d=vec3(cos(a),0.,sin(a));p=d*(2.+s.y*1.5)+d*e*(2.+13.*s.z*s.y)+vec3(0.,e*(7.+24.*s.w*s.z)-8.5*e*e,0.);z=p.y<0.?0.:mix(.05,.17,s.y);c=vec4(vec3(.45,1.25,1.05)*(.5+s.x),1.-ez(2.4,3.8,e));}'}),IM,IM+4.6);
  const glows=[flare(scene),flare(scene)],sh=shell(scene,[.35,1.3,.95]),mi=add(mist(scene,{n:low?16:34,col:[.05,.2,.18],body:'void P(float t,out vec3 p,out float z,out vec4 c){float e=max(0.,t-12.2);float a=s.x*6.283;float R=4.+s.y*20.+e*3.*(1.-s.y)+6.*(1.-exp(-e*1.6));p=vec3(cos(a+t*.03)*R,.7+s.z*1.3,sin(a+t*.03)*R);z=6.+s.w*7.+e;c=vec4(vec3(1.+1.6*exp(-e)*step(.001,e)),.2*(ez(0.,2.,t)));}'}),0,18);
  return{list:()=>[...L.map(q=>q[0]),...glows,sh],
    clips:[[0,'v_idle'],[1.5,'v_gather'],[5.6,'v_open'],[9.5,'v_lift'],[11.45,'v_dive'],[IM,'v_land'],[15.6,'v_end']],
    root:(r,t)=>r.position.set(0,VYj(t),0),
    look(W,t,F){ // light that answers the power
      for(const[m,a,b]of L){m.visible=t>=a&&t<=b;m.u.t.value=t}
      const y=VYj(t),g=bell(1.8,5.4,6.6,7.6,t),w=bell(7,8.4,11.2,11.9,t),e=t-IM,i=e>=0?Math.exp(-e*2):0;
      F.at([[0,0,0,1.6],[5.8,0,0,.9],[IM,0,0,3.4],[IM+.22,0,0,2],[IM+.5,0,0,1.2]],[.3,1.4,.95],t);
      glows[0].set(0,5.4+y,-.6,4+g*2+w*2,g*.13+w*.1*(1-ss(11.6,12,t)),[.3,1.3,.8]);glows[1].set(0,e>=0?2.2:VYj(t)+3,0,e>=0?17-e*3:6+8*ss(11.7,12.2,t),e>=0?1.1*Math.exp(-e*2.6):bell(11.5,12.1,12.2,12.3,t)*1.2,[.4,1.5,1]);
      sh.set(0,1,0,2+30*(1-Math.exp(-Math.max(0,e)*1.7)),e>=0?.7*Math.exp(-e*2.2):0);
      W.light(0,0,4+y,3.5,g*22+w*26+i*260,[.35,1,.72]);W.light(1,-3,9+y,-5,30+w*90+i*150,[.3,.9,1]);W.glow(0,0,0,5+w*7+i*12,g*.35+w*.35*(1-ss(10.4,11.6,t))+i*1.5+.05,[.1,.9,.55]);
      W.sun.color.setRGB(.8,1,1);W.sun.intensity=.75+i*1.4;W.rimA.color.setRGB(.2,1,.62);W.rimA.intensity=3.2+g*3+w*3;W.rimB.color.setRGB(.42,.45,1);W.rimB.intensity=2.8+w*2;W.sku.hi.value=.42+w*.12+i*.7;W.sku.gl.value.setRGB(0,i*.09,i*.06);
      F.kick(e>=0?1.1*Math.exp(-e*2.2):w*.05+g*.04);if(e>=0)F.bend(0,3,0,e,1.1,1);F.zoom(bell(11.7,12.15,12.25,12.7,t)*.7,0,3+y,0);F.flash([.75,1,.92],e>=0?.5*Math.exp(-e*8):0);
    },
    poses(r){const g=r.g,s=r.stand,k=(d,p,e='io',o={})=>({d,p,e,...o}),C=r.clips;
      const open=(f,w,y=4.35)=>({...s,h:[0,y,0],hr:[-6,10,0],t:[-16,0,0],n:[6,-10,0],lf:[-.6,.5,.2,-8,34],rf:[.62,1.15,-.35,14,40],rh:[1.95,.55,.35],re:[.1,-1,-.3],lh:[1.95,.55,.35],le:[.1,-1,-.3],w:[1,f,w],x:[0,1,1]});
      const low=g({h:[0,2.5,-.05],hr:[24,8,0],t:[26,0,0],n:[-6,-6,0],lf:[-.8,.28,.75,-12,0],rf:[.85,.28,-.7,20,30],rh:[-.55,-.35,1.15],re:[1,-.4,.1],lh:[-.55,-.6,1.05],le:[1,-.4,.1],w:[.35,-.55,.1],x:[0,.5,.2]});
      C.v_idle=[k(.01,s),k(1.6,{...s,w:[.2,.15,.1]})];C.v_gather=[k(1.1,low),k(3,{...low,h:[0,2.62,-.05],w:[.45,-.6,.05]})];C.v_open=[k(.35,{...low,h:[0,2.3,0],w:[.3,-.7,0]}),k(.75,open(.1,.4),'o'),k(1.2,open(-.05,.25)),k(1.2,open(.08,.36))];
      C.v_lift=[k(.65,open(.25,.75)),k(.45,open(-.35,-.35,4.2),'o'),k(.8,{...open(.1,.2),lf:[-.4,.5,-.9,-8,60],rf:[.45,.9,-.6,10,50]})];C.v_dive=[k(.3,g({h:[0,4.4,0],hr:[120,0,0],t:[8,0,0],n:[-40,0,0],lf:[-.3,7.9,-1.6,-4,40],rf:[.35,8.0,-1.5,6,40],rh:[.5,2.1,.5],re:[1,.2,-.3],lh:[.5,2.1,.4],le:[1,.2,-.3],w:[.55,1.1,.9],x:[0,1,1]}),'o'),k(1,g({h:[0,4.4,0],hr:[150,0,0],t:[4,0,0],n:[-30,0,0],lf:[-.3,8.2,-.9,-4,40],rf:[.35,8.3,-.8,6,40],rh:[.4,2.3,.4],re:[1,.2,-.3],lh:[.4,2.3,.3],le:[1,.2,-.3],w:[.3,1.3,1],x:[0,1,1]}))];
      const land=g({h:[-.1,2.22,.38],hr:[28,-8,0],t:[32,-16,0],n:[-20,10,0],lf:[-.95,.28,1.35,-14,0],rf:[.7,.5,-1.2,14,52],rh:[-.1,-1.2,1.52],re:[1,.2,-.4],lh:[1.5,.75,-.85],le:[.4,.3,-1],w:[1,.35,.35],x:[0,0,0]});
      C.v_land=[k(.04,land),k(1.5,{...land,w:[1,.2,.25]}),k(1.6,{...land,n:[-34,6,0],w:[.9,.15,.2]})];C.v_end=[k(1.3,{...s,h:[0,4.1,0],n:[-6,-8,0],w:[.55,.2,.3],x:[0,.6,0]})];}
  };
}
