// Speed test: plays a fight by itself and switches one thing off at a time, so a photo of the result shows what is holding this device back.
export const BN={on:0,js:0,jn:0,gap:0};
export function bench({g,start,ROSTER,npc,hud,ctxOf,quit,onEnd}){const P=g.post,rd=g.rd,sm=rd.shadowMap,R0=P.render,A=g.arena;let m=null;
 const noop=()=>{},hide=(o,k)=>{const v=o[k];o[k]=noop;return()=>{o[k]=v}},own=(o,k)=>{const had=Object.prototype.hasOwnProperty.call(o,k),v=o[k];o[k]=noop;return()=>{if(had)o[k]=v;else delete o[k]}};
 const T=[['Everything on',()=>noop],['Picture frozen',()=>own(P,'render')],['On-screen bars off',()=>{hud.style.display='none';return()=>{hud.style.display=''}}],['Sound off',()=>{const c=ctxOf();c?.suspend?.();return()=>c?.resume?.()}],
  ['Fog and clouds off',()=>{const a=A.mist?own(A.mist,'update'):noop,v=A.mist?.g?.visible;if(A.mist?.g)A.mist.g.visible=false;A.noCl=1;return()=>{a();if(A.mist?.g)A.mist.g.visible=v;A.noCl=0}}],
  ['Shadows off',()=>{let k=false;Object.defineProperty(sm,'needsUpdate',{configurable:true,get:()=>false,set:v=>{k=v}});return()=>{delete sm.needsUpdate;sm.needsUpdate=true}}],
  ['Fighters hidden',()=>{const L=m.f.map(f=>f.body.group),k=setInterval(()=>L.forEach(o=>o.visible=false),1);L.forEach(o=>o.visible=false);return()=>{clearInterval(k);L.forEach(o=>o.visible=true)}}],
  ['Background hidden',()=>{A.g.visible=false;return()=>{A.g.visible=true}}],
  ['Blur and glow off',()=>{const L=P.comp.passes.slice(1,-1).filter(p=>p.enabled);L.forEach(p=>p.enabled=false);return()=>L.forEach(p=>p.enabled=true)}],
  ['Tiny 3D view',()=>{const s=P.sc;P.scale(.25);return()=>P.scale(s)}],
  ['Small screen buffer',()=>{const r=rd.getPixelRatio();rd.setPixelRatio(.75);return()=>rd.setPixelRatio(r)}],
  ['Everything on again',()=>noop]];
 const box=document.createElement('div');box.className='bench';document.body.append(box);const out=[],chip=[];/* the same small sum every time: if it takes longer, the device itself has slowed down, usually from heat */const probe=()=>{let b=1e9;for(let k=0;k<3;k++){const t=performance.now();let x=1;for(let i=0;i<9e6;i++)x=Math.imul(x^i,1664525)+1013904223|0;if(x===7)box.title='';b=Math.min(b,performance.now()-t)}return b};let i=-1,undo=noop,t0=0,n=0,js=0,done=0;
 start({mode:'sim',p1:ROSTER.peachy,p2:ROSTER.bree,s1:npc(6,'muay'),s2:npc(6,'muay'),demo:6,ai:6,arena:'rooftop',rounds:3,time:99,obj:[],xp:0,skipIntro:1});
 const get=()=>{m=ctxOf(1);return m};
 const show=x=>{box.innerHTML='<b>Speed test</b>'+out.map(r=>`<p><span>${r[0]}</span><i>${r[1]} fps</i><em>${r[2]} ms</em></p>`).join('')+(x?`<p><span>${x}</span><i>testing</i></p>`:'')};
 const step=()=>{try{undo()}catch(e){}undo=noop;if(++i>=T.length){end();return}get();show(T[i][0]);chip.push(probe());try{undo=T[i][1]()||noop}catch(e){}n=js=0;t0=performance.now()+700};
 const end=()=>{if(done)return;done=1;BN.on=0;chip.push(probe());const lo=Math.min(...chip),q=(g.gvInfo?.()||'')+`. Chip speed: ${[0,4,8,chip.length-1].map(k=>Math.round(lo/(chip[k]||lo)*100)+'%').join(', ')} (${lo.toFixed(1)} ms)`;show();const s=document.createElement('small');s.textContent=q;const b=document.createElement('button');b.className='btn go';b.innerHTML='<span>Close</span>';b.onclick=()=>{box.remove();onEnd()};box.append(s,b);quit()};
 BN.on=1;BN.tick=ms=>{if(done)return;const now=performance.now();get();if(!m){done=1;BN.on=0;try{undo()}catch(e){}box.remove();return}m.f.forEach(f=>{f.hp=Math.max(f.hp,f.maxHp*.6)});m.clock=60;if(i<0){if(m.phase=='fight'){if((BN.w=(BN.w||0)+1)>40){BN.w=0;step()}}return}if(now<t0)return;n++;js+=ms;if(now-t0>1700){out.push([T[i][0],((n-1)*1000/(now-t0)).toFixed(0),(js/n).toFixed(1)]);step()}};show('Starting')}
