// The place where the powers are shown: sky, reflecting ground, light and lens.
import {T,v3,lerp,clamp,rng} from './core.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},bell=(a,b,c,d,x)=>ss(a,b,x)*(1-ss(c,d,x));

/* a tiling noise picture: soft clouds, finer clouds, cell edges, grain */
function noiseTex(){
  const N=256,d=new Uint8Array(N*N*4),{rnd}=rng(9),L=Array.from({length:4096},rnd),h=(x,y,m,s)=>L[(((x%m+m)%m)*57+((y%m+m)%m)*131+s*977)&4095];
  const vn=(x,y,m,s)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(h(X,Y,m,s),h(X+1,Y,m,s),u),lerp(h(X,Y+1,m,s),h(X+1,Y+1,m,s),u),v)};
  const fb=(x,y,m,s,o)=>{let a=0,w=.5,t=0;for(let i=0;i<o;i++){a+=vn(x*m,y*m,m,s+i)*w;t+=w;w*=.5;m*=2}return a/t};
  const pts=Array.from({length:100},(_,i)=>[(i%10+.15+rnd()*.7)/10,((i/10|0)+.15+rnd()*.7)/10]);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,k=(j*N+i)*4;let a=9,b=9;for(const[px,py]of pts){let u=Math.abs(px-x),v=Math.abs(py-y);u=Math.min(u,1-u);v=Math.min(v,1-v);const q=Math.sqrt(u*u+v*v);if(q<a){b=a;a=q}else if(q<b)b=q}
    d[k]=clamp((fb(x,y,4,0,5)-.5)*1.7+.5,0,1)*255;d[k+1]=clamp((fb(x,y,8,20,4)-.5)*1.7+.5,0,1)*255;d[k+2]=clamp((b-a)*14,0,1)*255;d[k+3]=rnd()*255}
  const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
/* values every shader shares */
export const G={tN:{value:noiseTex()},T:{value:0},hz:{value:new T.Color()},pal:{value:new T.Vector4()}};
export const LIB=`uniform sampler2D tN;uniform float T;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float ez(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
vec3 swirl(vec3 p,float t){return vec3(sin(p.y*1.7+t)+sin(p.z*2.3-t*.7),sin(p.z*1.9-t*.8)+sin(p.x*2.1+t*.6),sin(p.x*1.6+t*.9)+sin(p.y*2.4-t));}
vec3 fireC(float x){return x<.35?mix(vec3(.02,.0,.0),vec3(1.,.07,.005),x/.35):x<.7?mix(vec3(1.,.07,.005),vec3(2.2,.75,.08),(x-.35)/.35):mix(vec3(2.2,.75,.08),vec3(3.4,2.5,1.3),(x-.7)/.3);}
`;

/* ---------- sky ----------
   pal = how much of each place is showing: storm, ice, ember, stars */
/* the aurora is the costly part, so it is worked out once in a small picture of the whole
   sky (left-right: compass, up: square root of height) and looked up everywhere else */
const AURF=`varying vec2 v;${LIB}
float curt(vec2 p){float w=texture2D(tN,p*.011+T*.0016).r;float n=texture2D(tN,p*vec2(.013,.021)+w*.22+vec2(T*.0028,0.)).r;float a=max(0.,1.-abs(n-.5)*6.);return a*a*(.3+.7*texture2D(tN,p*.09+vec2(T*.012,0.)).g);}
void main(){float h=v.y*v.y,az=(v.x*2.-1.)*3.14159265;vec2 g=vec2(sin(az),-cos(az))*sqrt(max(0.,1.-h*h))/(h+.05);vec3 au=vec3(0.);float dt=h21(gl_FragCoord.xy)*.6;
 for(int i=0;i<22;i++){float f=(float(i)+dt)/22.;float k=curt(g*(7.+f*13.))*exp(-f*2.1)*smoothstep(0.,.08,f);au+=mix(mix(vec3(.05,1.,.45),vec3(.05,.55,.75),smoothstep(0.,.45,f)),vec3(.5,.1,.8),smoothstep(.35,1.,f))*k;}
 gl_FragColor=vec4(au*9./22.*smoothstep(.015,.16,h)*(1.-smoothstep(.75,1.,h)*.6),1.);}`;
