// VOICE CHAT for rooms shared with friends. Nobody is heard until they tap the mic. Each player sends their own voice straight to everyone else in the room,
// one way per connection, so turning a mic on or off never touches the fight's own connection.
export function installVoice({ARC,toast,S,save,store,hush,unlock,esc,nameOf}){
 const V={on:0,mute:0,busy:0,talk:{}},out=new Map(),inc=new Map();let mic=null,ctx=null,meT=0,quiet=0;
 const MIC='<svg viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="sl" d="M4 3.5 20 20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const box=document.createElement('div');box.id='vox';box.hidden=true;box.innerHTML=`<div class="tk"></div><button aria-label="Turn your mic on or off">${MIC}</button>`;document.body.append(box);const btn=box.lastChild,tk=box.firstChild;
 const me=()=>ARC.net?.p?.id||null;
 // everyone else in this room, as connection ids. Open matches with strangers have no voice.
 const peers=()=>{const r=ARC.room;if(!ARC.net||!r||r.pub)return[];return ARC.pids().filter(x=>x.id&&x.id!=me())};
 const meter=st=>{try{const A=window.AudioContext||window.webkitAudioContext;ctx??=new A();ctx.resume?.();const a=ctx.createAnalyser();a.fftSize=512;ctx.createMediaStreamSource(st).connect(a);const b=new Uint8Array(a.fftSize);return()=>{a.getByteTimeDomainData(b);let m=0;for(let i=0;i<b.length;i+=2){const v=(b[i]-128)/128;m+=v*v}return Math.sqrt(m/(b.length/2))}}catch(e){return()=>0}};
 const dial=id=>{const p=ARC.net?.p;if(!p||p.destroyed||!mic||out.has(id))return;if(p.disconnected){try{p.reconnect()}catch(e){}return}let c;try{c=p.call(id,mic,{metadata:{v:1}})}catch(e){return}if(!c)return;out.set(id,c);const end=()=>{if(out.get(id)==c)out.delete(id)};c.on('close',end);c.on('error',end)};
 const hang=()=>{for(const c of out.values())try{c.close()}catch(e){}out.clear()};
 const drop=id=>{const q=inc.get(id);if(!q)return;inc.delete(id);delete V.talk[id];try{q.c.close()}catch(e){}q.el.srcObject=null;q.el.remove()};
 const stop=()=>{V.on=0;hang();mic?.getTracks().forEach(t=>t.stop());mic=null;V.lv=null};
 const off=()=>{stop();for(const id of [...inc.keys()])drop(id);V.talk={};draw()};
 // someone is sending us their voice
 V.got=(c,n=0)=>{const id=c.peer;if(!peers().some(x=>x.id==id)){if(n<6)return setTimeout(()=>V.got(c,n+1),500);try{c.close()}catch(e){}return}
  c.on('stream',st=>{const o=inc.get(id);if(o?.c==c)return;if(o)drop(id);const el=document.createElement('audio');el.autoplay=true;el.playsInline=true;el.srcObject=st;el.muted=!!V.mute;el.style.display='none';document.body.append(el);const q={c,el,lv:meter(st),t:0};inc.set(id,q);play(q);draw()});
  const end=()=>{if(inc.get(id)?.c==c)drop(id);draw()};c.on('close',end);c.on('error',end);c.answer()};
 const play=q=>q.el.play().then(()=>{q.w=0},()=>{q.w=1});
 // some browsers only let sound start on a tap
 addEventListener('pointerdown',()=>{ctx?.resume?.();for(const q of inc.values())if(q.w||q.el.paused)play(q)},true);
 V.toggle=async()=>{if(V.busy)return;if(V.on){stop();S.ui();draw();return toast('Mic off')}if(!ARC.net||!ARC.room)return;if(ARC.room.pub)return toast('Voice chat works in rooms you share with friends');if(!navigator.mediaDevices?.getUserMedia)return toast('This browser does not allow voice chat here');
  V.busy=1;const net=ARC.net;try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(ARC.net!=net){st.getTracks().forEach(t=>t.stop());return}mic=st;V.on=1;V.lv=meter(st);mic.getAudioTracks()[0].onended=()=>{if(mic==st){stop();draw()}};unlock();for(const x of peers())dial(x.id);S.ok();toast(peers().length?'Mic on. Tap again to mute yourself':'Mic on. You will be heard when someone joins')}
  catch(e){toast(e?.name=='NotAllowedError'?'The microphone is blocked. Allow it for this site in your browser settings':e?.name=='NotFoundError'?'No microphone found':'Could not start the microphone')}finally{V.busy=0;draw()}};
 V.hear=()=>{V.mute=V.mute?0:1;for(const q of inc.values())q.el.muted=!!V.mute;draw();toast(V.mute?'You will not hear the others':'You can hear the others')};
 const draw=()=>{document.body.classList.toggle('infight',!!document.querySelector('#hud:not([hidden])'));const L=peers(),show=!!ARC.net&&!!ARC.room&&!ARC.room.pub&&!!ARC.net.p;box.hidden=!show;if(!show)return;btn.className=V.on?'on':'';const t=L.filter(x=>V.talk[x.id]).map(x=>`<span>${esc(x.n)}</span>`).join('');if(tk._h!=t){tk._h=t;tk.innerHTML=t}for(const [k,on,a,b] of [['mic',V.on,'Mic on','Mic off'],['mute',V.mute,'Others muted','Mute others']])for(const e of document.querySelectorAll(`[data-a="vx:${k}"]`)){const w=on?a:b;if(e.textContent!=w){e.textContent=w;e.classList.toggle('on',!!on)}}};
 btn.onclick=e=>{e.stopPropagation();btn.blur();V.toggle()};
 // ten times a second: who is talking, who still needs our voice, and the game drops back while a friend speaks
 setInterval(()=>{if(!ARC.net){if(V.on||inc.size)off();if(!box.hidden)draw();if(quiet){quiet=0;hush(0)}return}const now=performance.now(),L=peers();if(V.on){for(const x of L)if(!out.has(x.id)&&now>(x.w=V['r'+x.id]||0)){V['r'+x.id]=now+3000;dial(x.id)}for(const id of [...out.keys()])if(!L.some(x=>x.id==id)){try{out.get(id).close()}catch(e){}out.delete(id)}if(V.lv?.()>.035)meT=now;btn.classList.toggle('tkg',now-meT<260)}
  let any=0;for(const [id,q] of inc){if(!L.some(x=>x.id==id)){drop(id);continue}if(q.lv()>.03)q.t=now;const t=now-q.t<450&&q.t>0;V.talk[id]=t&&!V.mute;any|=V.talk[id]}if(!!any!=!!quiet){quiet=any?1:0;hush(quiet)}draw()},100);
 // rows for the lobby and the pause menu
 V.row=()=>ARC.net&&ARC.room&&!ARC.room.pub&&ARC.net.p?`<div class="f"><div class="lb"><span>Voice chat</span></div><div class="opts"><button class="${V.on?'on':''}" data-a="vx:mic">${V.on?'Mic on':'Mic off'}</button><button class="${V.mute?'on':''}" data-a="vx:mute">${V.mute?'Others muted':'Mute others'}</button></div></div>`:'';
 V.st=()=>({on:V.on,out:[...out.keys()],inc:[...inc.keys()],talk:{...V.talk},play:[...inc.values()].map(q=>!q.el.paused),lv:[...inc.values()].map(q=>+q.lv().toFixed(3))});
 return V}
