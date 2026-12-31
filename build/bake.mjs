// Bakes the CC0 MakeHuman base mesh into one compact morphable, skinned body file (public/body.bin)
import fs from 'fs';import path from 'path';import zlib from 'zlib';import {MeshoptSimplifier as MS} from 'meshoptimizer';
const REF='a8bc2d54ff0ac92e78ff71431b1023eda42bf482',LOCAL='/home/claude/mh/a/makehuman/data/',
 URL_=`https://raw.githubusercontent.com/makehumancommunity/makehuman/${REF}/makehuman/data/`;
async function get(p){if(fs.existsSync(LOCAL+p))return fs.readFileSync(LOCAL+p,'utf8');
 for(let i=0;i<4;i++){try{const r=await fetch(URL_+p);if(r.ok)return await r.text()}catch(e){}await new Promise(r=>setTimeout(r,800*(i+1)))}throw new Error('fetch '+p)}
const S=0.1;
// ---------- mesh
const V=[],UV=[],F={};let g='';
for(const l of (await get('3dobjs/base.obj')).split('\n')){const a=l.trim().split(/\s+/);
 if(a[0]=='v')V.push([+a[1],+a[2],+a[3]]);else if(a[0]=='vt')UV.push([+a[1],+a[2]]);
 else if(a[0]=='g')g=a[1];else if(a[0]=='f')(F[g]??=[]).push(a.slice(1).map(s=>s.split('/').map(n=>n-1)))}
const NV=V.length;
async function tgt(p,w=1,out=new Float32Array(NV*3)){for(const l of (await get('targets/'+p+'.target')).split('\n')){if(!l||l[0]=='#')continue;const a=l.trim().split(/\s+/);const i=+a[0]*3;out[i]+=a[1]*w;out[i+1]+=a[2]*w;out[i+2]+=a[3]*w}return out}
const keep=[];for(let i=0;i<13380;i++)keep.push(i);for(let i=14598;i<14742;i++)keep.push(i);for(let i=15328;i<18002;i++)keep.push(i);
const rig=JSON.parse(await get('rigs/default.mhskel')),wts=JSON.parse(await get('rigs/default_weights.mhw')).weights;
const jhead=b=>rig.joints[rig.bones[b].head],jtail=b=>rig.joints[rig.bones[b].tail];
const side=s=>[['clavicle.'+s,3],['upperarm01.'+s,-1],['upperarm02.'+s,-1],['lowerarm01.'+s,-1],['lowerarm02.'+s,-1],['wrist.'+s,-1]];
const leg=s=>[['upperleg01.'+s,0],['upperleg02.'+s,-1],['lowerleg01.'+s,-1],['foot.'+s,-1],['toe1-1.'+s,-1]];
const BL=[['root',-2],['spine04',-1],['spine03',-1],['spine02',-1],['neck01',-1],['head',-1],...side('L'),...side('R'),...leg('L'),...leg('R')];
const bones=BL.map(([n,p],i)=>({n,p:p==-2?-1:p==-1?i-1:p}));
const bi=Object.fromEntries(bones.map((b,i)=>[b.n,i]));
const J=[];bones.forEach(b=>J.push(jhead(b.n=='root'?'spine05':b.n)));
for(const s of 'LR')J.push(jhead('finger3-1.'+s),jhead('finger2-1.'+s),jhead('finger5-1.'+s),jtail('toe1-1.'+s));
J.push(jtail('head'));
const mean=(A,ids)=>{const o=[0,0,0];for(const i of ids)for(let k=0;k<3;k++)o[k]+=A[i*3+k]/ids.length;return o};
const pack=A=>{const o=new Float32Array((keep.length+J.length)*3);keep.forEach((v,i)=>{for(let k=0;k<3;k++)o[i*3+k]=A[v*3+k]*S});J.forEach((ids,i)=>{const m=mean(A,ids);for(let k=0;k<3;k++)o[(keep.length+i)*3+k]=m[k]*S});return o};
const flat=new Float32Array(NV*3);V.forEach((v,i)=>flat.set(v,i*3));
const add=(a,b,w=1)=>{const o=new Float32Array(a);for(let i=0;i<o.length;i++)o[i]+=b[i]*w;return o};
// ---------- shapes
const dense=[],M='macrodetails/';
const D=(name,A)=>dense.push([name,pack(A)]);
const uni=async(g,m,w)=>{const o=await tgt(`${M}universal-${g}-young-${m}muscle-${w}weight`);return tgt(`${M}proportions/${g}-young-${m}muscle-${w}weight-idealproportions`,g=='male'?.45:.4,o)};
let maleShape;
for(const g of ['male','female']){const k=g[0];const a=await uni(g,'average','average');
 const b=add(flat,a);D(k+'Base',b);
 const af=await tgt(`${M}african-${g}-young`);D(k+'Af',af);D(k+'As',await tgt(`${M}asian-${g}-young`));D(k+'Ca',await tgt(`${M}caucasian-${g}-young`));
 const mu=await uni(g,'max','average'),mus=add(mu,a,-1);
 for(const t of ['torso/torso-muscle-pectoral-incr','torso/torso-muscle-dorsi-incr'])await tgt(t,g=='male'?.7:.15,mus);
 for(const s of 'lr')for(const t of ['upperarm-muscle','upperarm-shoulder-muscle','lowerarm-muscle','upperleg-muscle','lowerleg-muscle'])await tgt(`armslegs/${s}-${t}-incr`,g=='male'?.4:.2,mus);
 D(k+'Mus',mus);D(k+'Heavy',add(await uni(g,'max','max'),mu,-1));D(k+'Lean',add(await uni(g,'max','min'),mu,-1));
 if(k=='m')maleShape=add(add(b,af),mus)}
