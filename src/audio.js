import {SONGS} from './songs.js';
let C,M,mus,sfx,nz,rev,crowd,cb,an,CB={},base=0,ex=0,cf=0,lastC={};
const mtof=n=>440*2**((n-69)/12);
export function unlock(){if(C){C.resume?.();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;C=new A();M=C.createDynamicsCompressor();M.threshold.value=-10;M.ratio.value=5;{const l=C.createDynamicsCompressor();l.threshold.value=-5;l.knee.value=2;l.ratio.value=20;l.attack.value=.001;l.release.value=.12;const o=C.createGain();o.gain.value=.86;M.connect(l);l.connect(o);o.connect(C.destination)}mus=C.createGain();mus.gain.value=vol.m;an=C.createAnalyser();an.fftSize=64;mus.connect(an);mus.connect(M);sfx=C.createGain();sfx.gain.value=vol.s;sfx.connect(M);
 nz=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const ir=C.createBuffer(2,C.sampleRate*1.8,C.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*(1-i/q.length)**3.2}rev=C.createConvolver();rev.buffer=ir;const rg=C.createGain();rg.gain.value=.35;rev.connect(rg);rg.connect(mus);
 const s=C.createBufferSource();s.buffer=nz;s.loop=true;s.playbackRate.value=.7;const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=720;f.Q.value=.55;cb=C.createGain();cb.gain.value=vol.c*1.25;cb.connect(M);crowd=C.createGain();crowd.gain.value=0;s.connect(f);f.connect(crowd);crowd.connect(cb);s.start();bakeCrowd()}
export const vol={m:.55,s:.9,c:1,set(k,v){this[k]=v;if(C)(k=='m'?mus:k=='c'?cb:sfx).gain.setTargetAtTime(k=='c'?v*1.25:v,C.currentTime,.05);if(k=='m')radio.el.volume=v}};
export const setCrowd=(v,f)=>{base=v;if(f!=null)cf=f;if(C)crowd.gain.setTargetAtTime(v,C.currentTime,.25)};
// The crowd is built from voices, not hiss: dozens of throats shaped by vowel formants, plus claps and whistles, mixed once into short clips when sound first starts.
function bakeCrowd(){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O)return;const SR=22050,r=(a,b)=>a+Math.random()*(b-a),K={
  ooh:{d:1.7,n:30,f:[95,270],v:[[430,1.1],[820,.6],[2350,.12]],a:[.05,.22],h:[.35,.8],on:.12,b:[1.1,.8],br:.05},ooh2:{d:2.1,n:34,f:[100,300],v:[[480,1.1],[900,.7],[2400,.14]],a:[.1,.35],h:[.5,1.1],on:.18,b:[.85,1.12],br:.05},
  roar:{d:3.2,n:44,f:[130,420],v:[[760,1],[1250,.75],[2700,.3]],a:[.05,.35],h:[.9,2.1],on:.5,b:[.92,1.1],br:.14},roar2:{d:3.6,n:44,f:[120,460],v:[[680,1],[1500,.6],[2900,.32]],a:[.05,.3],h:[1.1,2.4],on:.6,b:[1.05,.9],br:.16},
  oi:{d:.62,n:26,f:[110,260],v:[[520,1.1],[1050,.6],[2400,.22]],a:[.015,.05],h:[.1,.22],on:.045,b:[.95,1.25],br:.06}};
 const fin=(k,b)=>{let m=1e-6;for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i+=2)m=Math.max(m,Math.abs(d[i]))}for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=.9/m}CB[k]=b};
 const run=async()=>{for(const k in K)try{const q=K[k],o=new O(2,SR*q.d|0,SR),N=o.createBuffer(1,SR,SR),nd=N.getChannelData(0);for(let i=0;i<SR;i++)nd[i]=Math.random()*2-1;const mix=o.createGain();mix.connect(o.destination);for(const [t,g] of [[.031,.32],[.067,.24],[.121,.16]]){const d=o.createDelay(.3),e=o.createGain();d.delayTime.value=t;e.gain.value=g;mix.connect(d);d.connect(e);e.connect(o.destination)}
   for(let i=0;i<q.n;i++){const t0=Math.random()*q.on,a=r(...q.a),h=r(...q.h),f=q.f[0]*(q.f[1]/q.f[0])**Math.random(),os=o.createOscillator();os.type='sawtooth';os.frequency.setValueAtTime(f*q.b[0],t0);os.frequency.exponentialRampToValueAtTime(f*q.b[1]*r(.95,1.06),t0+a+h);const vb=o.createOscillator(),vg=o.createGain();vb.frequency.value=r(4,7);vg.gain.value=f*.018;vb.connect(vg);vg.connect(os.frequency);const ns=o.createBufferSource();ns.buffer=N;ns.loop=true;const ng=o.createGain();ng.gain.value=q.br;ns.connect(ng);const en=o.createGain(),p=r(.4,1);en.gain.setValueAtTime(0,t0);en.gain.linearRampToValueAtTime(p,t0+a);en.gain.setValueAtTime(p,t0+a+h*.45);en.gain.exponentialRampToValueAtTime(.001,Math.min(q.d-.02,t0+a+h));
    const sc=r(.88,1.18);for(const [ff,g] of q.v){const b=o.createBiquadFilter();b.type='bandpass';b.frequency.value=ff*sc;b.Q.value=ff<1000?5:7;const gg=o.createGain();gg.gain.value=g;os.connect(b);ng.connect(b);b.connect(gg);gg.connect(en)}
    if(o.createStereoPanner){const pn=o.createStereoPanner();pn.pan.value=r(-.9,.9);en.connect(pn);pn.connect(mix)}else en.connect(mix);os.start(t0);vb.start(t0);ns.start(t0,Math.random()*.9)}
   fin(k,await new Promise((y,n)=>{o.oncomplete=e=>y(e.renderedBuffer);o.startRendering()?.catch?.(n)}))}catch(e){}
  const mk=(k,d,f)=>{const b=C.createBuffer(2,SR*d|0,SR);f(b.getChannelData(0),b.getChannelData(1));fin(k,b)};
  mk('clap',2.8,(L,R)=>{for(let i=0;i<620;i++){const t=Math.random()**1.5*2.5,s=t*SR|0,p=Math.random(),g=r(.2,1)*(1-t/2.8),n=r(90,260)|0,w=r(.12,.5);let y=0,z=0;for(let j=0;j<n&&s+j<L.length;j++){y+=((Math.random()*2-1)-y)*w;z=y-z*.3;const e=Math.exp(-j/n*5)*g;L[s+j]+=z*e*(1-p);R[s+j]+=z*e*p}}});
  mk('whistle',1.5,(L,R)=>{for(let i=0;i<4;i++){const t0=r(0,.5),d=r(.35,.75),f0=r(1900,2700),p=Math.random();let ph=0;for(let j=0;j<d*SR;j++){const u=j/(d*SR),f=f0*(1+.45*Math.sin(u*3.14*(i%2?1:1.6)));ph+=f/SR*6.283;const s=(t0*SR|0)+j;if(s>=L.length)break;const v=Math.sin(ph)*Math.sin(u*3.14)**.6*.6;L[s]+=v*(1-p);R[s]+=v*p}}})};run()}