const SKYF=`varying vec3 d;uniform vec4 pal;uniform vec3 hz,gl;uniform float hi;uniform sampler2D tA;${LIB}
vec3 star(vec3 n,float s,float th){vec3 q=n*s,c=floor(q),f=fract(q)-.5;float r=h21(c.xy+c.z*17.3);vec2 o=(vec2(h11(r*91.),h11(r*47.))-.5)*.6;float k=dot(f.xy-o,f.xy-o)+f.z*f.z;return step(th,r)*exp(-k*46.)*(.6+.4*sin(T*(1.+r*3.)+r*40.))*mix(vec3(.6,.75,1.2),vec3(1.2,.95,.7),h11(r*13.));}
void main(){vec3 n=normalize(d);float h=n.y,az=atan(n.x,-n.z);vec2 m=vec2(az*.3183,h);
 float cl=texture2D(tN,m*vec2(1.,1.4)+vec2(T*.0012,0.)).r*.6+texture2D(tN,m*vec2(3.,4.2)-vec2(T*.002,0.)).g*.4;
 vec3 st=star(n,150.,.988)*1.6+star(n,70.,.992)*2.4;float up=smoothstep(.02,.3,h);
 vec3 c=vec3(0.);
 #ifdef STORM
 {vec3 a=mix(vec3(.004,.022,.03),vec3(.001,.004,.012),smoothstep(0.,.7,h));a+=texture2D(tA,vec2(az*.1591549+.5,sqrt(max(h,0.)))).rgb*hi*(.7+pal.w*-.25);a+=vec3(.01,.05,.06)*smoothstep(.45,.8,cl)*(1.-smoothstep(0.,.4,h));a+=st*up;c+=a*(pal.x+pal.w*.55);}
 #endif
 #ifdef FROST
 {vec3 a=mix(vec3(.02,.05,.12),vec3(.003,.009,.03),smoothstep(0.,.55,h));vec3 L=normalize(vec3(-.34,.36,-.87));float s=max(0.,dot(n,L));float dk=smoothstep(.9925,.9935,s);vec2 mp=(n.xy-L.xy)*7.;a+=vec3(.35,.55,1.)*(pow(s,120.)*.26+pow(s,14.)*.06);a=mix(a,vec3(.62,.76,1.)*(.35+.85*texture2D(tN,mp*.4).r),dk);a+=st*up*(1.-dk)*.8;a+=vec3(.05,.1,.2)*smoothstep(.5,.85,cl)*(1.-smoothstep(.05,.6,h))*.7;c+=a*pal.y;}
 #endif
 #ifdef EMBER
 {vec3 a=mix(vec3(.16,.035,.008),vec3(.012,.004,.006),smoothstep(-.02,.42,h));vec3 L=normalize(vec3(0.,.27,-1.));vec3 u=normalize(cross(L,vec3(0,1,0))),w=cross(u,L);vec2 q=vec2(dot(n,u),dot(n,w))/max(.05,dot(n,L));float r=length(q)/.17,an=atan(q.y,q.x);float ry=texture2D(tN,vec2(an*.318*2.,r*.05-T*.004)).r*.6+texture2D(tN,vec2(an*.318*7.,r*.03+T*.006)).g*.4;
  float cor=dot(n,L)>0.?exp(-(r-1.)*mix(5.,1.5,smoothstep(.35,.8,ry)))*step(1.,r):0.;a+=vec3(1.4,.5,.1)*cor*.62+vec3(1.7,1.,.42)*exp(-abs(r-1.02)*40.)*step(0.,dot(n,L));a*=mix(1.,.06,step(r,1.)*step(0.,dot(n,L)));a+=vec3(.14,.03,.006)*smoothstep(.42,.8,cl)*(1.-smoothstep(.1,.6,h))*step(1.,r);a+=st*up*.5*step(1.3,r);c+=a*pal.z;}
 #endif
 #ifdef STARS
 {float b=texture2D(tN,rot(.5)*m*vec2(.7,1.3)+.3).r,e=texture2D(tN,m*2.1+b*.3).g;vec3 a=mix(vec3(.015,.05,.09),vec3(.09,.02,.08),b)*smoothstep(.4,.9,b*.6+e*.5)*1.2+star(n,210.,.982)*1.2;c+=a*pal.w*up;}
 #endif
 float rd=.028+.05*(texture2D(tN,vec2(az*.3183*1.,.31)).r-.3)+.02*texture2D(tN,vec2(az*.3183*5.,.73)).g;c=mix(c,hz*.42,smoothstep(rd+.003,rd-.003,h));
 c=mix(c,hz,smoothstep(.02,-.015,h));c+=gl*(1.-smoothstep(-.1,.75,abs(h)))*.5;
 c+=(h21(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`;