const face={};const lr=async(n)=>{const o=await tgt('cheek/l-'+n);return tgt('cheek/r-'+n,1,o)};
const pair=async(n,p,q)=>{face[n+'+']=typeof p=='string'?await tgt(p):p;face[n+'-']=typeof q=='string'?await tgt(q):q};
await pair('noseW','nose/nose-scale-horiz-incr','nose/nose-scale-horiz-decr');
await pair('noseL','nose/nose-scale-vert-incr','nose/nose-scale-vert-decr');
await pair('noseB','nose/nose-hump-incr','nose/nose-hump-decr');
await pair('lips',await tgt('mouth/mouth-lowerlip-volume-incr',1,await tgt('mouth/mouth-upperlip-volume-incr')),await tgt('mouth/mouth-lowerlip-volume-decr',1,await tgt('mouth/mouth-upperlip-volume-decr')));
await pair('mouthW','mouth/mouth-scale-horiz-incr','mouth/mouth-scale-horiz-decr');
await pair('jaw','chin/chin-width-incr','chin/chin-width-decr');
await pair('chin','chin/chin-prominent-incr','chin/chin-prominent-decr');
await pair('chinH','chin/chin-height-incr','chin/chin-height-decr');
await pair('cheek',await lr('cheek-bones-incr'),await lr('cheek-bones-decr'));
await pair('brow',await tgt('eyebrows/eyebrows-angle-down',.8,await tgt('eyebrows/eyebrows-trans-down')),'eyebrows/eyebrows-angle-up');
await pair('headW','head/head-scale-horiz-incr','head/head-scale-horiz-decr');
face['square+']=await tgt('head/head-square');face['square-']=await tgt('head/head-oval');
face['smile+']=await tgt('mouth/mouth-angles-up');face['smile-']=await tgt('mouth/mouth-angles-down');
await pair('waist',await tgt('torso/torso-vshape-decr'),await tgt('torso/torso-vshape-decr',-1));
// ---------- fist (curl the fingers once, keep it as a delta)
{const A=maleShape,o=new Float32Array(NV*3),P=(b)=>mean(A,jhead(b));
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const rot=(p,c,x,t)=>{const v=sub(p,c),C=Math.cos(t),s=Math.sin(t),k=cr(x,v),d=dot(x,v);return v.map((e,i)=>c[i]+e*C+k[i]*s+x[i]*d*(1-C))};
 for(const s of 'LR'){const sg=s=='L'?1:-1,wr=P('wrist.'+s),mid=P('finger3-1.'+s),idx=P('finger2-1.'+s),pk=P('finger5-1.'+s),dir=nrm(sub(mid,wr)),across=nrm(sub(idx,pk));
  const acc=new Map(),D2=Math.PI/180,pal=(()=>{const c=nrm(cr(dir,across));const tp=mean(A,jtail('finger1-3.'+s));return dot(sub(tp,wr),c)>0?c:c.map(v=>-v)})();
  const hinge=nrm(cr(dir,pal)),bend=(p,c,t)=>rot(p,c,hinge,t); // a positive angle closes the hand
  const jt=(f,k)=>k<4?P(`finger${f}-${k}.${s}`):mean(A,jtail(`finger${f}-3.${s}`));
  // fingers: take the natural spread out first so they lie side by side, then roll each one shut round its own knuckles
  const FG={};for(let f=2;f<=5;f++){const b=jt(f,1),v=sub(jt(f,4),b),sp=Math.atan2(dot(v,across),dot(v,dir)),lean=0,un=p=>{const q=rot(p,b,pal,sp-lean),r=rot(p,b,pal,-(sp-lean)),g=x=>Math.abs(Math.atan2(dot(sub(x,b),across),dot(sub(x,b),dir))-lean);return[q,r,g]};
   const [q0,r0,g0]=un(jt(f,4)),dirn=g0(q0)<g0(r0)?1:-1,S1=p=>rot(p,b,pal,dirn*(sp-lean)),b2=S1(jt(f,2)),b3=S1(jt(f,3)),ang=[[78,98,66],[82,102,68],[85,108,74],[86,114,84]][f-2].map(x=>x*D2);
   // allow for how far each joint is already bent at rest
   const d1=nrm(sub(b2,b)),d2=nrm(sub(b3,b2)),d3=nrm(sub(S1(jt(f,4)),b3)),fl=d=>Math.atan2(dot(d,pal),dot(d,dir)),t1=ang[0]-fl(d1),t2=ang[1]-(fl(d2)-fl(d1)),t3=ang[2]-(fl(d3)-fl(d2));
   // every bone lies in one flat plane, and the outer fingers fold in toward the base of the thumb, so no tip shows past the edge of the fist
   const lat=d=>Math.atan2(dot(d,across),dot(d,dir)),sgn=dot(sub(rot(jt(f,4),b,pal,.1),jt(f,4)),across)>0?1:-1,l1=lat(d1),l2=lat(d2)-l1,l3=lat(d3)-lat(d2),flat2=p=>rot(p,b2,pal,-l2*sgn),flat3=p=>rot(p,b3,pal,-l3*sgn);
   const tilt=[0,0,-4,2,13,25][f]*D2,h2=(()=>{const a=rot(hinge,[0,0,0],pal,tilt),g=h=>dot(rot(pal,[0,0,0],h,t2),across);const c=rot(hinge,[0,0,0],pal,-tilt);return(g(a)>g(c))==(tilt>0)?a:c})();
   const K1=p=>bend(S1(p),b,t1),B2=p=>bend(rot(flat2(p),b2,h2,t2),b,t1),K2=p=>B2(S1(p)),K3=p=>B2(rot(flat3(S1(p)),b3,h2,t3));FG[f]={K:[K1,K2,K3],pip:K2(jt(f,2)),dip:K3(jt(f,3)),tip:K3(jt(f,4))}}
  // thumb: lies across the middle bones of the index and middle fingers, pad down
  const T1=jt(1,1),T2=jt(1,2),T3=jt(1,3),T4=jt(1,4),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),off=(p,x)=>p.map((v,i)=>v+pal[i]*x);
  const gT=off(mix(FG[3].pip,FG[3].dip,.55),.165),gJ=off(mix(FG[2].pip,FG[2].dip,.6),.185),td=nrm(sub(T4,T1)),tf=nrm(cr(td,pal));
  const TH=q=>{const [a,e,w,c2,c3]=q.map(x=>x*D2),R=p=>rot(rot(rot(p,T1,td,w),T1,hinge,a),T1,pal,e);return[p=>R(p),p=>R(rot(p,T2,tf,c2)),p=>R(rot(rot(p,T3,tf,c3),T2,tf,c2))]};
  const cost=q=>{const K=TH(q),a=K[2](T4),b=K[2](T3),c=K[1](T2);let r=3*Math.hypot(...sub(a,gT))+2*Math.hypot(...sub(b,gJ));for(const t of [0,.5,1]){const m=mix(b,a,t),h=Math.min(...[2,3].map(f=>dot(sub(m,mix(FG[f].pip,FG[f].dip,.5)),pal)));r+=2*Math.max(0,.14-h)}r+=1.5*Math.max(0,.02-dot(sub(c,FG[2].dip),pal));return r+.0012*(Math.abs(q[0])+Math.abs(q[1])+Math.abs(q[2]))+.0004*(Math.abs(q[3])+Math.abs(q[4]))};
  const LIM=[70,70,60,60,75];let best=[0,0,0,0,0],bc=1e9;for(const a of [-40,0,40])for(const e of [-40,0,40])for(const c of [-35,0,35]){let q=[a,e,0,c,c],k=cost(q);for(let st=16;st>.4;st*=.6)for(let n=0;n<12;n++){let mv=0;for(let i=0;i<5;i++)for(const d of [st,-st]){const z=[...q];z[i]=Math.max(-LIM[i],Math.min(LIM[i],z[i]+d));const kk=cost(z);if(kk<k){k=kk;q=z;mv=1}}if(!mv)break}if(k<bc){bc=k;best=q}}
  if(process.argv[2]=='-v'){const K=TH(best);console.log('thumb',s,bc.toFixed(3),best.map(x=>+x.toFixed(1)).join(' '),'tip off',Math.hypot(...sub(K[2](T4),gT)).toFixed(3),'joint off',Math.hypot(...sub(K[2](T3),gJ)).toFixed(3))}
  const TK=TH(best);
  for(let f=1;f<=5;f++)for(let k=1;k<=3;k++)for(const [v,w] of wts[`finger${f}-${k}.${s}`]||[]){const p0=[A[v*3],A[v*3+1],A[v*3+2]],p=(f==1?TK:FG[f].K)[k-1](p0),e=acc.get(v)||[0,0,0];for(let i=0;i<3;i++)e[i]+=w*(p[i]-p0[i]);acc.set(v,e)}
  for(const [v,e] of acc)for(let i=0;i<3;i++)o[v*3+i]=e[i]}
 face.fist=o}