const say=(k,g,rate=1,dl=0)=>{const b=CB[k];if(!C||!b||g<.02)return false;const t=C.currentTime+dl;if(k in lastC&&t-lastC[k]<.11)return true;lastC[k]=t;const s=C.createBufferSource(),v=C.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);v.gain.value=g;s.connect(v);v.connect(cb);s.start(t);return true};
// how the crowd answers a landed strike. Every clean shot gets a shout, combos climb, and a special brings the house down.
export const react=(o)=>{if(!C||!cf)return;const f=Math.min(1.15,.35+cf*.7),{pw=0,combo=1,sp,counter,bl,kd,ko}=o,alt=Math.random()<.5;ex=Math.min(1,ex+(bl?.03:.08+pw*.22+(combo>2?.12:0)+(sp||kd||ko?.6:0)));if(bl){if(pw>.5)say('oi',.16*f,.9);return}
 if(ko){say('roar',1.15*f);say('roar2',1.1*f,.94,.35);say('ooh2',.8*f);say('clap',1*f,1,.6);say('clap',.8*f,1.1,2.2);say('whistle',.4*f,1,.5);say('whistle',.35*f,1.12,1.7);say('roar',.8*f,1.05,1.9);return}
 if(sp){say('ooh2',.85*f,1.06);say(alt?'roar':'roar2',1.1*f,1,.12);say('clap',.8*f,1,.35);say('whistle',.36*f,1,.45);return}
 if(kd){say(alt?'roar2':'roar',1*f);say('ooh',.7*f,.92);say('clap',.7*f,1,.4);return}
 say('oi',(.3+pw*.5)*f,.92+pw*.12+Math.min(.18,combo*.03));if(counter)say('ooh',.62*f,1.1,.05);
 if(combo>=5){say(alt?'roar':'roar2',Math.min(1,.5+combo*.07)*f,1+combo*.01,.06);say('clap',.5*f,1,.3);if(combo%3==0)say('whistle',.26*f,1,.3)}else if(combo>=3)say('ooh2',(.42+combo*.08)*f,.94+combo*.04,.05);else if(pw>.6)say(alt?'ooh':'ooh2',(.3+pw*.45)*f,.96,.05)};
