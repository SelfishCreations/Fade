import * as T from 'three';
import {NOISEP as NOISE} from './glsl.js';
// ------------------------------------------------ skin baking (GPU, uv space)
export const TONES=['#f0c6a8','#dba47c','#c08153','#94603d','#6f4730','#4b3022','#34231c'].map(c=>new T.Color(c));
export const toneColor=t=>{const x=Math.min(.9999,Math.max(0,t))*(TONES.length-1),i=x|0;return TONES[i].clone().lerp(TONES[i+1],x-i)};
export const BAKE_F=`precision highp float;varying vec3 vP,vN;varying vec2 vU;varying float vHead;
uniform float uMode,uTone,uBrow,uBeard,uHairLo,uHairHi,uHairDen,uFem,uGlam,uShK,uGloss,uScar,uSlit,uAnk,uHand,uKnee,uTatA,uTatL,uTatC,uTatB,uLine;uniform vec3 uRt[120];uniform float uRn;uniform vec3 uLipC,uShC,uSkin,uHair,uAnkC,uAnkC2,uHandC,uHandC2,uKneeC;
varying float vFin;uniform vec3 jE,jW,jK,jKn,jA,jT,jS,jH;uniform float hS,uHT;uniform vec3 jHd;
${NOISE}
float band(float t,float n,float w){float f=fract(t*n);return sst(0.,.12,f)*sst(w+.12,w,f);}
float tat(vec3 p,float t,float a,float k){ // t along limb, a angle
 if(k>3.5)return 0.;float v=0.;if(k<1.5){v=max(band(t,7.,.35)*step(.3,fract(a*3.+floor(t*7.)*.5)),band(t+.03,3.5,.12));v=max(v,sst(.09,.05,abs(abs(fract(a*4.)-.5)-abs(fract(t*9.)-.5)))*.95);}
 else if(k<2.5){vec2 q=vec2(a*6.,t*12.);vec2 f=abs(fract(q)-.5);v=sst(.07,.03,abs(f.x+f.y-.34));v=max(v,sst(.1,.06,length(f)));v=max(v,sst(.03,.015,abs(f.x-f.y)));}
 else{float n=fbm(p*17.);v=sst(.045,.015,abs(n-.47))+sst(.6,.64,n)*.8;}
 return clamp(v,0.,1.);}
// full coverage: the skin is divided into uneven patches and every patch holds its own piece (rose, skull, star, web, feathers, script), with soft smoke filling in between. q in metres
float full(vec2 q){q+=vn(vec3(q*16.,3.))*.018;vec2 g=q/.096,ci=floor(g),bi=vec2(0.),bd=vec2(0.);float a1=9.,a2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=ci+vec2(float(x),float(y)),c=o+.22+.56*vec2(h31(vec3(o,1.)),h31(vec3(o,5.))),d=g-c;float l=dot(d,d);if(l<a1){a2=a1;a1=l;bi=o;bd=d;}else if(l<a2)a2=l;}
 float edge=sqrt(a2)-sqrt(a1),h=h31(vec3(bi,9.)),ro=(h31(vec3(bi,11.))-.5)*1.4;vec2 d=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*bd;float r=length(d),a=atan(d.y,d.x),v=0.,L=.05;
 if(h<.24){float pt=r*7.5+a/6.283-.22*sin(a*5.+floor(r*7.5+a/6.283)*1.9);v=sst(.17,.06,abs(fract(pt)-.5))*step(r,.56)+.55*sst(.5,1.,fract(pt))*step(r,.56);v=max(v,.8*step(.52,r)*sst(.12,.02,abs(abs(sin(a*2.5))-.75))*step(r,.74));}
 else if(h<.42){vec2 e=d*vec2(1.,.92)-vec2(0.,.1);float sk=length(e*vec2(1.,1.))-.36,jw=max(abs(d.x)-.2,abs(d.y+.3)-.16),b=min(sk,jw);v=sst(L,L*.3,abs(b));vec2 ey=vec2(abs(d.x)-.15,d.y-.04);v=max(v,sst(.12,.085,length(ey*vec2(1.,1.15))));v=max(v,step(abs(d.x),(.02-d.y-.1)*.6)*step(-.2,d.y));v=max(v,sst(.03,.012,abs(fract(d.x*11.)-.5)*.09)*step(abs(d.y+.36),.09)*step(jw,0.));v=max(v,.45*step(b,0.)*sst(-.02,.35,abs(d.x)));}
 else if(h<.56){float w=abs(fract(a/6.283*8.)-.5)*r,sp=r*(1.25+.9*pow(abs(cos(a*4.)),6.)*-.75);v=sst(.02,.0,abs(sp-.3))+step(sp,.3)*step(.5,fract(a/6.283*8.));v=max(v,sst(.028,.01,abs(r-.5)));v=max(v,sst(.028,.01,abs(r-.57)));}
 else if(h<.68){float k=a/6.283*10.,f=abs(fract(k)-.5)*2.;v=sst(.035,.012,(1.-f)*r*.31);v=max(v,sst(.10,.03,abs(fract(r*6.+.32*f*f)-.5)));v*=step(r,.72);}
 else if(h<.86){vec2 u=vec2(d.x*6.,d.y*7.);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u)-vec2(.5,0.);float c=length(f*vec2(1.,.85));v=sst(.11,.04,abs(c-.48))+.65*sst(.15,.5,c)*step(c,.48)*step(.2,f.y+f.x*.2);v*=step(r,.75);}
 else{float ln=d.y*6.5,i=floor(ln),f=fract(ln)-.5,x=d.x*21.+i*7.;v=sst(.14,.05,abs(f-.26*sin(x+.9*sin(x*.53+i))*(.6+.5*sin(x*.31+i*2.))))*step(abs(d.y),.4)*step(abs(d.x),.62);}
 float bg=.8*sst(.38,.66,fbm(vec3(q*26.,7.)));v=max(v*sst(.03,.09,edge),bg*sst(.02,.12,edge)*(1.-.5*step(r,.5)));return clamp(v,0.,1.);}
void main(){vec3 p=vP,ap=vec3(abs(p.x),p.yz);float dv=abs(vU.y-.4833),u=vU.x;float face=step(.62,vU.x)*step(.13,vU.y)*step(vU.y,.86);
 float s=hS;vec3 n=normalize(vN);float micro=fbm(p*vec3(420.)),mid=fbm(p*38.),big=fbm(p*9.);
 vec3 col=uSkin;float h=0.,ro=.52;float lum=dot(uSkin,vec3(.3,.6,.1));
 col*=.86+.28*mid;col=mix(col,col*vec3(1.07,.93,.88),big*.5);col*=.93+.14*micro;
 h+=micro*.35+vn(p*900.)*.2+vn(p*260.)*.22;
 // veins
 float arm=sst(.0,.05,dot(ap-jS,normalize(jE-jS)))*step(jS.x*.95,ap.x);float ve=sst(.03,.0,abs(fbm(p*vec3(13.,9.,13.)+3.)-.5));h+=ve*arm*1.1*(1.-uFem*.8);col=mix(col,col*vec3(.93,.96,.98),ve*arm*.5);
 // limb params
 vec3 fa=jW-jE;float tf=dot(ap-jE,fa)/dot(fa,fa);vec3 ua=jE-jS;float tu=dot(ap-jS,ua)/dot(ua,ua);float onArm=step(jS.x+.02*s,ap.x)*step(jH.y*.84,ap.y);
 vec3 hd=jK-jW;float th=dot(ap-jW,hd)/dot(hd,hd);float isH=onArm*step(-.6,th)*step(.55,tf);
 vec3 lg=jA-jKn;float tl=dot(ap-jKn,lg)/dot(lg,lg);float onLeg=step(ap.y,jKn.y+.45*s)*(1.-onArm);
 // knuckles, elbows, knees, soles
 float dry=onLeg*bell(tl,-.02,.09)*sst(-.2,.6,n.z)+onArm*bell(tu,1.02,.07)*sst(.1,-.6,n.z);col=mix(col,col*vec3(.8,.72,.7),dry*.55);h-=dry*fbm(p*70.)*.8;
 float sole=step(ap.y,.09*s)*sst(-.4,-.8,n.y)*(1.-onArm);col=mix(col,mix(vec3(.72,.42,.3),col,.35),sole);
 // chest detail
 if(uFem<.5){float a=length((ap-vec3(jS.x*.66,jS.y-.115*s,0.)).xy)/s;float f=step(0.,n.z)*step(p.y,jS.y)*(1.-face)*(1.-onArm);col=mix(col,col*vec3(.55,.4,.38),f*sst(.017,.011,a)*.85);h+=f*(sst(.006,.002,a)*5.+sst(.016,.011,a)*vn(p*500.)*.9);}
 // abs line shading helps the etched look
 float ax=ap.x/s,front=sst(.25,.8,n.z)*(1.-face)*(1.-onArm);float abd=front*sst(jH.y-.045*s,jH.y+.05*s,p.y)*sst(jS.y-.17*s,jS.y-.23*s,p.y);
 float ya=(p.y-jH.y)/s;float g=bell(ax,0.,.007)+bell(ax,.077+.018*ya,.011)*.8;float r=0.;for(int i=0;i<4;i++)r+=bell(ya+ax*.12,.118+float(i)*.062,.0065);g+=r*sst(.08,.06,ax)*.85;
 g*=abd*uLine;h-=g*7.;col*=1.-g*.3;
 float ser=(1.-face)*(1.-onArm)*sst(.075,.1,ax)*sst(.2,.6,abs(n.x))*sst(jS.y-.3*s,jS.y-.24*s,p.y)*sst(jS.y-.12*s,jS.y-.17*s,p.y)*sst(0.,.2,n.z);float sr=pow(abs(sin((p.y*1.+p.z*.6)/s*75.)),6.)*ser*uLine;h-=sr*3.;col*=1.-sr*.12;
 // ---- face, painted in uv space
 if(face>.5){
  float ey=length(vec2((u-.8395)/.0085,(dv-.034)/.0145));col=mix(col,col*vec3(.72,.62,.62),sst(1.9,.8,ey)*.55);col=mix(col,col*.35,sst(.95,.6,ey)*.6);
  float lash=sst(.0016,.0006,abs(length(vec2((u-.8388)/.0048,(dv-.0335)/.0105))-1.)*.0045)*step(u,.8395);col=mix(col,vec3(.012),lash*.85);
  // makeup, laid out on the real lid: shadow up to the brow, liner along the lash line with a flick, colour high on the cheek
  if(uGlam>.5){float t=(dv-.025)/.0195,tc=clamp(t,0.,1.),ed=mix(.840,.838,tc)-.0062*pow(sin(3.1416*tc),.8),eb=mix(.840,.838,tc)+.0032*sin(3.1416*tc);
   float sh=sst(-.2,.1,t)*sst(1.62,1.1,t)*sst(.8235,.8285,u-.0010*t)*sst(ed+.0012,ed+.0002,u);col=mix(col,mix(uShC,uShC*.35,sst(.0052,.0008,abs(u-ed))*(.45+.55*tc)),sh*uShK);
   float un=sst(.0,.2,t)*sst(1.15,.95,t)*sst(.0030,.0006,abs(u-eb-.0006));col=mix(col,uShC*.3,un*uShK*.6);
   float wd=mix(.0009,.0021,tc),ln=sst(wd+.0006,wd-.0002,abs(u-ed+wd*.5))*sst(.0,.12,t)*sst(1.06,1.,t);vec2 a0=vec2(.8376,.0440),b0=vec2(.8335,.0522),d0=vec2(u,dv)-a0,l0=b0-a0;float tt=clamp(dot(d0,l0)/dot(l0,l0),0.,1.);ln=max(ln,sst(.0014*(1.-tt)+.0004,.0007*(1.-tt),length((d0-l0*tt)*vec2(1.,.6))));
   col=mix(col,vec3(.009,.007,.008),ln*.96);col=mix(col,col*vec3(1.14,.78,.76),bell(u,.864,.011)*bell(dv,.06,.017)*.28);}
  col=mix(col,col*vec3(1.12,.86,.82),(bell(u,.872,.02)*bell(dv,.045,.028)+bell(u,.868,.012)*bell(dv,.0,.012))*.45);
  float lx=dv/.0232,mc=.909;float up=.0082*sqrt(max(0.,1.-lx*lx))*(1.-.22*bell(dv,0.,.0035)+.1*bell(dv,.006,.004)),lo=.0088*sqrt(max(0.,1.-lx*lx));
  float lp=u<mc?sst(up+.0012,up-.0006,mc-u):sst(lo+.0012,lo-.0008,u-mc);lp*=step(lx,1.);
  vec3 lc=mix(col*vec3(1.05,.62,.58),vec3(.55,.2,.18),.18+.12*(1.-uTone))*mix(1.,.72,step(u,mc)*(.3+uTone*.7));lc=mix(lc,vec3(.5,.07,.08),uFem*.35);if(uGlam>.5){float l1=min(1.,dv/.0205),ut=.8958+.0009*bell(dv,0.,.0022)+.0122*pow(l1,3.),lb=.9240-.0125*pow(l1,4.5);lp=sst(ut-.0002,ut+.0007,u)*sst(lb+.0004,lb-.0009,u)*sst(.0212,.0200,dv);lc=uLipC*(u<.908?.78:1.)*(.94+.12*bell(dv,.004,.006))*(1.-.45*sst(.0012,.0,u-ut)*step(u,.908)-.35*sst(.0014,.0,lb-u)*step(.908,u));}
  col=mix(col,lc,lp*mix(.8,.93,uGlam));ro=mix(ro,mix(.34,mix(.46,.10,uGloss),uGlam),lp);h-=lp*pow(abs(sin(dv*2600.+vn(p*300.)*2.)),3.)*.7;col=mix(col,vec3(.03,.008,.008),sst(.0012,.0,abs(u-mc))*step(lx,.97)*.8);
  float ns=length(vec2((u-.8775)/.0035,(dv-.0085)/.004));col=mix(col,vec3(.02,.008,.006),sst(1.1,.5,ns)*.85);
  float po=pow(vn(p*820.),3.)*(bell(dv,.0,.05));h-=po*1.3;
  // brows
  float bt=(dv-.0125)/.041,bu=.8235-.0032*sin(clamp(bt,0.,1.)*2.6)+.0062*bt*bt*bt,bw=mix(.0052,.0022,clamp(bt,0.,1.))*uBrow;if(uGlam>.5){float b1=clamp(bt,0.,1.);bu=.8242-.0060*sin(pow(b1,1.25)*2.55)+.0050*b1*b1*b1;bw=mix(.0040,.0012,b1*b1)*uBrow;}
  float hr=vn(vec3(u*1500.+dv*900.,dv*330.,3.));float br=sst(bw,bw*.35,abs(u-bu)+hr*.0016)*sst(-.04,.05,bt)*sst(1.02,.92,bt);
  if(uSlit>.5&&vU.y>.4833)br*=1.-sst(.0016,.0009,abs(dv-.043));
  col=mix(col,mix(uHair*.35,vec3(.024,.014,.010),uGlam),br*(.8+.2*hr));h+=br*hr*2.2;
  // scars
  if(uScar>.5&&vU.y<.4833){float sc=sst(.0011,.0003,abs((dv-.052)-(u-.862)*.55))*sst(.846,.849,u)*sst(.885,.88,u);col=mix(col,col*vec3(1.35,1.05,1.)+.05,sc*.8);h-=sc*2.5;}
  if(uScar>1.5&&vU.y>.4833){float sc=sst(.0012,.0003,abs((u-.80)-(dv-.02)*.5))*sst(.012,.015,dv)*sst(.05,.045,dv);col=mix(col,col*vec3(1.3,1.05,1.)+.04,sc*.8);h-=sc*2.;}
 }
 // ---- scalp fade + beard, in head space (q: 0 at skull base, 1 at crown)
 vec3 q=(p-jHd)/uHT;if(vHead>.4){
  float qa=abs(q.x);float line=mix(.30,.70,sst(.18,.62,q.z));line=mix(line,.02,sst(-.05,-.42,q.z)); // natural hairline
  line+=uLine*0.;float wob=(vn(p*160.)-.5)*.02;
  float in_=sst(line-.012,line+.02,q.y+wob);float ear=face*sst(.0,.02,length(vec2(u-.848,min(abs(vU.y-.625),abs(vU.y-.343))))-.036);
  float fade=mix(1.,sst(max(line,.27)+uHairLo,max(line,.27)+uHairHi,q.y),step(uHairLo,uHairHi-.001));
  float grain=vn(p*vec3(1500.,1100.,1500.));float den=in_*fade*uHairDen*ear;
  // parted scalp: every loc sits in its own patch of hair with bare lines between the patches, and a plain shaved band round the edge
  if(uRn>.5&&in_>.01){vec3 dn=normalize(q-vec3(0.,.5,-.02))+(vec3(vn(p*260.),vn(p*260.+7.),vn(p*260.+13.))-.5)*.035;dn=normalize(dn);float a1=9.,a2=9.;for(int i=0;i<120;i++){if(float(i)>=uRn)break;float a=distance(dn,uRt[i]);if(a<a1){a2=a1;a1=a;}else if(a<a2)a2=a;}
   float rg=q.y-line,pt=sst(.012,.05,a2-a1)*sst(.34,.13,a1);den=face*in_*ear*mix(.8*sst(-.01,mix(.14,.04,sst(-.2,.2,q.z)),rg),.12+1.05*pt,sst(.02,.045,rg));}
  float st=clamp(den*(.62+.6*grain),0.,1.);
  col=mix(col,uHair*(.45+.35*grain),st);h+=st*grain*1.6;ro=mix(ro,.78,st);
  float bz=sst(.46,.34,q.y)*sst(.05,.25,q.z);float jaw=max(sst(.918,.93,u),sst(.075,.1,dv)*sst(.868,.885,u))*bz;float side=sst(.09,.115,dv)*sst(.84,.86,u)*sst(.42,.36,q.y)*step(0.,q.z);
  float mus=bell(u,.8935,.0055)*sst(.034,.022,dv)*sst(.0015,.005,dv);float goat=sst(.921,.927,u)*sst(.03,.02,dv)*sst(.965,.95,u);float ch=bell(dv,.0285,.005)*sst(.89,.9,u)*sst(.935,.925,u);
  float bd=uBeard<.5?0.:uBeard<1.5?mus*.45:uBeard<2.5?max(max(goat,mus),ch):uBeard>5.5?max(bell(u,.8924,.0066)*sst(.036,.027,dv)*(.7+.3*sst(.0,.005,dv)),bell(dv,.0290,.0050)*sst(.893,.899,u)):uBeard>4.5?max(bell(u,.8928,.0062)*sst(.036,.025,dv)*(.6+.4*sst(.0,.005,dv)),bell(dv,.0295,.005)*sst(.889,.895,u)*sst(.914,.904,u)):uBeard>3.5?max(max(bell(u,.8925,.0068)*sst(.037,.026,dv)*(.55+.45*sst(.0,.006,dv)),bell(dv,.0305,.0048)*sst(.89,.896,u)*sst(.912,.902,u)*.9),0.):max(mus*1.1,ch);
  bd*=face*sst(-.02,.08,q.y+q.z*.35);
  // jawline beard: a dense band along the edge of the jaw and under the chin, the front of the chin left clean
  // chin beard: full on the point of the chin with a patch up to the lip, joined to the mustache by thin sides
  // connected goatee: mustache running down both sides of the mouth into a full chin, with a soul patch
  if(uBeard>5.5){float wb=(vn(p*220.)-.5)*.03;float cb=sst(-.30,-.355,q.y+wb+qa*qa*.5)*sst(.262,.205,qa+wb)*sst(-.62,-.53,q.y)*sst(.2,.34,q.z);cb=max(cb,sst(.075,.02,qa+(-.235-q.y)*.25+wb)*sst(-.222,-.25,q.y+wb*.5)*sst(.5,.6,q.z)*.75);cb=max(cb,bell(qa,.180,.024)*sst(-.10,-.16,q.y)*sst(-.44,-.38,q.y)*sst(.36,.46,q.z)*1.05);bd=max(bd*1.35,cb*1.2*face*step(dv,.3));
   // rounded line-up: the top edge rolls over and down at the corners of the mouth instead of ending in points
   float te=-.092-.010*sst(.03,.0,qa)-.150*pow(min(qa/.212,1.3),3.0)+wb*.25;bd*=sst(te+.010,te-.012,q.y);}
  else if(uBeard>4.5){float wb=(vn(p*220.)-.5)*.03;float cb=sst(-.3,-.37,q.y+wb+qa*qa*.8)*sst(.245,.17,qa+wb)*sst(-.62,-.53,q.y)*sst(.2,.36,q.z);cb=max(cb,sst(.05,.025,qa)*sst(-.235,-.26,q.y)*sst(.5,.6,q.z)*.85);cb=max(cb,bell(qa,.175,.03)*sst(-.16,-.2,q.y)*sst(-.42,-.36,q.y)*sst(.4,.5,q.z)*.7);bd=max(bd*1.2,cb*1.1*face*step(dv,.3));}
  else if(uBeard>3.5){float wb=(vn(p*220.)-.5)*.035,ye=mix(-.2,-.35,sst(.0,.42,q.z))-.02*sst(.12,.0,qa);float jl=sst(ye+.045,ye-.045,q.y+wb)*sst(-.64,-.54,q.y)*sst(-.02,.12,q.z);jl=max(jl,sst(.05,.12,q.z)*sst(.27,.17,q.z+wb)*sst(.32,.36,qa)*sst(.2,.05,q.y)*.75);bd=max(bd*1.25,jl*1.15*face*step(dv,.3));}
  // full beard and stubble: one unbroken shape from the sideburns down the jaw, round the chin and up into the mustache, thinning at the cheek line
  else if((uBeard>2.5&&uBeard<3.5)||(uBeard>.5&&uBeard<1.5)){float wb=(vn(p*200.)-.5)*.045+(vn(p*70.)-.5)*.03,ye=mix(-.10,-.255,sst(.05,.52,q.z));float fb=sst(ye+.05,ye-.07,q.y+wb)*sst(-.66,-.55,q.y)*sst(-.03,.10,q.z);float sb=sst(.03,.12,q.z)*sst(.30,.19,q.z+wb)*sst(.31,.35,qa)*sst(.22,.06,q.y)*sst(-.2,-.1,q.y)*.85;
   float lip=sst(.010,.004,abs(u-.9035))*sst(.034,.026,dv);fb=max(fb,sb)*(1.-lip);fb=max(fb,bell(qa,.185,.032)*sst(-.10,-.17,q.y)*sst(-.44,-.36,q.y)*sst(.36,.48,q.z));fb*=1.-lip*.8;bd=max(bd,fb*(uBeard<1.5?.42:1.12)*face*step(dv,.3));}
  float gb=vn(p*vec3(1300.,900.,1300.));bd=clamp(bd*(.5+.75*gb),0.,1.);col=mix(col,uHair*(.5+.3*gb),bd*.92);h+=bd*gb*2.;ro=mix(ro,.7,bd);}
 // ---- tattoos
 float an=atan(p.z-mix(jS.z,jW.z,tu*.5),ap.x)/6.283;float ink=0.;
 if(uTatA>.5&&(uTatL>=0.))ink=max(ink,tat(p,tu*.55+tf*.0,an,uTatA)*onArm*sst(.12,.16,tu)*sst(.97,.93,tu)*step(0.,p.x));
 if(uTatA>.5)ink=max(ink,tat(p,tf*.5+.3,an,uTatA)*onArm*sst(.05,.09,tf)*sst(.8,.76,tf)*step(1.,tu)*step(0.,p.x));
 if(uTatL>.5)ink=max(ink,tat(p,tl*.6,atan(p.z,ap.x-jKn.x)/6.283,uTatL)*onLeg*sst(.12,.16,tl)*sst(.72,.68,tl)*step(p.x,0.));
 if(uTatC>.5){vec2 c=vec2(p.x,p.y-(jS.y-.075*s))/s;float reg=step(.1,n.z)*step(length(c*vec2(.62,1.25)),.085)*(1.-onArm)*(1.-face);ink=max(ink,tat(p,c.y*6.+.5,c.x*5.,uTatC)*reg);}
 if(uTatB>.5){vec2 c=vec2(p.x,p.y-(jS.y-.16*s))/s;float reg=step(n.z,-.1)*step(abs(c.x)*1.1+abs(c.y)*.8,.15)*(1.-onArm)*(1.-face);ink=max(ink,tat(p,c.y*5.+.5,c.x*4.,uTatB)*reg);}
 {float sd=floor(h31(vec3(hS*371.,4.,2.))*40.)*.62,sg=step(0.,p.x)*3.1,bdy=1.-step(.35,vHead);vec3 ax=normalize(tu<1.?ua:fa),rv=ap-(tu<1.?jS:jE);rv-=ax*dot(rv,ax);vec3 e1=normalize(cross(ax,vec3(0.,0.,1.))),e2=cross(ax,e1);float ra=atan(dot(rv,e2),dot(rv,e1));
  if(uTatA>3.5)ink=max(ink,full(vec2(ra*.052+sg+sd,(tu<1.?tu*.29:.29+tf*.26)))*onArm*sst(.02,.07,tu)*sst(.93,.90,tf));
  if(uTatC>3.5){float a=atan(p.x,p.z-jS.z);ink=max(ink,full(vec2(a*.155+sd+7.,p.y))*(1.-onArm)*(1.-onLeg)*bdy*step(abs(a),1.62)*sst(jKn.y+.40*s,jKn.y+.46*s,p.y)*sst(.0,.012,length(vec2(ap.x-.095*s,p.y-(jS.y-.105*s)))-.022*s));}
  if(uTatB>3.5){float a=atan(p.x,-(p.z-jS.z));ink=max(ink,full(vec2(a*.155+sd+13.,p.y))*(1.-onArm)*(1.-onLeg)*bdy*step(abs(a),1.53));}
  if(uTatL>3.5)ink=max(ink,full(vec2(atan(p.z-jKn.z,ap.x-jKn.x)*.066+sg+sd+19.,p.y))*onLeg*sst(.68,.64,tl));}
 col=mix(col,vec3(.018,.024,.03)+col*.12,min(1.,ink*1.25)*.92);
 // ---- wraps: hands, ankles, knee sleeves
 vec3 wc;float wm=0.;
 if(uHand>.5&&isH>.5){float e=sst(.70,.715,tf);float fing=sst(.13,.09,vFin);if(uHand>1.5)fing=sst(.4,.35,vFin);wm=e*fing;vec3 fd=normalize(fa),rv=ap-jE-fd*dot(ap-jE,fd),fu=normalize(cross(fd,vec3(0.,0.,1.)));float t=tf*13.+atan(dot(rv,cross(fd,fu)),dot(rv,fu))/6.283*(th>.45?0.:1.);float b=fract(t);float ridge=sst(0.,.16,b)*sst(1.,.9,b);wc=uHandC*(.62+.38*ridge)*(.86+.2*vn(p*1400.));if(tf>.7&&tf<.735)wc=uHandC2;col=mix(col,wc,wm);h=mix(h,ridge*2.2+vn(p*1500.)*.7,wm);ro=mix(ro,.86,wm);}
 // under shin guards: a thin black knit sleeve from below the knee to the ball of the foot, heel and toes bare
 if(uAnk>1.5){float e=onLeg*sst(.125,.135,tl),toe=sst(jT.z+.004*s,jT.z-.004*s,p.z),heel=sst(.050*s,.054*s,length(vec2(p.z-(jA.z-.050*s),(ap.y-.012*s)*1.05)));wm=e*toe*heel;float r=.5+.5*sin(atan(ap.x-jA.x,p.z-jA.z)*120.),q=.5+.5*sin(ap.y/s*1500.);wc=vec3(.0105,.0110,.0125)*(.75+.5*r)*(.9+.2*vn(p*900.));col=mix(col,wc,wm);h=mix(h,r*1.3+q*.5,wm);ro=mix(ro,.9,wm);}
 else if(uAnk>.5){float e=onLeg*sst(.665,.675,tl);float toe=sst(jT.z-.012*s,jT.z-.02*s,p.z);float heel=1.-sst(.034*s,.03*s,length(vec2(p.z-(jA.z-.062*s),(ap.y-.018*s))))*1.;wm=e*toe*heel;float b=fract((ap.y*1.3-p.z*.9)/s*24.);float ridge=sst(0.,.12,b)*sst(1.,.92,b);wc=uAnkC*(.7+.3*ridge)*(.85+.2*vn(p*1300.));if(tl<.7)wc=uAnkC2;col=mix(col,wc,wm);h=mix(h,ridge*1.8+vn(p*1500.)*.7,wm);ro=mix(ro,.88,wm);}
 if(uKnee>.5){wm=onLeg*sst(-.27,-.255,tl)*sst(.24,.225,tl);wc=uKneeC*(.8+.2*vn(p*1400.));if(abs(tl+.245)<.018||abs(tl-.215)<.018)wc*=1.5;col=mix(col,wc,wm);h=mix(h,vn(p*1500.)*.8+sin(tl*180.)*.3,wm);ro=mix(ro,.85,wm);}
 if(uMode<.5)gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),ro);else gl_FragColor=vec4(vec3(clamp(.45+h*.07,0.,1.)),1.);
}`;
export const BAKE_V=`varying vec3 vP,vN;varying vec2 vU;varying float vHead,vFin;attribute float aHead,aFin;uniform vec2 uOff;void main(){vP=position*2.4;vN=normal;vU=uv;vHead=aHead;vFin=aFin;gl_Position=vec4((uv+uOff)*2.-1.,0.,1.);}`;
