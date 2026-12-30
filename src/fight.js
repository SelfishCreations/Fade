import * as T from 'three';
import {Body} from './body.js';
import {Rig,STY,P,MOVES,movePose,mk,N,EV,HANDS} from './anim.js';
import {ARENAS} from './arena.js';
import {cast,HitView} from './hitbox.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=Math.random;
export const BTN={P:1,H:2,K:4,R:8,E:16,B:32,F:64,S:128};
const KITS={muay:{sp:'flyknee'},kick:{sp:'spin'},box:{sp:'blackout'}};
// button + direction (f forward, b back, d down) -> technique, per style
export function pick(style,b,d,sp){const bx=style=='box';switch(b){
 case BTN.P:return d=='d'?'bodyjab':d=='b'?'backfist':'jab';case BTN.H:return d=='f'?'hook':d=='d'?'upper':d=='b'?'bodyhook':'cross';
 case BTN.K:return bx?(d=='d'?'bodyjab':'bodyhook'):d=='f'?'teep':d=='b'?'front':'low';case BTN.R:return bx?(d=='d'?'upper':'overhand'):d=='f'?'head':d=='b'?'revround':d=='d'?'low':'body';
 case BTN.E:return bx?(d=='f'?'hook':'upper'):style=='kick'?'knee':d=='f'||d=='d'?'knee':'elbow';case BTN.S:return d=='f'?'superman':(sp&&MOVES[sp]?sp:KITS[style].sp)}}