let bt=0;export const crowdTick=(dt)=>{ex=Math.max(0,ex-dt*.22);if(C&&(bt+=dt)>.12){bt=0;crowd.gain.setTargetAtTime(base*(1+ex*3.2)+ex*.03*cf,C.currentTime,.18)}};
const env=(t,a,d,p,to)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(to);return g};
const noise=(t,d,p,type,f,q,to,f2)=>{const s=C.createBufferSource();s.buffer=nz;const b=C.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;s.connect(b);b.connect(env(t,.002,d,p,to));s.start(t,Math.random());s.stop(t+d+.05)};
const tone=(t,type,f,f2,d,p,to,a=.002,bend=d)=>{const o=C.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+bend);o.connect(env(t,a,d,p,to));o.start(t);o.stop(t+a+d+.05);return o};
export const S={
 hit(p,sp){if(!C)return;const t=C.currentTime;tone(t,'sine',150-p*50,42,.13+p*.12,.7+p*.5,sfx);noise(t,.05+p*.05,.5+p*.45,'lowpass',2600-p*900,.7,sfx,500);noise(t,.018,.45,'highpass',3200,.5,sfx);if(p>.5)noise(t+.01,.22,.28*p,'bandpass',420,.8,sfx,160);if(sp){tone(t,'sine',90,28,.7,1.1,sfx);noise(t,.5,.4,'lowpass',900,.5,sfx,120)}},
 block(){if(!C)return;const t=C.currentTime;tone(t,'triangle',210,95,.09,.45,sfx);noise(t,.06,.32,'bandpass',900,1,sfx,420)},
 swing(p){if(!C)return;const t=C.currentTime;noise(t,.12+p*.008,.1+p*.007,'bandpass',500+p*10,1.4,sfx,1500-p*30)},
 fade(){if(!C)return;const t=C.currentTime;noise(t,.28,.28,'bandpass',300,2.5,sfx,3200);tone(t,'sine',240,880,.25,.1,sfx,.02)},
 perfect(){if(!C)return;const t=C.currentTime;[74,81,86].forEach((n,i)=>tone(t+i*.05,'sine',mtof(n),0,.5,.16,sfx));tone(t,'sine',70,35,.6,.7,sfx)},
 bell(n=1){if(!C)return;for(let i=0;i<n;i++){const t=C.currentTime+i*.28;[[880,.34,1.5],[1318,.2,1.1],[2217,.13,.8],[3110,.07,.45]].forEach(([f,p,d])=>tone(t,'sine',f,0,d,p,sfx));noise(t,.02,.3,'highpass',4000,1,sfx)}},
 cheer(p=1){if(!C||CB.roar)return;const t=C.currentTime;for(let i=0;i<3;i++)noise(t+i*.06,1.3+p,.16*p,'bandpass',620+i*420,.8,sfx,900+i*380)},
 ready(){if(!C)return;const t=C.currentTime;[62,69,74,81].forEach((n,i)=>tone(t+i*.055,'triangle',mtof(n),0,.45,.13,sfx));tone(t,'sine',60,130,.4,.4,sfx,.02);noise(t,.4,.1,'bandpass',900,1.5,sfx,5200)},
 ui(){if(!C)return;const t=C.currentTime;noise(t,.03,.2,'highpass',2400,1,sfx);tone(t,'triangle',330,180,.05,.13,sfx)},
 ok(){if(!C)return;const t=C.currentTime;[67,74].forEach((n,i)=>tone(t+i*.07,'triangle',mtof(n),0,.18,.16,sfx))},
 level(){if(!C)return;const t=C.currentTime;[62,66,69,74,78].forEach((n,i)=>tone(t+i*.08,'triangle',mtof(n),0,.5,.17,sfx))}};
