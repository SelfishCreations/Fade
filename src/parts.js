// Kit bashing: a small box of hardware, reused in different mixes to dress walls, roofs and containers.
import * as T from 'three';
import {lit,cut} from './kit.js';
import {txU,TXG,S} from './surf.js';
import {NOISE} from './glsl.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// any scan as a wall or prop material, laid on from three sides so nothing needs unwrapping
export function scanned(l,c,sc=1.6,o={}){const {grime=.5,bump=.9,up=null,paint=0,mix3=null,damp=0,...M}=o;return lit(new T.MeshStandardMaterial({color:c,roughness:.9,...M}),'scan'+[l,sc,grime,bump,up,paint,mix3,damp].join(),s=>{Object.assign(s.uniforms,txU);s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(position,1.)).xyz;\n#endif');
 s.fragmentShader='varying vec3 vW;vec3 gN;float gR;\n'+NOISE+TXG+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));vec3 c;tri(${l.toFixed(1)},vW,N,${sc.toFixed(2)},c,gN,gR);
 float big=fbm(vW*.55+3.),st=vn(vec3(vW.x*3.1+vW.z*3.1,vW.y*.35,4.));c=mix(vec3(1.),c,${paint?'.45+.55*smoothstep(.5,.62,big)':'1.'});
 c*=1.-${grime.toFixed(2)}*(.35*smoothstep(.45,.75,big)+.45*smoothstep(.55,.8,st)*smoothstep(4.5,.5,vW.y)+.3*exp(-max(vW.y,0.)*2.2));
 ${up?`float u=smoothstep(.35,.8,N.y)*smoothstep(.4,.6,fbm(vW*1.4+9.));vec3 c2,n2;float r2;tri(${up[0].toFixed(1)},vW,N,1.3,c2,n2,r2);float k=splat(hgt(c),hgt(c2),u);diffuseColor.rgb=mix(diffuseColor.rgb*c,vec3(${up[1]})*c2,k);gN=mix(gN,n2,k);`:'diffuseColor.rgb*=c;'}${mix3?`{vec3 c3,n3;scan(${mix3[0].toFixed(1)},vW.xz,${mix3[2].toFixed(2)},c3,n3);float k3=splat(hgt(c),hgt(c3),smoothstep(.45,.62,fbm(vW*.35+21.))*.8*smoothstep(.6,.9,N.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${mix3[1]})*c3,k3);gN=mix(gN,vec3(n3.x,0.,-n3.y),k3);}`:''}${damp?`{float dm=smoothstep(.38,.62,fbm(vW*.9+5.)+.25*smoothstep(.6,-.2,N.y));diffuseColor.rgb*=1.-.55*dm;gR=mix(gR,-.35,dm);}`:''}gN*=${bump.toFixed(2)};}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(roughness*(.55+.6*gR),.12,1.);').replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);')})}