// ---------- weights merged onto the compact skeleton
const W=keep.map(()=>new Map()),k2=new Map(keep.map((v,i)=>[v,i]));
for(const b in wts){let q=b;while(!(q in bi)){if(/^toe/.test(q)&&('toe1-1.'+q.slice(-1)) in bi&&/^toe\d-/.test(q)){q='toe1-1.'+q.slice(-1);break}q=q=='spine01'?'spine02':q=='spine05'?'root':rig.bones[q].parent}
 for(const [v,w] of wts[b]){const i=k2.get(v);if(i!=null)W[i].set(bi[q],(W[i].get(bi[q])||0)+w)}}
const sj=new Uint8Array(keep.length*4),sw=new Uint8Array(keep.length*4);
W.forEach((m,i)=>{const a=[...m].sort((x,y)=>y[1]-x[1]).slice(0,4),t=a.reduce((s,x)=>s+x[1],0)||1;let r=255;a.forEach((x,k)=>{sj[i*4+k]=x[0];const q=Math.round(x[1]/t*255);sw[i*4+k]=q;r-=q});sw[i*4]+=r});
// ---------- render topology (split on uv)
const topo=(grp)=>{const map=new Map(),vi=[],uv=[],ix=[];for(const f of F[grp]){const c=f.map(([v,t])=>{const k=v+'_'+t;if(!map.has(k)){map.set(k,vi.length);vi.push(k2.get(v));uv.push(...(UV[t]||[0,0]))}return map.get(k)});ix.push(c[0],c[1],c[2]);if(c.length>3)ix.push(c[0],c[2],c[3])}return{vi:new Uint16Array(vi),uv:new Float32Array(uv),ix:new Uint16Array(ix)}};
const T={body:topo('body'),eyeL:topo('helper-l-eye'),eyeR:topo('helper-r-eye'),tights:topo('helper-tights')};
// ---------- sculpted gear via surface nets
const len=Math.hypot,smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4},smax=(a,b,k)=>-smin(-a,-b,k);
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{const X=(x-cx),Y=(y-cy),Z=(z-cz),k0=len(X/a,Y/b,Z/c),k1=len(X/a/a,Y/b/b,Z/c/c);return k0*(k0-1)/(k1||1e-9)};
const cap=(x,y,z,a,b,r)=>{const p=[x-a[0],y-a[1],z-a[2]],q=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],h=Math.max(0,Math.min(1,(p[0]*q[0]+p[1]*q[1]+p[2]*q[2])/(q[0]**2+q[1]**2+q[2]**2)));return len(p[0]-q[0]*h,p[1]-q[1]*h,p[2]-q[2]*h)-r};
function glove(x,y,z){ // +y knuckles, +z palm side, +x thumb side
 let d=ell(x,y,z,0,.078,-.004,.061,.082,.052);
 d=smin(d,ell(x,y,z,0,.106,.022,.057,.05,.046),.03);           // curled finger roll
 d=smin(d,ell(x,y,z,-.002,.03,.004,.05,.055,.043),.03);        // heel of the hand
 const crease=len(Math.max(Math.abs(x)-.05,0),y-.052,z-.066)-.007;d=smax(d,-crease,.014);
 let th=smin(cap(x,y,z,[.046,.022,.018],[.057,.066,.036],.021),cap(x,y,z,[.057,.066,.036],[.044,.1,.05],.019),.014);
 d=smin(d,th,.007);
 const r=len(x,z*1.08),cy=Math.max(Math.abs(y+.045)-.05,0);let c=len(Math.max(r-(.043+(.0-y)*.05),0),cy)-.004;
 c=Math.max(c,-(len(r-.034,Math.max(y+.075,0))-.004));
 d=smin(d,c,.012);
 d-= .0012*Math.max(0,1-Math.abs(Math.abs(x)-.036)/.0035)*(y>.02&&z<.01?1:0); // piping
 d-= .0022*Math.max(0,1-Math.abs(y+.006)/.006);
 return d}
