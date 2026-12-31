// Boxing gloves, sculpted once as a solid and then fitted to each fighter. +y knuckles, +z palm, +x thumb, origin at the wrist joint.
// Flat padded back, a roll of padding folded over the fingers with gathered leather at its ends, a thumb laid along the palm, a stitched palm panel and a strapped cuff.
const len=Math.hypot,smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4},smax=(a,b,k)=>-smin(-a,-b,k),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{const X=x-cx,Y=y-cy,Z=z-cz,k0=len(X/a,Y/b,Z/c),k1=len(X/a/a,Y/b/b,Z/c/c);return k0*(k0-1)/(k1||1e-9)};
const cap=(x,y,z,a,b,r0,r1)=>{const p0=x-a[0],p1=y-a[1],p2=z-a[2],q0=b[0]-a[0],q1=b[1]-a[1],q2=b[2]-a[2],h=Math.max(0,Math.min(1,(p0*q0+p1*q1+p2*q2)/(q0*q0+q1*q1+q2*q2)));return len(p0-q0*h,p1-q1*h,p2-q2*h)-(r0+(r1-r0)*h)};
// the three padded parts
// the back runs into a full, round front: a wide ball of padding over the knuckles, never a point
const back=(x,y,z)=>smin(smin(ell(x,y,z,0,.066,-.012,.0575,.078,.036),ell(x,y,z,0,.099,-.003,.0625,.0575,.0455),.035),ell(x,y,z,-.001,.018,-.002,.0475,.052,.036),.03);
const roll=(x,y,z)=>{let d=smin(ell(x,y,z,0,.106,.018,.0605,.0505,.049),ell(x,y,z,-.002,.090,.045,.0545,.036,.033),.03);
 // gathers: folds that fan out from the opening at each end of the roll and along the lip
 const a=Math.atan2(y-.088,z-.012),e=ss(.024,.050,Math.abs(x));d+=(.0021*e+.0007*ss(.05,.07,z)*(1-e))*Math.cos(a*23+x*60)*ss(-1.1,-.4,a)*ss(1.75,1.0,a);return d};
const thumb=(x,y,z)=>smin(cap(x,y,z,[.040,.004,.010],[.0575,.052,.026],.0195,.0225),cap(x,y,z,[.0575,.052,.026],[.0475,.099,.046],.0225,.0185),.016);
const CR=y=>[.0455+.05*Math.max(0,-.06-y)-.0015*ss(-.03,-.008,y),.0395+.045*Math.max(0,-.06-y)];
const Y0=-.104,Y1=-.010,S0=-.088,S1=-.021;
const cuff=(x,y,z)=>{const [a,b]=CR(y),k=len(x/a,z/b),r=(k-1)*Math.min(a,b),q=Math.max(Y0-y,y-Y1,0);let d=len(Math.max(r,0),q)-.0032;
 // the strap: a second band on top, softly rounded, with a gap where the hook tape shows
 const an=Math.atan2(z,x),gap=velcro(an),sr=r-.0042,sq=Math.max(S0-y,y-S1,0);let s=len(Math.max(sr,0),sq)-.0024;s=Math.max(s,(gap-.5)*.006);d=smin(d,s,.0022);
 const ir=r+.0045,iy=y+.026;return Math.max(d,-(len(Math.max(ir,0),Math.max(iy,0))+Math.min(Math.max(ir,iy),0)))};
const velcro=a=>ss(2.36,2.42,a)*ss(2.86,2.80,a);
export function sdf(x,y,z){let d=back(x,y,z);d=smin(d,roll(x,y,z),.009+.034*ss(.098,.132,y));d=smin(d,thumb(x,y,z),.006);
 // vent slit in the heel of the palm
 if(z>0&&y<.06){const v=len(Math.max(Math.abs(x+.002)-.0012,0),Math.max(y-.034,-.004-y,0));d+=.0026*ss(.006,.001,v)}
 // pinched waist where hand meets cuff
 d=smin(d,cuff(x,y,z),.005);d+=.0022*ss(.006,.001,Math.abs(y+.0085));return d}
