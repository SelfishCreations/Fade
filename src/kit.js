// Scene kit: boolean cuts, rock strata, rooms behind windows, crowd detail levels, draw-call merging and the cached floor shadow.
import * as T from 'three';
import {Brush,Evaluator,SUBTRACTION} from 'three-bvh-csg';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {NOISE} from './glsl.js';
import {BBODY,LAMPS,WPOS,lampU} from './light.js';
const R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(991);
// ---------------------------------------------------------------- shared shader patch: lamps reach every surface
export const BUMP='{vec3 sp=-vViewPosition;vec2 d=vec2(dFdx(gH),dFdy(gH));vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,normal),r2=cross(normal,a);float t=dot(a,r1);vec3 g=sign(t)*(d.x*r1+d.y*r2);vec3 q=(abs(t)*normal-g)*1e4;if(dot(q,q)>1e-20)normal=normalize(q);}';
export const LAMP_ADD=`{vec3 wn=inverseTransformDirection(normal,viewMatrix);outgoingLight+=diffuseColor.rgb*(1.-metalnessFactor*.6)*lamps(${WPOS},wn);}\n`;
export function lit(m,key='lit',f){m.onBeforeCompile=s=>{Object.assign(s.uniforms,lampU);s.fragmentShader=LAMPS+s.fragmentShader.replace('#include <opaque_fragment>',LAMP_ADD+'#include <opaque_fragment>');f?.(s)};m.customProgramCacheKey=()=>key;m.userData.key=key;return m}
const vary=s=>{s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 vW;\nfloat gH,gR;\n'+NOISE+s.fragmentShader};
// ---------------------------------------------------------------- strata noise: warped sediment beds with their own colour, hardness and ledges
export function strata(c1,c2,c3,scale=1,o={}){const m=new T.MeshStandardMaterial({color:'#fff',roughness:.95,...o});return lit(m,'strata',s=>{for(const [k,c] of [['sA',c1],['sB',c2],['sC',c3]])s.uniforms[k]={value:new T.Color(c)};s.uniforms.sK={value:scale};vary(s);
 s.fragmentShader='uniform vec3 sA,sB,sC;uniform float sK;\n'+s.fragmentShader.replace('#include <color_fragment>',`{vec3 p=vW*sK;float warp=fbm(p*.45)*2.2+vn(p*2.1)*.22;float y=p.y*3.1+warp+p.x*.12;float b=floor(y),f=y-b;float h=h31(vec3(b,3.,7.)),h2=h31(vec3(b+1.,3.,7.));
  float e=sst(.86,1.,f);vec3 a=mix(mix(sA,sB,h),sC,step(.72,fract(h*7.3))*.75),a2=mix(mix(sA,sB,h2),sC,step(.72,fract(h2*7.3))*.75);vec3 c=mix(a,a2,e);
  float fine=vn(vec3(p.x*3.,y*7.,p.z*3.))*.6+vn(vec3(p.x*9.,y*21.,p.z*9.))*.4;float gr=vn(p*46.);c*=.68+.42*fine+.2*gr;float crack=sst(.012,0.,abs(fbm(vec3(p.x*1.7,p.y*.35,p.z*1.7)+3.)-.5))*sst(.4,.6,vn(p*.7));float seam=sst(.09,0.,min(f,1.-f));c*=1.-.45*crack-.32*seam;
  float up=saturate(normalize(cross(dFdx(vW),dFdy(vW))).y);c=mix(c,vec3(.10,.12,.05)*(.6+.7*gr),up*sst(.5,.68,fbm(p*1.3+11.))*.55);diffuseColor.rgb*=c;gR=.8+.18*gr;gH=(h*.05*(1.-e)+h2*.05*e+fine*.018+gr*.004-crack*.03-seam*.02)*.5;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>',BUMP)})}
// ---------------------------------------------------------------- interior mapping: every window is a real-looking room with walls, a lamp, furniture and people, on a flat wall
const ROOM=BBODY+`
vec3 room(vec2 id,vec2 q,vec2 cs,float dep,vec3 rd,float mode,out float lum){
 vec3 ro=vec3(q,0.);vec3 r=vec3(abs(rd.x)<1e-3?1e-3:rd.x,abs(rd.y)<1e-3?1e-3:rd.y,max(rd.z,.04));
 vec3 t3=(step(vec3(0.),r)*vec3(cs,dep)-ro)/r;float t=min(min(t3.x,t3.y),t3.z);vec3 h=ro+r*t,n;
 float a=h31(vec3(id,1.)),b=h31(vec3(id,2.)),c=h31(vec3(id,3.)),d=h31(vec3(id,4.));lum=step(mode>1.5?.0:mode>.5?.3:.5,a);
 vec3 wall=mix(vec3(.62,.52,.4),mix(vec3(.3,.42,.5),vec3(.55,.32,.28),b),step(.45,c)*.8),al;
 if(t3.z<=t3.x&&t3.z<=t3.y){n=vec3(0.,0.,-1.);al=wall;vec2 w=h.xy/cs;float fr=step(.22+.2*b,w.x)*step(w.x,.5+.2*b)*step(.42,w.y)*step(w.y,.76);al=mix(al,mix(vec3(.08,.07,.06),vec3(.7,.5,.3)*c+.1,step(.5,vn(vec3(w*7.,a*9.)))),fr);al=mix(al,vec3(.12,.07,.04),step(.76,w.x)*step(w.y,.72));}
 else if(t3.x<=t3.y){n=vec3(-sign(r.x),0.,0.);al=wall*.85;float sh=step(.35,fract(h.y/cs.y*4.))*step(h.z,dep*.7)*step(.55,d);al=mix(al,vec3(.25,.16,.1)*(0.5+vn(vec3(h.zy*14.,a*5.))),sh*.8);}
 else{n=vec3(0.,-sign(r.y),0.);al=r.y>0.?vec3(.75):mix(vec3(.2,.12,.07),vec3(.3,.28,.26),step(.5,b))*(.7+.3*step(.08,fract(h.x*3.)));}
 vec3 lp=vec3(cs.x*.5,cs.y*.93,dep*.45),L=lp-h;float r2=dot(L,L);float E=(.1+max(0.,dot(n,L)*inversesqrt(r2+1e-4))/(r2+.22))*cs.y*1.1;vec3 col=al*E;
 if(r.y>0.&&length(h.xz-lp.xz)<.2*cs.x)col=vec3(3.);
 for(int i=0;i<2;i++){float z=dep*(i==0?.68:.34),tt=z/r.z;if(tt>t)continue;vec3 p=ro+r*tt;float k=h31(vec3(id,6.+float(i)));vec2 u=vec2(p.x-cs.x*(.2+.6*k),p.y);float H=cs.y;float m=0.;
  if(k<.5||mode>1.5){u.x+=sin(uT2*.35+k*40.)*.06*cs.x;m=max(sst(.02,0.,length((u-vec2(0.,H*.6))*vec2(1.15,1.))-H*.055),step(abs(u.x),H*(.12-.05*sst(.3,.54,u.y/H)))*step(u.y,H*.54));col=mix(col,(vec3(.05)+.3*vec3(k,b,c))*E*.5,m);}
  else if(k<.75){m=step(abs(u.x),cs.x*.24)*step(u.y,H*.3);col=mix(col,vec3(.22,.12,.09)*E*.8,m);}
  else{float lf=vn(vec3(u*vec2(16.,11.),a*7.));m=step(length((u-vec2(0.,H*.42))*vec2(1.4,1.)),H*.2*(.6+.7*lf));col=mix(col,vec3(.05,.12,.04)*E,m);}}
 float cur=step(.62,d)*step(mode,.5);float blind=cur*step(q.y/cs.y,1.)*step(1.-(.25+.7*c),q.y/cs.y);col=mix(col,vec3(.5,.42,.32)*(.45+.35*step(.25,fract(q.y*16.))),blind*.9);
 float K=a>.93?7200.:mix(2300.,4300.,b);if(a>.965)col*=vec3(.4,.55,1.3)*(.8+.3*vn(vec3(uT2*5.,id)));return col*bbody(K)*lum;}
`;
// kind: 0 tower blocks, 1 shophouses (shop on the ground floor), 2 arena suites
export function interiors(places,kind,{c1='#141a26',c2='#1c2434',c3='#221b26',gain=1,UT}){const G=new T.BoxGeometry(1,1,1);G.translate(0,.5,0);const m=new T.MeshStandardMaterial({color:'#fff',roughness:kind==1?.9:.35,metalness:kind==1?0:.3});
 lit(m,'room'+kind,s=>{s.uniforms.uT2=UT;s.uniforms.uGa={value:gain};['A','B','C'].forEach((k,i)=>s.uniforms['w'+k]={value:new T.Color([c1,c2,c3][i])});
  s.vertexShader='varying vec3 vL,vNn,vR;varying float vS;varying vec3 vSc;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vSc=sc;vL=(position+vec3(.5,0.,.5))*sc;vNn=normal;vS=float(gl_InstanceID);vec3 wd=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-cameraPosition;mat3 iR=mat3(instanceMatrix[0].xyz/sc.x,instanceMatrix[1].xyz/sc.y,instanceMatrix[2].xyz/sc.z);vR=wd*iR;`);
  s.fragmentShader='varying vec3 vL,vNn,vR;varying float vS;varying vec3 vSc;uniform vec3 wA,wB,wC;uniform float uT2,uGa;vec3 gE;float gG;\n'+NOISE+ROOM+s.fragmentShader.replace('#include <color_fragment>',`{gE=vec3(0.);gG=0.;float sd=floor(vS+.5);vec3 bc=mod(sd,3.)<.5?wA:mod(sd,3.)<1.5?wB:wC;vec3 N0=normalize(vNn);diffuseColor.rgb=bc*(.75+.35*fbm(vL*1.7+sd));
   if(abs(N0.y)<.5){bool sx=abs(N0.x)>.5;vec2 p=vec2(sx?vL.z:vL.x,vL.y);vec3 rd=vec3(sx?vR.z:vR.x,vR.y,-dot(vR,N0));vec2 cs=${kind==1?'vec2(1.4,1.7)':kind==2?'vSc.zy':'vec2(1.5,1.35)*(1.+floor(h31(vec3(sd,5.,5.))*2.)*.35)'};float dep=${kind==2?'3.2':'2.6'},md=0.;
    ${kind==1?'if(p.y<3.1){cs=vec2(4.2,3.1);dep=4.;md=1.;}else p.y-=3.1;':''}${kind==2?'md=2.;':''}
    vec2 g=p/cs,id=floor(g),f=fract(g);float px=max(fwidth(p.x/cs.x),fwidth(p.y/cs.y));vec2 lo=${kind==2?'vec2(.0)':"md>.5?vec2(.06,.0):vec2(.15,.24)"},hi=${kind==2?'vec2(1.)':"md>.5?vec2(.94,.86):vec2(.85,.88)"};
    vec2 w2=smoothstep(lo-px,lo+px,f)*(1.-smoothstep(hi-px,hi+px,f));float w=w2.x*w2.y;${kind==1?'if(p.y+(md>.5?0.:3.1)>vSc.y-1.)w=0.;':''}
    if(w>.001){float lum;vec2 q=(f-lo)/(hi-lo);vec3 c=room(id+sd*13.,q*(hi-lo)*cs,(hi-lo)*cs,dep,normalize(rd),md,lum);vec3 far=mix(vec3(1.,.66,.36),vec3(.6,.78,1.),step(.86,h31(vec3(id+sd*13.,2.))))*.42*lum;c=mix(c,far,smoothstep(.22,.5,px));
     float mu=${kind==2?'1.':'mix(.12,1.,smoothstep(.012,.02+px,abs(q.x-.5)))'};gE=min(c,vec3(3.))*mu*w*uGa;gG=w;diffuseColor.rgb*=1.-w*.93;}
    else{float led=smoothstep(.03+px,.0,abs(f.y-.03));diffuseColor.rgb*=1.+led*.5;}}}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.08,gG);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=gE;')});
 const by=new Map();places.forEach(p=>{const k=Math.floor((Math.atan2(p.z,p.x)/6.2832+1)*6)%6;by.has(k)?by.get(k).push(p):by.set(k,[p])});const o=new T.Object3D();
 return [...by.values()].map(L=>{const M=new T.InstancedMesh(G,m,L.length);L.forEach((p,i)=>{o.position.set(p.x,p.y,p.z);o.rotation.set(0,p.ry||0,0);o.scale.set(...p.s);o.updateMatrix();M.setMatrixAt(i,o.matrix)});return M})}
// ---------------------------------------------------------------- boolean cuts
const EV=new Evaluator();EV.useGroups=false;EV.attributes=['position','normal','uv'];
const flat=g=>{const o=g.index?g:g.clone();return o};
export function cut(base,...tools){let a=new Brush(flat(base));a.updateMatrixWorld();for(const [g,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of tools){const b=new Brush(flat(g));b.position.set(x,y,z);b.rotation.set(rx,ry,rz);b.scale.set(sx,sy,sz);b.updateMatrixWorld();a=EV.evaluate(a,b,SUBTRACTION);a.updateMatrixWorld()}const o=new T.BufferGeometry(),q=a.geometry,n=q.drawRange.count<1e9?q.drawRange.count:(q.index?q.index.count:q.attributes.position.count);for(const k of ['position','normal','uv'])o.setAttribute(k,q.attributes[k].clone());if(q.index)o.setIndex([...q.index.array.slice(0,n)]);return o.index?o.toNonIndexed():o}
export const chunk=(r=1)=>{const g=new T.IcosahedronGeometry(r,1),P=g.attributes.position,m=new Map();for(let i=0;i<P.count;i++){const k=[0,1,2].map(q=>P.array[i*3+q].toFixed(3)).join();if(!m.has(k))m.set(k,.75+R()*.45);const s=m.get(k);P.setXYZ(i,P.getX(i)*s,P.getY(i)*s,P.getZ(i)*s)}g.computeVertexNormals();return g};
// an arched opening: a box with a half round on top
export const archTool=(w,h,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI,false);s.lineTo(-w/2,0);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:12});g.translate(0,0,-d/2);return g};
// ---------------------------------------------------------------- merging: hundreds of small props become a handful of draw calls, split by sector so culling still works
export function merge(g,keep){
 // props that share a shape and a surface become one instanced draw
 {const by=new Map();g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||keep.has(o)||o.receiveShadow||o.renderOrder||o.children.length||Array.isArray(o.material)||o.material.transparent||o.material.isShaderMaterial)return;const k=o.geometry.uuid+'|'+(o.material.userData.key=='lit'?[o.material.color.getHex(),o.material.roughness,o.material.metalness].join():o.material.uuid);by.has(k)?by.get(k).push(o):by.set(k,[o])});for(const L of by.values()){if(L.length<4||L[0].geometry.attributes.position.count<60)continue;const M=new T.InstancedMesh(L[0].geometry,L[0].material,L.length);L.forEach((o,i)=>{M.setMatrixAt(i,o.matrixWorld);o.parent.remove(o)});M.matrixAutoUpdate=false;g.add(M)}}
 const by=new Map(),tmp=new T.Vector3();g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||keep.has(o)||o.receiveShadow||o.renderOrder||o.children.length)return;const m=o.material;if(Array.isArray(m)||m.isShaderMaterial||m.transparent||m.map||!(m.isMeshStandardMaterial||m.isMeshBasicMaterial))return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();tmp.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);const big=o.geometry.boundingSphere.radius>14,sec=big?'x':Math.floor((Math.atan2(tmp.z,tmp.x)/6.2832+1)*6)%6;
  const plain=m.isMeshBasicMaterial||m.userData.key=='lit',k=(plain?[m.type,m.roughness,m.metalness,m.side].join():m.uuid)+'|'+sec;if(!by.has(k))by.set(k,{m,plain,L:[]});by.get(k).L.push(o)});
 for(const {m,plain,L} of by.values()){if(L.length<2)continue;const gs=L.map(o=>{let q=o.geometry;q=q.index?q.toNonIndexed():q.clone();const n=q.attributes.position.count;for(const k in q.attributes)if(k!='position'&&k!='normal')q.deleteAttribute(k);q.applyMatrix4(o.matrixWorld);const N=q.attributes.normal.array,b=new Int8Array(n*4);for(let i=0;i<n;i++)for(let k=0;k<3;k++)b[i*4+k]=Math.round(N[i*3+k]*127);q.setAttribute('normal',new T.BufferAttribute(b,4,true));if(plain){const c=new Float32Array(n*3);for(let i=0;i<n;i++)o.material.color.toArray(c,i*3);q.setAttribute('color',new T.BufferAttribute(c,3))}return q});
  const G=mergeGeometries(gs);if(!G)continue;let M=m;if(plain){M=m.clone();M.color.set('#fff');M.vertexColors=true;if(m.userData.key){M.onBeforeCompile=m.onBeforeCompile;M.customProgramCacheKey=()=>'litv'}}const o=new T.Mesh(G,M);o.matrixAutoUpdate=false;g.add(o);for(const x of L){x.parent.remove(x);x.geometry.dispose()}gs.forEach(q=>q.dispose())}}
// ---------------------------------------------------------------- shadow cache: ropes, posts, pillars and lamps are projected onto the floor once per arena, then just read back
export const floorSh={uSh:{value:null},uShR:{value:12}};
export function bakeFloorShadow(rd,scene,casters,L,old){old?.dispose();const S=1024,rt=new T.WebGLRenderTarget(S,S,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});const m=new T.ShaderMaterial({side:T.DoubleSide,depthTest:false,depthWrite:false,uniforms:{L:{value:L},R:floorSh.uShR},vertexShader:'uniform vec3 L;uniform float R;varying float y;void main(){vec3 P=(modelMatrix*vec4(position,1.)).xyz;y=P.y;float t=L.y/max(.4,L.y-max(P.y,0.));vec3 Q=L+(P-L)*t;gl_Position=vec4(Q.x/R,Q.z/R,0.,1.);}',fragmentShader:'varying float y;void main(){if(y<.015||y>6.)discard;gl_FragColor=vec4(1.);}'});
 const sc=new T.Scene();for(const o of casters){const k=new T.Mesh(o.geometry,m);k.matrixAutoUpdate=false;k.matrix.copy(o.matrixWorld);k.matrixWorldAutoUpdate=true;k.frustumCulled=false;sc.add(k)}const cam=new T.Camera(),pt=rd.getRenderTarget(),cc=new T.Color(),ca=rd.getClearAlpha();rd.getClearColor(cc);rd.setRenderTarget(rt);rd.setClearColor(0,0);rd.clear();rd.render(sc,cam);rd.setRenderTarget(pt);rd.setClearColor(cc,ca);m.dispose();floorSh.uSh.value=rt.texture;return rt}
