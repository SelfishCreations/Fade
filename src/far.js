// The background is out of focus, so it is drawn at half size and laid in behind the fight. Fighters, ring and floor stay at full size.
import * as T from 'three';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
export const FAR=1,R0=7.2,H0=4.6;
// closest any triangle of a mesh comes to the middle of the ring; anything well overhead counts as far
const segD=(ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,-(ax*dx+az*dz)/l)):0;return Math.hypot(ax+dx*t,az+dz*t)};
export function isFar(o){const g=o.geometry,P=g?.attributes?.position;if(!P||!o.isMesh||o.isSkinnedMesh)return false;const m=[].concat(o.material);if(m.some(x=>x.transparent||x.depthWrite===false))return false;const M=new T.Matrix4(),v=[0,1,2].map(()=>new T.Vector3()),I=g.index,n=I?I.count:P.count,N=o.isInstancedMesh?o.count:1;if(n*N>9e5&&!o.isInstancedMesh)return false;
 for(let k=0;k<N;k++){M.copy(o.matrixWorld);if(o.isInstancedMesh){const q=new T.Matrix4();o.getMatrixAt(k,q);M.multiply(q);if(!g.boundingSphere)g.computeBoundingSphere();v[0].copy(g.boundingSphere.center).applyMatrix4(M);if(Math.hypot(v[0].x,v[0].z)-g.boundingSphere.radius*M.getMaxScaleOnAxis()*.6<5.4&&v[0].y<H0)return false;continue}
  for(let i=0;i+2<n;i+=3){for(let j=0;j<3;j++)v[j].fromBufferAttribute(P,I?I.getX(i+j):i+j).applyMatrix4(M);const [a,b,c]=v;if(Math.min(a.y,b.y,c.y)>H0)continue;let d=Math.min(segD(a.x,a.z,b.x,b.z),segD(b.x,b.z,c.x,c.z),segD(c.x,c.z,a.x,a.z));const s1=a.x*b.z-b.x*a.z,s2=b.x*c.z-c.x*b.z,s3=c.x*a.z-a.x*c.z;if((s1>=0&&s2>=0&&s3>=0)||(s1<=0&&s2<=0&&s3<=0))d=0;if(d<R0)return false}}
 return true}
export class ScenePass extends RenderPass{
 constructor(scene,cam,make){super(scene,cam);this.make=make;this.on=0;this.rt=null;this.dn=0;
  this.q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthFunc:T.AlwaysDepth,uniforms:{c:{value:null},d:{value:null},p:{value:new T.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D c;uniform highp sampler2D d;void main(){gl_FragColor=vec4(texture2D(c,u).rgb,1.);gl_FragDepth=texture2D(d,u).x;}'}));this.q.frustumCulled=false;this.q.renderOrder=-1e6;this.q.visible=false}
 setSize(w,h){this.w=w;this.h=h;this.drop()}
 drop(){this.rt?.depthTexture?.dispose();this.rt?.dispose();this.rt=null}
 render(rd,wr,rb,dt,mask){const c=this.camera,sm=rd.shadowMap,q=this.q;
  if(!this.on||!sm||this.light&&!this.light.shadow.map){c.layers.enable(FAR);super.render(rd,wr,rb,dt,mask);return}
  if(!this.rt){this.rt=this.make(Math.max(8,Math.round(this.w*.5)),Math.max(8,Math.round(this.h*.5)));if(!this.rt){this.on=0;c.layers.enable(FAR);super.render(rd,wr,rb,dt,mask);return}q.material.uniforms.c.value=this.rt.texture;q.material.uniforms.d.value=this.rt.depthTexture}
  if(q.parent!=this.scene)this.scene.add(q);const nu=sm.needsUpdate;sm.needsUpdate=false;c.layers.set(FAR);q.visible=false;rd.setRenderTarget(this.rt);rd.clear();rd.render(this.scene,c);
  sm.needsUpdate=nu;c.layers.set(0);q.visible=true;super.render(rd,wr,rb,dt,mask);q.visible=false;c.layers.enable(FAR)}
 dispose(){this.drop();this.q.removeFromParent();this.q.geometry.dispose();this.q.material.dispose()}}