// evades: length, untouchable time, travel speed, stamina, and whether low strikes still catch you
const EVD={fade:[.34,.3,4.2,10],weave:[.56,.44,1.1,6,1],lean:[.46,.32,-1.3,5,1],step:[.36,.27,4.4,7]},EVK=Object.keys(EVD);
export const STATES=['idle','atk','block','hit','stun','down','up','fade','ko','win','intro'];
const poseOf=(n,st)=>mk(P[n],STY[st]);
export class Fighter{
 constructor(m,side,cfg,stats){this.m=m;this.side=side;this.cfg=cfg;this.style=cfg.style||'muay';this.stat={pow:5,spd:5,stm:5,def:5,chin:5,...stats};/* an elite fighter brings his own class to any corner; online fights stay even */const el=this.el=m.o.net?0:cfg.elite||0;if(el)for(const k in this.stat)this.stat[k]=Math.min(11,this.stat[k]+el);this.body=new Body(m.rd,cfg,{size:m.q>1?2048:1024});m.scene.add(this.body.group);this.rig=new Rig(this.body);this.poses={};for(const k in P)this.poses[k]=poseOf(k,this.style);this.guard={idle:STY[this.style],block:this.poses.block,at:HANDS[this.style]};this.evk='fade';this.out=new Float32Array(N);
  this.maxHp=100+this.stat.chin*3;this.pos=V();this.vel=V();this.c={weave:0,lean:0,step:0,land:0,throw:0,blocks:0,fades:0,perfect:0,counter:0,kd:0,kdd:0,sp:0,best:0,dmg:0,taken:0,by:{},rw:0};this.reset(1)}
 dispose(){this.m.scene.remove(this.body.group);this.body.dispose()}
 reset(full){const s=this.side?1:-1;this.pos.set(s*.95,0,0);this.yaw=this.side?-Math.PI/2:Math.PI/2;this.hp=this.maxHp;this.stam=100;if(full)this.meter=0;this.rock=0;this.set('idle');this.mv=null;this.buf=null;this.combo=0;this.comboT=0;this.hitDone=0;this.fcd=0;this.inv=0;this.blockT=0;this.kb=V();this.rig?.reset();this.rig.pos.copy(this.pos);this.rig.yaw=this.yaw;this.boost=0}
 set(st,d=0){this.st=st;this.t=0;this.d=d}
 get opp(){return this.m.f[1-this.side]}
 busy(){return !['idle','block'].includes(this.st)}
 fwd(){return V(Math.sin(this.yaw),0,Math.cos(this.yaw))}
 start(id){const mv=MOVES[id];if(!mv)return;const cost=mv.sp?0:2.2+mv.dmg*.55;this.set('atk');this.mv=mv;{const o=this.opp,w=Math.atan2(o.pos.x-this.pos.x,o.pos.z-this.pos.z),e=Math.atan2(Math.sin(w-this.yaw),Math.cos(w-this.yaw));if(Math.abs(e)>.5)this.yaw=w-Math.sign(e)*.3}this.hitDone=0;this.stam=Math.max(0,this.stam-cost*(1.25-this.stat.stm*.05));if(mv.sp){this.meter=0;this.c.sp++;this.m.ev('special',{s:this.side,n:mv.n})}this.c.throw++;this.sfx=0}
 step(dt,inp){const o=this.opp,S=this.stat;this.t+=dt;this.fcd-=dt;this.inv-=dt;if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;this.rock=Math.max(0,this.rock-dt*(4+S.chin*.5));
  if(inp.press)this.buf={b:inp.press,d:inp.dir,t:.26};else if(this.buf&&(this.buf.t-=dt)<0)this.buf=null;
  const free=this.st=='idle'||this.st=='block';this.stam=Math.min(100,this.stam+dt*(free?(this.st=='block'?7:15)+S.stm*.9:2));
  // face the opponent
  const face=Math.atan2(o.pos.x-this.pos.x,o.pos.z-this.pos.z),AX=V(Math.sin(face),0,Math.cos(face)),AL=V(AX.z,0,-AX.x);let want=face;
  // 360 movement: steering is measured from the opponent, so any stick angle works all the way round. Hold away from them with room to spare and the fighter turns and jogs that way; strike or guard and they square up again.
  const gapN=this.pos.distanceTo(o.pos),ml=Math.hypot(inp.mx||0,inp.sx||0),roam=this.st=='idle'&&inp.fr&&!inp.block&&!inp.press&&!this.buf&&ml>.6&&(inp.mx||0)<.35*ml&&gapN>1.75&&!['atk'].includes(o.st);this.rt=roam?(this.rt||0)+dt:0;const jog=this.rt>.28;if(jog)want=face+Math.atan2(inp.sx||0,inp.mx||0);this.jog=jog;let dy=want-this.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));if(!['down','ko','win'].includes(this.st))this.yaw+=dy*Math.min(1,dt*(this.st=='atk'?5:12));
  const F=this.fwd(),L=V(F.z,0,-F.x),spd=(1.55+S.spd*.075)*(.72+.28*this.stam/100);let mv=V();
  const rate=(.93+S.spd*.018)*(.8+.2*Math.min(1,this.stam/45));
  if(free){const can=this.buf;if(can){const b=can.b;if(b==BTN.F){if(this.fcd<=0&&this.stam>10){this.buf=null;const k=this.evk={d:'weave',b:'lean',u:'step'}[can.d]||'fade',E=EVD[k];this.fd=k=='weave'||k=='lean'?F.clone():V().addScaledVector(L,k=='step'?Math.sign(inp.sx)||(rnd()<.5?-1:1):inp.sx||(rnd()<.5?-1:1)).addScaledVector(F,k=='step'?.12:can.d=='f'?.7:-.75).normalize();this.set('fade');this.inv=E[1];this.fcd=E[0]+.2;this.stam-=E[3];this.c.fades++;if(k!='fade')this.c[k]++;this.m.ev('fade',{s:this.side,k})}}
     else if(b!=BTN.S||this.meter>=100){this.buf=null;this.start(pick(this.style,b,can.d,this.cfg.sp))}else{this.buf=null;this.m.ev('nometer',{s:this.side})}}}
  if(this.st=='idle'||this.st=='block'){const J=jog?1.4:1;if(inp.block&&this.st!='block')this.set('block');else if(!inp.block&&this.st=='block'&&this.t>.1)this.set('idle');const k=this.st=='block'?.45:1;mv.addScaledVector(AX,(inp.mx||0)*spd*k*J*(inp.mx<0&&!jog?.86:1)).addScaledVector(AL,(inp.sx||0)*spd*.95*k*J);if(Math.abs(inp.sx||0)>.5&&Math.abs(inp.mx||0)<.25){this.r0??=gapN;mv.addScaledVector(AX,cl((gapN-this.r0)*5,-1,1))}else this.r0=null}
  else if(this.st=='atk'){const m=this.mv,q=dt*rate;this.t+=q-dt;const t=this.t,gap=this.pos.distanceTo(o.pos),lim=m.sp?.62:.7;if(t<m.su){const u=t/m.su,v=m.lunge/m.su*2*u*(m.id=='flyknee'?1.1:1);if(gap>lim)mv.addScaledVector(F,v*rate)}
    if(t>=m.su-.1&&!this.sfx){this.sfx=1;this.m.ev('swing',{s:this.side,p:m.dmg})}
    if(t>=m.su&&t<=m.su+m.ac+q&&!this.hitDone)this.m.tryHit(this,o,m);
    if(this.buf&&t>m.su+m.ac+m.rc*(/[fk]$/.test(m.limb)?(this.hitDone?.5:.8):this.hitDone?.1:.55)&&!m.sp){this.st='idle';if(this.buf.b==BTN.F&&this.fcd>0)this.buf=null;else return this.step(0,{...inp,press:0})}
    if(t>=m.dur){this.set('idle');}}
  else if(this.st=='fade'){const E=EVD[this.evk],u=this.t/E[0];mv.addScaledVector(this.fd,E[2]*Math.max(0,1-u*(E[4]?1.6:1)));if(u>=1||(this.buf&&u>(E[4]?.72:.55)))this.set('idle')}
  else if(this.st=='hit'){if(this.t>=this.d)this.set('idle')}
  else if(this.st=='stun'){if(this.t>=this.d){this.set('idle');this.rock=0}}
  else if(this.st=='down'){if(this.t>this.d&&this.hp>0){this.set('up');this.inv=1.3;this.m.ev('getup',{s:this.side})}}
  else if(this.st=='up'){if(this.t>.95)this.set('idle')}
  this.vel.lerp(mv,1-Math.exp(-(this.st=='atk'?30:13)*dt));this.pos.addScaledVector(this.vel,dt).addScaledVector(this.kb,dt);this.kb.multiplyScalar(Math.exp(-6.5*dt))}
 pose(dt){const r=this.rig,st=this.st;let p=STY[this.style],rate=13,aim=null,opt={bounce:this.style=='muay'?5.2:7.4,live:1,guard:this.guard,sway:st=='idle'?(this.style=='box'?1:.3):0};const o=this.opp;const tired=1-this.stam/100;
  if(!(st=='atk'&&this.mv.wrap)){const c=r.cur;for(const k of [3,28,36])if(c[k]<-3.6)c[k]+=6.2832}
  if(st=='atk'){p=movePose(this.mv,this.t,p,this.out);rate=Math.min(60,18+this.t*420);aim={limb:this.mv.limb,p:o.rig.point(this.mv.at),heel:this.mv.heel,w:this.t<this.mv.su+this.mv.ac&&this.m.reach(this,o,this.mv)?1:0}}
  else if(st=='block'){p=this.low?this.poses.blockLow:this.poses.block;rate=24;opt.bounce=0}
  else if(st=='fade'){const E=EV[this.evk];p=E?movePose(E,this.t,p,this.out):this.poses.fade;rate=E?30:22;opt.bounce=0}else if(st=='stun'){p=this.poses.stun;rate=9;r.sp.tr[1]+=Math.sin(this.t*7)*dt*9;r.sp.hr[1]+=Math.sin(this.t*5)*dt*12;opt.bounce=0}
  else if(st=='down'||st=='ko'){const f=st=='ko'&&this.d<0?0:1;p=this.t<.26&&f?this.poses.fall:this.poses.down;rate=this.t<.26?11:9;opt={bounce:0,live:st=='ko'?.5:1,limp:1}}else if(st=='up'){p=this.t<.42?this.poses.sit:STY[this.style];rate=this.t<.42?8:9;opt.bounce=0}
  else if(st=='win'){p=this.t%4<2.2?this.poses.win:this.poses.flex;rate=5;opt.bounce=3}else if(st=='intro'){p=this.t<1.6?this.poses.rest:this.t<2.6?this.poses.flex:STY[this.style];rate=6;opt.bounce=0}else if(st=='hit'){rate=10;opt.bounce=0}
  r.pos.copy(this.pos);r.yaw=this.yaw;r.update(dt,p,rate,aim,opt);const u=this.body.u;u.uSweat.value=.25+.75*Math.min(1,tired*.5+(1-this.hp/this.maxHp)*.7);u.uBruise.value+=((1-this.hp/this.maxHp)*1.1-u.uBruise.value)*Math.min(1,dt*3);u.uFlash.value.multiplyScalar(Math.exp(-14*dt));if(this.inv>0&&st=='fade')u.uFlash.value.setRGB(.25,.5,1.1).multiplyScalar(EVD[this.evk][4]?.4:1);else if(this.meter>=100){u.uFlash.value.lerp(new T.Color(.5,.34,.08).multiplyScalar(.75+.45*Math.sin(r.t*7)),.25);if(rnd()<dt*26&&!['down','ko'].includes(st)){const h=r.point(rnd()<.5?'lh':'rh');this.m.fx.add(h,V((rnd()-.5)*.35,.25+rnd()*.5,(rnd()-.5)*.35),.5+rnd()*.5,.004,3,{r:2500,g:0,b:0},1,-.9,1)}}else if(this.meter>60)u.uFlash.value.lerp(new T.Color(.5,.3,.06).multiplyScalar((this.meter-60)/100),.12)}
}
// ------------------------------------------------------------------ AI
class AI{constructor(f,lvl){this.f=f;this.l=lvl+f.el;this.t=.6;this.q=[];this.in={mx:0,sx:0};this.bt=0}
 think(dt){const f=this.f,o=f.opp,L=this.l,i=this.in;i.press=0;const gap=f.pos.distanceTo(o.pos);this.t-=dt;this.bt-=dt;
  if(o.st=='down'||o.st=='up'||o.st=='ko'){i.mx=gap<1.7?-.8:0;i.sx=0;i.block=false;this.q.length=0;return i}
  if(o.st=='atk'&&o.t<.05+dt&&!this.seen){this.seen=1;const r=rnd();const br=.12+L*.068,fr=.01+L*.022;if(gap<1.7){if(r<fr&&o.mv.su>.18)this.re=['f',o.mv.su*.45];else if(r<fr+br)this.re=['b',Math.max(.02,.13-L*.011)]}}if(o.st!='atk')this.seen=0;
  if(this.re&&(this.re[1]-=dt)<=0){if(this.re[0]=='f'){i.press=BTN.F;const lo=o.mv&&o.mv.at!='head'&&o.mv.at!='chin',r=rnd(),bx=f.style=='box';i.dir=lo?(r<.5?'u':''):r<(bx?.4:.2)?'d':r<(bx?.72:.45)?'b':r<(bx?.92:.62)?'u':'';if(i.dir=='u')i.sx=rnd()<.5?1:-1;if(L>4)this.q=[[.32,BTN.H,'']]}else{this.bt=.34+rnd()*.25;if(L>5&&rnd()<.5)this.q=[[.36,BTN.P,''],[.2,BTN.H,'']]}this.re=null;return i}
  i.block=this.bt>0;if(this.q.length&&!i.block){const q=this.q[0];if((q[0]-=dt)<=0){this.q.shift();i.press=q[1];i.dir=q[2]}i.mx=gap>1.05?1:0;return i}
  if(this.t<=0){const bx=f.style=='box',rng=bx?1.12:1.38;if(gap<1.9&&f.stam>55&&f.fcd<=0&&rnd()<(bx?.16:.05)){i.press=BTN.F;i.dir=rnd()<.65?'d':'u';i.sx=rnd()<.5?1:-1;i.mx=0;this.t=.45;return i}this.t=(.95-L*.062)*(.5+rnd()*.9);const tired=f.stam<28;if(tired&&rnd()<.7){i.mx=-1;i.sx=rnd()<.5?1:-1;return i}
   if(gap<rng+.12){const C=[[[0,BTN.P,'']],[[0,BTN.P,''],[.2,BTN.H,'']],[[0,BTN.K,'']],[[0,BTN.R,'']],[[0,BTN.K,'f']],[[0,BTN.P,''],[.18,BTN.H,''],[.26,BTN.K,'']],[[0,BTN.H,'f'],[.3,BTN.H,'']],[[0,BTN.E,''],[.28,BTN.E,'f']],[[0,BTN.P,''],[.18,BTN.H,''],[.27,BTN.H,'f'],[.33,BTN.R,'']],[[0,BTN.H,'b'],[.32,BTN.H,'f']],[[0,BTN.K,''],[.36,BTN.R,'f']],[[0,BTN.K,'b']],[[0,BTN.P,''],[.2,BTN.P,'b']],[[0,BTN.K,''],[.36,BTN.R,'b']],[[0,BTN.P,'d'],[.22,BTN.H,'d'],[.34,BTN.H,'f']]];
     const n=Math.min(C.length,3+Math.round(L*1.5));if(f.meter>=100&&rnd()<.25+L*.05)this.q=[[0,BTN.S,rnd()<.5?'f':'']];else if(rnd()<.5+L*.05)this.q=C[rnd()*n|0].map(a=>[...a]);i.mx=rnd()<.3?-.6:0;i.sx=rnd()<.4?(rnd()<.5?1:-1)*.7:0}
   else{i.mx=1;i.sx=rnd()<.3?(rnd()<.5?1:-1)*.6:0}}
  if(gap<.72)i.mx=Math.min(i.mx,-.3);return i}}
