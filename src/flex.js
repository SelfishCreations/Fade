// Things that bend: ring ropes that give when someone leans on them, and cables hung along curves.
import * as T from 'three';
import {lit} from './kit.js';
export const flexU={uCt:{value:Array.from({length:4},()=>new T.Vector4(0,0,0,1))},uFT:{value:0}};
const st=Array.from({length:4},()=>({x:0,v:0,p:0,y:1}));let HALF=0;
export const noRopes=()=>{HALF=0;st.forEach((s,i)=>{s.x=s.v=0;flexU.uCt.value[i].set(0,0,0,1)})};
// four ropes a side in one draw. Each vertex is moved by a cubic B-spline bump centred where the fighter touches.
export function ropeSet(g,half,cs,q,UF){HALF=half;const n=q?64:32,G=new T.CylinderGeometry(.019,.019,2,q?9:6,n,true).rotateZ(-Math.PI/2),M=new T.InstancedMesh(G,lit(new T.MeshStandardMaterial({color:'#fff',roughness:.48,transparent:true,depthWrite:false}),'rope',s=>{Object.assign(s.uniforms,flexU);s.uniforms.uH={value:half};s.uniforms.uFd=UF;
  s.vertexShader=`uniform vec4 uCt[4];uniform float uH,uFT;attribute vec2 aS;varying float vTw;
float bsp(float x){x=abs(x);return x<1.?(4.-6.*x*x+3.*x*x*x)/6.:x<2.?pow(2.-x,3.)/6.:0.;}
vec3 rope(vec3 p){int k=int(aS.x+.5);float a=p.x*uH;vec4 c=uCt[k];float e=smoothstep(1.,.8,abs(p.x));float w=.55+.5*abs(c.y)*0.+.5;float hy=exp(-pow((aS.y-c.w)/.42,2.));float o=c.z*bsp((a-c.x)/w)*1.5*mix(.45,1.,hy)*e;float y=aS.y+p.y-.03*(1.-p.x*p.x)-abs(c.z)*.18*bsp((a-c.x)/w)*(aS.y-c.w)*e+sin(uFT*31.+aS.y*9.)*c.y*.012*e*bsp((a-c.x)/(w*1.4));
 float z=uH+p.z+o;return k==0?vec3(a,y,z):k==1?vec3(-a,y,-z):k==2?vec3(z,y,-a):vec3(-z,y,a);}
vec3 rn(vec3 n){int k=int(aS.x+.5);return k==0?n:k==1?vec3(-n.x,n.y,-n.z):k==2?vec3(n.z,n.y,-n.x):vec3(-n.z,n.y,n.x);}
`+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=rn(normal);').replace('#include <begin_vertex>','vec3 transformed=rope(position);vTw=position.x*uH*34.+atan(position.y,position.z);');
  s.fragmentShader='varying float vTw;uniform float uFd;\n'+s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\n{float D=1./gl_FragCoord.w;gl_FragColor.a=mix(.2,1.,smoothstep(uFd-.45,uFd-.05,D));}').replace('#include <color_fragment>','#include <color_fragment>\n{float t=sin(vTw);diffuseColor.rgb*=.78+.22*smoothstep(-.6,.5,t);}')}),16),a=new Float32Array(32),c=new T.Color();for(let i=0;i<16;i++){a[i*2]=i>>2;a[i*2+1]=.38+(i&3)*.31;M.setMatrixAt(i,new T.Matrix4());M.setColorAt(i,c.set(cs[(i&3)%cs.length]))}G.setAttribute('aS',new T.InstancedBufferAttribute(a,2));M.frustumCulled=false;M.renderOrder=.5;g.add(M);return M}
export function flexTick(dt,who){flexU.uFT.value+=dt;if(!HALF||dt<=0)return;const D=Math.min(dt,.05);for(let k=0;k<4;k++){const s=st[k];let t=0;for(const p of who||[]){const o=k==0?p.z:k==1?-p.z:k==2?p.x:-p.x,a=k==0?p.x:k==1?-p.x:k==2?-p.z:p.z,d=Math.max(0,o+.6-HALF)*(p.h??1);if(d>t){t=d;s.p=a}}for(let i=0;i<3;i++){const h=D/3;s.v+=((t-s.x)*620-s.v*(t>.01?20:7))*h;s.x+=s.v*h}flexU.uCt.value[k].set(s.p,Math.min(1.5,Math.abs(s.v)),s.x,1.05)}}
// a knock near the ropes sends a shiver down them
export const twang=(p,a)=>{if(!HALF)return;for(let k=0;k<4;k++){const o=k==0?p.z:k==1?-p.z:k==2?p.x:-p.x;if(o>HALF-1){st[k].v+=a*(o-HALF+1)*2.4;st[k].p=k==0?p.x:k==1?-p.x:k==2?-p.z:p.z}}};
const mats=new Map();
// a tube swept along a curve through the given points; it hangs under its own weight and drifts in the wind
export function cable(g,P,o={}){const {r=.018,c='#15161a',sag=.6,sway=.05,n=26,ro=.6,me=0}=o,v=[];for(let i=0;i<P.length-1;i++){const a=new T.Vector3(...P[i]),b=new T.Vector3(...P[i+1]);for(let k=0;k<(i==P.length-2?6:5);k++){const t=k/5,q=a.clone().lerp(b,t);q.y-=sag*4*t*(1-t);v.push(q)}}const cv=new T.CatmullRomCurve3(v),G=new T.TubeGeometry(cv,n*(P.length-1),r,6);const A=G.attributes.position,W=new Float32Array(A.count);for(let i=0;i<A.count;i++)W[i]=Math.sin(Math.min(1,Math.floor(i/7)/(n*(P.length-1)))*Math.PI)*sway;G.setAttribute('aW',new T.BufferAttribute(W,1));
 const m=lit(new T.MeshStandardMaterial({color:c,roughness:ro,metalness:me}),'cable',s=>{Object.assign(s.uniforms,flexU);s.vertexShader='uniform float uFT;attribute float aW;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.xz+=vec2(sin(uFT*1.1+position.x*.3+position.z*.2),cos(uFT*.8+position.x*.2))*aW;transformed.y+=sin(uFT*1.7+position.x)*aW*.3;')});const M=new T.Mesh(G,m);M.renderOrder=.5;g.add(M);return cv}