// ------------------------------------------------------------------ radio: original tracks, played live by a small step sequencer
const X='x...............',TR=[
 {n:'Walkout',a:'Fade FM Originals',g:'Trap',bpm:142,root:38,ch:[0,0,8,7],k:'x.....x...x.....',s:'........x.......',h:'x.x.x.xxx.x.xxxx',b:'x.....x...x...x.',l:[12,null,15,null,19,null,15,14,12,null,null,10,12,null,7,null],lt:'bell',p:1},
 {n:'Eight Limbs',a:'Fade FM Originals',g:'Muay Thai drums',bpm:118,root:45,ch:[0,0,5,0],k:'x..x..x.x..x..x.',s:'....x..x....x.xx',h:'x.xxx.xxx.xxx.xx',b:'x.......x.....x.',l:[12,14,16,19,16,14,12,null,21,19,16,14,16,null,14,12],lt:'reed',p:0,dr:1},
 {n:'Concrete Lungs',a:'Fade FM Originals',g:'Drill',bpm:144,root:36,ch:[0,8,5,7],k:'x..x......x..x..',s:'......x.......x.',h:'x..x..x.x..x..xx',b:'x..x..x...x..x..',l:[null,12,null,null,15,null,14,null,null,12,null,11,null,null,8,null],lt:'pluck',p:1},
 {n:'Midnight Soi',a:'Fade FM Originals',g:'Synthwave',bpm:104,root:33,ch:[0,8,3,10],k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'x.xxx.xxx.xxx.xx',l:[24,null,null,27,null,31,null,null,29,null,27,null,24,null,22,null],lt:'saw',p:1},
 {n:'Corner Stool',a:'Fade FM Originals',g:'Lo-fi',bpm:82,root:41,ch:[0,5,10,3],k:'x......x..x.....',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.',b:'x......x..x.....',l:[19,null,22,null,null,24,null,22,null,19,null,null,17,null,15,null],lt:'keys',p:2},
 {n:'Undisputed',a:'Fade FM Originals',g:'Phonk',bpm:132,root:37,ch:[0,0,3,10],k:'x...x...x...x..x',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',b:'x..x..x.x..x..x.',l:[12,12,null,15,null,12,null,10,12,null,19,null,18,15,12,null],lt:'cow',p:0},
 {n:'Last Round',a:'Fade FM Originals',g:'Cinematic',bpm:96,root:38,ch:[0,8,3,7],k:'x.......x.x.....',s:'............x...',h:'x.x.x.x.x.x.x.xx',b:'x...x...x...x...',l:[12,15,19,24,19,15,12,15,14,17,20,26,20,17,14,17],lt:'str',p:1,dr:1}];
const scale=[0,3,7,10];
function voice(t,T0,type,n,d,p){const f=mtof(n),g=C.createGain();g.gain.value=1;g.connect(mus);const w=C.createGain();w.gain.value=.5;g.connect(w);w.connect(rev);
 if(type=='bell'){tone(t,'sine',f,0,.7,p,g);tone(t,'sine',f*3.01,0,.22,p*.35,g)}else if(type=='pluck'){tone(t,'triangle',f,0,.32,p*1.2,g);tone(t,'square',f,0,.06,p*.2,g)}else if(type=='keys'){const o=tone(t,'sine',f,0,.9,p,g,.006);tone(t,'triangle',f*2,0,.3,p*.25,g);o.detune.value=Math.random()*14-7}else if(type=='cow'){tone(t,'square',f*1.5,0,.16,p*.38,g);tone(t,'square',f*2.24,0,.12,p*.26,g)}
 else{const fl=C.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(type=='reed'?2600:type=='str'?1500:2400,t);fl.frequency.exponentialRampToValueAtTime(type=='reed'?1300:600,t+d);fl.Q.value=type=='reed'?5:2;fl.connect(g);for(const dt of type=='reed'?[0]:[-9,8]){const o=tone(t,'sawtooth',type=='reed'?f*.97:f,type=='reed'?f:0,d,p*.42,fl,type=='str'?.03:.01,.05);o.detune.value=dt}}}
class Radio{constructor(){this.el=new Audio();this.tracks=[...(/claude/.test(location.hostname)?[]:SONGS.map(([f,n,g])=>({n,g,kind:'file',own:1,url:'music/'+f+'.m4a'}))),...TR.map(t=>({...t,kind:'syn'}))];this.el.preload='none';this.i=0;this.on=false;this.el.loop=false;this.el.volume=.55;this.el.onended=()=>this.next();this.step=0;this.cb=()=>{}}
 get cur(){return this.tracks[this.i]}
 play(){unlock();if(!C)return;this.on=true;const t=this.cur;if(t.kind=='file'){clearInterval(this.iv);if(this.src!=t.url){this.src=t.url;this.el.src=t.url}this.el.volume=vol.m;this.el.play().catch(e=>{if(e.name=='AbortError'||this.src!=t.url)return;this.on=false;this.cb(e)})}else{this.el.pause();this.nt=C.currentTime+.08;clearInterval(this.iv);this.iv=setInterval(()=>this.sched(),30)}this.cb()}
 pause(){this.on=false;clearInterval(this.iv);this.el.pause();this.cb()}
 toggle(){this.on?this.pause():this.play()}
 go(d){const w=this.on;this.pause();this.i=(this.i+d+this.tracks.length)%this.tracks.length;this.step=0;this.src=null;w?this.play():this.cb()}
 next(){this.go(1)}prev(){this.go(-1)}sel(i){this.go(i-this.i);if(!this.on)this.play()}
 add(name,blob){this.tracks.push({n:name.replace(/\.[^.]+$/,'').slice(0,40),a:'Your music',g:'My songs',kind:'file',url:URL.createObjectURL(blob),key:name});this.cb()}
 remove(i){const t=this.tracks[i];if(t?.kind!='file'||t.own)return;if(i==this.i)this.go(-1);else if(i<this.i)this.i--;this.tracks.splice(i,1);URL.revokeObjectURL(t.url);this.cb();return t.key}
 sched(){if(C.state!='running'){this.nt=C.currentTime+.1;return}while(this.nt<C.currentTime+.16){this.tick(this.nt);const q=60/this.cur.bpm/4;const sw=this.cur.g=='Lo-fi'?(this.step%2?.82:1.18):1;this.nt+=q*sw;this.step++;if(this.step>=16*64){this.next();return}}}
 tick(t){const T0=this.cur,s=this.step%16,bar=this.step/16|0,ph=bar%16,q=60/T0.bpm/4,ch=T0.ch[bar%4],r=T0.root+ch;const intro=bar<4,brk=ph>=12&&ph<14&&bar>8,full=!intro&&!brk;
  if(T0.k[s]=='x'&&!brk&&!(intro&&bar<2)){tone(t,'sine',T0.dr?170:150,T0.dr?62:44,T0.dr?.28:.24,.85,mus);noise(t,.012,.2,'highpass',2500,1,mus)}
  if(T0.s[s]=='x'&&full){noise(t,.15,.34,'bandpass',T0.dr?900:1900,.7,mus);tone(t,'triangle',T0.dr?260:210,T0.dr?170:140,.1,.3,mus)}
  if(T0.h[s]=='x'&&bar>=1){noise(t,s%4==2?.06:.028,.1+(s%2?0:.04),'highpass',8000,.8,mus);if(full&&T0.g=='Trap'&&s==14&&bar%2)for(const k of [.33,.66])noise(t+q*k,.02,.08,'highpass',8500,1,mus)}
  if(T0.b[s]=='x'&&(full||brk)){const sus=T0.g=='Synthwave'?.16:.42;tone(t,T0.g=='Synthwave'?'sawtooth':'sine',mtof(r),mtof(r)*.985,sus,T0.g=='Synthwave'?.16:.5,mus,.004);tone(t,'triangle',mtof(r+12),0,sus*.5,.09,mus)}
  if(T0.p&&s==0){const d=q*15;for(const n of scale.slice(0,T0.p==2?4:3)){const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=intro?500:900;f.connect(mus);const o=C.createOscillator(),o2=C.createOscillator(),g=C.createGain();o.type=o2.type=T0.p==2?'triangle':'sawtooth';o.frequency.value=mtof(r+24+(n==3&&[8,3,10].includes(ch)?4:n));o2.frequency.value=o.frequency.value;o2.detune.value=9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(T0.p==2?.05:.026,t+.12);g.gain.setValueAtTime(T0.p==2?.05:.026,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);o2.connect(g);g.connect(f);f.connect(rev);o.start(t);o2.start(t);o.stop(t+d);o2.stop(t+d)}}
  const m=T0.l[(s+(bar%4==3?8:0))%16];if(m!=null&&(ph%8>=2||brk)&&!(bar%8==7&&s>11))voice(t,T0,T0.lt,T0.root+24+m,q*2.4,.13)}
 levels(n=12){if(!an||!this.on)return Array(n).fill(0);if(this.cur.kind=='file')return Array.from({length:n},(_,i)=>.3+.5*Math.abs(Math.sin(performance.now()/160+i*1.7)));const d=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(d);return Array.from({length:n},(_,i)=>d[1+i*2]/255)}
}
export const radio=new Radio();
export const hasCtx=()=>!!C;