function nets(f,lo,hi,h){const n=lo.map((l,i)=>Math.ceil((hi[i]-l)/h)+1),id=(i,j,k)=>i+n[0]*(j+n[1]*k),val=new Float32Array(n[0]*n[1]*n[2]);
 for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++)val[id(i,j,k)]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
 const vid=new Int32Array(val.length).fill(-1),P=[],I=[];
 for(let k=0;k<n[2]-1;k++)for(let j=0;j<n[1]-1;j++)for(let i=0;i<n[0]-1;i++){let c=0,p=[0,0,0];const at=(a,b,q)=>val[id(i+a,j+b,k+q)];
  for(let e=0;e<12;e++){const ax=e>>2,u=e&1,v=(e>>1)&1,a=[0,0,0],b=[0,0,0];a[(ax+1)%3]=b[(ax+1)%3]=u;a[(ax+2)%3]=b[(ax+2)%3]=v;b[ax]=1;const s=at(...a),t=at(...b);if((s<0)!=(t<0)){const m=s/(s-t);c++;for(let q=0;q<3;q++)p[q]+=a[q]+(b[q]-a[q])*m}}
  if(c){vid[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+p[0]/c)*h,lo[1]+(j+p[1]/c)*h,lo[2]+(k+p[2]/c)*h)}}
 for(let k=1;k<n[2]-1;k++)for(let j=1;j<n[1]-1;j++)for(let i=1;i<n[0]-1;i++){const s=val[id(i,j,k)]<0;const Q=(t,a,b,c,d)=>{if(s!=(t<0)){const q=[a,b,c,d].map(x=>vid[x]);s?I.push(q[0],q[1],q[2],q[0],q[2],q[3]):I.push(q[0],q[2],q[1],q[0],q[3],q[2])}};
  Q(val[id(i+1,j,k)],id(i,j-1,k-1),id(i,j,k-1),id(i,j,k),id(i,j-1,k));
  Q(val[id(i,j+1,k)],id(i-1,j,k-1),id(i-1,j,k),id(i,j,k),id(i,j,k-1));
  Q(val[id(i,j,k+1)],id(i-1,j-1,k),id(i,j-1,k),id(i,j,k),id(i-1,j,k))}
 return{p:new Float32Array(P),ix:new Uint16Array(I)}}