const mv=(g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);return g},B=(w,h,d,...p)=>mv(new T.BoxGeometry(w,h,d),...p),C=(a,b,h,n,...p)=>mv(new T.CylinderGeometry(a,b,h,n),...p),J=L=>{const G=mergeGeometries(L.map(g=>{const q=g.index?g.toNonIndexed():g;q.deleteAttribute('uv');q.clearGroups?.();return q}));L.forEach(g=>g.dispose());return G},H=Math.PI/2;
// every part is built on the origin with its back to the wall (z=0) and its face toward +z
const MAKE={
 elbow:()=>J([mv(new T.TorusGeometry(.12,.05,8,8,H),0,0,.09)]),
 coupling:()=>J([C(.075,.075,.09,12,0,0,.09),C(.06,.06,.15,12,0,0,.09)]),
 clamp:()=>J([mv(new T.TorusGeometry(.062,.014,6,14),0,0,.09,H),B(.2,.035,.02,0,0,.01),C(.012,.012,.03,6,-.08,0,.03,H),C(.012,.012,.03,6,.08,0,.03,H)]),
 valve:()=>J([C(.055,.07,.14,10,0,0,.09),C(.018,.018,.14,8,0,0,.2,H),mv(new T.TorusGeometry(.1,.016,6,18),0,0,.27),B(.19,.02,.016,0,0,.27),B(.02,.19,.016,0,0,.27)]),
 gauge:()=>J([C(.075,.075,.05,18,0,0,.14,H),C(.018,.018,.12,8,0,-.08,.1),mv(new T.TorusGeometry(.075,.01,6,18),0,0,.165)]),
 box:()=>J([B(.36,.48,.16,0,0,.08),B(.32,.44,.02,0,0,.17),B(.03,.09,.03,.12,0,.19),C(.028,.028,.2,8,-.08,.33,.08),C(.028,.028,.2,8,.08,.33,.08)]),
 breaker:()=>{const L=[B(.6,.85,.14,0,0,.07),B(.54,.79,.02,0,0,.15)];for(let i=0;i<10;i++)L.push(B(.13,.045,.03,i&1?.11:-.11,.26-(i>>1)*.12,.165));return J(L)},
 vent:()=>{const L=[B(.9,.06,.1,0,.27,.05),B(.9,.06,.1,0,-.27,.05),B(.06,.6,.1,-.42,0,.05),B(.06,.6,.1,.42,0,.05)];for(let i=0;i<6;i++)L.push(B(.8,.015,.09,0,-.2+i*.08,.05,.65));return J(L)},
 ac:()=>{const L=[B(.86,.6,.34,0,0,.24),mv(new T.TorusGeometry(.21,.012,5,24),-.14,0,.42),mv(new T.TorusGeometry(.14,.01,5,20),-.14,0,.42),mv(new T.TorusGeometry(.07,.01,5,14),-.14,0,.42),B(.44,.012,.012,-.14,0,.42),B(.012,.44,.012,-.14,0,.42),B(.05,.05,.42,-.3,-.33,.2),B(.05,.05,.42,.3,-.33,.2),C(.02,.02,.5,6,.36,-.5,.1)];for(let i=0;i<7;i++)L.push(B(.2,.012,.02,.27,-.2+i*.06,.415));return J(L)},
 ladder:()=>{const L=[B(.045,3,.03,-.22,0,.16),B(.045,3,.03,.22,0,.16)];for(let i=0;i<10;i++)L.push(C(.015,.015,.44,6,0,-1.35+i*.3,.16,0,0,H));for(const y of [-1.2,1.2])for(const x of [-.22,.22])L.push(B(.03,.03,.16,x,y,.08));return J(L)},
 plate:()=>{const L=[B(.7,.5,.025,0,0,.012)];for(const x of [-.31,-.1,.1,.31])for(const y of [-.21,.21])L.push(C(.016,.018,.02,6,x,y,.03,H));return J(L)},
 duct:()=>{const L=[B(.5,1.5,.42,0,0,.21)];for(const y of [-.74,0,.74])L.push(B(.56,.05,.48,0,y,.21));return J(L)},
 drum:()=>{const L=[C(.29,.29,.88,22,0,.44,0)];for(const y of [.03,.3,.58,.86])L.push(mv(new T.TorusGeometry(.295,.014,5,24),0,y,0,H));return J(L)},
 pallet:()=>{const L=[];for(let i=0;i<7;i++)L.push(B(.12,.022,1,-.45+i*.15,.13,0));for(const z of [-.45,0,.45])L.push(B(1.02,.1,.09,0,.06,z));return J(L)},
 cage:()=>J([mv(new T.SphereGeometry(.07,10,8),0,0,.12),C(.06,.08,.05,12,0,0,.03,H),mv(new T.TorusGeometry(.085,.007,4,14),0,0,.12),mv(new T.TorusGeometry(.085,.007,4,14),0,0,.12,0,H)]),
 rod:()=>J([mv(new T.CylinderGeometry(.05,.05,1,9),0,0,.09)])};
const G0=new Map(),part=k=>{if(!G0.has(k))G0.set(k,MAKE[k]());return G0.get(k).clone()};
// parts and paint schemes; one set per arena so identical pieces draw together
export function kitbox(cs={}){const M={steel:scanned(S.metal,cs.steel||'#7d838b',.9,{roughness:.5,metalness:.75,grime:.35,bump:.35}),dark:scanned(S.metal,cs.dark||'#33373d',.9,{roughness:.55,metalness:.5,grime:.3,bump:.35}),pipe:scanned(S.metal,cs.pipe||'#8a5438',1.1,{roughness:.6,metalness:.45,grime:.8,bump:.4,paint:1}),paint:scanned(S.metal,cs.paint||'#4c6157',1.2,{roughness:.62,metalness:.1,grime:.7,bump:.4,paint:1}),wood:scanned(S.planks,cs.wood||'#8a6a45',1.1,{grime:.3})},P=new Map();
 return{M,put(g,k,m,x,y,z,ry=0,s=1,rz=0){const kk=k;if(!P.has(kk))P.set(kk,part(k));const o=new T.Mesh(P.get(kk),M[m]);o.position.set(x,y,z);o.rotation.set(0,ry,rz);Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);g.add(o);return o},
 // a pipe run along a wall face (group space, wall at z): straight lengths, elbows, clamps, a valve or gauge
 run(g,x0,x1,y,z,m='pipe',o={}){const L=x1-x0,s=o.s||1;this.put(g,'rod',m,(x0+x1)/2,y,z,0,[s,L,s],H);for(let x=x0+.7;x<x1-.3;x+=1.9)this.put(g,'clamp','dark',x,y,z,0,s,H);for(let x=x0+1.6;x<x1;x+=3.4)this.put(g,'coupling',m,x,y,z,0,s,H);if(o.drop){const dx=o.drop>0?x1:x0;this.put(g,'elbow',m,dx-(o.drop>0?.0:0),y-.12*s,z,0,s,o.drop>0?0:H);this.put(g,'rod',m,dx+(o.drop>0?.12:-.12)*s,y/2-.06,z,0,[s,y-.12,s])}if(o.valve!=null)this.put(g,'valve','paint',o.valve,y,z,0,s*1.1,H);if(o.gauge!=null)this.put(g,'gauge','steel',o.gauge,y+.17*s,z,0,s)}}}
