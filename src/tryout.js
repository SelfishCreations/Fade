// Try moves: step out of any menu and drive the fighter standing behind it. Same body, same moves and same buttons as a fight, with nobody hitting back.
import * as T from 'three';
import {Fighter,BTN,pick} from './fight.js';
import {MOVES} from './anim.js';
import {EMO,TNT,COMMON,TAUNTS,sigWin,winOf,unspin} from './emote.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),UP=V(0,1,0);
const EV=[['weave','Bob and weave','d'],['lean','Lean back','b'],['step','Side step','u'],['fade','Fade','']];
export class Try{
 constructor(X,stage){this.X=X;this.s=stage;this.i=0;this.ang=0;this.t=0;this.tab='m';this.cur='';this.q=null;
  const m=this.m={rd:X.g.rd,scene:X.g.scene,q:X.g.q,o:{},fx:X.g.fx,need:1,round:1,phase:'free',bod:stage.b.map(e=>e.body),f:[],lat:()=>null,tryHit(){},reach:()=>false,
   ev:(t,d)=>{if(d.s!=this.i)return;if(t=='swing')X.S.swing(d.p);else if(t=='fade'||t=='taunt')X.S.fade();else if(t=='special'){X.S.perfect();X.g.shock?.()}}};
  const ghost=()=>({st:'idle',pos:V(0,0,2),cfg:{},rig:{s:1,point:()=>this.gp},t:9});this.gp=V(0,1.4,2);
  stage.b.forEach((e,k)=>{m.f[k]=null});
  this.fs=stage.b.map((e,k)=>{const me={...m,f:[],bod:null};me.bod={[k]:e.body};me.f=k?[ghost(),null]:[null,ghost()];const f=new Fighter(me,k,e.body.cfg,{});me.f[k]=f;f.gh=me.f[1-k];f.pos.copy(e.rig.pos);f.yaw=f.face=e.rig.yaw;f.rig.pos.copy(f.pos);f.rig.yaw=f.yaw;f.hold=0;f.nth=0;e.rig=f.rig;return f});
 }
 get f(){return this.fs[this.i]}
 list(){const c=this.f.cfg,st=c.style||'muay',sp=pick(st,BTN.S,'',c.sp),sg=pick(st,BTN.X,'',c.sp),ids=[sp,sg];for(const b of [BTN.P,BTN.H,BTN.E,BTN.K,BTN.R])for(const d of ['','f','b','d'])ids.push(pick(st,b,d,c.sp));
  if(this.tab=='m')return[...new Set(ids)].filter(k=>MOVES[k]).map(k=>['m:'+k,MOVES[k].n,k==sp?'Special':k==sg?'Signature':'']).concat(EV.map(([k,n])=>['v:'+k,n,'']),[['l:','Low guard',''],['g:','Get knocked down','']]);
  const w=[...new Set([sigWin(c.id),winOf(c),...COMMON])].filter(k=>k&&EMO[k]);return w.map(k=>['e:'+k,EMO[k].n,EMO[k].sig?'Signature':'']).concat(TAUNTS.map(k=>['e:'+k,TNT[k].n,'Taunt']))}
 name(k){this.cur=k;this.nt=1.8;this.X.show(k)}
 // run one entry from the strip. It waits for the fighter to finish what they are doing
 play(id){this.q=[id,1.2]}
 fire(id){const f=this.f,k=id.slice(2);f.buf=null;f.fcd=0;f.stam=100;if(id[0]=='m'){f.meter=f.fm=0;f.start(k,k==pick(f.cfg.style||'muay',BTN.X,'',f.cfg.sp)?1:0)}else if(id[0]=='e'){f.face=this.ang;unspin(f.rig);f.tk=0;f.tkx=k;f.set('taunt');this.X.S.fade()}else if(id[0]=='l'){this.lg=1.3;this.name('Low guard')}else if(id[0]=='g'){f.set('down',1.1);this.X.S.down()}else{f.face=f.yaw;f.step(0,{mx:0,sx:0,press:BTN.F,dir:EV.find(e=>e[0]==k)[2]})}
  if(id[0]=='e')this.name((EMO[k]||TNT[k]).n)}
 // x,y is the stick as seen on screen. Flick it for stepping and for back, down and up strikes; hold it and the fighter turns and walks that way
 input(dt,x,y,block,press,ds){const f=this.f,G=f.gh,yw=this.ang,l=Math.min(1,Math.hypot(x,y)),W=V(x,0,y).applyAxisAngle(UP,yw);f.stam=100;f.hp=f.maxHp;f.rock=0;
  const a=Math.atan2(W.x,W.z),fr=f.face,rel=wrap(a-fr),ff=l*Math.cos(rel),sd=l*Math.sin(rel);
  if(l>.2){f.hold+=dt;if(!block&&f.st=='idle'&&l>.55&&(f.hold>.3||Math.abs(rel)<.8))f.face=wrap(fr+rel*(1-Math.exp(-9*dt)))}else f.hold=0;
  const inp={mx:ff,sx:sd,block:!!block,low:!!block&&y>.4&&y>Math.abs(x),press:0,dir:'',ds:ds?ff<-.3?-1:1:0};if(this.lg>0&&!press){this.lg-=dt;inp.block=inp.low=true}else this.lg=0;if(inp.low)inp.mx=inp.sx=0;
  if(press){inp.press=press;inp.dir=ff>.45?'f':ff<-.45?'b':y>.5?'d':y<-.5?'u':'';if(press==BTN.S)f.meter=100;if(press==BTN.X)f.fm=100;if(press==BTN.G)f.tkx=null;this.q=null}
  if(this.q){if(f.st=='idle'||f.st=='block'||(f.st=='taunt'&&f.t>.15)){const id=this.q[0];this.q=null;this.fire(id)}else if((this.q[1]-=dt)<0)this.q=null}
  this.inp=inp}
 update(dt){this.t+=dt;const n=Math.max(1,Math.ceil(dt*60)),h=dt/n;this.fs.forEach((f,k)=>{const me=k==this.i,G=f.gh;let I=me&&this.inp||{mx:0,sx:0};
   if(!me&&f.st=='idle'){const o=this.f.pos;f.face=Math.atan2(o.x-f.pos.x,o.z-f.pos.z)}
   const E=f.st=='taunt'&&f.tkx;for(let i=0;i<n;i++){G.pos.set(f.pos.x+Math.sin(f.face)*2.2,0,f.pos.z+Math.cos(f.face)*2.2);f.step(h,i?{...I,press:0}:I)}
   if(E&&f.st!='taunt'){unspin(f.rig);f.tkx=null}
   if(f.meter<100||f.st=='atk')f.meter=0;if(f.fm<100||f.st=='atk')f.fm=0;const r=Math.hypot(f.pos.x,f.pos.z),R=2.6;if(r>R){f.pos.x*=R/r;f.pos.z*=R/r}
   if(f.c.throw!=f.nth){if(f.nth!=null&&me&&f.mv)this.name(f.mv.n);f.nth=f.c.throw}});
  if(this.fs[1]){const[a,b]=this.fs,d=V().subVectors(b.pos,a.pos).setY(0),l=d.length()||.01;if(l<.62)(this.i?b:a).pos.addScaledVector(d,(this.i?1:-1)*(.62-l)/l)}
  this.fs.forEach(f=>{this.gp.copy(f.gh.pos).setY(1.4);f.pose(dt)});this.inp=null}
 end(){this.fs.forEach(f=>{unspin(f.rig);f.rig.reset();f.body.u.uFlash.value.setRGB(0,0,0);f.body.group.visible=true;f.body.wear(true)})}
}
