// Ground mist: a small fluid simulation on the graphics chip. Fighters push it around, it curls behind them and closes back in.
import * as T from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import {NOISE} from './glsl.js';
import {VIEW} from './body.js';
const N=144,W=7.5,VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',B=6;
export class Mist{
 constructor(rd,scene){this.rd=rd;this.on=false;const rt=()=>new T.WebGLRenderTarget(N,N,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
  const gl=rd.getContext();if(!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))return;
  this.a=rt();this.b=rt();this.p=rt();this.q=rt();this.bd=Array.from({length:B},()=>new T.Vector4(99,99,0,0));this.br=Array.from({length:B},()=>0);
  const m=(f,u)=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:VS,fragmentShader:`varying vec2 u;const float H=1./${N}.;\n`+f});
  // carry the mist and its motion along, stir it with the bodies, let it settle back to an even layer
  this.mA=m(NOISE+`uniform sampler2D a,p;uniform float dt,t;uniform vec4 bd[${B}];uniform float br[${B}];uniform vec3 im;float curl(vec2 q){return texture2D(a,q+vec2(H,0.)).y-texture2D(a,q-vec2(H,0.)).y-texture2D(a,q+vec2(0.,H)).x+texture2D(a,q-vec2(0.,H)).x;}
void main(){vec4 c=texture2D(a,u);vec2 v=c.xy-.5*vec2(texture2D(p,u+vec2(H,0.)).x-texture2D(p,u-vec2(H,0.)).x,texture2D(p,u+vec2(0.,H)).x-texture2D(p,u-vec2(0.,H)).x);
 vec4 s=texture2D(a,u-v*dt/${(W*2).toFixed(1)});s.xy*=exp(-dt*.7);vec2 P=(u*2.-1.)*${W.toFixed(1)};
 float n=vn(vec3(P*.7,t*.12))+.5*vn(vec3(P*1.9,t*.2));s.z+=(n*.62-s.z)*dt*.32;
 s.xy+=dt*.5*vec2(vn(vec3(P*.6,t*.15+3.))-.5,vn(vec3(P*.6,t*.15+9.))-.5);
 for(int i=0;i<${B};i++){vec2 d=P-bd[i].xy;float k=exp(-dot(d,d)/(br[i]*br[i]+.03));s.xy=mix(s.xy,bd[i].zw*1.15+normalize(d+1e-4)*length(bd[i].zw)*.35,min(1.,k*dt*14.));s.z*=1.-min(.9,k*length(bd[i].zw)*dt*1.6);}
 // swirls would normally fade on a grid this coarse; find where the air is turning and feed it back in
 {float a0=curl(u),l=abs(curl(u-vec2(H,0.))),r=abs(curl(u+vec2(H,0.))),b=abs(curl(u-vec2(0.,H))),tp=abs(curl(u+vec2(0.,H)));vec2 g=vec2(r-l,tp-b);g/=length(g)+1e-3;s.xy+=dt*3.2*a0*vec2(g.y,-g.x);}
 // a heavy hit blows the mist out in a ring
 {vec2 d=P-im.xy;float r=length(d);s.xy+=d/(r+.05)*im.z*exp(-r*r*1.6)*dt*60.;s.z*=1.-min(.8,abs(im.z)*exp(-r*r*2.2)*.25);}
 vec2 e=smoothstep(0.,.06,u)*smoothstep(1.,.94,u);s.xy*=e.x*e.y;s=clamp(s,-9.,9.);if(!(s.x+s.y+s.z<99.))s=vec4(0.);gl_FragColor=vec4(s.xy,clamp(s.z,0.,2.),1.);}`,{a:{value:null},p:{value:null},dt:{value:0},t:{value:0},bd:{value:this.bd},br:{value:this.br},im:{value:this.im=new T.Vector3()}});
  // pressure keeps the flow from piling up, which is what makes it roll into swirls
  this.mP=m(`uniform sampler2D a,p;void main(){float d=.5*(texture2D(a,u+vec2(H,0.)).x-texture2D(a,u-vec2(H,0.)).x+texture2D(a,u+vec2(0.,H)).y-texture2D(a,u-vec2(0.,H)).y);float x=(texture2D(p,u+vec2(H,0.)).x+texture2D(p,u-vec2(H,0.)).x+texture2D(p,u+vec2(0.,H)).x+texture2D(p,u-vec2(0.,H)).x-d)*.25;if(!(abs(x)<50.))x=0.;gl_FragColor=vec4(x,0.,0.,1.);}`,{a:{value:null},p:{value:null}});
  this.fs=new FullScreenQuad(this.mA);this.g=new T.Group();this.sh=[];for(let i=0;i<5;i++){const o=new T.Mesh(new T.PlaneGeometry(W*2,W*2).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:null},t:{value:0},c:{value:new T.Color()},k:{value:0},L:{value:new T.Vector3()},lc:{value:new T.Color()},hy:{value:i/5}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
   fragmentShader:NOISE+`varying vec3 w;uniform sampler2D a;uniform vec3 c,L,lc;uniform float t,k,hy;void main(){vec2 q=vec2(w.x,w.z)/${(W*2).toFixed(1)}+.5;vec4 s=texture2D(a,q);float r=length(w.xz);float n=fbm(vec3(w.xz*1.5-s.xy*.35,t*.16+hy*2.7));float d=s.z*smoothstep(.2+.26*hy,.66+.2*hy,n)*smoothstep(${(W-.3).toFixed(1)},4.2,r)*(1.-hy*.72);d*=smoothstep(.5,2.4,length(cameraPosition-w));vec3 l=L-w;float li=max(0.,l.y)/pow(dot(l,l),1.)*7.;float A=clamp(d*k,0.,.5);gl_FragColor=vec4((c+lc*li)*A,A);}`,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}));o.position.y=.045+i*.095;o.renderOrder=2;this.g.add(o);this.sh.push(o)}this.g.visible=false;scene.add(this.g);this.t=0;this.prev=new Map()}
 set(o,q){if(!this.a)return;this.on=!!o&&q>0;this.g.visible=this.on;if(!o)return;this.sh.forEach((s,i)=>{s.visible=q>1||i%2==0;const u=s.material.uniforms;u.c.value.set(o.c).multiplyScalar(2.6);u.lc.value.copy(o.lc);u.k.value=o.k*(q>1?1:1.45);u.L.value.set(...o.L)})}
 shove(p,k){this.im?.set(p.x,p.z,k)}
 update(dt,who){if(!this.on||dt<=0)return;const ec=VIEW.eco;if(ec&&VIEW.n%2){this.ow=(this.ow||0)+dt;return}dt=Math.min(dt+(this.ow||0),.05);this.ow=0;this.t+=dt;let n=0;for(const p of who||[]){for(const [q,r] of p.pts||[[p,.4]]){if(n>=B)break;const k=n,o=this.prev.get(k);let vx=o?(q.x-o.x)/dt:0,vz=o?(q.z-o.z)/dt:0;const l=Math.hypot(vx,vz);if(l>4){vx*=4/l;vz*=4/l}if(l>30)vx=vz=0;this.prev.set(k,{x:q.x,z:q.z});this.bd[n].set(q.x,q.z,vx,vz);this.br[n]=r;n++}}for(;n<B;n++)this.bd[n].set(99,99,0,0);
  const rd=this.rd,T0=rd.getRenderTarget(),pass=(m,to)=>{this.fs.material=m;rd.setRenderTarget(to);this.fs.render(rd)};for(let i=0,n=ec?4:8;i<n;i++){this.mP.uniforms.a.value=this.a.texture;this.mP.uniforms.p.value=this.p.texture;pass(this.mP,this.q);[this.p,this.q]=[this.q,this.p]}
  const u=this.mA.uniforms;u.a.value=this.a.texture;u.p.value=this.p.texture;u.dt.value=dt;u.t.value=this.t;pass(this.mA,this.b);this.im.z*=.55;if(this.im.z<.02)this.im.z=0;[this.a,this.b]=[this.b,this.a];rd.setRenderTarget(T0);for(const s of this.sh){s.material.uniforms.a.value=this.a.texture;s.material.uniforms.t.value=this.t}}
}
