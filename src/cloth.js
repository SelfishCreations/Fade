// Shorts cloth: each leg is a sleeve of linked points hung from the hip. They keep their own momentum, stay joined to their neighbours, and are pushed out by the thigh. The mesh follows them in the vertex shader.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const CC=10,CR=3;
export class Sleeve{
 constructor(b,hem,top){this.b=b;this.u=Array.from({length:2*CC*CR},()=>V());const J=b.J,s=b.cfg.ht/1.8,H=J[18],K=J[20];this.s=s;this.leg=new T.Vector4(Math.abs(H.x),H.z,Math.abs(K.x),K.z);this.yr=new T.Vector4(top,hem,H.y,K.y);this.r0=[];this.x=[];this.v=[];this.on=0;
  for(let i=0;i<2;i++)for(let r=0;r<CR;r++)for(let c=0;c<CC;c++){const t=(r+1)/CR,y=top+(hem-top)*t,f=(H.y-y)/(H.y-K.y),sd=i?-1:1,cx=sd*(Math.abs(H.x)+(Math.abs(K.x)-Math.abs(H.x))*f),cz=H.z+(K.z-H.z)*f,a=c/CC*6.2832,R=(.098-.012*t+.028*t)*s;this.r0.push(V(cx+sd*Math.cos(a)*R,y,cz+Math.sin(a)*R));this.x.push(V());this.v.push(V())}
  this.link=[];for(let r=0;r<CR;r++)for(let c=0;c<CC;c++)this.link.push(this.r0[r*CC+c].distanceTo(this.r0[r*CC+(c+1)%CC]));this.a=V();this.d=V();this.m0=new T.Matrix4();this.m1=new T.Matrix4()}
 // W joint positions, R joint rotations
 update(dt,W,R){if(dt<=0)return;const J=this.b.J,s=this.s,first=!this.on;this.on=1;const h=Math.min(dt,1/40);const tg=this.tg||(this.tg=this.r0.map(()=>V()));
  for(let k=0;k<this.r0.length;k++){const i=k<CC*CR?0:1,r=((k%(CC*CR))/CC)|0,hip=i?24:19,w=[.55,.9,1][r],p=this.r0[k];this.a.copy(p).sub(J[hip]).applyQuaternion(R[hip]).add(W[hip]);this.d.copy(p).sub(J[0]).applyQuaternion(R[0]).add(W[0]);tg[k].lerpVectors(this.d,this.a,w);if(first||this.x[k].distanceToSquared(tg[k])>.16){this.x[k].copy(tg[k]);this.v[k].set(0,0,0)}
   const st=[300,170,115][r],v=this.v[k];v.addScaledVector(this.d.copy(tg[k]).sub(this.x[k]),st*h);v.y-=.45*h*(r+1);v.multiplyScalar(Math.exp(-[11,8,6.2][r]*h));this.x[k].addScaledVector(v,h)}
  for(let it=0;it<2;it++)for(let i=0;i<2;i++){const o=i*CC*CR,A=W[i?23:18],B=W[i?25:20],ab=this.a.copy(B).sub(A),L=ab.lengthSq();
   for(let r=0;r<CR;r++)for(let c=0;c<CC;c++){const p=this.x[o+r*CC+c],n=this.x[o+r*CC+(c+1)%CC];this.d.copy(n).sub(p);const l=this.d.length()||1e-6,f=(l-tg[o+r*CC+c].distanceTo(tg[o+r*CC+(c+1)%CC]))/l*.3;p.addScaledVector(this.d,f);n.addScaledVector(this.d,-f);
     // thigh collision
     const t=Math.max(0,Math.min(1,((p.x-A.x)*ab.x+(p.y-A.y)*ab.y+(p.z-A.z)*ab.z)/L)),q0=tg[o+r*CC+c],t0=Math.max(0,Math.min(1,((q0.x-A.x)*ab.x+(q0.y-A.y)*ab.y+(q0.z-A.z)*ab.z)/L)),mn=Math.min((.088-.02*t)*s,Math.hypot(q0.x-A.x-ab.x*t0,q0.y-A.y-ab.y*t0,q0.z-A.z-ab.z*t0)*.97);this.d.set(p.x-A.x-ab.x*t,p.y-A.y-ab.y*t,p.z-A.z-ab.z*t);const q=this.d.length()||1e-6;if(q<mn){p.addScaledVector(this.d,(mn-q)/q);this.v[o+r*CC+c].addScaledVector(this.d,Math.min(1.2,(mn-q)*14)/q*.2)}}}
  // the drawn cloth may swing along and around the leg, but never sinks into it or balloons away from it
  for(let k=0;k<this.u.length;k++){const i=k<CC*CR?0:1,r=((k%(CC*CR))/CC)|0,A=W[i?23:18],B=W[i?25:20],u=this.u[k].copy(this.x[k]).sub(tg[k]),ab=this.a.copy(B).sub(A).normalize(),n=this.d.copy(tg[k]).sub(A);n.addScaledVector(ab,-n.dot(ab)).normalize();const rad=u.dot(n),c=Math.max(0,Math.min(.022*s,rad));u.addScaledVector(n,c-rad);const lim=[.012,.024,.038][r]*s,l=u.length();if(l>lim)u.multiplyScalar(lim/l)}}
}
export const CLOTH_VH=`uniform vec3 uCl[${2*CC*CR}];uniform vec4 uLg,uYr;
vec3 clP(int l,int r,float c){int a=int(floor(c)),b=(a+1)%${CC};int o=l*${CC*CR}+r*${CC};return mix(uCl[o+a%${CC}],uCl[o+b],fract(c));}
vec3 cloth(vec3 p){float t=clamp((uYr.x-p.y)/(uYr.x-uYr.y),0.,1.)*${CR}.;if(t<=0.)return vec3(0.);float sd=p.x<0.?-1.:1.,f=(uYr.z-p.y)/(uYr.z-uYr.w);float ax=p.x*sd-mix(uLg.x,uLg.z,f),az=p.z-mix(uLg.y,uLg.w,f);float c=fract(atan(az,ax)/6.28318+1.)*${CC}.;int l=p.x<0.?1:0;int r=int(min(floor(t),${CR-1}.));vec3 lo=clP(l,r,c),up=r>0?clP(l,r-1,c):vec3(0.);return mix(up,lo,t-float(r))*smoothstep(.0,.035,p.x*sd);}
`;