const zone=(x,y,z)=>y<-.0085&&y>S0-.001&&y<S1+.001&&velcro(Math.atan2(z,x))>.5?2:0;
// how far a point is inside the second colour (positive) or outside it (negative), so the shader can draw the seam as a clean line
function panel(x,y,z){const f=[Math.min(z-seamZ(y),.086-y),Math.min(.090-y,.050-z),Math.min(z-.031,.042-x)],d=[back(x,y,z),roll(x,y,z),thumb(x,y,z)];let F=-9;for(let p=0;p<3;p++)F=Math.max(F,Math.min(f[p],(Math.min(d[(p+1)%3],d[(p+2)%3])-d[p])*.7+.0007));return Math.max(F,(-.0085-y)*1.5)}
const seamZ=y=>.008+.05*Math.max(0,.02-y);
const memo={};
export function gloveMesh(h){if(memo[h])return memo[h];const lo=[-.078,-.116,-.062],hi=[.094,.176,.092],n=lo.map((l,i)=>Math.ceil((hi[i]-l)/h)+1),id=(i,j,k)=>i+n[0]*(j+n[1]*k),val=new Float32Array(n[0]*n[1]*n[2]),K=4,far=h*K*1.35+.004;
 // blocks well clear of the surface are filled from one sample
 for(let k=0;k<n[2];k+=K)for(let j=0;j<n[1];j+=K)for(let i=0;i<n[0];i+=K){const c=sdf(lo[0]+(i+1.5)*h,lo[1]+(j+1.5)*h,lo[2]+(k+1.5)*h),f=Math.abs(c)>far;for(let c2=k;c2<Math.min(k+K,n[2]);c2++)for(let b=j;b<Math.min(j+K,n[1]);b++)for(let a=i;a<Math.min(i+K,n[0]);a++)val[id(a,b,c2)]=f?c:sdf(lo[0]+a*h,lo[1]+b*h,lo[2]+c2*h)}
 const vid=new Int32Array(val.length).fill(-1),P=[],I=[],p=[0,0,0],a=[0,0,0],b=[0,0,0];
 for(let k=0;k<n[2]-1;k++)for(let j=0;j<n[1]-1;j++)for(let i=0;i<n[0]-1;i++){const o=id(i,j,k),sg=val[o]<0;let mixd=0;for(let e=1;e<8&&!mixd;e++)mixd=(val[o+(e&1)+n[0]*((e>>1&1)+n[1]*(e>>2))]<0)!=sg;if(!mixd)continue;let c=0;p[0]=p[1]=p[2]=0;
  for(let e=0;e<12;e++){const ax=e>>2;a[0]=a[1]=a[2]=0;a[(ax+1)%3]=e&1;a[(ax+2)%3]=(e>>1)&1;b[0]=a[0];b[1]=a[1];b[2]=a[2];b[ax]=1;const s=val[id(i+a[0],j+a[1],k+a[2])],t=val[id(i+b[0],j+b[1],k+b[2])];if((s<0)!=(t<0)){const m=s/(s-t);c++;for(let q=0;q<3;q++)p[q]+=a[q]+(b[q]-a[q])*m}}
  vid[o]=P.length/3;P.push(lo[0]+(i+p[0]/c)*h,lo[1]+(j+p[1]/c)*h,lo[2]+(k+p[2]/c)*h)}
 for(let k=1;k<n[2]-1;k++)for(let j=1;j<n[1]-1;j++)for(let i=1;i<n[0]-1;i++){const s=val[id(i,j,k)]<0,Q=(t,a,b,c,d)=>{if(s!=(t<0)){a=vid[a];b=vid[b];c=vid[c];d=vid[d];s?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)}};
  Q(val[id(i+1,j,k)],id(i,j-1,k-1),id(i,j,k-1),id(i,j,k),id(i,j-1,k));Q(val[id(i,j+1,k)],id(i-1,j,k-1),id(i-1,j,k),id(i,j,k),id(i,j,k-1));Q(val[id(i,j,k+1)],id(i-1,j-1,k),id(i,j-1,k),id(i,j,k),id(i-1,j,k))}
 // which panel each point belongs to
 const Z=new Uint8Array(P.length/3);for(let i=0;i<Z.length;i++)Z[i]=zone(P[i*3],P[i*3+1],P[i*3+2]);const S=new Float32Array(P.length/3);for(let i=0;i<S.length;i++)S[i]=panel(P[i*3],P[i*3+1],P[i*3+2]);
 const N=new Float32Array(P.length),e=.0011;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],a=sdf(x+e,y,z)-sdf(x-e,y,z),b=sdf(x,y+e,z)-sdf(x,y-e,z),c=sdf(x,y,z+e)-sdf(x,y,z-e),l=len(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l}
 return memo[h]={p:new Float32Array(P),ix:I,z:Z,n:N,s:S}}
