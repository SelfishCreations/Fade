// Fire on the fists. Each flame is a small volume of burning gas wrapped around the hand, stepped through by the graphics chip, so it licks up around the glove, splits into tongues and streams behind a punch.
import * as T from 'three';
import {NOISE} from './glsl.js';
import {BBODY,setFire} from './light.js';
import {lens} from './lens.js';
const N=6,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export class Blaze{
 constructor(scene,q){this.q=q;this.t=0;this.S=Array.from({length:N},(_,i)=>({i,k:0,w:0,on:0,p:V(),v:V(),s:V(),a:V(0,1,0),r:.08,h:.1}));
  const G=this.G=new T.InstancedBufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));G.setIndex([0,1,2,0,2,3]);
  this.A=['aP','aA','aK'].map(n=>{const a=new T.InstancedBufferAttribute(new Float32Array(N*4),4);a.setUsage(T.DynamicDrawUsage);G.setAttribute(n,a);return a});G.instanceCount=0;
  const st=q>1?28:q>0?17:13;
  this.M=new T.ShaderMaterial({transparent:true,depthWrite:true,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uT:{value:0}},
   vertexShader:`attribute vec4 aP,aA,aK;varying vec3 W;varying vec4 P,A,K;void main(){P=aP;A=aA;K=aK;float R=aP.w,H=aA.w;vec3 a=(viewMatrix*vec4(aA.xyz,0.)).xyz;float l=length(a.xy);vec2 d=l>.02?a.xy/l:vec2(0.,1.),s=vec2(d.y,-d.x);
    vec4 c=viewMatrix*vec4(aP.xyz+aA.xyz*(H*.5-R*.4),1.);c.xy+=d*position.y*(H*.5*l+R*2.)+s*position.x*(R*2.3+H*.16);W=(vec4(c.xyz-viewMatrix[3].xyz,0.)*viewMatrix).xyz;gl_Position=projectionMatrix*c;/* level with the middle of the hand: the near side of the glove stays clear and the fire comes up from behind and over it */c.z+=R*.12;vec4 f=projectionMatrix*c;gl_Position.z=f.z/f.w*gl_Position.w;}`,
   fragmentShader:NOISE+BBODY+`varying vec3 W;varying vec4 P,A,K;uniform float uT;
float den(vec3 p,out float y){float L=A.w/P.w,h=dot(p,A.xyz);y=clamp((h+.35)/(L+.35),0.,1.);vec3 s=p-A.xyz*h;
 // the gas rises: noise is carried up the flame and stretched along it, and the higher it gets the more it is thrown about
 float f=uT*K.y;vec3 c=s*.85+A.xyz*(h*.42-f)+K.z;vec3 w=vec3(vn(c*.8+2.7),vn(c*.8+17.3),vn(c*.8+31.1))-.5;s+=w*(.55+3.1*y);
 c=s*1.25+A.xyz*(h*.55-f*1.35)+K.z*1.7;float n=vn(c)*.56+vn(c*2.3+5.)*.28+vn(c*5.1+vec3(0.,0.,9.)+w*3.)*.16;
 float wd=mix(1.58,.36,pow(y,.8)),r=length(vec2(length(s),min(0.,h)*1.25))/wd;/* rounded under the fist, not cut off */float e=1.-r+(n-.52)*(1.2+3.1*y)-y*y*.55;return smoothstep(.0,.42,e)*smoothstep(1.,.72,y);}
void main(){vec3 ro=cameraPosition-P.xyz,rd=normalize(W-cameraPosition);float R=P.w,H=A.w,L=H/R;ro/=R;vec3 m=A.xyz*(L*.5-.5);float tc=dot(m-ro,rd),hr=1.95+abs(dot(rd,A.xyz))*L*.5,dt=2.*hr/${st}.;
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float t=tc-hr+dt*mix(.5,j,${q>0?".9":".55"});vec3 o=vec3(0.);float tr=1.;
 for(int i=0;i<${st};i++){vec3 p=ro+rd*t;t+=dt;float y,d=den(p,y);if(d<.004)continue;
  // hottest low down and deep inside, cooling to deep orange and red at the tips
  float TK=mix(1180.,2420.,pow(clamp(d*1.02-y*.66+.10,0.,1.),1.15));float q=TK/1750.;vec3 e=bbody(TK);/* the signature burns blue: white at the heart, deep blue at the tips. With both meters full the blue sits at the base */float hq=clamp((TK-1180.)/1240.,0.,1.),bm=smoothstep(0.,1.,K.w*1.9-y*(1.-K.w)*2.4);e=mix(e,mix(vec3(.03,.16,1.15),vec3(.5,.86,1.15),hq*hq)*(1.25-.4*hq),bm);e*=q*q*q*q*d;/* thin over the glove itself, so you still see it */float g=mix(.10,1.,smoothstep(.10,.42,y)),hk=smoothstep(1250.,1900.,TK);
  o+=tr*e*dt*1.3*g;tr*=exp(-d*dt*(.08+.5*hk)*g);}
 float a=(1.-tr)*K.x;o*=K.x;if(max(a*1.4,max(o.r,o.g)*.55)<.075)discard;gl_FragColor=vec4(o,a);}`});
  this.mesh=new T.Mesh(G,this.M);this.mesh.frustumCulled=false;this.mesh.renderOrder=4;this.mesh.visible=false;scene.add(this.mesh);this.sc=scene}
 // one call per burning hand per frame. k: 0 nothing, 1 full blaze
 burn(i,p,r,k,dt,b=0){const s=this.S[i];s.on=1;s.b=(s.k<.03?b:s.b+(b-s.b)*Math.min(1,dt*6))||0;s.r=r;if(!(dt>0))return;const d=V().subVectors(p,s.p);if(!s.k&&s.w<.01||d.length()>.7)d.set(0,0,0),s.s.set(0,0,0);s.v.copy(d).divideScalar(dt);if(s.v.length()>9)s.v.setLength(9);s.s.lerp(s.v,1-Math.exp(-13*dt));s.p.copy(p);s.w=k}
 update(dt,fx){this.t+=dt;if(this.t>600)this.t=0;let n=0;const [P,A,K]=this.A,hot=lens.hot;hot.length=0;const L=[null,null,null];
  /* furthest first, so a near flame lies over a far one */const cp=fx.cam.position;for(const s of this.S)s.z=s.p.distanceToSquared(cp);for(const s of [...this.S].sort((a,b)=>b.z-a.z)){const k=s.on?s.w:0;s.on=0;s.k+=(k-s.k)*(1-Math.exp(-(k>s.k?5:7)*dt));if(s.k<.02){if(!k)s.k=0;continue}
   // hot gas wants to go up; a moving fist leaves it behind
   const sp=s.s.length(),a=V(0,1,0).addScaledVector(s.s,-.42),l=a.length();a.divideScalar(Math.max(.01,l));s.a.lerp(a,1-Math.exp(-20*dt)).normalize();
   const fl=ss(.22,.5,s.k),H=s.r*(1.1+5.9*s.k)*(.9+.1*Math.sin(this.t*9+s.i*2.1)+.08*Math.sin(this.t*17.3+s.i*4))*Math.min(1.75,Math.max(.85,.6+.4*l));
   if(fl>.01){const j=n++;P.array.set([s.p.x,s.p.y,s.p.z,s.r*(.9+.16*s.k)],j*4);A.array.set([s.a.x,s.a.y,s.a.z,H],j*4);K.array.set([fl,2.1+sp*.35+s.k*.5,s.i*7.31+1,s.b],j*4)}
   // shimmer in the air over it starts before the first flame shows
   hot.push([s.p.x+s.a.x*H*.55,s.p.y+s.a.y*H*.55,s.p.z+s.a.z*H*.55,s.r*(1.5+1.5*s.k),.35+.65*s.k]);
   const g=L[s.i>>1]??={p:V(),w:0};g.p.addScaledVector(s.p,s.k).addScaledVector(s.a,s.k*H*.45);g.w+=s.k;g.b=(g.b||0)+s.k*(s.b||0);
   // embers break off the tips and ride the hot air
   if(Math.random()<dt*(s.k>.9?34:s.k*9)*fl*(1-.75*(s.b||0))){const r=()=>Math.random()-.5,u=.25+Math.random()*.6;fx.add(V(s.p.x+s.a.x*H*u+r()*s.r*1.4,s.p.y+s.a.y*H*u+r()*.05,s.p.z+s.a.z*H*u+r()*s.r*1.4),V(r()*.9-s.s.x*.06,.9+Math.random()*1.3,r()*.9-s.s.z*.06),.35+Math.random()*.65,.0016+Math.random()*.0016,3,{r:2250+Math.random()*350,g:0,b:0},1,-1.1,.9)}}
  this.G.instanceCount=n;this.mesh.visible=n>0;this.M.uniforms.uT.value=this.t;if(n)for(const a of [P,A,K])a.needsUpdate=true;
  // and it lights whoever is holding it
  setFire(L.filter(Boolean).slice(0,2).map((g,i)=>{const f=.84+.1*Math.sin(this.t*12.7+i*3)+.09*Math.sin(this.t*29+i*5);return[g.p.x/g.w,g.p.y/g.w,g.p.z/g.w,Math.min(1.25,g.w*.5)*f,g.b/g.w]}))}
 dispose(){this.sc.remove(this.mesh);this.G.dispose();this.M.dispose();setFire([])}
}
