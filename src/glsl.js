export const NOISE=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float sst(float a,float b,float x){return smoothstep(a,b,x);}
float bell(float x,float c,float w){float d=(x-c)/w;return exp(-d*d);}
`;
export const RIM=`
 {float fr=uRimK*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 outgoingLight+=diffuseColor.rgb*fr*(uRimA*saturate(-wn.x*.7+.35)+uRimB*saturate(wn.x*.7+.35))+fr*fr*(uRimA+uRimB)*.03;
 outgoingLight+=uFlash*(fr*.9+.12)+diffuseColor.rgb*(1.-metalnessFactor*.5)*lamps((cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz),wn);}
`;
export const rimU={uRimA:{value:null},uRimB:{value:null}};
