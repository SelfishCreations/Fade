// Light that behaves like light: blackbody colour from temperature, and lamps that fall off with the square of distance.
import * as T from 'three';
// colour of a glowing body at K kelvin, linear sRGB, brightest channel = 1 (Planckian locus fit)
export function kelvin(K,i=1){const t=Math.max(1667,Math.min(25000,K)),x=t<4000?-.2661239e9/t**3-.2343589e6/t**2+.8776956e3/t+.17991:-3.0258469e9/t**3+2.1070379e6/t**2+.2226347e3/t+.24039,y=t<2222?-1.1063814*x**3-1.3481102*x*x+2.18555832*x-.20219683:t<4000?-.9549476*x**3-1.37418593*x*x+2.09137015*x-.16748867:3.081758*x**3-5.8733867*x*x+3.75112997*x-.37001483;
 const X=x/y,Z=(1-x-y)/y,c=[3.2406*X-1.5372-.4986*Z,-.9689*X+1.8758+.0415*Z,.0557*X-.204+1.057*Z].map(v=>Math.max(0,v)),m=Math.max(...c);if(K<1667){const w=Math.max(0,(K-700)/967);c[1]*=w;c[2]*=w}return new T.Color(c[0]/m*i,c[1]/m*i,c[2]/m*i)}
export const BBODY=`
vec3 bbody(float K){float t=max(K,1667.),q=1000./t;float x=t<4000.?-.2661239*q*q*q-.2343589*q*q+.8776956*q+.17991:-3.0258469*q*q*q+2.1070379*q*q+.2226347*q+.24039;
 float y=t<2222.?-1.1063814*x*x*x-1.3481102*x*x+2.18555832*x-.20219683:t<4000.?-.9549476*x*x*x-1.37418593*x*x+2.09137015*x-.16748867:3.081758*x*x*x-5.8733867*x*x+3.75112997*x-.37001483;
 float X=x/y,Z=(1.-x-y)/y;vec3 c=max(vec3(3.2406*X-1.5372-.4986*Z,-.9689*X+1.8758+.0415*Z,.0557*X-.204+1.057*Z),0.);c/=max(c.r,max(c.g,c.b));float w=clamp((K-700.)/967.,0.,1.);return K<1667.?c*vec3(1.,w,w):c;}
`;
export const LN=10,lampU={uLP:{value:Array.from({length:LN},()=>new T.Vector4())},uLC:{value:Array.from({length:LN},()=>new T.Color(0,0,0))}};
export const LAMPS=`
uniform vec4 uLP[${LN}];uniform vec3 uLC[${LN}];
vec3 lamps(vec3 p,vec3 n){vec3 o=vec3(0.);for(int i=0;i<${LN};i++){if(uLP[i].w<=0.)break;vec3 d=uLP[i].xyz-p;float r=dot(d,d);float w=max(0.,1.-r*r/40000.);o+=uLC[i]*(uLP[i].w*max(0.,dot(n,d)*inversesqrt(r+1e-4)*.8+.2)*w*w/(r+.12));}return o;}
`;
export const WPOS='(cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)';
let L=[];
let MX=8,FI=[];const FC=kelvin(1950),FB=new T.Color(.16,.42,1);
// fire carried by a fighter: up to two extra lights, after the ones that belong to the place
export const setFire=f=>{FI=f};
export const clearLamps=(q=1)=>{L=[];MX=q?8:4;lampU.uLP.value.forEach(v=>v.set(0,0,0,0))};
// flick: 0 steady, 1 open flame, 2 faulty neon
export const lamp=(x,y,z,c,i,flick=0)=>{if(L.length<MX)L.push({p:[x,y,z],c:c.isColor?c:new T.Color(c),i,flick})};
export const tickLamps=t=>L.forEach((l,k)=>{const f=l.flick==1?.82+.12*Math.sin(t*11+k*9)+.1*Math.sin(t*23.7+k*4):l.flick==2?(Math.sin(t*2.1+k*7)>.985?.25:1):1;lampU.uLP.value[k].set(...l.p,l.i*f);lampU.uLC.value[k].copy(l.c)})||[0,1].forEach(i=>{const k=L.length+i,f=FI[i];if(k>=LN)return;if(f){lampU.uLP.value[k].set(f[0],f[1],f[2],f[3]*.42);lampU.uLC.value[k].copy(FC).lerp(FB,f[4]||0)}else lampU.uLP.value[k].w=0});
