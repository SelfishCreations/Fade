var t0=Object.create;var lh=Object.defineProperty;var n0=Object.getOwnPropertyDescriptor;var i0=Object.getOwnPropertyNames;var s0=Object.getPrototypeOf,r0=Object.prototype.hasOwnProperty;var o0=i=>{throw TypeError(i)};var a0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},xa=(i,e)=>{for(var t in e)lh(i,t,{get:e[t],enumerable:!0})},c0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of i0(e))!r0.call(i,s)&&s!==t&&lh(i,s,{get:()=>e[s],enumerable:!(n=n0(e,s))||n.enumerable});return i};var of=(i,e,t)=>(t=i!=null?t0(s0(i)):{},c0(e||!i||!i.__esModule?lh(t,"default",{value:i,enumerable:!0}):t,i));var ro=(i,e,t)=>e.has(i)?o0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var xd=a0((ET,vd)=>{"use strict";var ce={};ce.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ce.localCName=ce.generateIdentifier();ce.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};ce.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};ce.getDescription=function(i){let e=ce.splitSections(i);return e&&e[0]};ce.getMediaSections=function(i){let e=ce.splitSections(i);return e.shift(),e};ce.matchPrefix=function(i,e){return ce.splitLines(i).filter(t=>t.indexOf(e)===0)};ce.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};ce.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};ce.parseIceOptions=function(i){return i.substring(14).split(" ")};ce.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ce.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};ce.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ce.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};ce.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ce.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};ce.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ce.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};ce.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};ce.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ce.getMid=function(i){let e=ce.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};ce.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ce.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:ce.matchPrefix(i+e,"a=fingerprint:").map(ce.parseFingerprint)}};ce.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};ce.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ce.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?ce.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};ce.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ce.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};ce.getCryptoParameters=function(i,e){return ce.matchPrefix(i+e,"a=crypto:").map(ce.parseCryptoLine)};ce.getIceParameters=function(i,e){let t=ce.matchPrefix(i+e,"a=ice-ufrag:")[0],n=ce.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};ce.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};ce.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=ce.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=ce.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=ce.parseRtpMap(a),l=ce.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ce.parseFmtp(l[0]):{},c.rtcpFeedback=ce.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(ce.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ce.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(ce.parseExtmap(r))});let s=ce.matchPrefix(i,"a=rtcp-fb:* ").map(ce.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ce.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ce.writeRtpMap(s),t+=ce.writeFmtp(s),t+=ce.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ce.writeExtmap(s)}),t};ce.parseRtpEncodingParameters=function(i){let e=[],t=ce.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ce.matchPrefix(i,"a=ssrc:").map(h=>ce.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=ce.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=ce.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};ce.parseRtcpParameters=function(i){let e={},t=ce.matchPrefix(i,"a=ssrc:").map(r=>ce.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=ce.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=ce.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};ce.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};ce.parseMsid=function(i){let e,t=ce.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=ce.matchPrefix(i,"a=ssrc:").map(s=>ce.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};ce.parseSctpDescription=function(i){let e=ce.parseMLine(i),t=ce.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=ce.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=ce.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};ce.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ce.generateSessionId=function(){return Math.random().toString().substr(2,22)};ce.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=ce.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ce.getDirection=function(i,e){let t=ce.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?ce.getDirection(e):"sendrecv"};ce.getKind=function(i){return ce.splitLines(i)[0].split(" ")[0].substring(2)};ce.isRejected=function(i){return i.split(" ",2)[1]==="0"};ce.parseMLine=function(i){let t=ce.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ce.parseOLine=function(i){let t=ce.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ce.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=ce.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof vd=="object"&&(vd.exports=ce)});var zf=0,$h=1,Vf=2;var Yh=1,gc=2,wi=3,Vi=0,ln=1,Gt=2,ui=0,Es=1,Zn=2,jh=3,Kh=4,vc=5,rs=100,Hf=101,Gf=102,Wf=103,qf=104,Xf=200,xc=201,$f=202,Yf=203,Wa=204,vr=205,jf=206,Kf=207,Jf=208,Zf=209,Qf=210,ep=211,tp=212,np=213,ip=214,yc=0,_c=1,bc=2,Cs=3,Sc=4,Mc=5,Tc=6,wc=7,Jh=0,sp=1,rp=2,di=0,op=1,ap=2,cp=3,lp=4,hp=5,up=6,dp=7,Nh="attached",fp="detached",Zh=300,Us=301,Fs=302,Ec=303,Cc=304,Oo=306,xr=1e3,ss=1001,qa=1002,In=1003,pp=1004;var Bo=1005;var ci=1006,Ac=1007;var Ei=1008;var fi=1009,Qh=1010,eu=1011,Pr=1012,Rc=1013,hs=1014,Qn=1015,kn=1016,Pc=1017,Ic=1018,Ir=1020,tu=35902,nu=35899,iu=1021,su=1022,Vn=1023,yr=1026,kr=1027,kc=1028,Lc=1029,ru=1030,Dc=1031;var Uc=1033,zo=33776,Vo=33777,Ho=33778,Go=33779,Fc=35840,Nc=35841,Oc=35842,Bc=35843,zc=36196,Vc=37492,Hc=37496,Gc=37808,Wc=37809,qc=37810,Xc=37811,$c=37812,Yc=37813,jc=37814,Kc=37815,Jc=37816,Zc=37817,Qc=37818,el=37819,tl=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,cl=36285,ll=36286;var mo=2300,Xa=2301,Ga=2302,Oh=2400,Bh=2401,zh=2402;var mp=3200,gp=3201;var ou=0,vp=1,pi="",rn="srgb",Hi="srgb-linear",go="linear",St="srgb";var ws=7680;var Vh=519,xp=512,yp=513,_p=514,au=515,bp=516,Sp=517,Mp=518,Tp=519,Hh=35044,cu=35048;var lu="300 es",ai=2e3,vo=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,xo=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function l0(i,e){return(i%e+e)%e}function uh(i,e,t){return(1-t)*i+t*e}function oo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let w=Math.sqrt(T),C=Math.atan2(w,p*_);m=Math.sin(m*C)/w,a=Math.sin(a*C)/w}let x=a*_;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new F,af=new jn,it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],T=s[4],x=s[7],w=s[2],C=s[5],R=s[8];return r[0]=o*v+a*_+c*w,r[3]=o*m+a*T+c*C,r[6]=o*p+a*x+c*R,r[1]=l*v+h*_+u*w,r[4]=l*m+h*T+u*C,r[7]=l*p+h*x+u*R,r[2]=d*v+f*_+g*w,r[5]=d*m+f*T+g*C,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new it;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=yo("canvas");return i.style.display="block",i}var cf={};function _r(i){i in cf||(cf[i]=!0,console.warn(i))}function Ep(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:e,whitePoint:n,transfer:go,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var gt=h0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=yo("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u0=0,br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,mh=new F,bn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ss,s=ss,r=ci,o=Ei,a=Vn,c=fi,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Lr(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Zh;bn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,x=(f+1)/2,w=(p+1)/2,C=(h+d)/4,R=(u+v)/4,U=(g+m)/4;return T>x&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=C/n,r=R/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=U/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=U/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),_a.subVectors(this.max,ao),sr.subVectors(e.a,ao),rr.subVectors(e.b,ao),or.subVectors(e.c,ao),Ji.subVectors(rr,sr),Zi.subVectors(or,rr),bs.subVectors(sr,or);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-bs.y,bs.x,0];return!gh(t,sr,rr,or,_a)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,sr,rr,or,_a))?!1:(ba.crossVectors(Ji,Zi),t=[ba.x,ba.y,ba.z],gh(t,sr,rr,or,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,ya=new li,sr=new F,rr=new F,or=new F,Ji=new F,Zi=new F,bs=new F,ao=new F,_a=new F,ba=new F,Ss=new F;function gh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var f0=new li,co=new F,vh=new F,Kn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(vh)),this.expandByPoint(co.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new F,xh=new F,Sa=new F,Qi=new F,yh=new F,Ma=new F,_h=new F,As=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xh.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=Qi.dot(this.direction),c=-Qi.dot(Sa),l=Qi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(Sa,d),f}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){yh.subVectors(t,e),Ma.subVectors(n,e),_h.crossVectors(yh,Ma);let o=this.direction.dot(_h),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(Qi,Ma));if(c<0)return null;let l=a*this.direction.dot(yh.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(_h);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),es.crossVectors(n,Nn),es.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),es.crossVectors(n,Nn)),es.normalize(),Ta.crossVectors(Nn,es),s[0]=es.x,s[4]=Ta.x,s[8]=Nn.x,s[1]=es.y,s[5]=Ta.y,s[9]=Nn.y,s[2]=es.z,s[6]=Ta.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],T=n[7],x=n[11],w=n[15],C=s[0],R=s[4],U=s[8],b=s[12],M=s[1],I=s[5],z=s[9],V=s[13],X=s[2],J=s[6],j=s[10],ae=s[14],q=s[3],me=s[7],Se=s[11],Pe=s[15];return r[0]=o*C+a*M+c*X+l*q,r[4]=o*R+a*I+c*J+l*me,r[8]=o*U+a*z+c*j+l*Se,r[12]=o*b+a*V+c*ae+l*Pe,r[1]=h*C+u*M+d*X+f*q,r[5]=h*R+u*I+d*J+f*me,r[9]=h*U+u*z+d*j+f*Se,r[13]=h*b+u*V+d*ae+f*Pe,r[2]=g*C+v*M+m*X+p*q,r[6]=g*R+v*I+m*J+p*me,r[10]=g*U+v*z+m*j+p*Se,r[14]=g*b+v*V+m*ae+p*Pe,r[3]=_*C+T*M+x*X+w*q,r[7]=_*R+T*I+x*J+w*me,r[11]=_*U+T*z+x*j+w*Se,r[15]=_*b+T*V+x*ae+w*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,T=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,w=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,C=t*_+n*T+s*x+r*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=_*R,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=T*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=w*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,_=c*l,T=c*h,x=c*u,w=n.x,C=n.y,R=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+x)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(d+p))*C,s[6]=(m+_)*C,s[7]=0,s[8]=(g+T)*R,s[9]=(m-_)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ai)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new F,ri=new at,p0=new F(0,0,0),m0=new F(1,1,1),es=new F,Ta=new F,Nn=new F,uf=new at,df=new jn,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g0=0,ff=new F,cr=new jn,Ni=new at,wa=new F,lo=new F,v0=new F,x0=new jn,pf=new F(1,0,0),mf=new F(0,1,0),gf=new F(0,0,1),vf={type:"added"},y0={type:"removed"},lr={type:"childadded",child:null},bh={type:"childremoved",child:null},Ft=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new cn,n=new jn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new it}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(lo,wa,this.up):Ni.lookAt(wa,lo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ni),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new F(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new F,Oi=new F,Sh=new F,Bi=new F,hr=new F,ur=new F,xf=new F,Mh=new F,Th=new F,wh=new F,Eh=new Mt,Ch=new Mt,Ah=new Mt,is=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Oi.subVectors(n,t),Sh.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Oi),c=oi.dot(Sh),l=Oi.dot(Oi),h=Oi.dot(Sh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eh.setScalar(0),Ch.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Oi.subVectors(e,t),oi.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),oi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Mh.subVectors(e,n);let c=hr.dot(Mh),l=ur.dot(Mh);if(c<=0&&l<=0)return t.copy(n);Th.subVectors(e,s);let h=hr.dot(Th),u=ur.dot(Th);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(hr,o);wh.subVectors(e,r);let f=hr.dot(wh),g=ur.dot(wh);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ur,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(xf,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=l0(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return gt.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=rn){gt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Ea);let n=uh(ts.h,Ea.h,t),s=uh(ts.s,Ea.s,t),r=uh(ts.l,Ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ce;Ce.NAMES=Cp;var _0=0,Ti=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Es,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=vr,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==vr&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new F,Ca=new ze,b0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hh&&(e.usage=this.usage),e}};var So=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},S0=0,Yn=new at,Ph=new Ft,dr=new F,On=new li,ho=new li,en=new F,Tt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?Mo:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(On.min,ho.min),On.expandByPoint(en),en.addVectors(On.max,ho.max),On.expandByPoint(en)):(On.expandByPoint(ho.min),On.expandByPoint(ho.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(e,l),en.add(dr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new F,c[U]=new F;let l=new F,h=new F,u=new F,d=new ze,f=new ze,g=new ze,v=new F,m=new F;function p(U,b,M){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[U].add(v),a[b].add(v),a[M].add(v),c[U].add(m),c[b].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,b=_.length;U<b;++U){let M=_[U],I=M.start,z=M.count;for(let V=I,X=I+z;V<X;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new F,x=new F,w=new F,C=new F;function R(U){w.fromBufferAttribute(s,U),C.copy(w);let b=a[U];T.copy(b),T.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(C,b);let I=x.dot(c[U])<0?-1:1;o.setXYZW(U,T.x,T.y,T.z,I)}for(let U=0,b=_.length;U<b;++U){let M=_[U],I=M.start,z=M.count;for(let V=I,X=I+z;V<X;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new at,Ms=new As,Aa=new Kn,_f=new F,Ra=new F,Pa=new F,Ia=new F,Ih=new F,ka=new F,bf=new F,La=new F,$e=class extends Ft{constructor(e=new Tt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ih.fromBufferAttribute(u,e),o?ka.addScaledVector(Ih,h):ka.addScaledVector(Ih.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Aa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Aa,_f)===null||Ms.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=T;x<w;x+=3){let C=a.getX(x),R=a.getX(x+1),U=a.getX(x+2);s=Da(this,p,e,n,l,h,u,C,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),T=a.getX(m+1),x=a.getX(m+2);s=Da(this,o,e,n,l,h,u,_,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=T;x<w;x+=3){let C=x,R=x+1,U=x+2;s=Da(this,p,e,n,l,h,u,C,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,T=m+1,x=m+2;s=Da(this,o,e,n,l,h,u,_,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function M0(i,e,t,n,s,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:i}}function Da(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ra),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Ia);let h=M0(i,e,t,n,Ra,Pa,Ia,bf);if(h){let u=new F;is.getBarycoord(bf,Ra,Pa,Ia,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,c,l,u,new ze)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=is.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};is.getNormal(Ra,Pa,Ia,d.normal),h.face=d,h.barycoord=u}return h}var Wi=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(v,m,p,_,T,x,w,C,R,U,b){let M=x/R,I=w/U,z=x/2,V=w/2,X=C/2,J=R+1,j=U+1,ae=0,q=0,me=new F;for(let Se=0;Se<j;Se++){let Pe=Se*I-V;for(let D=0;D<J;D++){let k=D*M-z;me[v]=k*_,me[m]=Pe*T,me[p]=X,l.push(me.x,me.y,me.z),me[v]=0,me[m]=0,me[p]=C>0?1:-1,h.push(me.x,me.y,me.z),u.push(D/R),u.push(1-Se/U),ae+=1}}for(let Se=0;Se<U;Se++)for(let Pe=0;Pe<R;Pe++){let D=d+Pe+J*Se,k=d+Pe+J*(Se+1),G=d+(Pe+1)+J*(Se+1),Q=d+(Pe+1)+J*Se;c.push(D,k,Q),c.push(k,G,Q),q+=6}a.addGroup(f,q,b),f+=q,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function T0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Os={clone:Ns,merge:pn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new F,Sf=new ze,Mf=new ze,on=class extends Rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Mf),t.subVectors(Mf,Sf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,pr=1,Ka=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new on(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new on(fr,pr,e,t);o.layers=this.layers,this.add(o);let a=new on(fr,pr,e,t);a.layers=this.layers,this.add(a);let c=new on(fr,pr,e,t);c.layers=this.layers,this.add(c);let l=new on(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends bn{constructor(e=[],t=Us,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wi(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ui});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=ci),new Ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},an=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tf=new F,wf=new Mt,Ef=new Mt,A0=new F,Cf=new at,Ua=new F,kh=new Kn,Af=new at,Lh=new As,Eo=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nh,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(s),e.ray.intersectsSphere(kh)!==!1&&(Af.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(Af),!(this.boundingBox!==null&&Lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wf.fromBufferAttribute(s.attributes.skinIndex,e),Ef.fromBufferAttribute(s.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ef.getComponent(r);if(o!==0){let a=wf.getComponent(r);Cf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(A0.copy(Tf).applyMatrix4(Cf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Co=class extends bn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=In,h=In,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new at,R0=new at,Ao=class i{constructor(e=[],t=[]){this.uuid=Lr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:R0;Rf.multiplyMatrices(a,t[r]),Rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Co(t,e,e,Vn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},qi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new at,Pf=new at,Fa=[],If=new li,P0=new at,uo=new $e,fo=new Kn,Tr=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),If.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(If)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),fo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Pf.multiplyMatrices(n,mr),uo.matrixWorld=Pf,uo.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let c=Fa[o];c.instanceId=r,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,kc,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dh=new F,I0=new F,k0=new it,Mi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dh.subVectors(n,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||k0.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Kn,L0=new ze(.5,.5),Na=new F,wr=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],T=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,p-g,w-_).normalize(),s[1].setComponents(l+o,f+h,p+g,w+_).normalize(),s[2].setComponents(l+a,f+u,p+v,w+T).normalize(),s[3].setComponents(l-a,f-u,p-v,w-T).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,w-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-x).normalize(),t===ai)s[5].setComponents(l+c,f+d,p+m,w+x).normalize();else if(t===vo)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=L0.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Za=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new F,ec=new F,kf=new at,po=new As,Oa=new Kn,Uh=new F,Lf=new F,tc=class extends Ft{constructor(e=new Tt,t=new Za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(ec);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;kf.copy(s).invert(),po.copy(e.ray).applyMatrix4(kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),_=h.getX(v+1),T=Ba(this,e,po,c,p,_,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=Ba(this,e,po,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=Ba(this,e,po,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ba(this,e,po,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,ec,Uh,Lf)>n)return;Uh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uh);if(!(l<e.near||l>e.far))return{distance:l,point:Lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Df=new F,Uf=new F,Ro=class extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Df.fromBufferAttribute(t,s),Uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Df.distanceTo(Uf);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nc=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ff=new at,Gh=new As,za=new Kn,Va=new F,Po=class extends Ft{constructor(e=new Tt,t=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Ff.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(Ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Va.fromBufferAttribute(u,m),Nf(Va,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Va.fromBufferAttribute(u,g),Nf(Va,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(i,e,t,n,s,r,o){let a=Gh.distanceSqToPoint(i);if(a<t){let c=new F;Gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var os=class extends bn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends bn{constructor(e,t,n=hs,s,r,o,a=In,c=In,l,h=yr,u=1){if(h!==yr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ko=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Is=class i extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,v=s+1,m=new F,p=new F;for(let _=0;_<=g;_++){let T=0,x=0,w=0,C=0;if(_<=n){let b=_/n,M=b*Math.PI/2;x=-h-e*Math.cos(M),w=e*Math.sin(M),C=-e*Math.cos(M),T=b*u}else if(_<=n+r){let b=(_-n)/r;x=-h+b*t,w=e,C=0,T=u+b*d}else{let b=(_-n-r)/n,M=b*Math.PI/2;x=h+e*Math.sin(M),w=e*Math.cos(M),C=e*Math.sin(M),T=u+d+b*u}let R=Math.max(0,Math.min(1,T/f)),U=0;_===0?U=.5/s:_===g&&(U=-.5/s);for(let b=0;b<=s;b++){let M=b/s,I=M*Math.PI*2,z=Math.sin(I),V=Math.cos(I);p.x=-w*V,p.y=x,p.z=w*z,a.push(p.x,p.y,p.z),m.set(-w*V,C,w*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+U,R)}if(_>0){let b=(_-1)*v;for(let M=0;M<s;M++){let I=b+M,z=b+M+1,V=_*v+M,X=_*v+M+1;o.push(I,z,V),o.push(z,X,V)}}}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},as=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,h=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ks=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){let x=new F,w=new F,C=0,R=(t-e)/n;for(let U=0;U<=r;U++){let b=[],M=U/r,I=M*(t-e)+e;for(let z=0;z<=s;z++){let V=z/s,X=V*c+a,J=Math.sin(X),j=Math.cos(X);w.x=I*J,w.y=-M*n+m,w.z=I*j,u.push(w.x,w.y,w.z),x.set(J,R,j).normalize(),d.push(x.x,x.y,x.z),f.push(V,1-M),b.push(g++)}v.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){let M=v[b][U],I=v[b+1][U],z=v[b+1][U+1],V=v[b][U+1];(e>0||b!==0)&&(h.push(M,I,V),C+=3),(t>0||b!==r-1)&&(h.push(I,z,V),C+=3)}l.addGroup(p,C,0),p+=C}function T(x){let w=g,C=new ze,R=new F,U=0,b=x===!0?e:t,M=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let X=z/s*c+a,J=Math.cos(X),j=Math.sin(X);R.x=b*j,R.y=m*M,R.z=b*J,u.push(R.x,R.y,R.z),d.push(0,M,0),C.x=J*.5+.5,C.y=j*.5*M+.5,f.push(C.x,C.y),g++}for(let z=0;z<s;z++){let V=w+z,X=I+z;x===!0?h.push(X,X+1,V):h.push(X+1,X,V),U+=3}l.addGroup(p,U,x===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Er=class i extends Tt{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new F,d=new ze,f=new F,g=new F,v=new F,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let T=n+_*h*s,x=Math.sin(T),w=Math.cos(T);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*x,u.y=e[C].y,u.z=e[C].x*w,o.push(u.x,u.y,u.z),d.x=_/t,d.y=C/(e.length-1),a.push(d.x,d.y);let R=c[3*C+0]*x,U=c[3*C+1],b=c[3*C+0]*w;l.push(R,U,b)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let x=T+_*e.length,w=x,C=x+e.length,R=x+e.length+1,U=x+1;r.push(w,C,U),r.push(R,U,C)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let T=0;T<l;T++){let x=T*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let T=_+l*p,x=_+l*(p+1),w=_+1+l*(p+1),C=_+1+l*p;f.push(T,x,C),f.push(x,w,C)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jn=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],T=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let C=w/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+x,1-T),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let T=h[p][_+1],x=h[p][_],w=h[p+1][_],C=h[p+1][_+1];(p!==0||o>0)&&f.push(T,x,C),(p!==n-1||c<Math.PI)&&f.push(x,w,C)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bn=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ic=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function D0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-n;break;case zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,c=2*n-t;break;case zh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[l+w]+T*o[c+w]+x*o[u+w];return r}},oc=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ac=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&D0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Xa;var cs=class extends zn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=mo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var lc=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};lc.prototype.ValueTypeName="number";var hc=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends zn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=mo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};uc.prototype.ValueTypeName="vector";var dc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new dc,fc=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Do=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fh=new at,Of=new F,Bf=new F,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wh=class extends pc{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rr=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ds=class extends Rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qh=class extends pc{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fo=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mc=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},No=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var du="\\[\\]\\.:\\/",U0=new RegExp("["+du+"]","g"),fu="[^"+du+"]",F0="[^"+du.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",fu),O0=/(WCOD+)?/.source.replace("WCOD",F0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),V0=new RegExp("^"+N0+O0+B0+z0+"$"),H0=["material","materials","bones","map"],Xh=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Xh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);function pu(i,e,t,n){let s=G0(n);switch(t){case iu:return i*e;case kc:return i*e/s.components*s.byteLength;case Lc:return i*e/s.components*s.byteLength;case ru:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case zc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case fi:case Qh:return{byteLength:1,components:1};case Pr:case eu:case kn:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case hs:case Rc:case Qn:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,og=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Og=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Zv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:X0,alphahash_pars_fragment:$0,alphamap_fragment:Y0,alphamap_pars_fragment:j0,alphatest_fragment:K0,alphatest_pars_fragment:J0,aomap_fragment:Z0,aomap_pars_fragment:Q0,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:lg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:vg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:_g,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Mg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Pg,fog_fragment:Ig,fog_pars_fragment:kg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Ng,lights_toon_fragment:Bg,lights_toon_pars_fragment:zg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:qg,lights_fragment_maps:Xg,lights_fragment_end:$g,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:Zg,map_pars_fragment:Qg,map_particle_fragment:ev,map_particle_pars_fragment:tv,metalnessmap_fragment:nv,metalnessmap_pars_fragment:iv,morphinstance_vertex:sv,morphcolor_vertex:rv,morphnormal_vertex:ov,morphtarget_pars_vertex:av,morphtarget_vertex:cv,normal_fragment_begin:lv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:dv,normal_vertex:fv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:xv,opaque_fragment:yv,packing:_v,premultiplied_alpha_fragment:bv,project_vertex:Sv,dithering_fragment:Mv,dithering_pars_fragment:Tv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Av,shadowmap_vertex:Rv,shadowmask_pars_fragment:Pv,skinbase_vertex:Iv,skinning_pars_vertex:kv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:Uv,specularmap_pars_fragment:Fv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Ov,transmission_fragment:Bv,transmission_pars_fragment:zv,uv_pars_fragment:Vv,uv_pars_vertex:Hv,uv_vertex:Gv,worldpos_vertex:Wv,background_vert:qv,background_frag:Xv,backgroundCube_vert:$v,backgroundCube_frag:Yv,cube_vert:jv,cube_frag:Kv,depth_vert:Jv,depth_frag:Zv,distanceRGBA_vert:Qv,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:cx,meshmatcap_vert:lx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:xx,points_vert:yx,points_frag:_x,shadow_vert:bx,shadow_frag:Sx,sprite_vert:Mx,sprite_frag:Tx},be={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ci={basic:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:pn([be.points,be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:pn([be.common,be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:pn([be.sprite,be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:pn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:pn([be.lights,be.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ci.physical={uniforms:pn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var hl={r:0,b:0,g:0},Bs=new cn,wx=new at;function Ex(i,e,t,n,s,r,o){let a=new Ce(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function v(T){let x=!1,w=g(T);w===null?p(a,c):w&&w.isColor&&(p(w,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Oo)?(h===void 0&&(h=new $e(new Wi(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Ns(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(x.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Bs)),h.material.toneMapped=gt.getTransfer(w.colorSpace)!==St,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new $e(new tn(2,2),new _t({name:"BackgroundMaterial",uniforms:Ns(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(w.colorSpace)!==St,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,x){T.getRGB(hl,uu(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,x=1){a.set(T),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:m,dispose:_}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,I,z,V,X){let J=!1,j=u(V,z,I);r!==j&&(r=j,l(r.object)),J=f(M,V,z,X),J&&g(M,V,z,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(M,I,z,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,z){let V=z.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let J=X[I.id];J===void 0&&(J={},X[I.id]=J);let j=J[V];return j===void 0&&(j=d(c()),J[V]=j),j}function d(M){let I=[],z=[],V=[];for(let X=0;X<t;X++)I[X]=0,z[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,I,z,V){let X=r.attributes,J=I.attributes,j=0,ae=z.getAttributes();for(let q in ae)if(ae[q].location>=0){let Se=X[q],Pe=J[q];if(Pe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),Se===void 0||Se.attribute!==Pe||Pe&&Se.data!==Pe.data)return!0;j++}return r.attributesNum!==j||r.index!==V}function g(M,I,z,V){let X={},J=I.attributes,j=0,ae=z.getAttributes();for(let q in ae)if(ae[q].location>=0){let Se=J[q];Se===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor));let Pe={};Pe.attribute=Se,Se&&Se.data&&(Pe.data=Se.data),X[q]=Pe,j++}r.attributes=X,r.attributesNum=j,r.index=V}function v(){let M=r.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let z=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;z[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),X[M]!==I&&(i.vertexAttribDivisor(M,I),X[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let z=0,V=I.length;z<V;z++)I[z]!==M[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function T(M,I,z,V,X,J,j){j===!0?i.vertexAttribIPointer(M,I,z,X,J):i.vertexAttribPointer(M,I,z,V,X,J)}function x(M,I,z,V){v();let X=V.attributes,J=z.getAttributes(),j=I.defaultAttributeValues;for(let ae in J){let q=J[ae];if(q.location>=0){let me=X[ae];if(me===void 0&&(ae==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),ae==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){let Se=me.normalized,Pe=me.itemSize,D=e.get(me);if(D===void 0)continue;let k=D.buffer,G=D.type,Q=D.bytesPerElement,L=G===i.INT||G===i.UNSIGNED_INT||me.gpuType===Rc;if(me.isInterleavedBufferAttribute){let P=me.data,W=P.stride,ee=me.offset;if(P.isInstancedInterleavedBuffer){for(let te=0;te<q.locationSize;te++)p(q.location+te,P.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let te=0;te<q.locationSize;te++)m(q.location+te);i.bindBuffer(i.ARRAY_BUFFER,k);for(let te=0;te<q.locationSize;te++)T(q.location+te,Pe/q.locationSize,G,Se,W*Q,(ee+Pe/q.locationSize*te)*Q,L)}else{if(me.isInstancedBufferAttribute){for(let P=0;P<q.locationSize;P++)p(q.location+P,me.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let P=0;P<q.locationSize;P++)m(q.location+P);i.bindBuffer(i.ARRAY_BUFFER,k);for(let P=0;P<q.locationSize;P++)T(q.location+P,Pe/q.locationSize,G,Se,Pe*Q,Pe/q.locationSize*P*Q,L)}}else if(j!==void 0){let Se=j[ae];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(q.location,Se);break;case 3:i.vertexAttrib3fv(q.location,Se);break;case 4:i.vertexAttrib4fv(q.location,Se);break;default:i.vertexAttrib1fv(q.location,Se)}}}}_()}function w(){U();for(let M in n){let I=n[M];for(let z in I){let V=I[z];for(let X in V)h(V[X].object),delete V[X];delete I[z]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let z in I){let V=I[z];for(let X in V)h(V[X].object),delete V[X];delete I[z]}delete n[M.id]}function R(M){for(let I in n){let z=n[I];if(z[M.id]===void 0)continue;let V=z[M.id];for(let X in V)h(V[X].object),delete V[X];delete z[M.id]}}function U(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Ax(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let U=R===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==fi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qn&&!U)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:w,maxSamples:C}}function Px(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mi,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,T=_*4,x=p.clippingState||null;c.value=x,x=h(g,d,T,f);for(let w=0;w!==T;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,x=f;T!==v;++T,x+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ix(i){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=Us:a===Cc&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===Cc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ja(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ur=4,Rp=[.125,.215,.35,.446,.526,.582],Hs=20,mu=new Ds,Pp=new Ce,gu=null,vu=0,xu=0,yu=!1,Vs=(1+Math.sqrt(5))/2,Dr=1/Vs,Ip=[new F(-Vs,Dr,0),new F(Vs,Dr,0),new F(-Dr,0,Vs),new F(Dr,0,Vs),new F(0,Vs,-Dr),new F(0,Vs,Dr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],kx=new F,Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=kx}=r;gu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,vu,xu),this._renderer.xr.enabled=yu,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:kn,format:Vn,colorSpace:Hi,depthBuffer:!1},s=kp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Dx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,mu)}_sceneToCubeUV(e,t,n,s,r){let c=new on(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pp),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new hi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new $e(new Wi,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Pp),p=!0);for(let T=0;T<6;T++){let x=T%3;x===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):x===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;ul(s,x*w,T>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Us||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ul(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ip[(s-r-1)%Ip.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],_=0;for(let R=0;R<Hs;++R){let U=R/v,b=Math.exp(-U*U/2);p.push(b),R===0?_+=b:R<m&&(_+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let x=this._sizeLods[s],w=3*x*(s>T-Ur?s-T+Ur:0),C=4*(this._cubeSize-x);ul(t,w,C,3*x,2*x),c.setRenderTarget(t),c.render(u,mu)}};function Lx(i){let e=[],t=[],n=[],s=i,r=i-Ur+1+Rp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ur?c=Rp[o-i+Ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),T=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,U=C>2?0:-1,b=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];_.set(b,v*g*C),T.set(d,m*g*C);let M=[C,C,C,C,C,C];x.set(M,p*g*C)}let w=new Tt;w.setAttribute("position",new At(_,v)),w.setAttribute("uv",new At(T,m)),w.setAttribute("faceIndex",new At(x,p)),e.push(w),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kp(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dx(i,e,t){let n=new Float32Array(Hs),s=new F(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Lp(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Dp(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ux(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ec||c===Cc,h=c===Us||c===Fs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Nr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Nx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let T=0,x=_.length;T<x;T+=3){let w=_[T+0],C=_[T+1],R=_[T+2];d.push(w,C,C,R,R,w)}}else if(g!==void 0){let _=g.array;v=g.version;for(let T=0,x=_.length/3-1;T<x;T+=3){let w=T+0,C=T+1,R=T+2;d.push(w,C,C,R,R,w)}}else return;let m=new(hu(d)?Mo:So)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ox(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let x=a.attributes.position.count*T,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*w*4*u),R=new _o(C,x,w,u);R.type=Qn,R.needsUpdate=!0;let U=T*4;for(let M=0;M<u;M++){let I=m[M],z=p[M],V=_[M],X=x*w*4*M;for(let J=0;J<I.count;J++){let j=J*U;f===!0&&(s.fromBufferAttribute(I,J),C[X+j+0]=s.x,C[X+j+1]=s.y,C[X+j+2]=s.z,C[X+j+3]=0),g===!0&&(s.fromBufferAttribute(z,J),C[X+j+4]=s.x,C[X+j+5]=s.y,C[X+j+6]=s.z,C[X+j+7]=0),v===!0&&(s.fromBufferAttribute(V,J),C[X+j+8]=s.x,C[X+j+9]=s.y,C[X+j+10]=s.z,C[X+j+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ze(x,w)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Qp=new bn,Up=new Io(1,1),em=new _o,tm=new ja,nm=new To,Fp=[],Np=[],Op=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function Or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pl(i,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;zp.set(n),i.uniformMatrix2fv(this.addr,!1,zp),Jt(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),Jt(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),Jt(t,n)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Up.compareFunction=au,r=Up):r=Qp,t.setTexture2D(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tm,s)}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nm,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||em,s)}function ay(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return qx;case 35674:return Xx;case 35675:return $x;case 35676:return Yx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Jx;case 35669:case 35673:return Zx;case 5125:return Qx;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}function cy(i,e){i.uniform1fv(this.addr,e)}function ly(i,e){let t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function hy(i,e){let t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function uy(i,e){let t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function dy(i,e){let t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fy(i,e){let t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function py(i,e){let t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function my(i,e){i.uniform1iv(this.addr,e)}function gy(i,e){i.uniform2iv(this.addr,e)}function vy(i,e){i.uniform3iv(this.addr,e)}function xy(i,e){i.uniform4iv(this.addr,e)}function yy(i,e){i.uniform1uiv(this.addr,e)}function _y(i,e){i.uniform2uiv(this.addr,e)}function by(i,e){i.uniform3uiv(this.addr,e)}function Sy(i,e){i.uniform4uiv(this.addr,e)}function My(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qp,r[o])}function Ty(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tm,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nm,r[o])}function Ey(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||em,r[o])}function Cy(i){switch(i){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return vy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return _y;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Vp(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),o=_u.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vp(t,l===void 0?new bu(a,i,e):new Su(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Mu(a),Vp(t,u)),t=u}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ay(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ry=37297,Py=0;function Iy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gp=new it;function ky(i){gt._getMatrix(Gp,gt.workingColorSpace,i);let e=`mat3( ${Gp.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Iy(i.getShaderSource(e),a)}else return r}function Ly(i,e){let t=ky(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dy(i,e){let t;switch(e){case op:t="Linear";break;case ap:t="Reinhard";break;case cp:t="Cineon";break;case lp:t="ACESFilmic";break;case up:t="AgX";break;case dp:t="Neutral";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new F;function Uy(){gt.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Ny(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function qp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(By,Vy)}var zy=new Map;function Vy(i,e){let t=ct[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(i){return i.replace(Hy,Gy)}function Gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function qy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Fs:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function $y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jh:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Wy(t),l=qy(t),h=Xy(t),u=$y(t),d=Yy(t),f=Fy(t),g=Ny(r),v=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ct.tonemapping_pars_fragment:"",t.toneMapping!==di?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Tu(o),o=qp(o,t),o=Xp(o,t),a=Tu(a),a=qp(a,t),a=Xp(a,t),o=$p(o),a=$p(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+m+o,x=_+p+a,w=Hp(s,s.VERTEX_SHADER,T),C=Hp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(w)||"",X=s.getShaderInfoLog(C)||"",J=z.trim(),j=V.trim(),ae=X.trim(),q=!0,me=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,C);else{let Se=Wp(s,w,"vertex"),Pe=Wp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+Se+`
`+Pe)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(j===""||ae==="")&&(me=!1);me&&(I.diagnostics={runnable:q,programLog:J,vertexShader:{log:j,prefix:m},fragmentShader:{log:ae,prefix:p}})}s.deleteShader(w),s.deleteShader(C),U=new Fr(s,v),b=Oy(s,v)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ry)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=C,this}var Ky=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};function Jy(i,e,t,n,s,r,o){let a=new bo,c=new wu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,z,V){let X=z.fog,J=V.geometry,j=b.isMeshStandardMaterial?z.environment:null,ae=(b.isMeshStandardMaterial?t:e).get(b.envMap||j),q=ae&&ae.mapping===Oo?ae.image.height:null,me=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pe=Se!==void 0?Se.length:0,D=0;J.morphAttributes.position!==void 0&&(D=1),J.morphAttributes.normal!==void 0&&(D=2),J.morphAttributes.color!==void 0&&(D=3);let k,G,Q,L;if(me){let yt=Ci[me];k=yt.vertexShader,G=yt.fragmentShader}else k=b.vertexShader,G=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),L=c.getFragmentShaderID(b);let P=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ee=V.isInstancedMesh===!0,te=V.isBatchedMesh===!0,ne=!!b.map,we=!!b.matcap,E=!!ae,Le=!!b.aoMap,Ae=!!b.lightMap,le=!!b.bumpMap,oe=!!b.normalMap,Ge=!!b.displacementMap,de=!!b.emissiveMap,Oe=!!b.metalnessMap,ft=!!b.roughnessMap,ht=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,H=b.iridescence>0,K=b.sheen>0,re=b.transmission>0,Z=ht&&!!b.anisotropyMap,Ue=A&&!!b.clearcoatMap,ge=A&&!!b.clearcoatNormalMap,Be=A&&!!b.clearcoatRoughnessMap,Ve=H&&!!b.iridescenceMap,fe=H&&!!b.iridescenceThicknessMap,Ee=K&&!!b.sheenColorMap,je=K&&!!b.sheenRoughnessMap,He=!!b.specularMap,Me=!!b.specularColorMap,rt=!!b.specularIntensityMap,N=re&&!!b.transmissionMap,pe=re&&!!b.thicknessMap,xe=!!b.gradientMap,Ie=!!b.alphaMap,he=b.alphaTest>0,ie=!!b.alphaHash,Fe=!!b.extensions,tt=di;b.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Pt={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:k,fragmentShader:G,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:L,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:te,batchingColor:te&&V._colorsTexture!==null,instancing:ee,instancingColor:ee&&V.instanceColor!==null,instancingMorph:ee&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Hi,alphaToCoverage:!!b.alphaToCoverage,map:ne,matcap:we,envMap:E,envMapMode:E&&ae.mapping,envMapCubeUVHeight:q,aoMap:Le,lightMap:Ae,bumpMap:le,normalMap:oe,displacementMap:d&&Ge,emissiveMap:de,normalMapObjectSpace:oe&&b.normalMapType===vp,normalMapTangentSpace:oe&&b.normalMapType===ou,metalnessMap:Oe,roughnessMap:ft,anisotropy:ht,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Be,dispersion:y,iridescence:H,iridescenceMap:Ve,iridescenceThicknessMap:fe,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:je,specularMap:He,specularColorMap:Me,specularIntensityMap:rt,transmission:re,transmissionMap:N,thicknessMap:pe,gradientMap:xe,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:he,alphaHash:ie,combine:b.combine,mapUv:ne&&v(b.map.channel),aoMapUv:Le&&v(b.aoMap.channel),lightMapUv:Ae&&v(b.lightMap.channel),bumpMapUv:le&&v(b.bumpMap.channel),normalMapUv:oe&&v(b.normalMap.channel),displacementMapUv:Ge&&v(b.displacementMap.channel),emissiveMapUv:de&&v(b.emissiveMap.channel),metalnessMapUv:Oe&&v(b.metalnessMap.channel),roughnessMapUv:ft&&v(b.roughnessMap.channel),anisotropyMapUv:Z&&v(b.anisotropyMap.channel),clearcoatMapUv:Ue&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&v(b.sheenRoughnessMap.channel),specularMapUv:He&&v(b.specularMap.channel),specularColorMapUv:Me&&v(b.specularColorMap.channel),specularIntensityMapUv:rt&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:Ie&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(oe||ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ne||Ie),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:D,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gt,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Fe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(M,b),T(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function T(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let z=Ci[M];I=Os.clone(z.uniforms)}else I=b.uniforms;return I}function w(b,M){let I;for(let z=0,V=h.length;z<V;z++){let X=h[z];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new jy(i,M,b,r),h.push(I)),I}function C(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:U}}function Zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Qy),n.length>1&&n.sort(d||jp),s.length>1&&s.sort(d||jp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kp,i.set(n,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new at,o=new at;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,T=0,x=0,w=0,C=0,R=0;l.sort(s_);for(let b=0,M=l.length;b<M;b++){let I=l[b],z=I.color,V=I.intensity,X=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],V);R++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ae=I.shadow,q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=j,f++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(z).multiplyScalar(V),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[v]=j;let ae=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,ae.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=ae.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=J,x++}v++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(z).multiplyScalar(V),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=j,m++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let ae=I.shadow,q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,q.shadowCameraNear=ae.camera.near,q.shadowCameraFar=ae.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(V),j.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==_||U.numPointShadows!==T||U.numSpotShadows!==x||U.numSpotMaps!==w||U.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,U.directionalLength=f,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=_,U.numPointShadows=T,U.numSpotShadows=x,U.numSpotMaps=w,U.numLightProbes=R,n.version=i_++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let T=l[p];if(T.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(T.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Jp(i){let e=new r_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Jp(i),e.set(s,[a])):r>=o.length?(a=new Jp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l_(i,e,t){let n=new wr,s=new ze,r=new ze,o=new Mt,a=new ic({depthPacking:gp}),c=new sc,l={},h=t.maxTextureSize,u={[Vi]:ln,[ln]:Vi,[Gt]:Gt},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:a_,fragmentShader:c_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(C,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=p!==wi&&this.type===wi,X=p===wi&&this.type!==wi;for(let J=0,j=C.length;J<j;J++){let ae=C[J],q=ae.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let me=q.getFrameExtents();if(s.multiply(me),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,q.mapSize.y=r.y)),q.map===null||V===!0||X===!0){let Pe=this.type!==wi?{minFilter:In,magFilter:In}:{};q.map!==null&&q.map.dispose(),q.map=new qt(s.x,s.y,Pe),q.map.texture.name=ae.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let Se=q.getViewportCount();for(let Pe=0;Pe<Se;Pe++){let D=q.getViewport(Pe);o.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),z.viewport(o),q.updateMatrices(ae,Pe),n=q.getFrustum(),x(R,U,q.camera,ae,this.type)}q.isPointLightShadow!==!0&&this.type===wi&&_(q,U),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,I)};function _(C,R){let U=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,U,f,v,null)}function T(C,R,U,b){let M=null,I=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=U.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=M.uuid,V=R.uuid,X=l[z];X===void 0&&(X={},l[z]=X);let J=X[V];J===void 0&&(J=M.clone(),X[V]=J,R.addEventListener("dispose",w)),M=J}if(M.visible=R.visible,M.wireframe=R.wireframe,b===wi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=U}return M}function x(C,R,U,b,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===wi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let V=e.update(C),X=C.material;if(Array.isArray(X)){let J=V.groups;for(let j=0,ae=J.length;j<ae;j++){let q=J[j],me=X[q.materialIndex];if(me&&me.visible){let Se=T(C,me,b,M);C.onBeforeShadow(i,C,R,U,V,Se,q),i.renderBufferDirect(U,null,V,Se,C,q),C.onAfterShadow(i,C,R,U,V,Se,q)}}}else if(X.visible){let J=T(C,X,b,M);C.onBeforeShadow(i,C,R,U,V,J,null),i.renderBufferDirect(U,null,V,J,C,null),C.onAfterShadow(i,C,R,U,V,J,null)}}let z=C.children;for(let V=0,X=z.length;V<X;V++)x(z[V],R,U,b,M)}function w(C){C.target.removeEventListener("dispose",w);for(let U in l){let b=l[U],M=C.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var h_={[yc]:_c,[bc]:Tc,[Sc]:wc,[Cs]:Mc,[_c]:yc,[Tc]:bc,[wc]:Sc,[Mc]:Cs};function u_(i,e){function t(){let N=!1,pe=new Mt,xe=null,Ie=new Mt(0,0,0,0);return{setMask:function(he){xe!==he&&!N&&(i.colorMask(he,he,he,he),xe=he)},setLocked:function(he){N=he},setClear:function(he,ie,Fe,tt,Pt){Pt===!0&&(he*=tt,ie*=tt,Fe*=tt),pe.set(he,ie,Fe,tt),Ie.equals(pe)===!1&&(i.clearColor(he,ie,Fe,tt),Ie.copy(pe))},reset:function(){N=!1,xe=null,Ie.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,xe=null,Ie=null,he=null;return{setReversed:function(ie){if(pe!==ie){let Fe=e.get("EXT_clip_control");ie?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),pe=ie;let tt=he;he=null,this.setClear(tt)}},getReversed:function(){return pe},setTest:function(ie){ie?P(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ie){xe!==ie&&!N&&(i.depthMask(ie),xe=ie)},setFunc:function(ie){if(pe&&(ie=h_[ie]),Ie!==ie){switch(ie){case yc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ie}},setLocked:function(ie){N=ie},setClear:function(ie){he!==ie&&(pe&&(ie=1-ie),i.clearDepth(ie),he=ie)},reset:function(){N=!1,xe=null,Ie=null,he=null,pe=!1}}}function s(){let N=!1,pe=null,xe=null,Ie=null,he=null,ie=null,Fe=null,tt=null,Pt=null;return{setTest:function(yt){N||(yt?P(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(yt){pe!==yt&&!N&&(i.stencilMask(yt),pe=yt)},setFunc:function(yt,Di,Si){(xe!==yt||Ie!==Di||he!==Si)&&(i.stencilFunc(yt,Di,Si),xe=yt,Ie=Di,he=Si)},setOp:function(yt,Di,Si){(ie!==yt||Fe!==Di||tt!==Si)&&(i.stencilOp(yt,Di,Si),ie=yt,Fe=Di,tt=Si)},setLocked:function(yt){N=yt},setClear:function(yt){Pt!==yt&&(i.clearStencil(yt),Pt=yt)},reset:function(){N=!1,pe=null,xe=null,Ie=null,he=null,ie=null,Fe=null,tt=null,Pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,T=null,x=null,w=null,C=null,R=new Ce(0,0,0),U=0,b=!1,M=null,I=null,z=null,V=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=ae>=1):q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=ae>=2);let me=null,Se={},Pe=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),k=new Mt().fromArray(Pe),G=new Mt().fromArray(D);function Q(N,pe,xe,Ie){let he=new Uint8Array(4),ie=i.createTexture();i.bindTexture(N,ie),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<xe;Fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(pe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ie}let L={};L[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Cs),le(!1),oe($h),P(i.CULL_FACE),Le(ui);function P(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function W(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ee(N,pe){return u[N]!==pe?(i.bindFramebuffer(N,pe),u[N]=pe,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function te(N,pe){let xe=f,Ie=!1;if(N){xe=d.get(pe),xe===void 0&&(xe=[],d.set(pe,xe));let he=N.textures;if(xe.length!==he.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Fe=he.length;ie<Fe;ie++)xe[ie]=i.COLOR_ATTACHMENT0+ie;xe.length=he.length,Ie=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(xe)}function ne(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let we={[rs]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};we[Wf]=i.MIN,we[qf]=i.MAX;let E={[Xf]:i.ZERO,[xc]:i.ONE,[$f]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(N,pe,xe,Ie,he,ie,Fe,tt,Pt,yt){if(N===ui){v===!0&&(W(i.BLEND),v=!1);return}if(v===!1&&(P(i.BLEND),v=!0),N!==vc){if(N!==m||yt!==b){if((p!==rs||x!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,x=rs),yt)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,T=null,w=null,C=null,R.set(0,0,0),U=0,m=N,b=yt}return}he=he||pe,ie=ie||xe,Fe=Fe||Ie,(pe!==p||he!==x)&&(i.blendEquationSeparate(we[pe],we[he]),p=pe,x=he),(xe!==_||Ie!==T||ie!==w||Fe!==C)&&(i.blendFuncSeparate(E[xe],E[Ie],E[ie],E[Fe]),_=xe,T=Ie,w=ie,C=Fe),(tt.equals(R)===!1||Pt!==U)&&(i.blendColor(tt.r,tt.g,tt.b,Pt),R.copy(tt),U=Pt),m=N,b=!1}function Ae(N,pe){N.side===Gt?W(i.CULL_FACE):P(i.CULL_FACE);let xe=N.side===ln;pe&&(xe=!xe),le(xe),N.blending===Es&&N.transparent===!1?Le(ui):Le(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ie=N.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function oe(N){N!==zf?(P(i.CULL_FACE),N!==I&&(N===$h?i.cullFace(i.BACK):N===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),I=N}function Ge(N){N!==z&&(j&&i.lineWidth(N),z=N)}function de(N,pe,xe){N?(P(i.POLYGON_OFFSET_FILL),(V!==pe||X!==xe)&&(i.polygonOffset(pe,xe),V=pe,X=xe)):W(i.POLYGON_OFFSET_FILL)}function Oe(N){N?P(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function ft(N){N===void 0&&(N=i.TEXTURE0+J-1),me!==N&&(i.activeTexture(N),me=N)}function ht(N,pe,xe){xe===void 0&&(me===null?xe=i.TEXTURE0+J-1:xe=me);let Ie=Se[xe];Ie===void 0&&(Ie={type:void 0,texture:void 0},Se[xe]=Ie),(Ie.type!==N||Ie.texture!==pe)&&(me!==xe&&(i.activeTexture(xe),me=xe),i.bindTexture(N,pe||L[N]),Ie.type=N,Ie.texture=pe)}function A(){let N=Se[me];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(N){k.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function je(N){G.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),G.copy(N))}function He(N,pe){let xe=l.get(pe);xe===void 0&&(xe=new WeakMap,l.set(pe,xe));let Ie=xe.get(N);Ie===void 0&&(Ie=i.getUniformBlockIndex(pe,N.name),xe.set(N,Ie))}function Me(N,pe){let Ie=l.get(pe).get(N);c.get(pe)!==Ie&&(i.uniformBlockBinding(pe,Ie,N.__bindingPointIndex),c.set(pe,Ie))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},me=null,Se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,T=null,x=null,w=null,C=null,R=new Ce(0,0,0),U=0,b=!1,M=null,I=null,z=null,V=null,X=null,k.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:W,bindFramebuffer:ee,drawBuffers:te,useProgram:ne,setBlending:Le,setMaterial:Ae,setFlipSided:le,setCullFace:oe,setLineWidth:Ge,setPolygonOffset:de,setScissorTest:Oe,activeTexture:ft,bindTexture:ht,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:Ve,texImage3D:fe,updateUBOMapping:He,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:Be,texSubImage2D:K,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ue,scissor:Ee,viewport:je,reset:rt}}function d_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):yo("canvas")}function v(A,y,H){let K=1,re=ht(A);if((re.width>H||re.height>H)&&(K=H/Math.max(re.width,re.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(K*re.width),Ue=Math.floor(K*re.height);u===void 0&&(u=g(Z,Ue));let ge=y?g(Z,Ue):u;return ge.width=Z,ge.height=Ue,ge.getContext("2d").drawImage(A,0,0,Z,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+Ue+")."),ge}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,H,K,re=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=y;if(y===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){let Ue=re?go:gt.getTransfer(K);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=Ue===St?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(A,y){let H;return A?y===null||y===hs||y===Ir?H=i.DEPTH24_STENCIL8:y===Qn?H=i.DEPTH32F_STENCIL8:y===Pr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hs||y===Ir?H=i.DEPTH_COMPONENT24:y===Qn?H=i.DEPTH_COMPONENT32F:y===Pr&&(H=i.DEPTH_COMPONENT16),H}function w(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==In&&A.minFilter!==ci?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){let y=A.target;y.removeEventListener("dispose",C),U(y),y.isVideoTexture&&h.delete(y)}function R(A){let y=A.target;y.removeEventListener("dispose",R),M(y)}function U(A){let y=n.get(A);if(y.__webglInit===void 0)return;let H=A.source,K=d.get(H);if(K){let re=K[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(A),Object.keys(K).length===0&&d.delete(H)}n.remove(A)}function b(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let H=A.source,K=d.get(H);delete K[y.__cacheKey],o.memory.textures--}function M(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let re=0;re<y.__webglFramebuffer[K].length;re++)i.deleteFramebuffer(y.__webglFramebuffer[K][re]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=A.textures;for(let K=0,re=H.length;K<re;K++){let Z=n.get(H[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(A)}let I=0;function z(){I=0}function V(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function X(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function J(A,y){let H=n.get(A);if(A.isVideoTexture&&Oe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function j(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){L(H,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function ae(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){L(H,A,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function q(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){P(H,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let me={[xr]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Se={[In]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[ci]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Pe={[xp]:i.NEVER,[Tp]:i.ALWAYS,[yp]:i.LESS,[au]:i.LEQUAL,[_p]:i.EQUAL,[Mp]:i.GEQUAL,[bp]:i.GREATER,[Sp]:i.NOTEQUAL};function D(A,y){if(y.type===Qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ci||y.magFilter===Ac||y.magFilter===Bo||y.magFilter===Ei||y.minFilter===ci||y.minFilter===Ac||y.minFilter===Bo||y.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,me[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,me[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,me[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Se[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Se[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===In||y.minFilter!==Bo&&y.minFilter!==Ei||y.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function k(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C));let K=y.source,re=d.get(K);re===void 0&&(re={},d.set(K,re));let Z=X(y);if(Z!==A.__cacheKey){re[Z]===void 0&&(re[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[Z].usedTimes++;let Ue=re[A.__cacheKey];Ue!==void 0&&(re[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(y)),A.__cacheKey=Z,A.__webglTexture=re[Z].texture}return H}function G(A,y,H){return Math.floor(Math.floor(A/H)/y)}function Q(A,y,H,K){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,K,y.data);else{Z.sort((fe,Ee)=>fe.start-Ee.start);let Ue=0;for(let fe=1;fe<Z.length;fe++){let Ee=Z[Ue],je=Z[fe],He=Ee.start+Ee.count,Me=G(je.start,y.width,4),rt=G(Ee.start,y.width,4);je.start<=He+1&&Me===rt&&G(je.start+je.count-1,y.width,4)===Me?Ee.count=Math.max(Ee.count,je.start+je.count-Ee.start):(++Ue,Z[Ue]=je)}Z.length=Ue+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let fe=0,Ee=Z.length;fe<Ee;fe++){let je=Z[fe],He=Math.floor(je.start/4),Me=Math.ceil(je.count/4),rt=He%y.width,N=Math.floor(He/y.width),pe=Me,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,rt,N,pe,xe,H,K,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function L(A,y,H){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let re=k(A,y),Z=y.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+H);let Ue=n.get(Z);if(Z.version!==Ue.__version||re===!0){t.activeTexture(i.TEXTURE0+H);let ge=gt.getPrimaries(gt.workingColorSpace),Be=y.colorSpace===pi?null:gt.getPrimaries(y.colorSpace),Ve=y.colorSpace===pi||ge===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let fe=v(y.image,!1,s.maxTextureSize);fe=ft(y,fe);let Ee=r.convert(y.format,y.colorSpace),je=r.convert(y.type),He=T(y.internalFormat,Ee,je,y.colorSpace,y.isVideoTexture);D(K,y);let Me,rt=y.mipmaps,N=y.isVideoTexture!==!0,pe=Ue.__version===void 0||re===!0,xe=Z.dataReady,Ie=w(y,fe);if(y.isDepthTexture)He=x(y.format===kr,y.type),pe&&(N?t.texStorage2D(i.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Ee,je,null));else if(y.isDataTexture)if(rt.length>0){N&&pe&&t.texStorage2D(i.TEXTURE_2D,Ie,He,rt[0].width,rt[0].height);for(let he=0,ie=rt.length;he<ie;he++)Me=rt[he],N?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Ee,je,Me.data):t.texImage2D(i.TEXTURE_2D,he,He,Me.width,Me.height,0,Ee,je,Me.data);y.generateMipmaps=!1}else N?(pe&&t.texStorage2D(i.TEXTURE_2D,Ie,He,fe.width,fe.height),xe&&Q(y,fe,Ee,je)):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Ee,je,fe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,He,rt[0].width,rt[0].height,fe.depth);for(let he=0,ie=rt.length;he<ie;he++)if(Me=rt[he],y.format!==Vn)if(Ee!==null)if(N){if(xe)if(y.layerUpdates.size>0){let Fe=pu(Me.width,Me.height,y.format,y.type);for(let tt of y.layerUpdates){let Pt=Me.data.subarray(tt*Fe/Me.data.BYTES_PER_ELEMENT,(tt+1)*Fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,tt,Me.width,Me.height,1,Ee,Pt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,fe.depth,Ee,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,He,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,fe.depth,Ee,je,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,He,Me.width,Me.height,fe.depth,0,Ee,je,Me.data)}else{N&&pe&&t.texStorage2D(i.TEXTURE_2D,Ie,He,rt[0].width,rt[0].height);for(let he=0,ie=rt.length;he<ie;he++)Me=rt[he],y.format!==Vn?Ee!==null?N?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Ee,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,he,He,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Ee,je,Me.data):t.texImage2D(i.TEXTURE_2D,he,He,Me.width,Me.height,0,Ee,je,Me.data)}else if(y.isDataArrayTexture)if(N){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,He,fe.width,fe.height,fe.depth),xe)if(y.layerUpdates.size>0){let he=pu(fe.width,fe.height,y.format,y.type);for(let ie of y.layerUpdates){let Fe=fe.data.subarray(ie*he/fe.data.BYTES_PER_ELEMENT,(ie+1)*he/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,fe.width,fe.height,1,Ee,je,Fe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,je,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,Ee,je,fe.data);else if(y.isData3DTexture)N?(pe&&t.texStorage3D(i.TEXTURE_3D,Ie,He,fe.width,fe.height,fe.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,je,fe.data)):t.texImage3D(i.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,Ee,je,fe.data);else if(y.isFramebufferTexture){if(pe)if(N)t.texStorage2D(i.TEXTURE_2D,Ie,He,fe.width,fe.height);else{let he=fe.width,ie=fe.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,He,he,ie,0,Ee,je,null),he>>=1,ie>>=1}}else if(rt.length>0){if(N&&pe){let he=ht(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ie,He,he.width,he.height)}for(let he=0,ie=rt.length;he<ie;he++)Me=rt[he],N?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee,je,Me):t.texImage2D(i.TEXTURE_2D,he,He,Ee,je,Me);y.generateMipmaps=!1}else if(N){if(pe){let he=ht(fe);t.texStorage2D(i.TEXTURE_2D,Ie,He,he.width,he.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,je,fe)}else t.texImage2D(i.TEXTURE_2D,0,He,Ee,je,fe);m(y)&&p(K),Ue.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function P(A,y,H){if(y.image.length!==6)return;let K=k(A,y),re=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let Z=n.get(re);if(re.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let Ue=gt.getPrimaries(gt.workingColorSpace),ge=y.colorSpace===pi?null:gt.getPrimaries(y.colorSpace),Be=y.colorSpace===pi||Ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,fe=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let ie=0;ie<6;ie++)!Ve&&!fe?Ee[ie]=v(y.image[ie],!0,s.maxCubemapSize):Ee[ie]=fe?y.image[ie].image:y.image[ie],Ee[ie]=ft(y,Ee[ie]);let je=Ee[0],He=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),rt=T(y.internalFormat,He,Me,y.colorSpace),N=y.isVideoTexture!==!0,pe=Z.__version===void 0||K===!0,xe=re.dataReady,Ie=w(y,je);D(i.TEXTURE_CUBE_MAP,y);let he;if(Ve){N&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,rt,je.width,je.height);for(let ie=0;ie<6;ie++){he=Ee[ie].mipmaps;for(let Fe=0;Fe<he.length;Fe++){let tt=he[Fe];y.format!==Vn?He!==null?N?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,tt.width,tt.height,He,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,rt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,tt.width,tt.height,He,Me,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,rt,tt.width,tt.height,0,He,Me,tt.data)}}}else{if(he=y.mipmaps,N&&pe){he.length>0&&Ie++;let ie=ht(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,rt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(fe){N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ee[ie].width,Ee[ie].height,He,Me,Ee[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,Ee[ie].width,Ee[ie].height,0,He,Me,Ee[ie].data);for(let Fe=0;Fe<he.length;Fe++){let Pt=he[Fe].image[ie].image;N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,Pt.width,Pt.height,He,Me,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,rt,Pt.width,Pt.height,0,He,Me,Pt.data)}}else{N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,He,Me,Ee[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,He,Me,Ee[ie]);for(let Fe=0;Fe<he.length;Fe++){let tt=he[Fe];N?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,He,Me,tt.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,rt,He,Me,tt.image[ie])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),Z.__version=re.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function W(A,y,H,K,re,Z){let Ue=r.convert(H.format,H.colorSpace),ge=r.convert(H.type),Be=T(H.internalFormat,Ue,ge,H.colorSpace),Ve=n.get(y),fe=n.get(H);if(fe.__renderTarget=y,!Ve.__hasExternalTextures){let Ee=Math.max(1,y.width>>Z),je=Math.max(1,y.height>>Z);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,Be,Ee,je,y.depth,0,Ue,ge,null):t.texImage2D(re,Z,Be,Ee,je,0,Ue,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,re,fe.__webglTexture,0,Ge(y)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,re,fe.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(A,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let K=y.depthTexture,re=K&&K.isDepthTexture?K.type:null,Z=x(y.stencilBuffer,re),Ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ge(y);de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Z,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,A)}else{let K=y.textures;for(let re=0;re<K.length;re++){let Z=K[re],Ue=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),Be=T(Z.internalFormat,Ue,ge,Z.colorSpace),Ve=Ge(y);H&&de(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Be,y.width,y.height):de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let re=K.__webglTexture,Z=Ge(y);if(y.depthTexture.format===yr)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(y.depthTexture.format===kr)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ne(A){let y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",re)};K.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?te(y.__webglFramebuffer[0],A):te(y.__webglFramebuffer,A)}else if(H){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ee(y.__webglDepthbuffer[K],A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Z)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ee(y.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(A,y,H){let K=n.get(A);y!==void 0&&W(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ne(A)}function E(A){let y=A.texture,H=n.get(A),K=n.get(y);A.addEventListener("dispose",R);let re=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ge]=[];for(let Be=0;Be<y.mipmaps.length;Be++)H.__webglFramebuffer[ge][Be]=i.createFramebuffer()}else H.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)H.__webglFramebuffer[ge]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ge=0,Be=re.length;ge<Be;ge++){let Ve=n.get(re[ge]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&de(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){let Be=re[ge];H.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ge]);let Ve=r.convert(Be.format,Be.colorSpace),fe=r.convert(Be.type),Ee=T(Be.internalFormat,Ve,fe,Be.colorSpace,A.isXRRenderTarget===!0),je=Ge(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,H.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),D(i.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let Be=0;Be<y.mipmaps.length;Be++)W(H.__webglFramebuffer[ge][Be],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be);else W(H.__webglFramebuffer[ge],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Be=re.length;ge<Be;ge++){let Ve=re[ge],fe=n.get(Ve),Ee=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,fe.__webglTexture),D(Ee,Ve),W(H.__webglFramebuffer,A,Ve,i.COLOR_ATTACHMENT0+ge,Ee,0),m(Ve)&&p(Ee)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,K.__webglTexture),D(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let Be=0;Be<y.mipmaps.length;Be++)W(H.__webglFramebuffer[Be],A,y,i.COLOR_ATTACHMENT0,ge,Be);else W(H.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ge,0);m(y)&&p(ge),t.unbindTexture()}A.depthBuffer&&ne(A)}function Le(A){let y=A.textures;for(let H=0,K=y.length;H<K;H++){let re=y[H];if(m(re)){let Z=_(A),Ue=n.get(re).__webglTexture;t.bindTexture(Z,Ue),p(Z),t.unbindTexture()}}}let Ae=[],le=[];function oe(A){if(A.samples>0){if(de(A)===!1){let y=A.textures,H=A.width,K=A.height,re=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(A),ge=y.length>1;if(ge)for(let Ve=0;Ve<y.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Be=A.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ve=0;Ve<y.length;Ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ve]);let fe=n.get(y[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,re,i.NEAREST),c===!0&&(Ae.length=0,le.length=0,Ae.push(i.COLOR_ATTACHMENT0+Ve),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ae.push(Z),le.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ve=0;Ve<y.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ve]);let fe=n.get(y[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ge(A){return Math.min(s.maxSamples,A.samples)}function de(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function ft(A,y){let H=A.colorSpace,K=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Hi&&H!==pi&&(gt.getTransfer(H)===St?(K!==Vn||re!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=q,this.rebindTextures=we,this.setupRenderTarget=E,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=W,this.useMultisampledRTT=de}function f_(i,e){function t(n,s=pi){let r,o=gt.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===eu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Vn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===ru)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===zo||n===Vo||n===Ho||n===Go)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Nc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Vc||n===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Vc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Wc||n===qc||n===Xc||n===$c||n===Yc||n===jc||n===Kc||n===Jc||n===Zc||n===Qc||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Cu,p={},_=t.getContextAttributes(),T=null,x=null,w=[],C=[],R=new ze,U=null,b=new on;b.viewport=new Mt;let M=new on;M.viewport=new Mt;let I=[b,M],z=new mc,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let P=w[L];return P===void 0&&(P=new Sr,w[L]=P),P.getTargetRaySpace()},this.getControllerGrip=function(L){let P=w[L];return P===void 0&&(P=new Sr,w[L]=P),P.getGripSpace()},this.getHand=function(L){let P=w[L];return P===void 0&&(P=new Sr,w[L]=P),P.getHandSpace()};function J(L){let P=C.indexOf(L.inputSource);if(P===-1)return;let W=w[P];W!==void 0&&(W.update(L.inputSource,L.frame,l||o),W.dispatchEvent({type:L.type,data:L.inputSource}))}function j(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ae);for(let L=0;L<w.length;L++){let P=C[L];P!==null&&(C[L]=null,w[L].disconnect(P))}V=null,X=null,m.reset();for(let L in p)delete p[L];e.setRenderTarget(T),f=null,d=null,u=null,s=null,x=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,ee=null,te=null;_.depth&&(te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=_.stencil?kr:yr,ee=_.stencil?Ir:hs);let ne={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qt(d.textureWidth,d.textureHeight,{format:Vn,type:fi,depthTexture:new Io(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new qt(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(L){for(let P=0;P<L.removed.length;P++){let W=L.removed[P],ee=C.indexOf(W);ee>=0&&(C[ee]=null,w[ee].disconnect(W))}for(let P=0;P<L.added.length;P++){let W=L.added[P],ee=C.indexOf(W);if(ee===-1){for(let ne=0;ne<w.length;ne++)if(ne>=C.length){C.push(W),ee=ne;break}else if(C[ne]===null){C[ne]=W,ee=ne;break}if(ee===-1)break}let te=w[ee];te&&te.connect(W)}}let q=new F,me=new F;function Se(L,P,W){q.setFromMatrixPosition(P.matrixWorld),me.setFromMatrixPosition(W.matrixWorld);let ee=q.distanceTo(me),te=P.projectionMatrix.elements,ne=W.projectionMatrix.elements,we=te[14]/(te[10]-1),E=te[14]/(te[10]+1),Le=(te[9]+1)/te[5],Ae=(te[9]-1)/te[5],le=(te[8]-1)/te[0],oe=(ne[8]+1)/ne[0],Ge=we*le,de=we*oe,Oe=ee/(-le+oe),ft=Oe*-le;if(P.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ft),L.translateZ(Oe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),te[10]===-1)L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let ht=we+Oe,A=E+Oe,y=Ge-ft,H=de+(ee-ft),K=Le*E/A*ht,re=Ae*E/A*ht;L.projectionMatrix.makePerspective(y,H,K,re,ht,A),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function Pe(L,P){P===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(P.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let P=L.near,W=L.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(W=m.depthFar)),z.near=M.near=b.near=P,z.far=M.far=b.far=W,(V!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,X=z.far),z.layers.mask=L.layers.mask|6,b.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let ee=L.parent,te=z.cameras;Pe(z,ee);for(let ne=0;ne<te.length;ne++)Pe(te[ne],ee);te.length===2?Se(z,b,M):z.projectionMatrix.copy(b.projectionMatrix),D(L,z,ee)};function D(L,P,W){W===null?L.matrix.copy(P.matrixWorld):(L.matrix.copy(W.matrixWorld),L.matrix.invert(),L.matrix.multiply(P.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=xo*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(L){return p[L]};let k=null;function G(L,P){if(h=P.getViewerPose(l||o),g=P,h!==null){let W=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;W.length!==z.cameras.length&&(z.cameras.length=0,ee=!0);for(let E=0;E<W.length;E++){let Le=W[E],Ae=null;if(f!==null)Ae=f.getViewport(Le);else{let oe=u.getViewSubImage(d,Le);Ae=oe.viewport,E===0&&(e.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(x))}let le=I[E];le===void 0&&(le=new on,le.layers.enable(E),le.viewport=new Mt,I[E]=le),le.matrix.fromArray(Le.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Le.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),E===0&&(z.matrix.copy(le.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ee===!0&&z.cameras.push(le)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let E=u.getDepthInformation(W[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(te&&te.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<W.length;E++){let Le=W[E].camera;if(Le){let Ae=p[Le];Ae||(Ae=new ko,p[Le]=Ae);let le=u.getCameraImage(Le);Ae.sourceTexture=le}}}}for(let W=0;W<w.length;W++){let ee=C[W],te=w[W];ee!==null&&te!==void 0&&te.update(ee,P,l||o)}k&&k(L,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),g=null}let Q=new Zp;Q.setAnimationLoop(G),this.setAnimationLoop=function(L){k=L},this.dispose=function(){}}},zs=new cn,g_=new at;function v_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),T=_.envMap,x=_.envMapRotation;T&&(m.envMap.value=T,zs.copy(x),zs.x*=-1,zs.y*=-1,zs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(zs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,T){let x=T.program;n.uniformBlockBinding(_,x)}function l(_,T){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(_,w);let C=e.render.frame;r[_.id]!==C&&(d(_),r[_.id]=C)}function h(_){let T=u();_.__bindingPointIndex=T;let x=i.createBuffer(),w=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let T=s[_.id],x=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,R=x.length;C<R;C++){let U=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,M=U.length;b<M;b++){let I=U[b];if(f(I,C,b,w)===!0){let z=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],X=0;for(let J=0;J<V.length;J++){let j=V[J],ae=v(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,z+X,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,X),X+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,T,x,w){let C=_.value,R=T+"_"+x;if(w[R]===void 0)return typeof C=="number"||typeof C=="boolean"?w[R]=C:w[R]=C.clone(),!0;{let U=w[R];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return w[R]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(_){let T=_.uniforms,x=0,w=16;for(let R=0,U=T.length;R<U;R++){let b=Array.isArray(T[R])?T[R]:[T[R]];for(let M=0,I=b.length;M<I;M++){let z=b[M],V=Array.isArray(z.value)?z.value:[z.value];for(let X=0,J=V.length;X<J;X++){let j=V[X],ae=v(j),q=x%w,me=q%ae.boundary,Se=q+me;x+=me,Se!==0&&w-Se<ae.storage&&(x+=w-Se),z.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=ae.storage}}}let C=x%w;return C>0&&(x+=w-C),_.__size=x,_.__cache={},this}function v(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let x=o.indexOf(T.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fl=class{constructor(e={}){let{canvas:t=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=rn;let C=0,R=0,U=null,b=-1,M=null,I=new Mt,z=new Mt,V=null,X=new Ce(0),J=0,j=t.width,ae=t.height,q=1,me=null,Se=null,Pe=new Mt(0,0,j,ae),D=new Mt(0,0,j,ae),k=!1,G=new wr,Q=!1,L=!1,P=new at,W=new F,ee=new Mt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function we(){return U===null?q:1}let E=n;function Le(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",he,!1),E===null){let O="webgl2";if(E=Le(O,S),E===null)throw Le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ae,le,oe,Ge,de,Oe,ft,ht,A,y,H,K,re,Z,Ue,ge,Be,Ve,fe,Ee,je,He,Me,rt;function N(){Ae=new Fx(E),Ae.init(),He=new f_(E,Ae),le=new Rx(E,Ae,e,He),oe=new u_(E,Ae),le.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Ge=new Bx(E),de=new Zy,Oe=new d_(E,Ae,oe,de,le,He,Ge),ft=new Ix(x),ht=new Ux(x),A=new q0(E),Me=new Cx(E,A),y=new Nx(E,A,Ge,Me),H=new Vx(E,y,A,Ge),fe=new zx(E,le,Oe),ge=new Px(de),K=new Jy(x,ft,ht,Ae,le,Me,ge),re=new v_(x,de),Z=new e_,Ue=new o_(Ae),Ve=new Ex(x,ft,ht,oe,H,f,c),Be=new l_(x,H,le),rt=new x_(E,Ge,le,oe),Ee=new Ax(E,Ae,Ge),je=new Ox(E,Ae,Ge),Ge.programs=K.programs,x.capabilities=le,x.extensions=Ae,x.properties=de,x.renderLists=Z,x.shadowMap=Be,x.state=oe,x.info=Ge}N();let pe=new Au(x,E);this.xr=pe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=Ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(j,ae,!1))},this.getSize=function(S){return S.set(j,ae)},this.setSize=function(S,O,$=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,ae=O,t.width=Math.floor(S*q),t.height=Math.floor(O*q),$===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(j*q,ae*q).floor()},this.setDrawingBufferSize=function(S,O,$){j=S,ae=O,q=$,t.width=Math.floor(S*$),t.height=Math.floor(O*$),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Pe)},this.setViewport=function(S,O,$,Y){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,O,$,Y),oe.viewport(I.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(D)},this.setScissor=function(S,O,$,Y){S.isVector4?D.set(S.x,S.y,S.z,S.w):D.set(S,O,$,Y),oe.scissor(z.copy(D).multiplyScalar(q).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(S){oe.setScissorTest(k=S)},this.setOpaqueSort=function(S){me=S},this.setTransparentSort=function(S){Se=S},this.getClearColor=function(S){return S.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,$=!0){let Y=0;if(S){let B=!1;if(U!==null){let ue=U.texture.format;B=ue===Uc||ue===Dc||ue===Lc}if(B){let ue=U.texture.type,Te=ue===fi||ue===hs||ue===Pr||ue===Ir||ue===Pc||ue===Ic,De=Ve.getClearColor(),Re=Ve.getClearAlpha(),Ye=De.r,Je=De.g,We=De.b;Te?(g[0]=Ye,g[1]=Je,g[2]=We,g[3]=Re,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=Ye,v[1]=Je,v[2]=We,v[3]=Re,E.clearBufferiv(E.COLOR,0,v))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT),$&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ve.dispose(),Z.dispose(),Ue.dispose(),de.dispose(),ft.dispose(),ht.dispose(),H.dispose(),Me.dispose(),rt.dispose(),K.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Si),pe.removeEventListener("sessionend",Qd),ys.stop()};function xe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=Ge.autoReset,O=Be.enabled,$=Be.autoUpdate,Y=Be.needsUpdate,B=Be.type;N(),Ge.autoReset=S,Be.enabled=O,Be.autoUpdate=$,Be.needsUpdate=Y,Be.type=B}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ie(S){let O=S.target;O.removeEventListener("dispose",ie),Fe(O)}function Fe(S){tt(S),de.remove(S)}function tt(S){let O=de.get(S).programs;O!==void 0&&(O.forEach(function($){K.releaseProgram($)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,$,Y,B,ue){O===null&&(O=te);let Te=B.isMesh&&B.matrixWorld.determinant()<0,De=jm(S,O,$,Y,B);oe.setMaterial(Y,Te);let Re=$.index,Ye=1;if(Y.wireframe===!0){if(Re=y.getWireframeAttribute($),Re===void 0)return;Ye=2}let Je=$.drawRange,We=$.attributes.position,ut=Je.start*Ye,wt=(Je.start+Je.count)*Ye;ue!==null&&(ut=Math.max(ut,ue.start*Ye),wt=Math.min(wt,(ue.start+ue.count)*Ye)),Re!==null?(ut=Math.max(ut,0),wt=Math.min(wt,Re.count)):We!=null&&(ut=Math.max(ut,0),wt=Math.min(wt,We.count));let Vt=wt-ut;if(Vt<0||Vt===1/0)return;Me.setup(B,Y,De,$,Re);let Lt,Ct=Ee;if(Re!==null&&(Lt=A.get(Re),Ct=je,Ct.setIndex(Lt)),B.isMesh)Y.wireframe===!0?(oe.setLineWidth(Y.wireframeLinewidth*we()),Ct.setMode(E.LINES)):Ct.setMode(E.TRIANGLES);else if(B.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),oe.setLineWidth(Xe*we()),B.isLineSegments?Ct.setMode(E.LINES):B.isLineLoop?Ct.setMode(E.LINE_LOOP):Ct.setMode(E.LINE_STRIP)}else B.isPoints?Ct.setMode(E.POINTS):B.isSprite&&Ct.setMode(E.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Xe=B._multiDrawStarts,Nt=B._multiDrawCounts,xt=B._multiDrawCount,Un=Re?A.get(Re).bytesPerElement:1,nr=de.get(Y).currentProgram.getUniforms();for(let Fn=0;Fn<xt;Fn++)nr.setValue(E,"_gl_DrawID",Fn),Ct.render(Xe[Fn]/Un,Nt[Fn])}else if(B.isInstancedMesh)Ct.renderInstances(ut,Vt,B.count);else if($.isInstancedBufferGeometry){let Xe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,Xe);Ct.renderInstances(ut,Vt,Nt)}else Ct.render(ut,Vt)};function Pt(S,O,$){S.transparent===!0&&S.side===Gt&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,va(S,O,$),S.side=Vi,S.needsUpdate=!0,va(S,O,$),S.side=Gt):va(S,O,$)}this.compile=function(S,O,$=null){$===null&&($=S),p=Ue.get($),p.init(O),T.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==$&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ue=B.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let De=ue[Te];Pt(De,$,B),Y.add(De)}else Pt(ue,$,B),Y.add(ue)}),p=T.pop(),Y},this.compileAsync=function(S,O,$=null){let Y=this.compile(S,O,$);return new Promise(B=>{function ue(){if(Y.forEach(function(Te){de.get(Te).currentProgram.isReady()&&Y.delete(Te)}),Y.size===0){B(S);return}setTimeout(ue,10)}Ae.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let yt=null;function Di(S){yt&&yt(S)}function Si(){ys.stop()}function Qd(){ys.start()}let ys=new Zp;ys.setAnimationLoop(Di),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(S){yt=S,pe.setAnimationLoop(S),S===null?ys.stop():ys.start()},pe.addEventListener("sessionstart",Si),pe.addEventListener("sessionend",Qd),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,O,U),p=Ue.get(S,T.length),p.init(O),T.push(p),P.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G.setFromProjectionMatrix(P,ai,O.reversedDepth),L=this.localClippingEnabled,Q=ge.init(this.clippingPlanes,L),m=Z.get(S,_.length),m.init(),_.push(m),pe.enabled===!0&&pe.isPresenting===!0){let ue=x.xr.getDepthSensingMesh();ue!==null&&ah(ue,O,-1/0,x.sortObjects)}ah(S,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(me,Se),ne=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ne&&Ve.addToRenderList(m,S),this.info.render.frame++,Q===!0&&ge.beginShadows();let $=p.state.shadowsArray;Be.render($,S,O),Q===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ue=O.cameras;if(B.length>0)for(let Te=0,De=ue.length;Te<De;Te++){let Re=ue[Te];tf(Y,B,S,Re)}ne&&Ve.render(S);for(let Te=0,De=ue.length;Te<De;Te++){let Re=ue[Te];ef(m,S,Re,Re.viewport)}}else B.length>0&&tf(Y,B,S,O),ne&&Ve.render(S),ef(m,S,O);U!==null&&R===0&&(Oe.updateMultisampleRenderTarget(U),Oe.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(x,S,O),Me.resetDefaultState(),b=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],Q===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ah(S,O,$,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){Y&&ee.setFromMatrixPosition(S.matrixWorld).applyMatrix4(P);let Te=H.update(S),De=S.material;De.visible&&m.push(S,Te,De,$,ee.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let Te=H.update(S),De=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ee.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ee.copy(Te.boundingSphere.center)),ee.applyMatrix4(S.matrixWorld).applyMatrix4(P)),Array.isArray(De)){let Re=Te.groups;for(let Ye=0,Je=Re.length;Ye<Je;Ye++){let We=Re[Ye],ut=De[We.materialIndex];ut&&ut.visible&&m.push(S,Te,ut,$,ee.z,We)}}else De.visible&&m.push(S,Te,De,$,ee.z,null)}}let ue=S.children;for(let Te=0,De=ue.length;Te<De;Te++)ah(ue[Te],O,$,Y)}function ef(S,O,$,Y){let B=S.opaque,ue=S.transmissive,Te=S.transparent;p.setupLightsView($),Q===!0&&ge.setGlobalState(x.clippingPlanes,$),Y&&oe.viewport(I.copy(Y)),B.length>0&&ga(B,O,$),ue.length>0&&ga(ue,O,$),Te.length>0&&ga(Te,O,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function tf(S,O,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new qt(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?kn:fi,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Y.id],Te=Y.viewport||I;ue.setSize(Te.z*x.transmissionResolutionScale,Te.w*x.transmissionResolutionScale);let De=x.getRenderTarget(),Re=x.getActiveCubeFace(),Ye=x.getActiveMipmapLevel();x.setRenderTarget(ue),x.getClearColor(X),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),ne&&Ve.render($);let Je=x.toneMapping;x.toneMapping=di;let We=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Q===!0&&ge.setGlobalState(x.clippingPlanes,Y),ga(S,$,Y),Oe.updateMultisampleRenderTarget(ue),Oe.updateRenderTargetMipmap(ue),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let wt=0,Vt=O.length;wt<Vt;wt++){let Lt=O[wt],Ct=Lt.object,Xe=Lt.geometry,Nt=Lt.material,xt=Lt.group;if(Nt.side===Gt&&Ct.layers.test(Y.layers)){let Un=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,nf(Ct,$,Y,Xe,Nt,xt),Nt.side=Un,Nt.needsUpdate=!0,ut=!0}}ut===!0&&(Oe.updateMultisampleRenderTarget(ue),Oe.updateRenderTargetMipmap(ue))}x.setRenderTarget(De,Re,Ye),x.setClearColor(X,J),We!==void 0&&(Y.viewport=We),x.toneMapping=Je}function ga(S,O,$){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ue=S.length;B<ue;B++){let Te=S[B],De=Te.object,Re=Te.geometry,Ye=Te.group,Je=Te.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),De.layers.test($.layers)&&nf(De,O,$,Re,Je,Ye)}}function nf(S,O,$,Y,B,ue){S.onBeforeRender(x,O,$,Y,B,ue),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,O,$,Y,S,ue),B.transparent===!0&&B.side===Gt&&B.forceSinglePass===!1?(B.side=ln,B.needsUpdate=!0,x.renderBufferDirect($,O,Y,B,S,ue),B.side=Vi,B.needsUpdate=!0,x.renderBufferDirect($,O,Y,B,S,ue),B.side=Gt):x.renderBufferDirect($,O,Y,B,S,ue),S.onAfterRender(x,O,$,Y,B,ue)}function va(S,O,$){O.isScene!==!0&&(O=te);let Y=de.get(S),B=p.state.lights,ue=p.state.shadowsArray,Te=B.state.version,De=K.getParameters(S,B.state,ue,O,$),Re=K.getProgramCacheKey(De),Ye=Y.programs;Y.environment=S.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(S.isMeshStandardMaterial?ht:ft).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ye===void 0&&(S.addEventListener("dispose",ie),Ye=new Map,Y.programs=Ye);let Je=Ye.get(Re);if(Je!==void 0){if(Y.currentProgram===Je&&Y.lightsStateVersion===Te)return rf(S,De),Je}else De.uniforms=K.getUniforms(S),S.onBeforeCompile(De,x),Je=K.acquireProgram(De,Re),Ye.set(Re,Je),Y.uniforms=De.uniforms;let We=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(We.clippingPlanes=ge.uniform),rf(S,De),Y.needsLights=Jm(S),Y.lightsStateVersion=Te,Y.needsLights&&(We.ambientLightColor.value=B.state.ambient,We.lightProbe.value=B.state.probe,We.directionalLights.value=B.state.directional,We.directionalLightShadows.value=B.state.directionalShadow,We.spotLights.value=B.state.spot,We.spotLightShadows.value=B.state.spotShadow,We.rectAreaLights.value=B.state.rectArea,We.ltc_1.value=B.state.rectAreaLTC1,We.ltc_2.value=B.state.rectAreaLTC2,We.pointLights.value=B.state.point,We.pointLightShadows.value=B.state.pointShadow,We.hemisphereLights.value=B.state.hemi,We.directionalShadowMap.value=B.state.directionalShadowMap,We.directionalShadowMatrix.value=B.state.directionalShadowMatrix,We.spotShadowMap.value=B.state.spotShadowMap,We.spotLightMatrix.value=B.state.spotLightMatrix,We.spotLightMap.value=B.state.spotLightMap,We.pointShadowMap.value=B.state.pointShadowMap,We.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Je,Y.uniformsList=null,Je}function sf(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Fr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function rf(S,O){let $=de.get(S);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function jm(S,O,$,Y,B){O.isScene!==!0&&(O=te),Oe.resetTextureUnits();let ue=O.fog,Te=Y.isMeshStandardMaterial?O.environment:null,De=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Hi,Re=(Y.isMeshStandardMaterial?ht:ft).get(Y.envMap||Te),Ye=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Je=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),We=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color,Vt=di;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Vt=x.toneMapping);let Lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=Lt!==void 0?Lt.length:0,Xe=de.get(Y),Nt=p.state.lights;if(Q===!0&&(L===!0||S!==M)){let _n=S===M&&Y.id===b;ge.setState(Y,S,_n)}let xt=!1;Y.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Nt.state.version||Xe.outputColorSpace!==De||B.isBatchedMesh&&Xe.batching===!1||!B.isBatchedMesh&&Xe.batching===!0||B.isBatchedMesh&&Xe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Xe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Xe.instancing===!1||!B.isInstancedMesh&&Xe.instancing===!0||B.isSkinnedMesh&&Xe.skinning===!1||!B.isSkinnedMesh&&Xe.skinning===!0||B.isInstancedMesh&&Xe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Xe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Xe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Xe.instancingMorph===!1&&B.morphTexture!==null||Xe.envMap!==Re||Y.fog===!0&&Xe.fog!==ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ge.numPlanes||Xe.numIntersection!==ge.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==Je||Xe.morphTargets!==We||Xe.morphNormals!==ut||Xe.morphColors!==wt||Xe.toneMapping!==Vt||Xe.morphTargetsCount!==Ct)&&(xt=!0):(xt=!0,Xe.__version=Y.version);let Un=Xe.currentProgram;xt===!0&&(Un=va(Y,O,B));let nr=!1,Fn=!1,so=!1,Ot=Un.getUniforms(),Xn=Xe.uniforms;if(oe.useProgram(Un.program)&&(nr=!0,Fn=!0,so=!0),Y.id!==b&&(b=Y.id,Fn=!0),nr||M!==S){oe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ot.setValue(E,"projectionMatrix",S.projectionMatrix),Ot.setValue(E,"viewMatrix",S.matrixWorldInverse);let Rn=Ot.map.cameraPosition;Rn!==void 0&&Rn.setValue(E,W.setFromMatrixPosition(S.matrixWorld)),le.logarithmicDepthBuffer&&Ot.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ot.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Fn=!0,so=!0)}if(B.isSkinnedMesh){Ot.setOptional(E,B,"bindMatrix"),Ot.setOptional(E,B,"bindMatrixInverse");let _n=B.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ot.setValue(E,"boneTexture",_n.boneTexture,Oe))}B.isBatchedMesh&&(Ot.setOptional(E,B,"batchingTexture"),Ot.setValue(E,"batchingTexture",B._matricesTexture,Oe),Ot.setOptional(E,B,"batchingIdTexture"),Ot.setValue(E,"batchingIdTexture",B._indirectTexture,Oe),Ot.setOptional(E,B,"batchingColorTexture"),B._colorsTexture!==null&&Ot.setValue(E,"batchingColorTexture",B._colorsTexture,Oe));let $n=$.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&fe.update(B,$,Un),(Fn||Xe.receiveShadow!==B.receiveShadow)&&(Xe.receiveShadow=B.receiveShadow,Ot.setValue(E,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Xn.envMap.value=Re,Xn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Xn.envMapIntensity.value=O.environmentIntensity),Fn&&(Ot.setValue(E,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&Km(Xn,so),ue&&Y.fog===!0&&re.refreshFogUniforms(Xn,ue),re.refreshMaterialUniforms(Xn,Y,q,ae,p.state.transmissionRenderTarget[S.id]),Fr.upload(E,sf(Xe),Xn,Oe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fr.upload(E,sf(Xe),Xn,Oe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ot.setValue(E,"center",B.center),Ot.setValue(E,"modelViewMatrix",B.modelViewMatrix),Ot.setValue(E,"normalMatrix",B.normalMatrix),Ot.setValue(E,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let _n=Y.uniformsGroups;for(let Rn=0,ch=_n.length;Rn<ch;Rn++){let _s=_n[Rn];rt.update(_s,Un),rt.bind(_s,Un)}}return Un}function Km(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Jm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,O,$){let Y=de.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),de.get(S.texture).__webglTexture=O,de.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let $=de.get(S);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0};let Zm=E.createFramebuffer();this.setRenderTarget=function(S,O=0,$=0){U=S,C=O,R=$;let Y=!0,B=null,ue=!1,Te=!1;if(S){let Re=de.get(S);if(Re.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(E.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)Oe.setupRenderTarget(S);else if(Re.__hasExternalTextures)Oe.rebindTextures(S,de.get(S.texture).__webglTexture,de.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(Re.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(S)}}let Ye=S.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Te=!0);let Je=de.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Je[O])?B=Je[O][$]:B=Je[O],ue=!0):S.samples>0&&Oe.useMultisampledRTT(S)===!1?B=de.get(S).__webglMultisampledFramebuffer:Array.isArray(Je)?B=Je[$]:B=Je,I.copy(S.viewport),z.copy(S.scissor),V=S.scissorTest}else I.copy(Pe).multiplyScalar(q).floor(),z.copy(D).multiplyScalar(q).floor(),V=k;if($!==0&&(B=Zm),oe.bindFramebuffer(E.FRAMEBUFFER,B)&&Y&&oe.drawBuffers(S,B),oe.viewport(I),oe.scissor(z),oe.setScissorTest(V),ue){let Re=de.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,$)}else if(Te){let Re=O;for(let Ye=0;Ye<S.textures.length;Ye++){let Je=de.get(S.textures[Ye]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ye,Je.__webglTexture,$,Re)}}else if(S!==null&&$!==0){let Re=de.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Re.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(S,O,$,Y,B,ue,Te,De=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=de.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){oe.bindFramebuffer(E.FRAMEBUFFER,Re);try{let Ye=S.textures[De],Je=Ye.format,We=Ye.type;if(!le.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&$>=0&&$<=S.height-B&&(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(O,$,Y,B,He.convert(Je),He.convert(We),ue))}finally{let Ye=U!==null?de.get(U).__webglFramebuffer:null;oe.bindFramebuffer(E.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(S,O,$,Y,B,ue,Te,De=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=de.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re)if(O>=0&&O<=S.width-Y&&$>=0&&$<=S.height-B){oe.bindFramebuffer(E.FRAMEBUFFER,Re);let Ye=S.textures[De],Je=Ye.format,We=Ye.type;if(!le.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ut),E.bufferData(E.PIXEL_PACK_BUFFER,ue.byteLength,E.STREAM_READ),S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(O,$,Y,B,He.convert(Je),He.convert(We),0);let wt=U!==null?de.get(U).__webglFramebuffer:null;oe.bindFramebuffer(E.FRAMEBUFFER,wt);let Vt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Ep(E,Vt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ut),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ue),E.deleteBuffer(ut),E.deleteSync(Vt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,$=0){let Y=Math.pow(2,-$),B=Math.floor(S.image.width*Y),ue=Math.floor(S.image.height*Y),Te=O!==null?O.x:0,De=O!==null?O.y:0;Oe.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,$,0,0,Te,De,B,ue),oe.unbindTexture()};let Qm=E.createFramebuffer(),e0=E.createFramebuffer();this.copyTextureToTexture=function(S,O,$=null,Y=null,B=0,ue=null){ue===null&&(B!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Te,De,Re,Ye,Je,We,ut,wt,Vt,Lt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if($!==null)Te=$.max.x-$.min.x,De=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,Je=$.min.y,We=$.isBox3?$.min.z:0;else{let $n=Math.pow(2,-B);Te=Math.floor(Lt.width*$n),De=Math.floor(Lt.height*$n),S.isDataArrayTexture?Re=Lt.depth:S.isData3DTexture?Re=Math.floor(Lt.depth*$n):Re=1,Ye=0,Je=0,We=0}Y!==null?(ut=Y.x,wt=Y.y,Vt=Y.z):(ut=0,wt=0,Vt=0);let Ct=He.convert(O.format),Xe=He.convert(O.type),Nt;O.isData3DTexture?(Oe.setTexture3D(O,0),Nt=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Oe.setTexture2DArray(O,0),Nt=E.TEXTURE_2D_ARRAY):(Oe.setTexture2D(O,0),Nt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let xt=E.getParameter(E.UNPACK_ROW_LENGTH),Un=E.getParameter(E.UNPACK_IMAGE_HEIGHT),nr=E.getParameter(E.UNPACK_SKIP_PIXELS),Fn=E.getParameter(E.UNPACK_SKIP_ROWS),so=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Lt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Lt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),E.pixelStorei(E.UNPACK_SKIP_ROWS,Je),E.pixelStorei(E.UNPACK_SKIP_IMAGES,We);let Ot=S.isDataArrayTexture||S.isData3DTexture,Xn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let $n=de.get(S),_n=de.get(O),Rn=de.get($n.__renderTarget),ch=de.get(_n.__renderTarget);oe.bindFramebuffer(E.READ_FRAMEBUFFER,Rn.__webglFramebuffer),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,ch.__webglFramebuffer);for(let _s=0;_s<Re;_s++)Ot&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(S).__webglTexture,B,We+_s),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,de.get(O).__webglTexture,ue,Vt+_s)),E.blitFramebuffer(Ye,Je,Te,De,ut,wt,Te,De,E.DEPTH_BUFFER_BIT,E.NEAREST);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||de.has(S)){let $n=de.get(S),_n=de.get(O);oe.bindFramebuffer(E.READ_FRAMEBUFFER,Qm),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,e0);for(let Rn=0;Rn<Re;Rn++)Ot?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$n.__webglTexture,B,We+Rn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$n.__webglTexture,B),Xn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_n.__webglTexture,ue,Vt+Rn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_n.__webglTexture,ue),B!==0?E.blitFramebuffer(Ye,Je,Te,De,ut,wt,Te,De,E.COLOR_BUFFER_BIT,E.NEAREST):Xn?E.copyTexSubImage3D(Nt,ue,ut,wt,Vt+Rn,Ye,Je,Te,De):E.copyTexSubImage2D(Nt,ue,ut,wt,Ye,Je,Te,De);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Xn?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(Nt,ue,ut,wt,Vt,Te,De,Re,Ct,Xe,Lt.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Nt,ue,ut,wt,Vt,Te,De,Re,Ct,Lt.data):E.texSubImage3D(Nt,ue,ut,wt,Vt,Te,De,Re,Ct,Xe,Lt):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ue,ut,wt,Te,De,Ct,Xe,Lt.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ue,ut,wt,Lt.width,Lt.height,Ct,Lt.data):E.texSubImage2D(E.TEXTURE_2D,ue,ut,wt,Te,De,Ct,Xe,Lt);E.pixelStorei(E.UNPACK_ROW_LENGTH,xt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Un),E.pixelStorei(E.UNPACK_SKIP_PIXELS,nr),E.pixelStorei(E.UNPACK_SKIP_ROWS,Fn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,so),ue===0&&O.generateMipmaps&&E.generateMipmap(Nt),oe.unbindTexture()},this.initRenderTarget=function(S){de.get(S).__webglFramebuffer===void 0&&Oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Oe.setTextureCube(S,0):S.isData3DTexture?Oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Oe.setTexture2DArray(S,0):Oe.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){C=0,R=0,U=null,oe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Hn=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float sst(float a,float b,float x){return smoothstep(a,b,x);}
float bell(float x,float c,float w){float d=(x-c)/w;return exp(-d*d);}
`,im=`
 {float fr=uRimK*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 outgoingLight+=diffuseColor.rgb*fr*(uRimA*saturate(-wn.x*.7+.35)+uRimB*saturate(wn.x*.7+.35))+fr*fr*(uRimA+uRimB)*.03;
 outgoingLight+=uFlash*(fr*.9+.12);}
`,Ws={uRimA:{value:null},uRimB:{value:null}};var Pu=["#f0c6a8","#dba47c","#c08153","#94603d","#6f4730","#4b3022","#34231c"].map(i=>new Ce(i)),ml=i=>{let e=Math.min(.9999,Math.max(0,i))*(Pu.length-1),t=e|0;return Pu[t].clone().lerp(Pu[t+1],e-t)},sm=`precision highp float;varying vec3 vP,vN;varying vec2 vU;varying float vHead;
uniform float uMode,uTone,uBrow,uBeard,uHairLo,uHairHi,uHairDen,uFem,uScar,uSlit,uAnk,uHand,uKnee,uTatA,uTatL,uTatC,uTatB,uLine;uniform vec3 uSkin,uHair,uAnkC,uAnkC2,uHandC,uHandC2,uKneeC;
uniform vec3 jE,jW,jK,jKn,jA,jT,jS,jH;uniform float hS,uHT;uniform vec3 jHd;
${Hn}
float band(float t,float n,float w){float f=fract(t*n);return sst(0.,.12,f)*sst(w+.12,w,f);}
float tat(vec3 p,float t,float a,float k){ // t along limb, a angle
 float v=0.;if(k<1.5){v=max(band(t,7.,.35)*step(.3,fract(a*3.+floor(t*7.)*.5)),band(t+.03,3.5,.12));v=max(v,sst(.09,.05,abs(abs(fract(a*4.)-.5)-abs(fract(t*9.)-.5)))*.95);}
 else if(k<2.5){vec2 q=vec2(a*6.,t*12.);vec2 f=abs(fract(q)-.5);v=sst(.07,.03,abs(f.x+f.y-.34));v=max(v,sst(.1,.06,length(f)));v=max(v,sst(.03,.015,abs(f.x-f.y)));}
 else{float n=fbm(p*17.);v=sst(.045,.015,abs(n-.47))+sst(.6,.64,n)*.8;}
 return clamp(v,0.,1.);}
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
  col=mix(col,col*vec3(1.12,.86,.82),(bell(u,.872,.02)*bell(dv,.045,.028)+bell(u,.868,.012)*bell(dv,.0,.012))*.45);
  float lx=dv/.0232,mc=.909;float up=.0082*sqrt(max(0.,1.-lx*lx))*(1.-.22*bell(dv,0.,.0035)+.1*bell(dv,.006,.004)),lo=.0088*sqrt(max(0.,1.-lx*lx));
  float lp=u<mc?sst(up+.0012,up-.0006,mc-u):sst(lo+.0012,lo-.0008,u-mc);lp*=step(lx,1.);
  vec3 lc=mix(col*vec3(1.05,.62,.58),vec3(.55,.2,.18),.18+.12*(1.-uTone))*mix(1.,.72,step(u,mc)*(.3+uTone*.7));lc=mix(lc,vec3(.5,.07,.08),uFem*.35);
  col=mix(col,lc,lp*.8);ro=mix(ro,.34,lp);h-=lp*pow(abs(sin(dv*2600.+vn(p*300.)*2.)),3.)*.7;col=mix(col,vec3(.03,.008,.008),sst(.0012,.0,abs(u-mc))*step(lx,.97)*.8);
  float ns=length(vec2((u-.8775)/.0035,(dv-.0085)/.004));col=mix(col,vec3(.02,.008,.006),sst(1.1,.5,ns)*.85);
  float po=pow(vn(p*820.),3.)*(bell(dv,.0,.05));h-=po*1.3;
  // brows
  float bt=(dv-.0125)/.041,bu=.8235-.0032*sin(clamp(bt,0.,1.)*2.6)+.0062*bt*bt*bt,bw=mix(.0052,.0022,clamp(bt,0.,1.))*uBrow;
  float hr=vn(vec3(u*1500.+dv*900.,dv*330.,3.));float br=sst(bw,bw*.35,abs(u-bu)+hr*.0016)*sst(-.04,.05,bt)*sst(1.02,.92,bt);
  if(uSlit>.5&&vU.y>.4833)br*=1.-sst(.0016,.0009,abs(dv-.043));
  col=mix(col,uHair*.35,br*(.8+.2*hr));h+=br*hr*2.2;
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
  float grain=vn(p*vec3(1500.,1100.,1500.));float den=in_*fade*uHairDen*ear;float st=clamp(den*(.62+.6*grain),0.,1.);
  col=mix(col,uHair*(.45+.35*grain),st);h+=st*grain*1.6;ro=mix(ro,.78,st);
  float bz=sst(.46,.34,q.y)*sst(.05,.25,q.z);float jaw=max(sst(.918,.93,u),sst(.075,.1,dv)*sst(.868,.885,u))*bz;float side=sst(.09,.115,dv)*sst(.84,.86,u)*sst(.42,.36,q.y)*step(0.,q.z);
  float mus=bell(u,.8935,.0055)*sst(.034,.022,dv)*sst(.0015,.005,dv);float goat=sst(.921,.927,u)*sst(.03,.02,dv)*sst(.965,.95,u);float ch=bell(dv,.0285,.005)*sst(.89,.9,u)*sst(.935,.925,u);
  float bd=uBeard<.5?0.:uBeard<1.5?max(max(jaw,side),mus)*.45:uBeard<2.5?max(max(goat,mus),ch):max(max(jaw,side),max(mus,ch));
  bd*=face*sst(-.02,.08,q.y+q.z*.35);float gb=vn(p*vec3(1300.,900.,1300.));bd=clamp(bd*(.5+.75*gb),0.,1.);col=mix(col,uHair*(.5+.3*gb),bd*.92);h+=bd*gb*2.;ro=mix(ro,.7,bd);}
 // ---- tattoos
 float an=atan(p.z-mix(jS.z,jW.z,tu*.5),ap.x)/6.283;float ink=0.;
 if(uTatA>.5&&(uTatL>=0.))ink=max(ink,tat(p,tu*.55+tf*.0,an,uTatA)*onArm*sst(.12,.16,tu)*sst(.97,.93,tu)*step(0.,p.x));
 if(uTatA>.5)ink=max(ink,tat(p,tf*.5+.3,an,uTatA)*onArm*sst(.05,.09,tf)*sst(.8,.76,tf)*step(1.,tu)*step(0.,p.x));
 if(uTatL>.5)ink=max(ink,tat(p,tl*.6,atan(p.z,ap.x-jKn.x)/6.283,uTatL)*onLeg*sst(.12,.16,tl)*sst(.72,.68,tl)*step(p.x,0.));
 if(uTatC>.5){vec2 c=vec2(p.x,p.y-(jS.y-.075*s))/s;float reg=step(.1,n.z)*step(length(c*vec2(.62,1.25)),.085)*(1.-onArm)*(1.-face);ink=max(ink,tat(p,c.y*6.+.5,c.x*5.,uTatC)*reg);}
 if(uTatB>.5){vec2 c=vec2(p.x,p.y-(jS.y-.16*s))/s;float reg=step(n.z,-.1)*step(abs(c.x)*1.1+abs(c.y)*.8,.15)*(1.-onArm)*(1.-face);ink=max(ink,tat(p,c.y*5.+.5,c.x*4.,uTatB)*reg);}
 col=mix(col,vec3(.018,.024,.03)+col*.12,ink*.82);
 // ---- wraps: hands, ankles, knee sleeves
 vec3 wc;float wm=0.;
 if(uHand>.5&&isH>.5){float e=sst(.70,.715,tf);float fing=sst(1.32,1.28,th);if(uHand>1.5)fing=sst(1.75,1.7,th);wm=e*fing;vec3 fd=normalize(fa),rv=ap-jE-fd*dot(ap-jE,fd),fu=normalize(cross(fd,vec3(0.,0.,1.)));float t=tf*13.+atan(dot(rv,cross(fd,fu)),dot(rv,fu))/6.283*(th>.45?0.:1.);float b=fract(t);float ridge=sst(0.,.16,b)*sst(1.,.9,b);wc=uHandC*(.62+.38*ridge)*(.86+.2*vn(p*1400.));if(tf>.7&&tf<.735)wc=uHandC2;col=mix(col,wc,wm);h=mix(h,ridge*2.2+vn(p*1500.)*.7,wm);ro=mix(ro,.86,wm);}
 if(uAnk>.5){float e=onLeg*sst(.665,.675,tl);float toe=sst(jT.z-.012*s,jT.z-.02*s,p.z);float heel=1.-sst(.034*s,.03*s,length(vec2(p.z-(jA.z-.062*s),(ap.y-.018*s))))*1.;wm=e*toe*heel;float b=fract((ap.y*1.3-p.z*.9)/s*24.);float ridge=sst(0.,.12,b)*sst(1.,.92,b);wc=uAnkC*(.7+.3*ridge)*(.85+.2*vn(p*1300.));if(tl<.7)wc=uAnkC2;col=mix(col,wc,wm);h=mix(h,ridge*1.8+vn(p*1500.)*.7,wm);ro=mix(ro,.88,wm);}
 if(uKnee>.5){wm=onLeg*sst(-.27,-.255,tl)*sst(.24,.225,tl);wc=uKneeC*(.8+.2*vn(p*1400.));if(abs(tl+.245)<.018||abs(tl-.215)<.018)wc*=1.5;col=mix(col,wc,wm);h=mix(h,vn(p*1500.)*.8+sin(tl*180.)*.3,wm);ro=mix(ro,.85,wm);}
 if(uMode<.5)gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),ro);else gl_FragColor=vec4(vec3(clamp(.45+h*.07,0.,1.)),1.);
}`,rm="varying vec3 vP,vN;varying vec2 vU;varying float vHead;attribute float aHead;uniform vec2 uOff;void main(){vP=position;vN=normal;vU=uv;vHead=aHead;gl_Position=vec4((uv+uOff)*2.-1.,0.,1.);}";Ws.uRimA.value=new Ce(.5,.8,1.5);Ws.uRimB.value=new Ce(1.6,1,.5);var Ai=null,st={},Br,yl,hn,zr;async function om(i="body.bin"){let e;if(/claude/.test(location.hostname)){let a=await(await fetch("body.json")).json();e=Uint8Array.from(atob(a[0].b),c=>c.charCodeAt(0)).buffer}else e=await(await fetch(i)).arrayBuffer();let t=new Uint8Array(e);t[0]==31&&t[1]==139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=new DataView(e).getUint32(0,!0);Ai=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));let s={Int16Array,Uint16Array,Uint8Array,Float32Array};for(let a in Ai.bufs){let c=Ai.bufs[a];st[a]=new s[c.t](e,4+n+c.o,c.n)}hn=Ai.nv,zr=Ai.nj;let r=st["body.vi"],o=st["body.ix"];Br=Array.from({length:hn},()=>new Set);for(let a of["body","tights"]){let c=st[a+".vi"],l=st[a+".ix"];for(let h=0;h<l.length;h+=3)for(let u=0;u<3;u++){let d=c[l[h+u]],f=c[l[h+(u+1)%3]];Br[d].add(f),Br[f].add(d)}}Br=Br.map(a=>Uint16Array.from(a)),yl=new Float32Array(hn);for(let a=0;a<13380;a++){let c=0;for(let l=0;l<4;l++){let h=st.sj[a*4+l],u=st.sw[a*4+l]/255;[5,11,17,21,22,26,27].includes(h)||(c+=u*(h==4?.5:1))}yl[a]=c}}var qs=(i,e,t)=>{if(!t)return;let n=st["d:"+e],s=Ai.bufs["d:"+e].s*t;for(let r=0;r<i.length;r++)i[r]+=n[r]*s},gl=(i,e,t)=>{if(!t)return;let n=st["i:"+e],s=st["s:"+e],r=Ai.bufs["s:"+e].s*t;for(let o=0;o<n.length;o++)for(let a=0;a<3;a++)i[n[o]*3+a]+=s[o*3+a]*r};function Iu(i,e,t,n,s=.5){let r=i,o=new Float32Array(i);for(let a=0;a<e;a++){for(let c=t;c<n;c++){let l=Br[c];if(!l.length)continue;let h=0,u=0,d=0;for(let g of l)h+=r[g*3],u+=r[g*3+1],d+=r[g*3+2];let f=s/l.length;o[c*3]=r[c*3]*(1-s)+h*f,o[c*3+1]=r[c*3+1]*(1-s)+u*f,o[c*3+2]=r[c*3+2]*(1-s)+d*f}r=r==i?new Float32Array(o):(r.set(o),r)}return o}var y_=["noseW","noseL","noseB","lips","mouthW","jaw","chin","chinH","cheek","brow","headW","square","smile"];function __(i){let e=i.g||"m",t=new Float32Array((hn+zr)*3),n=i.race||{af:1,as:0,ca:0},s=n.af+n.as+n.ca||1;qs(t,e+"Base",1),qs(t,e+"Af",n.af/s),qs(t,e+"As",n.as/s),qs(t,e+"Ca",n.ca/s),qs(t,e+"Mus",i.mus),qs(t,e+"Heavy",Math.max(0,i.wt)),qs(t,e+"Lean",Math.max(0,-i.wt));for(let h of y_){let u=i.face?.[h]||0;u>0?gl(t,h+"+",u):u<0&&gl(t,h+"-",-u)}gl(t,"waist-",.25),gl(t,"fist",1);let r=9;for(let h=0;h<13380;h++)r=Math.min(r,t[h*3+1]);{let h=[0,1,2].map(u=>t[(hn+5)*3+u]);for(let u=0;u<hn+zr;u++){let d=u==hn+zr-1?1:0;if(u<hn)for(let f=0;f<4;f++)st.sj[u*4+f]==5&&(d+=st.sw[u*4+f]/255);if(d)for(let f=0;f<3;f++)t[u*3+f]+=(t[u*3+f]-h[f])*.06*d}}let o=t[(hn+zr-1)*3+1],a=i.ht/(o-r);for(let h=0;h<t.length;h+=3)t[h]*=a,t[h+1]=(t[h+1]-r)*a,t[h+2]*=a;let c=(i.def??.6)*1.5,l=Iu(t,5,0,13380);for(let h=0;h<13380;h++)if(yl[h])for(let u=0;u<3;u++)t[h*3+u]+=(t[h*3+u]-l[h*3+u])*c*yl[h];return t}function qo(i,e,t){let n=new Float32Array(hn*3);for(let s=0;s<t.length;s+=3){let r=e[t[s]]*3,o=e[t[s+1]]*3,a=e[t[s+2]]*3,c=i[o]-i[r],l=i[o+1]-i[r+1],h=i[o+2]-i[r+2],u=i[a]-i[r],d=i[a+1]-i[r+1],f=i[a+2]-i[r+2],g=l*f-h*d,v=h*u-c*f,m=c*d-l*u;for(let p of[r,o,a])n[p]+=g,n[p+1]+=v,n[p+2]+=m}for(let s=0;s<n.length;s+=3){let r=Math.hypot(n[s],n[s+1],n[s+2])||1;n[s]/=r,n[s+1]/=r,n[s+2]/=r}return n}var vl=(i,e,t)=>{let n=new i.constructor(e.length*t);for(let s=0;s<e.length;s++)for(let r=0;r<t;r++)n[s*t+r]=i[e[s]*t+r];return n};function xl(i,e,t,n){let s=new Tt,r=st[t+".vi"];return s.setAttribute("position",new At(vl(i,r,3),3)),s.setAttribute("normal",new At(vl(e,r,3),3)),s.setAttribute("uv",new At(st[t+".uv"],2)),s.setAttribute("skinIndex",new At(vl(st.sj,r,4),4)),s.setAttribute("skinWeight",new At(vl(st.sw,r,4),4,!0)),s.setIndex(new At(n||st[t+".ix"],1)),s}var Xt=i=>new Ce(i);var Ri={hair:["bald","buzz","twists","locs","afro","cornrows","mohawk","curls","ponytail"],beard:["none","stubble","goatee","full"],tat:["none","tribal","geometric","smoke"],top:["none","tank","rash","bra"],hands:["wraps","gloves","mma"],ankles:["none","wraps","shins"],style:["muay","kick","box"]};function b_(i,e,t,n,s,r){let o=t.g=="f"?1:0,a=t.hair||{},c=a.style||"twists",l={bald:[0,.001,0],buzz:[0,.14,.85],twists:[.05,.34,1],locs:[0,.12,1],afro:[0,.2,1],cornrows:[0,.1,.75],mohawk:[.12,.4,.6],curls:[.04,.32,1],ponytail:[0,.03,1]}[c],h=a.fade??1,u=w=>({value:w}),d=w=>{let C=s(w).clone();return C.x=Math.abs(C.x),C},f={uMode:u(0),uTone:u(t.tone),uSkin:u(ml(t.tone)),uHair:u(Xt(a.color||"#0d0a09")),uBrow:u(t.browT??1),uBeard:u(Ri.beard.indexOf(t.beard||"none")),uHairLo:u(l[0]*h),uHairHi:u(l[1]*h+.002),uHairDen:u(l[2]),uFem:u(o),uScar:u(t.scar||0),uSlit:u(t.slit?1:0),uAnk:u(t.ankles=="none"||!t.ankles?0:1),uAnkC:u(Xt(t.ankC||"#e8e4da")),uAnkC2:u(Xt(t.ankC2||t.ankC||"#e8e4da")),uHand:u(t.hands=="wraps"?1:t.hands=="mma"?2:0),uHandC:u(Xt(t.handC||"#f0c02a")),uHandC2:u(Xt(t.handC2||t.handC||"#f0c02a")),uKnee:u(t.knee?1:0),uKneeC:u(Xt(t.kneeC||"#15171b")),uTatA:u(Ri.tat.indexOf(t.tatA||"none")),uTatL:u(Ri.tat.indexOf(t.tatL||"none")),uTatC:u(Ri.tat.indexOf(t.tatC||"none")),uTatB:u(Ri.tat.indexOf(t.tatB||"none")),uLine:u((t.def??.6)*(o?.55:1)*Math.max(0,1-Math.max(0,t.wt)*.9)*(.35+.65*t.mus)),jS:u(d(7)),jE:u(d(9)),jW:u(d(11)),jK:u(d(28)),jKn:u(d(20)),jA:u(d(21)),jT:u(d(22)),jH:u(s(0)),hS:u(t.ht/1.8),jHd:u(s(5)),uHT:u(s(36).y-s(5).y),uOff:u(new ze)},g=new _t({uniforms:f,vertexShader:rm,fragmentShader:sm,side:Gt,depthTest:!1,depthWrite:!1}),v=new $e(e,g);v.frustumCulled=!1;let m=new Ps;m.add(v);let p=new Rs,_=i.getRenderTarget(),T=i.autoClear,x=[0,1].map(w=>{let C=new qt(r,r,{generateMipmaps:!0,minFilter:Ei,depthBuffer:!1,anisotropy:4});w||(C.texture.colorSpace=pi),f.uMode.value=w,i.setRenderTarget(C),i.autoClear=!1,i.setClearColor(w?7566195:f.uSkin.value.getHex(),1),i.clear();for(let[R,U]of[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[0,0]])f.uOff.value.set(R/r,U/r),i.render(m,p);return C});return i.setRenderTarget(_),i.autoClear=T,g.dispose(),x}var S_=`#include <skinning_vertex>
`;function Xo(i,e,{vh:t="",vb:n="",fh:s="",color:r="",normal:o="",rough:a="",end:c="",metal:l="",rk:h=1}){return i.onBeforeCompile=u=>{Object.assign(u.uniforms,e,Ws),u.uniforms.uRimK={value:h},u.vertexShader=`varying vec3 vRest;varying vec3 vRN;
`+t+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;vRN=normal;`).replace("#include <skinning_vertex>",S_+n),u.fragmentShader=`varying vec3 vRest;varying vec3 vRN;uniform vec3 uRimA,uRimB,uFlash;uniform float uRimK;
`+Hn+s+`
vec3 bumpH(vec3 sp,vec3 N,float h,float k){vec2 d=vec2(dFdx(h),dFdy(h))*k;vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,N),r2=cross(N,a);float t=dot(a,r1)*(gl_FrontFacing?1.:-1.);vec3 g=sign(t)*(d.x*r1+d.y*r2);return normalize(abs(t)*N-g);}
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+a).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+l).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <opaque_fragment>",im+c+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.length+"|"+n.length+"|"+s.length+"|"+r.length+"|"+o.length+"|"+a.length,i}var M_={uT:{value:0}},ku=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.b=[],this.s=[],this.i=[]}tube(e,t,n,s,r,o,a=0,c=null){let l=this.p.length/3,h=e.length,u=new F,d=new F,f=new F,g=new F,v=Math.abs(e[h-1].y-e[0].y)>.9*e[0].distanceTo(e[h-1])?new F(1,0,.1):new F(0,1,0),m=Xt(s);for(let p=0;p<h;p++){d.subVectors(e[Math.min(h-1,p+1)],e[Math.max(0,p-1)]).normalize(),f.crossVectors(v,d).normalize(),g.crossVectors(d,f),v.copy(g);let _=typeof t=="function"?t(p/(h-1)):t;for(let T=0;T<=n;T++){let x=T/n*6.2832;u.copy(f).multiplyScalar(Math.cos(x)).addScaledVector(g,Math.sin(x)),this.p.push(e[p].x+u.x*_,e[p].y+u.y*_,e[p].z+u.z*_),this.n.push(u.x,u.y,u.z);let w=c?c(p/(h-1),T/n):1;this.c.push(m.r*w,m.g*w,m.b*w),this.m.push(...r),this.b.push(o),this.s.push(a*(p/(h-1))**1.5)}if(p)for(let T=0;T<n;T++){let x=l+(p-1)*(n+1)+T,w=x+n+1;this.i.push(x,w,x+1,w,w+1,x+1)}}}ball(e,t,n,s,r,o=[1,1,1],a=0){let c=new Jn(1,14,10),l=this.p.length/3,h=c.attributes.position,u=Xt(n);for(let d=0;d<h.count;d++){this.p.push(e.x+h.getX(d)*t*o[0],e.y+h.getY(d)*t*o[1],e.z+h.getZ(d)*t*o[2]);let f=new F(h.getX(d)/o[0],h.getY(d)/o[1],h.getZ(d)/o[2]).normalize();this.n.push(f.x,f.y,f.z),this.c.push(u.r,u.g,u.b),this.m.push(...s),this.b.push(r),this.s.push(a)}for(let d of c.index.array)this.i.push(l+d)}raw(e,t,n,s,r,o,a){let c=this.p.length/3,l=new Tt;l.setAttribute("position",new Qe(e,3)),l.setIndex([...t]),l.computeVertexNormals();let h=l.attributes.normal.array,u=o?-1:1;for(let d=0;d<e.length;d+=3){this.p.push(e[d],e[d+1],e[d+2]),this.n.push(h[d]*u,h[d+1]*u,h[d+2]*u);let[f,g]=a(d/3);this.c.push(f.r,f.g,f.b),this.m.push(...g),this.b.push(r),this.s.push(0)}for(let d=0;d<t.length;d+=3)o?this.i.push(c+t[d],c+t[d+2],c+t[d+1]):this.i.push(c+t[d],c+t[d+1],c+t[d+2])}geo(){let e=new Tt,t=this.b.length,n=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++)n[o*4]=this.b[o],s[o*4]=1;let r=(o,a,c)=>e.setAttribute(o,new Qe(a,c));return r("position",this.p,3),r("normal",this.n,3),r("color",this.c,3),r("aMat",this.m,3),r("aSway",this.s,1),e.setAttribute("skinIndex",new At(n,4)),e.setAttribute("skinWeight",new At(s,4)),e.setIndex(this.i),e}},T_=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296),nt=(i,e,t)=>new F(i,e,t),Vr=class{constructor(e,t,{size:n=2048}={}){this.rd=e,this.size=n,this.group=new an,this.bones=Ai.bones.map(()=>{let s=new Mr;return s.matrixAutoUpdate=!1,s}),this.parent=Ai.bones.map(s=>s.p),this.u={uBruise:{value:0},uSweat:{value:.35},uHideH:{value:0},uHem:{value:new Mt},uTop:{value:new Mt},jW:{value:nt()},jWd:{value:nt()},uCut:{value:0},uSway:{value:nt()},uFlash:{value:new Ce(0,0,0)},...M_},this.set(t)}dispose(){this.group.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),this.rts?.forEach(e=>e.dispose()),this.group.clear(),this.tex?.dispose()}set(e){this.dispose(),this.cfg=e;let t=this.P=__(e),n=this.N=qo(t,st["body.vi"],st["body.ix"]),s=e.ht/1.8,r=x=>nt(t[(hn+x)*3],t[(hn+x)*3+1],t[(hn+x)*3+2]);this.J=Array.from({length:zr},(x,w)=>r(w));let o=this.J;this.skel=new Ao(this.bones,o.slice(0,28).map(x=>new at().makeTranslation(-x.x,-x.y,-x.z))),this.skel.calculateInverses=()=>{},this.bones.forEach((x,w)=>x.matrixWorld.makeTranslation(o[w].x,o[w].y,o[w].z));let a=(x,w,C=!0)=>{let R=new Eo(x,w);return R.bind(this.skel,new at),R.frustumCulled=!1,R.castShadow=C,R.receiveShadow=!0,this.group.add(R),R},c=xl(t,n,"body"),l=st["body.vi"],h=new Float32Array(l.length);for(let x=0;x<l.length;x++)for(let w=0;w<4;w++)st.sj[l[x]*4+w]==5&&(h[x]+=st.sw[l[x]*4+w]/255);c.setAttribute("aHead",new At(h,1)),this.rts=b_(this.rd,c,e,o,r,this.size);let u=e.top||"none",d=this.u,f=o[11],g=o[28];d.jW.value.set(Math.abs(f.x),f.y,f.z),d.jWd.value.set(Math.abs(g.x-f.x),g.y-f.y,g.z-f.z).normalize(),d.uHideH.value=e.hands=="gloves"?1:0;let v=o[0].y+.052*s,m=o[18].y-.075*s,p={muay:.1,box:.21,long:.3,brief:.03}[e.shorts||"muay"]*s,_=m-p;this.waist=v,d.uHem.value.set(_,v,m,o[18].x),d.uTop.value.set(Ri.top.indexOf(u),o[7].y,o[7].x,s),this.skin=Xo(new Bn({map:this.rts[0].texture,bumpMap:this.rts[1].texture,bumpScale:2.6,roughness:1,envMapIntensity:.75}),d,{fh:`uniform float uBruise,uSweat,uHideH;uniform vec4 uHem,uTop;uniform vec3 jW,jWd;
`,color:`{vec3 a=vec3(abs(vRest.x),vRest.yz);if(uHideH>.5&&dot(a-jW,jWd)>-.03*uTop.w&&a.x>uTop.z&&vRest.y>uHem.z)discard;
    if(vRest.y>uHem.x+.026*uTop.w+.05*uTop.w*exp(-pow(vRest.z/(.05*uTop.w),2.))&&vRest.y<uHem.y-.012*uTop.w&&a.x<uTop.z*1.55&&a.x<.33*uTop.w)discard;
    if(uTop.x>.5){float s=uTop.w;vec3 b=a/s;float sy=uTop.y/s,sx=uTop.z/s;float e;if(uTop.x>1.5&&uTop.x<2.5)e=min(min(b.y-(uHem.y/s-.045),(sy+.075)-b.y),length(vRest/s-vec3(sign(vRest.x)*jW.x,jW.y,jW.z)/s)-.03);
     else{e=min(length(vec2(b.x,(b.y-(sy+.085))*(vRest.z>0.?.62:1.25)))-(vRest.z>0.?.092:.088),length(vec2(b.x-(sx+.045),(b.y-sy)*.62))-.125);e=min(e,uTop.x>2.5?b.y-(sy-.235):b.y-(uHem.y/s-.045));}
     if(e>.005&&vRest.y<uTop.y+.1*s&&(a.x<sx*s*1.02||uTop.x==2.))discard;}
    vec4 tx=texture2D(map,vMapUv);diffuseColor.rgb=pow(tx.rgb,vec3(2.2));
    float dv=abs(vMapUv.y-.4833);float hf=step(.62,vMapUv.x);float bz=hf*(bell(vMapUv.x,.858,.016)*bell(vMapUv.y,.535,.022)+bell(vMapUv.x,.83,.01)*bell(vMapUv.y,.44,.018)*.8+bell(vMapUv.x,.905,.02)*bell(vMapUv.y,.505,.012)*.7);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,.5,.55)+vec3(.05,.0,.012),clamp(bz*uBruise*1.3,0.,.9));}`,rough:"{float dr=vn(vRest*vec3(240.,150.,240.));roughnessFactor=texture2D(map,vMapUv).a-uSweat*(.12+.2*smoothstep(.35,.8,fbm(vRest*vec3(26.,11.,26.))))-uSweat*.22*smoothstep(.74,.86,dr);roughnessFactor=clamp(roughnessFactor,.2,1.);}",end:"{float sss=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.);outgoingLight+=diffuseColor.rgb*vec3(.55,.16,.08)*sss*.12;}"}),this.mesh=a(c,this.skin);let T=Xt(e.eye||"#3a2414");for(let x of["eyeL","eyeR"]){let w=xl(t,qo(t,st[x+".vi"],st[x+".ix"]),x);w.computeBoundingSphere();let C=w.boundingSphere,R=-9,U=0,b=0,M=w.attributes.position;w.computeBoundingBox();let I=w.boundingBox,z=I.getCenter(nt());for(let V=0;V<M.count*4;V++)w.attributes.skinIndex.array[V]=V%4?0:5;for(let V=0;V<M.count*4;V++)w.attributes.skinWeight.array[V]=V%4?0:255;a(w,Xo(new Bn({roughness:.08,envMapIntensity:1.3}),{...d,uC:{value:z},uIris:{value:T},uER:{value:(I.max.y-I.min.y)/2}},{fh:`uniform vec3 uC,uIris;uniform float uER;
`,color:"{vec2 q=(vRest-uC).xy/uER;q.y+=.04;float r=length(q);float a=atan(q.y,q.x);vec3 w=vec3(.5,.45,.42)*(1.-.35*sst(.5,1.,r));vec3 ir=uIris*(.5+1.1*vn(vec3(a*14.,r*6.,1.)))*(.6+.6*sst(.1,.4,r));ir*=1.-.8*sst(.42,.52,r);w=mix(ir,w,sst(.49,.54,r));w=mix(vec3(.004),w,sst(.2,.23,r));diffuseColor.rgb=w*(.45+.55*sst(.55,-.1,q.y));}"}),!1)}return this.cloth(e,a,s,_,v,m,u),this.gear(e,a,s),this}decal(e){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d");n.clearRect(0,0,512,256),n.textAlign="center",n.textBaseline="middle",n.fillStyle=e.shText2||"#fff",n.font='italic 900 86px "Barlow Condensed",sans-serif';let s=(e.nick||"FADE").toUpperCase().slice(0,12),r=n.measureText(s).width;n.setTransform(Math.min(1,470/r),0,0,1,256,66),n.fillText(s,0,0),n.setTransform(1,0,0,1,0,0);let o=e.pattern||"none";if(n.save(),n.beginPath(),n.rect(0,128,512,128),n.clip(),o!="none")for(let a=0;a<9;a++){if(n.globalAlpha=1,n.beginPath(),o=="flames"){let c=a*64;n.moveTo(c,256),n.quadraticCurveTo(c+6,190,c+34,140),n.quadraticCurveTo(c+30,200,c+64,256)}else if(o=="bolts"){let c=a*64+8;n.moveTo(c+30,134),n.lineTo(c,200),n.lineTo(c+20,200),n.lineTo(c+8,250),n.lineTo(c+46,184),n.lineTo(c+24,184),n.lineTo(c+42,134)}else if(o=="stars"){let c=a*64+30;for(let l=0;l<10;l++){let h=l%2?10:25,u=l*.628-1.57;n.lineTo(c+Math.cos(u)*h,192+Math.sin(u)*h)}}else o=="stripes"&&n.rect(a*64,128,26,128);n.fill()}return n.restore(),this.tex=new os(t),this.tex.anisotropy=4,this.tex}cloth(e,t,n,s,r,o,a){let c=this.P,l=this.J,h=13524,u=st["tights.ix"],d=st["tights.vi"],f=p=>{let _=0;for(let T=0;T<4;T++){let x=st.sj[p*4+T];(x>=7&&x<=11||x>=13&&x<=17)&&(_+=st.sw[p*4+T]/255)}return _},g=p=>{let _=[];for(let T=0;T<u.length;T+=3)[0,1,2].some(x=>p(d[u[T+x]]))&&_.push(u[T],u[T+1],u[T+2]);return new Uint16Array(_)},v=this.decal(e),m={...this.u,uM:{value:Xt(e.shC||"#1f5a35")},uTr:{value:Xt(e.shC2||"#f2c321")},uWb:{value:Xt(e.wbC||e.shC2||"#f2c321")},uDec:{value:v},uSt:{value:e.shorts=="muay"||!e.shorts?1:e.shorts=="brief"?2:0},uPat:{value:e.pattern&&e.pattern!="none"?1:0},uTopC:{value:Xt(e.topC||"#17191d")},uTopC2:{value:Xt(e.topC2||"#c4442f")}};{let p=Iu(c,7,h,hn,.55),_=new Float32Array(p);for(let R=h;R<hn;R++){let U=p[R*3],b=p[R*3+1],M=p[R*3+2],I=Math.max(0,(l[18].y+.06*n-b)/(l[18].y+.06*n-s)),z=Math.sign(U)||1,V=l[20],X=l[18],J=Math.min(1,Math.max(0,(X.y-b)/(X.y-V.y))),j=z*(X.x+(V.x-X.x)*J)*Math.min(1,I*1.4),ae=X.z+(V.z-X.z)*J+.012*n,q=U-j,me=M-ae,Se=Math.hypot(q,me)||1,Pe=Math.atan2(me,q),D=Math.sin(Pe*7+z*1.3+b*9)*.5+Math.sin(Pe*11-2)*.5,k=(.019+.03*Math.min(1.3,I)**1.2*(e.shorts=="brief"?.25:1)+D*.0065*I)*n,G=q*z<0?.62:1;_[R*3]=U+q/Se*k*G,_[R*3+2]=M+me/Se*k*(me<0?.9:1),_[R*3]*z<.002&&b<o-.01&&(_[R*3]=.002*z)}let T=g(R=>c[R*3+1]>s-.05*n&&c[R*3+1]<r+.05*n&&f(R)<.05),x=qo(_,d,T),w=xl(_,x,"tights",T),C=Xo(new Bn({roughness:.5,side:Gt,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),m,{vh:`uniform vec3 uSway;uniform vec4 uHem;uniform float uT;
`,vb:"{float t=clamp((uHem.z+.05-position.y)/(uHem.z+.05-uHem.x),0.,1.2);transformed+=(uSway*.9+vec3(sin(uT*9.+position.x*40.),0.,cos(uT*8.+position.x*31.))*.0016*(1.+length(uSway)*30.))*t*t;}",fh:`uniform vec4 uHem,uTop;uniform vec3 uM,uTr,uWb;uniform sampler2D uDec;uniform float uSt,uPat;float gH;
`,color:`{float s=uTop.w,y=vRest.y,ax=abs(vRest.x);float sideD=abs(vRest.z-.005);float outer=step(uHem.w,ax);float hem=uHem.x+(uSt==1.?.05*s*exp(-pow(sideD/(.036*s),2.))*outer:0.)+(uSt==2.?.09*s*sst(.05*s,.15*s,ax):0.);
     if(y<hem||y>uHem.y+.004*s)discard;float wb=sst(uHem.y-.062*s,uHem.y-.0605*s,y);float tr=1.-sst(.0125*s,.0135*s,y-hem);if(uSt==1.)tr=max(tr,(1.-sst(.0065*s,.0075*s,sideD-.0))*outer*step(y,uHem.y));else if(uSt<.5)tr=max(tr*.8,(1.-sst(.014*s,.0155*s,sideD))*outer);
     vec3 q=vRest/s;float an=atan(vRest.z,vRest.x);float w=fbm(vec3(q.x*16.,q.y*7.,q.z*16.));gH=w*.012+sin(an*16.+q.y*22.+w*7.)*.0011*(1.-wb);float fw=1.-sst(.35,1.2,max(fwidth(y/s)*155.,fwidth(q.x)*250.));gH*=fw;gH+=fw*wb*(abs(sin(an*42.))*.0035+abs(sin((y-uHem.y)/s*155.))*.0035);gH+=tr*.0015;
     vec3 c=mix(uM,uTr,tr);vec2 d=vec2(vRest.x/(.26*s)+.5,(y-(uHem.y-.056*s))/(.05*s));float fr=step(0.,vRest.z);
     if(uPat>.5&&fr>.5){vec2 e=vec2(vRest.x/(.5*s)+.5,(y-uHem.x-.013*s)/(.09*s));if(e.y>0.&&e.y<1.){float a=texture2D(uDec,vec2(e.x,e.y*.5)).a;c=mix(c,uTr,a*(1.-tr));}}
     c=mix(c,uWb*(.8+.2*abs(sin((y-uHem.y)/s*155.))),wb);if(fr>.5&&d.x>0.&&d.x<1.&&d.y>0.&&d.y<1.){float a=texture2D(uDec,vec2(d.x,.5+d.y*.5)).a;c=mix(c,dot(uWb,vec3(.33))>.35?vec3(.015):vec3(.85),a*.92);}
     diffuseColor.rgb=c*(.75+.45*w);if(!gl_FrontFacing)diffuseColor.rgb*=.25;}`,normal:"normal=bumpH(-vViewPosition,normal,gH,1.);",rough:"roughnessFactor=.42+.25*vn(vRest*60.);"});t(w,C)}if(a!="none"){let p=Iu(c,2,h,hn,.5),_=new Float32Array(p),T=qo(p,d,u);for(let C=h;C<hn;C++)for(let R=0;R<3;R++)_[C*3+R]+=T[C*3+R]*(a=="rash"?.004:.0085)*n;let x=g(C=>c[C*3+1]>r-.08*n&&(a=="rash"||f(C)<.93)),w=qo(_,d,x);t(xl(_,w,"tights",x),Xo(new Bn({roughness:.7,side:Gt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),m,{fh:`uniform vec4 uHem,uTop;uniform vec3 uTopC,uTopC2,jW;float gH;
`,color:`{float s=uTop.w;vec3 a=vec3(abs(vRest.x),vRest.yz)/s;float sy=uTop.y/s,sx=uTop.z/s;float y=a.y;float e=1.;
     float nk=length(vec2(a.x,(y-(sy+.085))*(vRest.z>0.?.62:1.25)))-(vRest.z>0.?.092:.088);float arm=length(vec2((a.x-(sx+.045))*1.,(y-(sy+.0))*.62))-.125;
     if(uTop.x<1.5){e=min(nk,arm);e=min(e,y-(uHem.y/s-.045));}
     else if(uTop.x<2.5){e=min(a.y-(uHem.y/s-.045),(sy+.075)-y+a.x*.0);e=min(e,length(vRest/s-vec3(sign(vRest.x)*jW.x,jW.y,jW.z)/s)-.03);}
     else{e=min(nk,arm);e=min(e,y-(sy-.235));}
     if(e<0.)discard;float w=fbm(vec3(a.x*20.,a.y*9.,a.z*20.));gH=w*.008+(1.-sst(.006,.008,e))*.0014;if(uTop.x<1.5||uTop.x>2.5)gH+=sin(a.y*190.+w*9.)*.0011*sst(sy-.27,sy-.36,y);
     vec3 c=mix(uTopC2,uTopC,sst(.0075,.0085,e));if(uTop.x>1.5&&uTop.x<2.5)c=mix(c,uTopC2,step(.55,fract(a.x*2.6+a.y*1.5))*step(sx,a.x));diffuseColor.rgb=c*(.75+.4*w);if(!gl_FrontFacing)diffuseColor.rgb*=.3;}`,normal:"normal=bumpH(-vViewPosition,normal,gH,1.);"}))}}gear(e,t,n){let s=new ku,r=this.J,o=this.P,a=this.N,c=T_(77),l=e.hair||{},h=l.color||"#0d0a09",u=r[5],d=r[36].y-u.y,f=[.62,0,1],g=[.85,0,2],v=[.22,1,0],m=[.36,0,3],p=st["body.vi"],_=st["body.ix"],T=[],x=(D,k)=>k.set((o[D*3]-u.x)/d,(o[D*3+1]-u.y)/d,(o[D*3+2]-u.z)/d),w=(D,k,G)=>(G=Math.min(1,Math.max(0,(G-D)/(k-D))),G*G*(3-2*G)),C=D=>{let k=.3+.4*w(.18,.62,D);return k+(.02-k)*w(-.05,-.42,D)},R=nt(),U=nt(),b=nt();for(let D=0;D<_.length;D+=3){let k=p[_[D]],G=p[_[D+1]],Q=p[_[D+2]];if(st.sj[k*4]!=5)continue;x(k,R),x(G,U),x(Q,b);let L=(R.y+U.y+b.y)/3,P=(R.z+U.z+b.z)/3;L-C(P)<-.02||st["body.uv"][_[D]*2]>.8&&Math.min(Math.abs(st["body.uv"][_[D]*2+1]-.625),Math.abs(st["body.uv"][_[D]*2+1]-.343))<.045||T.push([k,G,Q,L-C(P),U.sub(R).cross(b.sub(R)).length()])}let M=0,I=T.map(D=>M+=D[4]),z=()=>{let D=c()*M,k=0,G=I.length-1;for(;k<G;){let te=k+G>>1;I[te]<D?k=te+1:G=te}let Q=T[k],L=c(),P=c();L+P>1&&(L=1-L,P=1-P);let W=nt(),ee=nt();return[[Q[0],1-L-P],[Q[1],L],[Q[2],P]].forEach(([te,ne])=>{W.x+=o[te*3]*ne,W.y+=o[te*3+1]*ne,W.z+=o[te*3+2]*ne,ee.x+=a[te*3]*ne,ee.y+=a[te*3+1]*ne,ee.z+=a[te*3+2]*ne}),{p:W,n:ee.normalize(),h:Q[3],y:(W.y-u.y)/d}},V=(D,k,G)=>{let Q=[];for(let L=0;L<D*30&&Q.length<D;L++){let P=z();G&&!G(P)||Q.every(W=>W.p.distanceTo(P.p)>k)&&Q.push(P)}return Q},X=(D,k,G,Q,L,P,W,ee,te)=>{let ne=[],we=D.p.clone().addScaledVector(D.n,-.004*n),E=D.n.clone();E.x+=(c()-.5)*P,E.z+=(c()-.5)*P,E.normalize();let Le=c()*6.3,Ae=nt(u.x,u.y+d*.5,u.z);for(let le=0;le<=W;le++){let oe=le/W;ne.push(we.clone().add(nt(Math.cos(Le+oe*Q),0,Math.sin(Le+oe*Q)).multiplyScalar(G*.8*Math.min(1,oe*4)))),E.y-=L*(.5+oe),E.normalize(),we.addScaledVector(E,k/W);let Ge=we.clone().sub(Ae);Ge.z*=.86,Ge.y*=.9;let de=d*.56+G;Ge.length()<de&&oe>.15&&we.addScaledVector(we.clone().sub(Ae).normalize(),de-Ge.length())}s.tube(ne,le=>G*(le>.93?.45:1)*(.9+.18*Math.sin(le*26+Le)),ee,h,f,5,te,(le,oe)=>.65+.6*le+.3*Math.sin(le*30+oe*6.28))},J=e.durag?"none":l.style||"twists",j=l.len??.5;if(J=="twists")for(let D of V(250,.0088*n,k=>k.h>0&&k.y>.3+.33*(l.fade??1)))X(D,(.022+.05*j)*(.7+c()*.55)*n,.0054*n,9,.34,.9,7,5,.012);if(J=="locs")for(let D of V(150,.012*n,k=>k.h>.03))X(D,(.1+.24*j)*(.85+c()*.3)*n,.0056*n,7,.42,.35,12,5,.055);if(J=="curls")for(let D of V(300,.0078*n,k=>k.h>0&&k.y>.3+.33*(l.fade??1)))X(D,(.03+.03*j)*n,.0042*n,16,.1,1.1,7,4,.006);if(J=="mohawk")for(let D of V(130,.0075*n,k=>Math.abs(k.p.x-u.x)<.02*n&&k.h>.05))X(D,(.035+.05*j)*(.85+c()*.3)*n,.005*n,5,-.02,.3,5,5,.01);if(J=="afro")for(let D of V(420,.0062*n,k=>k.h>.02))X(D,(.03+.05*j)*(.9+c()*.15)*n,.0085*n,14,-.01,.5,4,4,.004);if(J=="cornrows"||J=="ponytail"){for(let k=0;k<9;k++){let G=(k/8-.5)*2,Q=[];for(let L=0;L<=22;L++){let P=L/22,W=.95-P*2.35,ee=nt(G*.8*Math.sin(Math.min(1,.45+P)*2.2),Math.cos(W)*1,Math.sin(W)*1).normalize(),te=nt(u.x,u.y+d*.5,u.z),ne=-1,we=null;for(let Le of this._sc||(this._sc=V(900,.002*n))){let Ae=Le.p.clone().sub(te).normalize().dot(ee);Ae>ne&&(ne=Ae,we=Le)}let E=we.p.distanceTo(te)*ne;Q.push(te.clone().addScaledVector(ee,E+.002*n))}if(J=="cornrows"){let L=Q[22].clone();for(let P=1;P<5;P++)Q.push(L.clone().add(nt(0,-.02*P*n*(1+j),-.004*P*n)))}s.tube(Q,L=>(.0062+.0014*Math.sin(L*95))*n,6,h,f,5,J=="cornrows"?.01:0,(L,P)=>.75+.4*Math.sin(L*95+P*6))}if(delete this._sc,J=="ponytail"){let k=nt(u.x,u.y+d*.82,u.z-d*.52);s.ball(k,.02*n,e.shC2||"#f2c321",g,5);for(let G=0;G<26;G++){let Q=[],L=k.clone().add(nt((c()-.5)*.016*n,(c()-.5)*.016*n,0)),P=nt((c()-.5)*.3,.25,-1),W=14;for(let ee=0;ee<=W;ee++)Q.push(L.clone()),P.y-=.32,P.normalize(),L.addScaledVector(P,(.13+.25*j)*n/W);s.tube(Q,ee=>.0062*n*(1-ee*.5),5,h,f,5,.09,(ee,te)=>.7+.5*Math.sin(ee*60+G))}}}let ae=st["glove.p"],q=Ai.bufs["glove.p"].s;for(let D of[0,1]){let k=r[D?17:11],G=r[D?32:28],Q=r[D?33:29],L=r[D?34:30],P=G.clone().sub(k).normalize(),W=Q.clone().sub(L).normalize(),ee=nt().crossVectors(W,P).normalize();W.crossVectors(P,ee).normalize(),D&&ee.negate();let te=D==1;if(this.palm=this.palm||[],this.palm[D]=ee.clone(),e.hands=="gloves"){let ne=1.13*n,we=ae.length/3,E=new Float32Array(ae.length),Le=Xt(e.handC||"#15171a"),Ae=Xt(e.handC2||"#c4442f"),le=Xt("#0c0d0f");for(let oe=0;oe<we;oe++){let Ge=ae[oe*3]*q*ne,de=ae[oe*3+1]*q*ne,Oe=ae[oe*3+2]*q*ne;for(let ft=0;ft<3;ft++)E[oe*3+ft]=k.getComponent(ft)+W.getComponent(ft)*Ge+P.getComponent(ft)*de+ee.getComponent(ft)*Oe}s.raw(E,st["glove.ix"],0,m,D?17:11,te,oe=>{let Ge=ae[oe*3+1]*q;return Ge<-.012&&Ge>-.088?[Ae,m]:Ge<=-.088||Ge<-.004?[le,m]:[Le,m]})}}let me=(D,k,G,Q,L,P=40)=>{let W=r[D],ee=r[k],te=W.clone().lerp(ee,G),ne=ee.clone().sub(W).normalize(),we=nt(0,0,1).addScaledVector(ne,-ne.z).normalize(),E=nt().crossVectors(ne,we),Le=new Float32Array(P);for(let le=0;le<13380;le++){let oe=0;for(let ht=0;ht<4;ht++)L.includes(st.sj[le*4+ht])&&(oe+=st.sw[le*4+ht]);if(oe<120)continue;let Ge=nt(o[le*3],o[le*3+1],o[le*3+2]).sub(te);if(Math.abs(Ge.dot(ne))>.03*n)continue;let de=Ge.dot(we),Oe=Ge.dot(E),ft=(Math.atan2(Oe,de)/6.2832+1)%1*P|0;for(let ht of[-2,-1,0,1,2])Le[(ft+ht+P)%P]=Math.max(Le[(ft+ht+P)%P],Math.hypot(de,Oe))}let Ae=0;for(let le of Le)Ae+=le/P;return le=>{let oe=(le/6.2832%1+1)%1*P,Ge=oe|0,de=(Le[Ge]||Ae)*(1-oe+Ge)+(Le[(Ge+1)%P]||Ae)*(oe-Ge);return te.clone().addScaledVector(we,Math.cos(le)*(de+Q)).addScaledVector(E,Math.sin(le)*(de+Q))}},Se=(D,k,G,Q,L,P=16)=>{Q.forEach((W,ee)=>{let te=[];for(let ne=0;ne<=72;ne++){let we=ne/72*6.2832,E=D(we),Le=we*P+ee*6.2832/Q.length,Ae=E.clone().sub(D(we+3.1416)).normalize();te.push(E.addScaledVector(Ae,Math.cos(Le)*G*.75).addScaledVector(k,Math.sin(Le)*G*.95))}s.tube(te,G,6,W,g,L)})};if(e.armband)for(let D of[0,1]){let k=D?13:7,G=D?15:9,Q=r[G].clone().sub(r[k]).normalize(),L=me(k,G,.5,.003*n,D?[14]:[8]);Se(L,Q,.0048*n,[e.abC||"#1f5a35",e.abC2||"#f2c321",e.abC2||"#f2c321"],D?14:8);let P=L(D?2.2:-2.2),W=P.clone().sub(L((D?2.2:-2.2)+3.1416)).normalize();s.ball(P,.0095*n,e.abC2||"#f2c321",g,D?14:8);for(let ee=0;ee<5;ee++){let te=[],ne=W.clone().add(nt((c()-.5)*.6,(c()-.2)*.7,(c()-.5)*.6)).normalize(),we=P.clone();for(let E=0;E<=6;E++)te.push(we.clone()),ne.y-=.12,ne.normalize(),we.addScaledVector(ne,.0115*n);s.tube(te,E=>(.0026+.0018*(E>.8))*n,4,ee%2?e.abC||"#1f5a35":e.abC2||"#f2c321",g,D?14:8,.03)}}let Pe=(D,k,G=0)=>{let L=nt(u.x,u.y+d*D,u.z+d*.02),P=new Float32Array(48);for(let ee=0;ee<13380;ee++){if(st.sj[ee*4]!=5)continue;let te=o[ee*3]-L.x,ne=o[ee*3+2]-L.z,we=o[ee*3+1]-L.y-ne*G;if(Math.abs(we)>.012*n)continue;let E=(Math.atan2(ne,te)/6.2832+1)%1*48|0;for(let Le of[-1,0,1])P[(E+Le+48)%48]=Math.max(P[(E+Le+48)%48],Math.hypot(te,ne))}let W=0;for(let ee of P)W+=ee/48;return ee=>{let te=(ee/6.2832%1+1)%1*48,ne=te|0,we=(P[ne]||W)*(1-te+ne)+(P[(ne+1)%48]||W)*(te-ne)+k;return nt(L.x+Math.cos(ee)*we,L.y+Math.sin(ee)*we*G,L.z+Math.sin(ee)*we)}};if(e.headband=="mongkol"){let D=Pe(.72,.008*n,.12);Se(D,nt(0,1,0),.0068*n,[e.hbC||"#f2c321",e.hbC2||"#c4442f",e.hbC||"#f2c321"],5,14);let k=D(-1.57);for(let G=0;G<3;G++){let Q=[],L=k.clone(),P=nt((G-1)*.35,.1,-1);for(let W=0;W<=9;W++)Q.push(L.clone()),P.y-=.28,P.normalize(),L.addScaledVector(P,.02*n);s.tube(Q,.004*n,5,G%2?e.hbC2||"#c4442f":e.hbC||"#f2c321",g,5,.08)}}else if(e.headband=="band"){let D=Pe(.7,.0035*n,.1);for(let G of[-.012,-.004,.004,.012]){let Q=[];for(let L=0;L<=60;L++){let P=D(L/60*6.2832);P.y+=G*n,Q.push(P)}s.tube(Q,.0062*n,5,e.hbC||"#c4442f",g,5)}let k=D(-1.57);for(let G=0;G<2;G++){let Q=[],L=k.clone(),P=nt(G?.4:-.4,.2,-1);for(let W=0;W<=8;W++)Q.push(L.clone()),P.y-=.3,P.normalize(),L.addScaledVector(P,.02*n);s.tube(Q,.007*n,4,e.hbC||"#c4442f",g,5,.1)}}if(e.durag){let D=[...new Set(T.flatMap(P=>P.slice(0,3)))],k=new Map(D.map((P,W)=>[P,W])),G=new Float32Array(D.length*3);D.forEach((P,W)=>{for(let ee=0;ee<3;ee++)G[W*3+ee]=o[P*3+ee]+a[P*3+ee]*.0062*n});let Q=Xt(e.durC||"#15171b");s.raw(G,T.flatMap(P=>P.slice(0,3).map(W=>k.get(W))),0,g,5,!1,()=>[Q,[.42,0,2]]);let L=nt(u.x,u.y+d*.2,u.z-d*.5);for(let P=0;P<4;P++){let W=[],ee=L.clone(),te=nt((P-1.5)*.35,.1,-1);for(let ne=0;ne<=9;ne++)W.push(ee.clone()),te.y-=.3,te.normalize(),ee.addScaledVector(te,.018*n);s.tube(W,ne=>(.006+ne*.004)*n,5,e.durC||"#15171b",[.42,0,2],5,.08)}}if(e.earring){let D=e.earring=="silver"?"#d8dde2":"#ffc94d";for(let k of[-1,1]){let G=0,Q=null;for(let P=0;P<13380;P++)if(st.sj[P*4]==5){let W=(o[P*3+1]-u.y)/d;W>.1&&W<.17&&o[P*3]*k>G&&(G=o[P*3]*k,Q=nt(o[P*3],o[P*3+1],o[P*3+2]))}let L=[];for(let P=0;P<=20;P++){let W=P/20*6.2832;L.push(Q.clone().add(nt(Math.cos(W)*.0025*k*n,Math.sin(W)*.008*n-.007*n,Math.cos(W)*.0075*n)))}s.tube(L,.0017*n,6,D,v,5)}}if(e.chain){let D=e.chain=="silver"?"#d8dde2":"#ffc94d",k=[],G=r[4];for(let Q=0;Q<=96;Q++){let L=Q/96*6.2832,P=Math.cos(L),W=Math.sin(L)*.082*n,ee=P,te=G.y+(.012-.105*Math.max(0,P)**1.4)*n,ne=-9,we=P>0?1:-1;for(let E=0;E<13380;E+=1)Math.abs(o[E*3]-G.x-W)<.014*n&&Math.abs(o[E*3+1]-te)<.016*n&&(ne=Math.max(ne,o[E*3+2]*we));k.push(nt(G.x+W,te+(Math.abs(P)<.35?.012*n:0),Math.abs(P)<.3||ne<-8?G.z+P*.06*n:ne*we+we*.004*n))}for(let Q=0;Q<2;Q++)for(let L=1;L<96;L++)k[L].copy(k[L].clone().multiplyScalar(.5).addScaledVector(k[L-1],.25).addScaledVector(k[L+1],.25));s.tube(k,Q=>(.0026+.0011*Math.sin(Q*420))*n,6,D,v,3),s.ball(k[0].clone().add(nt(0,-.012*n,.004*n)),.011*n,D,v,3,[1,1.2,.4])}if(e.ankles=="shins")for(let D of[0,1]){let k=r[D?25:20],G=r[D?26:21],Q=G.clone().sub(k),L=Q.lengthSq(),P=D?25:20,W=new Map,ee=[],te=[],ne=[];for(let Le=0;Le<_.length;Le+=3){let Ae=[p[_[Le]],p[_[Le+1]],p[_[Le+2]]];if(Ae.every(le=>{if(st.sj[le*4]!=P&&st.sj[le*4+1]!=P)return 0;let oe=nt(o[le*3],o[le*3+1],o[le*3+2]).sub(k).dot(Q)/L;return oe>.06&&oe<.86&&a[le*3+2]>-.45}))for(let le of Ae){if(!W.has(le)){W.set(le,ee.length/3);let oe=nt(o[le*3],o[le*3+1],o[le*3+2]).sub(k).dot(Q)/L,Ge=Math.min(1,Math.min((oe-.04)*9,(.9-oe)*9,(a[le*3+2]+.5)*2.4)),de=(.004+.017*Math.max(0,Ge))*n;ne.push(oe);for(let Oe=0;Oe<3;Oe++)ee.push(o[le*3+Oe]+a[le*3+Oe]*de)}te.push(W.get(le))}}let we=Xt(e.ankC||"#15171a"),E=Xt(e.ankC2||"#c4442f");s.raw(new Float32Array(ee),te,0,m,P,!1,Le=>[ne[Le]<.2||ne[Le]>.74?E:we,m])}if(e.shades){let D=u.y+d*.47,k=0;for(let G=0;G<13380;G++)Math.abs(o[G*3+1]-D)<.01&&Math.abs(o[G*3])<.02&&(k=Math.max(k,o[G*3+2]));for(let G of[-1,1])s.ball(nt(G*.034*n,D,k-.004*n),.027*n,"#07080a",[.08,.4,0],5,[1.05,.72,.35]);s.tube([nt(-.012*n,D+.006*n,k+.004*n),nt(0,D+.009*n,k+.006*n),nt(.012*n,D+.006*n,k+.004*n)],.003*n,5,"#ffc94d",v,5);for(let G of[-1,1])s.tube([nt(G*.06*n,D,k-.01*n),nt(G*.078*n,D,k-.04*n),nt(G*.082*n,D,k-.1*n)],.0026*n,5,"#07080a",v,5)}s.b.length&&t(s.geo(),Xo(new Bn({vertexColors:!0,roughness:.6,envMapIntensity:.6}),this.u,{vh:`attribute vec3 aMat;attribute float aSway;varying vec3 vMat;uniform vec3 uSway;uniform float uT;
`,vb:"vMat=aMat;transformed+=(uSway*22.+vec3(sin(uT*5.+position.y*30.),0.,cos(uT*4.3+position.x*30.))*.05)*aSway;",fh:`varying vec3 vMat;float gH;
`,color:"gH=0.;if(vMat.z>.5&&vMat.z<1.5){gH=vn(vRest*vec3(900.))*.0022;}else if(vMat.z>1.5&&vMat.z<2.5)gH=vn(vRest*1500.)*.0009;else if(vMat.z>2.5){gH=vn(vRest*420.)*.0003+fbm(vRest*38.)*.004;}",normal:"normal=bumpH(-vViewPosition,normal,gH,1.);",rough:"roughnessFactor=vMat.x;",metal:"metalnessFactor=vMat.y;",rk:.3}))}};var pt=(i=0,e=0,t=0)=>new F(i,e,t),vt=()=>new jn,w_={hip:[0,3],hr:[3,3],ch:[6,3],hd:[9,3],lh:[12,3],le:[15,3],rh:[18,3],re:[21,3],lf:[24,3],lr:[27,2],lk:[29,3],rf:[32,3],rr:[35,2],rk:[37,3],la:[40,1],ra:[41,1],lt:[42,1],rt:[43,1],aim:[44,1]},Xs=45,mi=(i,e)=>{let t=e?new Float32Array(e):new Float32Array(Xs);for(let n in i){let[s,r]=w_[n],o=i[n];if(r==1)t[s]=o;else for(let a=0;a<o.length;a++)o[a]!=null&&(t[s+a]=o[a])}return t},E_={hip:[0,-.055,-.02],hr:[-.62,.06,0],ch:[-.12,.16,0],hd:[0,.1,0],lh:[.07,.035,.31],le:[.55,-1,.05],rh:[-.055,.02,.2],re:[-.6,-1,-.1],lf:[.1,0,.2],lr:[0,-.12],lk:[.25,0,1],rf:[-.15,0,-.24],rr:[.42,-.85],rk:[-.55,0,1],lt:0,rt:0},_l=mi(E_),gi={muay:mi({lh:[.09,.09,.3],rh:[-.09,.08,.25],le:[.8,-1,.15],re:[-.8,-1,.1],hip:[0,-.03,-.03],hr:[-.45,0,0],ch:[-.05,.12,0],lf:[.11,0,.17],rf:[-.14,0,-.2]},_l),kick:mi({lh:[.09,0,.33],hip:[0,-.05,0]},_l),box:mi({hip:[0,-.085,0],hr:[-.75,.08,0],ch:[-.1,.24,0],lh:[.05,.03,.27],rh:[-.03,.03,.17]},_l)},$s={block:{lh:[.055,.09,.17],rh:[-.055,.09,.16],le:[.35,-1,.35],re:[-.35,-1,.35],ch:[-.02,.34,0],hr:[-.4,.12,0],hip:[0,-.09,-.03],hd:[0,.28,0]},blockLow:{lk:[.4,0,1],lf:[.13,.34,.2],la:1,lh:[.055,.06,.18],rh:[-.055,.08,.16],ch:[-.02,.25,0],hip:[-.03,-.02,-.08],hd:[0,.2,0]},fade:{hip:[-.2,-.2,-.2],hr:[-.8,.05,.2],ch:[-.35,.12,.42],hd:[.1,.1,.1],lh:[.05,.02,.24]},stun:{lh:[.12,-.2,.22],rh:[-.12,-.24,.18],ch:[.1,.42,.12],hd:[.1,.4,.2],hip:[0,-.13,0],hr:[-.3,.05,.06]},win:{lh:[.34,.42,.05],le:[1,-.2,-.2],rh:[-.34,.42,.05],re:[-1,-.2,-.2],hr:[0,-.02,0],ch:[0,-.16,0],hd:[0,-.2,0],hip:[0,-.01,0],lf:[.16,0,.05],rf:[-.16,0,-.03],rr:[0,-.2],lr:[0,.2]},flex:{lh:[.2,.05,.14],rh:[-.2,.05,.14],le:[1,.1,-.1],re:[-1,.1,-.1],hr:[-.15,0,0],ch:[0,-.05,0],hd:[0,0,0],hip:[0,-.01,0],lf:[.15,0,.04],rf:[-.16,0,-.06],rr:[0,-.3],lr:[0,.2]},rest:{lh:[.27,-.52,.05],rh:[-.27,-.52,.05],le:[.6,-.2,-1],re:[-.6,-.2,-1],hr:[0,0,0],ch:[0,.03,0],hd:[0,0,0],hip:[0,-.008,0],lf:[.13,0,.02],rf:[-.13,0,-.02],rr:[0,-.25],lr:[0,.25]},sit:{hip:[0,-.62,-.1],hr:[-.3,-.1,0],ch:[0,.4,.1],hd:[0,.35,0],lh:[.2,-.45,.3],rh:[-.3,-.52,-.15],lf:[.2,0,.42],rf:[-.22,0,.25],rr:[0,-.3],lk:[.3,1,.6],rk:[-.4,1,.5]},down:{hip:[0,-.86,-.35],hr:[0,-1.52,0],ch:[0,-.03,.05],hd:[.4,-.05,.25],lh:[.5,.12,-.08],rh:[-.42,.3,-.08],le:[1,0,-.6],re:[-1,0,-.6],lf:[.2,0,.5],rf:[-.16,.06,.3],lk:[.3,1,.2],rk:[-.4,1,.3],la:1,ra:1,lt:.7,rt:.5},fall:{hip:[0,-.42,-.28],hr:[-.1,-.75,.1],ch:[.1,.15,.15],hd:[.2,-.35,.2],lh:[.35,.25,.25],rh:[-.35,.3,.2],lf:[.16,.06,.4],rf:[-.2,0,.12],rr:[0,-.4],lk:[.3,1,.5],rk:[-.5,.6,.8]}},$t=i=>i,Pi={jab:$t({n:"Jab",limb:"lh",at:"head",su:.12,ac:.05,rc:.17,dmg:4,rng:.98,lunge:.1,st:4,stun:.24,push:.1,k:[[.05,2,{hip:[0,-.06,0]}],[.12,1,{lh:[.02,.05,.62],le:[.7,-.6,0],ch:[-.42,.14,0],hr:[-.78,.05,0],hip:[.02,-.07,.08],aim:1,lt:1.3}],[.17,0,{lh:[.02,.05,.6],le:[.7,-.6,0],ch:[-.4,.14,0],hip:[.02,-.07,.08],aim:1,lt:1.3}]]}),bodyjab:$t({n:"Body Jab",limb:"lh",at:"body",su:.15,ac:.05,rc:.2,dmg:4,rng:1,lunge:.13,st:5,stun:.24,push:.08,k:[[.06,2,{hip:[0,-.16,.02]}],[.15,1,{lh:[.02,-.08,.6],le:[.8,-.4,0],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}],[.2,0,{lh:[.02,-.08,.58],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}]]}),cross:$t({n:"Cross",limb:"rh",at:"head",su:.17,ac:.05,rc:.24,dmg:8,rng:1.02,lunge:.12,st:7,stun:.34,push:.22,k:[[.08,2,{rh:[-.13,0,.1],hr:[-.8,.05,0],ch:[-.2,.1,0]}],[.17,1,{rh:[-.02,.05,.63],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.42,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}],[.22,0,{rh:[-.02,.05,.6],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.4,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}]]}),hook:$t({n:"Lead Hook",limb:"lh",at:"head",arc:1,su:.2,ac:.06,rc:.27,dmg:9,rng:.86,lunge:.16,st:8,stun:.38,push:.18,k:[[.1,2,{lh:[.3,-.02,.14],le:[1,-.15,-.4],hr:[-.25,.05,0],ch:[.3,.15,0],hip:[.05,-.1,.04]}],[.2,1,{lh:[-.05,.07,.42],le:[1,.12,-.1],hr:[-1,.05,0],ch:[-.62,.12,-.1],hip:[.03,-.09,.08],lr:[.5,-.9],aim:1,lt:.7}],[.27,2,{lh:[-.26,.07,.3],le:[1,.1,0],hr:[-1.1,.05,0],ch:[-.8,.12,-.1],hip:[.02,-.09,.06],lr:[.5,-.9],lt:.7}]]}),bodyhook:$t({n:"Liver Hook",limb:"lh",at:"body",arc:1,su:.21,ac:.06,rc:.28,dmg:9,rng:.84,lunge:.16,st:8,stun:.42,push:.14,k:[[.1,2,{lh:[.28,-.25,.1],le:[1,-.4,-.4],hr:[-.2,.1,0],ch:[.3,.25,.3],hip:[.08,-.2,.05]}],[.21,1,{lh:[-.02,-.1,.4],le:[1,-.25,-.1],hr:[-1,.1,0],ch:[-.5,.25,.22],hip:[.06,-.2,.1],lr:[.45,-.8],aim:1,lt:0}],[.28,2,{lh:[-.12,-.02,.34],le:[1,-.2,0],hr:[-1.05,.1,0],ch:[-.6,.2,.15],hip:[.05,-.17,.08],lr:[.45,-.8]}]]}),upper:$t({n:"Uppercut",limb:"rh",at:"chin",arc:1,su:.22,ac:.06,rc:.3,dmg:10,rng:.82,lunge:.16,st:9,stun:.42,push:.16,k:[[.11,2,{rh:[-.16,-.34,.12],re:[-.6,-.6,-1],hr:[-.75,.1,0],ch:[-.35,.3,-.25],hip:[-.05,-.2,.02]}],[.22,1,{rh:[-.02,.12,.36],re:[-.3,-1,.1],hr:[.2,-.02,0],ch:[.35,-.02,0],hip:[0,-0,.1],rr:[.8,-.3],aim:1,rt:-1.2}],[.29,2,{rh:[-.02,.3,.28],re:[-.3,-1,.2],hr:[.25,-.04,0],ch:[.4,-.08,0],hip:[0,0,.08],rr:[.8,-.3],rt:-1.2}]]}),overhand:$t({n:"Overhand",limb:"rh",at:"head",arc:1,su:.27,ac:.06,rc:.36,dmg:13,rng:1,lunge:.24,st:12,stun:.46,push:.35,k:[[.14,2,{rh:[-.32,.16,0],re:[-1,.3,-.3],hr:[-.85,.02,0],ch:[-.35,.02,.2]}],[.27,1,{rh:[.02,.06,.58],re:[-1,.35,0],hr:[.35,.15,0],ch:[.5,.38,.25],hip:[.08,-.14,.16],rr:[.85,-.2],aim:1,rt:1.5}],[.34,2,{rh:[.14,-.14,.42],re:[-1,.2,0],hr:[.45,.18,0],ch:[.55,.45,.25],hip:[.08,-.16,.16],rr:[.85,-.2],rt:1.5}]]}),elbow:$t({n:"Slashing Elbow",limb:"re",at:"head",arc:1,su:.17,ac:.06,rc:.27,dmg:10,rng:.68,lunge:.2,st:8,stun:.4,push:.14,k:[[.08,2,{rh:[-.2,.1,.08],re:[-1,.2,-.2],hr:[-.6,0,0],ch:[-.3,.05,0]}],[.17,1,{rh:[.05,.06,.12],re:[-.4,.6,1],hr:[.3,.05,0],ch:[.55,.16,0],hip:[0,-.05,.14],rr:[.7,-.2],aim:1}],[.24,2,{rh:[.18,0,.12],re:[.5,.3,1],hr:[.4,.05,0],ch:[.7,.2,0],hip:[0,-.05,.13],rr:[.7,-.2],aim:.5}]]}),knee:$t({n:"Knee",limb:"rk",at:"body",su:.2,ac:.07,rc:.28,dmg:11,rng:.76,lunge:.24,st:9,stun:.44,push:.22,k:[[.09,2,{lh:[.12,.16,.36],rh:[-.12,.16,.36],ch:[-.05,.2,0],hip:[0,-.06,.04]}],[.2,1,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.2],lh:[.1,-0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}],[.27,0,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.18],lh:[.1,-0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}]]}),low:$t({n:"Low Kick",limb:"rf",at:"leg",arc:1,su:.22,ac:.07,rc:.32,dmg:7,rng:1.14,lunge:.08,st:7,stun:.28,push:.06,k:[[.11,2,{rf:[-.4,.18,-.15],ra:1,rk:[-1,.2,.4],hr:[-.5,0,0],hip:[.06,-.06,.02],lr:[.2,.5],rh:[-.12,-.02,.18]}],[.22,1,{rf:[0,.4,.75],ra:1,rk:[-.8,.1,.7],hr:[.75,-.06,.12],ch:[.1,.08,-.1],hip:[.07,-.07,.06],lr:[.4,.9],rh:[-.34,-.3,-.08],re:[-1,-.3,-.6],aim:1,rt:.8}],[.29,2,{rf:[.34,.3,.62],ra:1,rk:[-.4,.1,.9],hr:[1,-.02,.1],ch:[.2,.1,-.1],hip:[.07,-.07,.05],lr:[.4,1],rh:[-.34,-.3,-.08],re:[-1,-.3,-.6],rt:.8}],[.424,0,{rf:[-.24,.36,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.533,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),body:$t({n:"Body Kick",limb:"rf",at:"body",arc:1,su:.27,ac:.07,rc:.37,dmg:12,rng:1.22,lunge:.1,st:11,stun:.42,push:.4,k:[[.13,2,{rf:[-.42,.55,-.05],ra:1,rk:[-1,.6,.5],hr:[-.2,-.1,.15],ch:[-.2,.1,0],hip:[.07,-.02,.02],lr:[.3,.8]}],[.27,1,{rf:[.02,1.02,.78],ra:1,rk:[-.9,.5,.5],hr:[.95,-.35,.42],ch:[.05,.1,-.22],hip:[.1,0,.04],lr:[.55,1.3],rh:[-.38,-.34,-.12],re:[-1,-.3,-.6],lh:[.06,.08,.18],aim:1,rt:.95}],[.34,2,{rf:[.4,.95,.62],ra:1,rk:[-.5,.4,.9],hr:[1.25,-.3,.4],ch:[.1,.1,-.22],hip:[.1,0,.04],lr:[.55,1.4],rh:[-.38,-.34,-.12],re:[-1,-.3,-.6],lh:[.06,.08,.18],rt:.95}],[.495,0,{rf:[-.24,.62,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.621,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),head:$t({n:"Head Kick",limb:"rf",at:"head",arc:1,su:.33,ac:.07,rc:.44,dmg:17,rng:1.18,lunge:.14,st:15,stun:.52,push:.42,k:[[.16,2,{rf:[-.4,.75,0],ra:1,rk:[-1,.9,.5],hr:[-.1,-.2,.2],ch:[-.2,.1,0],hip:[.08,0,.02],lr:[.4,.9]}],[.33,1,{rf:[.02,1.55,.7],ra:1,rk:[-.9,.9,.4],hr:[1.05,-.7,.75],ch:[.05,.02,-.3],hip:[.12,.03,-.02],lr:[.65,1.5],rh:[-.4,-.36,-.14],re:[-1,-.3,-.6],lh:[.06,.08,.16],aim:1,rt:.95}],[.4,2,{rf:[.42,1.4,.5],ra:1,rk:[-.5,.8,.9],hr:[1.4,-.6,.7],ch:[.1,.05,-.3],hip:[.12,.02,-.02],lr:[.65,1.6],rh:[-.4,-.36,-.14],re:[-1,-.3,-.6],lh:[.06,.08,.16],rt:.95}],[.585,0,{rf:[-.24,.8,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.734,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),teep:$t({n:"Teep",limb:"lf",at:"body",su:.2,ac:.08,rc:.28,dmg:6,rng:1.32,lunge:.1,st:6,stun:.3,push:.75,heel:1,k:[[.1,2,{lf:[.06,.75,.28],la:1,lk:[.1,1,.6],hr:[-.45,-.12,0],ch:[-.05,.15,0],hip:[-.04,0,-.05]}],[.2,1,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.08],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}],[.28,0,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.1],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}]]}),backfist:$t({n:"Spinning Backfist",limb:"rh",at:"head",arc:1,rev:1,su:.34,ac:.07,rc:.36,dmg:14,rng:1.06,lunge:.2,st:12,stun:.5,push:.3,wrap:2,k:[[.13,0,{hr:[-1.9,.1,0],ch:[-.3,.15,0],hip:[.03,-.1,.05],lr:[.6,-1.3],rf:[-.1,.08,-.05],ra:.7,rh:[-.08,-.02,.16]}],[.24,0,{hr:[-3.3,.06,0],ch:[-.35,.1,0],hip:[0,-.09,.1],lr:[.6,-2.6],rf:[.05,.06,.25],ra:.7,rh:[-.16,.02,.14],re:[-1,-.2,0]}],[.34,1,{hr:[-4.1,.03,0],ch:[-.75,.02,-.06],hip:[0,-.07,.14],lr:[.5,-3.8],rf:[.06,0,.3],ra:0,rr:[.2,-4.2],rh:[-.62,.08,.05],re:[-.2,-1,-.4],aim:1,rt:.2}],[.42,2,{hr:[-4.6,.03,0],ch:[-.8,.02,-.04],hip:[0,-.07,.13],lr:[.5,-4.3],rf:[.04,0,.26],rr:[.2,-4.6],rh:[-.55,.02,-.1],re:[-.2,-1,-.4],rt:.2}],[.6,0,{hr:[-5.9,.05,0],ch:[-.3,.1,0],lr:[.2,-5.8],rf:[-.12,.06,-.12],ra:.6,rr:[.4,-6.8]}]]}),front:$t({n:"Front Kick",limb:"rf",at:"chin",su:.25,ac:.07,rc:.33,dmg:10,rng:1.2,lunge:.12,st:9,stun:.4,push:.45,heel:1,k:[[.13,2,{rf:[-.06,.72,.24],ra:1,rk:[-.05,1,.7],hr:[0,-.16,0],ch:[-.02,.14,0],hip:[.04,0,.02],lr:[.25,.25],rt:.5}],[.25,1,{rf:[0,1.42,.78],ra:1,rk:[0,1,.2],hr:[.18,-.62,0],ch:[0,.3,0],hip:[.05,.02,.08],lr:[.55,.35],lh:[.12,-.02,.2],rh:[-.2,-.24,.06],aim:1,rt:.75}],[.32,2,{rf:[-.04,1,.55],ra:1,rk:[0,1,.4],hr:[.12,-.35,0],ch:[0,.2,0],hip:[.05,.01,.06],lr:[.45,.3],rh:[-.18,-.2,.08],rt:.6}],[.52,0,{rf:[-.2,.16,-.08],ra:1,rk:[-.5,.4,1],rr:[.3,-.75],hr:[-.25,.02,0],hip:[.02,-.04,0],lr:[.1,.05],rt:.2}]]}),revround:$t({n:"Reverse Roundhouse",limb:"rf",at:"head",arc:1,rev:1,heel:1,su:.43,ac:.08,rc:.46,dmg:20,rng:1.2,lunge:.16,st:16,stun:.58,push:.5,wrap:1,k:[[.17,0,{hr:[-2,.12,0],ch:[-.4,.18,0],hip:[.05,-.1,.03],lr:[.6,-1.5],rf:[-.1,.1,-.1],ra:.7}],[.3,0,{hr:[-3.3,.25,-.15],ch:[-.35,.1,-.1],hip:[.07,-.03,0],lr:[.7,-2.7],rf:[.3,.85,.1],ra:1,rk:[.2,1,-.2]}],[.43,1,{hr:[-4.25,.3,-.62],ch:[-.2,.05,-.25],hip:[.1,.03,-.04],lr:[.7,-3.7],rf:[.05,1.55,.7],ra:1,rk:[.3,1,0],rh:[-.2,-.2,.1],aim:1,rt:.3}],[.52,2,{hr:[-4.8,.2,-.55],ch:[-.2,.05,-.2],hip:[.1,.02,-.03],lr:[.7,-4.2],rf:[-.5,1.3,.45],ra:1,rk:[-.4,.8,.3],rh:[-.2,-.2,.1],rt:.5}],[.74,0,{hr:[-5.8,.08,0],ch:[-.2,.12,0],hip:[.02,-.06,0],lr:[.3,-5.6],rf:[-.2,.15,-.1],ra:.7,rr:[.4,-.85]}]]}),superman:$t({n:"Superman Punch",limb:"rh",at:"head",sp:1,su:.42,ac:.1,rc:.46,dmg:25,rng:1.5,lunge:1,st:0,stun:.8,push:.8,kd:1,k:[[.14,2,{hip:[0,-.2,0],hr:[-.75,.15,0],ch:[-.2,.25,0],rh:[-.14,-.02,.1],lh:[.08,.04,.26]}],[.28,0,{hip:[0,.12,.08],hr:[-.4,0,0],ch:[-.4,.02,0],rf:[-.08,.62,.18],ra:1,rk:[-.05,.8,1],lf:[.08,.2,-.05],la:.8,rh:[-.2,.08,.02],re:[-1,-.1,-.5],lh:[.1,.06,.34],lt:.5,rt:.6}],[.42,1,{hip:[0,.24,.22],hr:[.25,.42,0],ch:[.4,.12,-.05],rf:[-.16,.55,-.72],ra:1,rk:[-.1,-1,.35],lf:[.1,.3,-.3],la:1,lk:[.1,-.2,1],rh:[-.02,.06,.64],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:1,rt:1.3,lt:.7}],[.52,0,{hip:[0,.12,.22],hr:[.25,.36,0],ch:[.4,.15,-.05],rf:[-.16,.35,-.6],ra:1,rk:[-.1,-.6,.7],lf:[.1,.1,0],la:1,rh:[-.02,.06,.6],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:.8,rt:1.3,lt:.3}],[.68,0,{hip:[0,-.17,.08],hr:[-.2,.2,0],ch:[0,.2,0]}]]}),flyknee:$t({n:"Flying Knee",limb:"rk",at:"chin",sp:1,su:.36,ac:.1,rc:.5,dmg:26,rng:1.35,lunge:.75,st:0,stun:.8,push:.7,kd:1,k:[[.14,2,{hip:[0,-.24,.02],ch:[-.1,.4,0],lh:[.16,-.2,.1],rh:[-.16,-.2,.1]}],[.36,1,{hip:[0,.42,.16],rf:[-.06,.95,0],ra:1,rk:[-.05,.8,1],lf:[.08,.42,-.28],la:1,lk:[.1,-.2,1],hr:[.1,-.28,0],ch:[0,.25,0],lh:[.1,0,.26],rh:[-.2,-.2,0],aim:1,rt:.6,lt:.8}],[.46,0,{hip:[0,.36,.18],rf:[-.06,.9,0],ra:1,rk:[-.05,.8,1],lf:[.08,.32,-.24],la:1,hr:[.1,-.28,0],ch:[0,.25,0],aim:.8,rt:.6,lt:.8}],[.66,0,{hip:[0,-.16,.06],hr:[-.3,.15,0]}]]}),spin:$t({n:"Spinning Back Kick",limb:"rf",at:"body",sp:1,heel:1,su:.44,ac:.09,rc:.46,dmg:25,rng:1.3,lunge:.22,st:0,stun:.8,push:1.1,kd:1,k:[[.2,0,{hr:[-2.4,.1,0],ch:[-.3,.15,0],hip:[.05,-.08,.05],lr:[.6,-1.6],rf:[-.1,.12,-.1],ra:.7}],[.32,0,{hr:[-3.4,.3,0],ch:[-.35,.1,0],hd:[-.7,0,0],hip:[.07,-.03,.04],lr:[.7,-2.6],rf:[-.02,.7,.05],ra:1,rk:[-.2,1,-.3]}],[.44,1,{hr:[-3.75,.62,.1],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.08],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.53,0,{hr:[-3.75,.62,.1],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.1],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.75,0,{hr:[-5.6,.1,0],ch:[-.2,.1,0],hip:[0,-.06,0],lr:[.2,-5.4],rf:[-.15,.15,-.1],ra:.6}]],wrap:1}),blackout:$t({n:"Blackout Uppercut",limb:"rh",at:"chin",sp:1,su:.36,ac:.08,rc:.48,dmg:26,rng:1.05,lunge:.42,st:0,stun:.8,push:.5,kd:1,arc:1,k:[[.2,2,{rh:[-.26,-.46,-.08],re:[-.6,-.3,-1],hr:[-1.05,.15,0],ch:[-.5,.42,-.35],hip:[-.1,-.34,.06]}],[.36,1,{rh:[0,.2,.36],re:[-.3,-1,.1],hr:[.4,-.12,0],ch:[.5,-.1,0],hip:[0,.1,.16],rr:[1,-.1],lr:[.5,0],aim:1,rt:-1.3}],[.46,2,{rh:[.04,.52,.16],re:[-.3,-.8,.5],hr:[.5,-.18,0],ch:[.55,-.22,0],hip:[0,.12,.12],rr:[1,-.1],lr:[.5,0],rt:-1.3}]]})};for(let i in Pi){let e=Pi[i];e.id=i,e.dur=e.su+e.ac+e.rc,e.K=e.k.map(([t,n,s])=>[t,n,s])}var Du=[i=>i*i*(3-2*i),i=>i*i*(.35+.65*i),i=>1-(1-i)*(1-i)];function cm(i,e,t,n){let s=t,r=0;for(let[c,l,h]of i.K){let u=mi(h,t);if(e<c){let d=Du[l]((e-r)/(c-r));for(let f=0;f<Xs;f++)n[f]=s[f]+(u[f]-s[f])*d;return n}s=u,r=c}let o=i.wrap?(c=>(c[3]-=6.2832,c[28]-=6.2832,i.wrap>1&&(c[36]-=6.2832),c))(new Float32Array(t)):t,a=Du[0](Math.min(1,(e-r)/(i.dur-r)));for(let c=0;c<Xs;c++)n[c]=s[c]+(o[c]-s[c])*a;return n}var am=pt(1,0,0),Lu=pt(0,1,0),C_=pt(0,0,1),A_=new at,us=(i,e,t)=>{let n=pt().crossVectors(i,e).normalize(),s=pt().crossVectors(n,i);return t.setFromRotationMatrix(A_.makeBasis(i,s,n))},R_=(i,e)=>vt().setFromEuler(new cn(i[e+1],i[e],i[e+2],"YXZ")),Hr=class{constructor(e){this.setBody(e),this.cur=new Float32Array(_l),this.out=new Float32Array(Xs),this.sp={};for(let t of["tp","ty","tr","hp","hy","hr","hz","hx","kn"])this.sp[t]=[0,0];this.pos=pt(),this.yaw=0,this.feet=[0,1].map(()=>({p:pt(),y:0,t:1,a:pt(),b:pt(),ya:0,yb:0})),this.init=!1,this.t=Math.random()*9,this.vel=pt(),this.wq=Array.from({length:28},vt),this.wp=Array.from({length:28},()=>pt()),this.pp=pt(),this.sw=pt()}setBody(e){this.b=e;let t=e.J;this.s=e.cfg.ht/1.8,this.arm=[0,1].map(n=>{let s=n?13:7,r=t[s],o=t[s+2],a=t[s+4],c=o.clone().sub(r),l=a.clone().sub(o),h=pt().crossVectors(c,l).normalize();return{o:s,l1:c.length(),l2:l.length(),d0:c.clone().normalize(),f0:l.clone().normalize(),u0:us(c.clone().normalize(),h,vt()).invert(),v0:us(l.clone().normalize(),h,vt()).invert()}}),this.leg=[0,1].map(n=>{let s=n?23:18,r=t[s],o=t[s+2],a=t[s+3],c=o.clone().sub(r).normalize(),l=a.clone().sub(o).normalize(),h=u=>pt().crossVectors(C_,u).normalize();return{o:s,l1:r.distanceTo(o),l2:o.distanceTo(a),d0:c,u0:us(c,h(c),vt()).invert(),v0:us(l,h(l),vt()).invert(),toe:t[s+4].clone().sub(a),ay:a.y}}),this.hipY=t[0].y}kick(e,t){this.sp[e][1]+=t}reset(){this.init=!1;for(let e in this.sp)this.sp[e]=[0,0]}update(e,t,n,s,r={}){this.t+=e;let o=this.cur,a=n>=99?1:1-Math.exp(-n*e);for(let D=0;D<Xs;D++)o[D]+=(t[D]-o[D])*a;for(let D in this.sp){let k=this.sp[D],G=D[0]=="h"&&D!="hz"&&D!="hx"?150:110,Q=D[0]=="h"?13:12;k[1]+=(-k[0]*G-k[1]*Q)*e,k[0]+=k[1]*e,k[0]=Math.max(-1.1,Math.min(1.1,k[0]))}let c=this.sp,l=this.s,h=this.b.J,u=this.wp,d=this.wq,f=r.live??1,g=vt().setFromAxisAngle(Lu,this.yaw),v=D=>D.multiplyScalar(l).applyQuaternion(g).add(this.pos),m=Math.sin(this.t*2.1)*f,p=Math.sin(this.t*(r.bounce||0))*(r.bounce?1:0),_=this.vel.copy(this.pos).sub(this.pp).divideScalar(Math.max(e,.001));(_.length()>12||!this.init)&&_.set(0,0,0),this.pp.copy(this.pos);let T=[];for(let D=0;D<2;D++){let k=D?32:24,G=this.feet[D],Q=v(pt(o[k],0,o[k+2])),L=this.yaw+o[k+4];this.init||(G.p.copy(Q),G.y=L,G.t=1);let P=o[D?41:40];if(G.t>=1){let W=Math.hypot(Q.x-G.p.x,Q.z-G.p.z),ee=this.feet[1-D],te=Math.atan2(Math.sin(L-G.y),Math.cos(L-G.y));P>.04?(G.p.copy(Q),G.y=L):W>(_.length()<.25&&o[44]<.05?.03:.11)*l&&(ee.t>=1||W>.4*l)&&!(W<.32*l&&Math.hypot(ee.p.x-ee.w?.x,ee.p.z-ee.w?.z)>W)||W>.55*l?(G.t=0,G.a.copy(G.p),G.ya=G.y):G.y+=te*Math.min(1,e*14)}if(G.w=Q,G.t<1){G.t=Math.min(1,G.t+e/(_.length()>1.6?.13:.17));let W=Du[0](G.t);G.b.copy(Q).addScaledVector(_,.09*(1-G.t)),G.b.y=0,G.p.lerpVectors(G.a,G.b,W),G.y=G.ya+Math.atan2(Math.sin(L-G.ya),Math.cos(L-G.ya))*W,G.p.y=0,G.l=Math.sin(G.t*Math.PI)*.055*l}else G.l=0}let x=v(pt(o[0]+c.hx[0]*.25,0,o[2]+c.hz[0]*.3)),w=Math.min(0,-Math.abs(c.kn[0])*.25),C=this.hipY+(o[1]-.012*(1-m)*.4-.012*Math.abs(p)+w)*l,R=vt().multiplyQuaternions(g,R_(o,3)),U=vt().multiplyQuaternions(R,new jn().setFromEuler(new cn(o[7]+c.tp[0]+m*.012,o[6]+c.ty[0],o[8]+c.tr[0],"YXZ")));for(let D=0;D<2;D++){let k=D?32:24,G=this.leg[D],Q=this.feet[D],L=Math.min(1,o[D?41:40]),P=Math.max(0,o[k+3])*1+Q.l*2.2,W=vt().setFromAxisAngle(Lu,Q.y),ee=vt().multiplyQuaternions(W,vt().setFromAxisAngle(am,P)),te=Q.p.clone();te.y=G.ay+Q.l;let ne=te.clone().add(G.toe.clone().applyQuaternion(W)),we=ne.clone().sub(G.toe.clone().applyQuaternion(ee)),E=v(pt(o[k],o[k+1],o[k+2]));E.y=Math.max(E.y,G.ay*.9),T[D]={p:we.lerp(E,L),q:ee,tq:W,air:L}}x.y=C;for(let D=0;D<2;D++)for(let k=0;k<2;k++){if(T[k].air>.3)continue;let G=this.leg[k],Q=h[G.o].clone().sub(h[0]).applyQuaternion(R).add(x),L=Q.distanceTo(T[k].p),P=(G.l1+G.l2)*.992;L>P&&(x.y-=(L-P)*1.05)}x.y=Math.max(x.y,.13*l),d[0].copy(R),u[0].copy(x);let b=(D,k)=>u[D].copy(h[D]).sub(h[k]).applyQuaternion(d[k]).add(u[k]);b(1,0),d[1].copy(R).slerp(U,.3),b(2,1),d[2].copy(R).slerp(U,.68),b(3,2),d[3].copy(U),b(4,3);let M=o[9]-o[3]-o[6],I=Math.atan2(Math.sin(M),Math.cos(M)),z=Math.max(-1.35,Math.min(1.35,I))-I,V=vt().setFromEuler(new cn(o[10]*.6+c.hp[0]+c.tp[0]*.4,this.yaw+o[9]+z+c.hy[0]+(r.look||0),o[11]+c.hr[0],"YXZ"));(o[4]<-.9||r.limp)&&V.copy(U).multiply(vt().setFromEuler(new cn(o[10]+c.hp[0],o[9]+c.hy[0],o[11]+c.hr[0],"YXZ"))),d[4].copy(U).slerp(V,.45),b(5,4),d[5].copy(V);let X=o[3]+o[6]+c.ty[0],J=Math.atan2(Math.sin(X),Math.cos(X)),j=.6+.4*Math.min(1,Math.max(0,(Math.abs(J)-1.2)/.9)),ae=vt().setFromEuler(new cn((o[4]+o[7])*.6,this.yaw+X-J*(1-j),(o[5]+o[8])*.6,"YXZ"));o[4]<-.9&&ae.copy(g).slerp(U,.6);let q=s?o[44]*(s.w??1):0;for(let D=0;D<2;D++){let k=this.arm[D],G=D?18:12,Q=D?12:6,L=D?"r":"l",P=pt(o[G],o[G+1]+(f?Math.sin(this.t*3.1+D*1.7)*.006:0),o[G+2]).multiplyScalar(l).applyQuaternion(ae).add(u[4]),W=pt(o[G+3],o[G+4],o[G+5]).applyQuaternion(ae).normalize();if(s&&s.limb==L+"h"&&q>0){let Z=s.p.clone(),Ue=Z.clone().sub(u[4]).normalize();P.lerp(Z.addScaledVector(Ue,-(this.b.cfg.hands=="gloves"?.2:.13)*l),q)}b(Q,3);let ee=pt().copy(h[k.o]).sub(h[Q]).applyQuaternion(U).add(u[Q]),te=P.clone().sub(ee).normalize().applyQuaternion(vt().copy(U).invert());d[Q].copy(U).multiply(vt().slerp(vt().setFromUnitVectors(k.d0,te),.2)),b(k.o,Q);let ne=u[k.o],we=P.clone().sub(ne),E=we.length(),Le=(k.l1+k.l2)*.996;E>Le&&(we.multiplyScalar(Le/E),E=Le);let Ae=Math.abs(k.l1-k.l2)+.06;E<Ae&&(we.normalize().multiplyScalar(Ae),E=Ae),we.normalize();let le=W.clone().addScaledVector(we,-W.dot(we)).normalize(),oe=(k.l1*k.l1+E*E-k.l2*k.l2)/(2*k.l1*E),Ge=Math.sqrt(Math.max(0,1-oe*oe)),de=ne.clone().addScaledVector(we,oe*k.l1).addScaledVector(le,Ge*k.l1),Oe=ne.clone().addScaledVector(we,E),ft=pt().crossVectors(le,we).normalize();if(s&&s.limb==L+"e"&&q>0){let Z=s.p.clone().sub(ne).normalize(),Ue=ne.clone().addScaledVector(Z,k.l1);de.lerp(Ue,q).sub(ne).normalize().multiplyScalar(k.l1).add(ne);let ge=u[4].clone().addScaledVector(pt(D?.05:-.05,.02,.16).applyQuaternion(ae),l).sub(de).normalize();Oe=de.clone().addScaledVector(ge,k.l2),ft=pt().crossVectors(de.clone().sub(ne),Oe.clone().sub(de)).normalize()}let ht=de.clone().sub(ne).normalize(),A=Oe.clone().sub(de).normalize(),y=us(ht,ft,vt()).multiply(k.u0),H=vt().copy(d[Q]).multiply(vt().setFromUnitVectors(k.d0,ht.clone().applyQuaternion(vt().copy(d[Q]).invert())));d[k.o].copy(H).slerp(y,.5),d[k.o+1].copy(y),u[k.o+1].copy(h[k.o+1]).sub(h[k.o]).applyQuaternion(y).add(ne);let K=us(A,ft,vt()).multiply(k.v0),re=(o[D?43:42]+.35)*(D?-1:1);d[k.o+2].copy(K),u[k.o+2].copy(de),d[k.o+3].copy(vt().setFromAxisAngle(A,re*.5)).multiply(K),u[k.o+3].copy(h[k.o+3]).sub(h[k.o+2]).applyQuaternion(K).add(de),d[k.o+4].copy(vt().setFromAxisAngle(A,re)).multiply(K),u[k.o+4].copy(Oe)}let me=this.yaw+o[3]+.5;for(let D=0;D<2;D++){let k=this.leg[D],G=D?32:24,Q=T[D],L=D?"r":"l",P=Q.air>.5?R:g;b(k.o,0);let W=u[k.o],ee=Q.p;if(s&&s.limb==L+"f"&&q>0){let K=s.p.clone(),re=K.clone().sub(W).normalize();K.addScaledVector(re,-(s.heel?.1:.05)*l),ee.lerp(K,q)}let te=pt(o[D?37:29],o[D?38:30],o[D?39:31]).applyQuaternion(Q.air>.5?g:vt().setFromAxisAngle(Lu,me+Math.atan2(Math.sin(this.feet[D].y-me),Math.cos(this.feet[D].y-me))*.5)).normalize(),ne=ee.clone().sub(W),we=ne.length(),E=(k.l1+k.l2)*.997;we>E&&(we=E),we=Math.max(we,.16),ne.normalize();let Le=te.addScaledVector(ne,-te.dot(ne)).normalize(),Ae=(k.l1*k.l1+we*we-k.l2*k.l2)/(2*k.l1*we),le=Math.sqrt(Math.max(0,1-Ae*Ae)),oe=W.clone().addScaledVector(ne,Ae*k.l1).addScaledVector(Le,le*k.l1),Ge=W.clone().addScaledVector(ne,we),de=pt().crossVectors(Le,ne).normalize();if(s&&s.limb==L+"k"&&q>0){let K=s.p.clone().sub(W).normalize();oe.lerp(W.clone().addScaledVector(K,k.l1),q).sub(W).normalize().multiplyScalar(k.l1).add(W);let re=pt(0,-1,-.45).applyQuaternion(g).normalize();Ge=oe.clone().addScaledVector(re,k.l2),de=pt().crossVectors(pt(0,0,1).applyQuaternion(g),oe.clone().sub(W).normalize()).normalize(),de.lengthSq()<.1&&de.set(1,0,0).applyQuaternion(g),de=pt(1,0,0).applyQuaternion(g)}let Oe=oe.clone().sub(W).normalize(),ft=Ge.clone().sub(oe).normalize(),ht=us(Oe,de,vt()).multiply(k.u0),A=vt().copy(R).multiply(vt().setFromUnitVectors(k.d0,Oe.clone().applyQuaternion(vt().copy(R).invert())));d[k.o].copy(A).slerp(ht,.55),d[k.o+1].copy(ht),u[k.o+1].copy(h[k.o+1]).sub(h[k.o]).applyQuaternion(ht).add(W);let y=us(ft,de,vt()).multiply(k.v0);d[k.o+2].copy(y),u[k.o+2].copy(oe),u[k.o+3].copy(Ge);let H=vt().copy(y).multiply(vt().setFromAxisAngle(am,o[D?43:42]));d[k.o+3].copy(Q.q).slerp(H,Q.air),u[k.o+4].copy(h[k.o+4]).sub(h[k.o+3]).applyQuaternion(d[k.o+3]).add(Ge),d[k.o+4].copy(Q.tq).slerp(H,Q.air)}this.init=!0;let Se=pt(1,1,1);for(let D=0;D<28;D++)this.b.bones[D].matrixWorld.compose(u[D],d[D],Se);let Pe=u[5].clone().sub(this.hp||u[5]).divideScalar(Math.max(e,.001));this.hp=u[5].clone(),Pe.length()>15&&Pe.set(0,0,0),this.sw.lerp(Pe.multiplyScalar(-.012),1-Math.exp(-9*e)),this.b.u.uSway.value.copy(this.sw)}point(e){let t=this.wp,n=this.wq,s=this.b.J,r=this.s;switch(e){case"head":return pt(0,.075,.075).multiplyScalar(r).applyQuaternion(n[5]).add(t[5]);case"chin":return pt(0,-.005,.085).multiplyScalar(r).applyQuaternion(n[5]).add(t[5]);case"body":return pt(0,-.01,.12).multiplyScalar(r).applyQuaternion(n[2]).add(t[2]);case"leg":return t[18].clone().lerp(t[20],.8);case"lh":return s[28].clone().sub(s[11]).applyQuaternion(n[11]).add(t[11]);case"rh":return s[32].clone().sub(s[17]).applyQuaternion(n[17]).add(t[17]);case"lf":return t[22].clone();case"rf":return t[27].clone().lerp(t[26],.4);case"re":return t[15].clone();case"le":return t[9].clone();case"rk":return t[25].clone();case"lk":return t[20].clone()}return t[3].clone()}};var vi={coliseum:{n:"The Coliseum",d:"Sold-out bowl, one spotlight",key:["#ffe6c0",420],pos:[1.6,9.5,4.6],hemi:["#51627f","#8a7355",.55],fog:["#070a10",.018],rimA:[.45,.75,1.5],rimB:[1.5,1.05,.6],exp:1.18,crowd:1},soi:{n:"Neon Soi",d:"Bangkok back-street, light rain",key:["#ffd9d0",300],pos:[-2,8,4],hemi:["#5b3f86","#1f4a55",.8],fog:["#120a1c",.03],rimA:[.2,1.3,1.5],rimB:[1.7,.35,.9],exp:1.02,crowd:.8},warehouse:{n:"The Yard",d:"Underground warehouse, bare bulbs",key:["#ffcf8f",340],pos:[.6,7.5,3.4],hemi:["#6a5844","#33281e",.7],fog:["#120d09",.03],rimA:[1.2,.75,.35],rimB:[1.6,.9,.4],exp:1,crowd:.8},rooftop:{n:"Skyline Rooftop",d:"Forty floors up, helipad lights",key:["#e2ebff",330],pos:[2.5,9,4],hemi:["#38507a","#3a3340",.9],fog:["#0c1322",.009],rimA:[.5,.85,1.8],rimB:[1.8,.7,.35],exp:1.05,crowd:.35},temple:{n:"Temple of Eight Limbs",d:"Ruins at first light",key:["#ffd2a0",400],pos:[-7,6.5,5],hemi:["#b9a6ae","#6d5f50",.95],fog:["#c4937a",.011],rimA:[1.9,1,.5],rimB:[.7,.75,1.1],exp:.95,crowd:.25},gym:{n:"Eight Count Gym",d:"Old ring, morning light",key:["#fff0d8",320],pos:[2.5,7.5,4],hemi:["#a9b7c4","#6b5a48",1.3],fog:["#23262a",.012],rimA:[.7,.9,1.2],rimB:[1.1,.95,.75],exp:1,crowd:0},fadedome:{n:"Fade World Arena",d:"The title fight",key:["#fff2dc",470],pos:[1.5,10,3.4],hemi:["#4a5f8c","#7a6a4a",.7],fog:["#06080f",.014],rimA:[.4,.8,1.9],rimB:[1.9,1.3,.4],exp:1.05,crowd:1.3}},lt=(i=>()=>(i=i*16807%2147483647)/2147483647)(4242),et=(i,e=.8,t=0,n={})=>new Bn({color:i,roughness:e,metalness:t,...n}),Gn=(i,e=1)=>new hi({color:new Ce(i).multiplyScalar(e)}),mt=(i,e,t,n,s=0,r=0,o=0)=>{let a=new $e(new Wi(i,e,t),n);return a.position.set(s,r,o),a},nn=(i,e,t,n,s=0,r=0,o=0,a=20)=>{let c=new $e(new ks(i,e,t,a),n);return c.position.set(s,r,o),c};function ds(i,e,t){let n=et("#fff",.8);return n.onBeforeCompile=s=>{s.uniforms.cA={value:new Ce(e)},s.uniforms.cB={value:new Ce(t)},s.vertexShader=`varying vec3 vW;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`);let r={concrete:"float a=fbm(p*.7),b=fbm(p*3.3+9.),c=vn(p*60.);float cr=sst(.006,.0,abs(fbm(p*.8+4.)-.5))*sst(.45,.6,vn(p*.5));vec3 col=mix(cA,cB,sst(.3,.7,a*.65+b*.4));col*=.82+.25*c;col*=1.-cr*.55;float st=sst(.62,.7,fbm(p*1.3+20.));col*=1.-st*.35;gR=.62+.3*b-st*.25;gH=c*.003-cr*.02+b*.01;",wet:"float a=fbm(p*.6),b=fbm(p*4.),c=vn(p*90.);float pd=sst(.46,.56,fbm(p*.42+3.));vec3 col=mix(cA,cB,b)*(.7+.4*c);col*=mix(1.,.45,pd);gR=mix(.6,.05,pd);gH=(c*.004+b*.01)*(1.-pd);",stone:"vec2 g=p.xz/1.15;float row=floor(g.y);g.x+=.5*mod(row,2.);vec2 f=fract(g);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float id=h31(vec3(floor(g),1.));float j=sst(.0,.035,e+.012*vn(p*18.));float b=fbm(p*5.);vec3 col=mix(cA,cB,id*.6+b*.5)*(.75+.35*vn(p*40.));float ms=sst(.55,.7,fbm(p*1.1))*(1.-j*.5);col=mix(col,vec3(.12,.14,.05),ms*.45);col*=.35+.65*j;gR=.85;gH=j*.03+b*.015;",canvas:"float w=sin(p.x*900.)*sin(p.z*900.);float b=fbm(p*1.6);vec3 col=mix(cA,cB,sst(.45,.75,b)*.5);float r=length(p.xz);col=mix(col,cB,sst(.03,.0,abs(r-1.55))*.9);col*=.9+.12*vn(p*30.);float st=sst(.64,.68,fbm(p*4.+7.));col=mix(col,col*vec3(.72,.55,.5),st*.5);gR=.85;gH=b*.006;",roof:"float a=fbm(p*.8),c=vn(p*120.);vec3 col=mix(cA,cB,a)*(.7+.5*c);float r=length(p.xz);float ln=sst(.07,.05,abs(r-4.2));vec2 q=abs(p.xz);float H=max(step(abs(q.x-1.),.17)*step(q.y,1.9),step(q.y,.17)*step(q.x,1.));float wr=.55+.45*sst(.35,.55,fbm(p*6.));col=mix(col,vec3(.72,.62,.25),ln*wr);col=mix(col,vec3(.6),H*wr*.8);float pd=sst(.56,.62,fbm(p*.6+8.));col*=1.-.4*pd;gR=mix(.8,.18,pd);gH=c*.004*(1.-pd);"}[i];s.uniforms.uT2=Gr,s.fragmentShader=`varying vec3 vW;uniform vec3 cA,cB;uniform float uT2;float gR,gH;
`+Hn+s.fragmentShader.replace("#include <color_fragment>",`{vec3 p=vec3(vW.x,0.,vW.z);${r}diffuseColor.rgb=col;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 sp=-vViewPosition;vec2 d=vec2(dFdx(gH),dFdy(gH));vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,normal),r2=cross(normal,a);float t=dot(a,r1);vec3 g=sign(t)*(d.x*r1+d.y*r2);normal=normalize(abs(t)*normal-g);}")},n.customProgramCacheKey=()=>"fl"+i,n}var Gr={value:0},Ml={value:0};function bl(i,e={}){let t=document.createElement("canvas");t.width=e.w||512,t.height=e.h||128;let n=t.getContext("2d");e.bg&&(n.fillStyle=e.bg,n.fillRect(0,0,t.width,t.height)),n.fillStyle=e.c||"#fff",n.textAlign="center",n.textBaseline="middle";let s=e.s||90;for(n.font=`${e.f||"italic 900"} ${s}px "Barlow Condensed",sans-serif`;n.measureText(i).width>t.width*.92&&s>10;)n.font=`${e.f||"italic 900"} ${s-=4}px "Barlow Condensed",sans-serif`;e.gl&&(n.shadowColor=e.c,n.shadowBlur=22),n.fillText(i,t.width/2,t.height/2),n.fillText(i,t.width/2,t.height/2),e.bd&&(n.strokeStyle=e.c,n.lineWidth=6,n.strokeRect(8,8,t.width-16,t.height-16));let r=new os(t);return r.colorSpace=rn,r}function $o(i,e,t){let n=[],s=new Jn(.115,8,7);s.scale(.88,1.1,1),s.translate(0,1.62,0);let r=new Is(.17,.42,3,9);r.scale(1.35,1,.8),r.translate(0,1.2,0);let o=new ks(.17,.13,.95,7);o.translate(0,.47,0);let a=new Is(.05,.5,2,6);a.rotateZ(.35),a.translate(.29,1.15,.03);let c=new Is(.05,.5,2,6);c.rotateZ(-.35),c.translate(-.29,1.15,.03);let l=[],h=[],u=[],d=[];for(let[_,T]of[[s,0],[r,1],[o,2],[a,3],[c,3]]){let x=l.length/3;l.push(..._.attributes.position.array),h.push(..._.attributes.normal.array);for(let w=0;w<_.attributes.position.count;w++)u.push(T);for(let w of _.index.array)d.push(w+x)}let f=new Tt;f.setAttribute("position",new Qe(l,3)),f.setAttribute("normal",new Qe(h,3)),f.setAttribute("aP",new Qe(u,1)),f.setIndex(d);let g=et("#fff",.9);g.onBeforeCompile=_=>{_.uniforms.uT2=Gr,_.uniforms.uX=Ml,_.vertexShader=`attribute float aP;attribute vec4 aR;varying vec3 vC;uniform float uT2,uX;
`+_.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;float e=.25+uX;transformed.y+=abs(sin(uT2*(2.4+aR.x*2.)+aR.y*20.))*.09*e;transformed.x+=sin(uT2*1.3+aR.y*30.)*.03;
  if(aP>2.5&&aR.z>.93-uX*.6){transformed.y=1.2+(1.35-transformed.y)*1.1+.2+sin(uT2*7.+aR.y*30.)*.05*e;}
  vec3 sk=mix(vec3(.3,.18,.12),vec3(.09,.045,.03),aR.x);vec3 cl=.012+.11*vec3(fract(aR.y*7.3),fract(aR.y*3.7),fract(aR.y*5.1));cl=mix(vec3(dot(cl,vec3(.33))),cl,.45);vC=aP<.5?mix(sk,sk*.12,step(1.66,position.y)):aP<1.5?cl:aP<2.5?cl*.3+.01:cl;`),_.fragmentShader=`varying vec3 vC;
`+_.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let v=new Tr(f,g,e.length),m=new Ft,p=new Float32Array(e.length*4);return e.forEach(([_,T,x,w],C)=>{m.position.set(_,T,x),m.rotation.y=w??Math.atan2(-_,-x),m.scale.setScalar(.92+lt()*.16),m.updateMatrix(),v.setMatrixAt(C,m.matrix);for(let R=0;R<4;R++)p[C*4+R]=lt()}),f.setAttribute("aR",new qi(p,4)),v.frustumCulled=!1,i.add(v),v}function Sl(i,e,t="#dfe9ff",n=1){let s=new Tt,r=[],o=[];for(let l of e)r.push(...l),o.push(lt());s.setAttribute("position",new Qe(r,3)),s.setAttribute("aR",new Qe(o,1));let a=new _t({transparent:!0,depthWrite:!1,blending:Zn,uniforms:{uT:Gr,uX:Ml,c:{value:new Ce(t)},s:{value:n}},vertexShader:"attribute float aR;varying float vA;uniform float uT,uX,s;void main(){vec4 v=modelViewMatrix*vec4(position+vec3(sin(uT*1.1+aR*40.)*.05,sin(uT*1.7+aR*70.)*.04,0.),1.);gl_Position=projectionMatrix*v;gl_PointSize=s*(.6+aR*.9)*clamp(150./-v.z,2.,16.);vA=(.55+.45*sin(uT*(1.+aR*3.)+aR*50.))*(.55+.45*aR)+uX*step(.8,fract(aR*17.+floor(uT*12.)*.37))*2.;}",fragmentShader:"varying float vA;uniform vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+.25*exp(-d*3.);gl_FragColor=vec4(c*a*vA*1.7,1.);}"}),c=new Po(s,a);c.frustumCulled=!1,i.add(c)}function Yo(i,e,t,n,s,r,o,a,c=.12){let l=Math.hypot(e-s,t,n-r),h=new ks(.18,o,l,40,1,!0);h.translate(0,-l/2,0);let u=new _t({transparent:!0,depthWrite:!1,side:Gt,blending:Zn,uniforms:{uT:Gr,c:{value:new Ce(a)},i:{value:c}},vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:Hn+"varying vec2 u;varying vec3 n,v;uniform vec3 c;uniform float uT,i;void main(){float e=pow(abs(dot(n,v)),1.8);float s=.55+.65*vn(vec3(u.x*46.,u.y*.7,uT*.12))*vn(vec3(u.x*17.,2.,uT*.07))*2.;gl_FragColor=vec4(c*i*e*s*pow(u.y,1.25),1.);}"}),d=new $e(h,u);return d.position.set(e,t,n),d.quaternion.setFromUnitVectors(new F(0,-1,0),new F(s-e,-t,r-n).normalize()),i.add(d),d}var Ys=(i,e,t,n)=>Array.from({length:i},()=>{let s=lt()*6.283,r=e+lt()*(t-e);return[Math.cos(s)*r,n,Math.sin(s)*r]});function lm(i,e,t,n=1.35){let s=et("#1b1e24",.4,.6);for(let[r,o]of[[1,1],[1,-1],[-1,1],[-1,-1]]){i.add(nn(.05,.05,n+.15,s,r*e,(n+.15)/2,o*e));for(let a=0;a<4;a++)i.add(mt(.16,.13,.16,et(t[r*o>0?0:1],.5),r*e*.985,.38+a*.31,o*e*.985))}for(let r=0;r<4;r++){let o=et(t[r%t.length],.55),a=.38+r*.31;for(let c of[-1,1]){let l=nn(.017,.017,e*2,o,0,a,c*e,8);l.rotation.z=Math.PI/2;let h=nn(.017,.017,e*2,o,c*e,a,0,8);h.rotation.x=Math.PI/2,l.userData.sd=[0,0,c],h.userData.sd=[c,0,0],i.add(l,h)}}}var dm={coliseum(i,e,t){let n=et(t?"#2c3a58":"#333e50",.85),s=et("#55637a",.6,.2),r=new $e(new as(16,64).rotateX(-Math.PI/2),t?ds("concrete","#23262e","#15181f"):ds("concrete","#a3927b","#6f6557"));r.receiveShadow=!0,i.add(r);let o=(h,u)=>i.add(new $e(new Er(h.map(d=>new ze(...d)),64),u));hm(n),hm(s);let a=[],c=[];for(let h=0;h<3;h++){let u=15.5+h*7.5,d=0+h*4.6;o([[u,d],[u,d+1.25],[u+.3,d+1.3],[u+.35,d+1.1]],s),o([[u+.35,d+1],[u+6.5,d+4.1],[u+6.9,d+4.4]],n);for(let f=0;f<5;f++){let g=u+.9+f*1.15,v=d+.45+f*.56,m=Math.floor(g*6.283/.95);for(let p=0;p<m;p++){let _=p/m*6.283+lt()*.03;if(_/6.283*12%1<.09)continue;let x=Math.cos(_)*g,w=Math.sin(_)*g;h<2&&lt()<(e?.62:.34)*(h?.55:1)&&a.push([x,v-.25,w]),lt()<.4&&c.push([x,v+1.15+lt()*.3,w])}}for(let f=0;f<12;f++){let g=(f+.045)/12*6.283,v=new an;v.rotation.y=-g,v.add(mt(.2,1.7,1.7,s,u+6.85,d+4.95,0),mt(.1,1.2,.75,et("#0c0f14",.9),u+6.72,d+4.75,0),mt(.14,.07,1.1,Gn("#ffc98a",1.6),u+6.68,d+5.5,0));for(let m=0;m<9;m++)v.add(mt(.7,.12,1.25,s,u+.9+m*.66,d+1.2+m*.36,0));i.add(v)}}for(let h=0;h<12;h++){let u=(h+.55)/12*6.283,d=new an;d.rotation.y=-u;let f=mt(.7,9,.9,s,23.3,8.5,0);d.add(f);let g=mt(.7,11,.9,s,20.4,16.2,0);g.rotation.z=.62,d.add(g),i.add(d)}let l=et("#20262f",.5,.5);for(let[h,u]of[[9,13],[9,14],[13,16]]){let d=new $e(new Cr(h,.1,6,64),l);d.rotation.x=Math.PI/2,d.position.y=u,i.add(d)}for(let h=0;h<24;h++){let u=h/24*6.283,d=nn(.05,.05,1.05,l,Math.cos(u)*9,13.5,Math.sin(u)*9,6);if(i.add(d),h%3==0){let f=mt(.7,.35,.5,Gn(t?"#cfe0ff":"#ffe3b8",2.4),Math.cos(u)*8.7,12.7,Math.sin(u)*8.7);f.lookAt(0,3,0),i.add(f),h%6==0&&Yo(i,Math.cos(u)*8.6,12.5,Math.sin(u)*8.6,Math.cos(u+2.6)*2,Math.sin(u+2.6)*2,2.2,t?"#9fc0ff":"#ffdca8",.1)}}Yo(i,0,14.5,-.5,0,-.4,5.4,"#ffe4bd",.3),$o(i,a),Sl(i,c,"#e6eeff",1.7)},fadedome(i,e){dm.coliseum(i,e,1);let t=mt(8.6,1,8.6,et("#11141b",.6),0,-.505,0);i.add(t);let n=new $e(new tn(8.4,8.4).rotateX(-Math.PI/2),ds("canvas","#8f8c84","#2b62b8"));n.position.y=.004,n.receiveShadow=!0,i.add(n),lm(i,4.1,["#f2c321","#c4442f","#e8e4da","#2b62b8"]);let s=bl("FADE",{w:1024,h:512,s:420,c:"#f2f5ff",bg:"#070b18",gl:1});for(let r=0;r<4;r++){let o=new $e(new tn(6.4,3.2),new hi({map:s})),a=r*Math.PI/2;o.position.set(Math.sin(a)*3.3,10,Math.cos(a)*3.3),o.rotation.y=a,o.rotation.x=0,i.add(o)}i.add(mt(6.4,3.4,6.4,et("#0a0d14",.6),0,10,0));for(let r=0;r<40;r++){let o=r/40*6.283,a=mt(.1,.35,2.1,Gn(r%2?"#2b62ff":"#ffb52b",.9),Math.cos(o)*15.35,.7,Math.sin(o)*15.35);a.rotation.y=-o,i.add(a)}},soi(i,e){let t=new $e(new tn(70,70).rotateX(-Math.PI/2),ds("wet","#2c2b33","#1a1a20"));t.receiveShadow=!0,i.add(t);let n=["#ff3d7f","#21e0ff","#ffd23d","#8a5cff","#2bff9a"],s=["\u0E21\u0E27\u0E22\u0E44\u0E17\u0E22","FADE","\u0E23\u0E32\u0E0A\u0E32","24 \u0E0A\u0E21.","\u0E01\u0E4B\u0E27\u0E22\u0E40\u0E15\u0E35\u0E4B\u0E22\u0E27","BAR","\u0E19\u0E27\u0E14\u0E44\u0E17\u0E22","\u0E42\u0E23\u0E07\u0E41\u0E23\u0E21","FIGHT NIGHT","\u0E01\u0E32\u0E41\u0E1F"],r=[et("#2a2430",.9),et("#1f2830",.9),et("#31262a",.9)];for(let o=0;o<26;o++){let a=o/26*6.283,c=15+lt()*3,l=9+lt()*13,h=4.2,u=new an;u.position.set(Math.cos(a)*c,0,Math.sin(a)*c),u.lookAt(0,0,0),u.add(mt(h,l,4,r[o%3],0,l/2,-2));for(let g=3.4;g<l-1;g+=1.7)for(let v=-1.4;v<=1.4;v+=1.4)lt()<.55&&u.add(mt(.8,1,.06,Gn(lt()<.6?"#ffc27a":lt()<.5?"#8fd8ff":"#ff9ac0",.18+lt()*.5),v,g,.03));let d=n[o%5],f=new $e(new tn(o%3?3.1:1,o%3?.85:3),new hi({map:o%3?bl(s[o%10],{c:d,gl:1,bd:1,bg:"#0a0710"}):bl("\u0E21\u0E27\u0E22",{c:d,gl:1,bd:1,bg:"#0a0710",w:160,h:420,s:110}),color:new Ce(1.9,1.9,1.9)}));if(f.position.set(o%3?0:1.7,o%3?2.95+lt()*2:4.6,o%3?.45:.7),o%3||(f.rotation.y=.5),u.add(f),o%2){let g=mt(3.6,.08,1.7,et(n[(o+2)%5],.8),0,2.35,.9);g.rotation.x=.2,u.add(g,mt(3.2,.95,.9,et("#4a3426",.8),0,.47,1));for(let v=0;v<4;v++){let m=new $e(new Jn(.07,8,6),Gn("#ffcf8a",3));m.position.set(-1.3+v*.85,2.1,1.5),u.add(m)}}i.add(u)}for(let o=0;o<9;o++){let a=o/9*6.283,c=a+2.5+lt()*.8;for(let l=1;l<14;l++){let h=l/14,u=Math.cos(a)*13*(1-h)+Math.cos(c)*13*h,d=Math.sin(a)*13*(1-h)+Math.sin(c)*13*h,f=6.6-Math.sin(h*3.14)*1.4,g=new $e(new Jn(l%3?.05:.2,10,8),Gn(l%3?"#ffd9a0":["#ff5a3c","#ffb03c","#ff3d7f"][o%3],l%3?2.4:1.3));l%3||(g.scale.y=.8),g.position.set(u,f,d),i.add(g)}}$o(i,Ys(e?330:160,6.6,11.5,0)),Sl(i,Ys(90,7,11.5,1.5)),P_(i,e?900:400)},warehouse(i,e){let t=new $e(new tn(60,60).rotateX(-Math.PI/2),ds("concrete","#75695b","#4a4239"));t.receiveShadow=!0,i.add(t);let n=et("#5b382b",.95);n.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 vW;
`+Hn+l.fragmentShader.replace("#include <color_fragment>","{vec2 g=vec2(vW.x+vW.z,vW.y)*vec2(3.6,9.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float m=step(.05,f.x)*step(.12,f.y);float id=h31(vec3(floor(g),2.));diffuseColor.rgb*=mix(1.6,.6+.8*id,m)*(.6+.6*fbm(vW*1.2));}")};for(let l=0;l<4;l++){let h=new an;h.rotation.y=l*Math.PI/2,h.add(mt(34,10,.5,n,0,5,-17));for(let u=-2;u<=2;u++)if(h.add(mt(.5,10,.6,et("#2b2a2c",.6,.4),u*7,5,-16.5)),u<2){h.add(mt(4,2.4,.1,Gn(l%2?"#5f7fa8":"#40536e",.35),u*7+3.5,6.8,-16.7));for(let d=0;d<4;d++)h.add(mt(.08,2.4,.14,et("#17171a"),u*7+1.9+d*1.05,6.8,-16.65))}i.add(h)}for(let l=-3;l<=3;l++)i.add(mt(34,.35,.25,et("#2a2623",.6,.4),0,9.3,l*5));for(let[l,h]of[[-5,-4],[5,-4],[-5,4],[5,4],[0,-9],[0,0]]){i.add(nn(.012,.012,4,et("#111"),l,8,h,5),nn(.07,.42,.28,et("#23211f",.5,.5),l,6,h));let u=new $e(new Jn(.13,12,8),Gn("#ffc27a",5));u.position.set(l,5.87,h),i.add(u),Yo(i,l,5.9,h,l,h,2.6,"#ffb868",.07)}let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.strokeStyle="#aab",r.lineWidth=5,r.beginPath(),r.moveTo(0,0),r.lineTo(64,64),r.moveTo(64,0),r.lineTo(0,64),r.stroke();let o=new os(s);o.wrapS=o.wrapT=xr,o.repeat.set(26,14),o.anisotropy=8;let a=new Bn({map:o,transparent:!0,alphaTest:.35,side:Gt,color:"#8d8a86",metalness:.6,roughness:.45});for(let l=0;l<8;l++){let h=l/8*6.283+.39,u=new an;u.rotation.y=-h;let d=4.35;if(l!=1&&l!=2){let f=new $e(new tn(d,2),a);f.rotation.y=Math.PI/2,f.position.set(5.25,1,0),u.add(f)}u.add(nn(.05,.05,2.1,et("#3a3a3d",.4,.7),5.25,1.05,d/2)),i.add(u)}let c=et("#6e4d2c",.9);for(let l=0;l<34;l++){let h=lt()*6.283,u=12.5+lt()*2.5,d=.9+lt()*.5,f=mt(d,d,d,c,Math.cos(h)*u,d/2+(lt()<.35?1.1:0),Math.sin(h)*u);f.rotation.y=lt(),i.add(f)}$o(i,Ys(e?330:170,6.1,11.5,0)),Sl(i,Ys(80,6.4,11,1.55))},rooftop(i,e){let t=new $e(new as(11.5,48).rotateX(-Math.PI/2),ds("roof","#4a4d55","#34373f"));t.receiveShadow=!0,i.add(t),um(i,["#05080f","#101a33","#3a2c4a","#7a4a52"],1);for(let l=0;l<48;l++){let h=l/48*6.283;i.add(mt(.12,.12,.12,Gn(l%2?"#ff5a3c":"#ffd08a",3.2),Math.cos(h)*11.2,.3,Math.sin(h)*11.2))}let n=new $e(new Cr(11.5,.28,8,64),et("#5a5d66",.8));n.rotation.x=Math.PI/2,n.position.y=.1,i.add(n),i.add(nn(11.6,11.6,30,et("#1b1f29",.7),0,-15.1,0,48));let s=new Wi(1,1,1);s.translate(0,.5,0);let r=et("#141a26",.35,.3);r.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vL,vNn;varying float vS;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=position*sc;vNn=normal;vS=instanceMatrix[3].x;`),l.fragmentShader=`varying vec3 vL,vNn;varying float vS;
`+Hn+l.fragmentShader.replace("#include <emissivemap_fragment>","{vec2 g=abs(vNn.y)>.5?vec2(0.):vec2(abs(vNn.x)>.5?vL.z:vL.x,vL.y)*vec2(1.25,.8);vec2 f=fract(g);float id=h31(vec3(floor(g),floor(vS)));float w=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.85)*step(.52,id)*step(abs(vNn.y),.5);totalEmissiveRadiance+=w*mix(vec3(1.,.66,.34),vec3(.55,.75,1.),step(.86,id))*(.25+fract(id*17.)*1.0);}")};let o=e?230:140,a=new Tr(s,r,o),c=new Ft;for(let l=0;l<o;l++){let h=lt()*6.283,u=28+lt()*95,d=18+lt()*lt()*75;c.position.set(Math.cos(h)*u,-32,Math.sin(h)*u),c.scale.set(6+lt()*9,d,6+lt()*9),c.rotation.y=(lt()*4|0)*.39,c.updateMatrix(),a.setMatrixAt(l,c.matrix)}a.frustumCulled=!1,i.add(a);for(let[l,h]of[[-8.5,-5],[8.8,-4.5],[-6.8,-8]])i.add(mt(2.4,1.5,1.7,et("#5d636d",.5,.5),l,.75,h),nn(.55,.55,.12,et("#2a2d33",.4,.6),l,1.56,h));for(let l of[-1,1]){i.add(nn(.05,.07,4.6,et("#444a55",.5,.6),l*7.4,2.3,-7.2));let h=mt(.9,.5,.2,Gn("#dfe8ff",4),l*7.4,4.6,-7.1);h.lookAt(0,1,0),i.add(h),Yo(i,l*7.4,4.6,-7.1,0,0,2.4,"#b9ccff",.07)}$o(i,Ys(e?95:60,7.2,10.2,0)),Sl(i,Ys(34,7.4,10,1.55))},temple(i,e){um(i,["#5a6fa0","#d79a86","#ffbf7d","#ffdca0"],0);let t=new $e(new as(60,48).rotateX(-Math.PI/2),et("#7a6a48",1));t.position.y=-.62,i.add(t);let n=new $e(new as(10,8).rotateX(-Math.PI/2),ds("stone","#b09a7c","#8a765c"));n.receiveShadow=!0,i.add(n);let s=et("#a78e70",.95),r=et("#8a7257",.95);i.add(nn(10,10.4,.3,s,0,-.155,0,8),nn(10.9,11.4,.32,r,0,-.46,0,8));let o=(h,u,d,f,g,v=1)=>{let m=new $e(new Er(h.map(p=>new ze(...p)),28),u);m.position.set(d,f,g),m.scale.setScalar(v),i.add(m)},a=[[3.4,0],[3.4,.7],[3,.8],[3,1.5],[2.6,1.6],[2.7,2.2],[2.3,2.4],[2.35,3.2],[2,4.3],[1.3,5.2],[.9,5.5],[.95,6],[.7,6.1],[.6,6.8],[.45,7.6],[.3,8.8],[.12,10.4],[0,11.5]];o(a,s,0,-.6,-27,1.5),o(a,r,-17,-.6,-24,1.05),o(a,r,17,-.6,-24,1.05),o(a,s,-30,-.6,4,1.2),o(a,s,29,-.6,8,1.2),o(a,r,3,-.6,30,1.2);for(let h=0;h<8;h++){let u=(h+.5)/8*6.283,d=[5,3.1,5.4,1.7,4.6,5.2,2.4,5][h],f=Math.cos(u)*9.2,g=Math.sin(u)*9.2;i.add(mt(1.25,.4,1.25,r,f,.2,g),nn(.42,.48,d,s,f,.4+d/2,g,14)),d>4&&i.add(mt(1.15,.35,1.15,r,f,d+.55,g));let v=new $e(new Jn(.13,8,6),Gn("#ff9a3c",4));v.position.set(Math.cos(u)*7.9,.42,Math.sin(u)*7.9),i.add(v,nn(.24,.14,.34,et("#3a2a1e",.7),Math.cos(u)*7.9,.18,Math.sin(u)*7.9,10))}let c=et("#3f4c26",.9,0,{side:Gt}),l=et("#5a4630",1);for(let h=0;h<26;h++){let u=lt()*6.283,d=19+lt()*20,f=6+lt()*5,g=Math.cos(u)*d,v=Math.sin(u)*d,m=nn(.13,.24,f,l,g,f/2-.6,v,7);m.rotation.z=(lt()-.5)*.16,i.add(m);for(let p=0;p<11;p++){let _=new tn(.55,3.4,2,6);_.translate(0,1.7,0);let T=_.attributes.position;for(let w=0;w<T.count;w++){let C=T.getY(w);T.setZ(w,C*C*.2-Math.abs(T.getX(w))*.5),T.setX(w,T.getX(w)*(1-C/3.6))}_.computeVertexNormals();let x=new $e(_,c);x.position.set(g,f-.6,v),x.rotation.set(1+lt()*.3,p*.571,0,"YXZ"),i.add(x)}}$o(i,Ys(e?60:40,7.6,9.4,0).filter(h=>h[2]<4))},gym(i,e){let t=new $e(new tn(26,26).rotateX(-Math.PI/2),et("#3a3734",.7));t.position.y=-.9,t.receiveShadow=!0,i.add(t);let n=new $e(new tn(8.4,8.4).rotateX(-Math.PI/2),ds("canvas","#77828a","#a5392b"));n.receiveShadow=!0,i.add(n),i.add(mt(8.5,.88,8.5,et("#5b1f1a",.8),0,-.45,0)),lm(i,4.05,["#c4442f","#e8e4da","#2b4f88"]);let s=et("#7c7466",.95),r=et("#6d2c22",.9);for(let l=0;l<4;l++){let h=new an;h.rotation.y=l*Math.PI/2,h.add(mt(26,8,.4,s,0,3,-13),mt(26,1.5,.44,r,0,-.15,-12.98));for(let u=-1;u<=1;u++)if(l%2==0){h.add(mt(4,2.6,.1,Gn("#dfeaf5",1.05),u*7,4.2,-12.75));for(let d=-2;d<=2;d++)h.add(mt(.07,2.6,.16,et("#2a2a2a"),u*7+d*.95,4.2,-12.7));h.add(mt(4,.07,.16,et("#2a2a2a"),u*7,4.2,-12.7))}else{let d=new $e(new tn(2.1,2.9),new Bn({map:bl(["FADE","TITLE","NIGHT"][u+1],{w:300,h:420,s:150,c:["#f2c321","#e8e4da","#fff"][u+1],bg:["#12161d","#a5392b","#1f5a35"][u+1]}),roughness:.8}));d.position.set(u*7,3.7,-12.75),h.add(d)}i.add(h)}let o=et("#7a1f18",.45),a=et("#18191c",.45),c=et("#888",.3,.9);for(let l=0;l<10;l++){let h=l<5,u=(h?-1:1)*8.6,d=-7+l%5*3.3;i.add(nn(.2,.2,1.7,l%2?o:a,u,.65,d,20),nn(.205,.205,.08,c,u,1.25,d,20),nn(.012,.012,4.6,c,u,3.8,d,5))}for(let l of[-8.6,8.6])i.add(mt(.2,.2,18,et("#33363b",.5,.6),l,6.1,-1));for(let l of[-6,0,6])Yo(i,l,5.6,-12.6,l*.5,0,2.6,"#e8f0ff",.05);for(let[l,h]of[[-2,-1.5],[2,-1.5],[-2,2],[2,2]])i.add(mt(1.6,.1,.3,Gn("#fff3dd",2.6),l,6,h))}},hm=i=>{i.side=Gt};function um(i,e,t){let n=new _t({side:ln,depthWrite:!1,fog:!1,uniforms:{a:{value:e.map(r=>new Ce(r))},st:{value:t}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Hn+"varying vec3 p;uniform vec3 a[4];uniform float st;void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(a[3],a[2],smoothstep(0.,.09,h));c=mix(c,a[1],smoothstep(.06,.3,h));c=mix(c,a[0],smoothstep(.25,.8,h));float cl=smoothstep(.45,.8,fbm(vec3(d.x*3.,h*14.,d.z*3.)));c=mix(c,mix(a[3],a[2],.5)*1.1,cl*.5*smoothstep(.5,.05,h));if(st<.5){float s=max(0.,dot(d,normalize(vec3(-.35,.14,-1.))));c+=vec3(1.,.7,.35)*(pow(s,900.)*8.+pow(s,18.)*.5);}else{float n=h31(floor(d*190.));c+=step(.9975,n)*vec3(.7,.8,1.)*smoothstep(.1,.5,h);}gl_FragColor=vec4(c,1.);}"}),s=new $e(new Jn(170,32,20),n);i.add(s)}function P_(i,e){let t=new Tt,n=[],s=[];for(let a=0;a<e;a++){let c=(lt()-.5)*18,l=(lt()-.5)*18,h=lt();for(let u of[0,1])n.push(c,u,l),s.push(h)}t.setAttribute("position",new Qe(n,3)),t.setAttribute("aR",new Qe(s,1));let r=new _t({transparent:!0,depthWrite:!1,blending:Zn,uniforms:{uT:Gr},vertexShader:"attribute float aR;uniform float uT;void main(){vec3 q=position;float y=9.-mod(uT*(9.+aR*3.)+aR*90.,9.);q.y=y+q.y*.34;q.x+=q.y*.05;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(vec3(.32,.36,.42)*.5,1.);}"}),o=new Ro(t,r);o.frustumCulled=!1,i.add(o)}var Tl=class{constructor(e,t){this.rd=e,this.scene=t,this.g=new an,t.add(this.g),this.key=new Rr("#fff",300,0,.62,.55,1.6),this.key.castShadow=!0,this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.012,this.key.shadow.camera.near=2,this.key.shadow.camera.far=22,t.add(this.key,this.key.target),this.front=new Rr("#fff",60,0,.5,1,1.2),t.add(this.front,this.front.target),this.hemi=new Do,t.add(this.hemi),this.fill=new Uo("#fff",.5),t.add(this.fill),this.pm=new Nr(e)}load(e,t){if(this.id==e&&this.q==t)return;this.id=e,this.q=t,this.g.traverse(o=>{if(o.geometry){o.geometry.dispose();for(let a of[].concat(o.material))a.map?.dispose(),a.dispose()}}),this.g.clear();let n=vi[e];dm[e](this.g,t),this.key.color.set(n.key[0]),this.key.intensity=n.key[1]*.8,this.front.color.set(n.key[0]).lerp(new Ce("#fff"),.4),this.front.intensity=n.front||26,this.key.position.set(...n.pos);let s=t>1?2048:1024;this.key.shadow.mapSize.x!=s&&(this.key.shadow.mapSize.set(s,s),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.hemi.color.set(n.hemi[0]),this.hemi.groundColor.set(n.hemi[1]),this.hemi.intensity=n.hemi[2]*2.6,this.fill.color.set(n.hemi[0]),this.fill.position.set(-n.pos[0],3,6),this.fill.intensity=n.hemi[2]*1.3,this.scene.fog=new wo(n.fog[0],n.fog[1]),this.scene.background=new Ce(n.fog[0]),Ws.uRimA.value.setRGB(...n.rimA).multiplyScalar(.9),Ws.uRimB.value.setRGB(...n.rimB).multiplyScalar(.9),this.exp=n.exp,this.g.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&(o.updateMatrix(),o.matrixAutoUpdate=!1)});let r=[];this.scene.traverse(o=>{o.isSkinnedMesh&&o.visible&&(r.push(o),o.visible=!1)}),this.env?.dispose(),this.env=this.pm.fromScene(this.scene,.02,.1,200),r.forEach(o=>o.visible=!0),this.scene.environment=this.env.texture,this.scene.environmentIntensity=1.2}update(e,t,n,s){if(s){for(let r of this.g.children){let o=r.userData.sd;o&&(r.visible=s.position.x*o[0]+s.position.z*o[2]<3.6)}this.front.position.copy(s.position).add(new F(-1.2,1.1,0)),this.front.target.position.set(t.x,1.15,t.z)}Gr.value+=e,Ml.value+=(n-Ml.value)*(1-Math.exp(-4*e)),this.key.target.position.set(t.x*.7,.6,t.z*.7)}};var Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},I_=new Ds(-1,1,1,-1,0,1),Uu=class extends Tt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},k_=new Uu,qr=class{constructor(e){this._mesh=new $e(k_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,I_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xr=class extends xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Os.clone(e.uniforms),this.material=new _t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jo=class extends xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wl=class extends xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var El=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xr(Wr),this.copyPass.material.blending=ui,this.clock=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jo!==void 0&&(o instanceof jo?n=!0:o instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cl=class extends xi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var fm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var $r=class i extends xi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(r,o,{type:kn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qt(r,o,{type:kn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=fm;this.highPassUniforms=Os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ze(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Os.clone(Wr.uniforms),this.blendMaterial=new _t({uniforms:this.copyUniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new qr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new _t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new _t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};$r.BlurDirectionX=new ze(1,0);$r.BlurDirectionY=new ze(0,1);var Yr=(i,e,t)=>new F(i,e,t),Al=class{constructor(e,t){this.cam=t,this.N=420,this.p=Array.from({length:this.N},()=>({l:0})),this.i=0;let n=this.G=new Fo;n.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let s=(o,a)=>{let c=new qi(new Float32Array(this.N*a),a);return c.setUsage(cu),n.setAttribute(o,c),c};this.aP=s("aP",4),this.aV=s("aV",4),this.aC=s("aC",4);let r=new _t({transparent:!0,depthWrite:!1,blending:vc,blendSrc:xc,blendDst:vr,vertexShader:"attribute vec4 aP,aV,aC;varying vec2 u;varying vec4 c;varying float k;void main(){u=position.xy;c=aC;k=aV.w;vec4 v=viewMatrix*vec4(aP.xyz,1.);vec3 d=(viewMatrix*vec4(aV.xyz,0.)).xyz;float L=length(d.xy);vec2 a=L>.001?d.xy/L:vec2(1.,0.);vec2 b=vec2(-a.y,a.x);v.xy+=a*position.x*(aP.w+L)+b*position.y*aP.w;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 u;varying vec4 c;varying float k;void main(){float d=length(u);float a;vec3 o=c.rgb;if(k<.5){a=smoothstep(1.,.2,abs(u.y))*smoothstep(1.,.3,abs(u.x));}else if(k<1.5){a=smoothstep(1.,.75,d);o*=.35+1.6*smoothstep(.45,.0,length(u-vec2(-.3,.35)))+.5*smoothstep(.6,1.,d);a*=.75;}else{a=pow(max(0.,1.-d),1.6)*.5;}a*=c.a;gl_FragColor=vec4(o*a,k<.5?0.:a);}"});this.mesh=new $e(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh),this.rings=Array.from({length:4},()=>{let o=new $e(new tn(2,2),new _t({transparent:!0,depthWrite:!1,depthTest:!1,blending:Zn,uniforms:{t:{value:1},s:{value:0},c:{value:new Ce("#fff")}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Hn+"varying vec2 u;uniform float t,s;uniform vec3 c;void main(){float r=length(u),a=atan(u.y,u.x);float n=vn(vec3(a*14.,s,1.))+.6*vn(vec3(a*37.,s,4.));float o=0.;for(int i=0;i<2;i++){float R=(.18+float(i)*.24)+t*.55;float w=(.055-.02*float(i))*(1.-t);o+=smoothstep(w,w*.3,abs(r-R)-n*.045*(r>R?1.:.4));}float sp=step(.72,vn(vec3(a*22.,s*3.,2.)))*smoothstep(.1+t*.6,.3+t*.6,r)*smoothstep(.55+t*.45,.35+t*.5,r);o=o*.55+sp*.9;gl_FragColor=vec4(c*o*pow(1.-t,1.3)*.9,1.);}"}));return o.visible=!1,o.renderOrder=6,e.add(o),o}),this.ri=0,this.trails=[0,1].map(()=>{let a=new Tt,c=new At(new Float32Array(96),3),l=new Float32Array(64),h=[];for(let d=0;d<16;d++)l.set([d/15,0,d/15,1],d*4),d&&h.push(d*2-2,d*2-1,d*2,d*2-1,d*2+1,d*2);a.setAttribute("position",c),a.setAttribute("uv",new At(l,2)),a.setIndex(h);let u=new $e(a,new _t({transparent:!0,depthWrite:!1,side:Gt,blending:Zn,uniforms:{o:{value:0},c:{value:new Ce("#cfe0ff")}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Hn+"varying vec2 u;uniform float o;uniform vec3 c;void main(){float s=smoothstep(.35,.75,vn(vec3(u.y*15.,u.x*1.5,3.)));float a=pow(1.-u.x,1.4)*s*smoothstep(0.,.15,u.y)*smoothstep(1.,.85,u.y);gl_FragColor=vec4(c*a*o*.8,1.);}"}));return u.frustumCulled=!1,u.visible=!1,u.n=16,u.h=[],e.add(u),u})}add(e,t,n,s,r,o,a=1,c=9.8,l=.5){let h=this.p[this.i=(this.i+1)%this.N];h.x=e.clone(),h.v=t,h.l=h.L=n,h.s=s,h.k=r,h.c=o,h.a=a,h.g=c,h.d=l}hit(e,t,n,s){let r=()=>Math.random()-.5,o=s?10:14+n*26|0,a=new Ce(s?"#ffd9a0":"#f4f8ff"),c=new Ce("#b9c9d8");for(let l=0;l<o;l++){let h=Math.random()*6.283,u=Yr(0,1,0),f=Yr().crossVectors(t,u).normalize().multiplyScalar(Math.cos(h)).add(Yr(0,Math.sin(h),0)).multiplyScalar(2.2+Math.random()*4.5*(.6+n)).addScaledVector(t,Math.random()*.8*2.5);this.add(e.clone().addScaledVector(f,.02),f,.12+Math.random()*.2,.0045+Math.random()*.003,0,a,1.6,2,3)}if(!s)for(let l=0;l<8+n*34;l++){let h=t.clone().multiplyScalar(.6+Math.random()*3.2*(.5+n)).add(Yr(r()*2.4,.4+Math.random()*2.4,r()*2.4));this.add(e.clone().add(Yr(r()*.1,r()*.1,r()*.1)),h,.5+Math.random()*.5,.004+Math.random()*.0085,1,c,1,9.8,.6)}if(!s||n>.5){let l=this.rings[this.ri=(this.ri+1)%4];l.visible=!0,l.position.copy(e),l.quaternion.copy(this.cam.quaternion),l.z=s?.22:.24+n*.42,l.material.uniforms.t.value=0,l.material.uniforms.s.value=Math.random()*50,l.material.uniforms.c.value.set(s?"#ffcf8f":"#eef3ff")}}dust(e,t=8,n="#8c8276"){let s=new Ce(n).multiplyScalar(.35);for(let r=0;r<t;r++){let o=Math.random()*6.283,a=.3+Math.random()*.9;this.add(e.clone().setY(.05),Yr(Math.cos(o)*a,.15+Math.random()*.3,Math.sin(o)*a),.7+Math.random()*.6,.1+Math.random()*.14,2,s,.55,-.15,2.2)}}trail(e,t,n,s,r){let o=this.trails[e];if(s?(o.h.unshift([t.clone(),n.clone()]),o.h.length>o.n&&o.h.pop(),o.material.uniforms.o.value=1,r&&o.material.uniforms.c.value.set(r)):o.fade=1,!s&&(o.material.uniforms.o.value*=.8,o.material.uniforms.o.value<.03)){o.h.length=0,o.visible=!1;return}if(o.h.length<2)return;o.visible=!0;let a=o.geometry.attributes.position;for(let c=0;c<o.n;c++){let l=o.h[Math.min(c,o.h.length-1)];a.setXYZ(c*2,l[0].x,l[0].y,l[0].z),a.setXYZ(c*2+1,l[1].x,l[1].y,l[1].z)}a.needsUpdate=!0}update(e){let t=this.aP.array,n=this.aV.array,s=this.aC.array;for(let r=0;r<this.N;r++){let o=this.p[r];if(o.l>0){o.l-=e,o.v.y-=o.g*e,o.v.multiplyScalar(Math.exp(-o.d*e)),o.x.addScaledVector(o.v,e),o.x.y<.01&&o.k==1&&(o.l=0);let a=Math.max(0,o.l/o.L),c=o.k==0?.028:o.k==1?.006:0;t.set([o.x.x,o.x.y,o.x.z,o.k==2?o.s*(1.8-a):o.s],r*4),n.set([o.v.x*c,o.v.y*c,o.v.z*c,o.k],r*4),s.set([o.c.r,o.c.g,o.c.b,o.a*(o.k==2?Math.sin(a*3.14):Math.min(1,a*2.5))],r*4)}else t[r*4+3]=0,s[r*4+3]=0,n[r*4]=n[r*4+1]=n[r*4+2]=0}this.aP.needsUpdate=this.aV.needsUpdate=this.aC.needsUpdate=!0;for(let r of this.rings)if(r.visible){let o=r.material.uniforms.t;o.value+=e/.34,o.value>=1&&(r.visible=!1),r.scale.setScalar(r.z*(1+o.value*.5))}}},L_={uniforms:{tDiffuse:{value:null},uE:{value:1},uT:{value:0},uP:{value:0},uC:{value:new ze(.5,.5)},uD:{value:0},uV:{value:1},uF:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uE,uT,uP,uD,uV,uF;uniform vec2 uC;
vec3 aces(vec3 x){x*=.62;mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-uC;vec3 c;if(uP>.01){c=vec3(0.);for(int i=0;i<7;i++){float t=float(i)/6.;vec2 q=uC+d*(1.-uP*.045*t);c+=vec3(texture2D(tDiffuse,q+d*uP*.007).r,texture2D(tDiffuse,q).g,texture2D(tDiffuse,q-d*uP*.007).b);}c/=7.;}else c=texture2D(tDiffuse,u).rgb;
 c=aces(c*uE*(1.+uF));c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.08-uD*.95);c=mix(c,c*c*(3.-2.*c),.12);c+=vec3(-.006,.0,.012)*(1.-l);
 float v=length((u-.5)*vec2(1.05,1.));c*=1.-uV*smoothstep(.4,1.,v)*.6;float g=fract(sin(dot(gl_FragCoord.xy+fract(uT)*91.7,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.022;gl_FragColor=vec4(c,1.);}`},Rl=class{constructor(e,t,n){this.rd=e,this.q=-1,this.scene=t,this.cam=n,this.punch=0}setup(e,t,n,s){let r=[e,t,n,s].join();if(r==this.k)return;this.k=r,this.comp?.renderTarget1.dispose(),this.comp?.renderTarget2.dispose(),this.bloom?.dispose();let o=new qt(t*s,n*s,{type:kn,samples:e>0?4:0});this.comp=new El(this.rd,o),this.comp.setPixelRatio(s),this.comp.setSize(t,n),this.comp.addPass(new Cl(this.scene,this.cam)),this.bloom=null,e>0&&(this.bloom=new $r(new ze(t/2,n/2),.34,.55,.92),this.comp.addPass(this.bloom)),this.f=new Xr(L_),this.comp.addPass(this.f)}hit(e,t){if(this.punch=Math.max(this.punch,e),t){let n=t.clone().project(this.cam);this.f.uniforms.uC.value.set(n.x*.5+.5,n.y*.5+.5)}}render(e,t,n=0){let s=this.f.uniforms;s.uT.value+=e,this.punch*=Math.exp(-7*e),s.uP.value=this.punch,s.uE.value=t,s.uD.value=n,s.uF.value=this.punch*.25,this.comp.render(e)}};var Bt=(i=0,e=0,t=0)=>new F(i,e,t),Pl=(i,e,t)=>Math.min(t,Math.max(e,i)),mn=Math.random,ye={P:1,H:2,K:4,R:8,E:16,B:32,F:64,S:128},D_={muay:{sp:"flyknee"},kick:{sp:"spin"},box:{sp:"blackout"}};function Ll(i,e,t){let n=i=="box";switch(e){case ye.P:return t=="d"?"bodyjab":t=="b"?"backfist":"jab";case ye.H:return t=="f"?"hook":t=="d"?"upper":t=="b"?"bodyhook":"cross";case ye.K:return n?t=="d"?"bodyjab":"bodyhook":t=="f"?"teep":t=="b"?"front":"low";case ye.R:return n?t=="d"?"upper":"overhand":t=="f"?"head":t=="b"?"revround":t=="d"?"low":"body";case ye.E:return n?t=="f"?"hook":"upper":i=="kick"||t=="f"||t=="d"?"knee":"elbow";case ye.S:return t=="f"?"superman":D_[i].sp}}var pm=["idle","atk","block","hit","stun","down","up","fade","ko","win","intro"],U_=(i,e)=>mi($s[i],gi[e]),Il=class{constructor(e,t,n,s){this.m=e,this.side=t,this.cfg=n,this.style=n.style||"muay",this.stat={pow:5,spd:5,stm:5,def:5,chin:5,...s},this.body=new Vr(e.rd,n,{size:e.q>1?2048:1024}),e.scene.add(this.body.group),this.rig=new Hr(this.body),this.poses={};for(let r in $s)this.poses[r]=U_(r,this.style);this.out=new Float32Array(Xs),this.maxHp=100+this.stat.chin*3,this.pos=Bt(),this.vel=Bt(),this.c={land:0,throw:0,blocks:0,fades:0,perfect:0,counter:0,kd:0,kdd:0,sp:0,best:0,dmg:0,taken:0,by:{},rw:0},this.reset(1)}dispose(){this.m.scene.remove(this.body.group),this.body.dispose()}reset(e){let t=this.side?1:-1;this.pos.set(t*.95,0,0),this.yaw=this.side?-Math.PI/2:Math.PI/2,this.hp=this.maxHp,this.stam=100,e&&(this.meter=0),this.rock=0,this.set("idle"),this.mv=null,this.buf=null,this.combo=0,this.comboT=0,this.hitDone=0,this.fcd=0,this.inv=0,this.blockT=0,this.kb=Bt(),this.rig?.reset(),this.rig.pos.copy(this.pos),this.rig.yaw=this.yaw,this.boost=0}set(e,t=0){this.st=e,this.t=0,this.d=t}get opp(){return this.m.f[1-this.side]}busy(){return!["idle","block"].includes(this.st)}fwd(){return Bt(Math.sin(this.yaw),0,Math.cos(this.yaw))}start(e){let t=Pi[e];if(!t)return;let n=t.sp?0:2.2+t.dmg*.55;this.set("atk"),this.mv=t,this.hitDone=0,this.stam=Math.max(0,this.stam-n*(1.25-this.stat.stm*.05)),t.sp&&(this.meter=0,this.c.sp++,this.m.ev("special",{s:this.side,n:t.n})),this.c.throw++,this.sfx=0}step(e,t){let n=this.opp,s=this.stat;this.t+=e,this.fcd-=e,this.inv-=e,this.comboT>0&&(this.comboT-=e)<=0&&(this.combo=0),this.rock=Math.max(0,this.rock-e*(4+s.chin*.5)),t.press?this.buf={b:t.press,d:t.dir,t:.26}:this.buf&&(this.buf.t-=e)<0&&(this.buf=null);let r=this.st=="idle"||this.st=="block";this.stam=Math.min(100,this.stam+e*(r?(this.st=="block"?7:15)+s.stm*.9:2));let a=Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),["down","ko","win"].includes(this.st)||(this.yaw+=a*Math.min(1,e*(this.st=="atk"?5:12)));let c=this.fwd(),l=Bt(c.z,0,-c.x),h=(1.55+s.spd*.075)*(.72+.28*this.stam/100),u=Bt(),d=(.93+s.spd*.018)*(.8+.2*Math.min(1,this.stam/45));if(r){let f=this.buf;if(f){let g=f.b;g==ye.F?this.fcd<=0&&this.stam>10&&(this.buf=null,this.fd=Bt().addScaledVector(l,t.sx||(mn()<.5?-1:1)).addScaledVector(c,f.d=="f"?.7:-.75).normalize(),this.set("fade"),this.inv=.3,this.fcd=.55,this.stam-=10,this.c.fades++,this.m.ev("fade",{s:this.side})):g!=ye.S||this.meter>=100?(this.buf=null,this.start(Ll(this.style,g,f.d))):(this.buf=null,this.m.ev("nometer",{s:this.side}))}}if(this.st=="idle"||this.st=="block"){t.block&&this.st!="block"?this.set("block"):!t.block&&this.st=="block"&&this.t>.1&&this.set("idle");let f=this.st=="block"?.45:1;u.addScaledVector(c,(t.mx||0)*h*f*(t.mx<0?.86:1)).addScaledVector(l,(t.sx||0)*h*.7*f)}else if(this.st=="atk"){let f=this.mv,g=e*d;this.t+=g-e;let v=this.t,m=this.pos.distanceTo(n.pos),p=f.sp?.62:.7;if(v<f.su){let _=v/f.su,T=f.lunge/f.su*2*_*(f.id=="flyknee"?1.1:1);m>p&&u.addScaledVector(c,T*d)}if(v>=f.su-.1&&!this.sfx&&(this.sfx=1,this.m.ev("swing",{s:this.side,p:f.dmg})),v>=f.su&&v<=f.su+f.ac+g&&!this.hitDone&&this.m.tryHit(this,n,f),this.buf&&v>f.su+f.ac+f.rc*(/[fk]$/.test(f.limb)?this.hitDone?.5:.8:this.hitDone?.1:.55)&&!f.sp)if(this.st="idle",this.buf.b==ye.F&&this.fcd>0)this.buf=null;else return this.step(0,{...t,press:0});v>=f.dur&&this.set("idle")}else if(this.st=="fade"){let f=this.t/.34;u.addScaledVector(this.fd,4.2*Math.max(0,1-f)),(f>=1||this.buf&&f>.55)&&this.set("idle")}else this.st=="hit"?this.t>=this.d&&this.set("idle"):this.st=="stun"?this.t>=this.d&&(this.set("idle"),this.rock=0):this.st=="down"?this.t>this.d&&this.hp>0&&(this.set("up"),this.inv=1.3,this.m.ev("getup",{s:this.side})):this.st=="up"&&this.t>.95&&this.set("idle");this.vel.lerp(u,1-Math.exp(-(this.st=="atk"?30:13)*e)),this.pos.addScaledVector(this.vel,e).addScaledVector(this.kb,e),this.kb.multiplyScalar(Math.exp(-6.5*e))}pose(e){let t=this.rig,n=this.st,s=gi[this.style],r=13,o=null,a={bounce:this.style=="muay"?5.2:7.4,live:1},c=this.opp,l=1-this.stam/100;if(!(n=="atk"&&this.mv.wrap)){let u=t.cur;for(let d of[3,28,36])u[d]<-3.6&&(u[d]+=6.2832)}if(n=="atk")s=cm(this.mv,this.t,s,this.out),r=Math.min(60,18+this.t*420),o={limb:this.mv.limb,p:c.rig.point(this.mv.at),heel:this.mv.heel,w:this.t<this.mv.su+this.mv.ac&&this.m.reach(this,c,this.mv)?1:0};else if(n=="block")s=this.low?this.poses.blockLow:this.poses.block,r=24,a.bounce=0;else if(n=="fade")s=this.poses.fade,r=22,a.bounce=0;else if(n=="stun")s=this.poses.stun,r=9,t.sp.tr[1]+=Math.sin(this.t*7)*e*9,t.sp.hr[1]+=Math.sin(this.t*5)*e*12,a.bounce=0;else if(n=="down"||n=="ko"){let u=n=="ko"&&this.d<0?0:1;s=this.t<.26&&u?this.poses.fall:this.poses.down,r=this.t<.26?11:9,a={bounce:0,live:n=="ko"?.5:1,limp:1}}else n=="up"?(s=this.t<.42?this.poses.sit:gi[this.style],r=this.t<.42?8:9,a.bounce=0):n=="win"?(s=this.t%4<2.2?this.poses.win:this.poses.flex,r=5,a.bounce=3):n=="intro"?(s=this.t<1.6?this.poses.rest:this.t<2.6?this.poses.flex:gi[this.style],r=6,a.bounce=0):n=="hit"&&(r=10,a.bounce=0);t.pos.copy(this.pos),t.yaw=this.yaw,t.update(e,s,r,o,a);let h=this.body.u;h.uSweat.value=.25+.75*Math.min(1,l*.5+(1-this.hp/this.maxHp)*.7),h.uBruise.value+=((1-this.hp/this.maxHp)*1.1-h.uBruise.value)*Math.min(1,e*3),h.uFlash.value.multiplyScalar(Math.exp(-14*e)),this.inv>0&&n=="fade"?h.uFlash.value.setRGB(.25,.5,1.1):this.meter>=100&&h.uFlash.value.lerp(new Ce(.5,.34,.08).multiplyScalar(.45+.35*Math.sin(t.t*7)),.25)}},Ko=class{constructor(e,t){this.f=e,this.l=t,this.t=.6,this.q=[],this.in={mx:0,sx:0},this.bt=0}think(e){let t=this.f,n=t.opp,s=this.l,r=this.in;r.press=0;let o=t.pos.distanceTo(n.pos);if(this.t-=e,this.bt-=e,n.st=="down"||n.st=="up"||n.st=="ko")return r.mx=o<1.7?-.8:0,r.sx=0,r.block=!1,this.q.length=0,r;if(n.st=="atk"&&n.t<.05+e&&!this.seen){this.seen=1;let a=mn(),c=.12+s*.068,l=.01+s*.022;o<1.7&&(a<l&&n.mv.su>.18?this.re=["f",n.mv.su*.45]:a<l+c&&(this.re=["b",Math.max(.02,.13-s*.011)]))}if(n.st!="atk"&&(this.seen=0),this.re&&(this.re[1]-=e)<=0)return this.re[0]=="f"?(r.press=ye.F,r.dir="b",s>4&&(this.q=[[.32,ye.H,""]])):(this.bt=.34+mn()*.25,s>5&&mn()<.5&&(this.q=[[.36,ye.P,""],[.2,ye.H,""]])),this.re=null,r;if(r.block=this.bt>0,this.q.length&&!r.block){let a=this.q[0];return(a[0]-=e)<=0&&(this.q.shift(),r.press=a[1],r.dir=a[2]),r.mx=o>1.05?1:0,r}if(this.t<=0){let a=t.style=="box",c=a?1.12:1.38;if(this.t=(.95-s*.062)*(.5+mn()*.9),t.stam<28&&mn()<.7)return r.mx=-1,r.sx=mn()<.5?1:-1,r;if(o<c+.12){let h=[[[0,ye.P,""]],[[0,ye.P,""],[.2,ye.H,""]],[[0,ye.K,""]],[[0,ye.R,""]],[[0,ye.K,"f"]],[[0,ye.P,""],[.18,ye.H,""],[.26,ye.K,""]],[[0,ye.H,"f"],[.3,ye.H,""]],[[0,ye.E,""],[.28,ye.E,"f"]],[[0,ye.P,""],[.18,ye.H,""],[.27,ye.H,"f"],[.33,ye.R,""]],[[0,ye.H,"b"],[.32,ye.H,"f"]],[[0,ye.K,""],[.36,ye.R,"f"]],[[0,ye.K,"b"]],[[0,ye.P,""],[.2,ye.P,"b"]],[[0,ye.K,""],[.36,ye.R,"b"]],[[0,ye.P,"d"],[.22,ye.H,"d"],[.34,ye.H,"f"]]],u=Math.min(h.length,3+Math.round(s*1.5));t.meter>=100&&mn()<.25+s*.05?this.q=[[0,ye.S,mn()<.5?"f":""]]:mn()<.5+s*.05&&(this.q=h[mn()*u|0].map(d=>[...d])),r.mx=mn()<.3?-.6:0,r.sx=mn()<.4?(mn()<.5?1:-1)*.7:0}else r.mx=1,r.sx=mn()<.3?(mn()<.5?1:-1)*.6:0}return o<.72&&(r.mx=Math.min(r.mx,-.3)),r}},kl=class{constructor(e,t){Object.assign(this,{rd:e.rd,scene:e.scene,cam:e.cam,fx:e.fx,post:e.post,arena:e.arena,q:e.q,o:t,on:t.on||(()=>{})}),this.f=[],this.f=[new Il(this,0,t.p1,t.s1),new Il(this,1,t.p2,t.s2)],this.ai=t.ai==null?null:new Ko(this.f[1],t.ai),t.demo&&(this.ai0=new Ko(this.f[0],t.demo)),this.spd=1,this.round=1,this.need=t.rounds==1?1:2,this.clock=t.time||75,this.phase="intro",this.pt=0,this.stop=0,this.slow=1,this.slowT=0,this.shake=0,this.cp=Bt(0,1.4,5),this.ct=Bt(0,1,0),this.cut=null,this.hype=0,this.des=0,this.time=0,this.evq=[],this.bound=["gym","fadedome"].includes(t.arena)?3.45:4.6,this.inputs=[{mx:0,sx:0},{mx:0,sx:0}],t.skipIntro&&(this.phase="ready",this.pt=0);for(let n of this.f)n.set(t.skipIntro?"idle":"intro");this.f.forEach(n=>{n.pose(.016)}),this.fr=Bt(0,0,1),this.tr=[0,0]}setAuto(e,t){this.ai0=e?new Ko(this.f[0],t):null,Object.assign(this.inputs[0],{mx:0,sx:0,block:!1,press:0})}dispose(){this.f.forEach(e=>e.dispose()),this.fx.trails.forEach(e=>{e.visible=!1,e.h.length=0})}ev(e,t={}){this.net=="host"&&this.evq.push([e,t.p?.isVector3?{...t,p:[t.p.x,t.p.y,t.p.z]}:t]),this.fire(e,t)}fire(e,t){this.view(e,t),this.on(e,t,this)}reach(e,t,n){return e.pos.distanceTo(t.pos)<=n.rng*(e.rig.s*.5+t.rig.s*.5)+.12&&!["down","ko","up"].includes(t.st)}tryHit(e,t,n){if(!this.reach(e,t,n))return;if(t.inv>0){t.st=="fade"&&!e.hitDone&&(e.hitDone=1,t.c.perfect++,t.boost=1.4,t.meter=Math.min(100,t.meter+22),this.ev("perfect",{s:t.side}),this.slowmo(.35,.5));return}let s=t.fwd().dot(Bt().subVectors(e.pos,t.pos).normalize());e.hitDone=1;let r=t.st=="atk"&&t.t<t.mv.su+t.mv.ac,o=t.st=="block"&&s>0&&!n.sp,a=this.o.training,c=n.dmg*(.78+e.stat.pow*.044)*(1.12-t.stat.def*.024)*(.65+.35*Math.min(1,e.stam/50));r&&(c*=1.4),e.boost&&(c*=e.boost,e.boost=0),e.combo>1&&(c*=Math.max(.5,1-.09*(e.combo-1))),c*=(this.o.dmg||1)*.6;let l=t.rig.point(n.at),h=Bt().subVectors(t.pos,e.pos).setY(0).normalize(),u=Pl(n.dmg/20,.12,1);if(o){let d=n.at=="leg";t.low=d,c*=d?.4:.14,t.stam=Math.max(0,t.stam-n.dmg*1.1),t.c.blocks++,t.meter=Math.min(100,t.meter+3),t.kb.addScaledVector(h,n.push*1.6),t.rig.kick("hz",-u*3),t.rig.kick("tp",-u*2),t.stam<=0&&(t.set("stun",1.1),t.stam=30,this.ev("guardbreak",{s:t.side}))}else{e.c.land++,e.c.by[n.id]=(e.c.by[n.id]||0)+1,e.c.dmg+=c,t.c.taken+=c,r&&e.c.counter++,e.combo++,e.comboT=1.15,e.c.best=Math.max(e.c.best,e.combo),e.meter=Math.min(100,e.meter+n.st*.8+(r?5:0)),t.meter=Math.min(100,t.meter+n.st*.35),t.kb.addScaledVector(h,n.push*3.4);let d=n.id,f=(n.limb[0]=="r"?1:-1)*(n.rev?-1:1),g=1+u*2.2;n.at=="head"?(t.rig.kick("hy",(n.arc?-f*13:0)*g*.55),t.rig.kick("hp",n.arc?-1:-9*g*.7),t.rig.kick("hr",n.arc?f*4*g:0),t.rig.kick("ty",n.arc?-f*4*g:f*2),t.rig.kick("tp",-3.2*g)):n.at=="chin"?(t.rig.kick("hp",-13*g*.6),t.rig.kick("tp",-5*g)):n.at=="body"?(t.rig.kick("tp",n.id=="teep"||n.id=="spin"?3:5.5*g*.6),t.rig.kick("tr",n.arc?f*4*g*.5:0),t.rig.kick("hz",-4*g*.6),t.rig.kick("hp",3)):(t.rig.kick("kn",5),t.rig.kick("tr",-f*3),t.rig.kick("hx",f*2)),n.at!="leg"&&(t.rock+=c*(n.at=="body"?1.1:1.8)*(1.15-t.stat.chin*.035));let v=t.st;a&&a.inf?t.hp=Math.max(1,t.hp-c*.5):t.hp-=c,t.hp<=0&&!a?(t.hp=0,t.set("ko",1),t.kb.addScaledVector(h,1.6),t.rig.kick("tp",-7),this.slowmo(.16,1.5),this.cine(e,t,1),this.ev("ko",{s:t.side,p:l,dir:h})):n.kd||v=="stun"&&n.dmg>=8?(t.set("down",1.15),t.kb.addScaledVector(h,1.4),t.rig.kick("tp",-6),e.c.kd++,t.c.kdd++,t.rock=0,this.slowmo(.3,.7),this.ev("kd",{s:t.side,p:l})):t.rock>30+t.stat.chin*1.6&&v!="stun"?(t.set("stun",1.35),t.rock=0,this.ev("stun",{s:t.side,p:l})):v!="stun"&&t.set("hit",n.stun*(r?1.35:1)*Math.max(.45,1.08-.08*e.combo))}this.ev("hit",{s:e.side,p:l,dir:[h.x,h.z],pw:u,bl:o,c:r,n:n.n,id:n.id,combo:e.combo,sp:!!n.sp,dmg:Math.round(c)}),this.stop=Math.max(this.stop,o?.035:.045+u*.085),n.sp&&!o&&t.hp>0&&(this.slowmo(.22,.65),this.cine(e,t))}slowmo(e,t){this.net!="guest"&&(this.slow=e,this.slowT=t)}cine(e,t,n){let s=e.fwd(),r=Bt(s.z,0,-s.x);r.dot(this.fr)<0&&r.negate();let o=e.pos.clone().lerp(t.pos,.55);this.cut={t:0,d:n?1.5:.62,ko:n,p:o.clone().addScaledVector(r,n?3:2.8).addScaledVector(s,n?.8:.45).setY(n?1.05:1.2),l:o.clone().setY(n?1.05:1.3)}}view(e,t){if(e=="hit"){let n=Array.isArray(t.p)?Bt(...t.p):t.p,s=Bt(t.dir[0],0,t.dir[1]);this.fx.hit(n,s,t.pw,t.bl),this.post.hit(t.bl?.12:.2+t.pw*.75,n),this.shake=Math.max(this.shake,t.bl?.012:.015+t.pw*.05),this.hype=Math.min(1,this.hype+(t.bl?.03:.1+t.pw*.35));let r=this.f[1-t.s];t.bl||r.body.u.uFlash.value.setRGB(1,1,1).multiplyScalar(.3+t.pw*.5),this.net=="guest"&&(r.rig.kick("hp",-6*t.pw),r.rig.kick("tp",-4*t.pw),r.rig.kick("hy",(Math.random()-.5)*16*t.pw))}(e=="kd"||e=="ko")&&(this.hype=1,setTimeout(()=>{this.f[t.s]&&this.fx.dust(this.f[t.s].pos,16)},e=="ko"?900:350))}snap(){return{r:this.round,c:this.clock,ph:this.phase,pt:this.pt,sl:this.slow,f:this.f.map(e=>[+e.pos.x.toFixed(3),+e.pos.z.toFixed(3),+e.yaw.toFixed(3),pm.indexOf(e.st),+e.t.toFixed(3),e.mv?.id||0,+e.hp.toFixed(1),+e.stam.toFixed(1),+e.meter.toFixed(1),e.c.rw,+e.d.toFixed(2),e.combo,e.low?1:0,e.inv>0?1:0]),e:this.evq.splice(0)}}apply(e){this.round=e.r,this.clock=e.c,e.ph!=this.phase&&(this.phase=e.ph),this.pt=e.pt,this.slow=e.sl,e.f.forEach((t,n)=>{let s=this.f[n];s.tp=Bt(t[0],0,t[1]),s.pos.distanceTo(s.tp)>1.2&&s.pos.copy(s.tp),s.yaw=t[2];let r=pm[t[3]];(r!=s.st||Math.abs(s.t-t[4])>.12||t[5]&&s.mv?.id!=t[5])&&(s.st=r,s.t=t[4]),s.mv=t[5]?Pi[t[5]]:null,s.hp=t[6],s.stam=t[7],s.meter=t[8],s.c.rw=t[9],s.d=t[10],s.combo=t[11],s.low=t[12],s.inv=t[13]?.1:0});for(let[t,n]of e.e)this.fire(t,n)}roundEnd(e,t){this.phase="end",this.pt=0,e>=0&&this.f[e].c.rw++,this.ev("round",{w:e,why:t,r:this.round})}update(e){e=Math.min(e,.05),this.time+=e;let t=1,n=this.spd;this.slowT>0?(this.slowT-=e*n,t=this.slow):this.slow=1,this.net=="guest"&&(t=this.slow||1);let s=e*t*n;this.stop>0&&(this.stop-=e*n,s=0),this.pt+=e*n;let[r,o]=this.f;if(this.net=="guest")for(let c of this.f)c.t+=s,c.tp&&c.pos.lerp(c.tp,1-Math.exp(-18*e)),c.st=="atk"&&c.mv&&(c.t=Math.min(c.t,c.mv.dur));else{if(this.phase=="intro"&&this.pt>3.4){this.phase="ready",this.pt=0;for(let u of this.f)u.set("idle")}this.phase=="ready"&&(this.rdy||(this.rdy=1,this.ev("ready",{r:this.round})),this.pt>(this.o.training?.5:1.5)&&(this.phase="fight",this.pt=0,this.rdy=0,this.ev("fight")));let c=s,l=[this.inputs[0],this.inputs[1]],h=this.phase=="fight";if(s>0){h&&!this.o.training&&(this.clock-=s),this.ai0&&h&&(l[0]=this.ai0.think(s)),this.ai&&h&&(l[1]=this.ai.think(s)),this.o.dummy&&h&&(l[1]=this.o.dummy(this,s));let u=1;for(;c>1e-5;){let d=Math.min(c,.016666666666666666);c-=d,this.f.forEach((f,g)=>f.step(d,h?u?l[g]:{...l[g],press:0}:{mx:0,sx:0})),u=0,this.collide()}for(let d of this.inputs)d.press=0}if(h&&!this.o.training){if(r.st=="ko"||o.st=="ko"){let u=r.st=="ko"?1:0;this.roundEnd(u,"KO")}else if(this.clock<=0){this.clock=0;let u=r.hp/r.maxHp,d=o.hp/o.maxHp;this.roundEnd(Math.abs(u-d)<.01?r.c.dmg>=o.c.dmg?0:1:u>d?0:1,"TIME")}}if(this.phase=="end"){let u=r.c.rw>o.c.rw||r.c.rw==o.c.rw&&r.hp>o.hp?0:1,d=this.f[r.hp<=0?1:o.hp<=0?0:u];if(this.pt>1.9&&d.st=="idle"&&d.set("win"),this.pt>4.4)if(Math.max(r.c.rw,o.c.rw)>=this.need)this.phase="over",this.ev("over",{w:r.c.rw>=this.need?0:1});else{this.round++,this.clock=this.o.time||75;let f=this.f.map(g=>g.meter);this.f.forEach((g,v)=>{g.reset(),g.meter=f[v]}),this.phase="ready",this.pt=0,this.cut=null}}}if(this.f.forEach(c=>c.pose(s>0?s:e*.04)),this.f.forEach((c,l)=>{if(c.st=="atk"&&c.t>c.mv.su-.13&&c.t<c.mv.su+c.mv.ac+.05){let u=c.mv.limb,d=c.rig.point(u),f=u[1]=="f"?c.rig.wp[u[0]=="r"?25:20]:u[1]=="h"?c.rig.wp[u[0]=="r"?15:9]:c.rig.wp[u[1]=="k"?u[0]=="r"?23:18:13];s>0&&this.fx.trail(l,d,d.clone().lerp(f,.3),!0,c.mv.sp?"#ffd27a":"#cfe0ff")}else this.fx.trail(l,null,null,!1)}),this.phase=="fight")for(let c of this.f)for(let l of c.rig.feet)l.t>0&&l.t<.05&&this.o.arena!="gym"&&Math.random()<.3&&this.fx.dust(l.p,1);this.fx.update(s>0?s:e*.15),this.hype=Math.max(this.phase=="end"?.8:0,this.hype-e*.5),this.camera(e);let a=r.pos.clone().lerp(o.pos,.5);this.arena.update(e*Math.max(t,.3),a,this.hype,this.cam),this.post.render(e,this.arena.exp,this.des)}collide(){let[e,t]=this.f,n=Bt().subVectors(t.pos,e.pos).setY(0),s=n.length()||.01,r=e.st=="down"||t.st=="down"||e.st=="ko"||t.st=="ko"?.4:.58;s<r&&(n.multiplyScalar((r-s)/2/s),e.pos.sub(n),t.pos.add(n));for(let o of this.f){let a=this.bound;if(this.o.arena=="gym"||this.o.arena=="fadedome")o.pos.x=Pl(o.pos.x,-a,a),o.pos.z=Pl(o.pos.z,-a,a);else{let c=Math.hypot(o.pos.x,o.pos.z);c>a&&o.pos.multiplyScalar(a/c)}}}camera(e){let[t,n]=this.f,s=t.pos.clone().lerp(n.pos,.5),r=Bt().subVectors(n.pos,t.pos).setY(0),o=r.length();r.normalize();let a=Bt(-r.z,0,r.x);a.dot(this.fr)<0&&a.dot(this.fr)>-.2&&a.copy(this.fr),this.fr.lerp(a,1-Math.exp(-2.4*e)).normalize();let c=this.cam.aspect,l=this.cam.fov*Math.PI/360,h=(o+1.55)/2/Math.tan(l)/c,u=innerHeight<440&&c>1.2,d=u?4.55:3.75,f=Pl(Math.max(h,d),d,c<.8?9:6.4),g=s.clone().addScaledVector(this.fr,f).setY((u?1.42:1.25)+f*.045),v=s.clone().setY(c<.8?.72:u?1.36:1.1),m=5;if(this.phase=="intro"){let x=this.pt<1.7?0:1,w=this.f[x],C=this.pt-(x?1.7:0),R=w.fwd(),U=Bt(R.z,0,-R.x);U.dot(this.fr)<0&&U.negate();let b=w.rig.s;g=w.pos.clone().addScaledVector(R,1.5-C*.12).addScaledVector(U,.75-C*.2).setY((1.42+C*.05)*b),v=w.pos.clone().setY(1.42*b),m=99}if(this.phase=="end"&&this.pt>1.9){let x=this.f[t.st=="win"?0:1],w=this.pt-1.9;g=x.pos.clone().addScaledVector(x.fwd().applyAxisAngle(Bt(0,1,0),-.5+w*.22),2.5).setY(.8+w*.12),v=x.pos.clone().setY(1.3),m=this.pt<2?99:6}if(this.cut){let x=this.cut;x.t+=e,x.t<x.d?(g=x.p.clone().add(Bt(x.t*.18,x.t*.05,0)),v=x.ko?n.st=="ko"?n.rig.wp[3].clone().lerp(x.l,.4):t.rig.wp[3].clone().lerp(x.l,.4):x.l,m=x.t<e*1.5?99:8):(this.cut=null,m=99)}let p=m>50?1:1-Math.exp(-m*e);this.cp.lerp(g,p),this.ct.lerp(v,p),this.shake*=Math.exp(-9*e);let _=this.shake,T=this.time*60;this.cam.position.copy(this.cp).add(Bt(Math.sin(T*1.7)*_,Math.sin(T*2.3)*_,0)),this.cam.lookAt(this.ct),this.cam.updateMatrixWorld(),this.des+=((this.phase=="end"&&this.pt<1.5&&(t.st=="ko"||n.st=="ko")?.55:0)-this.des)*Math.min(1,e*6)}};var yi=i=>({g:"m",tone:.66,race:{af:1,as:0,ca:0},mus:.78,wt:-.15,ht:1.83,def:.75,face:{},hair:{style:"twists",color:"#0d0a09",len:.45,fade:1},beard:"none",browT:1,eye:"#3a2414",top:"none",hands:"wraps",handC:"#f0c02a",handC2:"#f0c02a",ankles:"wraps",ankC:"#e8e4da",ankC2:"#e8e4da",shorts:"muay",shC:"#1f5a35",shC2:"#f2c321",wbC:"#f2c321",style:"muay",tatA:"none",tatL:"none",tatC:"none",tatB:"none",...i}),gn={kai:yi({id:"kai",name:'Kai "Eight Limbs" Mercer',nick:"KAI",armband:1,abC:"#1f5a35",abC2:"#f2c321",earring:"gold",face:{jaw:.2,cheek:.35,smile:.5,brow:.35,lips:.1},hair:{style:"twists",color:"#0d0a09",len:.5,fade:1}}),dre:yi({id:"dre",name:'Dre "Blackout" Coleman',nick:"DRE",tone:.72,style:"kick",top:"tank",topC:"#15171a",topC2:"#15171a",hands:"gloves",handC:"#15171a",handC2:"#d2452c",ankC:"#15171a",ankC2:"#15171a",shorts:"box",shC:"#b83a26",shC2:"#b83a26",wbC:"#a33220",mus:.85,wt:0,face:{jaw:.45,square:.4,brow:.75,smile:-.5,noseW:.2},hair:{style:"twists",color:"#0b0908",len:.7,fade:.9}}),niran:yi({id:"niran",name:"Niran Srisai",nick:"NIRAN",tone:.46,race:{af:0,as:1,ca:0},ht:1.74,mus:.75,wt:-.4,hair:{style:"buzz",color:"#0a0808",fade:1},shC:"#a51f2b",shC2:"#f4f0e6",wbC:"#f4f0e6",handC:"#f4f0e6",handC2:"#a51f2b",headband:"mongkol",hbC:"#f2c321",hbC2:"#a51f2b",armband:1,abC:"#a51f2b",abC2:"#f4f0e6",tatB:"geometric",tatC:"geometric",pattern:"flames",face:{cheek:.3,jaw:-.1}}),rico:yi({id:"rico",name:'Rico "Concrete" Valdez',nick:"RICO",tone:.4,race:{af:.15,as:.25,ca:.6},ht:1.78,mus:.85,wt:.35,def:.5,style:"box",hands:"gloves",handC:"#8d1f1f",handC2:"#e8e4da",ankles:"none",shorts:"box",shC:"#14181f",shC2:"#c9a23a",wbC:"#c9a23a",beard:"goatee",hair:{style:"buzz",color:"#100c0a",fade:.4},tatA:"smoke",tatC:"tribal",face:{jaw:.5,noseB:.5,square:.5,brow:.5},scar:1}),mika:yi({id:"mika",name:"Mika Tanaka",nick:"MIKA",g:"f",tone:.2,race:{af:0,as:1,ca:0},ht:1.69,mus:.75,wt:-.3,def:.5,style:"kick",top:"bra",topC:"#e8e4da",topC2:"#2b62b8",hands:"mma",handC:"#1c2230",handC2:"#2b62b8",shC:"#2b62b8",shC2:"#e8e4da",wbC:"#e8e4da",hair:{style:"ponytail",color:"#120d0c",len:.5,fade:1},browT:.7,eye:"#2a1a10",pattern:"bolts",face:{jaw:-.4,lips:.2}}),zuri:yi({id:"zuri",name:'Zuri "Hornet" Okafor',nick:"ZURI",g:"f",tone:.8,ht:1.76,mus:.9,wt:-.2,def:.6,style:"muay",top:"bra",topC:"#15171a",topC2:"#f2a51d",hands:"wraps",handC:"#f2a51d",handC2:"#15171a",shC:"#15171a",shC2:"#f2a51d",wbC:"#f2a51d",hair:{style:"cornrows",color:"#0b0908",len:.6,fade:1},browT:.75,armband:1,abC:"#15171a",abC2:"#f2a51d",earring:"gold",tatL:"geometric",face:{lips:.3,cheek:.5,jaw:-.2}}),anton:yi({id:"anton",name:'Anton "Winter" Volkov',nick:"VOLKOV",tone:.06,race:{af:0,as:0,ca:1},ht:1.93,mus:1,wt:.25,style:"kick",hands:"gloves",handC:"#e8e4da",handC2:"#2b3a55",ankles:"shins",ankC:"#2b3a55",ankC2:"#e8e4da",shorts:"box",shC:"#2b3a55",shC2:"#e8e4da",wbC:"#e8e4da",hair:{style:"mohawk",color:"#b98d4e",len:.3,fade:1},beard:"full",eye:"#5d86a8",tatA:"tribal",tatC:"tribal",face:{jaw:.6,square:.6,brow:.6,noseB:.3,chin:.4}}),marcus:yi({id:"marcus",name:'Marcus "Gravity" Boone',nick:"BOONE",tone:.9,ht:1.98,mus:1,wt:.75,def:.5,style:"box",hands:"gloves",handC:"#5b2a86",handC2:"#ffc94d",shorts:"box",shC:"#5b2a86",shC2:"#ffc94d",wbC:"#ffc94d",ankC:"#15171a",ankC2:"#ffc94d",hair:{style:"bald",color:"#0a0808"},beard:"full",chain:"gold",face:{jaw:.6,noseW:.5,headW:.3,brow:.4}}),sol:yi({id:"sol",name:'Sol "Afterglow" Reyes',nick:"SOL",tone:.52,race:{af:.5,as:.2,ca:.3},ht:1.8,mus:.85,wt:-.3,style:"kick",hands:"mma",handC:"#0e5f63",handC2:"#ff7a3d",shC:"#0e5f63",shC2:"#ff7a3d",wbC:"#ff7a3d",ankC:"#ff7a3d",ankC2:"#0e5f63",hair:{style:"locs",color:"#2a1710",len:.35,fade:1},headband:"band",hbC:"#ff7a3d",beard:"stubble",tatA:"geometric",tatL:"smoke",pattern:"stars",face:{cheek:.3,smile:.3}}),phantom:yi({id:"phantom",name:'Isaiah "The Phantom" Cross',nick:"PHANTOM",tone:.62,ht:1.88,mus:1,wt:0,def:.95,style:"muay",hands:"wraps",handC:"#f4f0e6",handC2:"#15171a",shC:"#0c0d10",shC2:"#f4f0e6",wbC:"#f4f0e6",ankC:"#15171a",ankC2:"#f4f0e6",armband:1,abC:"#15171a",abC2:"#f4f0e6",hair:{style:"twists",color:"#e6e2da",len:.4,fade:1},eye:"#8d9aa6",tatA:"smoke",tatB:"tribal",tatC:"smoke",scar:2,pattern:"bolts",face:{jaw:.4,cheek:.6,brow:.8,chin:.2}})},mm=()=>yi({id:"me",name:"New Fighter",nick:"ROOKIE",mus:.7,wt:0,def:.55,face:{},hair:{style:"twists",color:"#0d0a09",len:.4,fade:1}});var gm=[["super-freak","Super Freak","OG DOM P ft. BankrolTookie"],["on-my-way","On My Way","OG DOM P ft. BankrolTookie"],["lil-phony-homie","Lil Phony Homie","OG DOM P"],["expensive-habits","Expensive Habits","OG DOM P, KT5"],["dump-on-eeemmmmm","Dump On Eeemmmmm","OG DOM P"],["ready-or-not","Ready or Not","OG DOM P"],["early-bird","Early Bird","OG DOM P"],["bankrol","BankRol","OG DOM P, KT5"],["dont-even-try","Don't Even Try","OG DOM P, KT5"],["money-movemeant","Money MoveMeant","OG DOM P"],["fuck-cuh","Fuck Cuh","OG DOM P"],["uhhhhh","Uhhhhh","OG DOM P, KT5"],["5s-trippin","5s Trippin","OG DOM P, BankrolTookie, KT5"],["24-kobe-love","24 Kobe Love","OG DOM P, KT5, BankrolTookie"],["pop-hid","P.O.P H.I.D","OG DOM P, KT5"],["type-shit","Type Shit","OG DOM P, KT5, BankrolTookie"],["i-heart-u","I Heart U","OG DOM P, KT5, BankrolTookie"]];var Ne,jr,vn,Ut,Dl,Zo,Jo,Kr,fs=i=>440*2**((i-69)/12);function Qo(){if(Ne){Ne.resume?.();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ne=new i,jr=Ne.createDynamicsCompressor(),jr.threshold.value=-10,jr.ratio.value=5,jr.connect(Ne.destination),vn=Ne.createGain(),vn.gain.value=Ii.m,Kr=Ne.createAnalyser(),Kr.fftSize=64,vn.connect(Kr),vn.connect(jr),Ut=Ne.createGain(),Ut.gain.value=Ii.s,Ut.connect(jr),Dl=Ne.createBuffer(1,Ne.sampleRate*2,Ne.sampleRate);let e=Dl.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=Ne.createBuffer(2,Ne.sampleRate*1.8,Ne.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let c=0;c<a.length;c++)a[c]=(Math.random()*2-1)*(1-c/a.length)**3.2}Zo=Ne.createConvolver(),Zo.buffer=t;let n=Ne.createGain();n.gain.value=.35,Zo.connect(n),n.connect(vn);let s=Ne.createBufferSource();s.buffer=Dl,s.loop=!0,s.playbackRate.value=.7;let r=Ne.createBiquadFilter();r.type="bandpass",r.frequency.value=720,r.Q.value=.55,Jo=Ne.createGain(),Jo.gain.value=0,s.connect(r),r.connect(Jo),Jo.connect(Ut),s.start()}var Ii={m:.55,s:.9,set(i,e){this[i]=e,Ne&&(i=="m"?vn:Ut).gain.setTargetAtTime(e,Ne.currentTime,.05),i=="m"&&(bt.el.volume=e)}},Jr=i=>{Ne&&Jo.gain.setTargetAtTime(i,Ne.currentTime,.25)},vm=(i,e,t,n,s)=>{let r=Ne.createGain();return r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(n,i+e),r.gain.exponentialRampToValueAtTime(1e-4,i+e+t),r.connect(s),r},Ln=(i,e,t,n,s,r,o,a)=>{let c=Ne.createBufferSource();c.buffer=Dl;let l=Ne.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(s,i),a&&l.frequency.exponentialRampToValueAtTime(a,i+e),l.Q.value=r,c.connect(l),l.connect(vm(i,.002,e,t,o)),c.start(i,Math.random()),c.stop(i+e+.05)},zt=(i,e,t,n,s,r,o,a=.002,c=s)=>{let l=Ne.createOscillator();return l.type=e,l.frequency.setValueAtTime(t,i),n&&l.frequency.exponentialRampToValueAtTime(n,i+c),l.connect(vm(i,a,s,r,o)),l.start(i),l.stop(i+a+s+.05),l},Zt={hit(i,e){if(!Ne)return;let t=Ne.currentTime;zt(t,"sine",150-i*50,42,.13+i*.12,.7+i*.5,Ut),Ln(t,.05+i*.05,.5+i*.45,"lowpass",2600-i*900,.7,Ut,500),Ln(t,.018,.45,"highpass",3200,.5,Ut),i>.5&&Ln(t+.01,.22,.28*i,"bandpass",420,.8,Ut,160),e&&(zt(t,"sine",90,28,.7,1.1,Ut),Ln(t,.5,.4,"lowpass",900,.5,Ut,120))},block(){if(!Ne)return;let i=Ne.currentTime;zt(i,"triangle",210,95,.09,.45,Ut),Ln(i,.06,.32,"bandpass",900,1,Ut,420)},swing(i){if(!Ne)return;let e=Ne.currentTime;Ln(e,.12+i*.008,.1+i*.007,"bandpass",500+i*10,1.4,Ut,1500-i*30)},fade(){if(!Ne)return;let i=Ne.currentTime;Ln(i,.28,.28,"bandpass",300,2.5,Ut,3200),zt(i,"sine",240,880,.25,.1,Ut,.02)},perfect(){if(!Ne)return;let i=Ne.currentTime;[74,81,86].forEach((e,t)=>zt(i+t*.05,"sine",fs(e),0,.5,.16,Ut)),zt(i,"sine",70,35,.6,.7,Ut)},bell(i=1){if(Ne)for(let e=0;e<i;e++){let t=Ne.currentTime+e*.28;[[880,.34,1.5],[1318,.2,1.1],[2217,.13,.8],[3110,.07,.45]].forEach(([n,s,r])=>zt(t,"sine",n,0,r,s,Ut)),Ln(t,.02,.3,"highpass",4e3,1,Ut)}},cheer(i=1){if(!Ne)return;let e=Ne.currentTime;for(let t=0;t<3;t++)Ln(e+t*.06,1.3+i,.16*i,"bandpass",620+t*420,.8,Ut,900+t*380)},ui(){if(!Ne)return;let i=Ne.currentTime;Ln(i,.03,.2,"highpass",2400,1,Ut),zt(i,"triangle",330,180,.05,.13,Ut)},ok(){if(!Ne)return;let i=Ne.currentTime;[67,74].forEach((e,t)=>zt(i+t*.07,"triangle",fs(e),0,.18,.16,Ut))},level(){if(!Ne)return;let i=Ne.currentTime;[62,66,69,74,78].forEach((e,t)=>zt(i+t*.08,"triangle",fs(e),0,.5,.17,Ut))}};var F_=[{n:"Walkout",a:"Fade FM Originals",g:"Trap",bpm:142,root:38,ch:[0,0,8,7],k:"x.....x...x.....",s:"........x.......",h:"x.x.x.xxx.x.xxxx",b:"x.....x...x...x.",l:[12,null,15,null,19,null,15,14,12,null,null,10,12,null,7,null],lt:"bell",p:1},{n:"Eight Limbs",a:"Fade FM Originals",g:"Muay Thai drums",bpm:118,root:45,ch:[0,0,5,0],k:"x..x..x.x..x..x.",s:"....x..x....x.xx",h:"x.xxx.xxx.xxx.xx",b:"x.......x.....x.",l:[12,14,16,19,16,14,12,null,21,19,16,14,16,null,14,12],lt:"reed",p:0,dr:1},{n:"Concrete Lungs",a:"Fade FM Originals",g:"Drill",bpm:144,root:36,ch:[0,8,5,7],k:"x..x......x..x..",s:"......x.......x.",h:"x..x..x.x..x..xx",b:"x..x..x...x..x..",l:[null,12,null,null,15,null,14,null,null,12,null,11,null,null,8,null],lt:"pluck",p:1},{n:"Midnight Soi",a:"Fade FM Originals",g:"Synthwave",bpm:104,root:33,ch:[0,8,3,10],k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x.",b:"x.xxx.xxx.xxx.xx",l:[24,null,null,27,null,31,null,null,29,null,27,null,24,null,22,null],lt:"saw",p:1},{n:"Corner Stool",a:"Fade FM Originals",g:"Lo-fi",bpm:82,root:41,ch:[0,5,10,3],k:"x......x..x.....",s:"....x.......x..x",h:"x.x.x.x.x.x.x.x.",b:"x......x..x.....",l:[19,null,22,null,null,24,null,22,null,19,null,null,17,null,15,null],lt:"keys",p:2},{n:"Undisputed",a:"Fade FM Originals",g:"Phonk",bpm:132,root:37,ch:[0,0,3,10],k:"x...x...x...x..x",s:"....x.......x...",h:"x.xxx.xxx.xxx.xx",b:"x..x..x.x..x..x.",l:[12,12,null,15,null,12,null,10,12,null,19,null,18,15,12,null],lt:"cow",p:0},{n:"Last Round",a:"Fade FM Originals",g:"Cinematic",bpm:96,root:38,ch:[0,8,3,7],k:"x.......x.x.....",s:"............x...",h:"x.x.x.x.x.x.x.xx",b:"x...x...x...x...",l:[12,15,19,24,19,15,12,15,14,17,20,26,20,17,14,17],lt:"str",p:1,dr:1}],N_=[0,3,7,10];function O_(i,e,t,n,s,r){let o=fs(n),a=Ne.createGain();a.gain.value=1,a.connect(vn);let c=Ne.createGain();if(c.gain.value=.5,a.connect(c),c.connect(Zo),t=="bell")zt(i,"sine",o,0,.7,r,a),zt(i,"sine",o*3.01,0,.22,r*.35,a);else if(t=="pluck")zt(i,"triangle",o,0,.32,r*1.2,a),zt(i,"square",o,0,.06,r*.2,a);else if(t=="keys"){let l=zt(i,"sine",o,0,.9,r,a,.006);zt(i,"triangle",o*2,0,.3,r*.25,a),l.detune.value=Math.random()*14-7}else if(t=="cow")zt(i,"square",o*1.5,0,.16,r*.38,a),zt(i,"square",o*2.24,0,.12,r*.26,a);else{let l=Ne.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(t=="reed"?2600:t=="str"?1500:2400,i),l.frequency.exponentialRampToValueAtTime(t=="reed"?1300:600,i+s),l.Q.value=t=="reed"?5:2,l.connect(a);for(let h of t=="reed"?[0]:[-9,8]){let u=zt(i,"sawtooth",t=="reed"?o*.97:o,t=="reed"?o:0,s,r*.42,l,t=="str"?.03:.01,.05);u.detune.value=h}}}var Fu=class{constructor(){this.el=new Audio,this.tracks=[.../claude/.test(location.hostname)?[]:gm.map(([e,t,n])=>({n:t,g:n,kind:"file",own:1,url:"music/"+e+".m4a"})),...F_.map(e=>({...e,kind:"syn"}))],this.el.preload="none",this.i=0,this.on=!1,this.el.loop=!1,this.el.volume=.55,this.el.onended=()=>this.next(),this.step=0,this.cb=()=>{}}get cur(){return this.tracks[this.i]}play(){if(Qo(),!Ne)return;this.on=!0;let e=this.cur;e.kind=="file"?(clearInterval(this.iv),this.src!=e.url&&(this.src=e.url,this.el.src=e.url),this.el.volume=Ii.m,this.el.play().catch(t=>{t.name=="AbortError"||this.src!=e.url||(this.on=!1,this.cb(t))})):(this.el.pause(),this.nt=Ne.currentTime+.08,clearInterval(this.iv),this.iv=setInterval(()=>this.sched(),30)),this.cb()}pause(){this.on=!1,clearInterval(this.iv),this.el.pause(),this.cb()}toggle(){this.on?this.pause():this.play()}go(e){let t=this.on;this.pause(),this.i=(this.i+e+this.tracks.length)%this.tracks.length,this.step=0,this.src=null,t?this.play():this.cb()}next(){this.go(1)}prev(){this.go(-1)}sel(e){this.go(e-this.i),this.on||this.play()}add(e,t){this.tracks.push({n:e.replace(/\.[^.]+$/,"").slice(0,40),a:"Your music",g:"My songs",kind:"file",url:URL.createObjectURL(t),key:e}),this.cb()}remove(e){let t=this.tracks[e];if(!(t?.kind!="file"||t.own))return e==this.i?this.go(-1):e<this.i&&this.i--,this.tracks.splice(e,1),URL.revokeObjectURL(t.url),this.cb(),t.key}sched(){if(Ne.state!="running"){this.nt=Ne.currentTime+.1;return}for(;this.nt<Ne.currentTime+.16;){this.tick(this.nt);let e=60/this.cur.bpm/4,t=this.cur.g=="Lo-fi"?this.step%2?.82:1.18:1;if(this.nt+=e*t,this.step++,this.step>=1024){this.next();return}}}tick(e){let t=this.cur,n=this.step%16,s=this.step/16|0,r=s%16,o=60/t.bpm/4,a=t.ch[s%4],c=t.root+a,l=s<4,h=r>=12&&r<14&&s>8,u=!l&&!h;if(t.k[n]=="x"&&!h&&!(l&&s<2)&&(zt(e,"sine",t.dr?170:150,t.dr?62:44,t.dr?.28:.24,.85,vn),Ln(e,.012,.2,"highpass",2500,1,vn)),t.s[n]=="x"&&u&&(Ln(e,.15,.34,"bandpass",t.dr?900:1900,.7,vn),zt(e,"triangle",t.dr?260:210,t.dr?170:140,.1,.3,vn)),t.h[n]=="x"&&s>=1&&(Ln(e,n%4==2?.06:.028,.1+(n%2?0:.04),"highpass",8e3,.8,vn),u&&t.g=="Trap"&&n==14&&s%2))for(let f of[.33,.66])Ln(e+o*f,.02,.08,"highpass",8500,1,vn);if(t.b[n]=="x"&&(u||h)){let f=t.g=="Synthwave"?.16:.42;zt(e,t.g=="Synthwave"?"sawtooth":"sine",fs(c),fs(c)*.985,f,t.g=="Synthwave"?.16:.5,vn,.004),zt(e,"triangle",fs(c+12),0,f*.5,.09,vn)}if(t.p&&n==0){let f=o*15;for(let g of N_.slice(0,t.p==2?4:3)){let v=Ne.createBiquadFilter();v.type="lowpass",v.frequency.value=l?500:900,v.connect(vn);let m=Ne.createOscillator(),p=Ne.createOscillator(),_=Ne.createGain();m.type=p.type=t.p==2?"triangle":"sawtooth",m.frequency.value=fs(c+24+(g==3&&[8,3,10].includes(a)?4:g)),p.frequency.value=m.frequency.value,p.detune.value=9,_.gain.setValueAtTime(0,e),_.gain.linearRampToValueAtTime(t.p==2?.05:.026,e+.12),_.gain.setValueAtTime(t.p==2?.05:.026,e+f*.7),_.gain.linearRampToValueAtTime(0,e+f),m.connect(_),p.connect(_),_.connect(v),v.connect(Zo),m.start(e),p.start(e),m.stop(e+f),p.stop(e+f)}}let d=t.l[(n+(s%4==3?8:0))%16];d!=null&&(r%8>=2||h)&&!(s%8==7&&n>11)&&O_(e,t,t.lt,t.root+24+d,o*2.4,.13)}levels(e=12){if(!Kr||!this.on)return Array(e).fill(0);if(this.cur.kind=="file")return Array.from({length:e},(n,s)=>.3+.5*Math.abs(Math.sin(performance.now()/160+s*1.7)));let t=new Uint8Array(Kr.frequencyBinCount);return Kr.getByteFrequencyData(t),Array.from({length:e},(n,s)=>t[1+s*2]/255)}},bt=new Fu;var un=(i,e,t,n)=>({t:i,f:e,n:t,x:n}),ps=(i,...e)=>e.reduce((t,n)=>t+(i.by[n]||0),0),qe={ko:un("Win by knockout",(i,e)=>e.why=="KO"&&e.won?1:0,1,60),fast:i=>un(`Win a round in under ${i}s`,(e,t)=>t.fast&&t.fast<=i?1:0,1,60),jabs:i=>un(`Land ${i} jabs`,e=>ps(e,"jab","bodyjab"),i,30),punch:i=>un(`Land ${i} punches`,e=>ps(e,"jab","bodyjab","cross","hook","bodyhook","upper","overhand","blackout","backfist","superman"),i,35),kicks:i=>un(`Land ${i} kicks`,e=>ps(e,"low","body","head","teep","spin","front","revround"),i,40),low:i=>un(`Land ${i} low kicks`,e=>ps(e,"low"),i,35),body:i=>un(`Land ${i} body shots`,e=>ps(e,"bodyjab","bodyhook","body","teep","knee","spin"),i,40),clinch:i=>un(`Land ${i} elbows, knees or uppercuts`,e=>ps(e,"elbow","knee","upper","flyknee","blackout"),i,40),power:i=>un(`Land ${i} power punches`,e=>ps(e,"cross","hook","bodyhook","upper","overhand","backfist"),i,35),combo:i=>un(`Land a ${i}-hit combo`,e=>e.best,i,45),block:i=>un(`Block ${i} strikes`,e=>e.blocks,i,35),fade:i=>un(`Perfect Fade ${i} strike${i>1?"s":""}`,e=>e.perfect,i,55),counter:i=>un(`Land ${i} counters`,e=>e.counter,i,45),special:i=>un(`Land your signature move${i>1?` ${i} times`:""}`,e=>ps(e,"flyknee","spin","blackout","superman"),i,50),stand:un("Never get knocked down",(i,e)=>e.done?i.kdd==0&&e.won?1:0:(i.kdd,0),1,45),health:i=>un(`Win a round with ${i}% health left`,(e,t)=>t.bestHp>=i?1:0,1,55),kd:i=>un("Score a knockdown",e=>e.kd,i,50)},xm=[()=>qe.ko,()=>qe.fast(35),()=>qe.jabs(8),()=>qe.punch(18),()=>qe.body(8),()=>qe.combo(4),()=>qe.block(8),()=>qe.fade(2),()=>qe.counter(3),()=>qe.special(1),()=>qe.stand,()=>qe.health(60),()=>qe.kd(1),()=>qe.clinch(5)],Ul=[{n:"Eight Count",d:"Everybody starts in the same ring.",f:[{o:"rico",a:"gym",l:1,obj:[qe.jabs(5),qe.punch(12),qe.ko],x:90,s:[["Coach Mae","You want on the Fade circuit? Nobody asks to get on. You get noticed."],["Coach Mae","Rico has never lost a spar in this gym. Go get noticed."],["Rico","I hit like the building fell on you, kid."]],w:"Coach Mae: Huh. Rico is still looking for his mouthpiece. Tomorrow, the Yard."},{o:"zuri",a:"warehouse",l:2,obj:[qe.block(5),qe.body(5),qe.combo(3)],x:110,s:[["Vee Laurent","No cameras, no commission. Just a cage and people who talk."],["Zuri","They call me Hornet. You only hear me after it stings."]],w:"Vee Laurent: The clip has two million views. I run Fade. We should talk."},{o:"sol",a:"warehouse",l:3,obj:[qe.fade(1),qe.kicks(6),qe.ko],x:130,s:[["Vee Laurent","Win tonight and I fly you to Bangkok. Lose and I never met you."],["Sol","No hard feelings. I just really want that plane ticket."]],w:"Sol: Window seat. Take the window seat."}]},{n:"Soi Season",d:"Bangkok teaches you the other four limbs.",f:[{o:"niran",a:"soi",l:4,obj:[qe.low(5),qe.block(8),qe.stand],x:150,s:[["Coach Mae","Rain on the street, no ropes. Keep your feet under you."],["Niran","I had my first fight at eight. This is number two hundred."]],w:"Niran: Two hundred and one, then. Come back tomorrow. I will show you the knee."},{o:"mika",a:"soi",l:5,obj:[qe.counter(2),qe.combo(4),qe.fast(45)],x:170,s:[["Mika","You telegraph your right. I have watched every fight you ever had. Twice."],["Coach Mae","So show her something that is not on tape."]],w:"Mika: Fine. That one was not on tape."},{o:"kai",a:"temple",l:6,obj:[qe.clinch(5),qe.fade(2),qe.ko],x:200,s:[["Kai","Eight limbs. You have been fighting with two and a half."],["Kai","Beat me here and the whole circuit has to say your name."]],w:"Kai: Say it with me. Eight limbs. Now go win something with them."}]},{n:"Skyline",d:"Bigger names. Longer drops.",f:[{o:"marcus",a:"rooftop",l:6,obj:[qe.body(10),qe.stand,qe.special(1)],x:220,s:[["Boone","They call me Gravity. Look over the edge and think about that."],["Coach Mae","Do not trade with him. Fade, then make him pay."]],w:"Boone: Huh. So that is what falling feels like."},{o:"anton",a:"rooftop",l:7,obj:[qe.counter(3),qe.kicks(8),qe.health(40)],x:240,s:[["Volkov","Where I am from, this is warm weather."],["Vee Laurent","He broke two sparring partners this week. The gate loves him."]],w:"Vee Laurent: Coliseum. Saturday. It sold out in nine minutes."},{o:"dre",a:"coliseum",l:8,obj:[qe.combo(5),qe.fade(2),qe.ko],x:280,s:[["Dre","I turn the lights off. That is the whole job."],["Coach Mae","He is the best right hand alive. So be somewhere else when it lands."]],w:"Dre: ...Who turned the lights back on?"}]},{n:"The Fade",d:"One name left above yours.",f:[{o:"kai",a:"coliseum",l:8,obj:[qe.clinch(7),qe.block(10),qe.kd(1)],x:300,s:[["Kai","I taught you that knee. I did not teach you the answer to it."],["Vee Laurent","Winner gets the eliminator. Loser gets a handshake."]],w:"Kai: Now I am going to have to learn the answer."},{o:"dre",a:"fadedome",l:9,obj:[qe.counter(4),qe.special(2),qe.health(35)],x:330,s:[["Dre","I have watched that knockout every night since. Not tonight."],["Coach Mae","The Phantom is in the front row. Do not look at him."]],w:"The Phantom: Finally."},{o:"phantom",a:"fadedome",l:10,obj:[qe.fade(3),qe.combo(5),qe.ko],x:500,s:[["Coach Mae","I trained him before you. He never lost because he never stayed for the hit."],["The Phantom","Thirty-one fights. Nobody has ever touched me twice."],["Coach Mae","Then touch him three times."]],w:"Coach Mae: Best Fade fighter in the world. I should have charged you more."}]}],ei=Ul.flatMap((i,e)=>i.f.map((t,n)=>({...t,ch:e,k:n}))),B_={muay:[["jab","cross"],["jab","cross","low"],["cross","hook","body"]],kick:[["jab","cross"],["jab","cross","low"],["hook","cross","head"]],box:[["jab","cross"],["jab","cross","hook"],["bodyhook","hook","overhand"]]},z_={muay:["low","body","teep","elbow","knee"],kick:["low","body","teep","head","knee"],box:["bodyhook","upper","hook","overhand","bodyjab"]},Zr=[{id:"basics",n:"Fundamentals",d:"Straight punches at range.",x:60,m:"idle",t:i=>[{k:"land",id:["jab"],n:5,t:"Land 5 jabs"},{k:"land",id:["cross"],n:5,t:"Land 5 crosses"},{k:"seq",q:["jab","cross"],n:3,t:"Jab, then cross. 3 times"}]},{id:"arsenal",n:"Full Arsenal",d:"One of everything your style has.",x:80,m:"idle",t:i=>z_[i].map(e=>({k:"land",id:[e],n:3,name:e}))},{id:"combos",n:"Combination Work",d:"Link strikes before the hit-stun ends.",x:100,m:"idle",t:i=>B_[i].map(e=>({k:"seq",q:e,n:2})).concat({k:"c",f:e=>e.best,n:5,t:"Land a 5-hit combo"})},{id:"shell",n:"Shell Defense",d:"Your partner throws. You keep your hands up.",x:90,m:"attack",t:i=>[{k:"c",f:e=>e.blocks,n:8,t:"Block 8 strikes"}]},{id:"fade",n:"The Fade",d:"Slip as the strike lands. Time slows, damage goes up.",x:130,m:"attack",t:i=>[{k:"c",f:e=>e.perfect,n:4,t:"Perfect Fade 4 strikes"},{k:"c",f:e=>e.counter,n:3,t:"Land 3 counters"}]},{id:"spinning",n:"Spins and Front Kicks",d:"Hold back and strike. Big risk, big damage.",x:120,m:"idle",t:i=>[{k:"land",id:["backfist"],n:3,t:"Land 3 Spinning Backfists: back + Jab"},...i=="box"?[]:[{k:"land",id:["front"],n:3,t:"Land 3 Front Kicks: back + Low"},{k:"land",id:["revround"],n:3,t:"Land 3 Reverse Roundhouses: back + High"}]]},{id:"power",n:"Signature Move",d:"Fill the meter, then let it go.",x:110,m:"meter",t:i=>[{k:"land",id:["flyknee","spin","blackout"],n:2,t:"Land your signature move twice"},{k:"land",id:["superman"],n:2,t:"Land 2 Superman Punches: hold forward, press Special"}]},{id:"spar",n:"Open Sparring",d:"Live partner, no clock, no knockouts.",x:0,m:"spar",t:i=>[]}],V_=[[1,"Rookie"],[4,"Prospect"],[8,"Contender"],[12,"Headliner"],[16,"Champion"],[20,"Best Fade Fighter"]],Nu=i=>V_.filter(e=>i>=e[0]).pop()[1],ms=i=>90+i*45,ym=[["pow","Power","Damage on every strike"],["spd","Speed","Hands, feet and footwork"],["stm","Stamina","Gas tank and recovery"],["def","Defense","Damage taken goes down"],["chin","Chin","Health and stun resistance"]],js=(i,e)=>{let t=Math.min(9,1.5+i*.72);return e=="box"?{pow:t+1,spd:t,stm:t,def:t-.5,chin:t+.5}:e=="kick"?{pow:t,spd:t+1,stm:t,def:t,chin:t}:{pow:t+.5,spd:t,stm:t+.5,def:t,chin:t}},Ks={durag:2,band:2,stars:2,mongkol:3,stripes:3,chain:4,geometric:4,bolts:5,shades:6,smoke:6,flames:7,shins:3},_m="fade-save-1",se={me:null,mine:[],act:0,xp:0,lvl:1,sp:0,st:{pow:3,spd:3,stm:3,def:3,chin:3},prog:0,stars:{},drills:{},w:0,l:0,ko:0,pick:"kai",set:{q:null,m:.55,s:.9}};try{let i=JSON.parse(localStorage.getItem(_m));i&&Object.assign(se,i)}catch{}var Xi=()=>{try{localStorage.setItem(_m,JSON.stringify(se))}catch{}};function Ou(i){se.xp+=i;let e=0;for(;se.xp>=ms(se.lvl)&&se.lvl<30;)se.xp-=ms(se.lvl),se.lvl++,se.sp+=2,e++;return Xi(),e}var Bu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return H_(e).buffer}};function H_(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Hu(i){return new zu(i).unpack()}function Gu(i){let e=new Vu,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var zu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Vu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Bu,this._textEncoder=new TextEncoder}};var Sm=!0,Mm=!0;function Qr(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function ki(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ea("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Tm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Sm=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function wm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Mm=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function ea(){if(typeof window=="object"){if(Sm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function eo(i,e){Mm&&console.warn(i+" is deprecated, please use "+e+" instead.")}function Em(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Qr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Qr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Qr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Qr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function bm(i){return Object.prototype.toString.call(i)==="[object Object]"}function qu(i){return bm(i)?Object.keys(i).reduce(function(e,t){let n=bm(i[t]),s=n?qu(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Wu(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Wu(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Wu(i,i.get(s),t)})}))}function Xu(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Wu(i,a,s)})}),s}var Ol={};xa(Ol,{fixNegotiationNeeded:()=>Zu,shimAddTrackRemoveTrack:()=>Ju,shimAddTrackRemoveTrackWithNative:()=>Am,shimGetSendersWithDtmf:()=>ju,shimGetUserMedia:()=>Fl,shimMediaStream:()=>$u,shimOnTrack:()=>Yu,shimPeerConnection:()=>Nl,shimSenderReceiverGetStats:()=>Ku});var Cm=ea;function Fl(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(v=>g.label.toLowerCase().includes(v)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Cm("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Cm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function $u(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Yu(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ki(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function ju(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ku(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Xu(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),ki(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Xu(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Am(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Ju(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Am(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new i.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let v=r(this,g);d[0].apply(null,[v])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>h.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Nl(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Zu(i,e){e.version>102||ki(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var Vl={};xa(Vl,{shimAddTransceiver:()=>rd,shimCreateAnswer:()=>cd,shimCreateOffer:()=>ad,shimGetDisplayMedia:()=>Rm,shimGetParameters:()=>od,shimGetStats:()=>ed,shimGetUserMedia:()=>Bl,shimOnTrack:()=>Qu,shimPeerConnection:()=>zl,shimRTCDataChannel:()=>sd,shimReceiverGetStats:()=>nd,shimRemoveStream:()=>id,shimSenderGetStats:()=>td});function Bl(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){eo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Rm(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Qu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function zl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function ed(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function td(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function nd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),ki(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function id(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){eo("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function sd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function rd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function od(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ad(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function cd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Hl={};xa(Hl,{shimAudioContext:()=>gd,shimCallbacksAPI:()=>ud,shimConstraints:()=>Pm,shimCreateOfferLegacy:()=>md,shimGetUserMedia:()=>dd,shimLocalStreamsAPI:()=>ld,shimRTCIceServerUrls:()=>fd,shimRemoteStreamsAPI:()=>hd,shimTrackEventTransceiver:()=>pd});function ld(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function hd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function ud(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function dd(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(Pm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function Pm(i){return i&&i.video!==void 0?Object.assign({},i,{video:qu(i.video)}):i}function fd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(eo("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function pd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function md(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function gd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var yd={};xa(yd,{removeExtmapAllowMixed:()=>ql,shimAddIceCandidateNullOrEmpty:()=>sa,shimConnectionState:()=>Wl,shimMaxMessageSize:()=>na,shimParameterlessSetLocalDescription:()=>ra,shimRTCIceCandidate:()=>ta,shimRTCIceCandidateRelayProtocol:()=>Gl,shimSendThrowTypeError:()=>ia});var to=of(xd());function ta(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=to.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,ki(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Gl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||ki(i,"icecandidate",e=>{if(e.candidate){let t=to.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function na(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=to.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=to.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=to.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function ia(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},ki(i,"datachannel",s=>(t(s.channel,s.target),s))}function Wl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function ql(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function sa(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ra(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var G_=of(xd());function Im({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=ea,n=Em(i),s={browserDetails:n,commonShim:yd,extractVersion:Qr,disableLog:Tm,disableWarnings:wm,sdp:G_};switch(n.browser){case"chrome":if(!Ol||!Nl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Ol,sa(i,n),ra(i,n),Fl(i,n),$u(i,n),Nl(i,n),Yu(i,n),Ju(i,n),ju(i,n),Ku(i,n),Zu(i,n),ta(i,n),Gl(i,n),Wl(i,n),na(i,n),ia(i,n),ql(i,n);break;case"firefox":if(!Vl||!zl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Vl,sa(i,n),ra(i,n),Bl(i,n),zl(i,n),ed(i,n),Qu(i,n),id(i,n),td(i,n),nd(i,n),sd(i,n),rd(i,n),od(i,n),ad(i,n),cd(i,n),ta(i,n),Wl(i,n),na(i,n),ia(i,n);break;case"safari":if(!Hl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Hl,sa(i,n),ra(i,n),fd(i,n),md(i,n),ud(i,n),ld(i,n),hd(i,n),pd(i,n),dd(i,n),gd(i,n),ta(i,n),Gl(i,n),na(i,n),ia(i,n),ql(i,n);break;default:t("Unsupported browser!");break}return s}var W_=Im({window:typeof window>"u"?void 0:window}),_d=W_;function Qs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var $l=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function q_(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var bd=_d.default||_d,oa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return bd.browserDetails.browser}getVersion(){return bd.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=bd.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},X_=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Lm=()=>Math.random().toString(36).slice(2),km={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Sd=class extends $l{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=km,this.browser=oa.getBrowser(),this.browserVersion=oa.getVersion(),this.pack=Gu,this.unpack=Hu,this.supports=(function(){let t={browser:oa.isBrowserSupported(),webRTC:oa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(km),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!oa.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=X_,this.randomToken=Lm}},Dn=new Sd,$_="PeerJS: ";var Md=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[$_,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},ke=new Md,Dd={},Y_=Object.prototype.hasOwnProperty,Sn="~";function ha(){}Object.create&&(ha.prototype=Object.create(null),new ha().__proto__||(Sn=!1));function j_(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function Dm(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new j_(t,n||i,s),o=Sn?Sn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Xl(i,e){--i._eventsCount===0?i._events=new ha:delete i._events[e]}function yn(){this._events=new ha,this._eventsCount=0}yn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Y_.call(t,n)&&e.push(Sn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};yn.prototype.listeners=function(e){var t=Sn?Sn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};yn.prototype.listenerCount=function(e){var t=Sn?Sn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};yn.prototype.emit=function(e,t,n,s,r,o){var a=Sn?Sn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};yn.prototype.on=function(e,t,n){return Dm(this,e,t,n,!1)};yn.prototype.once=function(e,t,n){return Dm(this,e,t,n,!0)};yn.prototype.removeListener=function(e,t,n,s){var r=Sn?Sn+e:e;if(!this._events[r])return this;if(!t)return Xl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&Xl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Xl(this,r)}return this};yn.prototype.removeAllListeners=function(e){var t;return e?(t=Sn?Sn+e:e,this._events[t]&&Xl(this,t)):(this._events=new ha,this._eventsCount=0),this};yn.prototype.off=yn.prototype.removeListener;yn.prototype.addListener=yn.prototype.on;yn.prefixed=Sn;yn.EventEmitter=yn;Dd=yn;var er={};Qs(er,"ConnectionType",()=>vs);Qs(er,"PeerErrorType",()=>Yt);Qs(er,"BaseConnectionErrorType",()=>Td);Qs(er,"DataConnectionErrorType",()=>Ud);Qs(er,"SerializationType",()=>Ql);Qs(er,"SocketEventType",()=>gs);Qs(er,"ServerMessageType",()=>xn);var vs=(function(i){return i.Data="data",i.Media="media",i})({}),Yt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Td=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Ud=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Ql=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),gs=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),xn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Um="1.5.5",wd=class extends Dd.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Um),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),ke.log("Server message received:",r)}catch{ke.log("Invalid server message",s.data);return}this.emit(gs.Message,r)},this._socket.onclose=s=>{this._disconnected||(ke.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(gs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ke.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ke.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:xn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(gs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Yl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===vs.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ke.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;ke.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(ke.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:xn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ke.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Td.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ke.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Td.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ke.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ke.log("Listening for data channel"),e.ondatachannel=o=>{ke.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},ke.log("Listening for remote stream"),e.ontrack=o=>{ke.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,n);if(c.type===vs.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){ke.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);ke.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ke.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===vs.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:xn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Yt.WebRTC,s),ke.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Yt.WebRTC,n),ke.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();ke.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ke.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:xn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Yt.WebRTC,s),ke.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Yt.WebRTC,n),ke.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;ke.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),ke.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Yt.WebRTC,o),ke.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){ke.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ke.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Yt.WebRTC,t),ke.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ke.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ke.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){ke.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},jl=class extends Dd.EventEmitter{emitError(e,t){ke.error("Error:",t),this.emit("error",new Ed(`${e}`,t))}},Ed=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Kl=class extends jl{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Pd,ca=class ca extends Kl{get type(){return vs.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ca.ID_PREFIX+Dn.randomToken(),this._negotiator=new Yl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ke.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case xn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case xn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:ke.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ke.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Pd=new WeakMap,ro(ca,Pd,ca.ID_PREFIX="mc_");var Jl=ca,Cd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Um),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ke.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Dn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Dn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ke.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Id,kd,Zs=class Zs extends Kl{get type(){return vs.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Zs.ID_PREFIX+Lm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Yl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ke.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ud.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case xn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case xn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ke.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Id=new WeakMap,kd=new WeakMap,ro(Zs,Id,Zs.ID_PREFIX="dc_"),ro(Zs,kd,Zs.MAX_BUFFERED_AMOUNT=8388608);var Zl=Zs,ua=class extends Zl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Zl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ke.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},aa=class extends ua{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new $l,this.serialization=Ql.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Hu(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=q_(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Gu(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ke.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},Ad=class extends ua{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ql.None}},Rd=class extends ua{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=Dn.chunkedMTU){this.emitError(Ud.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ql.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Ld,la=class la extends jl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Ad,json:Rd,binary:aa,"binary-utf8":aa,default:aa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:Dn.CLOUD_HOST,port:Dn.CLOUD_PORT,path:"/",key:la.DEFAULT_KEY,token:Dn.randomToken(),config:Dn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Dn.CLOUD_HOST?this._options.secure=Dn.isSecure():this._options.host==Dn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ke.setLogFunction(this._options.logFunction),ke.logLevel=this._options.debug||0,this._api=new Cd(t),this._socket=this._createServerConnection(),!Dn.supports.audioVideo&&!Dn.supports.data){this._delayedAbort(Yt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Dn.validateId(n)){this._delayedAbort(Yt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Yt.ServerError,s))}_createServerConnection(){let e=new wd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(gs.Message,t=>{this._handleMessage(t)}),e.on(gs.Error,t=>{this._abort(Yt.SocketError,t)}),e.on(gs.Disconnected,()=>{this.disconnected||(this.emitError(Yt.Network,"Lost connection to server."),this.disconnect())}),e.on(gs.Close,()=>{this.disconnected||this._abort(Yt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case xn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case xn.Error:this._abort(Yt.ServerError,n.msg);break;case xn.IdTaken:this._abort(Yt.UnavailableID,`ID "${this.id}" is taken`);break;case xn.InvalidKey:this._abort(Yt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case xn.Leave:ke.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case xn.Expire:this.emitError(Yt.PeerUnavailable,`Could not connect to peer ${s}`);break;case xn.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),ke.warn(`Offer received for existing Connection ID:${r}`)),n.type===vs.Media){let c=new Jl(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===vs.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{ke.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){ke.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):ke.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ke.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Jl(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){ke.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ke.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ke.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;ke.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ke.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ke.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Yt.ServerError,t))}};Ld=new WeakMap,ro(la,Ld,la.DEFAULT_KEY="peerjs");var da=la;var Fm="fade-kbx1-",Nm="ABCDEFGHJKLMNPQRSTUVWXYZ",eh=class{constructor(e){this.on=e,this.role=null}close(){try{this.c?.close(),this.p?.destroy(),this.bc?.close()}catch{}this.c=this.p=this.bc=null,this.role=null,this.dead=1}send(e){this.bc?this.bc.postMessage({r:this.role,m:e}):this.c?.open&&this.c.send(e)}wire(e){this.c=e,e.on("open",()=>{this.on("open"),this.role=="host"&&this.p?.disconnect()}),e.on("data",t=>this.on("msg",t)),e.on("close",()=>!this.dead&&this.on("lost")),e.on("error",()=>this.on("lost"))}local(e){this.role=e,this.bc=new BroadcastChannel("fade-local"),this.bc.onmessage=t=>{t.data.r!=this.role&&(t.data.m.t=="knock"?(this.send({t:"knock2"}),this.on("open")):t.data.m.t=="knock2"?this.on("open"):this.on("msg",t.data.m))},e=="guest"&&this.send({t:"knock"})}host(e){return new Promise((t,n)=>{this.dead=0,this.role="host",e=e||Array.from({length:4},()=>Nm[Math.random()*Nm.length|0]).join("");let s=this.p=new da(Fm+e);s.on("open",()=>t(e)),s.on("error",r=>{n(r),this.on("err",r.type)}),s.on("connection",r=>{if(this.c?.open){r.close();return}this.wire(r)})})}join(e){return new Promise((t,n)=>{this.dead=0,this.role="guest";let s=this.p=new da,r=setTimeout(()=>n({type:"timeout"}),9e3);s.on("open",()=>{let o=s.connect(Fm+e.toUpperCase(),{reliable:!0});this.wire(o),o.on("open",()=>{clearTimeout(r),t()})}),s.on("error",o=>{clearTimeout(r),n(o)})})}async quick(e){for(let t=1;t<=4;t++){e?.(t);try{return await this.join("OPEN"+t),"guest"}catch(n){let s=n?.type;if(this.close(),s!="peer-unavailable"&&s!="timeout")throw n;try{return await this.host("OPEN"+t),"host"}catch(r){if(this.close(),r?.type!="unavailable-id")throw r}}}throw{type:"busy"}}};function Fd(i=!0){let e=["M0 0H84V23H29V40H72V62H29V100H0Z","M84 100L118 0H152L183 100H152L147 82H121L115.500 100ZM127 61H141.500L134.600 35Z","M193 0H242Q274 0 274 32V68Q274 100 242 100H193ZM222 23V77H236Q245 77 245 67V33Q245 23 236 23Z","M286 0H372V23H315V39H362V60H315V77H372V100H286Z"],t=[[-6,14,3.2,60],[-6,30,4.2,96],[-6,47,2.6,50],[-6,66,4.4,120],[-6,84,3,74]].map(([r,o,a,c])=>`<rect x="${r}" y="${o}" width="${c}" height="${a}" fill="#000"/>`).join(""),n=[[84,24,150,2.4],[190,52,96,2.6],[84,74,120,2.8],[283,31,46,2.6],[283,69,60,3]].map(([r,o,a,c])=>`<rect x="${r}" y="${o}" width="${a}" height="${c}" fill="#000"/>`).join(""),s=[[-92,6,84,5],[-60,20,56,3],[-130,37,122,6],[-48,52,44,2.6],[-108,58,102,3.6],[-150,73,142,5],[-66,91,62,5]].map(([r,o,a,c],l)=>`<rect ${i?'class="k"':""} x="${r}" y="${o}" width="${a}" height="${c}" fill="url(#fs)"/>`).join("");return`<svg class="logo" viewBox="-70 -6 480 112" role="img" aria-label="Fade"><defs><linearGradient id="fs" x1="0" x2="1"><stop offset="0" stop-color="#f2c321" stop-opacity="0"/><stop offset="1" stop-color="#f2c321"/></linearGradient><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stop-color="#f2c321"/><stop offset=".22" stop-color="#fff3d6"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="fm"><rect x="-10" y="-5" width="400" height="110" fill="#fff"/>${t}${n}</mask></defs><g transform="skewX(-20) translate(36 0)"><g>${s}</g><path d="${e.join("")}" fill="url(#fl)" fill-rule="evenodd" mask="url(#fm)"/></g></svg>`}var ot=i=>document.querySelector(i),An=ot("#ui"),bi=ot("#hud"),Li=ot("#pad"),no=(i,e,t)=>new F(i,e,t),ii=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Yd=matchMedia("(pointer:coarse)").matches,wn={bk:'<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg>',nx:'<svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M4 4v16l11-8zM16 4h4v16h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M20 4v16L9 12zM4 4h4v16H4z"/></svg>'},Ke={},Cn="home",ve=null,Ht=null,kt=null,_e={},Om=0,fa=1,Nd=0,Bm=0,Od=0,sn=!1,ni=()=>{let i=se.pick;return i.startsWith("my")?se.mine[+i.slice(2)]||gn.kai:gn[i]||gn.kai},Wm=()=>[...se.mine.map((i,e)=>["my"+e,i]),...Object.entries(gn)],Tn=i=>i.startsWith("my")?se.mine[+i.slice(2)]:gn[i],xs=i=>i.name.replace(/ ".*?"/,""),Bd={muay:"Muay Thai",kick:"Kickboxing",box:"Boxing"},qn=i=>{ot(".toast")?.remove();let e=document.createElement("div");e.className="toast",e.textContent=i,An.append(e),setTimeout(()=>e.remove(),2200)};async function K_(){ot("#bl").innerHTML=Fd();let i=Ke.rd=new fl({canvas:ot("#c"),antialias:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=gc,i.toneMapping=di,i.outputColorSpace=Hi;let e=new URLSearchParams(location.search);Ke.q=e.has("q")?+e.get("q"):se.set.q??(Yd||navigator.hardwareConcurrency<5?1:2),Ii.m=se.set.m,Ii.s=se.set.s,bt.el.volume=Ii.m,Ke.scene=new Ps,Ke.cam=new on(34,1,.05,260),Ke.fx=new Al(Ke.scene,Ke.cam),Ke.post=new Rl(i,Ke.scene,Ke.cam),Ke.arena=new Tl(i,Ke.scene),await Promise.all([om("body.bin"),document.fonts.load('italic 900 40px "Barlow Condensed"'),document.fonts.load('italic 500 20px "Barlow Condensed"'),document.fonts.load('italic 700 20px "Barlow Condensed"')]),sh(),addEventListener("resize",sh),ot("#bt").textContent="Building the arena",await new Promise(t=>setTimeout(t,30)),It("home"),requestAnimationFrame(qm),setTimeout(()=>{ot("#boot").style.opacity=0,setTimeout(()=>ot("#boot").remove(),500)},200),n1(),"serviceWorker"in navigator&&location.protocol=="https:"&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__f={g:Ke,save:se,get match(){return ve},get stage(){return Ht},go:It,start:tr,A:jt,nav:Rt,GP:Ze,ROSTER:gn,npc:js,FIGHTS:ei,DRILLS:Zr,OBJ:qe,radio:bt,startLocal:t=>g1(t),radioS:bt},window.done=1}function sh(){let i=innerWidth,e=innerHeight;Ke.fix||(fa=Math.min(devicePixelRatio||1,[.9,1.5,2][Ke.q])),Ke.rd.setPixelRatio(fa),Ke.rd.setSize(i,e,!1),Ke.cam.aspect=i/e,Ke.cam.fov=i<e?42:34,Ke.cam.updateProjectionMatrix(),Ke.post.setup(Ke.q,i,e,fa)}function qm(i){requestAnimationFrame(qm);let e=Math.min(.1,(i-Om)/1e3||.016);if(Om=i,!document.hidden){if(Od+=e,++Bm==50){let t=Od/50;Bm=Od=0,t>.026&&++Nd>1&&fa>.62?(fa*=.82,Ke.fix=1,Nd=0,sh()):t<.022&&(Nd=0)}f1(),d1()&&p1(e),u1(),ve?((!sn||ve.net)&&ve.update(e),ve&&!bi.hidden&&c1(e)):Ht&&Ht.update(e),ma()}}var zd=class{constructor(e){this.b=[],this.ang=0,this.zoom=0,this.arena=e,this.t=0,this.cp=null,Ke.arena.load(e,Ke.q),Jr(.012)}async set(e,t){this.mode=t,this.want=e;let n=JSON.stringify(e);if(n!=this.k){this.k=n;for(let s=0;s<Math.max(e.length,this.b.length);s++){let r=e[s],o=this.b[s];if(!r){o&&(Ke.scene.remove(o.body.group),o.body.dispose(),this.b[s]=null);continue}let a=JSON.stringify(r);if(!(o&&o.k==a))if(o)o.body.set(r),o.rig.setBody(o.body),o.k=a;else{let c=new Vr(Ke.rd,r,{size:Ke.q>1?2048:1024});Ke.scene.add(c.group),this.b[s]={body:c,rig:new Hr(c),k:a,pt:0}}}this.b=this.b.filter(Boolean)}}dispose(){this.b.forEach(e=>{Ke.scene.remove(e.body.group),e.body.dispose()}),this.b=[]}update(e){this.t+=e;let t=this.b.length,n=innerWidth<innerHeight;this.b.forEach((c,l)=>{let h=c.rig,u=c.body.cfg.style||"muay",d=gi[u],f={bounce:u=="muay"?5:7},g=this.ang;this.mode=="create"?(d=mi($s.rest,gi[u]),f.bounce=0,this.zoom<.5&&this.t%9>5.5&&(d=mi($s.flex,gi[u]))):this.mode=="talk"&&(d=this.t<1.6?mi($s.flex,gi[u]):gi[u]),t==2?(h.pos.set(l?.62:-.62,0,0),h.yaw=l?-1:1):(h.pos.set(0,0,0),h.yaw=(this.mode=="create"?0:-.35)+g),h.update(e,d,7,null,f)});let s=(this.b[0]?.body.cfg.ht||1.8)/1.8,r,o;if(t==2)r=no(0,1.35,n?5.6:4.2),o=no(0,n?.75:.72,0);else{let c=this.zoom,l=(n?5:3.9)*(1-c)+(n?1.75:1.25)*c,h=1*s*(1-c)+1.63*s*c,u=n?0:-(l*(this.mode=="create"||this.mode=="panel"?.25:.24)),d=n?-(l*(this.mode=="home"?.13:this.mode=="talk"?.04:.2)):0;r=no(u*.4,h+.15+d,l),o=no(u,h+d,0)}this.cp||(this.cp=r.clone(),this.cl=o.clone());let a=1-Math.exp(-5*e);this.cp.lerp(r,a),this.cl.lerp(o,a),Ke.cam.position.copy(this.cp).add(no(Math.sin(this.t*.4)*.04,Math.sin(this.t*.31)*.02,0)),Ke.cam.lookAt(this.cl),Ke.cam.updateMatrixWorld(),Ke.fx.update(e),Ke.arena.update(e,no(0,0,0),.05,Ke.cam),Ke.post.render(e,Ke.arena.exp)}},$i=(i,e,t="coliseum")=>{ve&&(ve.dispose(),ve=null),bi.hidden=Li.hidden=!0,(!Ht||Ht.arena!=t)&&(Ht?.dispose(),Ht=new zd(t)),Ht.set(i,e),e!="create"&&(Ht.zoom=0,Ht.ang=0)},Yi=(i,e="home")=>`<div class="top"><button class="bk" data-a="go:${e}" aria-label="Back">${wn.bk}</button><h2>${i}</h2></div>`,Et=(i,e,t="")=>`<button class="btn ${t}" data-a="${e}"><span>${i}</span></button>`,Vd=(i,e)=>`<ul class="ob">${i.map((t,n)=>`<li class="${e?.[n]?"ok":""}">${t.t}</li>`).join("")}</ul>`,Hd=()=>`<div class="radio"><button data-a="go:radio" aria-label="Open radio"><div class="eq">${"<i></i>".repeat(6)}</div></button><button class="t" data-a="go:radio"><b id="rn"></b><span id="ra"></span></button><div class="ctl"><button data-a="r:prev" aria-label="Previous track">${wn.prev}</button><button data-a="r:play" id="rp" aria-label="Play or pause"></button><button data-a="r:next" aria-label="Next track">${wn.next}</button></div></div>`,Xm={home(){$i([ni()],"home");let i=ei[Math.min(se.prog,ei.length-1)];return`<div class="home">${Fd()}<nav class="menu"><button data-a="go:career">Career<small>${se.prog>=ei.length?"Undisputed":"Fight "+(se.prog+1)+": "+xs(gn[i.o])}</small></button><button data-a="go:quick">Quick Fight</button><button data-a="go:sim">Simulation</button><button data-a="go:training">Training</button><button data-a="go:online">Online</button><button data-a="go:fighters">Create Fighter</button><button data-a="go:settings">Settings</button></nav>${Hd()}</div><button class="chip" data-a="go:stats"><b>${Nu(se.lvl)}</b><span>Level ${se.lvl}${se.sp?` \xB7 ${se.sp} points to spend`:""}</span><div class="bar"><i style="width:${se.xp/ms(se.lvl)*100}%"></i></div></button>`},radio(){return`<div class="panel">${Yi("Fade FM")}${Hd()}<div class="scroll">${bt.tracks.map((i,e)=>`<button class="item ${e==bt.i?"on":""}" data-a="r:sel:${e}">${i.kind=="file"&&!i.own?`<span class="r" data-a="r:del:${e}">Remove</span>`:""}<h3>${ii(i.n)}</h3><p>${i.g}</p></button>`).join("")}</div><div class="row">${Et("Add your songs","r:add","q")}</div></div>`},stats(){return`<div class="panel">${Yi("Your record")}<div class="scroll"><h3>${Nu(se.lvl)}, level ${se.lvl}</h3><p style="color:var(--dim);margin:4px 0 14px">${se.w} wins, ${se.l} losses, ${se.ko} by knockout</p><p style="margin-bottom:12px">${se.sp?`${se.sp} skill points to spend`:"Win fights, hit objectives and finish drills to earn skill points."}</p>${ym.map(([i,e,t])=>`<div class="st"><b>${e}</b><div class="bar"><i style="width:${se.st[i]*10}%"></i></div><span>${se.st[i]}</span>${se.sp&&se.st[i]<10?`<button class="pl" data-a="sp:${i}" aria-label="Add ${e}">+</button>`:"<span></span>"}</div><p style="color:var(--dim);font-size:15px;margin:-4px 0 12px">${t}</p>`).join("")}</div></div>`},fighters(){return $i([ni()],"panel"),`<div class="panel">${Yi("Fighters")}<div class="row">${Et("New fighter","new","go")}${se.pick.startsWith("my")?Et("Edit","edit","q")+Et("Delete","del","q"):Et("Copy and edit","copy","q")}</div><div class="scroll">${Wm().map(([i,e])=>`<button class="item ${i==se.pick?"on":""}" data-a="pick:${i}"><h3>${ii(e.name)}</h3><p>${Bd[e.style]}, ${e.ht.toFixed(2)} m</p></button>`).join("")}</div></div>`},create(){return $i([_e.c],"create"),Ht.zoom=["Face","Hair"].includes(_e.tab)?1:0,`<div class="panel"><div class="top"><button class="bk" data-a="go:fighters" aria-label="Back">${wn.bk}</button><input type="text" id="nm" maxlength="26" value="${ii(_e.c.name)}" aria-label="Fighter name">${Et("Save","savef","go")}</div><div class="tabs">${Object.keys(zm).map(i=>`<button class="${i==_e.tab?"on":""}" data-a="tab:${i}">${i}</button>`).join("")}</div><div class="scroll" id="ed">${zm[_e.tab]().join("")}</div></div>`},career(){$i([ni()],"panel");let i=0;return`<div class="panel">${Yi("Career")}<div class="scroll">${Ul.map((e,t)=>`<h2 style="font-size:27px;margin:${t?18:2}px 0 2px">${e.n}</h2><p style="color:var(--dim);margin-bottom:8px">${e.d}</p>${e.f.map(n=>{let s=i++,r=se.stars[s]||[],o=s>se.prog;return`<button class="item ${s==se.prog?"on":s<se.prog?"dn":"lk"}" ${o?"disabled":""} data-a="cf:${s}"><span class="r">${s<se.prog?"Won":"+"+n.x+" XP"}</span><h3>${gn[n.o].name}</h3><p>${vi[n.a].n}</p>${o?"":Vd(n.obj,r)}</button>`}).join("")}`).join("")}</div></div>`},say(){let i=ei[_e.k],[e,t]=i.s[_e.i];$i([gn[i.o]],"talk",i.a),Ht.t=Ht.t||0;let n=_e.i==i.s.length-1;return`<div class="vs"><h2>${gn[i.o].name}</h2><p>${Ul[i.ch].n}, ${vi[i.a].n}</p></div><div class="say"><b>${e}</b><p>${t}</p>${n?`<b style="margin-top:6px">Objectives</b>${Vd(i.obj,se.stars[_e.k])}`:""}<div class="row"><span class="sp"></span>${Et("Back","go:career","q")}${n?Et("Fight","cgo","go"):Et("Next","snext","go")}</div></div>`},quick(){let i=_e.qk??(_e.qk=se.qk||{a:se.pick,b:"dre",ar:"coliseum",l:4,r:3});Tn(i.a)||(i.a="kai"),Tn(i.b)||(i.b="dre"),$i([Tn(i.a),Tn(i.b)],"vs",i.ar);let e=(t,n)=>{let s=Tn(i[t]);return`<div class="pk"><button data-a="q:${t}:-1" aria-label="Previous">${wn.bk}</button><div><span>${n}</span><b>${ii(xs(s))}</b><span>${Bd[s.style]}</span></div><button data-a="q:${t}:1" aria-label="Next">${wn.nx}</button></div>`};return`<div style="position:absolute;top:calc(12px + var(--st));left:calc(18px + var(--sL))">${Yi("Quick Fight")}</div><div class="pickr">${e("a","You")}<div class="md" style="display:grid;gap:9px;justify-items:center"><div class="pk" style="width:min(300px,76vw)"><button data-a="q:ar:-1" aria-label="Previous location">${wn.bk}</button><div><b>${vi[i.ar].n}</b><span>${vi[i.ar].d}</span></div><button data-a="q:ar:1" aria-label="Next location">${wn.nx}</button></div><div class="opts" style="justify-content:center">${[["Easy",2],["Medium",4],["Hard",7],["Fade",10]].map(([t,n])=>`<button class="${i.l==n?"on":""}" data-a="q:l:${n}">${t}</button>`).join("")}<button data-a="q:r:${i.r==3?1:3}">${i.r==3?"Best of 3":"1 round"}</button></div>${Et("Fight","qgo","go")}</div>${e("b","Opponent")}</div>`},sim(){let i=_e.sm??(_e.sm=se.sm||{a:"kai",b:"dre",ar:"coliseum",la:7,lb:7,r:3});Tn(i.a)||(i.a="kai"),Tn(i.b)||(i.b="dre"),$i([Tn(i.a),Tn(i.b)],"vs",i.ar);let e=(t,n)=>{let s=Tn(i[t]);return`<div><div class="pk"><button data-a="q:${t}:-1" aria-label="Previous">${wn.bk}</button><div><span>${n}</span><b>${ii(xs(s))}</b><span>${Bd[s.style]}</span></div><button data-a="q:${t}:1" aria-label="Next">${wn.nx}</button></div><div class="opts" style="justify-content:center;margin-top:6px"><button data-a="q:l${t}">Skill: ${Wd.find(r=>r[1]==i["l"+t])[0]}</button></div></div>`};return`<div style="position:absolute;top:calc(12px + var(--st));left:calc(18px + var(--sL))">${Yi("Simulation")}</div><div class="pickr">${e("a","Fighter 1")}<div class="md" style="display:grid;gap:9px;justify-items:center"><div class="pk" style="width:min(300px,76vw)"><button data-a="q:ar:-1" aria-label="Previous location">${wn.bk}</button><div><b>${vi[i.ar].n}</b><span>Sit back and watch the AI fight</span></div><button data-a="q:ar:1" aria-label="Next location">${wn.nx}</button></div><div class="opts" style="justify-content:center"><button data-a="q:rand">Random matchup</button><button data-a="q:r:${i.r==3?1:3}">${i.r==3?"Best of 3":"1 round"}</button></div>${Et("Watch","sgo","go")}</div>${e("b","Fighter 2")}</div>`},training(){return $i([ni()],"panel","gym"),`<div class="panel">${Yi("Training")}<div class="scroll">${Zr.map((i,e)=>`<button class="item ${se.drills[i.id]?"dn":""}" data-a="dr:${e}">${i.x?`<span class="r">${se.drills[i.id]?"Done":"+"+i.x+" XP"}</span>`:""}<h3>${i.n}</h3><p>${i.d}</p></button>`).join("")}</div></div>`},online(){$i([ni()],"panel");let i=_e.on;return`<div class="panel">${Yi("Online","offnet")}<div class="scroll"><p style="margin-bottom:14px">Fighting as <b>${ii(ni().name)}</b></p>${/claude/.test(location.hostname)?"<p>Online fights need the Vercel version of Fade. This preview page blocks player-to-player connections. Everything else plays here.</p>":i?i.code?`<p>Send your friend this code</p><div class="code">${i.code}</div><p style="color:var(--dim);margin:12px 0">The fight starts as soon as they join.</p>${Et("Cancel","go:offnet","q")}`:`<h3>${i.msg}</h3><div class="row" style="margin-top:14px">${Et("Cancel","go:offnet","q")}</div>`:`<div class="row" style="margin-bottom:22px">${Et("Find a match","on:quick","go")}</div><h3>Fight a friend</h3><p style="color:var(--dim);margin:4px 0 10px">One of you makes a room, the other types the code.</p><div class="row">${Et("Make a room","on:host")}</div><div class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="code" maxlength="5" placeholder="Room code" autocapitalize="characters" autocomplete="off" aria-label="Room code">${Et("Join","on:join")}</div>`}</div></div>`},offnet(){return kt?.close(),kt=null,_e.on=null,Xm[Cn=Cn=="online"?"home":"online"]()},settings(){return`<div class="panel">${Yi("Settings")}<div class="scroll"><div class="f"><div class="lb"><span>Graphics</span></div><div class="opts">${["Fast","Balanced","Best"].map((i,e)=>`<button class="${Ke.q==e?"on":""}" data-a="gq:${e}">${i}</button>`).join("")}</div></div>${Gd("Music volume","v:m",Ii.m,0,1,.05)}${Gd("Effects volume","v:s",Ii.s,0,1,.05)}<h3 style="margin:18px 0 6px">Controls</h3>${jd(ni().style)}<h3 style="margin:18px 0 6px">Keyboard</h3><p style="color:var(--dim)">Move with WASD or arrows. J jab, K cross, U low kick, I body kick, L elbow or knee, Space block, Shift fade, O signature move. T turns Auto Fight on or off. Esc pauses.</p><h3 style="margin:18px 0 6px">Controller</h3><table class="mv">${[["Left stick or D-pad","Move, and choose in menus"],["X / \u25A1","Jab"],["Y / \u25B3","Cross. In menus, plays or pauses the radio"],["A / \u2715","Low. In menus, selects"],["B / \u25CB","High. In menus, goes back"],["RB / R1","Clinch. In menus, next tab or track"],["LB / L1","Block. In menus, previous tab or track"],["RT / R2","Fade"],["LT / L2","Special"],["View / Share","Auto Fight on or off"],["Start / Options","Pause"],["Right stick","Scroll, and turn your fighter"]].map(([i,e])=>`<tr><td><b>${i}</b></td><td>${e}</td></tr>`).join("")}</table></div></div>`}},jd=i=>{let e=(n,s)=>Pi[Ll(i,n,s)].n;return`<table class="mv">${[["Jab",ye.P],["Cross",ye.H],["Low",ye.K],["High",ye.R],["Clinch",ye.E]].map(([n,s])=>{let r=[["",""],["f","forward: "],["b","back: "],["d","down: "]].map(([o,a])=>[a,e(s,o)]).filter((o,a,c)=>!a||o[1]!=c[0][1]);return`<tr><td><b>${n}</b></td><td>${r.map(o=>o[0]+o[1]).join("<br>")}</td></tr>`}).join("")}<tr><td><b>Block</b></td><td>Hold. Signature moves break it.</td></tr><tr><td><b>Fade</b></td><td>Slip out. Time it as a strike lands to slow time and hit harder.</td></tr><tr><td><b>Special</b></td><td>${Pi[Ll(i,ye.S,"")].n}<br>forward: Superman Punch<br>Needs a full gold meter.</td></tr></table>`},Kd=(i,e)=>e.split(".").reduce((t,n)=>t?.[n],i),J_=(i,e,t)=>{let n=e.split("."),s=n.pop();n.reduce((r,o)=>r[o]??(r[o]={}),i)[s]=t},Gd=(i,e,t,n,s,r)=>`<div class="f"><label><span>${i}</span></label><input type="range" min="${n}" max="${s}" step="${r}" value="${t}" data-p="${e}" aria-label="${i}"></div>`,ti=(i,e,t=-1,n=1,s=.05)=>Gd(i,e,Kd(_e.c,e)??(e=="browT"?1:0),t,n,s),Qt=(i,e,t,n)=>`<div class="f"><div class="lb"><span>${i}</span></div><div class="opts">${t.map(([s,r])=>{let o=Ks[s]>se.lvl;return`<button class="${(Kd(_e.c,e)??n)==s?"on":""} ${o?"lk":""}" data-a="${o?"lock:"+Ks[s]:"set:"+e+":"+s}">${r}${o?" \xB7 Lv "+Ks[s]:""}</button>`}).join("")}</div></div>`,Z_=["#15171a","#4a4f57","#9aa1aa","#f1ede3","#7a1f1a","#c4442f","#ff7a3d","#f2c321","#1f5a35","#2f9b62","#0e5f63","#2ec4c9","#2b4f88","#3d7bff","#5b2a86","#c23b86"],Q_=["#0d0a09","#2a1710","#4b2a18","#7a4a28","#b98d4e","#e0c48a","#e6e2da","#7d8590","#8a1f1a","#c4442f","#2b62b8","#5b2a86"],e1=["#1d110a","#3a2414","#5a3a1c","#6d6a2c","#4c6b45","#5d86a8","#8d9aa6"],Mn=(i,e,t=Z_)=>`<div class="f"><div class="lb"><span>${i}</span></div><div class="sw">${t.map(n=>`<button class="${Kd(_e.c,e)==n?"on":""}" style="background:${n}" data-a="set:${e}:${n}" aria-label="${i} ${n}"></button>`).join("")}</div></div>`,Wd=[["Easy",2],["Medium",4],["Hard",7],["Fade",10]],th=i=>i.map(e=>[e,e[0].toUpperCase()+e.slice(1)]),zm={Body:()=>[Qt("Build","g",[["m","Male"],["f","Female"]]),`<div class="f"><label><span>Skin tone</span></label><input type="range" min="0" max="1" step=".02" value="${_e.c.tone}" data-p="tone" aria-label="Skin tone" style="background:linear-gradient(90deg,${[0,.17,.33,.5,.67,.83,1].map(i=>"#"+ml(i).getHexString(rn)).join()});height:26px"></div>`,ti("Height","ht",1.55,2.08,.01),ti("Muscle","mus",.1,1.1),ti("Weight","wt"),ti("Definition","def",0,1),ti("Waist","face.waist")],Face:()=>[ti("African features","race.af",0,1),ti("Asian features","race.as",0,1),ti("European features","race.ca",0,1),...[["Jaw width","jaw"],["Jaw shape","square"],["Chin","chin"],["Chin length","chinH"],["Cheekbones","cheek"],["Nose width","noseW"],["Nose length","noseL"],["Nose bridge","noseB"],["Lips","lips"],["Mouth width","mouthW"],["Brow","brow"],["Expression","smile"],["Head width","headW"]].map(([i,e])=>ti(i,"face."+e)),Mn("Eyes","eye",e1),Qt("Scars","scar",[[0,"None"],[1,"Cheek"],[2,"Cheek and brow"]],0)],Hair:()=>[Qt("Style","hair.style",th(Ri.hair)),ti("Length","hair.len",0,1),ti("Fade height","hair.fade",.2,1.1),Mn("Hair color","hair.color",Q_),Qt("Beard","beard",th(Ri.beard)),ti("Eyebrows","browT",.4,1.6),Qt("Brow slit","slit",[[0,"No"],[1,"Yes"]],0)],Ink:()=>["tatA:Arm sleeve","tatC:Chest","tatB:Back","tatL:Leg sleeve"].map(i=>{let[e,t]=i.split(":");return Qt(t,e,th(Ri.tat),"none")}),Shorts:()=>[Qt("Cut","shorts",[["muay","Muay Thai"],["box","Boxing"],["long","Long"],["brief","Short"]]),Mn("Main","shC"),Mn("Trim","shC2"),Mn("Waistband","wbC"),Qt("Pattern","pattern",th(["none","stars","stripes","bolts","flames"]),"none"),`<div class="f"><label><span>Waistband name</span></label><input type="text" id="nick" maxlength="12" value="${ii(_e.c.nick)}" aria-label="Waistband name"></div>`,Qt("Top","top",[..._e.c.g=="m"?[["none","None"]]:[],["tank","Tank"],["rash","Rash guard"],["bra","Sports top"]]),Mn("Top color","topC"),Mn("Top trim","topC2")],Gear:()=>[Qt("Hands","hands",[["wraps","Wraps"],["gloves","Boxing gloves"],["mma","Fingerless"]]),Mn("Hand color","handC"),Mn("Cuff color","handC2"),Qt("Legs","ankles",[["none","Bare"],["wraps","Ankle wraps"],["shins","Shin guards"]]),Mn("Leg gear color","ankC"),Mn("Leg gear trim","ankC2"),Qt("Knee sleeves","knee",[[0,"Off"],[1,"On"]],0),Qt("Arm bands","armband",[[0,"Off"],[1,"On"]],0),Mn("Arm band color","abC"),Mn("Arm band accent","abC2")],Extras:()=>[Qt("Headband","headband",[["none","None"],["band","Headband"],["mongkol","Mongkol"]],"none"),Mn("Headband color","hbC"),Qt("Durag","durag",[[0,"Off"],...Ks.durag>se.lvl?[["durag","On"]]:[[1,"On"]]],0),Mn("Durag color","durC"),Qt("Earrings","earring",[["none","None"],["gold","Gold"],["silver","Silver"]],"none"),Qt("Chain","chain",[["none","None"],...Ks.chain>se.lvl?[["chain","Gold"]]:[["gold","Gold"],["silver","Silver"]]],"none"),Qt("Sunglasses","shades",[[0,"Off"],...Ks.shades>se.lvl?[["shades","On"]]:[[1,"On"]]],0)],Style:()=>[Qt("Fighting style","style",[["muay","Muay Thai"],["kick","Kickboxing"],["box","Boxing"]]),jd(_e.c.style)]},Vm,qd=(i,e)=>{e!==""&&!isNaN(e)&&(e=+e),e=="none"&&["headband","earring","chain"].includes(i)&&(e=0),J_(_e.c,i,e),i=="g"&&(e=="f"&&(!_e.c.top||_e.c.top=="none")&&(_e.c.top="bra"),e=="f"&&(_e.c.beard="none")),clearTimeout(Vm),Vm=setTimeout(()=>Cn=="create"&&Ht.set([structuredClone(_e.c)],"create"),90)};function It(i){Cn=i;let e=ot(".panel .scroll")?.scrollTop||0,t=It.p==i,n=Xm[i]();An.innerHTML=n,It.p=i,t&&ot(".panel .scroll")&&(ot(".panel .scroll").scrollTop=e),i=="radio"&&!t&&ot(".item.on")?.scrollIntoView({block:"center"}),ma(1)}var t1=0;function ma(i){let e=ot("#rp");if(!e)return;let t=bt.on+bt.cur.n;if((i||ma.s!=t)&&(ma.s=t,e.innerHTML=bt.on?wn.pause:wn.play,ot("#rn").textContent=bt.cur.n,ot("#ra").textContent=bt.cur.g),++t1%3==0){let n=bt.levels(6);document.querySelectorAll(".eq i").forEach((s,r)=>s.style.height=8+n[r]*92+"%")}}bt.cb=i=>{i&&qn(i.name=="NotAllowedError"?"Tap the screen once, then press play":"That song did not load. Check your connection"),Cn=="radio"&&It("radio")};var jt={go:i=>It(i),pick:i=>{se.pick=i,Xi(),It("fighters")},r(i,e){if(i=="play")bt.toggle();else if(i=="next")bt.next();else if(i=="prev")bt.prev();else if(i=="sel")bt.sel(+e);else if(i=="add")ot("#files").click();else if(i=="del"){let t=bt.remove(+e);t&&Jd("readwrite",n=>n.delete(t))}},sp(i){se.sp>0&&se.st[i]<10&&(se.sp--,se.st[i]++,Xi(),Zt.ok(),It("stats"))},new(){_e.c=mm(),_e.ix=null,_e.tab="Body",It("create")},copy(){_e.c=structuredClone(ni()),_e.c.name=xs(_e.c)+" II",_e.ix=null,_e.tab="Body",It("create")},edit(){_e.ix=+se.pick.slice(2),_e.c=structuredClone(se.mine[_e.ix]),_e.tab="Body",It("create")},del(){if(!_e.sure||Date.now()-_e.sure>3e3){_e.sure=Date.now(),qn("Tap Delete again to remove this fighter");return}se.mine.splice(+se.pick.slice(2),1),se.pick="kai",Xi(),It("fighters")},savef(){let i=_e.c;i.id="me",i.name.trim()||(i.name="New Fighter"),_e.ix==null?(se.mine.push(i),se.pick="my"+(se.mine.length-1)):se.mine[_e.ix]=i,Xi(),Zt.ok(),It("fighters"),qn("Fighter saved")},tab(i){_e.tab=i,It("create"),ot("#ed").scrollTop=0},set(i,...e){qd(i,e.join(":")),It("create")},lock(i){qn(`Unlocks at level ${i}`)},cf(i){_e.k=+i,_e.i=0,Ht&&(Ht.t=0),It("say")},snext(){_e.i++,It("say")},cgo(){let i=ei[_e.k];tr({mode:"career",p1:ni(),p2:gn[i.o],s1:se.st,s2:js(i.l,gn[i.o].style),ai:i.l,arena:i.a,rounds:3,obj:i.obj,xp:i.x})},q(i,e){let t=Cn=="sim",n=t?_e.sm:_e.qk,s=Wm().map(a=>a[0]),r=Object.keys(vi),o=a=>a[Math.random()*a.length|0];if(i=="la"||i=="lb")n[i]=Wd[(Wd.findIndex(a=>a[1]==n[i])+1)%4][1];else if(i=="rand"){n.a=o(s);do n.b=o(s);while(n.b==n.a);n.ar=o(r)}else if(i=="l"||i=="r")n[i]=+e;else{let a=i=="ar"?r:s;n[i]=a[(a.indexOf(n[i])+ +e+a.length)%a.length]}se[t?"sm":"qk"]=n,Xi(),It(Cn)},sgo(){let i=_e.sm,e=Tn(i.a),t=Tn(i.b);tr({mode:"sim",p1:e,p2:t,s1:js(i.la,e.style),s2:js(i.lb,t.style),demo:i.la,ai:i.lb,arena:i.ar,rounds:i.r,obj:[],xp:0})},spd(){ve&&(ve.spd=ve.spd==1?2:ve.spd==2?4:1,Xd())},auto(){let i=ve;!i||i.phase=="over"||!Ym(i)||(i.auto=!i.auto,i.setAuto(i.auto,Math.max(6,i.o.ai||0,Math.min(10,3+se.lvl*.4))),Xd(),Zd(),qn(i.auto?"Auto Fight on. The AI has your fighter":"You have control"))},qgo(){let i=_e.qk,e=[...xm].sort(()=>Math.random()-.5).slice(0,3).map(t=>t());tr({mode:"quick",p1:Tn(i.a),p2:Tn(i.b),s1:se.st,s2:js(i.l,Tn(i.b).style),ai:i.l,arena:i.ar,rounds:i.r,obj:e,xp:40+i.l*9})},dr(i){let e=Zr[+i],t=ni(),n=t==gn.dre?gn.kai:gn.dre;tr({mode:"train",drill:e,p1:t,p2:n,s1:se.st,s2:js(3,"kick"),ai:e.m=="spar"?3:null,arena:"gym",training:{inf:1},skipIntro:1,obj:[]})},again(){tr(_e.last)},home(){rh("home")},menu(){let i=_e.last?.mode;rh(i=="career"?"career":i=="quick"?"quick":i=="sim"?"sim":i=="train"?"training":"home")},cnext(){jt.cf(Math.min(se.prog,ei.length-1))},pause(){!ve||sn||(sn=!0,An.innerHTML=`<div class="panel"><div class="top"><h2>${ve.net?"Menu":"Paused"}</h2></div><div class="row">${Et(ve.net?"Back to the fight":"Resume","resume","go")}${ve.net?"":Et("Restart","again","q")}${Et("Quit","menu","q")}</div>${Hd()}<div class="scroll"><h3 style="margin:6px 0">Moves</h3>${jd(io().cfg.style)}</div></div>`,ma(1))},resume(){sn=!1,An.innerHTML=""},gq(i){Ke.q=se.set.q=+i,Xi(),Ke.fix=0,sh();let e=Ke.arena.id;Ke.arena.id=null,Ke.arena.load(e,Ke.q),It("settings")},async on(i){if(Qo(),i=="host"){ih(),_e.on={msg:"Opening a room"},It("online");try{_e.on={code:await kt.host()},Cn=="online"&&It("online")}catch(e){nh(e)}}else if(i=="join"){let e=ot("#code").value.trim().toUpperCase();if(e.length<4)return qn("Type the room code first");ih(),_e.on={msg:"Joining room "+ii(e)},It("online");try{await kt.join(e)}catch(t){nh(t)}}else if(i=="quick"){ih(),_e.on={msg:"Looking for an opponent"},It("online");try{await kt.quick()=="host"&&Cn=="online"&&!ve&&(_e.on={msg:"Waiting for the next fighter to join"},It("online"))}catch(e){nh(e)}}}};document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");if(!e)return;Qo(),Zt.ui();let[t,...n]=e.dataset.a.split(":");i.stopPropagation(),jt[t]?.(...n)});document.addEventListener("input",i=>{let e=i.target;if(e.id=="nm")_e.c.name=e.value,_e.nk||(_e.c.nick=_e.c.nick);else if(e.id=="nick")qd("nick",e.value||"FADE"),_e.c.nick=e.value;else if(e.dataset.p)if(e.dataset.p.startsWith("v:")){let t=e.dataset.p.slice(2);Ii.set(t,+e.value),se.set[t]=+e.value,Xi()}else qd(e.dataset.p,e.value)});var pa=null;ot("#c").addEventListener("pointerdown",i=>{pa=i.clientX});addEventListener("pointermove",i=>{pa!=null&&Ht&&!ve&&(Ht.ang+=(i.clientX-pa)*.011,pa=i.clientX)});addEventListener("pointerup",()=>pa=null);var Jd=(i,e)=>new Promise(t=>{try{let n=indexedDB.open("fade-songs",1);n.onupgradeneeded=()=>n.result.createObjectStore("s"),n.onsuccess=()=>{let s=n.result.transaction("s",i).objectStore("s");t(e(s))},n.onerror=()=>t(null)}catch{t(null)}}),n1=()=>Jd("readonly",i=>{i.openCursor().onsuccess=e=>{let t=e.target.result;t&&(bt.add(t.key,t.value),t.continue())}});ot("#files").onchange=i=>{let e=bt.tracks.length;for(let t of i.target.files)bt.add(t.name,t),Jd("readwrite",n=>n.put(t,t.name));bt.tracks.length>e&&bt.sel(e),i.target.value=""};var io=()=>ve.f[ve.net=="guest"?1:0];function tr(i){if(_e.last=i,sn=!1,Ht?.dispose(),Ht=null,ve?.dispose(),An.innerHTML="",Ke.arena.load(i.arena,Ke.q),i.mode=="train"&&(i.dummy=i.drill.m=="spar"?null:i1(i.drill.m)),ve=new kl(Ke,{...i,on:s1}),ve.net=i.net||null,ve.done=!1,ve.bestHp=0,ve.obN=i.obj.map(()=>0),ve.lvlUps=0,i.mode=="train"){let e=i.drill.t(i.p1.style);ve.tasks=e.map(t=>({...t,t:t.t||(t.q?t.q.map(n=>Pi[n].n).join(", ")+`. ${t.n} times`:`Land ${t.n}: ${Pi[t.name].n}`),c:0})),ve.log=[]}a1(),bi.hidden=!1,Xd(),Zd(),Jr(vi[i.arena].crowd*.05)}function rh(i){kt&&(kt.close(),kt=null,_e.on=null),sn=!1,ve?.dispose(),ve=null,Jr(0),It(i)}var i1=i=>{let e=1.2,t={mx:0,sx:0};return(n,s)=>{let r=n.f[1],o=n.f[0];t.press=0,t.block=!1;let a=r.pos.distanceTo(o.pos);return t.mx=a>1.75?.6:a<.8&&i!="attack"?-.35:0,i=="meter"&&(o.meter=Math.min(100,o.meter+s*24)),i=="attack"&&(t.mx=a>1.1?1:0,(e-=s)<0&&a<1.35&&(e=1.15+Math.random()*.7,t.press=[ye.P,ye.H,ye.R,ye.K][Math.random()*4|0],t.dir="")),t}};function $m(){return ve.o.obj.map(e=>Math.min(e.n,e.f(io().c,ve)))}function s1(i,e,t){let n=t.net=="guest"?1:0;if(i=="hit"){if(e.bl?Zt.block():Zt.hit(e.pw,e.sp),!e.bl&&e.pw>.5&&Zt.cheer(e.pw),e.combo>1&&!e.bl){let s=ot(".co."+(e.s?"b":"a"));s.innerHTML=`${e.combo} hits${e.c?"<small>Counter</small>":""}`,s.classList.add("on"),clearTimeout(s._),s._=setTimeout(()=>s.classList.remove("on"),1e3)}else if(e.c&&!e.bl){let s=ot(".co."+(e.s?"b":"a"));s.innerHTML="Counter",s.classList.add("on"),clearTimeout(s._),s._=setTimeout(()=>s.classList.remove("on"),800)}if(t.tasks&&e.s==0&&!e.bl){t.log.push([e.id,t.time]);let s=t.tasks[t.ti||0];if(s?.k=="land"&&s.id.includes(e.id)&&s.c++,s?.k=="seq"){let r=t.log.slice(-s.q.length);r.length==s.q.length&&r.every((o,a)=>o[0]==s.q[a]&&(!a||o[1]-r[a-1][1]<1.6))&&(s.c++,t.log=[])}}navigator.vibrate&&Yd&&!e.bl&&e.pw>.4&&navigator.vibrate(18)}else if(i=="swing")Zt.swing(e.p);else if(i=="fade")Zt.fade();else if(i=="perfect")Zt.perfect(),ji("Faded");else if(i=="special")ji(e.n);else if(i=="nometer")e.s==n&&qn("Fill the gold meter first");else if(i=="stun")ji("Rocked");else if(i=="guardbreak")ji("Guard broken");else if(i=="kd")Zt.cheer(1.2),Jr(.16),setTimeout(()=>ve&&Jr(vi[t.o.arena].crowd*.05),2500);else if(i=="ko")Zt.cheer(2),setTimeout(()=>ve&&ji("Knockout"),500);else if(i=="ready")ji(t.o.training?t.o.drill.n:t.need==1?"One round":"Round "+e.r);else if(i=="fight")Zt.bell(1),t.o.training||ji("Fight");else if(i=="round"){Zt.bell(3);let s=e.w==n;t.why=e.why,s&&(t.fast=Math.min(t.fast||99,(t.o.time||75)-t.clock),t.bestHp=Math.max(t.bestHp,io().hp/io().maxHp*100)),e.why=="TIME"&&ji("Time")}else i=="over"&&(t.won=e.w==n,t.done=!0,setTimeout(()=>ve==t&&o1(),300))}function ji(i){let e=ot(".big");e&&(e.textContent=i,e.style.fontSize=i.length>9?`min(${150/i.length}vw,92px)`:"",e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}function r1(){let i=ve,[e,t]=i.f,n=i.f[i.won?0:1],s=o=>o.throw?Math.round(o.land/o.throw*100)+"%":"0%";bi.hidden=Li.hidden=!0;let r=[["Rounds won",o=>o.c.rw],["Strikes landed",o=>o.c.land+" of "+o.c.throw],["Accuracy",o=>s(o.c)],["Best combo",o=>o.c.best],["Knockdowns",o=>o.c.kd],["Counters",o=>o.c.counter],["Blocked",o=>o.c.blocks],["Perfect fades",o=>o.c.perfect]];An.innerHTML=`<div class="panel"><h2 style="font-size:44px;color:var(--gold)">${ii(xs(n.cfg))} wins</h2><p style="color:var(--dim)">${i.why=="KO"?"By knockout":"On points"}</p><div class="scroll"><table class="mv tape"><tr><td></td><td><b>${ii(e.cfg.nick||xs(e.cfg))}</b></td><td><b>${ii(t.cfg.nick||xs(t.cfg))}</b></td></tr>${r.map(([o,a])=>`<tr><td>${o}</td><td>${a(e)}</td><td>${a(t)}</td></tr>`).join("")}</table></div><div class="row">${Et("Run it back","again","go")}${Et("Change fighters","menu","q")}</div></div>`}function o1(){let i=ve,e=i.o;if(e.mode=="sim")return r1();let t=0,n="",s=[];if(e.mode=="career"||e.mode=="quick"){s=$m().map((u,d)=>u>=e.obj[d].n);let h=e.mode=="career"?se.stars[_e.k]||[]:[];t=i.won?e.xp:Math.round(e.xp*.3),e.obj.forEach((u,d)=>{s[d]&&!h[d]&&(t+=u.x)}),i.won?se.w++:se.l++,i.won&&i.why=="KO"&&se.ko++,e.mode=="career"&&(se.stars[_e.k]=s.map((u,d)=>u||h[d]||!1),i.won&&_e.k==se.prog?se.prog++:i.won&&_e.k<se.prog&&(t=Math.round(t*.5))),n=Vd(e.obj,s)}else e.net&&(t=i.won?120:50,i.won?se.w++:se.l++);let r=se.lvl,o=Ou(t);o&&setTimeout(()=>Zt.level(),500),bi.hidden=Li.hidden=!0;let a=io().c,c=e.mode=="career"?ei[_e.k]:null,l=c&&i.won&&se.prog>=ei.length&&_e.k==ei.length-1;An.innerHTML=`<div class="panel"><h2 style="font-size:58px;color:${i.won?"var(--gold)":"var(--red)"}">${l?"Best Fade fighter":i.won?"You win":"You lose"}</h2><div class="scroll">${c&&i.won?`<p style="margin-bottom:12px">${c.w}</p>`:""}${n}<p style="color:var(--dim);margin:12px 0">${a.land} of ${a.throw} strikes landed, best combo ${a.best}, ${a.blocks} blocked, ${a.perfect} perfect fades</p><h3>+${t} XP</h3><div class="bar" style="margin:6px 0"><i id="xb" style="width:0"></i></div><p>${o?`Level ${se.lvl}. ${o*2} skill points to spend.`:`Level ${se.lvl}, ${ms(se.lvl)-se.xp} XP to the next one.`}</p></div><div class="row">${e.net?"":i.won&&c&&se.prog<ei.length?Et("Next fight","cnext","go"):Et(i.won?"Fight again":"Rematch","again","go")}${o?Et("Spend points","spend"):""}${Et("Menu","menu","q")}</div></div>`,setTimeout(()=>{let h=ot("#xb");h&&(h.style.width=se.xp/ms(se.lvl)*100+"%")},60)}jt.spend=()=>{rh("stats")};var _i={};function a1(){let i=ve.f,e=(s,r)=>`<div class="hp ${r}"><div class="n"><span>${ii(xs(i[s].cfg))}</span><span>${ve.o.training?"":'<i class="pip"></i>'.repeat(ve.need)}</span></div><div class="hb"><i class="g"></i><i class="v"></i></div><div class="sb"><i></i></div><div class="sb m"><i></i></div></div>`;bi.innerHTML=e(0,"a")+e(1,"b")+`<div class="clk"></div><button class="pz" data-a="pause" aria-label="Pause">${wn.pause}</button><button class="au"></button><div class="tr"></div><div class="big"></div><div class="co a"></div><div class="co b"></div>`,_i.p=["a","b"].map(s=>{let r=bi.querySelector(".hp."+s);return{v:r.querySelector(".v"),g:r.querySelector(".g"),s:r.querySelector(".sb i"),m:r.querySelector(".m i"),mb:r.querySelector(".m"),pp:r.querySelectorAll(".pip")}}),_i.c=ot(".clk"),_i.t=ot(".tr"),_i.k="";let t=ve.f[ve.net=="guest"?1:0].style=="box",n=[["Jab",ye.P,150,18,"y"],["Cross",ye.H,82,12,"y"],[t?"Hook":"Low",ye.K,162,88,"r"],[t?"Over":"High",ye.R,92,80,"r"],[t?"Upper":"Clinch",ye.E,16,52,"r"],["Fade",ye.F,218,40,"fd"],["Block",ye.B,14,122,""],["Special",ye.S,86,150,"s"]];Li.innerHTML='<div id="stk"><div class="o"><i></i></div></div>'+n.map(([s,r,o,a,c])=>`<button class="pb ${c}" data-b="${r}" style="right:calc(${o}px + var(--sR));bottom:calc(${a+10}px + var(--sb))">${s}</button>`).join(""),h1()}var Ym=i=>!i.net&&!i.o.net&&i.o.mode!="sim"&&(!i.o.training||i.o.drill.m=="spar"),Zd=()=>{Li.hidden=!Yd||!!Ze.used||bi.hidden||!!ve?.auto||ve?.o.mode=="sim"};function Xd(){let i=ot(".au"),e=ve;if(!i||!e)return;let t=e.o.mode=="sim";i.hidden=!t&&!Ym(e),i.dataset.a=t?"spd":"auto",i.textContent=t?`Speed ${e.spd}x`:e.auto?"Auto Fight: On":"Auto Fight",i.classList.toggle("on",!!e.auto)}function c1(){let i=ve;bi.style.opacity=i.phase=="intro"||sn?0:1,Li.style.opacity=i.phase=="intro"||sn?0:1,i.f.forEach((n,s)=>{let r=_i.p[s],o=`scaleX(${Math.max(0,n.hp/n.maxHp)})`;r.v.style.transform=o,r.g.style.transform=o,r.s.style.transform=`scaleX(${n.stam/100})`,r.m.style.transform=`scaleX(${n.meter/100})`,r.mb.classList.toggle("full",n.meter>=100),r.pp.forEach((a,c)=>a.classList.toggle("on",c<n.c.rw))});let e=i.o.training?"":Math.ceil(i.clock);_i.cl!==e&&(_i.cl=e,_i.c.textContent=e),Li.hidden||Li.querySelector(".s")?.classList.toggle("full",io().meter>=100);let t;if(i.tasks){i.ti??(i.ti=0);let n=i.tasks[i.ti];n&&(n.k=="c"&&(i.base??(i.base=n.f(i.f[0].c)),n.c=n.f(i.f[0].c)-(n.f(i.f[0].c)>=i.base&&n.t.includes("combo")?0:i.base)),n.c>=n.n&&(i.ti++,i.base=null,i.log=[],Zt.ok(),i.ti>=i.tasks.length&&l1())),t=i.tasks.map((s,r)=>`<li class="${r<i.ti?"ok":""}" ${r>i.ti?'style="opacity:.5"':""}>${s.t}${r==i.ti?` <b>${Math.max(0,Math.min(s.c,s.n))}/${s.n}</b>`:""}</li>`).join("")}else i.o.obj.length?t=$m().map((n,s)=>{let r=i.o.obj[s];return n>=r.n&&!i.obN[s]&&i.phase!="over"&&(i.obN[s]=1,Zt.ok()),`<li class="${n>=r.n?"ok":""}">${r.t}${r.n>1&&n<r.n?` ${n}/${r.n}`:""}</li>`}).join(""):t="";t!==_i.k&&(_i.k=t,_i.t.innerHTML=t?`<ul class="ob">${t}</ul>`:"")}function l1(){let i=ve,e=i.o.drill,t=!se.drills[e.id],n=t?e.x:Math.round(e.x*.35);se.drills[e.id]=(se.drills[e.id]||0)+1;let s=Ou(n);ji("Drill done"),setTimeout(()=>{if(ve!=i)return;s&&Zt.level(),i.phase="over",bi.hidden=Li.hidden=!0;let r=Zr.indexOf(e),o=Zr[r+1];An.innerHTML=`<div class="panel"><h2>${e.n} done</h2><div class="scroll"><h3>+${n} XP</h3><div class="bar" style="margin:8px 0"><i style="width:${se.xp/ms(se.lvl)*100}%"></i></div><p>${s?`Level ${se.lvl}. ${s*2} skill points to spend.`:`Level ${se.lvl}, ${ms(se.lvl)-se.xp} XP to the next one.`}</p></div><div class="row">${o?Et(o.n,"dr:"+(r+1),"go"):""}${s?Et("Spend points","spend"):""}${Et("Training menu","menu","q")}</div></div>`},1400)}var Wn={},Hm={KeyJ:ye.P,KeyK:ye.H,KeyU:ye.K,KeyI:ye.R,KeyL:ye.E,ShiftLeft:ye.F,ShiftRight:ye.F,KeyO:ye.S},En={x:0,y:0,b:0,p:0};addEventListener("keydown",i=>{i.target.tagName=="INPUT"&&i.target.type=="text"||(ve&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat&&(Wn[i.code]=1,Hm[i.code]&&(En.p=Hm[i.code]),i.code=="KeyT"&&ve&&!sn&&(ve.o.mode=="sim"?jt.spd():jt.auto()),i.code=="Escape"&&ve&&ve.phase!="over"&&(sn?jt.resume():jt.pause())))});addEventListener("keyup",i=>Wn[i.code]=0);addEventListener("blur",()=>{for(let i in Wn)Wn[i]=0;En.b=0});document.addEventListener("visibilitychange",()=>{document.hidden&&ve&&!ve.net&&ve.phase=="fight"&&jt.pause()});function h1(){let i=ot("#stk"),e=i.querySelector(".o"),t=e.querySelector("i"),n=null,s,r,o=c=>{let l=(c.clientX-s)/44,h=(c.clientY-r)/44,u=Math.hypot(l,h);u>1&&(l/=u,h/=u),En.x=Math.abs(l)<.22?0:l,En.y=Math.abs(h)<.3?0:h,t.style.transform=`translate(${l*36}px,${h*36}px)`},a=c=>{c.pointerId==n&&(n=null,En.x=En.y=0,t.style.transform="",e.style.cssText="")};i.onpointerdown=c=>{if(n!=null)return;Qo(),n=c.pointerId;try{i.setPointerCapture(n)}catch{}let l=i.getBoundingClientRect();s=c.clientX,r=c.clientY,e.style.cssText=`left:${s-l.left}px;top:${r-l.top}px;bottom:auto;translate:0 0`,o(c)},i.onpointermove=c=>c.pointerId==n&&o(c),i.onpointerup=i.onpointercancel=a,Li.querySelectorAll(".pb").forEach(c=>{let l=+c.dataset.b;c.onpointerdown=h=>{h.preventDefault(),c.classList.add("dn"),l==ye.B?En.b=1:En.p=l},c.onpointerup=c.onpointercancel=c.onpointerleave=()=>{c.classList.remove("dn"),l==ye.B&&(En.b=0)}})}function u1(){if(!ve||sn&&!ve.net){En.p=0;return}let i=(Wn.KeyD||Wn.ArrowRight?1:0)-(Wn.KeyA||Wn.ArrowLeft?1:0)||En.x,e=(Wn.KeyS||Wn.ArrowDown?1:0)-(Wn.KeyW||Wn.ArrowUp?1:0)||En.y,t=Wn.Space||En.b,n=En.p;if(En.p=0,Ze.on){let l=u=>Ze.now>>u&1,h=u=>Ze.hit>>u&1;Math.abs(Ze.x)>.25&&(i=Ze.x),Math.abs(Ze.y)>.35&&(e=Ze.y),i=i||l(15)-l(14),e=e||l(13)-l(12),l(4)&&(t=1);for(let[u,d]of[[6,ye.S],[7,ye.F],[5,ye.E],[1,ye.R],[0,ye.K],[3,ye.H],[2,ye.P]])if(h(u)){n=d;break}if(h(8)&&!sn&&(ve.o.mode=="sim"?jt.spd():jt.auto()),h(9)&&ve.phase!="over")return Ze.hit=0,jt.pause()}sn&&(i=e=n=t=0);let s=ve.net=="guest",r=s?-i:i,o=(s?1:-1)*e*-1,a=r>.45?"f":r<-.45?"b":e>.5?"d":"",c=ve.inputs[s?1:0];c.mx=r,c.sx=-o*(Math.abs(r)>.6?.4:1),c.block=!!t,n&&(c.press=n,c.dir=a),kt&&ve.net&&(kt.acc=(kt.acc||0)+1,s?(kt.send({t:"i",i:{mx:+c.mx.toFixed(2),sx:+c.sx.toFixed(2),block:c.block,press:n||0,dir:a}}),c.press=0):kt.acc%2==0&&kt.send({t:"s",s:ve.snap()}))}var Ze={on:0,now:0,hit:0,x:0,y:0,rx:0,ry:0,ps:0,used:0},d1=()=>!!An.querySelector("[data-a]")&&(!ve||sn||bi.hidden);function f1(){let i=null;try{for(let n of navigator.getGamepads?.()||[])n?.connected&&(!i||n.buttons.some(s=>s.pressed))&&(i=n)}catch{}if(!i){Ze.on&&(Ze.on=0,Ze.now=Ze.hit=0,$d(0),ve&&!ve.net&&ve.phase=="fight"&&!sn&&(jt.pause(),qn("Controller disconnected")));return}let e=0;i.buttons.forEach((n,s)=>{s<17&&(n.pressed||n.value>.5)&&(e|=1<<s)}),Ze.hit=e&~Ze.now,Ze.now=e;let t=i.axes;Ze.x=t[0]||0,Ze.y=t[1]||0,Ze.rx=t[2]||0,Ze.ry=t[3]||0,Ze.on||(Ze.on=1,Ze.hit=0,Ze.ps=/054c|dualsh|dualse|playstation/i.test(i.id)&&!/xbox/i.test(i.id)?1:0,qn("Controller connected")),(Ze.hit||Math.hypot(Ze.x,Ze.y)>.5)&&$d(1)}function $d(i){Ze.used!=i&&(Ze.used=i,document.body.classList.toggle("gpad",!!i),ve&&Zd(),i||Rt.set(null))}addEventListener("pointerdown",()=>$d(0),!0);var Rt={el:null,key:null,rep:0,dir:"",scr:"",list(){return[...(ot("#osk")||An).querySelectorAll("[data-a]:not([disabled]),input")].filter(e=>e.offsetWidth&&!e.closest("[disabled]"))},id:i=>i.dataset.a||i.dataset.p||i.id,set(i){this.el?.classList.remove("gf"),this.el=i,i&&(this.key=this.id(i),i.classList.add("gf"),i.scrollIntoView({block:"nearest",inline:"nearest"}))},ensure(){if(this.el?.isConnected&&this.el.offsetWidth&&(!ot("#osk")||this.el.closest("#osk"))){this.el.classList.add("gf");return}let i=this.list();this.set(i.find(e=>this.id(e)==this.key)||i.find(e=>e.matches(".scroll .item.on"))||i.find(e=>e.matches(".menu button,.btn.go"))||i.find(e=>!e.matches(".bk"))||i[0]||null)},move(i){let e=this.el;if(!e)return;let t=e.getBoundingClientRect(),n=i=="l"||i=="r",s=i=="l"||i=="u"?-1:1,r=null,o=1e9;for(let a of this.list()){if(a==e||n&&(a.contains(e)||e.contains(a))&&!a.matches("span"))continue;let c=a.getBoundingClientRect(),l=n?(c.left+c.right-(t.left+t.right))/2*s:(c.top+c.bottom-(t.top+t.bottom))/2*s;if(l<4)continue;let h=n?Math.max(0,c.top-t.bottom,t.top-c.bottom):Math.max(0,c.left-t.right,t.left-c.right),u=n?Math.abs(c.top+c.bottom-t.top-t.bottom)/2:Math.abs(c.left-t.left);if(n&&h>t.height*1.5)continue;let d=l+h*3+u*(n?1.2:.12);d<o&&(o=d,r=a)}if(r)this.set(r),Zt.ui();else if(!n){let a=ot(".panel .scroll");a&&a.scrollBy({top:i=="u"?-130:130,behavior:"smooth"})}},slide(i){let e=this.el,t=+e.min,n=+e.max,s=Math.max(+e.step||.01,(n-t)/24);e.value=Math.min(n,Math.max(t,+e.value+i*s)),e.dispatchEvent(new Event("input",{bubbles:!0}))}};function p1(i){if(!Ze.on)return;let e=h=>Ze.now>>h&1,t=h=>Ze.hit>>h&1;if(!Ze.used)return;m1(),Rt.ensure();let n=e(15)-e(14)||(Math.abs(Ze.x)>.55?Math.sign(Ze.x):0),s=e(13)-e(12)||(Math.abs(Ze.y)>.55?Math.sign(Ze.y):0),r=Math.abs(Ze.x)>Math.abs(Ze.y)&&!(e(12)||e(13))?n>0?"r":n<0?"l":"":s>0?"d":s<0?"u":n>0?"r":n<0?"l":"",o=Rt.el?.type=="range"&&(r=="l"||r=="r");if(r!=Rt.dir?(Rt.dir=r,Rt.rep=.36,r&&(o?Rt.slide(r=="r"?1:-1):Rt.move(r))):r&&(Rt.rep-=i)<=0&&(Rt.rep=o?.05:.12,o?Rt.slide(r=="r"?1:-1):Rt.move(r)),Math.abs(Ze.ry)>.25){let h=ot(".panel .scroll");h&&(h.scrollTop+=Ze.ry*i*900)}Math.abs(Ze.rx)>.2&&Ht&&(Ht.ang+=Ze.rx*i*3);let a=h=>{let u=typeof h=="string"?An.querySelector(h):h;if(u)return u.click(),!0},c=Ze.hit;Ze.hit=0;let l=h=>c>>h&1;if(c){if(ot("#osk")){l(0)?a(Rt.el):l(1)||l(9)?jt.k("done"):l(2)?jt.k("del"):l(3)&&jt.k(" ");return}if(l(0)){let h=Rt.el;if(!h)return;h.type=="text"?Ki(h):h.type!="range"&&a(h)}else if(l(1))sn?jt.resume():a(".bk")||a('[data-a="go:offnet"]')||a('[data-a="menu"]')||a('[data-a="go:career"]');else if(l(4)||l(5)){let h=[...An.querySelectorAll(".tabs button")];if(h.length){let u=h.findIndex(g=>g.classList.contains("on")),d=h[(u+(l(5)?1:-1)+h.length)%h.length];Rt.key=null,Rt.set(null),d.click();let f=ot("#ed [data-a],#ed input");f&&Rt.set(f)}else(Cn=="quick"||Cn=="sim")&&!ve?a(`[data-a="q:ar:${l(5)?1:-1}"]`):(l(5)?bt.next():bt.prev(),qn(bt.cur.n))}else l(3)?(bt.toggle(),qn(bt.on?bt.cur.n:"Radio paused")):l(9)&&(sn?jt.resume():Cn=="create"&&!ve?jt.savef():a(".btn.go"))}}function m1(){let i=ot("#hint");i||(i=document.createElement("div"),i.id="hint",document.body.append(i));let e=Ze.ps?["\u2715","\u25CB","\u25A1","\u25B3","L1","R1"]:["A","B","X","Y","LB","RB"],t=ot("#osk")?[[e[0],"Type"],[e[2],"Delete"],[e[3],"Space"],[e[1],"Done"]]:[[Rt.el?.type=="range"?"\u25C0 \u25B6":e[0],Rt.el?.type=="range"?"Adjust":Rt.el?.type=="text"?"Type":"Select"],[e[1],sn?"Resume":"Back"],[e[4]+" "+e[5],ot(".tabs")?"Tabs":(Cn=="quick"||Cn=="sim")&&!ve?"Location":"Track"],[e[3],"Radio"]],n=t.map(([s,r])=>`<b>${s}</b> ${r}`).join("<i></i>");i._s!=n&&(i._s=n,i.innerHTML=n)}var oh=null;function Ki(i){oh=i,Rt.back=Rt.id(i);let e=i.id=="code",t=document.createElement("div");t.id="osk",t.innerHTML=`<div class="ot"></div>${["1234567890","QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(n=>`<div class="or">${[...n].map(s=>`<button data-a="k:${s}">${s}</button>`).join("")}</div>`).join("")}<div class="or">${e?"":'<button data-a="k:shift">Shift</button><button class="w" data-a="k: ">Space</button>'}<button data-a="k:del">Delete</button><button class="dn" data-a="k:done">Done</button></div>`,An.querySelectorAll(".gf").forEach(n=>n.classList.remove("gf")),An.append(t),Ki.up=!0,Ki.show(),Rt.set(t.querySelector('[data-a="k:Q"]'))}Ki.show=()=>{let i=ot("#osk .ot");i&&(i.textContent=(oh.value||"")+"_")};jt.k=i=>{let e=oh;if(e){if(i=="done"){ot("#osk")?.remove(),oh=null,Rt.key=Rt.back,Rt.el=null;return}if(i=="shift"){Ki.up=!Ki.up;return}i=="del"?e.value=e.value.slice(0,-1):e.value.length<(e.maxLength>0?e.maxLength:30)&&(e.value+=Ki.up||e.id=="code"?i:i.toLowerCase(),Ki.up=i==" "||e.id=="code"),e.dispatchEvent(new Event("input",{bubbles:!0})),Ki.show()}};var nh=i=>{let e=i?.type;kt?.close(),kt=null,_e.on=null,Cn=="online"&&It("online"),qn(e=="peer-unavailable"?"No room with that code":e=="busy"?"Every open room is full. Try again in a minute":e=="unavailable-id"?"That room is taken. Try again":"Could not connect. Check your internet and try again")};function ih(){return kt?.close(),kt=new eh((i,e)=>{if(i=="open")kt.send({t:"hi",c:ni(),s:se.st});else if(i=="lost")ve?.net?ve.phase!="over"&&(rh("online"),qn("Your opponent left")):nh({});else if(i=="msg")if(e.t=="hi"){if(kt.opp=e,kt.role=="host"){let t=Object.keys(vi),n=t[Math.random()*t.length|0];kt.send({t:"go",ar:n}),Gm(n,"host")}}else if(e.t=="go"){let t=()=>kt.opp?Gm(e.ar,"guest"):setTimeout(t,60);t()}else if(e.t=="i"&&ve){let t=ve.inputs[1],n=e.i,s=t.press;Object.assign(t,n),!n.press&&s&&(t.press=s)}else e.t=="s"&&ve?.net=="guest"&&ve.apply(e.s)}),kt}function Gm(i,e){let t=ni(),n=kt.opp,s=e=="host",r={pow:5,spd:5,stm:5,def:5,chin:5};tr({mode:"net",net:e,p1:s?t:n.c,p2:s?n.c:t,s1:r,s2:r,arena:i,rounds:3,obj:[],xp:0}),ve.net=e,An.innerHTML=""}function g1(i){ih(),kt.local(i)}K_().catch(i=>{console.error(i),ot("#bt").textContent="This browser could not start the 3D engine. Try the latest Chrome or Safari."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
