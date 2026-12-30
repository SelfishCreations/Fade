import {Peer} from 'peerjs';
// Host-authoritative peer-to-peer play. Room codes travel through the public PeerJS broker; fight data goes directly between the two players.
const PRE='fade-kbx1-',AB='ABCDEFGHJKLMNPQRSTUVWXYZ';
export class Net{
 constructor(on){this.on=on;this.role=null;this.rtt=.06;this.jit=.01;this.pt=0;this.seq=0}
 // round-trip time and its wobble, measured twice a second
 tick(dt){if((this.pt-=dt)>0)return;this.pt=.5;this.send({t:'p',c:performance.now()})}
 pong(m){const r=(performance.now()-m.c)/1000,d=Math.abs(r-this.rtt);this.rtt+=(r-this.rtt)*(this.pn?.2:1);this.pn=1;this.jit+=(d-this.jit)*.2}
 close(){try{this.c?.close();this.p?.destroy();this.bc?.close()}catch(e){}this.c=this.p=this.bc=null;this.role=null;this.dead=1}
 send(m){if(this.sim){const n=performance.now(),at=Math.max(this.la||0,n+this.sim.d+Math.random()*this.sim.j);this.la=at;setTimeout(()=>this.out(m),at-n)}else this.out(m)}
 out(m){if(this.bc)this.bc.postMessage({r:this.role,m});else if(this.c?.open)this.c.send(m)}
 wire(c){this.c=c;c.on('open',()=>{this.on('open');if(this.role=='host')this.p?.disconnect()});c.on('data',m=>this.on('msg',m));c.on('close',()=>!this.dead&&this.on('lost'));c.on('error',()=>this.on('lost'))}
 local(role){this.role=role;this.bc=new BroadcastChannel('fade-local');this.bc.onmessage=e=>{if(e.data.r==this.role)return;if(e.data.m.t=='knock'){this.send({t:'knock2'});this.on('open')}else if(e.data.m.t=='knock2')this.on('open');else this.on('msg',e.data.m)};if(role=='guest')this.send({t:'knock'})}
 host(code){return new Promise((res,rej)=>{this.dead=0;this.role='host';code=code||Array.from({length:4},()=>AB[Math.random()*AB.length|0]).join('');const p=this.p=new Peer(PRE+code);p.on('open',()=>res(code));p.on('error',e=>{rej(e);this.on('err',e.type)});p.on('connection',c=>{if(this.c?.open){c.close();return}this.wire(c)})})}
 join(code){return new Promise((res,rej)=>{this.dead=0;this.role='guest';const p=this.p=new Peer();const to=setTimeout(()=>rej({type:'timeout'}),9000);p.on('open',()=>{const c=p.connect(PRE+code.toUpperCase(),{reliable:true});this.wire(c);c.on('open',()=>{clearTimeout(to);res()})});p.on('error',e=>{clearTimeout(to);rej(e)})})}
 async quick(tick){for(let i=1;i<=4;i++){tick?.(i);try{await this.join('OPEN'+i);return 'guest'}catch(e){const t=e?.type;this.close();if(t!='peer-unavailable'&&t!='timeout')throw e;try{await this.host('OPEN'+i);return 'host'}catch(e2){this.close();if(e2?.type!='unavailable-id')throw e2}}}throw{type:'busy'}}
}
