// Ray-cast hit boxes: every fighter wears capsules that follow the skeleton, and a strike is a ray from the limb's joint through its tip, plus the path the tip swept since the last frame.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
// [region, joint a, joint b, radius, guard only]
const CAPS=[['head',5,-1,.112],['chest',2,4,.15],['belly',0,2,.148],['thigh',18,20,.085],['thigh',23,25,.085],['shin',20,21,.062],['shin',25,26,.062],['guard',9,11,.068,1],['guard',15,17,.068,1],['guard',7,9,.066,1],['guard',13,15,.066,1]];
export function boxes(f,guard){const W=f.rig.wp,s=f.rig.s;return CAPS.filter(c=>guard||!c[4]).map(([n,a,b,r])=>{if(b<0){const u=V(0,.05,.02).multiplyScalar(s).applyQuaternion(f.rig.wq[5]).add(W[5]),v=V(0,.14,.015).multiplyScalar(s).applyQuaternion(f.rig.wq[5]).add(W[5]);return{n,a:u,b:v,r:r*s}}return{n,a:W[a],b:W[b],r:r*s}})}
const d0=V(),d1=V();
const sd=(p,c)=>{d0.subVectors(c.b,c.a);d1.subVectors(p,c.a);const t=Math.max(0,Math.min(1,d1.dot(d0)/(d0.lengthSq()||1)));return d1.addScaledVector(d0,-t).length()-c.r};
// steps along the ray by the distance to the nearest capsule, so it stops exactly at the first surface
function ray(o,e,B,pad){const d=V().subVectors(e,o),L=d.length();if(L<1e-5)return null;d.divideScalar(L);const p=o.clone();let t=0;for(let i=0;i<20;i++){let m=9,h=null;for(const c of B){const k=sd(p,c)-pad;if(k<m){m=k;h=c}}if(m<.004)return{c:h,p,t};t+=m;if(t>L)return null;p.copy(o).addScaledVector(d,t)}return null}
const ROOT={lh:9,rh:15,le:7,re:13,lk:18,rk:23,lf:20,rf:25,rb:1},PAD={b:.1,h:.05,e:.05,k:.07,f:.055};
const OKR={head:'head guard',chin:'head guard chest',body:'chest belly guard',leg:'thigh shin'};
export function cast(a,b,m,guard,extra=0){const L=m.limb,R=a.rig,tip=R.point(L),from=R.wp[ROOT[L]],B=boxes(b,guard),pad=(PAD[L[1]]+extra)*R.s;const pv=a.tip&&a.tipM==m&&a.tip.distanceTo(tip)<.9?a.tip:null;let h=ray(from,tip,B,pad)||(pv&&ray(pv,tip,B,pad));a.tip=tip;a.tipM=m;const o={hit:!!h,from:from.clone(),to:tip.clone()};if(h){const c=h.c;d0.subVectors(c.b,c.a);d1.subVectors(h.p,c.a);const t=Math.max(0,Math.min(1,d1.dot(d0)/(d0.lengthSq()||1))),x=c.a.clone().addScaledVector(d0,t),n=h.p.clone().sub(x);if(n.lengthSq()<1e-6)n.copy(a.pos).sub(b.pos).setY(0);o.p=x.addScaledVector(n.normalize(),c.r);o.region=c.n;o.clean=OKR[m.at].includes(c.n)}return o}
// optional view for training: capsules in green, guard in blue, the last ray in red with a mark where it landed
export class HitView{constructor(sc){this.sc=sc;const g=new T.BufferGeometry();this.p=new T.BufferAttribute(new Float32Array(9000*3),3);this.c=new T.BufferAttribute(new Float32Array(9000*3),3);g.setAttribute('position',this.p);g.setAttribute('color',this.c);this.o=new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,depthTest:false,transparent:true}));this.o.frustumCulled=false;this.o.renderOrder=9;sc.add(this.o)}
 show(m,on){this.o.visible=!!on;if(!on)return;let n=0;const P=this.p.array,C=this.c.array,ln=(a,b,c)=>{if(n>8990)return;for(const v of [a,b]){P.set([v.x,v.y,v.z],n*3);C.set(c,n*3);n++}};
  for(const f of m.f)for(const c of boxes(f,1)){const x=V().subVectors(c.b,c.a).normalize(),u=V(0,0,1).cross(x);if(u.lengthSq()<.01)u.set(1,0,0).cross(x);u.normalize();const w=V().crossVectors(x,u),col=c.n=='guard'?[.15,.4,1.2]:c.n=='head'?[1.3,.8,.1]:[.15,1,.35],pt=(o,a,h=0)=>o.clone().addScaledVector(u,Math.cos(a)*c.r*Math.cos(h)).addScaledVector(w,Math.sin(a)*c.r*Math.cos(h)).addScaledVector(x,Math.sin(h)*c.r);
   for(let i=0;i<12;i++){const a=i*.5236,b=a+.5236;ln(pt(c.a,a),pt(c.a,b),col);ln(pt(c.b,a),pt(c.b,b),col);if(i%3==0){ln(pt(c.a,a),pt(c.b,a),col);for(let k=0;k<3;k++){ln(pt(c.b,a,k*.52),pt(c.b,a,k*.52+.52),col);ln(pt(c.a,a,-k*.52),pt(c.a,a,-k*.52-.52),col)}}}}
  const r=m.ray;if(r){ln(r.from,r.to,[2,.2,.1]);if(r.p)for(const d of [V(.07,0,0),V(0,.07,0),V(0,0,.07)])ln(r.p.clone().sub(d),r.p.clone().add(d),[2,2,2])}
  this.o.geometry.setDrawRange(0,n);this.p.needsUpdate=this.c.needsUpdate=true}
 dispose(){this.sc.remove(this.o);this.o.geometry.dispose();this.o.material.dispose()}}