const G=nets(glove,[-.085,-.112,-.075],[.1,.18,.09],.0052);
// ---------- write
const head={bones,nv:keep.length,nj:J.length,bufs:{}},chunks=[];let off=0;
// mesh compression: predict each value from the one before it, then split high and low bytes so gzip sees long runs. The best stride is picked per buffer.
const enc=(a,k)=>{const n=a.length,B=a.BYTES_PER_ELEMENT;if(B==1){const o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=a[i]-(i>=k?a[i-k]:0);return Buffer.from(o)}const o=new Uint8Array(n*2);for(let i=0;i<n;i++){let d=(a[i]-(i>=k?a[i-k]:0))<<16>>16;d=((d<<1)^(d>>31))&65535;o[i]=d&255;o[n+i]=d>>8}return Buffer.from(o)};
const put=(name,arr,meta={})=>{let b=Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength),f=0;if(arr.BYTES_PER_ELEMENT<3){let m=zlib.gzipSync(b,{level:9}).length;for(const k of [1,2,3,4,6]){const e=enc(arr,k),z=zlib.gzipSync(e,{level:9}).length;if(z<m){m=z;b=e;f=k}}}head.bufs[name]={o:off,n:arr.length,t:arr.constructor.name,...(f?{f}:{}),...meta};chunks.push(b);off+=b.length;const p=(4-off%4)%4;if(p){chunks.push(Buffer.alloc(p));off+=p}};
const quant=a=>{let m=1e-9;for(const v of a)m=Math.max(m,Math.abs(v));const s=m/32767;return[Int16Array.from(a,v=>Math.round(v/s)),s]};
for(const [n,a] of dense){const [q,s]=quant(a);put('d:'+n,q,{s})}
for(const n in face){const a=pack(face[n]),ids=[],v=[];for(let i=0;i<a.length/3;i++)if(Math.abs(a[i*3])+Math.abs(a[i*3+1])+Math.abs(a[i*3+2])>2e-5){ids.push(i);v.push(a[i*3],a[i*3+1],a[i*3+2])}const [q,s]=quant(v);put('i:'+n,new Uint16Array(ids));put('s:'+n,q,{s})}
put('sj',sj);put('sw',sw);for(const t in T){put(t+'.vi',T[t].vi);put(t+'.uv',T[t].uv);put(t+'.ix',T[t].ix)}
// level of detail: the same vertices with fewer triangles, for shadows and distant fighters
await MS.ready;for(const t of ['body','tights']){const v=T[t].vi,b=dense[0][1],P=new Float32Array(v.length*3);v.forEach((q,i)=>{for(let k=0;k<3;k++)P[i*3+k]=b[q*3+k]});const I=Uint32Array.from(T[t].ix);for(const [n,r] of [['l1',.42],['l2',.15]]){const [x,e]=MS.simplify(I,P,3,Math.floor(I.length*r/3)*3,.02,[]);console.log(t,n,I.length/3,'->',x.length/3,'error',e.toFixed(4));put(t+'.'+n,Uint16Array.from(x))}}
put('glove.p',quant(G.p)[0],{s:quant(G.p)[1]});put('glove.ix',G.ix);
let h=Buffer.from(JSON.stringify(head));h=Buffer.concat([h,Buffer.alloc((4-h.length%4)%4,32)]);const L=Buffer.alloc(4);L.writeUInt32LE(h.length);
const raw=Buffer.concat([L,h,...chunks]),gz=zlib.gzipSync(raw,{level:9});
const out=path.join(process.cwd(),'public');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'body2.bin'),gz);
console.log('body.bin',raw.length,'->',gz.length,'glove verts',G.p.length/3,'body verts',T.body.vi.length);
if(process.argv[2]=='-v'){const b=dense[0][1];bones.forEach((x,i)=>console.log(i,x.n,x.p,[0,1,2].map(k=>b[(keep.length+i)*3+k].toFixed(3)).join(' ')))}