/* ---------- ground: black water that can freeze or crack open ---------- */
const GRF=`uniform sampler2D tDiffuse;uniform vec3 hz;uniform vec4 pal,rip[8],glo[4],ice,lav;uniform vec3 ripC[8],gloC[4];varying vec4 u;varying vec3 w;${LIB}
vec4 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;vec2 id=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j);vec2 o=vec2(h21(n+g),h21(n+g+37.7));vec2 r=g+o-f;float q=dot(r,r);if(q<a){b=a;a=q;id=n+g;}else if(q<b)b=q;}a=sqrt(a);b=sqrt(b);return vec4(b-a,a,id);}
void main(){vec2 p=w.xz;float R=length(p);vec3 V=cameraPosition-w;float D=length(V);V/=D;
 float wx=texture2D(tN,p*.05+vec2(T*.012,T*.007)).r-.5,wy=texture2D(tN,p*.05+vec2(-T*.009,T*.011)+.5).r-.5;float fx=texture2D(tN,p*.21+vec2(T*.03,0.)).g-.5,fy=texture2D(tN,p*.21-vec2(0.,T*.026)+.3).g-.5;
 vec2 nx=vec2(wx,wy)*.5+vec2(fx,fy)*.32;vec3 em=vec3(0.);
 for(int i=0;i<8;i++){float a=T-rip[i].z;if(a<0.||a>9.||rip[i].w<=0.)continue;vec2 q=p-rip[i].xy;float r=length(q)+.001,f=a*(5.+rip[i].w*1.6);float e=exp(-pow((r-f)/(1.1+a*.9+rip[i].w*.5),2.))*rip[i].w*exp(-a*.62);float s=sin((r-f)*2.4);nx+=q/r*s*e*.55;em+=ripC[i]*e*smoothstep(.3,1.,s)*.22;}
 // frozen part
 float mi=0.,ml=0.;float br=texture2D(tN,p*.035).r-.5,bf=texture2D(tN,p*.16).g-.5;vec3 ib=vec3(0.),lb=vec3(0.);float ro=0.;
 #ifdef ICY
 if(ice.z>0.){float r=length(p-ice.xy)+br*7.+bf*2.4;mi=smoothstep(ice.z,ice.z-1.2,r)*ice.w;if(mi>0.){vec4 a=vor(p*.22+br*.6),b=vor(p*.62+7.);float k=smoothstep(.05,.0,a.x)*.9+smoothstep(.06,0.,b.x)*.35;vec2 pp=p-V.xz/max(.12,V.y)*.55;vec4 c=vor(pp*.3+3.);float in2=smoothstep(.09,.0,c.x)*.4;float fr=smoothstep(.45,.75,texture2D(tN,p*.09+.2).r*.7+texture2D(tN,p*.5).g*.35);
   ib=mix(vec3(.002,.012,.04),vec3(.01,.06,.16),texture2D(tN,pp*.06).r)+vec3(.2,.55,1.1)*(k*.26+in2*.2)+vec3(.3,.45,.75)*fr*.07;float edge=exp(-pow((r-ice.z+.9)/.8,2.))*step(ice.z,59.);ib+=vec3(.5,1.3,2.4)*edge*1.5;ib+=vec3(.9,1.3,1.8)*pow(texture2D(tN,p*1.7).a,60.)*1.5*fr;nx=mix(nx,vec2(h21(a.zw)-.5,h21(a.wz+3.)-.5)*.22+vec2(bf)*.1+nx*.1,mi);ro=fr*mi;}}
 #endif
 // broken open, molten underneath
 #ifdef MOLTEN
 if(lav.z>0.){float r=length(p-lav.xy)+br*9.+bf*3.;ml=smoothstep(lav.z,lav.z-2.5,r)*lav.w;if(ml>0.){vec2 q=p+vec2(br,bf)*2.2;vec4 a=vor(q*.17),b=vor(q*.47+5.);float hot=exp(-r/max(3.,lav.z*.42));float n=texture2D(tN,p*.12+vec2(T*.02,-T*.013)).r;float x=smoothstep(.13+hot*.1,.0,a.x)+smoothstep(.1,.0,b.x)*.55*hot;float g=exp(-a.x*7.)*.5+exp(-b.x*8.)*.25;
   lb=vec3(.012,.008,.007)+fireC(clamp(x*(.45+.55*n)*(.45+hot*.75),0.,1.))*1.15*x+vec3(1.,.2,.02)*g*(.25+n*.5)*(.3+hot);nx=mix(nx,vec2(h21(a.zw)-.5,h21(a.wz+3.)-.5)*.5,ml*.8);ro=max(ro,ml*.75);}}
 #endif
 vec2 q=u.xy/u.w;float at=1./(1.+D*.035);vec2 of=nx*vec2(.075,.13)*(.35+at);float bl=.0022+ro*.009;
 vec3 rf=texture2D(tDiffuse,q+of).rgb*.34+(texture2D(tDiffuse,q+of+vec2(0.,bl)).rgb+texture2D(tDiffuse,q+of-vec2(0.,bl)).rgb)*.18+(texture2D(tDiffuse,q+of+vec2(bl*.6,bl*2.4)).rgb+texture2D(tDiffuse,q+of-vec2(bl*.6,bl*2.4)).rgb)*.15;rf=min(rf,vec3(mix(4.,.75,mi)));
 vec3 N=normalize(vec3(nx.x*.5,1.,nx.y*.5));float fre=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),4.);float K=mix(.22+.78*fre,.16+.6*fre,mi);K=mix(K,(.05+.3*fre),ml);
 vec3 c=mix(vec3(.0015,.004,.007),ib,mi);c=mix(c,lb,ml);c+=rf*K;
 float ca=pow(max(0.,1.-abs(texture2D(tN,p*.11+nx*.25+T*.01).r-.5)*7.),3.);
 for(int i=0;i<4;i++){float r=length(p-glo[i].xy);float g=glo[i].w/(1.+pow(r/max(.1,glo[i].z),2.)*2.2);c+=gloC[i]*g*(.05+.17*mi+.05*ml)*(1.+1.4*nx.x)+gloC[i]*g*.4*ca*(1.-ml)*(1.-mi*.6);}
 c+=em*(1.-ml);
 float fg=1.-exp(-pow(max(0.,D-72.)*.0085,1.35));c=mix(c,hz,clamp(fg,0.,1.));gl_FragColor=vec4(c,1.);}`;

