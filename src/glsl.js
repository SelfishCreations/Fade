export const NOISE=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float sst(float a,float b,float x){return smoothstep(a,b,x);}
float bell(float x,float c,float w){float d=(x-c)/w;return exp(-d*d);}
`;
// threads: warp and weft pass over and under each other. k 0 plain, 1 twill (diagonal), 2 satin (long floats). Returns height, which thread is on top, and a per-thread shade
export const WEAVE=`
vec3 weave(vec2 q,float k){vec2 i=floor(q);float o=k<.5?mod(i.x+i.y,2.):k<1.5?step(2.,mod(i.x+i.y,4.)):step(.5,mod(i.x*2.+i.y,5.));
 // no two threads are the same thickness, and each is itself twisted from finer strands
 float s=mix(h31(vec3(i.y,3.,1.)),h31(vec3(i.x,7.,2.)),o);vec2 f=(fract(q)-.5);f*=1.+.22*(s-.5);vec2 c=cos(clamp(f,-.5,.5)*3.14159);float a=c.x*(.62+.38*c.y),b=c.y*(.62+.38*c.x);float h=mix(b,a,o);vec2 g=o>.5?q:q.yx;h*=.88+.12*sin(g.y*6.283*1.5+(fract(g.x)-.5)*7.);return vec3(h,o,s);}
// one call for any garment: q is metres on the flat cloth. x: shade, y: height, z: how shiny this bit of thread is
vec3 thread(vec2 q,float per,float k){vec2 t=q*per;float fw=max(fwidth(t.x),fwidth(t.y)),fk=1.-smoothstep(.2,.6,fw);if(fk<.01)return vec3(1.,0.,.5);vec3 w=weave(t,k);return vec3(1.+fk*((w.x-.62)*.6+(w.z-.5)*.2+(w.y-.5)*.12),fk*w.x*.0007,mix(.5,w.y*.6+.4*w.x,fk));}
`;
export const RIM=`
 {float fr=uRimK*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 outgoingLight+=diffuseColor.rgb*fr*(uRimA*saturate(-wn.x*.7+.35)+uRimB*saturate(wn.x*.7+.35))+fr*fr*(uRimA+uRimB)*.03;
 outgoingLight+=uFlash*(fr*.9+.12)+diffuseColor.rgb*(1.-metalnessFactor*.5)*lamps((cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz),wn);}
`;
export const rimU={uRimA:{value:null},uRimB:{value:null}};