// ------------------------------------------------------------------ Match
export class Match{
 constructor(g,o){Object.assign(this,{rd:g.rd,scene:g.scene,cam:g.cam,fx:g.fx,post:g.post,arena:g.arena,q:g.q,o,on:o.on||(()=>{})});this.f=[];this.f=[new Fighter(this,0,o.p1,o.s1),new Fighter(this,1,o.p2,o.s2)];this.ai=o.ai==null?null:new AI(this.f[1],o.ai);if(o.demo)this.ai0=new AI(this.f[0],o.demo);
  this.spd=1;this.round=1;this.need=o.rounds==1?1:2;this.clock=o.time||75;this.phase='intro';this.pt=0;this.stop=0;this.slow=1;this.slowT=0;this.tm=0;this.kx=0;this.ox=0;this.kz=0;this.oz=0;this.sk=g.shake??1;this.cp=V(0,1.4,5);this.ct=V(0,1,0);this.cut=null;this.hype=0;this.des=0;this.time=0;this.evq=[];this.bound=['gym','fadedome'].includes(o.arena)?3.45:4.6;this.inputs=[{mx:0,sx:0},{mx:0,sx:0}];if(o.skipIntro){this.phase='ready';this.pt=0}for(const f of this.f)f.set(o.skipIntro?'idle':'intro');this.f.forEach(f=>{f.pose(0.016)});this.fr=V(0,0,1);this.tr=[0,0]}
 setAuto(on,l){this.ai0=on?new AI(this.f[0],l):null;Object.assign(this.inputs[0],{mx:0,sx:0,block:false,press:0})}
 dispose(){this.dead=1;this.hv?.dispose();this.cam.fov=this.cam.userData.fov||this.cam.fov;this.cam.updateProjectionMatrix();this.f.forEach(f=>f.dispose());this.fx.trails.forEach(t=>{t.visible=false;t.h.length=0})}
 ev(t,d={}){if(this.net=='host')this.evq.push([t,d.p?.isVector3?{...d,p:[d.p.x,d.p.y,d.p.z]}:d]);this.fire(t,d)}
 fire(t,d){this.view(t,d);this.on(t,d,this)}
 reach(a,b,m){return a.pos.distanceTo(b.pos)<=m.rng*(a.rig.s*.5+b.rig.s*.5)*(a.el?1.07:1)+.12&&!['down','ko','up'].includes(b.st)}
 tryHit(a,b,m){if(!this.reach(a,b,m))return;const under=b.st=='fade'&&EVD[b.evk][4]&&(m.at=='leg'||(m.at=='body'&&b.evk=='weave')); // you can roll under or pull back from head shots, not low ones
  if(b.inv>0&&!under){if(b.st=='fade'&&!a.hitDone){a.hitDone=1;b.c.perfect++;b.boost=1.4;b.meter=Math.min(100,b.meter+22);this.ev('perfect',{s:b.side});this.slowmo(.35,.5)}return}
  const d=b.fwd().dot(V().subVectors(a.pos,b.pos).normalize()),last=a.t>=m.su+m.ac-.012,ct=cast(a,b,m,b.st=='block'&&!m.sp,(m.arc?.06:0)+(last?(m.arc?.26:.18):0));this.ray=ct;if(!ct.hit)return; // the fist, elbow, knee or foot has to really reach a hit box
  a.hitDone=1;const counter=b.st=='atk'&&b.t<b.mv.su+b.mv.ac;const bl=b.st=='block'&&d>0&&!m.sp;const tr=this.o.training;
  let dmg=m.dmg*(.78+a.stat.pow*.044)*(1.12-b.stat.def*.024)*(.65+.35*Math.min(1,a.stam/50));if(counter)dmg*=1.4;if(!ct.clean&&!m.sp)dmg*=.88;if(a.boost){dmg*=a.boost;a.boost=0}if(a.combo>1)dmg*=Math.max(.5,1-.09*(a.combo-1));dmg*=(this.o.dmg||1)*.6;
  const p=ct.p,dir=V().subVectors(b.pos,a.pos).setY(0).normalize(),pw=cl(m.dmg/20,.12,1);
  if(bl){const low=m.at=='leg';b.low=low;dmg*=low?.4:.14;b.stam=Math.max(0,b.stam-m.dmg*1.1);b.c.blocks++;b.meter=Math.min(100,b.meter+3);b.kb.addScaledVector(dir,m.push*1.6);b.rig.kick('hz',-pw*3);b.rig.kick('tp',-pw*2);if(b.stam<=0){b.set('stun',1.1);b.stam=30;this.ev('guardbreak',{s:b.side})}}
  else{a.c.land++;a.c.by[m.id]=(a.c.by[m.id]||0)+1;a.c.dmg+=dmg;b.c.taken+=dmg;if(counter)a.c.counter++;a.combo++;a.comboT=1.15;a.c.best=Math.max(a.c.best,a.combo);a.meter=Math.min(100,a.meter+m.st*.8+(counter?5:0));b.meter=Math.min(100,b.meter+m.st*.35);b.kb.addScaledVector(dir,m.push*3.4);
   const s=m.id,right=(m.limb[0]=='r'?1:-1)*(m.rev?-1:1),k=1+pw*2.2;if(m.at=='head'){b.rig.kick('hy',(m.arc?-right*13:0)*k*.55);b.rig.kick('hp',m.arc?-1:-9*k*.7);b.rig.kick('hr',m.arc?right*4*k:0);b.rig.kick('ty',m.arc?-right*4*k:right*2);b.rig.kick('tp',-3.2*k)}else if(m.at=='chin'){b.rig.kick('hp',-13*k*.6);b.rig.kick('tp',-5*k)}else if(m.at=='body'){b.rig.kick('tp',m.id=='teep'||m.id=='spin'?3:5.5*k*.6);b.rig.kick('tr',m.arc?right*4*k*.5:0);b.rig.kick('hz',-4*k*.6);b.rig.kick('hp',3)}else{b.rig.kick('kn',5);b.rig.kick('tr',-right*3);b.rig.kick('hx',right*2)}
   if(m.at!='leg')b.rock+=dmg*(m.at=='body'?1.1:1.8)*(1.15-b.stat.chin*.035);const was=b.st;if(!(tr&&tr.inf))b.hp-=dmg;else b.hp=Math.max(1,b.hp-dmg*.5);
   if(b.hp<=0&&!tr){b.hp=0;b.set('ko',1);b.kb.addScaledVector(dir,1.6);b.rig.kick('tp',-7);this.slowmo(.16,1.5);this.cine(a,b,1);this.ev('ko',{s:b.side,p,dir})}
   else if(m.kd||(was=='stun'&&m.dmg>=8)){b.set('down',1.15);b.kb.addScaledVector(dir,1.4);b.rig.kick('tp',-6);a.c.kd++;b.c.kdd++;b.rock=0;this.slowmo(.3,.7);this.ev('kd',{s:b.side,p})}
   else if(b.rock>30+b.stat.chin*1.6&&was!='stun'){b.set('stun',1.35);b.rock=0;this.ev('stun',{s:b.side,p})}
   else if(was!='stun')b.set('hit',m.stun*(counter?1.35:1)*Math.max(.45,1.08-.08*a.combo))}
  this.ev('hit',{s:a.side,p,dir:[dir.x,dir.z],pw,bl,c:counter,n:m.n,id:m.id,combo:a.combo,sp:!!m.sp,dmg:Math.round(dmg),rg:ct.region});this.stop=Math.max(this.stop,bl?.035:.045+pw*.085);if(m.sp&&!bl&&b.hp>0){this.slowmo(.22,.65);this.cine(a,b)}}
 slowmo(k,t){if(this.net=='guest')return;this.slow=k;this.slowT=t}
 cine(a,b,ko){const F=a.fwd(),L=V(F.z,0,-F.x);if(L.dot(this.fr)<0)L.negate();const mid=a.pos.clone().lerp(b.pos,.55);this.cut={t:0,d:ko?1.5:.62,ko,p:mid.clone().addScaledVector(L,ko?3.0:2.8).addScaledVector(F,ko?.8:.45).setY(ko?1.05:1.2),l:mid.clone().setY(ko?1.05:1.3)}}
 view(t,d){if(t=='hit'){const p=Array.isArray(d.p)?V(...d.p):d.p,dir=V(d.dir[0],0,d.dir[1]);this.fx.hit(p,dir,d.pw,d.bl,d.sp);if(!d.bl&&(d.sp||d.pw>.72||(d.c&&d.pw>.5)))this.post.impact(d.sp?'#f2c321':d.s?'#ff5a3c':'#ffd84b');this.post.hit(d.bl?.12:.2+d.pw*.75,p);this.jolt(d.bl?.16:.22+d.pw*.42+(d.sp?.3:0),dir,d.bl?.25:d.pw);this.hype=Math.min(1,this.hype+(d.bl?.03:.1+d.pw*.35));const b=this.f[1-d.s];if(!d.bl)b.body.u.uFlash.value.setRGB(1,1,1).multiplyScalar(.3+d.pw*.5);if(this.net=='guest'){b.rig.kick('hp',-6*d.pw);b.rig.kick('tp',-4*d.pw);b.rig.kick('hy',(Math.random()-.5)*16*d.pw)}}
  if(t=='kd'||t=='ko'){this.hype=1;setTimeout(()=>{if(this.f[d.s]&&!this.dead){this.fx.dust(this.f[d.s].pos,26);this.jolt(.42)}},t=='ko'?900:350)}
  if(t=='special')this.jolt(.25);if(t=='round'&&d.w>=0&&!this.o.training)setTimeout(()=>{if(!this.dead)this.fx.confetti(d.why=='KO'?420:220)},900)}
 // camera shake: trauma builds with each hit and fades; the picture moves by its square, plus a shove along the punch and a small zoom punch
 jolt(t,dir,pw=0){this.tm=Math.min(1,(this.tm||0)+t);if(dir&&pw){const r=V(1,0,0).applyQuaternion(this.cam.quaternion);this.kx+=dir.dot(r)*pw*1.5;this.kz+=pw*(pw>.6?1.5:.7)}}
 snap(){return{r:this.round,c:this.clock,ph:this.phase,pt:this.pt,sl:this.slow,f:this.f.map(f=>[+f.pos.x.toFixed(3),+f.pos.z.toFixed(3),+f.yaw.toFixed(3),STATES.indexOf(f.st),+f.t.toFixed(3),f.mv?.id||0,+f.hp.toFixed(1),+f.stam.toFixed(1),+f.meter.toFixed(1),f.c.rw,+f.d.toFixed(2),f.combo,f.low?1:0,f.inv>0?1:0,EVK.indexOf(f.evk)]),e:this.evq.splice(0)}}
 apply(s){this.round=s.r;this.clock=s.c;if(s.ph!=this.phase){this.phase=s.ph}this.pt=s.pt;this.slow=s.sl;s.f.forEach((a,i)=>{const f=this.f[i];f.tp=V(a[0],0,a[1]);if(f.pos.distanceTo(f.tp)>1.2)f.pos.copy(f.tp);f.yaw=a[2];const st=STATES[a[3]];if(st!=f.st||Math.abs(f.t-a[4])>.12||(a[5]&&f.mv?.id!=a[5])){f.st=st;f.t=a[4]}f.mv=a[5]?MOVES[a[5]]:null;f.hp=a[6];f.stam=a[7];f.meter=a[8];f.c.rw=a[9];f.d=a[10];f.combo=a[11];f.low=a[12];f.inv=a[13]?.1:0;f.evk=EVK[a[14]]||'fade'});for(const [t,d] of s.e)this.fire(t,d)}
 roundEnd(w,why){this.phase='end';this.pt=0;if(w>=0)this.f[w].c.rw++;this.ev('round',{w,why,r:this.round})}
 update(dt){dt=Math.min(dt,.05);this.time+=dt;let k=1;const sp=this.spd;if(this.slowT>0){this.slowT-=dt*sp;k=this.slow}else this.slow=1;if(this.net=='guest')k=this.slow||1;let sd=dt*k*sp;if(this.stop>0){this.stop-=dt*sp;sd=0}
  this.pt+=dt*sp;const [a,b]=this.f;
  if(this.net=='guest'){for(const f of this.f){f.t+=sd;if(f.tp)f.pos.lerp(f.tp,1-Math.exp(-18*dt));if(f.st=='atk'&&f.mv)f.t=Math.min(f.t,f.mv.dur)}}
  else{
   if(this.phase=='intro'&&this.pt>3.4){this.phase='ready';this.pt=0;for(const f of this.f)f.set('idle')}
   if(this.phase=='ready'){if(!this.rdy){this.rdy=1;this.ev('ready',{r:this.round})}if(this.pt>(this.o.training?.5:1.5)){this.phase='fight';this.pt=0;this.rdy=0;this.ev('fight')}}
   let acc=sd;const I=[this.inputs[0],this.inputs[1]];const live=this.phase=='fight';if(sd>0){if(live&&!this.o.training)this.clock-=sd;if(this.ai0&&live)I[0]=this.ai0.think(sd);if(this.ai&&live)I[1]=this.ai.think(sd);if(this.o.dummy&&live)I[1]=this.o.dummy(this,sd);
    let first=1;while(acc>1e-5){const h=Math.min(acc,1/60);acc-=h;this.f.forEach((f,i)=>f.step(h,live?(first?I[i]:{...I[i],press:0}):{mx:0,sx:0}));first=0;this.collide()}for(const i of this.inputs)i.press=0}
   if(live&&!this.o.training){if(a.st=='ko'||b.st=='ko'){const w=a.st=='ko'?1:0;this.roundEnd(w,'KO')}else if(this.clock<=0){this.clock=0;const pa=a.hp/a.maxHp,pb=b.hp/b.maxHp;this.roundEnd(Math.abs(pa-pb)<.01?(a.c.dmg>=b.c.dmg?0:1):pa>pb?0:1,'TIME')}}
   if(this.phase=='end'){const w=a.c.rw>b.c.rw||(a.c.rw==b.c.rw&&a.hp>b.hp)?0:1;const L=this.f[a.hp<=0?1:b.hp<=0?0:w];if(this.pt>1.9&&L.st=='idle')L.set('win');if(this.pt>4.4){if(Math.max(a.c.rw,b.c.rw)>=this.need){this.phase='over';this.ev('over',{w:a.c.rw>=this.need?0:1})}else{this.round++;this.clock=this.o.time||75;const m=this.f.map(f=>f.meter);this.f.forEach((f,i)=>{f.reset();f.meter=m[i]});this.phase='ready';this.pt=0;this.cut=null}}}}
  this.f.forEach(f=>f.pose(sd>0?sd:dt*.04));{const sm=this.rd.shadowMap;this.sn=(this.sn||0)+1;if(sd>0&&(this.q>0||this.sn%2)||this.sn<4||this.cut)sm.needsUpdate=true} // during a freeze the last shadow map is reused; on Fast graphics it is redrawn every other frame
  if(this.hbx&&!this.hv)this.hv=new HitView(this.scene);this.hv?.show(this,this.hbx);this.f.forEach((f,i)=>{const on=f.st=='atk'&&f.t>f.mv.su-.13&&f.t<f.mv.su+f.mv.ac+.05;if(on){const L=f.mv.limb,p=f.rig.point(L),w=L[1]=='f'?f.rig.wp[L[0]=='r'?25:20]:L[1]=='h'?f.rig.wp[L[0]=='r'?15:9]:f.rig.wp[L[1]=='k'?(L[0]=='r'?23:18):13];if(sd>0)this.fx.trail(i,p,p.clone().lerp(w,.3),true,f.mv.sp?'#ffd27a':'#cfe0ff')}else this.fx.trail(i,null,null,false)});
  if(this.phase=='fight')for(const f of this.f)for(const q of f.rig.feet)if(q.t>0&&q.t<.05&&this.o.arena!='gym'&&Math.random()<.3)this.fx.dust(q.p,1);
  this.fx.update(sd>0?sd:dt*.15);this.hype=Math.max(this.phase=='end'?.8:0,this.hype-dt*.5);this.camera(dt);const mid=a.pos.clone().lerp(b.pos,.5);this.arena.update(dt*Math.max(k,.3),mid,this.hype,this.cam,[a.pos,b.pos]);this.post.render(dt,this.arena.exp,this.des)}
 collide(){const [a,b]=this.f,d=V().subVectors(b.pos,a.pos).setY(0),l=d.length()||.01,m=a.st=='down'||b.st=='down'||a.st=='ko'||b.st=='ko'?.4:.58;if(l<m){d.multiplyScalar((m-l)/2/l);a.pos.sub(d);b.pos.add(d)}for(const f of this.f){const B=this.bound;if(this.o.arena=='gym'||this.o.arena=='fadedome'){f.pos.x=cl(f.pos.x,-B,B);f.pos.z=cl(f.pos.z,-B,B)}else{const r=Math.hypot(f.pos.x,f.pos.z);if(r>B)f.pos.multiplyScalar(B/r)}}}
 camera(dt){const [a,b]=this.f,mid=a.pos.clone().lerp(b.pos,.5),ax=V().subVectors(b.pos,a.pos).setY(0),gap=ax.length();ax.normalize();const n=V(-ax.z,0,ax.x);if(n.dot(this.fr)<0&&n.dot(this.fr)>-.2)n.copy(this.fr);this.fr.lerp(n,1-Math.exp(-3.4*dt)).normalize();
  const asp=this.cam.aspect,fv=(this.cam.userData.fov||34)*Math.PI/360,wide=(gap+1.55)/2/Math.tan(fv)/asp;const lowH=innerHeight<440&&asp>1.2;const nD=lowH?4.55:3.75;let D=cl(Math.max(wide,nD),nD,12.5),p=mid.clone().addScaledVector(this.fr,D).setY((lowH?1.42:1.25)+D*.045),l=mid.clone().setY(asp<.8?.72:lowH?1.36:1.1),k=5;
  if(this.phase=='intro'){const w=this.pt<1.7?0:1,f=this.f[w],t=this.pt-(w?1.7:0),F=f.fwd(),L=V(F.z,0,-F.x);if(L.dot(this.fr)<0)L.negate();const by=f.rig.s;p=f.pos.clone().addScaledVector(F,1.5-t*.12).addScaledVector(L,(.75-t*.2)).setY((1.42+t*.05)*by);l=f.pos.clone().setY(1.42*by);k=99}
  if(this.phase=='end'&&this.pt>1.9){const f=this.f[a.st=='win'?0:1],t=this.pt-1.9;p=f.pos.clone().addScaledVector(f.fwd().applyAxisAngle(V(0,1,0),-.5+t*.22),2.5).setY(.8+t*.12);l=f.pos.clone().setY(1.3);k=this.pt<2?99:6}
  if(this.cut){const c=this.cut;c.t+=dt;if(c.t<c.d){p=c.p.clone().add(V(c.t*.18,c.t*.05,0));l=c.ko?b.st=='ko'?b.rig.wp[3].clone().lerp(c.l,.4):a.rig.wp[3].clone().lerp(c.l,.4):c.l;k=c.t<dt*1.5?99:8}else{this.cut=null;k=99}}
  const e=k>50?1:1-Math.exp(-k*dt);this.cp.lerp(p,e);this.ct.lerp(l,e);const sk=this.sk,T1=this.time,n1=(k,f)=>Math.sin(T1*f+k)*.5+Math.sin(T1*f*1.73+k*2.1)*.32+Math.sin(T1*f*2.9+k*4.7)*.18;this.tm=Math.max(0,this.tm-dt*1.5);const q=this.tm*this.tm*sk;
  const h=Math.min(dt,.03);this.kx+=(-this.ox*420-this.kx*24)*h;this.ox+=this.kx*h;this.kz+=(-this.oz*380-this.kz*26)*h;this.oz+=this.kz*h;
  this.cam.position.copy(this.cp).add(V(n1(1,46)*.075*q,n1(5,52)*.06*q,0).applyQuaternion(this.cam.quaternion));this.cam.lookAt(this.ct);this.cam.rotateZ(n1(9,38)*.022*q);this.cam.translateX(-this.ox*sk*.9);const bf=this.cam.userData.fov||34,nf=bf*(1-cl(this.oz*sk*.75,-.02,.05));if(Math.abs(nf-this.cam.fov)>.004){this.cam.fov=nf;this.cam.updateProjectionMatrix()}this.cam.updateMatrixWorld();this.des+=((this.phase=='end'&&this.pt<1.5&&(a.st=='ko'||b.st=='ko')?.55:0)-this.des)*Math.min(1,dt*6)}
}
