import {Peer} from 'peerjs';
// Host-authoritative peer-to-peer rooms for up to four players. Room codes travel through the public PeerJS broker; fight data goes directly between each player and the host.
const PRE='fade-arc1-',AB='ABCDEFGHJKLMNPQRSTUVWXYZ',DROP=25000;
// one connection to one other player
class Link{
 constructor(net,raw){this.net=net;this.raw=raw;this.rtt=.06;this.jit=.01;this.seat=-1;this.seen=performance.now()}
 send(m){const s=this.net.sim;if(s){const n=performance.now(),at=Math.max(this.la||0,n+s.d+Math.random()*s.j);this.la=at;setTimeout(()=>this.raw.out(m),at-n)}else this.raw.out(m)}
 got(m){this.seen=performance.now();if(m.t=='p')return this.send({t:'q',c:m.c});if(m.t=='q'){const r=(performance.now()-m.c)/1000,d=Math.abs(r-this.rtt);this.rtt+=(r-this.rtt)*(this.pn?.2:1);this.pn=1;this.jit+=(d-this.jit)*.2;return}this.net.on('msg',m,this)}
 lost(){if(this.gone)return;this.gone=1;setTimeout(()=>{try{this.raw.end()}catch(e){}},50);const n=this.net;n.links=n.links.filter(l=>l!=this);if(!n.dead)n.on('lost',null,this)}
 drop(){this.gone=1;this.net.links=this.net.links.filter(l=>l!=this);setTimeout(()=>{try{this.raw.end()}catch(e){}},400)}
}
export class Net{
 // on(kind, message, link): 'open' a link is ready, 'msg', 'lost'
 constructor(on){this.on=on;this.role=null;this.links=[];this.seq=0;let l=performance.now();
  this.iv=setInterval(()=>{const n=performance.now();if(n-l>3000)for(const k of this.links)k.seen=n;l=n;for(const k of [...this.links]){k.send({t:'p',c:n});if(n-k.seen>(globalThis.__drop||DROP))k.lost()}},500)}
 get h(){return this.links[0]}
 get rtt(){return this.links.length?Math.max(...this.links.map(l=>l.rtt)):0}
 at(seat){return this.links.find(l=>l.seat==seat)}
 send(m){for(const l of this.links)l.send(m)}
 close(){this.dead=1;clearInterval(this.iv);const L=this.links;this.links=[];for(const l of L){l.gone=1;try{l.raw.end()}catch(e){}}const p=this.p,bc=this.bc;this.p=this.bc=null;setTimeout(()=>{try{p?.destroy();bc?.close()}catch(e){}},60);this.role=null}
 add(raw){const l=new Link(this,raw);this.links.push(l);return l}
 wire(c){const l=new Link(this,{out:m=>{if(c.open)c.send(m)},end:()=>c.close()});l.pid=c.peer;c.on('open',()=>{if(this.dead)return c.close();this.links.push(l);this.on('open',null,l)});c.on('data',m=>l.got(m));c.on('close',()=>l.lost());c.on('error',()=>l.lost());return l}
 // same-browser rooms, used for testing
 local(role){this.role=role;const me=role=='host'?'host':Math.random().toString(36).slice(2),bc=this.bc=new BroadcastChannel('fade-local'),L={},mk=to=>L[to]=this.add({out:m=>this.bc?.postMessage({f:me,to,m}),end:()=>bc.postMessage({f:me,to,m:{t:'bye'}})});
  bc.onmessage=e=>{const {f,to,m}=e.data;if(to!=me)return;if(m.t=='knock'){const l=mk(f);bc.postMessage({f:me,to:f,m:{t:'knock2'}});this.on('open',null,l)}else if(m.t=='knock2')this.on('open',null,mk(f));else if(m.t=='bye')L[f]?.lost();else L[f]?.got(m)};if(role=='guest')bc.postMessage({f:me,to:'host',m:{t:'knock'}})}
 host(code){return new Promise((res,rej)=>{this.role='host';code=code||Array.from({length:4},()=>AB[Math.random()*AB.length|0]).join('');let up=0;const p=this.p=new Peer(PRE+code,globalThis.__peer);p.on('open',()=>{up=1;res(code)});p.on('error',e=>{if(!up)rej(e)});
   // stay listed so friends can still join; players already in the room are not affected if the listing drops for a moment
   p.on('disconnected',()=>{if(up&&!this.dead)setTimeout(()=>{if(!this.dead&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch(e){}},2000)});p.on('connection',c=>this.wire(c));p.on('call',c=>this.on('call',c))})}
 join(code){return new Promise((res,rej)=>{this.role='guest';let up=0;const p=this.p=new Peer(globalThis.__peer);p.on('call',c=>this.on('call',c));const to=setTimeout(()=>rej({type:'timeout'}),11000);p.on('open',()=>{const c=p.connect(PRE+code.toUpperCase(),{reliable:true});this.wire(c);c.on('open',()=>{up=1;clearTimeout(to);res()})});p.on('error',e=>{if(!up){clearTimeout(to);rej(e)}})})}
}
