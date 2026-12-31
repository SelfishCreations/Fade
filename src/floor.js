// Floors painted once. The full procedural floor (scans, cracks, moss, dust, stains) is drawn into textures when a place loads; after that the game only reads them, with one fine scan on top for close-ups.
import * as T from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import {NOISEP} from './glsl.js';
import {txU,TXG} from './surf.js';
export const RI=5.2,RO=18;
const live=new Set();let rd=null;
const mk=(s,w)=>{const t=new T.WebGLRenderTarget(s,s,{count:2,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,anisotropy:4});for(const x of t.textures){x.wrapS=x.wrapT=w;x.colorSpace=T.NoColorSpace}return t};
// fine scan laid over each kind: which one, repeats per metre, how strong
export const FINE={concrete:[0,2.33,.5],wet:[2,2.6,.45],stone:[4,2.1,.55],canvas:[10,5.2,1],roof:[2,2.9,.5]};
export class Floor{
 constructor(kind,K,c1,c2,q){this.kind=kind;this.a=mk(q>1?2048:q?1536:1024,T.ClampToEdgeWrapping);this.b=mk(q>0?1024:512,T.MirroredRepeatWrapping);
  this.m=new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,blending:T.NoBlending,uniforms:{R:{value:1},cA:{value:new T.Color(c1)},cB:{value:new T.Color(c2)},...txU},vertexShader:'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'precision highp float;layout(location=0) out vec4 oA;layout(location=1) out vec4 oB;in vec2 u;uniform float R;uniform vec3 cA,cB;float gR,gH,gX=0.;vec3 gN;\n'+NOISEP+TXG+`void main(){vec2 w=(u*2.-1.)*R;vec3 p=vec3(w.x,0.,w.y);${K}
 vec2 gr=vec2(dFdx(gH)/dFdx(w.x),dFdy(gH)/dFdy(w.y));gN.xz-=clamp(gr,-1.2,1.2);oA=vec4(sqrt(clamp(col*.5,0.,1.)),clamp(gR,0.,1.));oB=vec4(clamp(gN.xz*.25+.5,0.,1.),clamp(gX,0.,1.),1.);}`});
  this.u={fA:{value:this.a.textures[0]},fB:{value:this.a.textures[1]},fC:{value:this.b.textures[0]},fD:{value:this.b.textures[1]}};live.add(this);if(rd)this.paint()}
 paint(){const o=rd.getRenderTarget(),q=new FullScreenQuad(this.m),nu=rd.shadowMap.needsUpdate;rd.shadowMap.needsUpdate=false;for(const [t,r] of [[this.a,RI],[this.b,RO]]){this.m.uniforms.R.value=r;rd.setRenderTarget(t);q.render(rd)}rd.setRenderTarget(o);rd.shadowMap.needsUpdate=nu;q._mesh?.geometry}
 dispose(){live.delete(this);this.a.dispose();this.b.dispose();this.m.dispose()}}
export const floorRd=r=>{rd=r};
export const repaint=()=>{if(rd)for(const f of live)f.paint()};
export const dropFloors=()=>{for(const f of [...live])f.dispose()};
export const FLOORG=`uniform sampler2D fA,fB,fC,fD;uniform float fDl,fDs,fDk;
void floorAt(vec2 w,out vec3 col,out float r,out vec3 n,out float x){vec2 a=w/${(RI*2).toFixed(2)}+.5,b=w/${(RO*2).toFixed(2)}+.5;float k=smoothstep(.5,.47,max(abs(a.x-.5),abs(a.y-.5)));vec4 c=mix(texture2D(fC,b),texture2D(fA,a),k),d=mix(texture2D(fD,b),texture2D(fB,a),k);col=c.rgb*c.rgb*2.;r=c.a;x=d.z;
 vec2 q=mat2(.8,.6,-.6,.8)*w*fDs;float f=smoothstep(.012,.002,length(fwidth(w)));vec3 dc=txC(fDl,q),dn=txN(fDl,q);col*=mix(vec3(1.),fDk>.9?dc:.35+.65*dc,f*max(fDk,.75));n=vec3(d.x-.5,0.,d.y-.5)*4.+vec3(dn.x,0.,-dn.y)*(fDk>.9?.8:.5)*f;}
`;