export function makeWorld(R,scene,low){
  const time=G.T,sku={tN:G.tN,T:time,pal:G.pal,hz:G.hz,gl:{value:new T.Color(0,0,0)},hi:{value:1},tA:{value:null}};
  const art=new T.WebGLRenderTarget(low?320:448,low?112:144,{type:T.HalfFloatType,depthBuffer:false});art.texture.wrapS=T.RepeatWrapping;sku.tA.value=art.texture;
  const quad=new FullScreenQuad(new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tN:G.tN,T:time},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:AURF}));
  const skyM=def=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:sku,defines:def,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:SKYF});
  const skies={storm:skyM({STORM:1}),frost:skyM({FROST:1}),ember:skyM({EMBER:1}),stars:skyM({STORM:1,STARS:1})},sky=new T.Mesh(new T.SphereGeometry(300,48,32),skies.stars);sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);
  /* one studio light set per place, so metal and ice pick up the right colours */
  const env=(top,bot,cards)=>{const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(40,24,16),new T.ShaderMaterial({side:T.BackSide,uniforms:{a:{value:new T.Color(top)},b:{value:new T.Color(bot)}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,h*.5+.5),1.);}'})));
    for(const[x,y,z,w,h,c,i]of cards){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}const g=new T.PMREMGenerator(R),t=g.fromScene(e,.012).texture;g.dispose();return t};
  const envs={
    veha:env('#06303a','#02080c',[[8,10,9,5,7,'#dffcff',5],[-11,4,7,2,15,'#46ffb0',7],[12,3,-7,2.4,15,'#8a6bff',7],[-12,3,-9,3,14,'#1fe0b0',7],[0,16,0,12,4,'#aef',3],[3,1,14,1,12,'#cffff0',2.4]]),
    hemant:env('#1a3a70','#040a18',[[9,10,8,5,7,'#eaf4ff',5],[-11,5,7,2,15,'#7fc4ff',7],[12,3,-7,2.4,15,'#9d86ff',7],[-11,6,-10,5,12,'#cfe6ff',8],[0,16,0,12,4,'#ffffff',4],[3,1,14,1,12,'#e6f1ff',3]]),
    khacha:env('#3a1408','#0a0302',[[9,9,9,5,7,'#ffe2bd',5],[-11,4,7,2,15,'#ff9a3c',7],[12,3,-7,2.6,15,'#ff5a1c',9],[-12,3,-8,3,14,'#ffb04a',8],[0,16,0,12,4,'#ffd9a0',3],[3,1,14,1,12,'#ffd8a8',2.6]]),
    all:env('#101c38','#04050a',[[8,10,9,5,7,'#fff4ea',4.5],[-11,4,7,2,15,'#46ffb0',6],[12,3,-7,2.4,15,'#ff8a3c',8],[-12,3,-8,3,14,'#6fb8ff',8],[0,16,0,12,4,'#ffffff',3],[3,1,14,1,12,'#e6f1ff',2.4]])};
  const sun=new T.DirectionalLight('#fff',2);sun.position.set(6,14,11);if(!low){sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-7,near:1,far:40})}scene.add(sun,sun.target);
  const rimA=new T.DirectionalLight('#fff',3),rimB=new T.DirectionalLight('#fff',3);rimA.position.set(-9,6,-9);rimB.position.set(10,5,-8);scene.add(rimA,rimB);
  const pts=[0,1].map(()=>{const l=new T.PointLight('#fff',0,90,1.4);scene.add(l);return l});
  // ground
  const z4=n=>Array.from({length:n},()=>new T.Vector4(0,0,-99,0)),zc=n=>Array.from({length:n},()=>new T.Color(0,0,0));
  const gr=new Reflector(new T.CircleGeometry(260,72),{textureWidth:low?384:896,textureHeight:low?384:896,clipBias:.002,multisample:0,shader:{name:'Ground',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:GRF}});
  const gu=gr.material.uniforms;Object.assign(gu,{tN:G.tN,T:time,hz:G.hz,pal:G.pal,rip:{value:z4(8)},ripC:{value:zc(8)},glo:{value:z4(4)},gloC:{value:zc(4)},ice:{value:new T.Vector4()},lav:{value:new T.Vector4()}});gr.rotation.x=-Math.PI/2;gr.renderOrder=-5;scene.add(gr);
  const grM=def=>{const q=gr.material,m=new T.ShaderMaterial({vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,defines:def});m.uniforms=gu;return m},floors={water:gr.material,ice:grM({ICY:1}),lava:grM({MOLTEN:1}),torn:grM({ICY:1,MOLTEN:1})};let odd=0;
  const HZ=[[.006,.026,.034],[.028,.058,.12],[.12,.03,.01],[.012,.018,.036]];
  const W={half:false,envs,sun,rimA,rimB,pts,gu,sku,gr,sky,skies,floors,
    aurora(now){if(G.pal.value.x+G.pal.value.w<=0||(!now&&odd++%3))return;const q=R.getRenderTarget();R.setRenderTarget(art);quad.render(R);R.setRenderTarget(q)},
    place(p,fl){sky.material=p[1]?skies.frost:p[2]?skies.ember:p[3]?skies.stars:skies.storm;gr.material=fl?floors[fl]:p[1]?floors.ice:p[2]?floors.lava:floors.water;G.pal.value.set(...p);const c=[0,1,2].map(i=>HZ.reduce((a,h,k)=>a+h[i]*p[k],0));G.hz.value.setRGB(...c)},
    ripples(L){L.forEach?.((q,i)=>0);for(let i=0;i<8;i++){const q=L[i];if(q){gu.rip.value[i].set(q[0],q[1],q[2],q[3]);gu.ripC.value[i].setRGB(...q[4])}else gu.rip.value[i].w=0}},
    glow(i,x,z,r,k,c){gu.glo.value[i].set(x,z,r,k);gu.gloC.value[i].setRGB(...c)},
    light(i,x,y,z,k,c){pts[i].position.set(x,y,z);pts[i].intensity=k;pts[i].color.setRGB(...c)},
    clear(){for(let i=0;i<4;i++)gu.glo.value[i].w=0;pts[0].intensity=pts[1].intensity=0;gu.ice.value.set(0,0,0,0);gu.lav.value.set(0,0,0,0);sku.gl.value.setRGB(0,0,0);sku.hi.value=1}};
  const mir=gr.onBeforeRender;let fr=0;gr.onBeforeRender=(...a)=>{if(W.half&&fr++&1)return;mir(...a)}; // on slow devices the reflection is redrawn every other frame
  return W;
}
/* ---------- lens: bent light around blasts, colour fringes, zoom blur, vignette, grain ---------- */
export const makeLens=()=>new ShaderPass(new T.ShaderMaterial({uniforms:{tDiffuse:{value:null},sh:{value:new T.Vector4()},as:{value:1},ca:{value:.0012},zb:{value:0},zc:{value:new T.Vector2(.5,.5)},fd:{value:0},wh:{value:new T.Vector4()},t:{value:0},vg:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform vec4 sh,wh;uniform vec2 zc;uniform float as,ca,zb,fd,t,vg;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){vec2 u=v,o=vec2(0.);if(sh.w>0.){vec2 q=(v-sh.xy)*vec2(as,1.);float r=length(q)+1e-4,k=(r-sh.z)/(.03+sh.z*.16);o=q/r/vec2(as,1.)*exp(-k*k)*sin(k*2.4)*sh.w*.05;u-=o;}
   vec2 e=(v-.5);float c=ca*(.35+dot(e,e)*3.)+length(o)*.35;vec3 a;
   if(zb>.001){a=vec3(0.);float s=0.,j=h(gl_FragCoord.xy+t);for(int i=0;i<10;i++){float f=(float(i)+j)/10.;vec2 p=mix(u,zc,f*zb*.22);float w=1.-f*.7;a+=texture2D(tDiffuse,p).rgb*w;s+=w;}a/=s;}
   else a=vec3(texture2D(tDiffuse,u+e*c).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-e*c).b);
   a=mix(a,wh.rgb,wh.a);a*=1.-vg*smoothstep(.25,.95,length(e*vec2(1.,.92))*1.25)*.62;a*=1.-fd;a+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.022;gl_FragColor=vec4(max(a,0.),1.);}`}));
