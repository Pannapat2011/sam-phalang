// Everything heard is made on the spot: a slow chord, wind, an echoing hall and the powers themselves.
let A=null,out,hall,pad=[],lp,wind,wf,nb,on=false,go=true,last=0,cues=[],chord='';
const CHORD={open:[73.4,110,146.8,220,293.7],veha:[61.7,92.5,146.8,220,277.2],hemant:[82.4,123.5,196,293.7,370],khacha:[55,82.4,110,130.8,164.8],all:[73.4,110,185,220,329.6],fight:[55,82.4,116.5,164.8,246.9]};
const PADV={open:.5,veha:.6,hemant:.55,khacha:.72,all:.85,fight:.8};
function boot(){A=new(window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=0;const c=A.createDynamicsCompressor();out.connect(c);c.connect(A.destination);nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  hall=A.createConvolver();const ir=A.createBuffer(2,A.sampleRate*3.2,A.sampleRate);for(let k=0;k<2;k++){const q=ir.getChannelData(k);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*(1-i/q.length)**3.2}hall.buffer=ir;const hg=A.createGain();hg.gain.value=.55;hall.connect(hg);hg.connect(out);
  lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;lp.Q.value=.6;const pg=A.createGain();pg.gain.value=.5;lp.connect(pg);pg.connect(out);pg.connect(hall);
  CHORD.open.forEach((f,i)=>{const g=A.createGain();g.gain.value=[.34,.24,.16,.1,.07][i];g.connect(lp);const os=[-4,5].map(q=>{const o=A.createOscillator();o.type=i<1?'triangle':'sawtooth';o.frequency.value=f;o.detune.value=q;o.connect(g);o.start();return o});const l=A.createOscillator(),lg=A.createGain();l.frequency.value=.07+i*.041;lg.gain.value=.03;l.connect(lg);lg.connect(g.gain);l.start();pad.push(os)});
  const s=A.createBufferSource();s.buffer=nb;s.loop=true;wf=A.createBiquadFilter();wf.type='bandpass';wf.Q.value=.8;wf.frequency.value=400;wind=A.createGain();wind.gain.value=0;s.connect(wf);wf.connect(wind);wind.connect(out);wind.connect(hall);s.start()}
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
const send=(g,w)=>{g.connect(out);if(w){const h=A.createGain();h.gain.value=w;g.connect(h);h.connect(hall)}};
const tone=(f0,f1,p,d,type='sine',a=.005,at=0,w=.4)=>{const t=A.currentTime+at,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+a+d);env(g,t,a,p,d);o.connect(g);send(g,w);o.start(t);o.stop(t+a+d+.1)};
const air=(f0,f1,q,p,d,type='bandpass',a=.01,at=0,w=.4)=>{const t=A.currentTime+at,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+a+d);env(g,t,a,p,d);s.connect(f);f.connect(g);send(g,w);s.start(t,Math.random());s.stop(t+a+d+.1)};
const R=(a,b)=>a+Math.random()*(b-a),PENT=[587.3,659.3,880,987.8,1174.7,1318.5,1760,1975.5];
const FX={
  drop(i){tone(PENT[2+i],PENT[2+i],.2,1.8,'triangle',.004,0,1);tone(PENT[4+i],PENT[4+i],.1,2.2,'sine',.004,.03,1);tone(90,44,.5,.5);air(2600,500,.8,.2,.5,'bandpass',.004,0,.8)},
  gather(){air(240,1500,.7,.22,2.6,'bandpass',1.6,0,.6);tone(110,220,.08,3,'sawtooth',1.5,0,.8)},
  wings(){air(200,900,.6,.6,.9,'bandpass',.25,0,.7);[0,2,4,6].forEach((i,k)=>tone(PENT[i],PENT[i],.09,2.4,'triangle',.02,.12*k,1))},
  rise(d=1.4){air(300,5200,.8,.3,.12,'bandpass',d,0,.5);tone(70,420,.16,.1,'sawtooth',d,0,.6)},
  boom(){tone(120,24,1,1.9,'sine',.004,0,.5);tone(60,28,.5,2.6,'triangle',.01,0,.6);air(1800,60,.6,.9,1.3,'lowpass',.003,0,.9);air(5200,900,.7,.2,.7,'bandpass',.004,0,.9)},
  splash(){air(4200,700,.6,.4,1.9,'bandpass',.08,0,.8)},
  freeze(){tone(150,38,.7,.7);for(let i=0;i<26;i++)tone(R(1700,5200),R(900,2400),R(.03,.08),R(.05,.16),'triangle',.002,Math.pow(Math.random(),.7)*2,.7);air(6500,2400,1,.18,1.6,'bandpass',.02,0,.8)},
  bloom(){PENT.forEach((f,i)=>tone(f,f*1.001,.075,2.6,'sine',.03,i*.11,1.2));air(3000,7000,1,.06,1.6,'bandpass',.5,0,1)},
  shatter(){FX.boom();for(let i=0;i<46;i++)tone(R(1900,7400),R(1500,5000),R(.03,.09),R(.08,.5),'sine',.001,Math.pow(Math.random(),1.8)*1.8,.9);air(8000,3000,.7,.45,.7,'highpass',.002,0,.9)},
  chime(){for(let i=0;i<9;i++)tone(PENT[Math.floor(R(0,8))]*2,PENT[Math.floor(R(0,8))]*2,.03,1.4,'sine',.003,R(0,2.4),1.2)},
  hit(){tone(210,46,.9,.24);air(2600,240,.7,.6,.22,'lowpass',.001,0,.6);air(700,2600,.8,.3,.5,'bandpass',.02,.02,.6)},
  fire(){air(500,1100,.5,.36,2.6,'lowpass',.8,0,.4)},
  roar(){const t=A.currentTime,g=A.createGain(),f=A.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1500,t+.35);f.frequency.linearRampToValueAtTime(800,t+1.5);env(g,t,.12,.34,1.5);f.connect(g);send(g,.9);for(const k of[1,1.007,1.5]){const o=A.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(290*k,t);o.frequency.linearRampToValueAtTime(560*k,t+.3);o.frequency.linearRampToValueAtTime(500*k,t+.9);o.frequency.exponentialRampToValueAtTime(230*k,t+1.6);const v=A.createOscillator(),vg=A.createGain();v.frequency.value=31;vg.gain.value=22;v.connect(vg);vg.connect(o.frequency);v.start(t);v.stop(t+1.8);o.connect(f);o.start(t);o.stop(t+1.8)}tone(74,40,.6,1.2,'sawtooth',.05,0,.6)},
  step(){tone(92,30,.8,.34);air(420,80,.7,.5,.26,'lowpass',.002,0,.4)},
  drum(v=1){tone(98*(v>1?.8:1),38,.62*Math.min(1,v),.36,'sine',.002,0,.35);air(900,160,.8,.24*v,.09,'lowpass',.001,0,.3)},
  tick(){air(5200,3800,2,.1,.05,'bandpass',.001,0,.2)},
  swing(){air(500,3400,1.1,.34,.13,'bandpass',.05,0,.3)},
  clash(v=1){for(const[f,g]of[[523,.2],[1187,.17],[1963,.13],[2741,.1],[3917,.07]])tone(f*R(.97,1.03),f*.985,g*v,R(.35,.9),'triangle',.001,0,.8);tone(170,44,.6*v,.2);air(6800,1800,.8,.36*v,.16,'bandpass',.001,0,.6)},
  breath(){air(1900,2600,.8,.32,1.2,'bandpass',.12,0,.4);air(420,300,.6,.5,1.25,'lowpass',.12,0,.4)},
  rain(){for(let i=0;i<26;i++)air(R(2600,5200),R(900,1600),1.5,.1,.08,'bandpass',.002,.25+i*.036,.4)},
  bird(){[1318.5,1760,1480].forEach((f,i)=>tone(f*.72,f*1.25,.14,.32,'sawtooth',.05,i*.13,1.1));FX.wings()},
  hiss(){air(700,2500,1.2,.42,1,'bandpass',.12,0,.8);tone(86,52,.4,1.1,'sawtooth',.08,0,.7)},
  meet(){tone(73.4,293.7,.12,3.4,'sawtooth',2.6,0,.9);air(300,3000,.6,.2,.4,'bandpass',4,0,.7)},
  nova(){FX.boom();tone(48,20,1,3.4,'sine',.01,.02,.7);[146.8,220,293.7,370,440,587.3].forEach((f,i)=>tone(f,f,.13,6,'triangle',.35,.2+i*.05,1.4))}
};
export const sound={
  cues(c){cues=c},jump(f){last=f},
  run(p){go=p;if(A&&on)out.gain.setTargetAtTime(p?.8:0,A.currentTime,.08)},
  toggle(f,p){if(!A)try{boot()}catch{return false}on=!on;go=p;last=f;A.resume?.();out.gain.setTargetAtTime(on&&p?.8:0,A.currentTime,.15);return on},
  tick(f,rate,ch,u){if(!on||!A){last=f;return}const t=A.currentTime;if(ch!==chord){chord=ch;pad.forEach((o,i)=>o.forEach(q=>q.frequency.setTargetAtTime(CHORD[ch][i],t,.5)))}
    const w=ch==='veha'?.08+.2*Math.max(0,Math.min(1,(u-1.8)/3))*(u<12?1:.4):ch==='hemant'?.05:ch==='khacha'||ch==='fight'?.07:.04;wind.gain.setTargetAtTime(w*(.3+.7*rate),t,.2);wf.frequency.setTargetAtTime((ch==='khacha'?240:ch==='hemant'?900:480)+160*Math.sin(f*1.3)+(ch==='veha'?u*30:0),t,.2);lp.frequency.setTargetAtTime((260+900*PADV[ch]+240*Math.sin(f*.5))*(.35+.65*rate),t,.25);
    if(f>last&&f-last<.6&&go)for(const[c,n,a]of cues)if(c>last&&c<=f)try{FX[n](a)}catch{}last=f}
};
