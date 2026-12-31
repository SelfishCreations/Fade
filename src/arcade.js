import {Net} from './net.js';
import {BTN} from './fight.js';
// Arcade: 1v1 and 2v2 Tag, on your own against the CPU or online in rooms of up to four.
// Seats run A1, B1, A2, B2. The host keeps the room and runs the fight.
const RND=[[1,'1 round'],[3,'Best of 3'],[5,'Best of 5'],[7,'Best of 7']],TM=[30,45,60,75,90,120,180,0],EQ={pow:5,spd:5,stm:5,def:5,chin:5},tmN=t=>t?t+' seconds':'No limit';
export function installArcade(X){
 const {SC,A,go,start,quit,save,store,ROSTER,npc,ARENAS,onStage,btn,top,esc,toast,S,STN,short,allF,cfgOf,recOf,IC,SK,match,scr,unlock}=X;
 let net=null,room=null,msg='',cd=0;const R={get net(){return net},get room(){return room},get host(){return net?.role=='host'}};
 const st=()=>{const q=save.arc??={f:1,ar:'coliseum',r:3,tm:75,ko:'team',l:4,a:save.pick,b:'og',c:'neek',d:'sheldon'};for(const [k,v] of [['a','kt5'],['b','og'],['c','neek'],['d','sheldon']])if(!cfgOf(q[k]))q[k]=v;if(!ARENAS[q.ar])q.ar='coliseum';return q};
 const nm=c=>c.nick||short(c),lab=(t,h)=>`<div class="f"><div class="lb"><span>${t}</span></div>${h}</div>`,opts=(k,L,v)=>`<div class="opts">${L.map(([a,n])=>`<button class="${a==v?'on':''}" data-a="ar:${k}:${a}">${n}</button>`).join('')}</div>`;
 const stepr=(k,b,s,bio)=>`<div class="pk stp"><button data-a="ar:${k}:-1" aria-label="Previous">${IC.bk}</button>${bio?`<button class="nmb" data-a="bio:${bio}">`:'<div>'}<b>${b}</b><span>${s}</span>${bio?'</button>':'</div>'}<button data-a="ar:${k}:1" aria-label="Next">${IC.nx}</button></div>`;
 const who=(k,t)=>{const id=st()[k],c=cfgOf(id);return lab(t,stepr(k,esc(short(c)),`${STN[c.style]}, ${recOf(id)}`,id))};
 const rules=q=>lab('Arena',stepr('ar',ARENAS[q.ar].n,ARENAS[q.ar].d))+lab('Rounds',opts('r',RND,q.r))+lab('Time per round',stepr('tm',tmN(q.tm),q.tm?'A round that runs out goes to the healthier side':'Only a knockout ends the round'))+(q.f==2?lab('A round is won when',opts('ko',[['team','Both are knocked out'],['first','One is knocked out']],q.ko)):'');
 const lvl=q=>lab('CPU level',opts('l',SK.map(([n,l])=>[l,n]),q.l));
 SC.arcade=()=>{if(net||msg){op++;wait=null;leave()}const q=st();onStage([cfgOf(q.a)],'panel',q.ar);return `<div class="panel">${top('Arcade')}<div class="grp two">${[[1,'1v1'],[2,'2v2 Tag']].map(([v,n])=>`<button class="${q.f==v?'on':''}" data-a="ar:f:${v}">${n}</button>`).join('')}</div><div class="scroll">${q.f==2?'<p class="lead">Two fighters a side, one in at a time. Tag out to rest and win back some health. Your partner only comes in when you tap Tag, and swings harder when they do. If you get knocked out, you have a ten count to tap it.</p>':''}${who('a','You')}${q.f==2?who('b','Your partner'):''}${rules(q)}<h3 class="hd">Against the CPU</h3>${who('c',q.f==2?'Opponent 1':'Opponent')}${q.f==2?who('d','Opponent 2'):''}${lvl(q)}</div><div class="row">${btn('Play online','go:arcnet','go')}${btn('Play the CPU','arcpu')}</div></div>`};
 SC.arcnet=()=>{const q=st();onStage([cfgOf(q.a)],'panel',q.ar);const no=/claude/.test(location.hostname);return `<div class="panel">${top('Play online','arcade')}<div class="scroll">${no?'<p>Online play needs the main Fade link. This preview page blocks connections between players. Everything else in Arcade plays here.</p>':msg?`<h3>${esc(msg)}</h3><div class="row" style="margin-top:14px">${btn('Cancel','rm:leave','q')}</div>`:`<p style="margin-bottom:12px">Fighting as <b>${esc(short(cfgOf(q.a)))}</b>. Skills are set even for everyone online.</p><h3>With friends</h3><p class="dm">Make a room and send the link. Up to four can play.</p><div class="row">${btn('Make a room','rm:host','go')}</div><div class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="code" maxlength="5" placeholder="Room code" autocapitalize="characters" autocomplete="off" aria-label="Room code">${btn('Join','rm:join')}</div><h3 style="margin-top:22px">With anyone</h3><p class="dm">Joins the first open match, or opens one and waits.</p><div class="row">${btn('Find 1v1','rm:quick:1')}${btn('Find 2v2','rm:quick:2')}</div>`}</div></div>`};
 // -------------------------------------------------------------- the room
 const ready=()=>{const n=room.pl.filter(Boolean).length;return room.set.f==2?n>1:room.pl[0]&&room.pl[1]};
 SC.lobby=()=>{if(!room)return SC.arcnet();const q=room.set,H=R.host,me=room.you,mine=st(),tag=q.f==2;onStage([cfgOf(mine.a)],'panel',q.ar);
  const slot=s=>{const p=room.pl[s],o=room.pl[s^2],cpu=tag&&!p&&!o;return `<button class="slot ${s&1?'r':'y'} ${p?'in':''}" data-a="rm:sit:${s}"><b>${p?esc(short(p.c)):o?esc(short(o.q)):cpu?esc(short(room.cpu[s>>1])):'Open'}</b><span>${p?(s==me?'You':s==room.hs?'Host':'Player'):o?'Partner, seat open':cpu?'CPU, seat open':'Seat open'}</span></button>`};
  const col=(s,n)=>`<div><h3>${n}</h3>${slot(s)}${tag?slot(s+2):''}</div>`,solo=tag&&!room.pl[me^2];
  return `<div class="panel">${top(room.pub?'Open match':'Your room','arclv')}<div class="row">${H?`<button class="btn go" data-a="rm:go" ${ready()?'':'disabled'}><span>${ready()?'Start':'Waiting'}</span></button>`:''}${room.pub?'':btn('Send invite','rm:inv',H&&ready()?'':'go')}${room.pub?'':`<b class="cd">${room.code}</b>`}</div><div class="scroll"><p class="dm">${room.soon?'Starting in a few seconds.':!ready()?'Waiting for another player.':H?'Start when everyone is in.':'The host starts the fight.'}${tag?' Tap an open seat to switch teams.':''}</p><div class="teams">${col(0,'Gold')}${col(1,'Red')}</div>${who('a','Your fighter')}${solo?who('b','Your partner until someone takes the seat'):''}${H?`${lab('Format',opts('f',[[1,'1v1'],[2,'2v2 Tag']],q.f))}${rules(q)}${tag?who('c','CPU 1, if a team is empty')+who('d','CPU 2, if a team is empty')+lvl(q):''}`:`<table class="mv"><tr><td>Format</td><td>${tag?'2v2 Tag':'1v1'}</td></tr><tr><td>Arena</td><td>${ARENAS[q.ar].n}</td></tr><tr><td>Rounds</td><td>${RND.find(x=>x[0]==q.r)[1]}</td></tr><tr><td>Time per round</td><td>${tmN(q.tm)}</td></tr>${tag?`<tr><td>A round is won when</td><td>${q.ko=='team'?'Both are knocked out':'One is knocked out'}</td></tr>`:''}</table>`}</div></div>`};
 SC.arclv=()=>{op++;leave();X.setScr('arcnet');return SC.arcnet()};
 const redraw=()=>{if(['arcnet','lobby'].includes(scr())&&!match()){const f=document.activeElement?.id=='code';if(!f)go(room?'lobby':'arcnet')}};
 const mine=()=>{const q=st();return{c:X.dress(cfgOf(q.a)),q:X.dress(cfgOf(q.b))}};
 const view=s=>({t:'room',set:room.set,code:room.code,pub:room.pub,soon:room.soon,hs:room.you,you:s,cpu:room.cpu,pl:room.pl.map(p=>p&&{c:p.c,q:p.q})});
 const push=()=>{if(!R.host||!room)return;const q=st();room.set={...q};room.cpu=[X.dress(cfgOf(q.c)),X.dress(cfgOf(q.d))];Object.assign(room.pl[room.you],mine());for(const l of net.links)if(l.seat>=0)l.send(view(l.seat));auto();redraw()};
 // open matches start by themselves once they are full
 const auto=()=>{const full=room.pub&&room.pl.filter(Boolean).length==(room.set.f==2?4:2);if(full&&!room.soon&&!match()){room.soon=1;const r=room;cd=setTimeout(()=>{if(room==r&&r.soon){r.soon=0;if(ready())launch()}},4000);for(const l of net.links)l.send(view(l.seat))}else if(!full&&room.soon){room.soon=0;clearTimeout(cd)}};
 const seatFor=()=>{const f=room.set.f==2?[0,1,2,3]:[0,1],E=f.filter(s=>!room.pl[s]);if(!E.length)return -1;const n=s=>(room.pl[s]?1:0)+(room.pl[s^2]?1:0);return E.sort((a,b)=>n(a)-n(b)||a-b)[0]};
 const move=(a,b)=>{room.pl[b]=room.pl[a];room.pl[a]=null;if(room.you==a)room.you=b;const l=net.at(a);if(l)l.seat=b};
 const squash=()=>{for(const s of [2,3])if(room.pl[s]){const t=seatFor();if(t>=0)move(s,t)}};
 function launch(){if(!R.host||!ready())return;clearTimeout(cd);room.soon=0;push();clearTimeout(cd);room.soon=0;const q=room.set,P=room.pl,tag=q.f==2,cf=[0,1,2,3].map(s=>P[s]?.c||P[s^2]?.q||room.cpu[s>>1]),o={ar:q.ar,r:q.r,tm:q.tm,ko:q.ko,tag,l:q.l,own:P.map(p=>p?1:0),cf};for(const l of net.links)if(l.seat>=0)l.send({t:'go',o,you:l.seat});begin(o,room.you,'host')}
 function begin(o,seat,role){const cpu=s=>o.own[s]||o.own[s+2]?null:o.l;start({mode:'arcade',net:role,seat,own:o.own,p1:o.cf[0],p2:o.cf[1],s1:EQ,s2:EQ,...(o.tag?{q1:o.cf[2],q2:o.cf[3],t1:EQ,t2:EQ}:{}),ai:cpu(1),demo:cpu(0),arena:o.ar,rounds:o.r,time:o.tm||9999,rule:o.ko,obj:[],xp:0});
  const m=match();m.ak={};m.latOf=s=>{if(s<0||s==m.seat)return null;const l=net?.at(s);return l?{lag:l.rtt/2+(l.gd||.06),rtt:l.rtt}:null}}
 const call=(s,c)=>{const m=match();if(!m||m.phase!='fight')return;if(m.f[s&1].st=='ko')return m.askTag(s&1);const p=m.pilot(s&1);if(p==s||p<0)return;const t=nm(c)+' wants the tag';if(p==m.seat)toast(t);else net.at(p)?.send({t:'say',m:t})};
 const seatCfg=s=>{const m=match();return m.teams[s&1][s>>1]?.cfg||m.f[s&1].cfg};
 function mk(){leave();net=new Net(on);return net}
 function leave(){clearTimeout(cd);net?.close();net=null;room=null;msg=''}
 const err=e=>{const t=e?.type;leave();if(['arcnet','lobby'].includes(scr())&&!match())go('arcnet');toast(t=='peer-unavailable'?'No room with that code':t=='full'?'That room is full':t=='fight'?'That room is mid-fight. Try again when it ends':t=='busy'?'Every open match is full. Try again in a minute':'Could not connect. Check your internet and try again')};
 let wait=null;
 function on(k,m,l){if(k=='open'){if(net?.role=='guest')l.send({t:'me',...mine()});return}
  if(k=='lost'){const M=match();if(R.host){const s=l.seat;if(s<0||!room)return;const n=room.pl[s]&&nm(room.pl[s].c);room.pl[s]=null;if(M?.net&&M.phase!='over'){M.own[s]=0;if(!M.tag){quit('lobby',1);toast(n+' left the fight')}else{if(M.pilot(s&1)<0)M.setCpu(s&1,room.set.l);toast(n+' left. '+(M.pilot(s&1)<0?'The CPU takes over':'Their partner takes over'));if(M.pz?.s==s)pzEnd(M)}}push();if(!M)toast(n+' left the room')}
   else if(wait){wait.rej({type:'x'})}else{const g=!!M?.net&&M.phase!='over';leave();if(M?.net)quit('arcnet');else redraw();toast(g?'The host left the fight':'The host closed the room')}return}
  const M=match();
  if(R.host){if(!room)return;if(m.t=='me'){if(l.seat<0){if(M&&M.phase!='over'){l.send({t:'no',w:'fight'});return l.drop()}const s=seatFor();if(s<0){l.send({t:'no',w:'full'});return l.drop()}l.seat=s;room.pl[s]={};S.ok()}Object.assign(room.pl[l.seat],{c:m.c,q:m.q});push()}
   else if(m.t=='emo'){if(M?.net&&M.lw==(l.seat&1))M.emote(M.lw,m.k)}
   else if(m.t=='sit'){if(l.seat>=0&&room.set.f==2&&!room.pl[m.s]&&(!M||M.phase=='over')){move(l.seat,m.s);push()}}
   else if(m.t=='pz'&&M?.net&&l.seat>=0){pzAsk(l.seat,m.v)}
   else if(m.t=='i'&&M?.net&&l.seat>=0){if(M.pz)return;const s=l.seat,sd=s&1,i=m.i;M.ak[s]=m.n;l.gd=m.d;if(M.pilot(sd)!=s){if(i.press==BTN.T)call(s,seatCfg(s));return}M.lateDefence(i,sd);const I=M.inputs[sd],p=I.press,d=I.dir;Object.assign(I,i);if(!i.press&&p){I.press=p;I.dir=d}}return}
  if(m.t=='no'){wait?.rej({type:m.w})}else if(m.t=='room'){room=m;msg='';l.seat=-2;if(wait){wait.res();S.ok()}redraw()}
  else if(m.t=='go')begin(m.o,m.you,'guest');else if(m.t=='s'){if(M?.net=='guest'){M.apply(m.s);M.away=0}}else if(m.t=='pz'&&M?.net=='guest'){if(m.no)R.ui?.(M,null,1);else pzSet(M,m.z)}else if(m.t=='say')toast(m.m);else if(m.t=='away'&&M?.net&&!M.pz)toast(m.v?'The host stepped away for a moment':'The host is back')}
 const join=code=>new Promise((res,rej)=>{const n=mk(),me={},end=f=>v=>{clearTimeout(to);if(wait==me)wait=null;f(v)},to=setTimeout(()=>me.rej({type:'timeout'}),13000);me.res=end(res);me.rej=end(rej);wait=me;n.join(code).catch(me.rej)});
 const open=async(code,pub)=>{const n=mk(),c=await n.host(code);if(n!=net)return;const q=st();room={code:c,pub,you:0,hs:0,set:{...q},cpu:[cfgOf(q.c),cfgOf(q.d)],pl:[mine(),null,null,null]};msg='';redraw()};
 const say=t=>{msg=t;if(scr()!='arcnet')go('arcnet');else redraw()};
 let op=0;
 A.rm=async(k,v)=>{unlock();const my=['host','join','quick','leave'].includes(k)?++op:op;try{
  if(k=='host'){const p=open();say('Opening a room');await p}
  else if(k=='join'){const c=(v||$('#code')?.value||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<4)return toast('Type the room code first');document.activeElement?.blur?.();const p=join(c);say('Joining room '+c);await p}
  else if(k=='quick'){st().f=+v;store();for(let i=1;i<=6;i++){const code='OPEN'+v+i;let p=open(code,1);say('Looking for a match');try{await p;return}catch(e){if(op!=my)return;if(e?.type!='unavailable-id')throw e}
    p=join(code);say('Looking for a match');try{await p;return}catch(e){if(op!=my)return;if(!['peer-unavailable','timeout','full','fight','x'].includes(e?.type))throw e}}throw{type:'busy'}}
  else if(k=='leave'){wait=null;leave();go('arcnet')}
  else if(k=='go')launch();else if(k=='lobby')quit(room?'lobby':'arcnet',1);
  else if(k=='sit'){const s=+v;if(!room||room.pl[s]||room.set.f!=2)return;if(R.host){move(room.you,s);push()}else net.send({t:'sit',s})}
  else if(k=='inv'){const u=(/^(localhost|fadegame)/.test(location.hostname)?location.origin:'https://fadegame.vercel.app')+'/?room='+room.code,t='Fight me in Fade. Room '+room.code;if(navigator.share)navigator.share({title:'Fade',text:t,url:u}).catch(()=>{});else try{await navigator.clipboard.writeText(u);toast('Invite link copied')}catch(e){toast('Room code '+room.code)}}
 }catch(e){if(op==my)err(e)}};
 const $=s=>document.querySelector(s);
 A.ar=(k,v)=>{const q=st(),step=(L,x)=>L[(L.indexOf(x)+ +v+L.length)%L.length];if(k=='f'){if(room&&+v==1&&room.pl.filter(Boolean).length>2)return toast('1v1 is for two players. Someone has to leave first');q.f=+v}else if(k=='ko')q.ko=v;else if(k=='r'||k=='l')q[k]=+v;else if(k=='tm')q.tm=step(TM,q.tm);else if(k=='ar')q.ar=step(Object.keys(ARENAS),q.ar);else q[k]=step(allF().map(x=>x[0]),q[k]);store();
  if(room){if(R.host){room.set.f=q.f;if(k=='f'&&q.f==1)squash();push()}else{net.send({t:'me',...mine()});go('lobby')}}else go(scr())};
 A.arcpu=()=>{const q=st(),a=cfgOf(q.a),b=cfgOf(q.b),c=cfgOf(q.c),d=cfgOf(q.d),t=q.f==2;leave();start({mode:'arcade',own:[1,0,0,0],p1:a,p2:c,s1:save.st,s2:npc(q.l,c.style),...(t?{q1:b,q2:d,t1:save.st,t2:npc(q.l,d.style)}:{}),ai:q.l,arena:q.ar,rounds:q.r,time:q.tm||9999,rule:q.ko,obj:[],xp:Math.round((40+q.l*9)*(t?1.5:1))})};
 A.tag=()=>X.press(BTN.T);
 // ------------------------------------------------------------ pause, for everyone at once. The host holds the clock: a pause freezes the whole fight, lasts a minute at most, and each player has three a match
 const PMAX=3,PLEN=60,PCD=3;let pzT=0;
 const pzSet=(M,z)=>{if(match()!=M)return;M.pz=z&&{...z,end:performance.now()+(z.cd?PCD:z.left)*1000};if(!z)for(const i of M.inputs){i.press=0;i.block=i.low=false;i.mx=i.sx=0}R.ui?.(M,M.pz)};
 const pzAll=(M,z)=>{for(const l of net?.links||[])if(l.seat>=0)l.send({t:'pz',z});pzSet(M,z)};
 const pzEnd=(M,quick)=>{clearTimeout(pzT);if(match()!=M||!M.pz)return;if(quick)return pzAll(M,null);pzAll(M,{s:M.pz.s,cd:1});pzT=setTimeout(()=>{if(match()==M&&M.pz?.cd)pzAll(M,null)},PCD*1000)};
 const pzAsk=(s,v)=>{const M=match();if(!M?.net||M.phase=='over'||!R.host)return;if(!v){if(M.pz&&!M.pz.cd&&M.pz.s==s)pzEnd(M);return}if(M.pz&&!M.pz.cd)return;const U=M.pu??={};if((U[s]||0)>=PMAX){if(s==M.seat)R.ui?.(M,null,1);else net.at(s)?.send({t:'pz',no:1});return}U[s]=(U[s]||0)+1;clearTimeout(pzT);const c=room?.pl[s]?.c;pzAll(M,{s,n:c?nm(c):nm(seatCfg(s)),left:PLEN,more:PMAX-U[s]});pzT=setTimeout(()=>pzEnd(M),PLEN*1000)};
 R.pause=v=>{const M=match();if(!M?.net)return;R.host?pzAsk(M.seat,v):net?.send({t:'pz',v:v?1:0})};
 // every frame of an online fight: guests send their buttons, the host sends the fight
 let acc=0;R.tick=(m,I,p,dir)=>{if(!net||!m.net)return;if(m.pz){I.press=0;return}if(m.net=='guest'){const h=net.h;if(!h)return;m.rtt=h.rtt;m.jit=h.jit;const n=++net.seq;m.net_n=n;if(p&&p!=BTN.T&&m.mine)m.pp=[p,dir];h.send({t:'i',n,d:+(m.dl||.06).toFixed(3),i:{mx:+I.mx.toFixed(2),sx:+I.sx.toFixed(2),fr:1,block:I.block,low:!!I.low,press:p||0,dir}});I.press=0}else{if(p==BTN.T&&!m.mine)call(m.seat,seatCfg(m.seat));if(++acc%2==0){const s=m.snap();for(const l of net.links)if(l.seat>=0)l.send({t:'s',s})}}};
 document.addEventListener('visibilitychange',()=>{const m=match();if(!net||!m?.net||m.phase=='over')return;/* stepping out of the app pauses the fight for both sides */if(document.hidden&&!m.pz)R.pause(1);if(R.host)net.send({t:'away',v:document.hidden?1:0});else if(document.hidden)net.send({t:'i',n:++net.seq,d:.06,i:{mx:0,sx:0,fr:1,block:false,low:false,press:0,dir:''}})});
 R.send=m=>net?.send(m);R.leave=()=>{op++;leave()};R.join=c=>A.rm('join',c);R.local=(role)=>{mk();net.local(role);if(role=='host'){const q=st();room={code:'TEST',you:0,hs:0,set:{...q},cpu:[cfgOf(q.c),cfgOf(q.d)],pl:[mine(),null,null,null]}}X.setScr('arcnet');redraw()};
 return R}
