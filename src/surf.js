// Surfaces: scanned photo materials blended by height, a live wetness map, and air that scatters light.
import * as T from 'three';
// ---------------------------------------------------------------- scans: colour is stored as a ratio to its own average, so any scan can take any tint
export const S={concrete:0,slab:1,grit:2,moss:3,sandstone:4,brick:5,planks:6,metal:7,plaster:8,earth:9,cloth:10,blocks:11};
const N=12,arr=(d,s,n,srgb)=>{const t=new T.DataArrayTexture(d,s,s,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
export const txU={uTxC:{value:arr(new Uint8Array([170,170,170,255]),1,1,1)},uTxN:{value:arr(new Uint8Array([128,128,190,255]),1,1)},uQd:{value:1}};
const strip=async(u,s)=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d',{willReadFrequently:true}),o=new Uint8Array(s*s*4*N),h=i.naturalHeight/N;for(let k=0;k<N;k++){x.drawImage(i,0,k*h,i.naturalWidth,h,0,0,s,s);o.set(x.getImageData(0,0,s,s).data,k*s*s*4)}return o};
let sz=0;
// loads behind the game; until then every surface uses its plain colour
export async function loadSurf(q){txU.uQd.value=q>1?1:q>0?.7:0;const s=q>0?512:256;if(s<=sz)return;sz=s;try{const [a,b]=await Promise.all([strip('surf.webp',s),strip('surfn.webp',s)]);for(const [k,d,c] of [['uTxC',a,1],['uTxN',b,0]]){const o=txU[k].value;txU[k].value=arr(d,s,N,c);o.dispose()}return true}catch(e){sz=0;console.warn('surf',e)}}
export const TXG=`
uniform highp sampler2DArray uTxC,uTxN;uniform float uQd;
vec3 txC(float l,vec2 u){return texture(uTxC,vec3(u,l)).rgb*2.5;}
vec3 txN(float l,vec2 u){vec3 n=texture(uTxN,vec3(u,l)).rgb;return vec3(n.xy*2.-1.,n.z);}
// one scan laid down twice at odd angles and mixed by noise, so the repeat never shows
void scan(float l,vec2 p,float s,out vec3 c,out vec3 n){vec2 u=p/s,v=mat2(.8,-.6,.6,.8)*p/(s*1.37)+.37;float k=smoothstep(.35,.65,vn(vec3(p*.55/s,l*3.1)));c=mix(txC(l,u),txC(l,v),k);vec3 b=txN(l,v);b.xy=mat2(.8,.6,-.6,.8)*b.xy;n=mix(txN(l,u),b,k);
 // up close the same scan is read again five times finer, so grain keeps resolving instead of going soft
 if(uQd>.5){float fw=max(length(fwidth(p)),1e-5)/s,fk=smoothstep(.006,.0012,fw);float ld=log2(max(length(dFdx(v)),length(dFdy(v)))*2714.+1e-3);if(fk>.02){vec3 dc=textureLod(uTxC,vec3(v*5.3+.21,l),ld).rgb*2.5;c*=mix(vec3(1.),.35+.65*dc,fk*.75);if(uQd>.9){vec3 dn=textureLod(uTxN,vec3(v*5.3+.21,l),ld).rgb;dn.xy=dn.xy*2.-1.;n.xy+=dn.xy*.6*fk;}}}
 // hollows hold shade and dirt, high spots are rubbed pale
 float h=dot(c,vec3(.133));c*=.80+.34*smoothstep(.12,.46,h);}
// splatting: the taller of two surfaces wins, so grit sits in the low spots instead of cross-fading
float splat(float a,float b,float t){float x=a+1.-t*2.,y=b+t*2.-1.,m=max(x,y)-.22;x=max(x-m,0.);y=max(y-m,0.);return y/(x+y+1e-4);}
float hgt(vec3 c){return dot(c,vec3(.133));}
// three surfaces at once: weights in t, tallest wins with a narrow blend, w comes back as how much of each
vec3 splat3(vec3 h,vec3 t){vec3 x=h*1.1+t*1.6;float m=max(x.x,max(x.y,x.z))-.2;x=max(x-m,0.)*step(.002,t);return x/(x.x+x.y+x.z+1e-4);}
void tri(float l,vec3 p,vec3 N,float s,out vec3 c,out vec3 g,out float r){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;p/=s;c=vec3(0.);g=vec3(0.);r=0.;vec3 n;
 if(w.x>.04){c+=w.x*txC(l,p.zy);n=txN(l,p.zy);g+=w.x*vec3(0.,n.y,n.x);r+=w.x*n.z;}
 if(w.y>.04){c+=w.y*txC(l,p.xz);n=txN(l,p.xz);g+=w.y*vec3(n.x,0.,-n.y);r+=w.y*n.z;}
 if(w.z>.04){c+=w.z*txC(l,p.xy);n=txN(l,p.xy);g+=w.z*vec3(n.x,n.y,0.);r+=w.z*n.z;}
 if(uQd>.5){vec2 q=w.y>.5?p.xz:w.x>.5?p.zy:p.xy;float fk=smoothstep(.006,.0012,max(length(fwidth(p)),1e-5));float ld=log2(max(length(dFdx(q)),length(dFdy(q)))*2714.+1e-3);if(fk>.02){vec3 dc=textureLod(uTxC,vec3(q*5.3+.21,l),ld).rgb*2.5,dn=vec3(0.);if(uQd>.9){dn=textureLod(uTxN,vec3(q*5.3+.21,l),ld).rgb;dn.xy=dn.xy*2.-1.;}c*=mix(vec3(1.),.35+.65*dc,fk*.75);g+=(w.y>.5?vec3(dn.x,0.,-dn.y):w.x>.5?vec3(0.,dn.y,dn.x):vec3(dn.x,dn.y,0.))*.6*fk;}}
 float h=dot(c,vec3(.133));c*=.80+.34*smoothstep(.12,.46,h);}
`;
export const NW='normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);';
// ---------------------------------------------------------------- wetness map: sweat, rain and footprints land here and dry out
const WR=6.6;
export const wetU={uWm:{value:(()=>{const t=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t})()},uRp:{value:Array.from({length:6},()=>new T.Vector4(0,0,-9,0))},uWT:{value:0}};
export const WETG=`
uniform sampler2D uWm;uniform vec4 uRp[6];uniform float uWT;
float wetAt(vec2 p){vec2 q=p/${(WR*2).toFixed(2)}+.5;return max(abs(q.x-.5),abs(q.y-.5))<.5?texture2D(uWm,q).r:0.;}
// rings from feet and falling water
float rings(vec2 p){float o=0.;for(int i=0;i<6;i++){float t=uWT-uRp[i].z;if(t<0.||t>1.5)continue;float d=length(p-uRp[i].xy);o+=sin((d-t*.75)*46.)*exp(-pow((d-t*.75)*7.,2.))*uRp[i].w*(1.-t/1.5);}return o;}
`;
export class Wet{
 constructor(rd){this.rd=rd;this.q=[];this.n=0;this.dry=0;this.ri=0;this.blank=wetU.uWm.value;const M=96,G=this.G=new T.BufferGeometry();this.a=new T.BufferAttribute(new Float32Array(M*4),4);this.M=M;G.setAttribute('position',new T.BufferAttribute(new Float32Array(M*3),3));G.setAttribute('aP',this.a);
  this.sc=new T.Scene();this.cam=new T.Camera();this.fade=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.ReverseSubtractEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{d:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float d;void main(){gl_FragColor=vec4(vec3(d),0.);}'}));
  this.pt=new T.Points(G,new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,vertexShader:`attribute vec4 aP;varying float a;void main(){a=aP.w;gl_Position=vec4(aP.xy/${WR.toFixed(1)},0.,1.);gl_PointSize=max(2.5,aP.z*256./${WR.toFixed(1)}*2.);}`,fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(a*smoothstep(1.,.35,d)),1.);}'}));this.pt.renderOrder=1;for(const o of [this.fade,this.pt]){o.frustumCulled=false;this.sc.add(o)}}
 stamp(x,z,r=.05,a=.5,wait=0){if(this.rt&&this.q.length<260)this.q.push([x,z,r,a,wait])}
 ripple(x,z,a=1){const v=wetU.uRp.value[this.ri=(this.ri+1)%6];v.set(x,z,wetU.uWT.value,a)}
 clear(q){this.q.length=0;if(!this.rt&&q>=0)this.rt=new T.WebGLRenderTarget(512,512,{depthBuffer:false,generateMipmaps:false});if(this.rt){const t=this.rd.getRenderTarget(),c=new T.Color(),a=this.rd.getClearAlpha();this.rd.getClearColor(c);this.rd.setRenderTarget(this.rt);this.rd.setClearColor(0,1);this.rd.clear();this.rd.setRenderTarget(t);this.rd.setClearColor(c,a);wetU.uWm.value=this.rt.texture}}
 update(dt){wetU.uWT.value+=dt;if(!this.rt)return;this.dry+=dt;let n=0;const A=this.a.array;for(let i=0;i<this.q.length;i++){const s=this.q[i];if((s[4]-=dt)>0||n>=this.M)continue;A.set([s[0],s[1],s[2],s[3]],n++*4);this.q[i]=this.q[this.q.length-1];this.q.pop();i--}
  const d=this.dry>.16?1:0;if(!n&&!d)return;if(d)this.dry=0;this.a.needsUpdate=true;this.G.setDrawRange(0,n);this.pt.visible=n>0;this.fade.visible=!!d;this.fade.material.uniforms.d.value=1.01/255;const rd=this.rd,t=rd.getRenderTarget(),ac=rd.autoClear;rd.autoClear=false;rd.setRenderTarget(this.rt);rd.render(this.sc,this.cam);rd.setRenderTarget(t);rd.autoClear=ac}
}
// ---------------------------------------------------------------- air: fog that thins with height, turns distant things bluer and glows toward the light. Every material gets it.
export const air={dir:{x:0,y:1,z:0,w:0},col:{x:0,y:0,z:0,w:.12}};
{const C=T.ShaderChunk;C.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogW;\n#endif\n';C.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogW=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif\n';
 C.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogW;uniform vec4 uAtD,uAtC;\n#ifdef FOG_EXP2\nuniform float fogDensity;\n#else\nuniform float fogNear,fogFar;\n#endif\n#endif\n';
 C.fog_fragment=`#ifdef USE_FOG
{
#ifdef FOG_EXP2
float fL=length(vFogW);vec3 fd=vFogW/max(fL,1e-3);float dh=fd.y*fL*uAtC.w,od=exp(-max(cameraPosition.y,0.)*uAtC.w)*(abs(dh)>1e-3?(1.-exp(-clamp(dh,-8.,8.)))/dh:1.);float fx=fogDensity*fL*min(od*1.25,1.6);
#else
float fL=vFogDepth;vec3 fd=vec3(0.,0.,1.);float fx=smoothstep(fogNear,fogFar,fL)*3.;
#endif
vec3 ext=exp(-fx*fx*vec3(.82,1.,1.2));float mu=dot(fd,uAtD.xyz),mie=.106*pow(max(1.58-1.52*mu,.02),-1.5),ray=.375*(1.+mu*mu);
gl_FragColor.rgb=gl_FragColor.rgb*ext+(fogColor*(.72+.5*ray)+uAtC.rgb*min(mie,3.)*uAtD.w)*(1.-ext);}
#endif
`;
 const u={uAtD:{value:air.dir},uAtC:{value:air.col}};Object.assign(T.UniformsLib.fog,u);for(const k in T.ShaderLib)if(T.ShaderLib[k].uniforms.fogColor)Object.assign(T.ShaderLib[k].uniforms,{uAtD:{value:air.dir},uAtC:{value:air.col}})}
// real sky light: one scattering event through a thin shell of air and haze
export const SCAT=`
vec2 airDen(float h){return exp(-max(h,0.)/vec2(8.,1.25));}
// how much air lies between a point at height h and space, toward a direction with height c (Chapman fit)
float airM(float h,float c,float H){float x=(6371.+h)/H,k=sqrt(1.5708*x);return c>=0.?k/((k-1.)*c+1.):2.*k*exp(min(x-x*sqrt(max(0.,1.-c*c)),30.))-k/(1.-(k-1.)*c);}
vec3 scat(vec3 d,vec3 s){d.y=max(d.y,.004);d=normalize(d);vec3 bR=vec3(5.8e-3,13.5e-3,33.1e-3),bO=vec3(.65e-3,1.88e-3,.085e-3);float bM=5.5e-3;float mu=dot(d,s);
 float L=min(110./d.y,420.);vec3 o=vec3(0.),ms=vec3(0.);vec2 od=vec2(0.);float t0=0.;for(int i=0;i<9;i++){float u=(float(i)+1.)/9.,t1=L*u*u,t=mix(t0,t1,.5),dt=t1-t0;t0=t1;float r=sqrt(6371.*6371.+t*t+2.*6371.*t*d.y),h=r-6371.;vec2 D=airDen(h);od+=D*dt*.5;float cs=(6371.*s.y+t*mu)/r;
  vec2 m=vec2(airM(h,cs,8.)*8.*D.x,airM(h,cs,1.25)*1.25*D.y);vec3 T=exp(-min((bR+bO)*(m.x+od.x)+bM*1.1*(m.y+od.y),vec3(40.)));vec3 sR=bR*D.x*dt;float sM=bM*D.y*dt;
  float g=.78,pm=.1194*(1.-g*g)*(1.+mu*mu)/((2.+g*g)*pow(max(1.+g*g-2.*g*mu,1e-3),1.5));o+=T*(sR*.0597*(1.+mu*mu)+sM*pm);
  // light that has already bounced once fills the shadow side with soft blue
  ms+=exp(-(bR*od.x+bM*od.y))*(sR+sM*.9)*.0796*exp(-(bR+bO)*airM(h,max(cs,.02),8.)*8.*D.x*.35)*.32;od+=D*dt*.5;}
 return (o+ms)*19.;}
vec3 scatOld(vec3 d,vec3 s){float mu=dot(d,s),y=max(d.y,0.)+.012,sy=max(s.y,.012);float am=1./(y+.15*pow(93.885-degrees(acos(min(y,1.))),-1.253)),as=1./(sy+.15*pow(93.885-degrees(acos(sy)),-1.253));
 vec3 bR=vec3(.058,.135,.331),bM=vec3(.05,.046,.042);vec3 tau=(bR+bM)*am;vec3 Ts=exp(-(bR+bM)*as*.42);float mie=.0597*pow(max(1.6084-1.56*mu,.012),-1.5)*1.2;
 return Ts*(bR*am*.0597*(1.+mu*mu)+bM*am*mie)*(1.-exp(-tau))/tau*22.;}
`;
