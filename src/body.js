import * as T from 'three';
import {NOISE,RIM,rimU} from './glsl.js';
import {LAMPS,lampU} from './light.js';
import {Sleeve,CLOTH_VH} from './cloth.js';
// material variants: the same mesh and shader, a different surface
export const FAB=['satin','velvet','mesh','foil','camo'],GLV=['leather','patent','suede','carbon','chrome'];
export const VIEW={cam:null,q:1};
import {toneColor,BAKE_F,BAKE_V} from './skin.js';
rimU.uRimA.value=new T.Color(.5,.8,1.5);rimU.uRimB.value=new T.Color(1.6,1,.5);
let D=null,B={},ADJ,MASK,NV,NJ;
export async function loadBody(url='body2.bin'){
 let buf;if(/claude/.test(location.hostname)){const j=await(await fetch('body.json')).json();buf=Uint8Array.from(atob(j[0].b),c=>c.charCodeAt(0)).buffer}else buf=await(await fetch(url)).arrayBuffer();const u=new Uint8Array(buf);
 if(u[0]==0x1f&&u[1]==0x8b)buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(buf).getUint32(0,true);D=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)));
 const TT={Int16Array,Uint16Array,Uint8Array,Float32Array};
 for(const k in D.bufs){const b=D.bufs[k];if(!b.f){B[k]=new TT[b.t](buf,4+n+b.o,b.n);continue}
  // undo the mesh compression: join the byte planes, then add each step back up
  const s=new Uint8Array(buf,4+n+b.o),o=new TT[b.t](b.n),N1=b.n,f=b.f;if(o.BYTES_PER_ELEMENT==1)for(let i=0;i<N1;i++)o[i]=s[i]+(i>=f?o[i-f]:0);else for(let i=0;i<N1;i++){const z=s[i]|s[N1+i]<<8;o[i]=(z>>>1^-(z&1))+(i>=f?o[i-f]:0)}B[k]=o}
 NV=D.nv;NJ=D.nj;
 const vi=B['body.vi'],ix=B['body.ix'];ADJ=Array.from({length:NV},()=>new Set());
 for(const t of ['body','tights']){const v=B[t+'.vi'],x=B[t+'.ix'];for(let i=0;i<x.length;i+=3)for(let k=0;k<3;k++){const a=v[x[i+k]],b=v[x[i+(k+1)%3]];ADJ[a].add(b);ADJ[b].add(a)}}
 ADJ=ADJ.map(s=>Uint16Array.from(s));
 MASK=new Float32Array(NV);for(let i=0;i<13380;i++){let m=0;for(let k=0;k<4;k++){const b=B.sj[i*4+k],w=B.sw[i*4+k]/255;if(![5,11,17,21,22,26,27].includes(b))m+=w*(b==4?.5:1)}MASK[i]=m}
}
const addD=(o,n,w)=>{if(!w)return;const a=B['d:'+n],s=D.bufs['d:'+n].s*w;for(let i=0;i<o.length;i++)o[i]+=a[i]*s};
const addS=(o,n,w)=>{if(!w)return;const id=B['i:'+n],a=B['s:'+n],s=D.bufs['s:'+n].s*w;for(let i=0;i<id.length;i++)for(let k=0;k<3;k++)o[id[i]*3+k]+=a[i*3+k]*s};
function smooth(P,n,lo,hi,l=.5){let a=P,b=new Float32Array(P);for(let t=0;t<n;t++){for(let i=lo;i<hi;i++){const e=ADJ[i];if(!e.length)continue;let x=0,y=0,z=0;for(const j of e){x+=a[j*3];y+=a[j*3+1];z+=a[j*3+2]}const q=l/e.length;b[i*3]=a[i*3]*(1-l)+x*q;b[i*3+1]=a[i*3+1]*(1-l)+y*q;b[i*3+2]=a[i*3+2]*(1-l)+z*q}a=a==P?new Float32Array(b):(a.set(b),a)}return b}
export const FACE=['noseW','noseL','noseB','lips','mouthW','jaw','chin','chinH','cheek','brow','headW','square','smile'];
const jp=(o,j)=>[0,1,2].map(q=>o[(NV+j)*3+q]),handLen=o=>{const a=jp(o,11),b=jp(o,28);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])};
// the closed fist was sculpted on this body; every other hand gets it in proportion
let hl0=0;const HL0=()=>{if(!hl0){const o=new Float32Array((NV+NJ)*3);addD(o,'mBase',1);addD(o,'mAf',1);addD(o,'mMus',1);hl0=handLen(o)}return hl0};
// how far along the open fingers each point sits (0 at the knuckles, 1 at the tips), so wraps can stop where real ones do
let FIN=null;function fingers(){FIN=new Float32Array(NV);const id=B['i:fist'],a=B['s:fist'],q=D.bufs['s:fist'].s/HL0();for(let n=0;n<id.length;n++)if(id[n]<NV)FIN[id[n]]=Math.min(1,Math.hypot(a[n*3],a[n*3+1],a[n*3+2])*q)}
function shape(c){
 const g=c.g||'m',o=new Float32Array((NV+NJ)*3),r=c.race||{af:1,as:0,ca:0},t=(r.af+r.as+r.ca)||1;
 addD(o,g+'Base',1);addD(o,g+'Af',r.af/t);addD(o,g+'As',r.as/t);addD(o,g+'Ca',r.ca/t);
 addD(o,g+'Mus',c.mus);addD(o,g+'Heavy',Math.max(0,c.wt));addD(o,g+'Lean',Math.max(0,-c.wt));
 for(const f of FACE){const v=c.face?.[f]||0;v>0?addS(o,f+'+',v):v<0&&addS(o,f+'-',-v)}
 addS(o,'waist-',.25);fingers();addS(o,'fist',(c.hands=='bare'?.5:.92)*handLen(o)/HL0());
 let mn=9;for(let i=0;i<13380;i++)mn=Math.min(mn,o[i*3+1]);
 {const hj=[0,1,2].map(q=>o[(NV+5)*3+q]);for(let i=0;i<NV+NJ;i++){let w=i==NV+NJ-1?1:0;if(i<NV)for(let k=0;k<4;k++)if(B.sj[i*4+k]==5)w+=B.sw[i*4+k]/255;if(w)for(let q=0;q<3;q++)o[i*3+q]+=(o[i*3+q]-hj[q])*.06*w}}
 const top=o[(NV+NJ-1)*3+1],s=c.ht/(top-mn);
 for(let i=0;i<o.length;i+=3){o[i]*=s;o[i+1]=(o[i+1]-mn)*s;o[i+2]*=s}
 const k=(c.def??.6)*1.5,lo=smooth(o,5,0,13380);for(let i=0;i<13380;i++)if(MASK[i])for(let q=0;q<3;q++)o[i*3+q]+=(o[i*3+q]-lo[i*3+q])*k*MASK[i];
 return o}