// walk a ray in from outside until it meets the leather
const hit=(o,d)=>{let t=0;for(let i=0;i<60;i++){const s=sdf(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t);if(s<.0002)return[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t];t+=Math.max(s*.8,.0003);if(t>.2)return null}return[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t]};
const ring=(y,n=64,skip)=>{const L=[[]];for(let i=0;i<=n;i++){const a=i/n*6.2832,w=Math.atan2(Math.sin(a),Math.cos(a));if(skip&&velcro(w)>.4){L.push([]);continue}const h=hit([Math.cos(a)*.1,y,Math.sin(a)*.1],[-Math.cos(a),0,-Math.sin(a)]);h&&L[L.length-1].push(h)}return L.filter(q=>q.length>3)};
let SM=null;
// seams: k 'p' piping, 's' stitching. Each is a run of points lying on the surface
export function seams(){if(SM)return SM;const o=[],add=(k,L)=>L.forEach(p=>p.length>3&&o.push({k,p}));
 add('p',ring(-.0165));add('s',ring(S1-.0045,96,1));add('s',ring(S0+.0045,96,1));add('p',ring(Y0+.004));
 const pal=(f,n)=>{const q=[];for(let i=0;i<=n;i++){const [x,y]=f(i/n),h=hit([x,y,.12],[0,0,-1]);if(h&&h[2]<.05)q.push(h)}return q};
 // arch round the vent, and the seam across the grip
 add('s',[pal(t=>{const a=t*3;return a<1?[-.019,.0+a*.034]:a<2?[-.002-.017*Math.cos((a-1)*3.1416),.034+.017*Math.sin((a-1)*3.1416)]:[.015,.034-(a-2)*.034]},54)]);
 add('d',[pal(t=>[-.002,-.002+t*.034],14)]);
 add('s',[pal(t=>[-.044+t*.03,.044+.012*Math.sin(t*1.57)],20)]);
 // where the palm panel meets the padded back, down the little-finger side
 const sd=[];for(let i=0;i<=26;i++){const y=-.004+i/26*.088,h=hit([-.11,y,seamZ(y)],[1,0,0]);h&&sd.push(h)}add('p',[sd]);
 return SM=o}
// a curved label across the back of the strap
export function patch(nx=14,ny=5){const p=[],uv=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,x=(u-.5)*.066,y=S0+.0095+v*(S1-S0-.019),h=hit([x,y,-.12],[0,0,1])||[x,y,-.045];p.push(h[0],h[1],h[2]-.0009);uv.push(1-u,v);if(i<nx&&j<ny){const a=j*(nx+1)+i,b=a+nx+1;ix.push(a,b,a+1,a+1,b,b+1)}}return{p,uv,ix}}