function normals(P,vi,ix){const N=new Float32Array(NV*3);for(let i=0;i<ix.length;i+=3){const a=vi[ix[i]]*3,b=vi[ix[i+1]]*3,c=vi[ix[i+2]]*3,
 ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
 for(const k of [a,b,c]){N[k]+=x;N[k+1]+=y;N[k+2]+=z}}
 for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
const gather=(A,vi,n)=>{const o=new A.constructor(vi.length*n);for(let i=0;i<vi.length;i++)for(let k=0;k<n;k++)o[i*n+k]=A[vi[i]*n+k];return o};
// mesh quantization: positions as 16-bit steps of 0.07 mm, normals and skin data packed small. SQ is undone in the shaders.
export const SQ=2.4;
const qp=(P,vi)=>{const n=vi?vi.length:P.length/3,o=new Int16Array(n*4),k=32767/SQ;for(let i=0;i<n;i++){const v=(vi?vi[i]:i)*3;o[i*4]=Math.round(P[v]*k);o[i*4+1]=Math.round(P[v+1]*k);o[i*4+2]=Math.round(P[v+2]*k)}return new T.BufferAttribute(o,4,true)};
const qn=(N,vi,A=Int16Array,m=32767)=>{const n=vi?vi.length:N.length/3,o=new A(n*4);for(let i=0;i<n;i++){const v=(vi?vi[i]:i)*3;for(let k=0;k<3;k++)o[i*4+k]=Math.round(N[v+k]*m)}return new T.BufferAttribute(o,4,true)};
// level of detail: full, medium and low triangle lists sit one after another in a single index buffer and the draw range picks one
function lods(g,full,...L){let n=full.length;const r=[[0,n]];for(const l of L){r.push([n,l.length]);n+=l.length}const o=new Uint16Array(n);o.set(full);L.forEach((l,i)=>o.set(l,r[i+1][0]));g.setIndex(new T.BufferAttribute(o,1));g.lod=r;g.setDrawRange(...r[0]);return g}
function geo(P,N,t,ix,L=[]){const g=new T.BufferGeometry(),vi=B[t+'.vi'];g.setAttribute('position',qp(P,vi));g.setAttribute('normal',qn(N,vi));g.setAttribute('uv',new T.BufferAttribute(B[t+'.uv'],2));
 g.setAttribute('skinIndex',new T.BufferAttribute(gather(B.sj,vi,4),4));g.setAttribute('skinWeight',new T.BufferAttribute(gather(B.sw,vi,4),4,true));return lods(g,ix||B[t+'.ix'],...L)}


const col=c=>new T.Color(c),quad=[];
export const ACC={hair:['bald','buzz','twists','locs','afro','cornrows','mohawk','curls','ponytail','wild','long','bushy','freeform','bantu','taper'],beard:['none','stubble','goatee','full'],tat:['none','tribal','geometric','smoke'],top:['none','tank','rash','bra','tee'],hands:['wraps','gloves','mma','bare'],ankles:['none','wraps','shins'],style:['muay','kick','box']};
function bake(rd,g,c,J,j,size){
 const fem=c.g=='f'?1:0,H=c.hair||{},st=H.style||'twists';
 const hs={bald:[0,.001,0],buzz:[0,.14,.85],twists:[.05,.34,1],locs:[0,.12,1],afro:[0,.2,1],cornrows:[0,.1,.75],mohawk:[.12,.4,.6],curls:[.04,.32,1],ponytail:[0,.03,1],wild:[0,.16,1],long:[0,.12,1],bushy:[0,.2,1],freeform:[0,.13,1],bantu:[0,.05,1],taper:[0,.07,1]}[st];
 const fade=H.fade??1;const v=n=>({value:n}),ab=i=>{const a=j(i).clone();a.x=Math.abs(a.x);return a};
 const u={uMode:v(0),uTone:v(c.tone),uSkin:v(toneColor(c.tone)),uHair:v(col(H.root||H.color||'#0d0a09')),uBrow:v(c.browT??1),uBeard:v(ACC.beard.indexOf(c.beard||'none')),uHairLo:v(hs[0]*fade),uHairHi:v(hs[1]*fade+.002),uHairDen:v(hs[2]),uFem:v(fem),uScar:v(c.scar||0),uSlit:v(c.slit?1:0),
 uAnk:v(c.ankles=='none'||!c.ankles?0:1),uAnkC:v(col(c.ankC||'#e8e4da')),uAnkC2:v(col(c.ankC2||c.ankC||'#e8e4da')),uHand:v(c.hands=='wraps'?1:c.hands=='mma'?2:0),uHandC:v(col(c.handC||'#f0c02a')),uHandC2:v(col(c.handC2||c.handC||'#f0c02a')),uKnee:v(c.knee?1:0),uKneeC:v(col(c.kneeC||'#15171b')),
 uTatA:v(ACC.tat.indexOf(c.tatA||'none')),uTatL:v(ACC.tat.indexOf(c.tatL||'none')),uTatC:v(ACC.tat.indexOf(c.tatC||'none')),uTatB:v(ACC.tat.indexOf(c.tatB||'none')),uLine:v((c.def??.6)*(fem?.55:1)*Math.max(0,1-Math.max(0,c.wt)*.9)*(.35+.65*c.mus)),
 jS:v(ab(7)),jE:v(ab(9)),jW:v(ab(11)),jK:v(ab(28)),jKn:v(ab(20)),jA:v(ab(21)),jT:v(ab(22)),jH:v(j(0)),hS:v(c.ht/1.8),jHd:v(j(5)),uHT:v(j(36).y-j(5).y),uOff:v(new T.Vector2())};
 const m=new T.ShaderMaterial({uniforms:u,vertexShader:BAKE_V,fragmentShader:BAKE_F,side:T.DoubleSide,depthTest:false,depthWrite:false});
 const ms=new T.Mesh(g,m);ms.frustumCulled=false;const sc=new T.Scene();sc.add(ms);const cam=new T.Camera(),old=rd.getRenderTarget(),ac=rd.autoClear;
 const out=[0,1].map(k=>{const rt=new T.WebGLRenderTarget(size,size,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false,anisotropy:4});if(!k)rt.texture.colorSpace=T.NoColorSpace;u.uMode.value=k;rd.setRenderTarget(rt);rd.autoClear=false;rd.setClearColor(k?0x737373:u.uSkin.value.getHex(),1);rd.clear();
  for(const [x,y] of [[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[0,0]]){u.uOff.value.set(x/size,y/size);rd.render(sc,cam)}return rt});
 rd.setRenderTarget(old);rd.autoClear=ac;m.dispose();return out}
// ------------------------------------------------ materials
const SK=`#include <skinning_vertex>
`;
function patch(m,uni,{vh='',vb='',fh='',color='',normal='',rough='',end='',metal='',coat='',rk=1}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni,rimU,lampU);s.uniforms.uRimK={value:rk};
 s.vertexShader='varying vec3 vRest;varying vec3 vRN;varying float vArm;\n'+vh+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position.xyz*'+SQ.toFixed(1)+';\nvRest=transformed;vRN=normal.xyz;vArm=0.;\n#ifdef USE_SKINNING\nfor(int i=0;i<4;i++){float j=skinIndex[i];if((j>6.5&&j<11.5)||(j>12.5&&j<17.5))vArm+=skinWeight[i];}\n#endif').replace('#include <skinning_vertex>',SK+vb);
 s.fragmentShader='varying vec3 vRest;varying vec3 vRN;varying float vArm;uniform vec3 uRimA,uRimB,uFlash;uniform float uRimK;\n'+NOISE+LAMPS+fh+`
vec3 bumpH(vec3 sp,vec3 N,float h,float k){vec2 d=vec2(dFdx(h),dFdy(h))*k;vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,N),r2=cross(N,a);float t=dot(a,r1)*(gl_FrontFacing?1.:-1.);vec3 g=sign(t)*(d.x*r1+d.y*r2),q=(abs(t)*N-g)*1e4;return dot(q,q)>1e-20?normalize(q):N;}
`+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+color).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+metal).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+(coat&&m.isMeshPhysicalMaterial?coat:'')).replace('#include <opaque_fragment>',RIM+end+'\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>vh.length+'|'+vb.length+'|'+fh.length+'|'+color.length+'|'+normal.length+'|'+rough.length+'|'+metal.length+'|'+coat.length+m.type+(m.sheen>0?'s':'')+(m.clearcoat>0?'c':'');return m}

// threads: warp and weft pass over and under each other. k 0 plain, 1 twill (diagonal), 2 satin (long floats). Returns height, which thread is on top, and a per-thread shade
const WEAVE=`
vec3 weave(vec2 q,float k){vec2 i=floor(q),f=fract(q)-.5;float o=k<.5?mod(i.x+i.y,2.):k<1.5?step(2.,mod(i.x+i.y,4.)):step(.5,mod(i.x*2.+i.y,5.));vec2 c=cos(f*3.14159);float a=c.x*(.62+.38*c.y),b=c.y*(.62+.38*c.x);float h=mix(b,a,o);float s=mix(h31(vec3(i.y,3.,1.)),h31(vec3(i.x,7.,2.)),o);return vec3(h,o,s);}
`;
export const SW={uT:{value:0}};
// where each top ends, shared by the cloth and the skin under it: inside is positive. Sleeves stop at the wrist, or at mid-arm on a tee, so hands always show.
const TOPE=`
float topE(vec3 b,float aw,float fr,float ty,float sy,float sx,float hm,vec3 jw,vec3 jd){float e;
 if(ty<1.5||(ty>2.5&&ty<3.5)){e=min(length(vec2(b.x,(b.y-(sy+.085))*(fr>0.?.7:1.25)))-(fr>0.?.086:.088),length(vec2(b.x-(sx+.05),(b.y-sy-.012)*(fr>0.?.95:.85)))-(fr>0.?.092:.1));{float g=(.42-aw)*.16,k=max(.035-abs(e-g),0.)/.035;e=min(e,g)-k*k*.035*.25+k*k*.004;}if(b.y>sy+.085)e=min(e,b.x-.088);return min(e,ty>2.5?b.y-(sy-.235):b.y-hm);}
 float nk=length(vec2(b.x*1.02,(b.y-(sy+.118))*(fr>0.?.8:1.35)))-(ty>3.5?.083:.077);e=min(b.y-hm,nk);if(b.y>sy+.118)e=min(e,b.x-.08);
 if(ty<2.5)return min(e,-dot(b-jw,jd)-.004);
 vec3 o=vec3(sx,sy,0.),d=normalize(vec3(jw.xy,0.)-vec3(o.xy,0.)),p=vec3(b.xy,0.)-o;float t=dot(p,d);return length(p-d*t)<.115&&b.x>sx*.92?min(e,.168-t):e;}
`;
// tube builder for hair, cords, ropes, chains
class Gear{constructor(){this.x={};this.g={};this.p=[];this.n=[];this.c=[];this.m=[];this.b=[];this.s=[];this.i=[]}
 tube(pts,r,sides,color,mat,bone,sway=0,tw=null){const base=this.p.length/3,n=pts.length,q=new T.Vector3(),t=new T.Vector3(),u=new T.Vector3(),w=new T.Vector3();let ref=Math.abs(pts[n-1].y-pts[0].y)>.9*pts[0].distanceTo(pts[n-1])?new T.Vector3(1,0,.1):new T.Vector3(0,1,0);
  const c=col(color);for(let i=0;i<n;i++){t.subVectors(pts[Math.min(n-1,i+1)],pts[Math.max(0,i-1)]).normalize();u.crossVectors(ref,t).normalize();w.crossVectors(t,u);ref.copy(w);const R=typeof r=='function'?r(i/(n-1)):r;
   for(let k=0;k<=sides;k++){const a=k/sides*6.2832;q.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a));this.p.push(pts[i].x+q.x*R,pts[i].y+q.y*R,pts[i].z+q.z*R);this.n.push(q.x,q.y,q.z);const sh=tw?tw(i/(n-1),k/sides):1;this.c.push(c.r*sh,c.g*sh,c.b*sh);this.m.push(...mat);this.b.push(bone);this.s.push(sway*(i/(n-1))**1.5)}
   if(i)for(let k=0;k<sides;k++){const a=base+(i-1)*(sides+1)+k,b=a+sides+1;this.i.push(a,a+1,b,b,a+1,b+1)}}}
 ball(c0,r,color,mat,bone,sc=[1,1,1],sway=0){const g=new T.SphereGeometry(1,14,10),b=this.p.length/3,P=g.attributes.position,c=col(color);for(let i=0;i<P.count;i++){this.p.push(c0.x+P.getX(i)*r*sc[0],c0.y+P.getY(i)*r*sc[1],c0.z+P.getZ(i)*r*sc[2]);const nn=new T.Vector3(P.getX(i)/sc[0],P.getY(i)/sc[1],P.getZ(i)/sc[2]).normalize();this.n.push(nn.x,nn.y,nn.z);this.c.push(c.r,c.g,c.b);this.m.push(...mat);this.b.push(bone);this.s.push(sway)}for(const i of g.index.array)this.i.push(b+i)}
 raw(P,ix,color,mat,bone,flip,cf,nn){const base=this.p.length/3,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(!nn){g.setIndex([...ix]);g.computeVertexNormals()}const N=nn||g.attributes.normal.array,sg=flip&&!nn?-1:1;for(let i=0;i<P.length;i+=3){this.p.push(P[i],P[i+1],P[i+2]);this.n.push(N[i]*sg,N[i+1]*sg,N[i+2]*sg);const [c,mm]=cf(i/3);this.c.push(c.r,c.g,c.b);this.m.push(...mm);this.b.push(bone);this.s.push(0)}for(let i=0;i<ix.length;i+=3)flip?this.i.push(base+ix[i],base+ix[i+2],base+ix[i+1]):this.i.push(base+ix[i],base+ix[i+1],base+ix[i+2])}
 geo(){const g=new T.BufferGeometry(),n=this.b.length,si=new Uint8Array(n*4),sw=new Uint8Array(n*4),c=new Uint8Array(n*4),m=new Uint8Array(n*4),q=(v,k)=>Math.max(0,Math.min(255,Math.round(v*k)));for(let i=0;i<n;i++){si[i*4]=this.b[i];sw[i*4]=255;for(let k=0;k<3;k++)c[i*4+k]=q(Math.sqrt(Math.max(0,this.c[i*3+k])),255);c[i*4+3]=this.g[i]??255;m[i*4]=q(this.m[i*3],255);m[i*4+1]=q(this.m[i*3+1],255);m[i*4+2]=q(this.m[i*3+2],50);m[i*4+3]=q(this.s[i],1000);const e=this.x[i];if(e){si[i*4+1]=e[0];sw[i*4]=255-e[1];sw[i*4+1]=e[1]}}
  const A=(k,a,z=true)=>g.setAttribute(k,new T.BufferAttribute(a,4,z));g.setAttribute('position',qp(this.p));g.setAttribute('normal',qn(this.n,null,Int8Array,127));A('aCol',c);A('aMat',m);A('skinIndex',si,false);A('skinWeight',sw);g.setIndex(new T.BufferAttribute(new (n>65535?Uint32Array:Uint16Array)(this.i),1));return g}}
const rnd=s=>()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296);
const V=(x,y,z)=>new T.Vector3(x,y,z);
// shadow pass material that understands the packed positions
const DEPTH=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});DEPTH.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position.xyz*'+SQ.toFixed(1)+';')};
import {gloveMesh,seams,patch as gPatch} from './glove.js';
const lbC={};function gloveLabel(a,b){const k=a+b;if(lbC[k])return lbC[k];const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');x.fillStyle='#0c0d0f';x.fillRect(0,0,256,160);x.fillStyle=a;x.fillRect(9,9,238,142);x.fillStyle='#0c0d0f';x.fillRect(9,108,238,43);x.save();x.transform(1,0,-.21,1,14,0);x.fillStyle=b;x.font='900 84px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillText('FADE',128,90);x.fillStyle='#efe6d4';x.font='700 30px "Barlow Condensed",sans-serif';x.fillText('FIGHT SERIES',134,139);x.restore();x.strokeStyle=b;x.lineWidth=3;x.setLineDash([9,6]);x.strokeRect(5,5,246,150);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return lbC[k]=t}
export class Body{
 // called every frame: moves the culling bubble with the hips and picks the detail level for the picture and for the shadow
 track(hip,cam=VIEW.cam,q=VIEW.q){this.bs.center.copy(hip);const d=cam?hip.distanceTo(cam.position)/(cam.fov/34):4,w=this.dl;this.dl=d>(w?6.6:7.4)&&q<2?(d>12?2:1):d>13?1:0;this.sl=q>1?1:2;if(w!=this.dl)for(const k of this.lm)k.geometry.setDrawRange(...k.geometry.lod[this.dl])}
 constructor(rd,cfg,{size=2048}={}){this.rd=rd;this.size=size;this.group=new T.Group();this.bs=new T.Sphere(new T.Vector3(0,1,0),1.45);this.dl=0;this.sl=1;this.bones=D.bones.map(()=>{const b=new T.Bone();b.matrixAutoUpdate=false;return b});this.parent=D.bones.map(b=>b.p);
  this.u={uBruise:{value:0},uSweat:{value:.35},uHideH:{value:0},uSk:{value:.026},uHem:{value:new T.Vector4()},uTop:{value:new T.Vector4()},jW:{value:V()},jWd:{value:V()},uCut:{value:0},uSway:{value:V()},uFlash:{value:new T.Color(0,0,0)},...SW};
  this.set(cfg)}
 dispose(){this.group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});this.rts?.forEach(r=>r.dispose());this.skel?.boneTexture?.dispose();this.group.clear();this.tex?.dispose()}
 set(c){this.dispose();this.lm=[];this.cfg=c;const P=this.P=shape(c),N=this.N=normals(P,B['body.vi'],B['body.ix']);const s=c.ht/1.8;
  const j=i=>V(P[(NV+i)*3],P[(NV+i)*3+1],P[(NV+i)*3+2]);this.J=Array.from({length:NJ},(_,i)=>j(i));const J=this.J;
  // how wide and deep the body is at each height, so hanging arms rest beside it and not inside it
  {const y0=J[18].y-.34*s,y1=J[7].y-.12*s,n=14,G=this.girth={y0:y0-J[0].y,h:(y1-y0)/n,n,w:new Float32Array(n+1),f:new Float32Array(n+1),b:new Float32Array(n+1)};for(let i=0;i<13380;i++){let a=0;for(let k=0;k<4;k++){const j=B.sj[i*4+k];if(j>5&&j<18)a+=B.sw[i*4+k]}if(a>60)continue;const q=(P[i*3+1]-y0)/(y1-y0)*n;if(q<-.5||q>n+.5)continue;const r=Math.round(q);G.w[r]=Math.max(G.w[r],Math.abs(P[i*3]));G.f[r]=Math.max(G.f[r],P[i*3+2]-J[0].z);G.b[r]=Math.min(G.b[r],P[i*3+2]-J[0].z)}}
  this.skel=new T.Skeleton(this.bones,J.slice(0,28).map(p=>new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z)));this.skel.calculateInverses=()=>{};
  this.bones.forEach((b,i)=>b.matrixWorld.makeTranslation(J[i].x,J[i].y,J[i].z));
  const add=(g,m,sh=true)=>{const k=new T.SkinnedMesh(g,m);k.bind(this.skel,new T.Matrix4());k.boundingSphere=this.bs;k.castShadow=sh;k.receiveShadow=true;const L=g.lod;if(sh)k.customDepthMaterial=DEPTH;if(L&&L.length>1){k.onBeforeShadow=()=>g.setDrawRange(...L[this.sl]);k.onAfterShadow=()=>g.setDrawRange(...L[this.dl]);(this.lm??=[]).push(k)}this.group.add(k);return k};
  // body
  const g=geo(P,N,'body',null,[B['body.l1'],B['body.l2']]),vi=B['body.vi'],hd=new Float32Array(vi.length);for(let i=0;i<vi.length;i++)for(let k=0;k<4;k++)if(B.sj[vi[i]*4+k]==5)hd[i]+=B.sw[vi[i]*4+k]/255;g.setAttribute('aFin',new T.BufferAttribute(Uint8Array.from(vi,v=>Math.round(FIN[v]*255)),1,true));g.setAttribute('aHead',new T.BufferAttribute(Uint8Array.from(hd,v=>Math.round(v*255)),1,true));
  this.rts=bake(this.rd,g,c,J,j,this.size);
  const top=c.top||'none',u=this.u,w=J[11],k3=J[28];u.jW.value.set(Math.abs(w.x),w.y,w.z);u.jWd.value.set(Math.abs(k3.x-w.x),k3.y-w.y,k3.z-w.z).normalize();u.uHideH.value=c.hands=='gloves'?1:0;
  const waist=J[0].y+.074*s,crotch=J[18].y-.075*s,pants=c.shorts=='pants',len=({muay:.1,box:.21,long:.3,brief:.03}[c.shorts||'muay']||.3)*s,hem=pants?J[21].y+.045*s:crotch-len;this.waist=waist;
  u.uSk.value=pants||c.shorts=='brief'?.026:.082;u.uHem.value.set(hem,waist,crotch,J[18].x);u.uTop.value.set(ACC.top.indexOf(top),J[7].y,J[7].x,s);
  this.skin=patch(VIEW.q>1?new T.MeshPhysicalMaterial({map:this.rts[0].texture,bumpMap:this.rts[1].texture,bumpScale:2.6,roughness:1,envMapIntensity:.75,clearcoat:.35,clearcoatRoughness:.32}):new T.MeshStandardMaterial({map:this.rts[0].texture,bumpMap:this.rts[1].texture,bumpScale:2.6,roughness:1,envMapIntensity:.75}),u,{coat:'material.clearcoat*=uSweat*smoothstep(.25,.7,fbm(vRest*vec3(22.,9.,22.)));',
   fh:'uniform float uBruise,uSweat,uHideH,uSk;uniform vec4 uHem,uTop;uniform vec3 jW,jWd;\n'+TOPE,
   color:`{vec3 a=vec3(abs(vRest.x),vRest.yz);if(uHideH>.5&&dot(a-jW,jWd)>-.03*uTop.w&&a.x>uTop.z&&vRest.y>uHem.z)discard;
    if(vRest.y>uHem.x+uSk*uTop.w+.05*uTop.w*exp(-vRest.z*vRest.z/(.0025*uTop.w*uTop.w))&&vRest.y<uHem.y-.012*uTop.w&&a.x<uTop.z*1.55&&a.x<.33*uTop.w)discard;
    if(uTop.x>.5){float s=uTop.w;vec3 b=a/s;float sy=uTop.y/s,sx=uTop.z/s;float e=topE(b,vArm,vRest.z,uTop.x,sy,sx,uHem.y/s-.045,jW/s,jWd);
     if(e>(uTop.x==2.||uTop.x>3.5?.005:.02)&&vRest.y<uTop.y+.13*s&&(a.x<sx*s*1.02||uTop.x==2.||uTop.x>3.5))discard;}
    vec4 tx=texture2D(map,vMapUv);diffuseColor.rgb=pow(tx.rgb,vec3(2.2));diffuseColor.rgb*=1.-.36*smoothstep(.2,.55,dot(diffuseColor.rgb,vec3(.3,.59,.11)));
    float dv=abs(vMapUv.y-.4833);float hf=step(.62,vMapUv.x);float bz=hf*(bell(vMapUv.x,.858,.016)*bell(vMapUv.y,.535,.022)+bell(vMapUv.x,.83,.01)*bell(vMapUv.y,.44,.018)*.8+bell(vMapUv.x,.905,.02)*bell(vMapUv.y,.505,.012)*.7);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,.5,.55)+vec3(.05,.0,.012),clamp(bz*uBruise*1.3,0.,.9));}`,
   rough:`{float dr=vn(vRest*vec3(240.,150.,240.));roughnessFactor=texture2D(map,vMapUv).a-uSweat*(.12+.2*smoothstep(.35,.8,fbm(vRest*vec3(26.,11.,26.))))-uSweat*.22*smoothstep(.74,.86,dr);roughnessFactor=clamp(roughnessFactor,.27,1.);}`,
   end:`{float sss=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.);outgoingLight+=diffuseColor.rgb*vec3(.55,.16,.08)*sss*.12;}`});
  this.mesh=add(g,this.skin);
  // eyes
  const ec=col(c.eye||'#3a2414');for(const e of ['eyeL','eyeR']){const eg=geo(P,normals(P,B[e+'.vi'],B[e+'.ix']),e);const ep=eg.attributes.position;eg.computeBoundingBox();const bb=eg.boundingBox;const ct=bb.getCenter(V()).multiplyScalar(SQ);
   for(let i=0;i<ep.count*4;i++)eg.attributes.skinIndex.array[i]=i%4?0:5;for(let i=0;i<ep.count*4;i++)eg.attributes.skinWeight.array[i]=i%4?0:255;
   add(eg,patch(new T.MeshStandardMaterial({roughness:.08,envMapIntensity:1.3}),{...u,uC:{value:ct},uIris:{value:ec},uER:{value:(bb.max.y-bb.min.y)/2*SQ}},{fh:'uniform vec3 uC,uIris;uniform float uER;\n',color:`{vec2 q=(vRest-uC).xy/uER;q.y+=.04;float r=length(q);float a=atan(q.y,q.x);vec3 w=vec3(.5,.45,.42)*(1.-.35*sst(.5,1.,r));vec3 ir=uIris*(.5+1.1*vn(vec3(a*14.,r*6.,1.)))*(.6+.6*sst(.1,.4,r));ir*=1.-.8*sst(.42,.52,r);w=mix(ir,w,sst(.49,.54,r));w=mix(vec3(.004),w,sst(.2,.23,r));diffuseColor.rgb=w*(.45+.55*sst(.55,-.1,q.y));}`}),false)}
  this.cloth(c,add,s,hem,waist,crotch,top);this.gear(c,add,s);
  return this}
 decal(c){const k=document.createElement('canvas');k.width=512;k.height=256;const x=k.getContext('2d');x.clearRect(0,0,512,256);x.textAlign='center';x.textBaseline='middle';
  x.fillStyle=c.shText2||'#fff';x.font='italic 900 86px "Barlow Condensed",sans-serif';const t=(c.nick||'FADE').toUpperCase().slice(0,12);const w=x.measureText(t).width;x.setTransform(Math.min(1,470/w),0,0,1,256,66);x.fillText(t,0,0);x.setTransform(1,0,0,1,0,0);
  const p=c.pattern||'none';x.save();x.beginPath();x.rect(0,128,512,128);x.clip();if(p!='none'){for(let i=0;i<9;i++){x.globalAlpha=1;x.beginPath();if(p=='flames'){const X=i*64;x.moveTo(X,256);x.quadraticCurveTo(X+6,190,X+34,140);x.quadraticCurveTo(X+30,200,X+64,256)}else if(p=='bolts'){const X=i*64+8;x.moveTo(X+30,134);x.lineTo(X,200);x.lineTo(X+20,200);x.lineTo(X+8,250);x.lineTo(X+46,184);x.lineTo(X+24,184);x.lineTo(X+42,134)}else if(p=='stars'){const X=i*64+30;for(let q=0;q<10;q++){const r=q%2?10:25,a=q*.628-1.57;x.lineTo(X+Math.cos(a)*r,192+Math.sin(a)*r)}}else if(p=='stripes'){x.rect(i*64,128,26,128)}x.fill()}}x.restore();
  this.tex=new T.CanvasTexture(k);this.tex.anisotropy=4;return this.tex}
 cloth(c,add,s,hem,waist,crotch,top){const P=this.P,J=this.J,lo=13524,ix=B['tights.ix'],vi=B['tights.vi'];
  const armW=i=>{let a=0;for(let k=0;k<4;k++){const b=B.sj[i*4+k];if((b>=7&&b<=11)||(b>=13&&b<=17))a+=B.sw[i*4+k]/255}return a};
  const sub=(f,ix=B['tights.ix'])=>{const o=[];for(let i=0;i<ix.length;i+=3)if([0,1,2].some(k=>f(vi[ix[i+k]])))o.push(ix[i],ix[i+1],ix[i+2]);return new Uint16Array(o)};
  const tex=this.decal(c),u={...this.u,uM:{value:col(c.shC||'#1f5a35')},uTr:{value:col(c.shC2||'#f2c321')},uWb:{value:col(c.wbC||c.shC2||'#f2c321')},uDec:{value:tex},uSt:{value:c.shorts=='muay'||!c.shorts?1:c.shorts=='brief'?2:c.shorts=='pants'?3:0},uPat:{value:c.pattern&&c.pattern!='none'?1:0},uTopC:{value:col(c.topC||'#17191d')},uTopC2:{value:col(c.topC2||'#c4442f')},uFab:{value:FAB.indexOf(c.shM||'satin')}};
  { // shorts
   const Q=smooth(P,7,lo,NV,.55),nP=normals(P,vi,ix);for(let i=lo;i<NV;i++){const a=i*3,d=(Q[a]-P[a])*nP[a]+(Q[a+1]-P[a+1])*nP[a+1]+(Q[a+2]-P[a+2])*nP[a+2];if(d<0)for(let k=0;k<3;k++)Q[a+k]-=nP[a+k]*d*.9}const R=new Float32Array(Q);for(let i=lo;i<NV;i++){const x=Q[i*3],y=Q[i*3+1],z=Q[i*3+2];const t=Math.max(0,(J[18].y+.06*s-y)/(J[18].y+.06*s-hem)),sd=Math.sign(x)||1;
    const low=c.shorts=='pants'&&y<J[20].y,kn=low?J[21]:J[20],hp=low?J[20]:J[18],f=Math.min(1,Math.max(0,(hp.y-y)/(hp.y-kn.y))),cx=sd*(hp.x+(kn.x-hp.x)*f)*Math.min(1,t*1.4),cz=hp.z+(kn.z-hp.z)*f+.012*s;let dx=x-cx,dz=z-cz,l=Math.hypot(dx,dz)||1;
    const an=Math.atan2(dz,dx);const fold=Math.sin(an*7+sd*1.3+y*9)*.5+Math.sin(an*11-2)*.5;const fl=(.019+.03*Math.min(1.3,t)**1.2*(c.shorts=='brief'?.25:c.shorts=='pants'?.3:1)+fold*.0065*t)*s;const inner=dx*sd<0?.62:1;
    R[i*3]=x+dx/l*fl*inner;R[i*3+2]=z+dz/l*fl*(dz<0?.9:1);if(R[i*3]*sd<.002&&y<crotch-.01)R[i*3]=.002*sd}
   const f1=i=>P[i*3+1]>hem-.05*s&&P[i*3+1]<waist+.05*s&&armW(i)<.05,sel=sub(f1);const N=normals(R,vi,sel),g=geo(R,N,'tights',sel,[sub(f1,B['tights.l1']),sub(f1,B['tights.l2'])]);
   const sl=this.sleeve=c.shorts=='brief'||c.shorts=='pants'?null:new Sleeve(this,hem,crotch+.075*s);const vel=c.shM=='velvet',foil=c.shM=='foil',PB=VIEW.q>0&&(vel||c.shM=='satin'||!c.shM||foil);if(sl)Object.assign(u,{uCl:{value:sl.u},uLg:{value:sl.leg},uYr:{value:sl.yr}});
   // layered PBR: velvet and satin get a fibre sheen, metallic cloth gets a clear top coat
   const m=patch(PB?new T.MeshPhysicalMaterial({roughness:.5,side:T.DoubleSide,envMapIntensity:.9,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,...(foil?{clearcoat:.5,clearcoatRoughness:.25}:{sheen:vel?1:.45,sheenRoughness:vel?.35:.6,sheenColor:col(c.shC||'#1f5a35').lerp(new T.Color('#fff'),vel?.35:.5)})}):new T.MeshStandardMaterial({roughness:.5,side:T.DoubleSide,envMapIntensity:.9,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),u,{vh:'uniform vec3 uSway;uniform vec4 uHem;uniform float uT;\n'+(sl?CLOTH_VH:''),vb:sl?'transformed+=cloth(vRest);':'{float t=clamp((uHem.z+.05-vRest.y)/(uHem.z+.05-uHem.x),0.,1.2);transformed+=uSway*.9*t*t;}',
    fh:'uniform vec4 uHem,uTop;uniform vec3 uM,uTr,uWb;uniform sampler2D uDec;uniform float uSt,uPat,uFab,uSweat;float gH,gPl,gWt;\n'+WEAVE,
    color:`{float s=uTop.w,y=vRest.y,ax=abs(vRest.x);float sideD=abs(vRest.z-.005);float outer=step(uHem.w,ax);float hem=uHem.x+(uSt==1.?.05*s*exp(-pow(sideD/(.036*s),2.))*outer:0.)+(uSt==2.?.09*s*sst(.05*s,.15*s,ax):0.);
     if(y<hem||y>uHem.y+.004*s)discard;float wb=sst(uHem.y-.062*s,uHem.y-.0605*s,y);float tr=1.-sst(.0125*s,.0135*s,y-hem);if(uSt==1.)tr=max(tr,(1.-sst(.0065*s,.0075*s,sideD-.0))*outer*step(y,uHem.y));else if(uSt<.5)tr=max(tr*.8,(1.-sst(.014*s,.0155*s,sideD))*outer);
     vec3 q=vRest/s;float an=atan(vRest.z,vRest.x);float w=fbm(vec3(q.x*16.,q.y*7.,q.z*16.));gH=w*.012+sin(an*16.+q.y*22.+w*7.)*.0011*(1.-wb);float fw=1.-sst(.35,1.2,max(fwidth(y/s)*155.,fwidth(q.x)*250.));gH*=fw;gH+=fw*wb*(abs(sin(an*42.))*.0035+abs(sin((y-uHem.y)/s*155.))*.0035);gH+=tr*.0015;
     vec3 c=mix(uM,uTr,tr);vec2 d=vec2(vRest.x/(.26*s)+.5,(y-(uHem.y-.056*s))/(.05*s));float fr=step(0.,vRest.z);
     if(uPat>.5&&fr>.5){float px=ax>uHem.w?uHem.w+atan(ax-uHem.w,max(vRest.z-.005,.0)+.02*s)*.1*s:ax;vec2 e=vec2(px*sign(vRest.x)/(.5*s)+.5,(y-uHem.x-.013*s)/(.09*s));if(e.y>0.&&e.y<1.){float a=texture2D(uDec,vec2(e.x,e.y*.5)).a;c=mix(c,uTr,a*(1.-tr));}}
     c=mix(c,uWb*(.8+.2*abs(sin((y-uHem.y)/s*155.))),wb);if(fr>.5&&d.x>0.&&d.x<1.&&d.y>0.&&d.y<1.){float a=texture2D(uDec,vec2(d.x,.5+d.y*.5)).a;c=mix(c,dot(uWb,vec3(.33))>.35?vec3(.015):vec3(.85),a*.92);}
     float pl=1.-max(wb,tr);if(uFab>.5&&uFab<1.5){float nv=saturate(dot(normalize(vNormal),normalize(vViewPosition)));c*=mix(1.,.35+1.9*pow(1.-nv,2.),pl)*(.85+.3*vn(q*300.));}
     else if(uFab>1.5&&uFab<2.5){vec2 k=vec2(an*46.,q.y*300.);k.x+=.5*mod(floor(k.y),2.);vec2 h=fract(k)-.5;float o=(1.-sst(.2,.34,length(h)))*pl*fw;c*=1.-.72*o;gH-=o*.0012;}
     else if(uFab>2.5&&uFab<3.5)c=mix(c,c*1.25+.03,pl);
     else if(uFab>3.5){float k1=fbm(vec3(q.x*11.,q.y*15.,q.z*11.)),k2=fbm(vec3(q.x*13.+9.,q.y*17.,q.z*13.));vec3 cm=c*.55;cm=mix(cm,c,step(.47,k1));cm=mix(cm,c*.22,step(.55,k2));cm=mix(cm,mix(c,uTr,.55),step(.62,k1));c=mix(c,cm,pl);}
     gPl=pl;{// weave: satin floats, twill camo, open mesh, plain cotton; crossfades to a flat average before threads get too small to draw
      float rad=length(vRest.xz-vec2(sign(vRest.x)*.09*s,0.))/s;vec2 tq=vec2(atan(vRest.z,abs(vRest.x)-.09*s)*max(rad,.05)*330.,q.y*330.);float fk=1.-sst(.25,.8,max(fwidth(tq.y),fwidth(q.x*330.)));if(fk>.01){vec3 wv=weave(tq,uFab<.5?2.:uFab>3.5?1.:0.);float am=uFab>.5&&uFab<1.5?.35:uFab>2.5&&uFab<3.5?.25:1.;c*=1.+fk*am*pl*((wv.x-.62)*.55+(wv.z-.5)*.16+(wv.y-.5)*(uFab<.5?.1:.05));gH+=fk*am*pl*wv.x*.0007;}
      vec3 el=weave(vec2(tq.x*.5,q.y*210.),0.);c*=1.+wb*fk*(el.x-.6)*.4;}
     // sweat soaks in from the waistband and between the legs, darkening and flattening the cloth
     gWt=(uFab>2.5&&uFab<3.5?0.:1.)*sst(.55,1.,uSweat)*sst(.35,.62,fbm(vec3(q.x*7.,q.y*4.,q.z*7.))+.42*sst(uHem.y/s-.17,uHem.y/s-.04,q.y)+.25*sst(.1,.02,abs(q.x))-.12);c*=1.-.42*gWt*pl;
     diffuseColor.rgb=c*(.75+.45*w);if(uFab>2.5&&uFab<3.5)diffuseColor.rgb+=.022*pl;if(!gl_FrontFacing)diffuseColor.rgb*=.5;}`,normal:'normal=bumpH(-vViewPosition,normal,gH,1.);',rough:'{float r0=.42+.25*vn(vRest*60.);roughnessFactor=mix(r0,uFab<.5?r0:uFab<1.5?.95:uFab<2.5?.68:uFab<3.5?.2+.12*vn(vRest*90.):.8,gPl);roughnessFactor*=1.-.38*gWt;}',metal:'metalnessFactor=uFab>2.5&&uFab<3.5?.5*gPl:0.;'});
   add(g,m)}
  if(top!='none'){const Q=smooth(P,2,lo,NV,.5),R=new Float32Array(Q);const N0=normals(Q,vi,ix);if(top=='bra'||top=='tank')for(let i=lo;i<NV;i++){const a=i*3,d=(Q[a]-P[a])*N0[a]+(Q[a+1]-P[a+1])*N0[a+1]+(Q[a+2]-P[a+2])*N0[a+2];if(d<0)for(let k=0;k<3;k++)R[a+k]-=N0[a+k]*d}for(let i=lo;i<NV;i++)for(let k=0;k<3;k++)R[i*3+k]+=N0[i*3+k]*(top=='rash'?.004:top=='tee'?.014:.0085)*s;
   const f2=i=>P[i*3+1]>waist-.08*s&&(top=='rash'||top=='tee'||armW(i)<.93),sel=sub(f2);const N=normals(R,vi,sel);
   add(geo(R,N,'tights',sel,[sub(f2,B['tights.l1']),sub(f2,B['tights.l2'])]),patch(new T.MeshStandardMaterial({roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),u,{fh:'uniform vec4 uHem,uTop;uniform vec3 uTopC,uTopC2,jW,jWd;uniform float uSweat;float gH,gWt;\n'+TOPE+WEAVE,
    color:`{float s=uTop.w;vec3 a=vec3(abs(vRest.x),vRest.yz)/s;float sy=uTop.y/s,sx=uTop.z/s;float y=a.y;float e=topE(a,vArm,vRest.z,uTop.x,sy,sx,uHem.y/s-(uTop.x>2.5&&uTop.x<3.5?.045:.014),jW/s,jWd);
     if(e<0.)discard;float w=fbm(vec3(a.x*20.,a.y*9.,a.z*20.));gH=w*.008+(1.-sst(.006,.008,e))*.0014;if(uTop.x>3.5)gH+=(sin(a.y*46.+a.x*30.+w*14.)*.5+.5)*.0035*sst(sy-.05,sy-.3,y);else if(uTop.x<1.5||uTop.x>2.5)gH+=sin(a.y*190.+w*9.)*.0011*sst(sy-.27,sy-.36,y);
     vec3 c=mix(uTopC2,uTopC,sst(.0075,.0085,e));if(uTop.x>1.5&&uTop.x<2.5)c=mix(c,uTopC2,step(.55,fract(a.x*2.6+a.y*1.5))*step(sx,a.x));{vec2 tq=vec2(a.x+a.z*sign(vRest.z)*.6,a.y)*300.;float fk=1.-sst(.25,.8,max(fwidth(tq.x),fwidth(tq.y)));
      // jersey knit: columns of little V stitches
      vec2 k=vec2(tq.x*.55,tq.y*.6);float cx=abs(fract(k.x)-.5)*2.;float st=.5+.5*cos((k.y+cx*.55)*6.283);float h=st*(1.-cx*cx*.6);c*=1.+fk*((h-.45)*.42+(h31(vec3(floor(k.x),2.,3.))-.5)*.1);gH+=fk*h*.0008;}
     gWt=sst(.55,1.,uSweat)*sst(.38,.62,fbm(vec3(a.x*6.,a.y*4.,a.z*6.))+.4*sst(.09,.0,a.x)*sst(sy-.3,sy-.05,y)-.05);c*=1.-.4*gWt;
     diffuseColor.rgb=c*(.75+.4*w);if(!gl_FrontFacing)diffuseColor.rgb*=.3;}`,rough:'roughnessFactor*=1.-.35*gWt;',normal:'normal=bumpH(-vViewPosition,normal,gH,1.);'}))}
 }
 gear(c,add,s){const G=new Gear(),J=this.J,P=this.P,N=this.N,R=rnd(77),H=c.hair||{},hc=H.color||'#0d0a09',hj=J[5],HT=J[36].y-hj.y;
  const hairM=[.62,0,1],clothM=[.85,0,2],metal=[.22,1,0],leather=[.36,0,3];
  // scalp sampling
  const vi=B['body.vi'],ix=B['body.ix'],tri=[];const q=(i,o)=>o.set((P[i*3]-hj.x)/HT,(P[i*3+1]-hj.y)/HT,(P[i*3+2]-hj.z)/HT);const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
  const line=z=>{let l=.30+.40*ss(.18,.62,z);return l+(.02-l)*ss(-.05,-.42,z)};const a=V(),b=V(),d=V();
  for(let i=0;i<ix.length;i+=3){const A=vi[ix[i]],Bb=vi[ix[i+1]],C=vi[ix[i+2]];if(B.sj[A*4]!=5)continue;q(A,a);q(Bb,b);q(C,d);const y=(a.y+b.y+d.y)/3,z=(a.z+b.z+d.z)/3;if(y-line(z)<-.02)continue;if(B['body.uv'][ix[i]*2]>.8&&Math.min(Math.abs(B['body.uv'][ix[i]*2+1]-.625),Math.abs(B['body.uv'][ix[i]*2+1]-.343))<.045)continue;tri.push([A,Bb,C,y-line(z),b.sub(a).cross(d.sub(a)).length()])}
  let tot=0;const cum=tri.map(t=>tot+=t[4]);const samp=()=>{const r=R()*tot;let l=0,h=cum.length-1;while(l<h){const m=l+h>>1;cum[m]<r?l=m+1:h=m}const t=tri[l];let u=R(),v=R();if(u+v>1){u=1-u;v=1-v}const p=V(),n=V();[[t[0],1-u-v],[t[1],u],[t[2],v]].forEach(([i,w])=>{p.x+=P[i*3]*w;p.y+=P[i*3+1]*w;p.z+=P[i*3+2]*w;n.x+=N[i*3]*w;n.y+=N[i*3+1]*w;n.z+=N[i*3+2]*w});return{p,n:n.normalize(),h:t[3],y:(p.y-hj.y)/HT}};
  const spaced=(n,min,f)=>{const o=[];for(let t=0;t<n*30&&o.length<n;t++){const e=samp();if(f&&!f(e))continue;if(o.every(k=>k.p.distanceTo(e.p)>min))o.push(e)}return o};
  const strand=(e,L,r,curl,grav,out,seg,sides,sway,back=0,hc=H.color||'#0d0a09',shd=null)=>{const pts=[],p=e.p.clone().addScaledVector(e.n,-.004*s),v=e.n.clone();v.x+=(R()-.5)*out;v.z+=(R()-.5)*out;if(back){v.z-=back*Math.max(0,(p.z-hj.z)/(HT*.5)+.55);v.y+=.25*back}v.normalize();const ph=R()*6.3,cen=V(hj.x,hj.y+HT*.5,hj.z);for(let i=0;i<=seg;i++){const t=i/seg;pts.push(p.clone().add(V(Math.cos(ph+t*curl),0,Math.sin(ph+t*curl)).multiplyScalar(r*.8*Math.min(1,t*4))));v.y-=grav*(.5+t);v.normalize();p.addScaledVector(v,L/seg);const dd=p.clone().sub(cen);dd.z*=.86;dd.y*=.9;const mr=HT*.56+r;if(dd.length()<mr&&t>.15)p.addScaledVector(p.clone().sub(cen).normalize(),mr-dd.length())}
   G.tube(pts,t=>r*(t>.93?.45:1)*(.9+.18*Math.sin(t*26+ph)),sides,hc,shd?[.86,0,1]:hairM,5,sway,shd||((t,k)=>.65+.6*t+.3*Math.sin(t*30+k*6.28)))};
  // hair that lies down: it follows the scalp back from the face, then falls behind the shoulders
  const drape=(e,L,r,wave,smooth,hc=H.color||'#0d0a09',shd=null,lump=0)=>{const p=e.p.clone().addScaledVector(e.n,-.003*s),cen=V(hj.x,hj.y+HT*.5,hj.z),sd=Math.sign(p.x-hj.x)||1,ph=R()*6.3,sh=.72+R()*.45,seg=smooth?13:15,pts=[],v=V(),f=V(),n=V(),lift=(.004+.014*R())*s,wob=R()-.5;
   for(let i=0;i<=seg;i++){const t=i/seg;pts.push(p.clone().add(V(Math.sin(ph+t*wave),0,Math.cos(ph+t*wave)).multiplyScalar(wave>5?.011*s*Math.min(1,t*2.5):r*.5*t)));n.copy(p).sub(cen);n.z*=.86;n.y*=.9;const d=n.length(),on=d<HT*.66&&p.y>hj.y+HT*.12;
    if(on){if(lump==3)f.set(sd*(.22+wob*.15),-1,.1+wob*.1).normalize();else f.set(sd*(.32+wob*.3),p.z>cen.z?-.12:-.9,p.z>cen.z-HT*.1?-1:-.35).normalize();n.normalize();f.addScaledVector(n,-f.dot(n)).normalize();v.lerp(f,i?.55:1).normalize()}else{v.x*=.3;v.z*=.6;v.y-=.6;v.normalize()}
    p.addScaledVector(v,L/seg);const q=p.clone().sub(cen);q.z*=.86;q.y*=.9;const mr=HT*(.5+.045*Math.min(1,t*4))+lift*Math.min(1,t*3);q.x*=1.1;if(q.length()<mr)p.addScaledVector(p.clone().sub(cen).normalize(),mr-q.length());
    if(p.y<hj.y+HT*.1){const k=Math.min(1,(hj.y+HT*.1-p.y)/(.1*s)),fw=lump>1,z=fw?hj.z+(.03+.1*k)*s+lift:hj.z-(.055+.085*k)*s-lift;if(fw?p.z<z:p.z>z)p.z+=(z-p.z)*.6;p.x+=(hj.x+sd*Math.max(.012*s,Math.min(Math.abs(p.x-hj.x)*1.03,.14*s))-p.x)*.6}}
   G.tube(pts,t=>r*(t>.9?.55:1)*(smooth?1:lump?.82+.2*Math.sin(t*21+ph)+.13*Math.sin(t*47+ph*3.1):.9+.18*Math.sin(t*34+ph)),smooth?3:5,hc,lump?[.86,0,1]:hairM,5,lump?.075:.05,shd||((t,k)=>smooth?sh*(.85+.4*t):.65+.6*t+.3*Math.sin(t*38+k*6.28)))};
  const st=c.durag?'none':H.style||'twists',L=(H.len??.5);
  if(st=='twists')for(const e of spaced(250,.0088*s,e=>e.h>.0&&e.y>.3+.33*(H.fade??1)))strand(e,(.022+.05*L)*(.7+R()*.55)*s,.0054*s,9,.34,.9,7,5,.012);
  if(st=='locs'&&L>1)for(const e of spaced(190,.0105*s,e=>e.h>.02))drape(e,(.14+.24*L)*(.8+R()*.35)*s,.0058*s,2.5,0);else if(st=='locs')for(const e of spaced(150,.012*s,e=>e.h>.03))strand(e,(.1+.24*L)*(.85+R()*.3)*s,.0056*s,7,.42,.35,12,5,.055);
  // bantu knots on locs: four fat knots across the crown, the front locs pulled up into them, everything else hanging long
  if(st=='bantu'){const cen=V(hj.x,hj.y+HT*.5,hj.z),sc=spaced(1100,.0016*s),near=d=>{let b=-9,o=null;for(const e of sc){const k=e.p.clone().sub(cen).normalize().dot(d);if(k>b){b=k;o=e}}return o},b0=new T.Color(hc),lt=b0.r*.3+b0.g*.6+b0.b*.1>.03,tint=()=>{const c=b0.clone(),h={};c.getHSL(h);c.setHSL((h.h+(lt?(R()-.35)*.035:0)+1)%1,h.s*(.85+R()*.25),h.l*(.72+R()*.6));return '#'+c.getHexString()},dk=(ln,a)=>(t,k)=>(lt?.16+.84*ss(0,ln,t):.7+.3*t)*(.84+.22*Math.sin(t*a+k*6.28)+.1*Math.sin(t*a*2.3)),M=[.84,0,1];
   const kn=[-1,1].flatMap(m=>[[.36,.93,.2],[.93,.36,.06]].map(([x,y,z])=>near(V(x*m,y,z).normalize())));
   for(const e of kn){const n=e.n.clone().lerp(e.p.clone().sub(cen).normalize(),.6).normalize(),x=V().crossVectors(n,Math.abs(n.y)>.9?V(0,0,1):V(0,1,0)).normalize(),y=V().crossVectors(n,x);
    // three locs twisted together, wrapped round and round and up into a bun
    for(let q=0;q<3;q++){const pts=[],ph=q*2.09+R(),W=.0235*s,hh=.05*s,tn=2.5,wob=R()*6;for(let i=0;i<=44;i++){const t=i/44,a=ph+t*tn*6.283,r=W*(t<.12?.55+.45*t/.12:1)*Math.sqrt(Math.max(.02,1-Math.pow(Math.max(0,t-.12)/.9,2.4)))*(1+.07*Math.sin(a*2.7+wob));pts.push(e.p.clone().addScaledVector(n,-.002*s+hh*Math.pow(t,.9)+.0035*s*Math.sin(a*3+wob)).addScaledVector(x,Math.cos(a)*r).addScaledVector(y,Math.sin(a)*r))}
     G.tube(pts,t=>(.0082+.0012*Math.sin(t*40+wob))*s,6,tint(),M,5,0,(t,k)=>(lt?.42+.58*ss(0,.16,t):.8)*(.8+.3*Math.sin(t*120+k*6.28)))}
    // one loose tail that did not make it in
    strand({p:e.p.clone().addScaledVector(n,.012*s),n:x.clone().multiplyScalar(R()<.5?-1:1),h:1},.045*s,.0045*s,3,.5,.4,6,5,.02,0,tint(),dk(.1,30))}
   // the front section, combed back and up to its knot
   for(const e of spaced(64,.0088*s,e=>e.h>.012&&e.p.z>hj.z+HT*.02&&e.y>.42)){let b=null,bd=9;for(const k of kn){const d=k.p.distanceTo(e.p);if(d<bd){bd=d;b=k}}if(bd<.02*s)continue;const A=e.p.clone().sub(cen),B2=b.p.clone().sub(cen),ra=A.length(),rb=B2.length(),pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(A.clone().lerp(B2,t).normalize().multiplyScalar(ra+(rb-ra)*t+.0035*s+.004*s*Math.sin(t*3.14)).add(cen))}G.tube(pts,()=>.0047*s,5,tint(),M,5,0,(t,k)=>(lt?.1+.5*t*t:.7)*(.85+.25*Math.sin(t*34+k*6.28)))}
   for(const e of spaced(230,.0078*s,e=>e.h>.012&&(e.p.z<=hj.z+HT*.02||e.y<.42)&&kn.every(k=>k.p.distanceTo(e.p)>.024*s))){const side=Math.abs(e.p.x-hj.x)>.045*s&&e.p.z>hj.z-HT*.3;drape(e,(.27+.13*L)*(.86+R()*.24)*s,(.0052+.0016*R())*s,2+R()*2,0,tint(),dk(.26,34),side?3:1)}
   for(const m of [-1,1])for(const z of [.72,.6]){const e=near(V(m*.55,.42,z).normalize());drape(e,(.25+.1*L)*(z>.7?.9:1)*s,.0046*s,2.4,0,tint(),dk(.2,34),3)}}
  // low taper: a full sponge-curled top, faded only at the temples and nape
  if(st=='taper')for(const e of spaced(540,.0057*s,e=>e.h>.025))strand(e,(.012+.024*L)*(.8+R()*.4)*Math.min(1,.4+e.h*2.6)*s,.0054*s,14,.2,1.5,5,4,.003);
  if(st=='freeform'){const pal=['#d3a759','#b27f3c','#e3c586','#96652c','#c99a4e'].map((x,i)=>{const b=new T.Color(hc),l=b.r*.3+b.g*.6+b.b*.1;return '#'+(l>.18?b.lerp(new T.Color(x),.6):b.multiplyScalar([1,1.7,.8,2.3,1.3][i])).getHexString()}),dk=new T.Color(hc).g<.15,Sh=L<.6,shade=(ln,ph)=>(t,k)=>(dk?.6+.5*t:.13+.72*ss(0,ln,t))*(.82+.28*Math.sin(t*31+ph+k*6.28)+.12*Math.sin(t*67+ph*2));
   for(const e of spaced(200,.0098*s,e=>e.h>.02)){const u=R(),ph=R()*6.3,c=pal[R()*5|0],fat=(.0045+.0042*R()*R()+.0006)*s;if(u<(Sh?.5:.62))drape(e,(Sh?.1+.2*L*(.4+R()*.9):.2+.25*L*(.45+R()*.75))*s,fat,2.2+R()*2.4,0,c,shade(.24,ph),e.p.z>hj.z+.01*s&&Math.abs(e.p.x-hj.x)>.03*s?2:1);else strand(e,(.05+.1*Math.max(.5,L)*R()+.03*R())*s,fat*.92,4+R()*3,.36+R()*.26,.8,10,5,.045,0,c,shade(.55,ph))}}
  if(st=='long')for(const e of spaced(H.fine?760:440,(H.fine?.0044:.0061)*s,e=>e.h>.002))drape(e,(.17+.27*L)*(.88+R()*.2)*s,(H.fine?.0038:.0054)*s,H.wave?13:2,1);
  if(st=='bushy')for(const e of spaced(430,.0062*s,e=>e.h>.02))strand(e,(.045+.065*L)*(.55+R()*.6)*s,.0098*s,17,.2,2.1,7,5,.014);
  if(st=='curls')for(const e of spaced(300,.0078*s,e=>e.h>.0&&e.y>.3+.33*(H.fade??1)))strand(e,(.03+.03*L)*s,.0042*s,16,.1,1.1,7,4,.006);
  if(st=='wild')for(const e of spaced(330,.0076*s,e=>e.h>.01))strand(e,(.06+.13*L)*(.55+R()*.9)*s,.0036*s,5,.13,1.5,8,4,.03);
  if(st=='mohawk')for(const e of spaced(130,.0075*s,e=>Math.abs(e.p.x-hj.x)<.02*s&&e.h>.05))strand(e,(.035+.05*L)*(.85+R()*.3)*s,.005*s,5,-.02,.3,5,5,.01);
  if(st=='afro')for(const e of spaced(420,.0062*s,e=>e.h>.02))strand(e,(.03+.05*L)*(.9+R()*.15)*s,.0085*s,14,-.01,.5,4,4,.004);
  if(st=='cornrows'||st=='ponytail'){const n=9;for(let r=0;r<n;r++){const x0=(r/(n-1)-.5)*2;const pts=[];for(let i=0;i<=22;i++){const t=i/22,th=.95-t*(2.35),dir=V(x0*.8*Math.sin(Math.min(1,.45+t)*2.2),Math.cos(th)*1,Math.sin(th)*1).normalize();const o=V(hj.x,hj.y+HT*.5,hj.z);let best=-1,bp=null;for(const e of this._sc||(this._sc=spaced(900,.002*s))){const k=e.p.clone().sub(o).normalize().dot(dir);if(k>best){best=k;bp=e}}const rr=bp.p.distanceTo(o)*best;pts.push(o.clone().addScaledVector(dir,rr+.002*s))}
    if(st=='cornrows'){const e=pts[22].clone();for(let i=1;i<5;i++)pts.push(e.clone().add(V(0,-.02*i*s*(1+L),-.004*i*s)))}
    G.tube(pts,t=>(.0062+.0014*Math.sin(t*95))*s,6,hc,hairM,5,st=='cornrows'?.01:0,(t,k)=>.75+.4*Math.sin(t*95+k*6))}delete this._sc;
   if(st=='ponytail'){const o=V(hj.x,hj.y+HT*.82,hj.z-HT*.52);G.ball(o,.02*s,c.shC2||'#f2c321',clothM,5);for(let k=0;k<26;k++){const pts=[],p=o.clone().add(V((R()-.5)*.016*s,(R()-.5)*.016*s,0)),v=V((R()-.5)*.3,.25,-1);const n=14;for(let i=0;i<=n;i++){pts.push(p.clone());v.y-=.32;v.normalize();p.addScaledVector(v,(.13+.25*L)*s/n)}G.tube(pts,t=>.0062*s*(1-t*.5),5,hc,hairM,5,.09,(t,q)=>.7+.5*Math.sin(t*60+k))}}}
  // gloves
  for(const sd of [0,1]){const w=J[sd?17:11],k3=J[sd?32:28],id=J[sd?33:29],pk=J[sd?34:30],y=k3.clone().sub(w).normalize(),x=id.clone().sub(pk).normalize();const z=V().crossVectors(x,y).normalize();x.crossVectors(y,z).normalize();if(!sd)z.negate();/* the side the fingers curl to */const fl=!sd;
    this.palm=this.palm||[];this.palm[sd]=z.clone();
    if(c.hands=='gloves'){const k=1.1*s,M=gloveMesh(VIEW.q>1?.0040:VIEW.q>0?.0047:.0056),GP=M.p,bn=sd?17:11,fb=sd?16:10,c1=col(c.handC||'#15171a'),c2=col(c.handC2||'#c4442f'),c3=col('#0c0d0f'),th=c2.clone().lerp(col(c2.r*.3+c2.g*.6+c2.b*.1>.25?'#15171a':'#efe6d4'),.55),d=V();
     // measure this fighter's own wrist and forearm so the cuff sits snug on it
     const lv=[-.035,-.1].map(Y=>{const e=[9,-9,9,-9];for(let i=0;i<13380;i++){let W=0;for(let q=0;q<4;q++)if(B.sj[i*4+q]==bn||B.sj[i*4+q]==fb)W+=B.sw[i*4+q];if(W<110)continue;d.set(P[i*3],P[i*3+1],P[i*3+2]).sub(w);if(Math.abs(d.dot(y)-Y*k)>.016*s)continue;const X=d.dot(x),Z=d.dot(z);e[0]=Math.min(e[0],X);e[1]=Math.max(e[1],X);e[2]=Math.min(e[2],Z);e[3]=Math.max(e[3],Z)}
      if(e[1]<e[0])return{x:0,z:0,a:1,b:1};const r=[.0408+.05*Math.max(0,-.06-Y),.0348+.045*Math.max(0,-.06-Y)],cl=v=>Math.max(.72,Math.min(1.5,v));return{x:(e[0]+e[1])/2,z:(e[2]+e[3])/2,a:cl(((e[1]-e[0])/2+.0045*s)/(r[0]*k)),b:cl(((e[3]-e[2])/2+.0045*s)/(r[1]*k))}});
     const put=(X,Y,Z,o)=>{const u=ss(0,-.034,Y),t=Math.max(0,Math.min(1,(-.035-Y)/.065)),m=q=>lv[0][q]+(lv[1][q]-lv[0][q])*t;const px=X*k*(1+(m('a')-1)*u)+m('x')*u,pz=Z*k*(1+(m('b')-1)*u)+m('z')*u,py=Y*k;return (o||V()).copy(w).addScaledVector(x,px).addScaledVector(y,py).addScaledVector(z,pz)};
     const n=GP.length/3,o=new Float32Array(GP.length),nn=new Float32Array(GP.length),v0=G.b.length,wt=Y=>Math.round(150*ss(-.02,-.1,Y));for(let i=0;i<n;i++){put(GP[i*3],GP[i*3+1],GP[i*3+2],d);o[i*3]=d.x;o[i*3+1]=d.y;o[i*3+2]=d.z;d.set(0,0,0).addScaledVector(x,M.n[i*3]).addScaledVector(y,M.n[i*3+1]).addScaledVector(z,M.n[i*3+2]);nn[i*3]=d.x;nn[i*3+1]=d.y;nn[i*3+2]=d.z}
     const strap=[.4,0,3];G.raw(o,M.ix,0,leather,bn,fl,i=>M.z[i]==2?[c3,clothM]:[c1,M.s[i]>.004?strap:leather],nn);for(let i=0;i<n;i++)if(M.z[i]!=2)G.g[v0+i]=Math.max(1,Math.min(239,120+M.s[i]*2e4));for(let i=0;i<n;i++){const q=wt(GP[i*3+1]);if(q)G.x[v0+i]=[fb,q]}
     // piping, and stitches that really are short runs of thread
     for(const e of seams()){const L=e.p.map(q=>put(...q)),Y=e.p[0][1],v1=G.b.length;if(e.k=='p')G.tube(L,.0015*k,5,c2.clone().multiplyScalar(.8),strap,bn);else if(e.k=='d')G.tube(L,.0013*k,4,c3,clothM,bn);else{const cv=[];for(let i=1;i<L.length;i++){const A=L[i-1],Bq=L[i],N=Math.max(1,Math.round(A.distanceTo(Bq)/(.0052*k)));for(let q=0;q<N;q++)cv.push(A.clone().lerp(Bq,(q+.18)/N),A.clone().lerp(Bq,(q+.82)/N))}if(VIEW.q>0)for(let i=0;i<cv.length;i+=2)G.tube([cv[i],cv[i+1]],.0006*k,3,th,clothM,bn);else G.tube(L,.0005*k,3,th,clothM,bn)}
      const q=wt(Y);if(q)for(let i=v1;i<G.b.length;i++)G.x[i]=[fb,q]}
     // the label on the back of the strap
     const LB=this._lb||(this._lb={p:[],n:[],u:[],i:[],s:[],w:[]}),pt=gPatch(),b0=LB.p.length/3;for(let i=0;i<pt.p.length;i+=3){put(pt.p[i],pt.p[i+1],pt.p[i+2],d);LB.p.push(d.x,d.y,d.z);LB.n.push(-z.x,-z.y,-z.z);const q=wt(pt.p[i+1]);LB.s.push(bn,fb,0,0);LB.w.push(255-q,q,0,0)}pt.uv.forEach((q,i)=>LB.u.push(i%2||!fl?q:1-q));for(let i=0;i<pt.ix.length;i+=3)fl?LB.i.push(b0+pt.ix[i],b0+pt.ix[i+2],b0+pt.ix[i+1]):LB.i.push(b0+pt.ix[i],b0+pt.ix[i+1],b0+pt.ix[i+2])}}
  if(this._lb){const L=this._lb,g=new T.BufferGeometry();delete this._lb;g.setAttribute('position',qp(L.p));g.setAttribute('normal',qn(L.n,null,Int8Array,127));g.setAttribute('uv',new T.Float32BufferAttribute(L.u,2));g.setAttribute('skinIndex',new T.BufferAttribute(Uint8Array.from(L.s),4));g.setAttribute('skinWeight',new T.BufferAttribute(Uint8Array.from(L.w),4,true));g.setIndex(L.i);add(g,patch(new T.MeshStandardMaterial({map:gloveLabel(c.handC||'#15171a',c.handC2||'#c4442f'),roughness:.55,envMapIntensity:.6}),this.u,{}),false)}
  // ring helper around a limb
  const around=(b0,b1,t,pad,bones,n=40)=>{const A=J[b0],Bq=J[b1],o=A.clone().lerp(Bq,t),ax=Bq.clone().sub(A).normalize(),u=V(0,0,1).addScaledVector(ax,-ax.z).normalize(),w=V().crossVectors(ax,u),rad=new Float32Array(n);for(let i=0;i<13380;i++){let W=0;for(let k=0;k<4;k++)if(bones.includes(B.sj[i*4+k]))W+=B.sw[i*4+k];if(W<120)continue;const p=V(P[i*3],P[i*3+1],P[i*3+2]).sub(o);if(Math.abs(p.dot(ax))>.03*s)continue;const x=p.dot(u),y=p.dot(w),k=((Math.atan2(y,x)/6.2832+1)%1*n)|0;for(const e of [-2,-1,0,1,2])rad[(k+e+n)%n]=Math.max(rad[(k+e+n)%n],Math.hypot(x,y))}
   let m=0;for(const r of rad)m+=r/n;return(a)=>{const f=((a/6.2832%1)+1)%1*n,i=f|0,r=(rad[i]||m)*(1-f+i)+(rad[(i+1)%n]||m)*(f-i);return o.clone().addScaledVector(u,Math.cos(a)*(r+pad)).addScaledVector(w,Math.sin(a)*(r+pad))}};
  const rope=(f,ax,r,cs,bone,tw=16)=>{cs.forEach((cc,k)=>{const pts=[];for(let i=0;i<=72;i++){const a=i/72*6.2832,p=f(a),ph=a*tw+k*6.2832/cs.length,o=p.clone().sub(f(a+3.1416)).normalize();pts.push(p.addScaledVector(o,Math.cos(ph)*r*.75).addScaledVector(ax,Math.sin(ph)*r*.95))}G.tube(pts,r,6,cc,clothM,bone)})};
  if(c.armband)for(const sd of [0,1]){const b0=sd?13:7,b1=sd?15:9,ax=J[b1].clone().sub(J[b0]).normalize(),f=around(b0,b1,.5,.003*s,sd?[14]:[8]);rope(f,ax,.0048*s,[c.abC||'#1f5a35',c.abC2||'#f2c321',c.abC2||'#f2c321'],sd?14:8);
    const kn=f(sd?2.2:-2.2),out=kn.clone().sub(f((sd?2.2:-2.2)+3.1416)).normalize();G.ball(kn,.0095*s,c.abC2||'#f2c321',clothM,sd?14:8);for(let k=0;k<5;k++){const pts=[],v=out.clone().add(V((R()-.5)*.6,(R()-.2)*.7,(R()-.5)*.6)).normalize(),p=kn.clone();for(let i=0;i<=6;i++){pts.push(p.clone());v.y-=.12;v.normalize();p.addScaledVector(v,.0115*s)}G.tube(pts,t=>(.0026+.0018*(t>.8))*s,4,k%2?c.abC||'#1f5a35':c.abC2||'#f2c321',clothM,sd?14:8,.03)}}
  const headRing=(yy,pad,tilt=0)=>{const n=48,o=V(hj.x,hj.y+HT*yy,hj.z+HT*.02),rad=new Float32Array(n);for(let i=0;i<13380;i++){if(B.sj[i*4]!=5)continue;const x=P[i*3]-o.x,z=P[i*3+2]-o.z,y=P[i*3+1]-o.y-z*tilt;if(Math.abs(y)>.012*s)continue;const k=((Math.atan2(z,x)/6.2832+1)%1*n)|0;for(const e of [-1,0,1])rad[(k+e+n)%n]=Math.max(rad[(k+e+n)%n],Math.hypot(x,z))}let m=0;for(const r of rad)m+=r/n;return a=>{const f=((a/6.2832%1)+1)%1*n,i=f|0,r=(rad[i]||m)*(1-f+i)+(rad[(i+1)%n]||m)*(f-i)+pad;return V(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*tilt,o.z+Math.sin(a)*r)}};
  if(c.headband=='mongkol'){const f=headRing(.72,.008*s,.12);rope(f,V(0,1,0),.0068*s,[c.hbC||'#f2c321',c.hbC2||'#c4442f',c.hbC||'#f2c321'],5,14);const b=f(-1.57);for(let k=0;k<3;k++){const pts=[],p=b.clone(),v=V((k-1)*.35,.1,-1);for(let i=0;i<=9;i++){pts.push(p.clone());v.y-=.28;v.normalize();p.addScaledVector(v,.02*s)}G.tube(pts,.004*s,5,k%2?c.hbC2||'#c4442f':c.hbC||'#f2c321',clothM,5,.08)}}
  else if(c.headband=='band'){const f=headRing(.7,.0035*s,.1);for(const o of [-.012,-.004,.004,.012]){const pts=[];for(let i=0;i<=60;i++){const p=f(i/60*6.2832);p.y+=o*s;pts.push(p)}G.tube(pts,.0062*s,5,c.hbC||'#c4442f',clothM,5)}const b=f(-1.57);for(let k=0;k<2;k++){const pts=[],p=b.clone(),v=V(k?.4:-.4,.2,-1);for(let i=0;i<=8;i++){pts.push(p.clone());v.y-=.3;v.normalize();p.addScaledVector(v,.02*s)}G.tube(pts,.007*s,4,c.hbC||'#c4442f',clothM,5,.1)}}
  if(c.durag){const n=[...new Set(tri.flatMap(t=>t.slice(0,3)))],mp=new Map(n.map((v,i)=>[v,i])),o=new Float32Array(n.length*3);n.forEach((v,i)=>{for(let k=0;k<3;k++)o[i*3+k]=P[v*3+k]+N[v*3+k]*.0062*s});const cc=col(c.durC||'#15171b');G.raw(o,tri.flatMap(t=>t.slice(0,3).map(v=>mp.get(v))),0,clothM,5,false,()=>[cc,[.42,0,2]]);const b=V(hj.x,hj.y+HT*.2,hj.z-HT*.5);for(let k=0;k<4;k++){const pts=[],p=b.clone(),v=V((k-1.5)*.35,.1,-1);for(let i=0;i<=9;i++){pts.push(p.clone());v.y-=.3;v.normalize();p.addScaledVector(v,.018*s)}G.tube(pts,t=>(.006+t*.004)*s,5,c.durC||'#15171b',[.42,0,2],5,.08)}}
  if(c.earring){const g=c.earring=='silver'?'#d8dde2':'#ffc94d';for(const sd of [-1,1]){let bx=0,bp=null;for(let i=0;i<13380;i++)if(B.sj[i*4]==5){const y=(P[i*3+1]-hj.y)/HT;if(y>.1&&y<.17&&P[i*3]*sd>bx){bx=P[i*3]*sd;bp=V(P[i*3],P[i*3+1],P[i*3+2])}}const pts=[];for(let i=0;i<=20;i++){const a=i/20*6.2832;pts.push(bp.clone().add(V(Math.cos(a)*.0025*sd*s,Math.sin(a)*.008*s-.007*s,Math.cos(a)*.0075*s)))}G.tube(pts,.0017*s,6,g,metal,5)}}
  if(c.chain){const g=c.chain=='silver'?'#d8dde2':'#ffc94d',pts=[],o=J[4];for(let i=0;i<=96;i++){const a=i/96*6.2832,f=Math.cos(a);const x=Math.sin(a)*.082*s,z0=f;let y=o.y+(.012-.105*Math.max(0,f)**1.4)*s;let best=-9;const tz=f>0?1:-1;for(let k=0;k<13380;k+=1){if(Math.abs(P[k*3]-o.x-x)<.014*s&&Math.abs(P[k*3+1]-y)<.016*s)best=Math.max(best,P[k*3+2]*tz)}let zz=Math.abs(f)<.3||best<-8?o.z+f*.06*s:best*tz+tz*.004*s;if(Math.abs(f)<.42){let top=-9;for(let k=0;k<13380;k++)if(Math.abs(P[k*3]-o.x-x)<.016*s&&Math.abs(P[k*3+2]-zz)<.022*s&&P[k*3+1]<o.y+.05*s&&P[k*3+1]>top)top=P[k*3+1];if(top>-8)y=Math.min(top+.005*s,o.y-.012*s)}pts.push(V(o.x+x,y,zz))}
   for(let t=0;t<2;t++)for(let i=1;i<96;i++)pts[i].copy(pts[i].clone().multiplyScalar(.5).addScaledVector(pts[i-1],.25).addScaledVector(pts[i+1],.25));G.tube(pts,t=>(.0026+.0011*Math.sin(t*420))*s,6,g,metal,3);G.ball(pts[0].clone().add(V(0,-.012*s,.004*s)),.011*s,g,metal,3,[1,1.2,.4])}
  if(c.ankles=='shins')for(const sd of [0,1]){const A=J[sd?25:20],Bq=J[sd?26:21],ax=Bq.clone().sub(A),L2=ax.lengthSq(),bn=sd?25:20,mp=new Map(),o=[],ti=[],tt=[];for(let i=0;i<ix.length;i+=3){const t3=[vi[ix[i]],vi[ix[i+1]],vi[ix[i+2]]];if(!t3.every(v=>{if(B.sj[v*4]!=bn&&B.sj[v*4+1]!=bn)return 0;const t=V(P[v*3],P[v*3+1],P[v*3+2]).sub(A).dot(ax)/L2;return t>.06&&t<.86&&N[v*3+2]>-.45}))continue;for(const v of t3){if(!mp.has(v)){mp.set(v,o.length/3);const t=V(P[v*3],P[v*3+1],P[v*3+2]).sub(A).dot(ax)/L2,e=Math.min(1,Math.min((t-.04)*9,(.9-t)*9,(N[v*3+2]+.5)*2.4)),h=(.004+.017*Math.max(0,e))*s;tt.push(t);for(let k=0;k<3;k++)o.push(P[v*3+k]+N[v*3+k]*h)}ti.push(mp.get(v))}}const c1=col(c.ankC||'#15171a'),c2=col(c.ankC2||'#c4442f');G.raw(new Float32Array(o),ti,0,leather,bn,false,i=>[tt[i]<.2||tt[i]>.74?c2:c1,leather])}
  if(c.shades){const y=hj.y+HT*.47;let z=0;for(let i=0;i<13380;i++)if(Math.abs(P[i*3+1]-y)<.01&&Math.abs(P[i*3])<.02)z=Math.max(z,P[i*3+2]);for(const sd of [-1,1])G.ball(V(sd*.034*s,y,z-.004*s),.027*s,'#07080a',[.08,.4,0],5,[1.05,.72,.35]);G.tube([V(-.012*s,y+.006*s,z+.004*s),V(0,y+.009*s,z+.006*s),V(.012*s,y+.006*s,z+.004*s)],.003*s,5,'#ffc94d',metal,5);for(const sd of [-1,1])G.tube([V(sd*.06*s,y,z-.01*s),V(sd*.078*s,y,z-.04*s),V(sd*.082*s,y,z-.1*s)],.0026*s,5,'#07080a',metal,5)}
  if(!G.b.length)return;
  const gm=c.glM||'leather',coat={patent:[1,.06],carbon:[1,.12],chrome:[.6,.05],leather:[.25,.4]}[gm];add(G.geo(),patch(VIEW.q>0&&coat&&(c.hands=='gloves'||c.ankles=='shins')?new T.MeshPhysicalMaterial({roughness:.6,envMapIntensity:.6,metalness:1,clearcoat:coat[0],clearcoatRoughness:coat[1]}):new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.6,metalness:1}),{...this.u,uGl:{value:GLV.indexOf(c.glM||'leather')},uG1:{value:col(c.handC||'#15171a')},uG2:{value:col(c.handC2||'#c4442f')}},{vh:'attribute vec4 aMat,aCol;varying vec3 vMat,vCol;varying float vG;uniform vec3 uSway;uniform float uT;\n',vb:'vMat=aMat.xyz*vec3(1.,1.,5.1);vCol=aCol.rgb*aCol.rgb;vG=aCol.a;float aSway=aMat.w*.255;transformed+=(uSway*22.+vec3(sin(uT*5.+vRest.y*30.),0.,cos(uT*4.3+vRest.x*30.))*.05)*aSway;',fh:'varying vec3 vMat,vCol;varying float vG;uniform vec3 uG1,uG2;uniform float uGl;float gH,gW;\n',
   color:'diffuseColor.rgb=vCol;if(vG<.96){float e=max(fwidth(vG),.004),k=(vG-.47)/e;diffuseColor.rgb=mix(uG1,uG2,clamp(k+.5,0.,1.))*(1.-.45*exp(-pow((vG-.47)*17.,2.)));}gH=0.;gW=0.;if(vMat.z>.5&&vMat.z<1.5){gH=0.;}else if(vMat.z>1.5&&vMat.z<2.5)gH=vn(vRest*1500.)*.0009;else if(vMat.z>2.5){float gr=vn(vRest*420.);gH=gr*.00022+fbm(vRest*46.)*.0013;if(uGl>.5&&uGl<1.5)gH=fbm(vRest*30.)*.0022;else if(uGl>1.5&&uGl<2.5){gH=fbm(vRest*70.)*.002;diffuseColor.rgb*=.7+.45*fbm(vRest*60.);}else if(uGl>2.5&&uGl<3.5){vec2 k=vec2(vRest.x+vRest.z,vRest.y)*330.;vec2 f=fract(k);float ck=mod(floor(k.x)+floor(k.y),2.);gW=ck>.5?f.x:f.y;diffuseColor.rgb*=.35+.75*mix(gW,.5,sst(.3,1.2,fwidth(k.x)));gH=fbm(vRest*30.)*.0015;}else if(uGl>3.5)gH=fbm(vRest*26.)*.0025;}',normal:'normal=bumpH(-vViewPosition,normal,gH,1.);',rough:'roughnessFactor=vMat.x;if(vMat.z>2.5)roughnessFactor=uGl<.5?vMat.x:uGl<1.5?.1:uGl<2.5?.95:uGl<3.5?.22:.16;',coat:'material.clearcoat*=step(2.5,vMat.z);',metal:'metalnessFactor=vMat.z>2.5?(uGl>3.5?.92:uGl>2.5?.25:0.):vMat.y;',rk:.3}))}
}
