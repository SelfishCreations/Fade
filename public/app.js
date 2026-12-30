var g0=Object.create;var yh=Object.defineProperty;var v0=Object.getOwnPropertyDescriptor;var y0=Object.getOwnPropertyNames;var x0=Object.getPrototypeOf,_0=Object.prototype.hasOwnProperty;var b0=n=>{throw TypeError(n)};var S0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ta=(n,e)=>{for(var t in e)yh(n,t,{get:e[t],enumerable:!0})},M0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of y0(e))!_0.call(n,s)&&s!==t&&yh(n,s,{get:()=>e[s],enumerable:!(i=v0(e,s))||i.enumerable});return n};var xf=(n,e,t)=>(t=n!=null?g0(x0(n)):{},M0(e||!n||!n.__esModule?yh(t,"default",{value:n,enumerable:!0}):t,n));var lo=(n,e,t)=>e.has(n)?b0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var Rd=S0((q2,Ad)=>{"use strict";var le={};le.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};le.localCName=le.generateIdentifier();le.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};le.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};le.getDescription=function(n){let e=le.splitSections(n);return e&&e[0]};le.getMediaSections=function(n){let e=le.splitSections(n);return e.shift(),e};le.matchPrefix=function(n,e){return le.splitLines(n).filter(t=>t.indexOf(e)===0)};le.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};le.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};le.parseIceOptions=function(n){return n.substring(14).split(" ")};le.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};le.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};le.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};le.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};le.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};le.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};le.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};le.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};le.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};le.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};le.getMid=function(n){let e=le.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};le.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};le.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:le.matchPrefix(n+e,"a=fingerprint:").map(le.parseFingerprint)}};le.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};le.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};le.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?le.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};le.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};le.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};le.getCryptoParameters=function(n,e){return le.matchPrefix(n+e,"a=crypto:").map(le.parseCryptoLine)};le.getIceParameters=function(n,e){let t=le.matchPrefix(n+e,"a=ice-ufrag:")[0],i=le.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};le.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};le.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=le.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=le.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=le.parseRtpMap(a),l=le.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?le.parseFmtp(l[0]):{},c.rtcpFeedback=le.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(le.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}le.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(le.parseExtmap(r))});let s=le.matchPrefix(n,"a=rtcp-fb:* ").map(le.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};le.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=le.writeRtpMap(s),t+=le.writeFmtp(s),t+=le.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=le.writeExtmap(s)}),t};le.parseRtpEncodingParameters=function(n){let e=[],t=le.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=le.matchPrefix(n,"a=ssrc:").map(h=>le.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=le.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=le.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};le.parseRtcpParameters=function(n){let e={},t=le.matchPrefix(n,"a=ssrc:").map(r=>le.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=le.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=le.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};le.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};le.parseMsid=function(n){let e,t=le.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=le.matchPrefix(n,"a=ssrc:").map(s=>le.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};le.parseSctpDescription=function(n){let e=le.parseMLine(n),t=le.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=le.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=le.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};le.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};le.generateSessionId=function(){return Math.random().toString().substr(2,22)};le.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=le.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};le.getDirection=function(n,e){let t=le.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?le.getDirection(e):"sendrecv"};le.getKind=function(n){return le.splitLines(n)[0].split(" ")[0].substring(2)};le.isRejected=function(n){return n.split(" ",2)[1]==="0"};le.parseMLine=function(n){let t=le.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};le.parseOLine=function(n){let t=le.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};le.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=le.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Ad=="object"&&(Ad.exports=le)});var Qf=0,nu=1,ep=2;var iu=1,Sc=2,Ii=3,Xi=0,dn=1,Wt=2,_i=0,Es=1,oi=2,su=3,ru=4,Mc=5,os=100,tp=101,np=102,ip=103,sp=104,rp=200,Tc=201,op=202,ap=203,Ka=204,xr=205,cp=206,lp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,wc=0,Cc=1,Ec=2,As=3,Ac=4,Rc=5,Pc=6,Ic=7,ou=0,vp=1,yp=2,Xn=0,xp=1,_p=2,bp=3,kc=4,Sp=5,Mp=6,Tp=7,$h="attached",wp="detached",au=300,Ns=301,Os=302,Lc=303,Dc=304,Ho=306,_r=1e3,rs=1001,Ja=1002,Nn=1003,Cp=1004;var Go=1005;var vi=1006,Fc=1007;var ki=1008;var Yn=1009,cu=1010,lu=1011,Ir=1012,Uc=1013,us=1014,ai=1015,Pn=1016,Nc=1017,Oc=1018,kr=1020,hu=35902,uu=35899,du=1021,fu=1022,jn=1023,br=1026,Lr=1027,Bc=1028,zc=1029,pu=1030,Vc=1031;var Hc=1033,Wo=33776,qo=33777,$o=33778,Xo=33779,Gc=35840,Wc=35841,qc=35842,$c=35843,Xc=36196,Yc=37492,jc=37496,Kc=37808,Jc=37809,Zc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,ml=36285,gl=36286;var xo=2300,Za=2301,ja=2302,Xh=2400,Yh=2401,jh=2402;var Ep=3200,Ap=3201;var mu=0,Rp=1,bi="",Qt="srgb",yi="srgb-linear",_o="linear",Tt="srgb";var Cs=7680;var Kh=519,Pp=512,Ip=513,kp=514,gu=515,Lp=516,Dp=517,Fp=518,Up=519,Jh=35044,vu=35048;var yu="300 es",gi=2e3,bo=2001;var Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,So=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function T0(n,e){return(n%e+e)%e}function _h(n,e,t){return(1-t)*n+t*e}function ho(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let w=Math.sqrt(T),C=Math.atan2(w,p*M);m=Math.sin(m*C)/w,a=Math.sin(a*C)/w}let y=a*M;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new U,_f=new ii,st=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],T=s[4],y=s[7],w=s[2],C=s[5],R=s[8];return r[0]=o*v+a*M+c*w,r[3]=o*m+a*T+c*C,r[6]=o*p+a*y+c*R,r[1]=l*v+h*M+u*w,r[4]=l*m+h*T+u*C,r[7]=l*p+h*y+u*R,r[2]=d*v+f*M+g*w,r[5]=d*m+f*T+g*C,r[8]=d*p+f*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new st;function xu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=Mo("canvas");return n.style.display="block",n}var bf={};function Sr(n){n in bf||(bf[n]=!0,console.warn(n))}function Op(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Sf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let n={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yi]:{primaries:e,whitePoint:i,transfer:_o,toXYZ:Sf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Sf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var gt=w0();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=Mo("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,Th=new U,Rn=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rs,s=rs,r=vi,o=ki,a=jn,c=Yn,l=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Dr(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=au;Rn.DEFAULT_ANISOTROPY=1;var wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,y=(f+1)/2,w=(p+1)/2,C=(h+d)/4,R=(u+v)/4,D=(g+m)/4;return T>y&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=C/i,r=R/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=C/s,r=D/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=R/r,s=D/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Rn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},To=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),Ca.subVectors(this.max,uo),or.subVectors(e.a,uo),ar.subVectors(e.b,uo),cr.subVectors(e.c,uo),Zi.subVectors(ar,or),Qi.subVectors(cr,ar),Ss.subVectors(or,cr);let t=[0,-Zi.z,Zi.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];return!wh(t,or,ar,cr,Ca)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,or,ar,cr,Ca))?!1:(Ea.crossVectors(Zi,Qi),t=[Ea.x,Ea.y,Ea.z],wh(t,or,ar,cr,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,wa=new Wn,or=new U,ar=new U,cr=new U,Zi=new U,Qi=new U,Ss=new U,uo=new U,Ca=new U,Ea=new U,Ms=new U;function wh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var A0=new Wn,fo=new U,Ch=new U,si=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):A0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(Ch)),this.expandByPoint(fo.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new U,Eh=new U,Aa=new U,es=new U,Ah=new U,Ra=new U,Rh=new U,Rs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eh.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=es.dot(this.direction),c=-es.dot(Aa),l=es.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eh).addScaledVector(Aa,d),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){Ah.subVectors(t,e),Ra.subVectors(i,e),Rh.crossVectors(Ah,Ra);let o=this.direction.dot(Rh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(Ra.crossVectors(es,Ra));if(c<0)return null;let l=a*this.direction.dot(Ah.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Rh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,P0)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ts.crossVectors(i,Hn),ts.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ts.crossVectors(i,Hn)),ts.normalize(),Pa.crossVectors(Hn,ts),s[0]=ts.x,s[4]=Pa.x,s[8]=Hn.x,s[1]=ts.y,s[5]=Pa.y,s[9]=Hn.y,s[2]=ts.z,s[6]=Pa.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],T=i[7],y=i[11],w=i[15],C=s[0],R=s[4],D=s[8],_=s[12],S=s[1],I=s[5],z=s[9],V=s[13],$=s[2],J=s[6],j=s[10],ae=s[14],q=s[3],ye=s[7],Se=s[11],Pe=s[15];return r[0]=o*C+a*S+c*$+l*q,r[4]=o*R+a*I+c*J+l*ye,r[8]=o*D+a*z+c*j+l*Se,r[12]=o*_+a*V+c*ae+l*Pe,r[1]=h*C+u*S+d*$+f*q,r[5]=h*R+u*I+d*J+f*ye,r[9]=h*D+u*z+d*j+f*Se,r[13]=h*_+u*V+d*ae+f*Pe,r[2]=g*C+v*S+m*$+p*q,r[6]=g*R+v*I+m*J+p*ye,r[10]=g*D+v*z+m*j+p*Se,r[14]=g*_+v*V+m*ae+p*Pe,r[3]=M*C+T*S+y*$+w*q,r[7]=M*R+T*I+y*J+w*ye,r[11]=M*D+T*z+y*j+w*Se,r[15]=M*_+T*V+y*ae+w*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,T=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,w=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,C=t*M+i*T+s*y+r*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=M*R,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*R,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*R,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*R,e[4]=T*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=y*R,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*R,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*R,e[12]=w*R,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*R,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=c*l,T=c*h,y=c*u,w=i.x,C=i.y,R=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(d+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+T)*R,s[9]=(m-M)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let l=1/r,h=1/o,u=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=gi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=gi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===gi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new U,pi=new at,R0=new U(0,0,0),P0=new U(1,1,1),ts=new U,Pa=new U,Hn=new U,Tf=new at,wf=new ii,un=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,Cf=new U,hr=new ii,Gi=new at,Ia=new U,po=new U,k0=new U,L0=new ii,Ef=new U(1,0,0),Af=new U(0,1,0),Rf=new U(0,0,1),Pf={type:"added"},D0={type:"removed"},ur={type:"childadded",child:null},Ph={type:"childremoved",child:null},Nt=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new un,i=new ii,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new st}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ia.copy(e):Ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(po,Ia,this.up):Gi.lookAt(Ia,po,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Gi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new U(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new U,Wi=new U,Ih=new U,qi=new U,dr=new U,fr=new U,If=new U,kh=new U,Lh=new U,Dh=new U,Fh=new wt,Uh=new wt,Nh=new wt,ss=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),Wi.subVectors(i,t),Ih.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Wi),c=mi.dot(Ih),l=Wi.dot(Wi),h=Wi.dot(Ih),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Fh.setScalar(0),Uh.setScalar(0),Nh.setScalar(0),Fh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Wi.subVectors(e,t),mi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),fr.subVectors(r,i),kh.subVectors(e,i);let c=dr.dot(kh),l=fr.dot(kh);if(c<=0&&l<=0)return t.copy(i);Lh.subVectors(e,s);let h=dr.dot(Lh),u=fr.dot(Lh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(dr,o);Dh.subVectors(e,r);let f=dr.dot(Dh),g=fr.dot(Dh);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(fr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return If.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(If,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(dr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Oh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=T0(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Oh(o,r,e+1/3),this.g=Oh(o,r,e),this.b=Oh(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Bp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return gt.workingToColorSpace(bn.copy(this),e),Math.round(dt(bn.r*255,0,255))*65536+Math.round(dt(bn.g*255,0,255))*256+Math.round(dt(bn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Qt){gt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ka);let i=_h(ns.h,ka.h,t),s=_h(ns.s,ka.s,t),r=_h(ns.l,ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ee;Ee.NAMES=Bp;var F0=0,Pi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Es,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=xr,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==xr&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xi=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new U,La=new Ve,U0=0,Rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ho(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jh&&(e.usage=this.usage),e}};var Co=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Eo=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},N0=0,ni=new at,Bh=new Nt,pr=new U,Gn=new Wn,mo=new Wn,nn=new U,Ct=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?Eo:Co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Gn.min,mo.min),Gn.expandByPoint(nn),nn.addVectors(Gn.max,mo.max),Gn.expandByPoint(nn)):(Gn.expandByPoint(mo.min),Gn.expandByPoint(mo.max))}Gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),nn.add(pr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new U,c[D]=new U;let l=new U,h=new U,u=new U,d=new Ve,f=new Ve,g=new Ve,v=new U,m=new U;function p(D,_,S){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(v),a[_].add(v),a[S].add(v),c[D].add(m),c[_].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,_=M.length;D<_;++D){let S=M[D],I=S.start,z=S.count;for(let V=I,$=I+z;V<$;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new U,y=new U,w=new U,C=new U;function R(D){w.fromBufferAttribute(s,D),C.copy(w);let _=a[D];T.copy(_),T.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(C,_);let I=y.dot(c[D])<0?-1:1;o.setXYZW(D,T.x,T.y,T.z,I)}for(let D=0,_=M.length;D<_;++D){let S=M[D],I=S.start,z=S.count;for(let V=I,$=I+z;V<$;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new at,Ts=new Rs,Da=new si,Lf=new U,Fa=new U,Ua=new U,Na=new U,zh=new U,Oa=new U,Df=new U,Ba=new U,je=class extends Nt{constructor(e=new Ct,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(zh.fromBufferAttribute(u,e),o?Oa.addScaledVector(zh,h):Oa.addScaledVector(zh.sub(t),h))}t.add(Oa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Da.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Da,Lf)===null||Ts.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=T;y<w;y+=3){let C=a.getX(y),R=a.getX(y+1),D=a.getX(y+2);s=za(this,p,e,i,l,h,u,C,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=za(this,o,e,i,l,h,u,M,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=T;y<w;y+=3){let C=y,R=y+1,D=y+2;s=za(this,p,e,i,l,h,u,C,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,T=m+1,y=m+2;s=za(this,o,e,i,l,h,u,M,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function O0(n,e,t,i,s,r,o,a){let c;if(e.side===dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Xi,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ba);return l<t.near||l>t.far?null:{distance:l,point:Ba.clone(),object:n}}function za(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Fa),n.getVertexPosition(c,Ua),n.getVertexPosition(l,Na);let h=O0(n,e,t,i,Fa,Ua,Na,Df);if(h){let u=new U;ss.getBarycoord(Df,Fa,Ua,Na,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,c,l,u,new Ve)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new Ve)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};ss.getNormal(Fa,Ua,Na,d.normal),h.face=d,h.barycoord=u}return h}var ji=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(v,m,p,M,T,y,w,C,R,D,_){let S=y/R,I=w/D,z=y/2,V=w/2,$=C/2,J=R+1,j=D+1,ae=0,q=0,ye=new U;for(let Se=0;Se<j;Se++){let Pe=Se*I-V;for(let F=0;F<J;F++){let k=F*S-z;ye[v]=k*M,ye[m]=Pe*T,ye[p]=$,l.push(ye.x,ye.y,ye.z),ye[v]=0,ye[m]=0,ye[p]=C>0?1:-1,h.push(ye.x,ye.y,ye.z),u.push(F/R),u.push(1-Se/D),ae+=1}}for(let Se=0;Se<D;Se++)for(let Pe=0;Pe<R;Pe++){let F=d+Pe+J*Se,k=d+Pe+J*(Se+1),G=d+(Pe+1)+J*(Se+1),Q=d+(Pe+1)+J*Se;c.push(F,k,Q),c.push(k,G,Q),q+=6}a.addGroup(f,q,_),f+=q,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function B0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _u(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var zs={clone:Bs,merge:Sn},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ps=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new U,Ff=new Ve,Uf=new Ve,ln=class extends Ps{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Uf),t.subVectors(Uf,Ff)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,nc=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new ln(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new ln(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new ln(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new ln(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new ln(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ao=class extends Rn{constructor(e=[],t=Ns,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ic=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:_i});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=vi),new nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},hn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ro=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Nf=new U,Of=new wt,Bf=new wt,G0=new U,zf=new at,Va=new U,Vh=new si,Vf=new at,Hh=new Rs,Po=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Va),this.boundingSphere.expandByPoint(Va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Vf.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Of.fromBufferAttribute(s.attributes.skinIndex,e),Bf.fromBufferAttribute(s.attributes.skinWeight,e),Nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bf.getComponent(r);if(o!==0){let a=Of.getComponent(r);zf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(G0.copy(Nf).applyMatrix4(zf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Io=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Nn,h=Nn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new at,W0=new at,ko=class n{constructor(e=[],t=[]){this.uuid=Dr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new at;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:W0;Hf.multiplyMatrices(a,t[r]),Hf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Io(t,e,e,jn,ai);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wr),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ki=class extends Rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new at,Gf=new at,Ha=[],Wf=new Wn,q0=new at,go=new je,vo=new si,ks=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),Wf.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),vo.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Gf.multiplyMatrices(i,vr),go.matrixWorld=Gf,go.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,Bc,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gh=new U,$0=new U,X0=new st,Ri=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gh.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X0.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new si,Y0=new Ve(.5,.5),Ga=new U,Cr=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],T=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,p-g,w-M).normalize(),s[1].setComponents(l+o,f+h,p+g,w+M).normalize(),s[2].setComponents(l+a,f+u,p+v,w+T).normalize(),s[3].setComponents(l-a,f-u,p-v,w-T).normalize(),i)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,w-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-y).normalize(),t===gi)s[5].setComponents(l+c,f+d,p+m,w+y).normalize();else if(t===bo)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Y0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new U,oc=new U,qf=new at,yo=new Rs,Wa=new si,Wh=new U,$f=new U,ac=class extends Nt{constructor(e=new Ct,t=new sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)rc.fromBufferAttribute(t,s-1),oc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=rc.distanceTo(oc);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;qf.copy(s).invert(),yo.copy(e.ray).applyMatrix4(qf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),M=h.getX(v+1),T=qa(this,e,yo,c,p,M,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=qa(this,e,yo,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=qa(this,e,yo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=qa(this,e,yo,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(rc.fromBufferAttribute(a,s),oc.fromBufferAttribute(a,r),t.distanceSqToSegment(rc,oc,Wh,$f)>i)return;Wh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wh);if(!(l<e.near||l>e.far))return{distance:l,point:$f.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Xf=new U,Yf=new U,Lo=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Xf.fromBufferAttribute(t,s),Yf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xf.distanceTo(Yf);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cc=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new at,Zh=new Rs,$a=new si,Xa=new U,Do=class extends Nt{constructor(e=new Ct,t=new cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;jf.copy(s).invert(),Zh.copy(e.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Xa.fromBufferAttribute(u,m),Kf(Xa,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Xa.fromBufferAttribute(u,g),Kf(Xa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kf(n,e,t,i,s,r,o){let a=Zh.distanceSqToPoint(n);if(a<t){let c=new U;Zh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var as=class extends Rn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends Rn{constructor(e,t,i=us,s,r,o,a=Nn,c=Nn,l,h=br,u=1){if(h!==br&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ls=class n extends Ct{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+r,v=s+1,m=new U,p=new U;for(let M=0;M<=g;M++){let T=0,y=0,w=0,C=0;if(M<=i){let _=M/i,S=_*Math.PI/2;y=-h-e*Math.cos(S),w=e*Math.sin(S),C=-e*Math.cos(S),T=_*u}else if(M<=i+r){let _=(M-i)/r;y=-h+_*t,w=e,C=0,T=u+_*d}else{let _=(M-i-r)/i,S=_*Math.PI/2;y=h+e*Math.sin(S),w=e*Math.cos(S),C=e*Math.sin(S),T=u+d+_*u}let R=Math.max(0,Math.min(1,T/f)),D=0;M===0?D=.5/s:M===g&&(D=-.5/s);for(let _=0;_<=s;_++){let S=_/s,I=S*Math.PI*2,z=Math.sin(I),V=Math.cos(I);p.x=-w*V,p.y=y,p.z=w*z,a.push(p.x,p.y,p.z),m.set(-w*V,C,w*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+D,R)}if(M>0){let _=(M-1)*v;for(let S=0;S<s;S++){let I=_+S,z=_+S+1,V=M*v+S,$=M*v+S+1;o.push(I,z,V),o.push(z,$,V)}}}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cs=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new Ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ds=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function M(){let y=new U,w=new U,C=0,R=(t-e)/i;for(let D=0;D<=r;D++){let _=[],S=D/r,I=S*(t-e)+e;for(let z=0;z<=s;z++){let V=z/s,$=V*c+a,J=Math.sin($),j=Math.cos($);w.x=I*J,w.y=-S*i+m,w.z=I*j,u.push(w.x,w.y,w.z),y.set(J,R,j).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-S),_.push(g++)}v.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){let S=v[_][D],I=v[_+1][D],z=v[_+1][D+1],V=v[_][D+1];(e>0||_!==0)&&(h.push(S,I,V),C+=3),(t>0||_!==r-1)&&(h.push(I,z,V),C+=3)}l.addGroup(p,C,0),p+=C}function T(y){let w=g,C=new Ve,R=new U,D=0,_=y===!0?e:t,S=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let $=z/s*c+a,J=Math.cos($),j=Math.sin($);R.x=_*j,R.y=m*S,R.z=_*J,u.push(R.x,R.y,R.z),d.push(0,S,0),C.x=J*.5+.5,C.y=j*.5*S+.5,f.push(C.x,C.y),g++}for(let z=0;z<s;z++){let V=w+z,$=I+z;y===!0?h.push($,$+1,V):h.push($+1,$,V),D+=3}l.addGroup(p,D,y===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Er=class n extends Ct{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,d=new Ve,f=new U,g=new U,v=new U,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){let T=i+M*h*s,y=Math.sin(T),w=Math.cos(T);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*y,u.y=e[C].y,u.z=e[C].x*w,o.push(u.x,u.y,u.z),d.x=M/t,d.y=C/(e.length-1),a.push(d.x,d.y);let R=c[3*C+0]*y,D=c[3*C+1],_=c[3*C+0]*w;l.push(R,D,_)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let y=T+M*e.length,w=y,C=y+e.length,R=y+e.length+1,D=y+1;r.push(w,C,D),r.push(R,D,C)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var sn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let T=0;T<l;T++){let y=T*u-r;g.push(y,-M,0),v.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+l*p,y=M+l*(p+1),w=M+1+l*(p+1),C=M+1+l*p;f.push(T,y,C),f.push(y,w,C)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ri=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],T=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let C=w/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+y,1-T),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let T=h[p][M+1],y=h[p][M],w=h[p+1][M],C=h[p+1][M+1];(p!==0||o>0)&&f.push(T,y,C),(p!==i-1||c<Math.PI)&&f.push(y,w,C)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ar=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qn=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lc=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function j0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-i;break;case jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,c=2*i-t;break;case jh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+M*o[l+w]+T*o[c+w]+y*o[u+w];return r}},dc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},fc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&j0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Za;var ls=class extends $n{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=xo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="color";var mc=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="number";var gc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},No=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends $n{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=xo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zp=new yc,xc=class{constructor(e){this.manager=e!==void 0?e:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oo=class extends Rr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qh=new at,Jf=new U,Zf=new U,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qh=class extends _c{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=So*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pr=class extends Rr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Us=class extends Ps{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends _c{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zo=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Vo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var bu="\\[\\]\\.:\\/",K0=new RegExp("["+bu+"]","g"),Su="[^"+bu+"]",J0="[^"+bu.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",Su),Q0=/(WCOD+)?/.source.replace("WCOD",J0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),ng=new RegExp("^"+Z0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],tu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=tu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);function Mu(n,e,t,i){let s=sg(i);switch(t){case du:return n*e;case Bc:return n*e/s.components*s.byteLength;case zc:return n*e/s.components*s.byteLength;case pu:return n*e*2/s.components*s.byteLength;case Vc:return n*e*2/s.components*s.byteLength;case fu:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Hc:return n*e*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Gc:case qc:return Math.max(n,8)*Math.max(e,8)/2;case Xc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case Yn:case cu:return{byteLength:1,components:1};case Ir:case lu:case Pn:return{byteLength:2,components:1};case Nc:case Oc:return{byteLength:2,components:4};case us:case Uc:case ai:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function og(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,$v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Oy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ag,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:vg,beginnormal_vertex:yg,bsdfs:xg,iridescence_fragment:_g,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:wg,color_fragment:Cg,color_pars_fragment:Eg,color_pars_vertex:Ag,color_vertex:Rg,common:Pg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:kg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Fg,emissivemap_pars_fragment:Ug,colorspace_fragment:Ng,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Vg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Qg,envmap_vertex:Gg,fog_vertex:Wg,fog_pars_vertex:qg,fog_fragment:$g,fog_pars_fragment:Xg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Zg,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:dv,map_fragment:fv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:yv,morphinstance_vertex:xv,morphcolor_vertex:_v,morphnormal_vertex:bv,morphtarget_pars_vertex:Sv,morphtarget_vertex:Mv,normal_fragment_begin:Tv,normal_fragment_maps:wv,normal_pars_fragment:Cv,normal_pars_vertex:Ev,normal_vertex:Av,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Lv,opaque_fragment:Dv,packing:Fv,premultiplied_alpha_fragment:Uv,project_vertex:Nv,dithering_fragment:Ov,dithering_pars_fragment:Bv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:qv,skinbase_vertex:$v,skinning_pars_vertex:Xv,skinning_vertex:Yv,skinnormal_vertex:jv,specularmap_fragment:Kv,specularmap_pars_fragment:Jv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Qv,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distanceRGBA_vert:py,distanceRGBA_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:yy,linedashed_frag:xy,meshbasic_vert:_y,meshbasic_frag:by,meshlambert_vert:Sy,meshlambert_frag:My,meshmatcap_vert:Ty,meshmatcap_frag:wy,meshnormal_vert:Cy,meshnormal_frag:Ey,meshphong_vert:Ay,meshphong_frag:Ry,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:ky,meshtoon_frag:Ly,points_vert:Dy,points_frag:Fy,shadow_vert:Uy,shadow_frag:Ny,sprite_vert:Oy,sprite_frag:By},be={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Sn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Sn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Sn([be.points,be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Sn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Sn([be.common,be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Sn([be.sprite,be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Sn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Sn([be.lights,be.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var vl={r:0,b:0,g:0},Vs=new un,zy=new at;function Vy(n,e,t,i,s,r,o){let a=new Ee(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function v(T){let y=!1,w=g(T);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Ho)?(h===void 0&&(h=new je(new ji(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Bs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(y.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Vs)),h.material.toneMapped=gt.getTransfer(w.colorSpace)!==Tt,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new je(new sn(2,2),new St({name:"BackgroundMaterial",uniforms:Bs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(w.colorSpace)!==Tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,y){T.getRGB(vl,_u(n)),i.buffers.color.setClear(vl.r,vl.g,vl.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:m,dispose:M}}function Hy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,I,z,V,$){let J=!1,j=u(V,z,I);r!==j&&(r=j,l(r.object)),J=f(S,V,z,$),J&&g(S,V,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(S,I,z,V),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,z){let V=z.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let J=$[I.id];J===void 0&&(J={},$[I.id]=J);let j=J[V];return j===void 0&&(j=d(c()),J[V]=j),j}function d(S){let I=[],z=[],V=[];for(let $=0;$<t;$++)I[$]=0,z[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:V,object:S,attributes:{},index:null}}function f(S,I,z,V){let $=r.attributes,J=I.attributes,j=0,ae=z.getAttributes();for(let q in ae)if(ae[q].location>=0){let Se=$[q],Pe=J[q];if(Pe===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Pe=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Pe=S.instanceColor)),Se===void 0||Se.attribute!==Pe||Pe&&Se.data!==Pe.data)return!0;j++}return r.attributesNum!==j||r.index!==V}function g(S,I,z,V){let $={},J=I.attributes,j=0,ae=z.getAttributes();for(let q in ae)if(ae[q].location>=0){let Se=J[q];Se===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor));let Pe={};Pe.attribute=Se,Se&&Se.data&&(Pe.data=Se.data),$[q]=Pe,j++}r.attributes=$,r.attributesNum=j,r.index=V}function v(){let S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let z=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;z[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),$[S]!==I&&(n.vertexAttribDivisor(S,I),$[S]=I)}function M(){let S=r.newAttributes,I=r.enabledAttributes;for(let z=0,V=I.length;z<V;z++)I[z]!==S[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function T(S,I,z,V,$,J,j){j===!0?n.vertexAttribIPointer(S,I,z,$,J):n.vertexAttribPointer(S,I,z,V,$,J)}function y(S,I,z,V){v();let $=V.attributes,J=z.getAttributes(),j=I.defaultAttributeValues;for(let ae in J){let q=J[ae];if(q.location>=0){let ye=$[ae];if(ye===void 0&&(ae==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),ae==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ye!==void 0){let Se=ye.normalized,Pe=ye.itemSize,F=e.get(ye);if(F===void 0)continue;let k=F.buffer,G=F.type,Q=F.bytesPerElement,L=G===n.INT||G===n.UNSIGNED_INT||ye.gpuType===Uc;if(ye.isInterleavedBufferAttribute){let P=ye.data,W=P.stride,te=ye.offset;if(P.isInstancedInterleavedBuffer){for(let ne=0;ne<q.locationSize;ne++)p(q.location+ne,P.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ne=0;ne<q.locationSize;ne++)m(q.location+ne);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ne=0;ne<q.locationSize;ne++)T(q.location+ne,Pe/q.locationSize,G,Se,W*Q,(te+Pe/q.locationSize*ne)*Q,L)}else{if(ye.isInstancedBufferAttribute){for(let P=0;P<q.locationSize;P++)p(q.location+P,ye.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let P=0;P<q.locationSize;P++)m(q.location+P);n.bindBuffer(n.ARRAY_BUFFER,k);for(let P=0;P<q.locationSize;P++)T(q.location+P,Pe/q.locationSize,G,Se,Pe*Q,Pe/q.locationSize*P*Q,L)}}else if(j!==void 0){let Se=j[ae];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(q.location,Se);break;case 3:n.vertexAttrib3fv(q.location,Se);break;case 4:n.vertexAttrib4fv(q.location,Se);break;default:n.vertexAttrib1fv(q.location,Se)}}}}M()}function w(){D();for(let S in i){let I=i[S];for(let z in I){let V=I[z];for(let $ in V)h(V[$].object),delete V[$];delete I[z]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let z in I){let V=I[z];for(let $ in V)h(V[$].object),delete V[$];delete I[z]}delete i[S.id]}function R(S){for(let I in i){let z=i[I];if(z[S.id]===void 0)continue;let V=z[S.id];for(let $ in V)h(V[$].object),delete V[$];delete z[S.id]}}function D(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Gy(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ai&&!D)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:w,maxSamples:C}}function qy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ri,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,T=M*4,y=p.clippingState||null;c.value=y,y=h(g,d,T,f);for(let w=0;w!==T;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==v;++T,y+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $y(n){let e=new WeakMap;function t(o,a){return a===Lc?o.mapping=Ns:a===Dc&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ic(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ur=4,Vp=[.125,.215,.35,.446,.526,.582],Ws=20,Tu=new Us,Hp=new Ee,wu=null,Cu=0,Eu=0,Au=!1,Gs=(1+Math.sqrt(5))/2,Fr=1/Gs,Gp=[new U(-Gs,Fr,0),new U(Gs,Fr,0),new U(-Fr,0,Gs),new U(Fr,0,Gs),new U(0,Gs,-Fr),new U(0,Gs,Fr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Xy=new U,Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Xy}=r;wu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Cu,Eu),this._renderer.xr.enabled=Au,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Pn,format:jn,colorSpace:yi,depthBuffer:!1},s=Wp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yy(r)),this._blurMaterial=jy(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,i,s,r){let c=new ln(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Hp),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new xi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new je(new ji,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Hp),p=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;yl(s,y*w,T>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ns||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;yl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Tu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gp[(s-r-1)%Gp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let p=[],M=0;for(let R=0;R<Ws;++R){let D=R/v,_=Math.exp(-D*D/2);p.push(_),R===0?M+=_:R<m&&(M+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let y=this._sizeLods[s],w=3*y*(s>T-Ur?s-T+Ur:0),C=4*(this._cubeSize-y);yl(t,w,C,3*y,2*y),c.setRenderTarget(t),c.render(u,Tu)}};function Yy(n){let e=[],t=[],i=[],s=n,r=n-Ur+1+Vp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ur?c=Vp[o-n+Ur-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),T=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,D=C>2?0:-1,_=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(_,v*g*C),T.set(d,m*g*C);let S=[C,C,C,C,C,C];y.set(S,p*g*C)}let w=new Ct;w.setAttribute("position",new Rt(M,v)),w.setAttribute("uv",new Rt(T,m)),w.setAttribute("faceIndex",new Rt(y,p)),e.push(w),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wp(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function jy(n,e,t){let i=new Float32Array(Ws),s=new U(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function qp(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function $p(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function Ky(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Dc,h=c===Ns||c===Os;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Or(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Or(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zy(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let T=0,y=M.length;T<y;T+=3){let w=M[T+0],C=M[T+1],R=M[T+2];d.push(w,C,C,R,R,w)}}else if(g!==void 0){let M=g.array;v=g.version;for(let T=0,y=M.length/3-1;T<y;T+=3){let w=T+0,C=T+1,R=T+2;d.push(w,C,C,R,R,w)}}else return;let m=new(xu(d)?Eo:Co)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Qy(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ex(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tx(n,e,t){let i=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*w*4*u),R=new To(C,y,w,u);R.type=ai,R.needsUpdate=!0;let D=T*4;for(let S=0;S<u;S++){let I=m[S],z=p[S],V=M[S],$=y*w*4*S;for(let J=0;J<I.count;J++){let j=J*D;f===!0&&(s.fromBufferAttribute(I,J),C[$+j+0]=s.x,C[$+j+1]=s.y,C[$+j+2]=s.z,C[$+j+3]=0),g===!0&&(s.fromBufferAttribute(z,J),C[$+j+4]=s.x,C[$+j+5]=s.y,C[$+j+6]=s.z,C[$+j+7]=0),v===!0&&(s.fromBufferAttribute(V,J),C[$+j+8]=s.x,C[$+j+9]=s.y,C[$+j+10]=s.z,C[$+j+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Ve(y,w)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nx(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var um=new Rn,Xp=new Fo(1,1),dm=new To,fm=new tc,pm=new Ao,Yp=[],jp=[],Kp=new Float32Array(16),Jp=new Float32Array(9),Zp=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),tn(t,i)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Jp.set(i),n.uniformMatrix3fv(this.addr,!1,Jp),tn(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Kp.set(i),n.uniformMatrix4fv(this.addr,!1,Kp),tn(t,i)}}function hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xp.compareFunction=gu,r=Xp):r=um,t.setTexture2D(e||r,s)}function xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pm,s)}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dm,s)}function Sx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return bx}}function Mx(n,e){n.uniform1fv(this.addr,e)}function Tx(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function wx(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Cx(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Ex(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rx(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Px(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function kx(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Ux(n,e){n.uniform3uiv(this.addr,e)}function Nx(n,e){n.uniform4uiv(this.addr,e)}function Ox(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||um,r[o])}function Bx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function zx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pm,r[o])}function Vx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function Hx(n){switch(n){case 5126:return Mx;case 35664:return Tx;case 35665:return wx;case 35666:return Cx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return kx;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Fx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}},Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function Qp(n,e){n.seq.push(e),n.map[e.id]=e}function Gx(n,e,t){let i=n.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),o=Ru.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qp(t,l===void 0?new Pu(a,n,e):new Iu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new ku(a),Qp(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function em(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wx=37297,qx=0;function $x(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var tm=new st;function Xx(n){gt._getMatrix(tm,gt.workingColorSpace,n);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case _o:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$x(n.getShaderSource(e),a)}else return r}function Yx(n,e){let t=Xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(n,e){let t;switch(e){case xp:t="Linear";break;case _p:t="Reinhard";break;case bp:t="Cineon";break;case kc:t="ACESFilmic";break;case Mp:t="AgX";break;case Tp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new U;function Kx(){gt.getLuminanceCoefficients(xl);let n=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Zx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yo(n){return n!==""}function im(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(e_,n_)}var t_=new Map;function n_(n,e){let t=ct[e];if(t===void 0){let i=t_.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(n){return n.replace(i_,s_)}function s_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function o_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Os:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(e="ENVMAP_MODE_REFRACTION"),e}function c_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ou:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function l_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function h_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=r_(t),l=o_(t),h=a_(t),u=c_(t),d=l_(t),f=Jx(t),g=Zx(r),v=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Xn?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Lu(o),o=im(o,t),o=sm(o,t),a=Lu(a),a=im(a,t),a=sm(a,t),o=rm(o),a=rm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+o,y=M+p+a,w=em(s,s.VERTEX_SHADER,T),C=em(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(w)||"",$=s.getShaderInfoLog(C)||"",J=z.trim(),j=V.trim(),ae=$.trim(),q=!0,ye=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,C);else{let Se=nm(s,w,"vertex"),Pe=nm(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+Se+`
`+Pe)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(j===""||ae==="")&&(ye=!1);ye&&(I.diagnostics={runnable:q,programLog:J,vertexShader:{log:j,prefix:m},fragmentShader:{log:ae,prefix:p}})}s.deleteShader(w),s.deleteShader(C),D=new Nr(s,v),_=Qx(s,v)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Wx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=C,this}var u_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function d_(n,e,t,i,s,r,o){let a=new wo,c=new Du,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,I,z,V){let $=z.fog,J=V.geometry,j=_.isMeshStandardMaterial?z.environment:null,ae=(_.isMeshStandardMaterial?t:e).get(_.envMap||j),q=ae&&ae.mapping===Ho?ae.image.height:null,ye=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pe=Se!==void 0?Se.length:0,F=0;J.morphAttributes.position!==void 0&&(F=1),J.morphAttributes.normal!==void 0&&(F=2),J.morphAttributes.color!==void 0&&(F=3);let k,G,Q,L;if(ye){let bt=Li[ye];k=bt.vertexShader,G=bt.fragmentShader}else k=_.vertexShader,G=_.fragmentShader,c.update(_),Q=c.getVertexShaderID(_),L=c.getFragmentShaderID(_);let P=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),te=V.isInstancedMesh===!0,ne=V.isBatchedMesh===!0,ie=!!_.map,we=!!_.matcap,E=!!ae,Le=!!_.aoMap,Ae=!!_.lightMap,he=!!_.bumpMap,oe=!!_.normalMap,We=!!_.displacementMap,pe=!!_.emissiveMap,Be=!!_.metalnessMap,ft=!!_.roughnessMap,ht=_.anisotropy>0,A=_.clearcoat>0,x=_.dispersion>0,H=_.iridescence>0,K=_.sheen>0,re=_.transmission>0,Z=ht&&!!_.anisotropyMap,Ue=A&&!!_.clearcoatMap,xe=A&&!!_.clearcoatNormalMap,ze=A&&!!_.clearcoatRoughnessMap,He=H&&!!_.iridescenceMap,me=H&&!!_.iridescenceThicknessMap,Ce=K&&!!_.sheenColorMap,Je=K&&!!_.sheenRoughnessMap,Ge=!!_.specularMap,Me=!!_.specularColorMap,ot=!!_.specularIntensityMap,N=re&&!!_.transmissionMap,ge=re&&!!_.thicknessMap,_e=!!_.gradientMap,Ie=!!_.alphaMap,de=_.alphaTest>0,se=!!_.alphaHash,Ne=!!_.extensions,tt=Xn;_.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(tt=n.toneMapping);let It={shaderID:ye,shaderType:_.type,shaderName:_.name,vertexShader:k,fragmentShader:G,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:L,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ne,batchingColor:ne&&V._colorsTexture!==null,instancing:te,instancingColor:te&&V.instanceColor!==null,instancingMorph:te&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?n.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yi,alphaToCoverage:!!_.alphaToCoverage,map:ie,matcap:we,envMap:E,envMapMode:E&&ae.mapping,envMapCubeUVHeight:q,aoMap:Le,lightMap:Ae,bumpMap:he,normalMap:oe,displacementMap:d&&We,emissiveMap:pe,normalMapObjectSpace:oe&&_.normalMapType===Rp,normalMapTangentSpace:oe&&_.normalMapType===mu,metalnessMap:Be,roughnessMap:ft,anisotropy:ht,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:ze,dispersion:x,iridescence:H,iridescenceMap:He,iridescenceThicknessMap:me,sheen:K,sheenColorMap:Ce,sheenRoughnessMap:Je,specularMap:Ge,specularColorMap:Me,specularIntensityMap:ot,transmission:re,transmissionMap:N,thicknessMap:ge,gradientMap:_e,opaque:_.transparent===!1&&_.blending===Es&&_.alphaToCoverage===!1,alphaMap:Ie,alphaTest:de,alphaHash:se,combine:_.combine,mapUv:ie&&v(_.map.channel),aoMapUv:Le&&v(_.aoMap.channel),lightMapUv:Ae&&v(_.lightMap.channel),bumpMapUv:he&&v(_.bumpMap.channel),normalMapUv:oe&&v(_.normalMap.channel),displacementMapUv:We&&v(_.displacementMap.channel),emissiveMapUv:pe&&v(_.emissiveMap.channel),metalnessMapUv:Be&&v(_.metalnessMap.channel),roughnessMapUv:ft&&v(_.roughnessMap.channel),anisotropyMapUv:Z&&v(_.anisotropyMap.channel),clearcoatMapUv:Ue&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Je&&v(_.sheenRoughnessMap.channel),specularMapUv:Ge&&v(_.specularMap.channel),specularColorMapUv:Me&&v(_.specularColorMap.channel),specularIntensityMapUv:ot&&v(_.specularIntensityMap.channel),transmissionMapUv:N&&v(_.transmissionMap.channel),thicknessMapUv:ge&&v(_.thicknessMap.channel),alphaMapUv:Ie&&v(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(oe||ht),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ie||Ie),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:F,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:ie&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:pe&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ne&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&_.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(M(S,_),T(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function T(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let S=g[_.type],I;if(S){let z=Li[S];I=zs.clone(z.uniforms)}else I=_.uniforms;return I}function w(_,S){let I;for(let z=0,V=h.length;z<V;z++){let $=h[z];if($.cacheKey===S){I=$,++I.usedTimes;break}}return I===void 0&&(I=new h_(n,S,_,r),h.push(I)),I}function C(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function R(_){c.remove(_)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:D}}function f_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function am(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||p_),i.length>1&&i.sort(d||am),s.length>1&&s.sort(d||am)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new cm,n.set(i,[o])):s>=r.length?(o=new cm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function g_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ee};break;case"SpotLight":t={position:new U,direction:new U,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function v_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y_=0;function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function __(n){let e=new g_,t=v_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new at,o=new at;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,T=0,y=0,w=0,C=0,R=0;l.sort(x_);for(let _=0,S=l.length;_<S;_++){let I=l[_],z=I.color,V=I.intensity,$=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],V);R++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ae=I.shadow,q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=I.shadow.matrix,M++}i.directional[f]=j,f++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(z).multiplyScalar(V),j.distance=$,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[v]=j;let ae=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,ae.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[v]=ae.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=J,y++}v++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(z).multiplyScalar(V),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=j,m++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let ae=I.shadow,q=t.get(I);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,q.shadowCameraNear=ae.camera.near,q.shadowCameraFar=ae.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(V),j.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[p]=j,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==T||D.numSpotShadows!==y||D.numSpotMaps!==w||D.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=T,D.numSpotShadows=y,D.numSpotMaps=w,D.numLightProbes=R,i.version=y_++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let T=l[p];if(T.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function lm(n){let e=new __(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function b_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lm(n),e.set(s,[a])):r>=o.length?(a=new lm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`;function T_(n,e,t){let i=new Cr,s=new Ve,r=new Ve,o=new wt,a=new lc({depthPacking:Ap}),c=new hc,l={},h=t.maxTextureSize,u={[Xi]:dn,[dn]:Xi,[Wt]:Wt},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:S_,fragmentShader:M_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(C,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(_i),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=p!==Ii&&this.type===Ii,$=p===Ii&&this.type!==Ii;for(let J=0,j=C.length;J<j;J++){let ae=C[J],q=ae.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ye=q.getFrameExtents();if(s.multiply(ye),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,q.mapSize.y=r.y)),q.map===null||V===!0||$===!0){let Pe=this.type!==Ii?{minFilter:Nn,magFilter:Nn}:{};q.map!==null&&q.map.dispose(),q.map=new $t(s.x,s.y,Pe),q.map.texture.name=ae.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Se=q.getViewportCount();for(let Pe=0;Pe<Se;Pe++){let F=q.getViewport(Pe);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),z.viewport(o),q.updateMatrices(ae,Pe),i=q.getFrustum(),y(R,D,q.camera,ae,this.type)}q.isPointLightShadow!==!0&&this.type===Ii&&M(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,S,I)};function M(C,R){let D=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new $t(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,D,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,D,f,v,null)}function T(C,R,D,_){let S=null,I=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=S.uuid,V=R.uuid,$=l[z];$===void 0&&($={},l[z]=$);let J=$[V];J===void 0&&(J=S.clone(),$[V]=J,R.addEventListener("dispose",w)),S=J}if(S.visible=R.visible,S.wireframe=R.wireframe,_===Ii?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=D}return S}function y(C,R,D,_,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ii)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let V=e.update(C),$=C.material;if(Array.isArray($)){let J=V.groups;for(let j=0,ae=J.length;j<ae;j++){let q=J[j],ye=$[q.materialIndex];if(ye&&ye.visible){let Se=T(C,ye,_,S);C.onBeforeShadow(n,C,R,D,V,Se,q),n.renderBufferDirect(D,null,V,Se,C,q),C.onAfterShadow(n,C,R,D,V,Se,q)}}}else if($.visible){let J=T(C,$,_,S);C.onBeforeShadow(n,C,R,D,V,J,null),n.renderBufferDirect(D,null,V,J,C,null),C.onAfterShadow(n,C,R,D,V,J,null)}}let z=C.children;for(let V=0,$=z.length;V<$;V++)y(z[V],R,D,_,S)}function w(C){C.target.removeEventListener("dispose",w);for(let D in l){let _=l[D],S=C.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var w_={[wc]:Cc,[Ec]:Pc,[Ac]:Ic,[As]:Rc,[Cc]:wc,[Pc]:Ec,[Ic]:Ac,[Rc]:As};function C_(n,e){function t(){let N=!1,ge=new wt,_e=null,Ie=new wt(0,0,0,0);return{setMask:function(de){_e!==de&&!N&&(n.colorMask(de,de,de,de),_e=de)},setLocked:function(de){N=de},setClear:function(de,se,Ne,tt,It){It===!0&&(de*=tt,se*=tt,Ne*=tt),ge.set(de,se,Ne,tt),Ie.equals(ge)===!1&&(n.clearColor(de,se,Ne,tt),Ie.copy(ge))},reset:function(){N=!1,_e=null,Ie.set(-1,0,0,0)}}}function i(){let N=!1,ge=!1,_e=null,Ie=null,de=null;return{setReversed:function(se){if(ge!==se){let Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ge=se;let tt=de;de=null,this.setClear(tt)}},getReversed:function(){return ge},setTest:function(se){se?P(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(se){_e!==se&&!N&&(n.depthMask(se),_e=se)},setFunc:function(se){if(ge&&(se=w_[se]),Ie!==se){switch(se){case wc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Pc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=se}},setLocked:function(se){N=se},setClear:function(se){de!==se&&(ge&&(se=1-se),n.clearDepth(se),de=se)},reset:function(){N=!1,_e=null,Ie=null,de=null,ge=!1}}}function s(){let N=!1,ge=null,_e=null,Ie=null,de=null,se=null,Ne=null,tt=null,It=null;return{setTest:function(bt){N||(bt?P(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(bt){ge!==bt&&!N&&(n.stencilMask(bt),ge=bt)},setFunc:function(bt,zi,Ai){(_e!==bt||Ie!==zi||de!==Ai)&&(n.stencilFunc(bt,zi,Ai),_e=bt,Ie=zi,de=Ai)},setOp:function(bt,zi,Ai){(se!==bt||Ne!==zi||tt!==Ai)&&(n.stencilOp(bt,zi,Ai),se=bt,Ne=zi,tt=Ai)},setLocked:function(bt){N=bt},setClear:function(bt){It!==bt&&(n.clearStencil(bt),It=bt)},reset:function(){N=!1,ge=null,_e=null,Ie=null,de=null,se=null,Ne=null,tt=null,It=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,T=null,y=null,w=null,C=null,R=new Ee(0,0,0),D=0,_=!1,S=null,I=null,z=null,V=null,$=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=ae>=1):q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=ae>=2);let ye=null,Se={},Pe=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),k=new wt().fromArray(Pe),G=new wt().fromArray(F);function Q(N,ge,_e,Ie){let de=new Uint8Array(4),se=n.createTexture();n.bindTexture(N,se),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<_e;Ne++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ge+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return se}let L={};L[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(n.DEPTH_TEST),o.setFunc(As),he(!1),oe(nu),P(n.CULL_FACE),Le(_i);function P(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function W(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function te(N,ge){return u[N]!==ge?(n.bindFramebuffer(N,ge),u[N]=ge,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function ne(N,ge){let _e=f,Ie=!1;if(N){_e=d.get(ge),_e===void 0&&(_e=[],d.set(ge,_e));let de=N.textures;if(_e.length!==de.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ne=de.length;se<Ne;se++)_e[se]=n.COLOR_ATTACHMENT0+se;_e.length=de.length,Ie=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(_e)}function ie(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let we={[os]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[np]:n.FUNC_REVERSE_SUBTRACT};we[ip]=n.MIN,we[sp]=n.MAX;let E={[rp]:n.ZERO,[Tc]:n.ONE,[op]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[cp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[xr]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[fp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(N,ge,_e,Ie,de,se,Ne,tt,It,bt){if(N===_i){v===!0&&(W(n.BLEND),v=!1);return}if(v===!1&&(P(n.BLEND),v=!0),N!==Mc){if(N!==m||bt!==_){if((p!==os||y!==os)&&(n.blendEquation(n.FUNC_ADD),p=os,y=os),bt)switch(N){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,T=null,w=null,C=null,R.set(0,0,0),D=0,m=N,_=bt}return}de=de||ge,se=se||_e,Ne=Ne||Ie,(ge!==p||de!==y)&&(n.blendEquationSeparate(we[ge],we[de]),p=ge,y=de),(_e!==M||Ie!==T||se!==w||Ne!==C)&&(n.blendFuncSeparate(E[_e],E[Ie],E[se],E[Ne]),M=_e,T=Ie,w=se,C=Ne),(tt.equals(R)===!1||It!==D)&&(n.blendColor(tt.r,tt.g,tt.b,It),R.copy(tt),D=It),m=N,_=!1}function Ae(N,ge){N.side===Wt?W(n.CULL_FACE):P(n.CULL_FACE);let _e=N.side===dn;ge&&(_e=!_e),he(_e),N.blending===Es&&N.transparent===!1?Le(_i):Le(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ie=N.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function oe(N){N!==Qf?(P(n.CULL_FACE),N!==I&&(N===nu?n.cullFace(n.BACK):N===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),I=N}function We(N){N!==z&&(j&&n.lineWidth(N),z=N)}function pe(N,ge,_e){N?(P(n.POLYGON_OFFSET_FILL),(V!==ge||$!==_e)&&(n.polygonOffset(ge,_e),V=ge,$=_e)):W(n.POLYGON_OFFSET_FILL)}function Be(N){N?P(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function ft(N){N===void 0&&(N=n.TEXTURE0+J-1),ye!==N&&(n.activeTexture(N),ye=N)}function ht(N,ge,_e){_e===void 0&&(ye===null?_e=n.TEXTURE0+J-1:_e=ye);let Ie=Se[_e];Ie===void 0&&(Ie={type:void 0,texture:void 0},Se[_e]=Ie),(Ie.type!==N||Ie.texture!==ge)&&(ye!==_e&&(n.activeTexture(_e),ye=_e),n.bindTexture(N,ge||L[N]),Ie.type=N,Ie.texture=ge)}function A(){let N=Se[ye];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(N){k.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function Je(N){G.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),G.copy(N))}function Ge(N,ge){let _e=l.get(ge);_e===void 0&&(_e=new WeakMap,l.set(ge,_e));let Ie=_e.get(N);Ie===void 0&&(Ie=n.getUniformBlockIndex(ge,N.name),_e.set(N,Ie))}function Me(N,ge){let Ie=l.get(ge).get(N);c.get(ge)!==Ie&&(n.uniformBlockBinding(ge,Ie,N.__bindingPointIndex),c.set(ge,Ie))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ye=null,Se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,T=null,y=null,w=null,C=null,R=new Ee(0,0,0),D=0,_=!1,S=null,I=null,z=null,V=null,$=null,k.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:W,bindFramebuffer:te,drawBuffers:ne,useProgram:ie,setBlending:Le,setMaterial:Ae,setFlipSided:he,setCullFace:oe,setLineWidth:We,setPolygonOffset:pe,setScissorTest:Be,activeTexture:ft,bindTexture:ht,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:H,texImage2D:He,texImage3D:me,updateUBOMapping:Ge,uniformBlockBinding:Me,texStorage2D:xe,texStorage3D:ze,texSubImage2D:K,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ue,scissor:Ce,viewport:Je,reset:ot}}function E_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):Mo("canvas")}function v(A,x,H){let K=1,re=ht(A);if((re.width>H||re.height>H)&&(K=H/Math.max(re.width,re.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(K*re.width),Ue=Math.floor(K*re.height);u===void 0&&(u=g(Z,Ue));let xe=x?g(Z,Ue):u;return xe.width=Z,xe.height=Ue,xe.getContext("2d").drawImage(A,0,0,Z,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+Ue+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,x,H,K,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=x;if(x===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),x===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),x===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),x===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){let Ue=re?_o:gt.getTransfer(K);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Ue===Tt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(A,x){let H;return A?x===null||x===us||x===kr?H=n.DEPTH24_STENCIL8:x===ai?H=n.DEPTH32F_STENCIL8:x===Ir&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===us||x===kr?H=n.DEPTH_COMPONENT24:x===ai?H=n.DEPTH_COMPONENT32F:x===Ir&&(H=n.DEPTH_COMPONENT16),H}function w(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==vi?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){let x=A.target;x.removeEventListener("dispose",C),D(x),x.isVideoTexture&&h.delete(x)}function R(A){let x=A.target;x.removeEventListener("dispose",R),S(x)}function D(A){let x=i.get(A);if(x.__webglInit===void 0)return;let H=A.source,K=d.get(H);if(K){let re=K[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(A),Object.keys(K).length===0&&d.delete(H)}i.remove(A)}function _(A){let x=i.get(A);n.deleteTexture(x.__webglTexture);let H=A.source,K=d.get(H);delete K[x.__cacheKey],o.memory.textures--}function S(A){let x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let re=0;re<x.__webglFramebuffer[K].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[K][re]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=A.textures;for(let K=0,re=H.length;K<re;K++){let Z=i.get(H[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(A)}let I=0;function z(){I=0}function V(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function J(A,x){let H=i.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,A,x);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+x)}function j(A,x){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){L(H,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+x)}function ae(A,x){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){L(H,A,x);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+x)}function q(A,x){let H=i.get(A);if(A.version>0&&H.__version!==A.version){P(H,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+x)}let ye={[_r]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},Se={[Nn]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[Go]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[Fc]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},Pe={[Pp]:n.NEVER,[Up]:n.ALWAYS,[Ip]:n.LESS,[gu]:n.LEQUAL,[kp]:n.EQUAL,[Fp]:n.GEQUAL,[Lp]:n.GREATER,[Dp]:n.NOTEQUAL};function F(A,x){if(x.type===ai&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===vi||x.magFilter===Fc||x.magFilter===Go||x.magFilter===ki||x.minFilter===vi||x.minFilter===Fc||x.minFilter===Go||x.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ye[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ye[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ye[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Se[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Se[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nn||x.minFilter!==Go&&x.minFilter!==ki||x.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function k(A,x){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));let K=x.source,re=d.get(K);re===void 0&&(re={},d.set(K,re));let Z=$(x);if(Z!==A.__cacheKey){re[Z]===void 0&&(re[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[Z].usedTimes++;let Ue=re[A.__cacheKey];Ue!==void 0&&(re[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(x)),A.__cacheKey=Z,A.__webglTexture=re[Z].texture}return H}function G(A,x,H){return Math.floor(Math.floor(A/H)/x)}function Q(A,x,H,K){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,H,K,x.data);else{Z.sort((me,Ce)=>me.start-Ce.start);let Ue=0;for(let me=1;me<Z.length;me++){let Ce=Z[Ue],Je=Z[me],Ge=Ce.start+Ce.count,Me=G(Je.start,x.width,4),ot=G(Ce.start,x.width,4);Je.start<=Ge+1&&Me===ot&&G(Je.start+Je.count-1,x.width,4)===Me?Ce.count=Math.max(Ce.count,Je.start+Je.count-Ce.start):(++Ue,Z[Ue]=Je)}Z.length=Ue+1;let xe=n.getParameter(n.UNPACK_ROW_LENGTH),ze=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let me=0,Ce=Z.length;me<Ce;me++){let Je=Z[me],Ge=Math.floor(Je.start/4),Me=Math.ceil(Je.count/4),ot=Ge%x.width,N=Math.floor(Ge/x.width),ge=Me,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ot,N,ge,_e,H,K,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function L(A,x,H){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);let re=k(A,x),Z=x.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+H);let Ue=i.get(Z);if(Z.version!==Ue.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let xe=gt.getPrimaries(gt.workingColorSpace),ze=x.colorSpace===bi?null:gt.getPrimaries(x.colorSpace),He=x.colorSpace===bi||xe===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let me=v(x.image,!1,s.maxTextureSize);me=ft(x,me);let Ce=r.convert(x.format,x.colorSpace),Je=r.convert(x.type),Ge=T(x.internalFormat,Ce,Je,x.colorSpace,x.isVideoTexture);F(K,x);let Me,ot=x.mipmaps,N=x.isVideoTexture!==!0,ge=Ue.__version===void 0||re===!0,_e=Z.dataReady,Ie=w(x,me);if(x.isDepthTexture)Ge=y(x.format===Lr,x.type),ge&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ge,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ce,Je,null));else if(x.isDataTexture)if(ot.length>0){N&&ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Ge,ot[0].width,ot[0].height);for(let de=0,se=ot.length;de<se;de++)Me=ot[de],N?_e&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Me.width,Me.height,Ce,Je,Me.data):t.texImage2D(n.TEXTURE_2D,de,Ge,Me.width,Me.height,0,Ce,Je,Me.data);x.generateMipmaps=!1}else N?(ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Ge,me.width,me.height),_e&&Q(x,me,Ce,Je)):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ce,Je,me.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ge,ot[0].width,ot[0].height,me.depth);for(let de=0,se=ot.length;de<se;de++)if(Me=ot[de],x.format!==jn)if(Ce!==null)if(N){if(_e)if(x.layerUpdates.size>0){let Ne=Mu(Me.width,Me.height,x.format,x.type);for(let tt of x.layerUpdates){let It=Me.data.subarray(tt*Ne/Me.data.BYTES_PER_ELEMENT,(tt+1)*Ne/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,tt,Me.width,Me.height,1,Ce,It)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,me.depth,Ce,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Ge,Me.width,Me.height,me.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,me.depth,Ce,Je,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Ge,Me.width,Me.height,me.depth,0,Ce,Je,Me.data)}else{N&&ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Ge,ot[0].width,ot[0].height);for(let de=0,se=ot.length;de<se;de++)Me=ot[de],x.format!==jn?Ce!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Me.width,Me.height,Ce,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_e&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Me.width,Me.height,Ce,Je,Me.data):t.texImage2D(n.TEXTURE_2D,de,Ge,Me.width,Me.height,0,Ce,Je,Me.data)}else if(x.isDataArrayTexture)if(N){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ge,me.width,me.height,me.depth),_e)if(x.layerUpdates.size>0){let de=Mu(me.width,me.height,x.format,x.type);for(let se of x.layerUpdates){let Ne=me.data.subarray(se*de/me.data.BYTES_PER_ELEMENT,(se+1)*de/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,me.width,me.height,1,Ce,Je,Ne)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,Je,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,Ce,Je,me.data);else if(x.isData3DTexture)N?(ge&&t.texStorage3D(n.TEXTURE_3D,Ie,Ge,me.width,me.height,me.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,Je,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,Ce,Je,me.data);else if(x.isFramebufferTexture){if(ge)if(N)t.texStorage2D(n.TEXTURE_2D,Ie,Ge,me.width,me.height);else{let de=me.width,se=me.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Ge,de,se,0,Ce,Je,null),de>>=1,se>>=1}}else if(ot.length>0){if(N&&ge){let de=ht(ot[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Ge,de.width,de.height)}for(let de=0,se=ot.length;de<se;de++)Me=ot[de],N?_e&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ce,Je,Me):t.texImage2D(n.TEXTURE_2D,de,Ge,Ce,Je,Me);x.generateMipmaps=!1}else if(N){if(ge){let de=ht(me);t.texStorage2D(n.TEXTURE_2D,Ie,Ge,de.width,de.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Je,me)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Ce,Je,me);m(x)&&p(K),Ue.__version=Z.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function P(A,x,H){if(x.image.length!==6)return;let K=k(A,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let Z=i.get(re);if(re.version!==Z.__version||K===!0){t.activeTexture(n.TEXTURE0+H);let Ue=gt.getPrimaries(gt.workingColorSpace),xe=x.colorSpace===bi?null:gt.getPrimaries(x.colorSpace),ze=x.colorSpace===bi||Ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let He=x.isCompressedTexture||x.image[0].isCompressedTexture,me=x.image[0]&&x.image[0].isDataTexture,Ce=[];for(let se=0;se<6;se++)!He&&!me?Ce[se]=v(x.image[se],!0,s.maxCubemapSize):Ce[se]=me?x.image[se].image:x.image[se],Ce[se]=ft(x,Ce[se]);let Je=Ce[0],Ge=r.convert(x.format,x.colorSpace),Me=r.convert(x.type),ot=T(x.internalFormat,Ge,Me,x.colorSpace),N=x.isVideoTexture!==!0,ge=Z.__version===void 0||K===!0,_e=re.dataReady,Ie=w(x,Je);F(n.TEXTURE_CUBE_MAP,x);let de;if(He){N&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ot,Je.width,Je.height);for(let se=0;se<6;se++){de=Ce[se].mipmaps;for(let Ne=0;Ne<de.length;Ne++){let tt=de[Ne];x.format!==jn?Ge!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,tt.width,tt.height,Ge,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,ot,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,tt.width,tt.height,Ge,Me,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,ot,tt.width,tt.height,0,Ge,Me,tt.data)}}}else{if(de=x.mipmaps,N&&ge){de.length>0&&Ie++;let se=ht(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ot,se.width,se.height)}for(let se=0;se<6;se++)if(me){N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ce[se].width,Ce[se].height,Ge,Me,Ce[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Ce[se].width,Ce[se].height,0,Ge,Me,Ce[se].data);for(let Ne=0;Ne<de.length;Ne++){let It=de[Ne].image[se].image;N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,It.width,It.height,Ge,Me,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,ot,It.width,It.height,0,Ge,Me,It.data)}}else{N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge,Me,Ce[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Ge,Me,Ce[se]);for(let Ne=0;Ne<de.length;Ne++){let tt=de[Ne];N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,Ge,Me,tt.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,ot,Ge,Me,tt.image[se])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),Z.__version=re.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function W(A,x,H,K,re,Z){let Ue=r.convert(H.format,H.colorSpace),xe=r.convert(H.type),ze=T(H.internalFormat,Ue,xe,H.colorSpace),He=i.get(x),me=i.get(H);if(me.__renderTarget=x,!He.__hasExternalTextures){let Ce=Math.max(1,x.width>>Z),Je=Math.max(1,x.height>>Z);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,ze,Ce,Je,x.depth,0,Ue,xe,null):t.texImage2D(re,Z,ze,Ce,Je,0,Ue,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,re,me.__webglTexture,0,We(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,re,me.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(A,x,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){let K=x.depthTexture,re=K&&K.isDepthTexture?K.type:null,Z=y(x.stencilBuffer,re),Ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=We(x);pe(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Z,x.width,x.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Z,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Z,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,A)}else{let K=x.textures;for(let re=0;re<K.length;re++){let Z=K[re],Ue=r.convert(Z.format,Z.colorSpace),xe=r.convert(Z.type),ze=T(Z.internalFormat,Ue,xe,Z.colorSpace),He=We(x);H&&pe(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,ze,x.width,x.height):pe(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,ze,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ze,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let re=K.__webglTexture,Z=We(x);if(x.depthTexture.format===br)pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===Lr)pe(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ie(A){let x=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",re)};K.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?ne(x.__webglFramebuffer[0],A):ne(x.__webglFramebuffer,A)}else if(H){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),te(x.__webglDepthbuffer[K],A,!1);else{let re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),te(x.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(A,x,H){let K=i.get(A);x!==void 0&&W(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ie(A)}function E(A){let x=A.texture,H=i.get(A),K=i.get(x);A.addEventListener("dispose",R);let re=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[xe]=[];for(let ze=0;ze<x.mipmaps.length;ze++)H.__webglFramebuffer[xe][ze]=n.createFramebuffer()}else H.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let xe=0;xe<x.mipmaps.length;xe++)H.__webglFramebuffer[xe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let xe=0,ze=re.length;xe<ze;xe++){let He=i.get(re[xe]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&pe(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xe=0;xe<re.length;xe++){let ze=re[xe];H.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[xe]);let He=r.convert(ze.format,ze.colorSpace),me=r.convert(ze.type),Ce=T(ze.internalFormat,He,me,ze.colorSpace,A.isXRRenderTarget===!0),Je=We(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,H.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),te(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),F(n.TEXTURE_CUBE_MAP,x);for(let xe=0;xe<6;xe++)if(x.mipmaps&&x.mipmaps.length>0)for(let ze=0;ze<x.mipmaps.length;ze++)W(H.__webglFramebuffer[xe][ze],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze);else W(H.__webglFramebuffer[xe],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,ze=re.length;xe<ze;xe++){let He=re[xe],me=i.get(He),Ce=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ce=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,me.__webglTexture),F(Ce,He),W(H.__webglFramebuffer,A,He,n.COLOR_ATTACHMENT0+xe,Ce,0),m(He)&&p(Ce)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,K.__webglTexture),F(xe,x),x.mipmaps&&x.mipmaps.length>0)for(let ze=0;ze<x.mipmaps.length;ze++)W(H.__webglFramebuffer[ze],A,x,n.COLOR_ATTACHMENT0,xe,ze);else W(H.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,xe,0);m(x)&&p(xe),t.unbindTexture()}A.depthBuffer&&ie(A)}function Le(A){let x=A.textures;for(let H=0,K=x.length;H<K;H++){let re=x[H];if(m(re)){let Z=M(A),Ue=i.get(re).__webglTexture;t.bindTexture(Z,Ue),p(Z),t.unbindTexture()}}}let Ae=[],he=[];function oe(A){if(A.samples>0){if(pe(A)===!1){let x=A.textures,H=A.width,K=A.height,re=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(A),xe=x.length>1;if(xe)for(let He=0;He<x.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let ze=A.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let He=0;He<x.length;He++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[He]);let me=i.get(x[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,re,n.NEAREST),c===!0&&(Ae.length=0,he.length=0,Ae.push(n.COLOR_ATTACHMENT0+He),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ae.push(Z),he.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,he)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let He=0;He<x.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[He]);let me=i.get(x[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function We(A){return Math.min(s.maxSamples,A.samples)}function pe(A){let x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(A){let x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function ft(A,x){let H=A.colorSpace,K=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==yi&&H!==bi&&(gt.getTransfer(H)===Tt?(K!==jn||re!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=q,this.rebindTextures=we,this.setupRenderTarget=E,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=W,this.useMultisampledRTT=pe}function A_(n,e){function t(i,s=bi){let r,o=gt.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===lu)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===fu)return n.RGB;if(i===jn)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===pu)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===Wo||i===qo||i===$o||i===Xo)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Wc||i===qc||i===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===Yc||i===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===Yc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kc||i===Jc||i===Zc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new St({vertexShader:R_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Uu,p={},M=t.getContextAttributes(),T=null,y=null,w=[],C=[],R=new Ve,D=null,_=new ln;_.viewport=new wt;let S=new ln;S.viewport=new wt;let I=[_,S],z=new bc,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let P=w[L];return P===void 0&&(P=new Tr,w[L]=P),P.getTargetRaySpace()},this.getControllerGrip=function(L){let P=w[L];return P===void 0&&(P=new Tr,w[L]=P),P.getGripSpace()},this.getHand=function(L){let P=w[L];return P===void 0&&(P=new Tr,w[L]=P),P.getHandSpace()};function J(L){let P=C.indexOf(L.inputSource);if(P===-1)return;let W=w[P];W!==void 0&&(W.update(L.inputSource,L.frame,l||o),W.dispatchEvent({type:L.type,data:L.inputSource}))}function j(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ae);for(let L=0;L<w.length;L++){let P=C[L];P!==null&&(C[L]=null,w[L].disconnect(P))}V=null,$=null,m.reset();for(let L in p)delete p[L];e.setRenderTarget(T),f=null,d=null,u=null,s=null,y=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,te=null,ne=null;M.depth&&(ne=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=M.stencil?Lr:br,te=M.stencil?kr:us);let ie={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $t(d.textureWidth,d.textureHeight,{format:jn,type:Yn,depthTexture:new Fo(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $t(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(L){for(let P=0;P<L.removed.length;P++){let W=L.removed[P],te=C.indexOf(W);te>=0&&(C[te]=null,w[te].disconnect(W))}for(let P=0;P<L.added.length;P++){let W=L.added[P],te=C.indexOf(W);if(te===-1){for(let ie=0;ie<w.length;ie++)if(ie>=C.length){C.push(W),te=ie;break}else if(C[ie]===null){C[ie]=W,te=ie;break}if(te===-1)break}let ne=w[te];ne&&ne.connect(W)}}let q=new U,ye=new U;function Se(L,P,W){q.setFromMatrixPosition(P.matrixWorld),ye.setFromMatrixPosition(W.matrixWorld);let te=q.distanceTo(ye),ne=P.projectionMatrix.elements,ie=W.projectionMatrix.elements,we=ne[14]/(ne[10]-1),E=ne[14]/(ne[10]+1),Le=(ne[9]+1)/ne[5],Ae=(ne[9]-1)/ne[5],he=(ne[8]-1)/ne[0],oe=(ie[8]+1)/ie[0],We=we*he,pe=we*oe,Be=te/(-he+oe),ft=Be*-he;if(P.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ft),L.translateZ(Be),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ne[10]===-1)L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let ht=we+Be,A=E+Be,x=We-ft,H=pe+(te-ft),K=Le*E/A*ht,re=Ae*E/A*ht;L.projectionMatrix.makePerspective(x,H,K,re,ht,A),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function Pe(L,P){P===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(P.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let P=L.near,W=L.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(W=m.depthFar)),z.near=S.near=_.near=P,z.far=S.far=_.far=W,(V!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,$=z.far),z.layers.mask=L.layers.mask|6,_.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let te=L.parent,ne=z.cameras;Pe(z,te);for(let ie=0;ie<ne.length;ie++)Pe(ne[ie],te);ne.length===2?Se(z,_,S):z.projectionMatrix.copy(_.projectionMatrix),F(L,z,te)};function F(L,P,W){W===null?L.matrix.copy(P.matrixWorld):(L.matrix.copy(W.matrixWorld),L.matrix.invert(),L.matrix.multiply(P.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=So*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(L){return p[L]};let k=null;function G(L,P){if(h=P.getViewerPose(l||o),g=P,h!==null){let W=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let te=!1;W.length!==z.cameras.length&&(z.cameras.length=0,te=!0);for(let E=0;E<W.length;E++){let Le=W[E],Ae=null;if(f!==null)Ae=f.getViewport(Le);else{let oe=u.getViewSubImage(d,Le);Ae=oe.viewport,E===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let he=I[E];he===void 0&&(he=new ln,he.layers.enable(E),he.viewport=new wt,I[E]=he),he.matrix.fromArray(Le.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Le.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),E===0&&(z.matrix.copy(he.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),te===!0&&z.cameras.push(he)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let E=u.getDepthInformation(W[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let E=0;E<W.length;E++){let Le=W[E].camera;if(Le){let Ae=p[Le];Ae||(Ae=new Uo,p[Le]=Ae);let he=u.getCameraImage(Le);Ae.sourceTexture=he}}}}for(let W=0;W<w.length;W++){let te=C[W],ne=w[W];te!==null&&ne!==void 0&&ne.update(te,P,l||o)}k&&k(L,P),P.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:P}),g=null}let Q=new hm;Q.setAnimationLoop(G),this.setAnimationLoop=function(L){k=L},this.dispose=function(){}}},Hs=new un,I_=new at;function k_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_u(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,y=M.envMapRotation;T&&(m.envMap.value=T,Hs.copy(y),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(Hs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function L_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let y=T.program;i.uniformBlockBinding(M,y)}function l(M,T){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let w=T.program;i.updateUBOMapping(M,w);let C=e.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function h(M){let T=u();M.__bindingPointIndex=T;let y=n.createBuffer(),w=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let T=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,R=y.length;C<R;C++){let D=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,S=D.length;_<S;_++){let I=D[_];if(f(I,C,_,w)===!0){let z=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],$=0;for(let J=0;J<V.length;J++){let j=V[J],ae=v(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,z+$,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,$),$+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,y,w){let C=M.value,R=T+"_"+y;if(w[R]===void 0)return typeof C=="number"||typeof C=="boolean"?w[R]=C:w[R]=C.clone(),!0;{let D=w[R];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return w[R]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(M){let T=M.uniforms,y=0,w=16;for(let R=0,D=T.length;R<D;R++){let _=Array.isArray(T[R])?T[R]:[T[R]];for(let S=0,I=_.length;S<I;S++){let z=_[S],V=Array.isArray(z.value)?z.value:[z.value];for(let $=0,J=V.length;$<J;$++){let j=V[$],ae=v(j),q=y%w,ye=q%ae.boundary,Se=q+ye;y+=ye,Se!==0&&w-Se<ae.storage&&(y+=w-Se),z.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ae.storage}}}let C=y%w;return C>0&&(y+=w-C),M.__size=y,M.__cache={},this}function v(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){let T=M.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var _l=class{constructor(e={}){let{canvas:t=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Qt;let C=0,R=0,D=null,_=-1,S=null,I=new wt,z=new wt,V=null,$=new Ee(0),J=0,j=t.width,ae=t.height,q=1,ye=null,Se=null,Pe=new wt(0,0,j,ae),F=new wt(0,0,j,ae),k=!1,G=new Cr,Q=!1,L=!1,P=new at,W=new U,te=new wt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function we(){return D===null?q:1}let E=i;function Le(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",de,!1),E===null){let O="webgl2";if(E=Le(O,b),E===null)throw Le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ae,he,oe,We,pe,Be,ft,ht,A,x,H,K,re,Z,Ue,xe,ze,He,me,Ce,Je,Ge,Me,ot;function N(){Ae=new Jy(E),Ae.init(),Ge=new A_(E,Ae),he=new Wy(E,Ae,e,Ge),oe=new C_(E,Ae),he.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),We=new ex(E),pe=new f_,Be=new E_(E,Ae,oe,pe,he,Ge,We),ft=new $y(y),ht=new Ky(y),A=new og(E),Me=new Hy(E,A),x=new Zy(E,A,We,Me),H=new nx(E,x,A,We),me=new tx(E,he,Be),xe=new qy(pe),K=new d_(y,ft,ht,Ae,he,Me,xe),re=new k_(y,pe),Z=new m_,Ue=new b_(Ae),He=new Vy(y,ft,ht,oe,H,f,c),ze=new T_(y,H,he),ot=new L_(E,We,he,oe),Ce=new Gy(E,Ae,We),Je=new Qy(E,Ae,We),We.programs=K.programs,y.capabilities=he,y.extensions=Ae,y.properties=pe,y.renderLists=Z,y.shadowMap=ze,y.state=oe,y.info=We}N();let ge=new Nu(y,E);this.xr=ge,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let b=Ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(j,ae,!1))},this.getSize=function(b){return b.set(j,ae)},this.setSize=function(b,O,X=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,ae=O,t.width=Math.floor(b*q),t.height=Math.floor(O*q),X===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(j*q,ae*q).floor()},this.setDrawingBufferSize=function(b,O,X){j=b,ae=O,q=X,t.width=Math.floor(b*X),t.height=Math.floor(O*X),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Pe)},this.setViewport=function(b,O,X,Y){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,O,X,Y),oe.viewport(I.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(F)},this.setScissor=function(b,O,X,Y){b.isVector4?F.set(b.x,b.y,b.z,b.w):F.set(b,O,X,Y),oe.scissor(z.copy(F).multiplyScalar(q).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(b){oe.setScissorTest(k=b)},this.setOpaqueSort=function(b){ye=b},this.setTransparentSort=function(b){Se=b},this.getClearColor=function(b){return b.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,X=!0){let Y=0;if(b){let B=!1;if(D!==null){let fe=D.texture.format;B=fe===Hc||fe===Vc||fe===zc}if(B){let fe=D.texture.type,Te=fe===Yn||fe===us||fe===Ir||fe===kr||fe===Nc||fe===Oc,De=He.getClearColor(),Re=He.getClearAlpha(),Ke=De.r,Ze=De.g,qe=De.b;Te?(g[0]=Ke,g[1]=Ze,g[2]=qe,g[3]=Re,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=Ke,v[1]=Ze,v[2]=qe,v[3]=Re,E.clearBufferiv(E.COLOR,0,v))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT),X&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",de,!1),He.dispose(),Z.dispose(),Ue.dispose(),pe.dispose(),ft.dispose(),ht.dispose(),H.dispose(),Me.dispose(),ot.dispose(),K.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ai),ge.removeEventListener("sessionend",ff),_s.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=We.autoReset,O=ze.enabled,X=ze.autoUpdate,Y=ze.needsUpdate,B=ze.type;N(),We.autoReset=b,ze.enabled=O,ze.autoUpdate=X,ze.needsUpdate=Y,ze.type=B}function de(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let O=b.target;O.removeEventListener("dispose",se),Ne(O)}function Ne(b){tt(b),pe.remove(b)}function tt(b){let O=pe.get(b).programs;O!==void 0&&(O.forEach(function(X){K.releaseProgram(X)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,Y,B,fe){O===null&&(O=ne);let Te=B.isMesh&&B.matrixWorld.determinant()<0,De=h0(b,O,X,Y,B);oe.setMaterial(Y,Te);let Re=X.index,Ke=1;if(Y.wireframe===!0){if(Re=x.getWireframeAttribute(X),Re===void 0)return;Ke=2}let Ze=X.drawRange,qe=X.attributes.position,ut=Ze.start*Ke,Et=(Ze.start+Ze.count)*Ke;fe!==null&&(ut=Math.max(ut,fe.start*Ke),Et=Math.min(Et,(fe.start+fe.count)*Ke)),Re!==null?(ut=Math.max(ut,0),Et=Math.min(Et,Re.count)):qe!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,qe.count));let Ht=Et-ut;if(Ht<0||Ht===1/0)return;Me.setup(B,Y,De,X,Re);let Lt,At=Ce;if(Re!==null&&(Lt=A.get(Re),At=Je,At.setIndex(Lt)),B.isMesh)Y.wireframe===!0?(oe.setLineWidth(Y.wireframeLinewidth*we()),At.setMode(E.LINES)):At.setMode(E.TRIANGLES);else if(B.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),oe.setLineWidth(Xe*we()),B.isLineSegments?At.setMode(E.LINES):B.isLineLoop?At.setMode(E.LINE_LOOP):At.setMode(E.LINE_STRIP)}else B.isPoints?At.setMode(E.POINTS):B.isSprite&&At.setMode(E.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))At.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Xe=B._multiDrawStarts,Ot=B._multiDrawCounts,yt=B._multiDrawCount,zn=Re?A.get(Re).bytesPerElement:1,sr=pe.get(Y).currentProgram.getUniforms();for(let Vn=0;Vn<yt;Vn++)sr.setValue(E,"_gl_DrawID",Vn),At.render(Xe[Vn]/zn,Ot[Vn])}else if(B.isInstancedMesh)At.renderInstances(ut,Ht,B.count);else if(X.isInstancedBufferGeometry){let Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ot=Math.min(X.instanceCount,Xe);At.renderInstances(ut,Ht,Ot)}else At.render(ut,Ht)};function It(b,O,X){b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,Ma(b,O,X),b.side=Xi,b.needsUpdate=!0,Ma(b,O,X),b.side=Wt):Ma(b,O,X)}this.compile=function(b,O,X=null){X===null&&(X=b),p=Ue.get(X),p.init(O),T.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==X&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let fe=B.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let De=fe[Te];It(De,X,B),Y.add(De)}else It(fe,X,B),Y.add(fe)}),p=T.pop(),Y},this.compileAsync=function(b,O,X=null){let Y=this.compile(b,O,X);return new Promise(B=>{function fe(){if(Y.forEach(function(Te){pe.get(Te).currentProgram.isReady()&&Y.delete(Te)}),Y.size===0){B(b);return}setTimeout(fe,10)}Ae.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let bt=null;function zi(b){bt&&bt(b)}function Ai(){_s.stop()}function ff(){_s.start()}let _s=new hm;_s.setAnimationLoop(zi),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(b){bt=b,ge.setAnimationLoop(b),b===null?_s.stop():_s.start()},ge.addEventListener("sessionstart",Ai),ge.addEventListener("sessionend",ff),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(O),O=ge.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,O,D),p=Ue.get(b,T.length),p.init(O),T.push(p),P.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G.setFromProjectionMatrix(P,gi,O.reversedDepth),L=this.localClippingEnabled,Q=xe.init(this.clippingPlanes,L),m=Z.get(b,M.length),m.init(),M.push(m),ge.enabled===!0&&ge.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&gh(fe,O,-1/0,y.sortObjects)}gh(b,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ye,Se),ie=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ie&&He.addToRenderList(m,b),this.info.render.frame++,Q===!0&&xe.beginShadows();let X=p.state.shadowsArray;ze.render(X,b,O),Q===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let fe=O.cameras;if(B.length>0)for(let Te=0,De=fe.length;Te<De;Te++){let Re=fe[Te];mf(Y,B,b,Re)}ie&&He.render(b);for(let Te=0,De=fe.length;Te<De;Te++){let Re=fe[Te];pf(m,b,Re,Re.viewport)}}else B.length>0&&mf(Y,B,b,O),ie&&He.render(b),pf(m,b,O);D!==null&&R===0&&(Be.updateMultisampleRenderTarget(D),Be.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(y,b,O),Me.resetDefaultState(),_=-1,S=null,T.pop(),T.length>0?(p=T[T.length-1],Q===!0&&xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function gh(b,O,X,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){Y&&te.setFromMatrixPosition(b.matrixWorld).applyMatrix4(P);let Te=H.update(b),De=b.material;De.visible&&m.push(b,Te,De,X,te.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){let Te=H.update(b),De=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),te.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),te.copy(Te.boundingSphere.center)),te.applyMatrix4(b.matrixWorld).applyMatrix4(P)),Array.isArray(De)){let Re=Te.groups;for(let Ke=0,Ze=Re.length;Ke<Ze;Ke++){let qe=Re[Ke],ut=De[qe.materialIndex];ut&&ut.visible&&m.push(b,Te,ut,X,te.z,qe)}}else De.visible&&m.push(b,Te,De,X,te.z,null)}}let fe=b.children;for(let Te=0,De=fe.length;Te<De;Te++)gh(fe[Te],O,X,Y)}function pf(b,O,X,Y){let B=b.opaque,fe=b.transmissive,Te=b.transparent;p.setupLightsView(X),Q===!0&&xe.setGlobalState(y.clippingPlanes,X),Y&&oe.viewport(I.copy(Y)),B.length>0&&Sa(B,O,X),fe.length>0&&Sa(fe,O,X),Te.length>0&&Sa(Te,O,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function mf(b,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new $t(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Pn:Yn,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[Y.id],Te=Y.viewport||I;fe.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Re=y.getActiveCubeFace(),Ke=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor($),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),ie&&He.render(X);let Ze=y.toneMapping;y.toneMapping=Xn;let qe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Q===!0&&xe.setGlobalState(y.clippingPlanes,Y),Sa(b,X,Y),Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,Ht=O.length;Et<Ht;Et++){let Lt=O[Et],At=Lt.object,Xe=Lt.geometry,Ot=Lt.material,yt=Lt.group;if(Ot.side===Wt&&At.layers.test(Y.layers)){let zn=Ot.side;Ot.side=dn,Ot.needsUpdate=!0,gf(At,X,Y,Xe,Ot,yt),Ot.side=zn,Ot.needsUpdate=!0,ut=!0}}ut===!0&&(Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe))}y.setRenderTarget(De,Re,Ke),y.setClearColor($,J),qe!==void 0&&(Y.viewport=qe),y.toneMapping=Ze}function Sa(b,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,fe=b.length;B<fe;B++){let Te=b[B],De=Te.object,Re=Te.geometry,Ke=Te.group,Ze=Te.material;Ze.allowOverride===!0&&Y!==null&&(Ze=Y),De.layers.test(X.layers)&&gf(De,O,X,Re,Ze,Ke)}}function gf(b,O,X,Y,B,fe){b.onBeforeRender(y,O,X,Y,B,fe),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(y,O,X,Y,b,fe),B.transparent===!0&&B.side===Wt&&B.forceSinglePass===!1?(B.side=dn,B.needsUpdate=!0,y.renderBufferDirect(X,O,Y,B,b,fe),B.side=Xi,B.needsUpdate=!0,y.renderBufferDirect(X,O,Y,B,b,fe),B.side=Wt):y.renderBufferDirect(X,O,Y,B,b,fe),b.onAfterRender(y,O,X,Y,B,fe)}function Ma(b,O,X){O.isScene!==!0&&(O=ne);let Y=pe.get(b),B=p.state.lights,fe=p.state.shadowsArray,Te=B.state.version,De=K.getParameters(b,B.state,fe,O,X),Re=K.getProgramCacheKey(De),Ke=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?ht:ft).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",se),Ke=new Map,Y.programs=Ke);let Ze=Ke.get(Re);if(Ze!==void 0){if(Y.currentProgram===Ze&&Y.lightsStateVersion===Te)return yf(b,De),Ze}else De.uniforms=K.getUniforms(b),b.onBeforeCompile(De,y),Ze=K.acquireProgram(De,Re),Ke.set(Re,Ze),Y.uniforms=De.uniforms;let qe=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(qe.clippingPlanes=xe.uniform),yf(b,De),Y.needsLights=d0(b),Y.lightsStateVersion=Te,Y.needsLights&&(qe.ambientLightColor.value=B.state.ambient,qe.lightProbe.value=B.state.probe,qe.directionalLights.value=B.state.directional,qe.directionalLightShadows.value=B.state.directionalShadow,qe.spotLights.value=B.state.spot,qe.spotLightShadows.value=B.state.spotShadow,qe.rectAreaLights.value=B.state.rectArea,qe.ltc_1.value=B.state.rectAreaLTC1,qe.ltc_2.value=B.state.rectAreaLTC2,qe.pointLights.value=B.state.point,qe.pointLightShadows.value=B.state.pointShadow,qe.hemisphereLights.value=B.state.hemi,qe.directionalShadowMap.value=B.state.directionalShadowMap,qe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,qe.spotShadowMap.value=B.state.spotShadowMap,qe.spotLightMatrix.value=B.state.spotLightMatrix,qe.spotLightMap.value=B.state.spotLightMap,qe.pointShadowMap.value=B.state.pointShadowMap,qe.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Ze,Y.uniformsList=null,Ze}function vf(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Nr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function yf(b,O){let X=pe.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function h0(b,O,X,Y,B){O.isScene!==!0&&(O=ne),Be.resetTextureUnits();let fe=O.fog,Te=Y.isMeshStandardMaterial?O.environment:null,De=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yi,Re=(Y.isMeshStandardMaterial?ht:ft).get(Y.envMap||Te),Ke=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ze=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color,Ht=Xn;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=Lt!==void 0?Lt.length:0,Xe=pe.get(Y),Ot=p.state.lights;if(Q===!0&&(L===!0||b!==S)){let An=b===S&&Y.id===_;xe.setState(Y,b,An)}let yt=!1;Y.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ot.state.version||Xe.outputColorSpace!==De||B.isBatchedMesh&&Xe.batching===!1||!B.isBatchedMesh&&Xe.batching===!0||B.isBatchedMesh&&Xe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Xe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Xe.instancing===!1||!B.isInstancedMesh&&Xe.instancing===!0||B.isSkinnedMesh&&Xe.skinning===!1||!B.isSkinnedMesh&&Xe.skinning===!0||B.isInstancedMesh&&Xe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Xe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Xe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Xe.instancingMorph===!1&&B.morphTexture!==null||Xe.envMap!==Re||Y.fog===!0&&Xe.fog!==fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==xe.numPlanes||Xe.numIntersection!==xe.numIntersection)||Xe.vertexAlphas!==Ke||Xe.vertexTangents!==Ze||Xe.morphTargets!==qe||Xe.morphNormals!==ut||Xe.morphColors!==Et||Xe.toneMapping!==Ht||Xe.morphTargetsCount!==At)&&(yt=!0):(yt=!0,Xe.__version=Y.version);let zn=Xe.currentProgram;yt===!0&&(zn=Ma(Y,O,B));let sr=!1,Vn=!1,co=!1,Bt=zn.getUniforms(),ei=Xe.uniforms;if(oe.useProgram(zn.program)&&(sr=!0,Vn=!0,co=!0),Y.id!==_&&(_=Y.id,Vn=!0),sr||S!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Bt.setValue(E,"projectionMatrix",b.projectionMatrix),Bt.setValue(E,"viewMatrix",b.matrixWorldInverse);let Fn=Bt.map.cameraPosition;Fn!==void 0&&Fn.setValue(E,W.setFromMatrixPosition(b.matrixWorld)),he.logarithmicDepthBuffer&&Bt.setValue(E,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Bt.setValue(E,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Vn=!0,co=!0)}if(B.isSkinnedMesh){Bt.setOptional(E,B,"bindMatrix"),Bt.setOptional(E,B,"bindMatrixInverse");let An=B.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Bt.setValue(E,"boneTexture",An.boneTexture,Be))}B.isBatchedMesh&&(Bt.setOptional(E,B,"batchingTexture"),Bt.setValue(E,"batchingTexture",B._matricesTexture,Be),Bt.setOptional(E,B,"batchingIdTexture"),Bt.setValue(E,"batchingIdTexture",B._indirectTexture,Be),Bt.setOptional(E,B,"batchingColorTexture"),B._colorsTexture!==null&&Bt.setValue(E,"batchingColorTexture",B._colorsTexture,Be));let ti=X.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&me.update(B,X,zn),(Vn||Xe.receiveShadow!==B.receiveShadow)&&(Xe.receiveShadow=B.receiveShadow,Bt.setValue(E,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ei.envMap.value=Re,ei.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(ei.envMapIntensity.value=O.environmentIntensity),Vn&&(Bt.setValue(E,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&u0(ei,co),fe&&Y.fog===!0&&re.refreshFogUniforms(ei,fe),re.refreshMaterialUniforms(ei,Y,q,ae,p.state.transmissionRenderTarget[b.id]),Nr.upload(E,vf(Xe),ei,Be)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Nr.upload(E,vf(Xe),ei,Be),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Bt.setValue(E,"center",B.center),Bt.setValue(E,"modelViewMatrix",B.modelViewMatrix),Bt.setValue(E,"normalMatrix",B.normalMatrix),Bt.setValue(E,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let An=Y.uniformsGroups;for(let Fn=0,vh=An.length;Fn<vh;Fn++){let bs=An[Fn];ot.update(bs,zn),ot.bind(bs,zn)}}return zn}function u0(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function d0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,O,X){let Y=pe.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),pe.get(b.texture).__webglTexture=O,pe.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let X=pe.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};let f0=E.createFramebuffer();this.setRenderTarget=function(b,O=0,X=0){D=b,C=O,R=X;let Y=!0,B=null,fe=!1,Te=!1;if(b){let Re=pe.get(b);if(Re.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(E.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(Re.__hasExternalTextures)Be.rebindTextures(b,pe.get(b.texture).__webglTexture,pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(Re.__boundDepthTexture!==qe){if(qe!==null&&pe.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let Ke=b.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Te=!0);let Ze=pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?B=Ze[O][X]:B=Ze[O],fe=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?B=pe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?B=Ze[X]:B=Ze,I.copy(b.viewport),z.copy(b.scissor),V=b.scissorTest}else I.copy(Pe).multiplyScalar(q).floor(),z.copy(F).multiplyScalar(q).floor(),V=k;if(X!==0&&(B=f0),oe.bindFramebuffer(E.FRAMEBUFFER,B)&&Y&&oe.drawBuffers(b,B),oe.viewport(I),oe.scissor(z),oe.setScissorTest(V),fe){let Re=pe.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,X)}else if(Te){let Re=O;for(let Ke=0;Ke<b.textures.length;Ke++){let Ze=pe.get(b.textures[Ke]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ke,Ze.__webglTexture,X,Re)}}else if(b!==null&&X!==0){let Re=pe.get(b.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Re.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(b,O,X,Y,B,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){oe.bindFramebuffer(E.FRAMEBUFFER,Re);try{let Ke=b.textures[De],Ze=Ke.format,qe=Ke.type;if(!he.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-B&&(b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(O,X,Y,B,Ge.convert(Ze),Ge.convert(qe),fe))}finally{let Ke=D!==null?pe.get(D).__webglFramebuffer:null;oe.bindFramebuffer(E.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,Y,B,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re)if(O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-B){oe.bindFramebuffer(E.FRAMEBUFFER,Re);let Ke=b.textures[De],Ze=Ke.format,qe=Ke.type;if(!he.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ut),E.bufferData(E.PIXEL_PACK_BUFFER,fe.byteLength,E.STREAM_READ),b.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(O,X,Y,B,Ge.convert(Ze),Ge.convert(qe),0);let Et=D!==null?pe.get(D).__webglFramebuffer:null;oe.bindFramebuffer(E.FRAMEBUFFER,Et);let Ht=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Op(E,Ht,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ut),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,fe),E.deleteBuffer(ut),E.deleteSync(Ht),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,X=0){let Y=Math.pow(2,-X),B=Math.floor(b.image.width*Y),fe=Math.floor(b.image.height*Y),Te=O!==null?O.x:0,De=O!==null?O.y:0;Be.setTexture2D(b,0),E.copyTexSubImage2D(E.TEXTURE_2D,X,0,0,Te,De,B,fe),oe.unbindTexture()};let p0=E.createFramebuffer(),m0=E.createFramebuffer();this.copyTextureToTexture=function(b,O,X=null,Y=null,B=0,fe=null){fe===null&&(B!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=B,B=0):fe=0);let Te,De,Re,Ke,Ze,qe,ut,Et,Ht,Lt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(X!==null)Te=X.max.x-X.min.x,De=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ke=X.min.x,Ze=X.min.y,qe=X.isBox3?X.min.z:0;else{let ti=Math.pow(2,-B);Te=Math.floor(Lt.width*ti),De=Math.floor(Lt.height*ti),b.isDataArrayTexture?Re=Lt.depth:b.isData3DTexture?Re=Math.floor(Lt.depth*ti):Re=1,Ke=0,Ze=0,qe=0}Y!==null?(ut=Y.x,Et=Y.y,Ht=Y.z):(ut=0,Et=0,Ht=0);let At=Ge.convert(O.format),Xe=Ge.convert(O.type),Ot;O.isData3DTexture?(Be.setTexture3D(O,0),Ot=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Be.setTexture2DArray(O,0),Ot=E.TEXTURE_2D_ARRAY):(Be.setTexture2D(O,0),Ot=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let yt=E.getParameter(E.UNPACK_ROW_LENGTH),zn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),sr=E.getParameter(E.UNPACK_SKIP_PIXELS),Vn=E.getParameter(E.UNPACK_SKIP_ROWS),co=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Lt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Lt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ke),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ze),E.pixelStorei(E.UNPACK_SKIP_IMAGES,qe);let Bt=b.isDataArrayTexture||b.isData3DTexture,ei=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let ti=pe.get(b),An=pe.get(O),Fn=pe.get(ti.__renderTarget),vh=pe.get(An.__renderTarget);oe.bindFramebuffer(E.READ_FRAMEBUFFER,Fn.__webglFramebuffer),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,vh.__webglFramebuffer);for(let bs=0;bs<Re;bs++)Bt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,B,qe+bs),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(O).__webglTexture,fe,Ht+bs)),E.blitFramebuffer(Ke,Ze,Te,De,ut,Et,Te,De,E.DEPTH_BUFFER_BIT,E.NEAREST);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||pe.has(b)){let ti=pe.get(b),An=pe.get(O);oe.bindFramebuffer(E.READ_FRAMEBUFFER,p0),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,m0);for(let Fn=0;Fn<Re;Fn++)Bt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ti.__webglTexture,B,qe+Fn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ti.__webglTexture,B),ei?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,An.__webglTexture,fe,Ht+Fn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,An.__webglTexture,fe),B!==0?E.blitFramebuffer(Ke,Ze,Te,De,ut,Et,Te,De,E.COLOR_BUFFER_BIT,E.NEAREST):ei?E.copyTexSubImage3D(Ot,fe,ut,Et,Ht+Fn,Ke,Ze,Te,De):E.copyTexSubImage2D(Ot,fe,ut,Et,Ke,Ze,Te,De);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ei?b.isDataTexture||b.isData3DTexture?E.texSubImage3D(Ot,fe,ut,Et,Ht,Te,De,Re,At,Xe,Lt.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Ot,fe,ut,Et,Ht,Te,De,Re,At,Lt.data):E.texSubImage3D(Ot,fe,ut,Et,Ht,Te,De,Re,At,Xe,Lt):b.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,fe,ut,Et,Te,De,At,Xe,Lt.data):b.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,fe,ut,Et,Lt.width,Lt.height,At,Lt.data):E.texSubImage2D(E.TEXTURE_2D,fe,ut,Et,Te,De,At,Xe,Lt);E.pixelStorei(E.UNPACK_ROW_LENGTH,yt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,zn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,sr),E.pixelStorei(E.UNPACK_SKIP_ROWS,Vn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,co),fe===0&&O.generateMipmaps&&E.generateMipmap(Ot),oe.unbindTexture()},this.initRenderTarget=function(b){pe.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){C=0,R=0,D=null,oe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Kn=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float sst(float a,float b,float x){return smoothstep(a,b,x);}
float bell(float x,float c,float w){float d=(x-c)/w;return exp(-d*d);}
`,mm=`
 {float fr=uRimK*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 outgoingLight+=diffuseColor.rgb*fr*(uRimA*saturate(-wn.x*.7+.35)+uRimB*saturate(wn.x*.7+.35))+fr*fr*(uRimA+uRimB)*.03;
 outgoingLight+=uFlash*(fr*.9+.12);}
`,$s={uRimA:{value:null},uRimB:{value:null}};var Bu=["#f0c6a8","#dba47c","#c08153","#94603d","#6f4730","#4b3022","#34231c"].map(n=>new Ee(n)),Sl=n=>{let e=Math.min(.9999,Math.max(0,n))*(Bu.length-1),t=e|0;return Bu[t].clone().lerp(Bu[t+1],e-t)},gm=`precision highp float;varying vec3 vP,vN;varying vec2 vU;varying float vHead;
uniform float uMode,uTone,uBrow,uBeard,uHairLo,uHairHi,uHairDen,uFem,uScar,uSlit,uAnk,uHand,uKnee,uTatA,uTatL,uTatC,uTatB,uLine;uniform vec3 uSkin,uHair,uAnkC,uAnkC2,uHandC,uHandC2,uKneeC;
uniform vec3 jE,jW,jK,jKn,jA,jT,jS,jH;uniform float hS,uHT;uniform vec3 jHd;
${Kn}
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
}`,vm="varying vec3 vP,vN;varying vec2 vU;varying float vHead;attribute float aHead;uniform vec2 uOff;void main(){vP=position;vN=normal;vU=uv;vHead=aHead;gl_Position=vec4((uv+uOff)*2.-1.,0.,1.);}";$s.uRimA.value=new Ee(.5,.8,1.5);$s.uRimB.value=new Ee(1.6,1,.5);var Di=null,rt={},zr,Cl,fn,Vr;async function ym(n="body.bin"){let e;if(/claude/.test(location.hostname)){let a=await(await fetch("body.json")).json();e=Uint8Array.from(atob(a[0].b),c=>c.charCodeAt(0)).buffer}else e=await(await fetch(n)).arrayBuffer();let t=new Uint8Array(e);t[0]==31&&t[1]==139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0);Di=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i)));let s={Int16Array,Uint16Array,Uint8Array,Float32Array};for(let a in Di.bufs){let c=Di.bufs[a];rt[a]=new s[c.t](e,4+i+c.o,c.n)}fn=Di.nv,Vr=Di.nj;let r=rt["body.vi"],o=rt["body.ix"];zr=Array.from({length:fn},()=>new Set);for(let a of["body","tights"]){let c=rt[a+".vi"],l=rt[a+".ix"];for(let h=0;h<l.length;h+=3)for(let u=0;u<3;u++){let d=c[l[h+u]],f=c[l[h+(u+1)%3]];zr[d].add(f),zr[f].add(d)}}zr=zr.map(a=>Uint16Array.from(a)),Cl=new Float32Array(fn);for(let a=0;a<13380;a++){let c=0;for(let l=0;l<4;l++){let h=rt.sj[a*4+l],u=rt.sw[a*4+l]/255;[5,11,17,21,22,26,27].includes(h)||(c+=u*(h==4?.5:1))}Cl[a]=c}}var Xs=(n,e,t)=>{if(!t)return;let i=rt["d:"+e],s=Di.bufs["d:"+e].s*t;for(let r=0;r<n.length;r++)n[r]+=i[r]*s},Ml=(n,e,t)=>{if(!t)return;let i=rt["i:"+e],s=rt["s:"+e],r=Di.bufs["s:"+e].s*t;for(let o=0;o<i.length;o++)for(let a=0;a<3;a++)n[i[o]*3+a]+=s[o*3+a]*r};function zu(n,e,t,i,s=.5){let r=n,o=new Float32Array(n);for(let a=0;a<e;a++){for(let c=t;c<i;c++){let l=zr[c];if(!l.length)continue;let h=0,u=0,d=0;for(let g of l)h+=r[g*3],u+=r[g*3+1],d+=r[g*3+2];let f=s/l.length;o[c*3]=r[c*3]*(1-s)+h*f,o[c*3+1]=r[c*3+1]*(1-s)+u*f,o[c*3+2]=r[c*3+2]*(1-s)+d*f}r=r==n?new Float32Array(o):(r.set(o),r)}return o}var D_=["noseW","noseL","noseB","lips","mouthW","jaw","chin","chinH","cheek","brow","headW","square","smile"];function F_(n){let e=n.g||"m",t=new Float32Array((fn+Vr)*3),i=n.race||{af:1,as:0,ca:0},s=i.af+i.as+i.ca||1;Xs(t,e+"Base",1),Xs(t,e+"Af",i.af/s),Xs(t,e+"As",i.as/s),Xs(t,e+"Ca",i.ca/s),Xs(t,e+"Mus",n.mus),Xs(t,e+"Heavy",Math.max(0,n.wt)),Xs(t,e+"Lean",Math.max(0,-n.wt));for(let h of D_){let u=n.face?.[h]||0;u>0?Ml(t,h+"+",u):u<0&&Ml(t,h+"-",-u)}Ml(t,"waist-",.25),Ml(t,"fist",1);let r=9;for(let h=0;h<13380;h++)r=Math.min(r,t[h*3+1]);{let h=[0,1,2].map(u=>t[(fn+5)*3+u]);for(let u=0;u<fn+Vr;u++){let d=u==fn+Vr-1?1:0;if(u<fn)for(let f=0;f<4;f++)rt.sj[u*4+f]==5&&(d+=rt.sw[u*4+f]/255);if(d)for(let f=0;f<3;f++)t[u*3+f]+=(t[u*3+f]-h[f])*.06*d}}let o=t[(fn+Vr-1)*3+1],a=n.ht/(o-r);for(let h=0;h<t.length;h+=3)t[h]*=a,t[h+1]=(t[h+1]-r)*a,t[h+2]*=a;let c=(n.def??.6)*1.5,l=zu(t,5,0,13380);for(let h=0;h<13380;h++)if(Cl[h])for(let u=0;u<3;u++)t[h*3+u]+=(t[h*3+u]-l[h*3+u])*c*Cl[h];return t}function jo(n,e,t){let i=new Float32Array(fn*3);for(let s=0;s<t.length;s+=3){let r=e[t[s]]*3,o=e[t[s+1]]*3,a=e[t[s+2]]*3,c=n[o]-n[r],l=n[o+1]-n[r+1],h=n[o+2]-n[r+2],u=n[a]-n[r],d=n[a+1]-n[r+1],f=n[a+2]-n[r+2],g=l*f-h*d,v=h*u-c*f,m=c*d-l*u;for(let p of[r,o,a])i[p]+=g,i[p+1]+=v,i[p+2]+=m}for(let s=0;s<i.length;s+=3){let r=Math.hypot(i[s],i[s+1],i[s+2])||1;i[s]/=r,i[s+1]/=r,i[s+2]/=r}return i}var Tl=(n,e,t)=>{let i=new n.constructor(e.length*t);for(let s=0;s<e.length;s++)for(let r=0;r<t;r++)i[s*t+r]=n[e[s]*t+r];return i};function wl(n,e,t,i){let s=new Ct,r=rt[t+".vi"];return s.setAttribute("position",new Rt(Tl(n,r,3),3)),s.setAttribute("normal",new Rt(Tl(e,r,3),3)),s.setAttribute("uv",new Rt(rt[t+".uv"],2)),s.setAttribute("skinIndex",new Rt(Tl(rt.sj,r,4),4)),s.setAttribute("skinWeight",new Rt(Tl(rt.sw,r,4),4,!0)),s.setIndex(new Rt(i||rt[t+".ix"],1)),s}var Xt=n=>new Ee(n);var Fi={hair:["bald","buzz","twists","locs","afro","cornrows","mohawk","curls","ponytail"],beard:["none","stubble","goatee","full"],tat:["none","tribal","geometric","smoke"],top:["none","tank","rash","bra"],hands:["wraps","gloves","mma"],ankles:["none","wraps","shins"],style:["muay","kick","box"]};function U_(n,e,t,i,s,r){let o=t.g=="f"?1:0,a=t.hair||{},c=a.style||"twists",l={bald:[0,.001,0],buzz:[0,.14,.85],twists:[.05,.34,1],locs:[0,.12,1],afro:[0,.2,1],cornrows:[0,.1,.75],mohawk:[.12,.4,.6],curls:[.04,.32,1],ponytail:[0,.03,1]}[c],h=a.fade??1,u=w=>({value:w}),d=w=>{let C=s(w).clone();return C.x=Math.abs(C.x),C},f={uMode:u(0),uTone:u(t.tone),uSkin:u(Sl(t.tone)),uHair:u(Xt(a.color||"#0d0a09")),uBrow:u(t.browT??1),uBeard:u(Fi.beard.indexOf(t.beard||"none")),uHairLo:u(l[0]*h),uHairHi:u(l[1]*h+.002),uHairDen:u(l[2]),uFem:u(o),uScar:u(t.scar||0),uSlit:u(t.slit?1:0),uAnk:u(t.ankles=="none"||!t.ankles?0:1),uAnkC:u(Xt(t.ankC||"#e8e4da")),uAnkC2:u(Xt(t.ankC2||t.ankC||"#e8e4da")),uHand:u(t.hands=="wraps"?1:t.hands=="mma"?2:0),uHandC:u(Xt(t.handC||"#f0c02a")),uHandC2:u(Xt(t.handC2||t.handC||"#f0c02a")),uKnee:u(t.knee?1:0),uKneeC:u(Xt(t.kneeC||"#15171b")),uTatA:u(Fi.tat.indexOf(t.tatA||"none")),uTatL:u(Fi.tat.indexOf(t.tatL||"none")),uTatC:u(Fi.tat.indexOf(t.tatC||"none")),uTatB:u(Fi.tat.indexOf(t.tatB||"none")),uLine:u((t.def??.6)*(o?.55:1)*Math.max(0,1-Math.max(0,t.wt)*.9)*(.35+.65*t.mus)),jS:u(d(7)),jE:u(d(9)),jW:u(d(11)),jK:u(d(28)),jKn:u(d(20)),jA:u(d(21)),jT:u(d(22)),jH:u(s(0)),hS:u(t.ht/1.8),jHd:u(s(5)),uHT:u(s(36).y-s(5).y),uOff:u(new Ve)},g=new St({uniforms:f,vertexShader:vm,fragmentShader:gm,side:Wt,depthTest:!1,depthWrite:!1}),v=new je(e,g);v.frustumCulled=!1;let m=new Is;m.add(v);let p=new Ps,M=n.getRenderTarget(),T=n.autoClear,y=[0,1].map(w=>{let C=new $t(r,r,{generateMipmaps:!0,minFilter:ki,depthBuffer:!1,anisotropy:4});w||(C.texture.colorSpace=bi),f.uMode.value=w,n.setRenderTarget(C),n.autoClear=!1,n.setClearColor(w?7566195:f.uSkin.value.getHex(),1),n.clear();for(let[R,D]of[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[0,0]])f.uOff.value.set(R/r,D/r),n.render(m,p);return C});return n.setRenderTarget(M),n.autoClear=T,g.dispose(),y}var N_=`#include <skinning_vertex>
`;function Ko(n,e,{vh:t="",vb:i="",fh:s="",color:r="",normal:o="",rough:a="",end:c="",metal:l="",rk:h=1}){return n.onBeforeCompile=u=>{Object.assign(u.uniforms,e,$s),u.uniforms.uRimK={value:h},u.vertexShader=`varying vec3 vRest;varying vec3 vRN;
`+t+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;vRN=normal;`).replace("#include <skinning_vertex>",N_+i),u.fragmentShader=`varying vec3 vRest;varying vec3 vRN;uniform vec3 uRimA,uRimB,uFlash;uniform float uRimK;
`+Kn+s+`
vec3 bumpH(vec3 sp,vec3 N,float h,float k){vec2 d=vec2(dFdx(h),dFdy(h))*k;vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,N),r2=cross(N,a);float t=dot(a,r1)*(gl_FrontFacing?1.:-1.);vec3 g=sign(t)*(d.x*r1+d.y*r2),q=(abs(t)*N-g)*1e4;return dot(q,q)>1e-20?normalize(q):N;}
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+a).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+l).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <opaque_fragment>",mm+c+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>t.length+"|"+i.length+"|"+s.length+"|"+r.length+"|"+o.length+"|"+a.length,n}var O_={uT:{value:0}},Vu=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.b=[],this.s=[],this.i=[]}tube(e,t,i,s,r,o,a=0,c=null){let l=this.p.length/3,h=e.length,u=new U,d=new U,f=new U,g=new U,v=Math.abs(e[h-1].y-e[0].y)>.9*e[0].distanceTo(e[h-1])?new U(1,0,.1):new U(0,1,0),m=Xt(s);for(let p=0;p<h;p++){d.subVectors(e[Math.min(h-1,p+1)],e[Math.max(0,p-1)]).normalize(),f.crossVectors(v,d).normalize(),g.crossVectors(d,f),v.copy(g);let M=typeof t=="function"?t(p/(h-1)):t;for(let T=0;T<=i;T++){let y=T/i*6.2832;u.copy(f).multiplyScalar(Math.cos(y)).addScaledVector(g,Math.sin(y)),this.p.push(e[p].x+u.x*M,e[p].y+u.y*M,e[p].z+u.z*M),this.n.push(u.x,u.y,u.z);let w=c?c(p/(h-1),T/i):1;this.c.push(m.r*w,m.g*w,m.b*w),this.m.push(...r),this.b.push(o),this.s.push(a*(p/(h-1))**1.5)}if(p)for(let T=0;T<i;T++){let y=l+(p-1)*(i+1)+T,w=y+i+1;this.i.push(y,w,y+1,w,w+1,y+1)}}}ball(e,t,i,s,r,o=[1,1,1],a=0){let c=new ri(1,14,10),l=this.p.length/3,h=c.attributes.position,u=Xt(i);for(let d=0;d<h.count;d++){this.p.push(e.x+h.getX(d)*t*o[0],e.y+h.getY(d)*t*o[1],e.z+h.getZ(d)*t*o[2]);let f=new U(h.getX(d)/o[0],h.getY(d)/o[1],h.getZ(d)/o[2]).normalize();this.n.push(f.x,f.y,f.z),this.c.push(u.r,u.g,u.b),this.m.push(...s),this.b.push(r),this.s.push(a)}for(let d of c.index.array)this.i.push(l+d)}raw(e,t,i,s,r,o,a){let c=this.p.length/3,l=new Ct;l.setAttribute("position",new Qe(e,3)),l.setIndex([...t]),l.computeVertexNormals();let h=l.attributes.normal.array,u=o?-1:1;for(let d=0;d<e.length;d+=3){this.p.push(e[d],e[d+1],e[d+2]),this.n.push(h[d]*u,h[d+1]*u,h[d+2]*u);let[f,g]=a(d/3);this.c.push(f.r,f.g,f.b),this.m.push(...g),this.b.push(r),this.s.push(0)}for(let d=0;d<t.length;d+=3)o?this.i.push(c+t[d],c+t[d+2],c+t[d+1]):this.i.push(c+t[d],c+t[d+1],c+t[d+2])}geo(){let e=new Ct,t=this.b.length,i=new Uint8Array(t*4),s=new Float32Array(t*4);for(let o=0;o<t;o++)i[o*4]=this.b[o],s[o*4]=1;let r=(o,a,c)=>e.setAttribute(o,new Qe(a,c));return r("position",this.p,3),r("normal",this.n,3),r("color",this.c,3),r("aMat",this.m,3),r("aSway",this.s,1),e.setAttribute("skinIndex",new Rt(i,4)),e.setAttribute("skinWeight",new Rt(s,4)),e.setIndex(this.i),e}},B_=n=>()=>(n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296),nt=(n,e,t)=>new U(n,e,t),Hr=class{constructor(e,t,{size:i=2048}={}){this.rd=e,this.size=i,this.group=new hn,this.bones=Di.bones.map(()=>{let s=new wr;return s.matrixAutoUpdate=!1,s}),this.parent=Di.bones.map(s=>s.p),this.u={uBruise:{value:0},uSweat:{value:.35},uHideH:{value:0},uHem:{value:new wt},uTop:{value:new wt},jW:{value:nt()},jWd:{value:nt()},uCut:{value:0},uSway:{value:nt()},uFlash:{value:new Ee(0,0,0)},...O_},this.set(t)}dispose(){this.group.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),this.rts?.forEach(e=>e.dispose()),this.skel?.boneTexture?.dispose(),this.group.clear(),this.tex?.dispose()}set(e){this.dispose(),this.cfg=e;let t=this.P=F_(e),i=this.N=jo(t,rt["body.vi"],rt["body.ix"]),s=e.ht/1.8,r=y=>nt(t[(fn+y)*3],t[(fn+y)*3+1],t[(fn+y)*3+2]);this.J=Array.from({length:Vr},(y,w)=>r(w));let o=this.J;this.skel=new ko(this.bones,o.slice(0,28).map(y=>new at().makeTranslation(-y.x,-y.y,-y.z))),this.skel.calculateInverses=()=>{},this.bones.forEach((y,w)=>y.matrixWorld.makeTranslation(o[w].x,o[w].y,o[w].z));let a=(y,w,C=!0)=>{let R=new Po(y,w);return R.bind(this.skel,new at),R.frustumCulled=!1,R.castShadow=C,R.receiveShadow=!0,this.group.add(R),R},c=wl(t,i,"body"),l=rt["body.vi"],h=new Float32Array(l.length);for(let y=0;y<l.length;y++)for(let w=0;w<4;w++)rt.sj[l[y]*4+w]==5&&(h[y]+=rt.sw[l[y]*4+w]/255);c.setAttribute("aHead",new Rt(h,1)),this.rts=U_(this.rd,c,e,o,r,this.size);let u=e.top||"none",d=this.u,f=o[11],g=o[28];d.jW.value.set(Math.abs(f.x),f.y,f.z),d.jWd.value.set(Math.abs(g.x-f.x),g.y-f.y,g.z-f.z).normalize(),d.uHideH.value=e.hands=="gloves"?1:0;let v=o[0].y+.052*s,m=o[18].y-.075*s,p={muay:.1,box:.21,long:.3,brief:.03}[e.shorts||"muay"]*s,M=m-p;this.waist=v,d.uHem.value.set(M,v,m,o[18].x),d.uTop.value.set(Fi.top.indexOf(u),o[7].y,o[7].x,s),this.skin=Ko(new qn({map:this.rts[0].texture,bumpMap:this.rts[1].texture,bumpScale:2.6,roughness:1,envMapIntensity:.75}),d,{fh:`uniform float uBruise,uSweat,uHideH;uniform vec4 uHem,uTop;uniform vec3 jW,jWd;
`,color:`{vec3 a=vec3(abs(vRest.x),vRest.yz);if(uHideH>.5&&dot(a-jW,jWd)>-.03*uTop.w&&a.x>uTop.z&&vRest.y>uHem.z)discard;
    if(vRest.y>uHem.x+.026*uTop.w+.05*uTop.w*exp(-vRest.z*vRest.z/(.0025*uTop.w*uTop.w))&&vRest.y<uHem.y-.012*uTop.w&&a.x<uTop.z*1.55&&a.x<.33*uTop.w)discard;
    if(uTop.x>.5){float s=uTop.w;vec3 b=a/s;float sy=uTop.y/s,sx=uTop.z/s;float e;if(uTop.x>1.5&&uTop.x<2.5)e=min(min(b.y-(uHem.y/s-.045),(sy+.075)-b.y),length(vRest/s-vec3(sign(vRest.x)*jW.x,jW.y,jW.z)/s)-.03);
     else{e=min(length(vec2(b.x,(b.y-(sy+.085))*(vRest.z>0.?.62:1.25)))-(vRest.z>0.?.092:.088),length(vec2(b.x-(sx+.045),(b.y-sy)*.62))-.125);e=min(e,uTop.x>2.5?b.y-(sy-.235):b.y-(uHem.y/s-.045));}
     if(e>.005&&vRest.y<uTop.y+.1*s&&(a.x<sx*s*1.02||uTop.x==2.))discard;}
    vec4 tx=texture2D(map,vMapUv);diffuseColor.rgb=pow(tx.rgb,vec3(2.2));
    float dv=abs(vMapUv.y-.4833);float hf=step(.62,vMapUv.x);float bz=hf*(bell(vMapUv.x,.858,.016)*bell(vMapUv.y,.535,.022)+bell(vMapUv.x,.83,.01)*bell(vMapUv.y,.44,.018)*.8+bell(vMapUv.x,.905,.02)*bell(vMapUv.y,.505,.012)*.7);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,.5,.55)+vec3(.05,.0,.012),clamp(bz*uBruise*1.3,0.,.9));}`,rough:"{float dr=vn(vRest*vec3(240.,150.,240.));roughnessFactor=texture2D(map,vMapUv).a-uSweat*(.12+.2*smoothstep(.35,.8,fbm(vRest*vec3(26.,11.,26.))))-uSweat*.22*smoothstep(.74,.86,dr);roughnessFactor=clamp(roughnessFactor,.2,1.);}",end:"{float sss=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.);outgoingLight+=diffuseColor.rgb*vec3(.55,.16,.08)*sss*.12;}"}),this.mesh=a(c,this.skin);let T=Xt(e.eye||"#3a2414");for(let y of["eyeL","eyeR"]){let w=wl(t,jo(t,rt[y+".vi"],rt[y+".ix"]),y);w.computeBoundingSphere();let C=w.boundingSphere,R=-9,D=0,_=0,S=w.attributes.position;w.computeBoundingBox();let I=w.boundingBox,z=I.getCenter(nt());for(let V=0;V<S.count*4;V++)w.attributes.skinIndex.array[V]=V%4?0:5;for(let V=0;V<S.count*4;V++)w.attributes.skinWeight.array[V]=V%4?0:255;a(w,Ko(new qn({roughness:.08,envMapIntensity:1.3}),{...d,uC:{value:z},uIris:{value:T},uER:{value:(I.max.y-I.min.y)/2}},{fh:`uniform vec3 uC,uIris;uniform float uER;
`,color:"{vec2 q=(vRest-uC).xy/uER;q.y+=.04;float r=length(q);float a=atan(q.y,q.x);vec3 w=vec3(.5,.45,.42)*(1.-.35*sst(.5,1.,r));vec3 ir=uIris*(.5+1.1*vn(vec3(a*14.,r*6.,1.)))*(.6+.6*sst(.1,.4,r));ir*=1.-.8*sst(.42,.52,r);w=mix(ir,w,sst(.49,.54,r));w=mix(vec3(.004),w,sst(.2,.23,r));diffuseColor.rgb=w*(.45+.55*sst(.55,-.1,q.y));}"}),!1)}return this.cloth(e,a,s,M,v,m,u),this.gear(e,a,s),this}decal(e){let t=document.createElement("canvas");t.width=512,t.height=256;let i=t.getContext("2d");i.clearRect(0,0,512,256),i.textAlign="center",i.textBaseline="middle",i.fillStyle=e.shText2||"#fff",i.font='italic 900 86px "Barlow Condensed",sans-serif';let s=(e.nick||"FADE").toUpperCase().slice(0,12),r=i.measureText(s).width;i.setTransform(Math.min(1,470/r),0,0,1,256,66),i.fillText(s,0,0),i.setTransform(1,0,0,1,0,0);let o=e.pattern||"none";if(i.save(),i.beginPath(),i.rect(0,128,512,128),i.clip(),o!="none")for(let a=0;a<9;a++){if(i.globalAlpha=1,i.beginPath(),o=="flames"){let c=a*64;i.moveTo(c,256),i.quadraticCurveTo(c+6,190,c+34,140),i.quadraticCurveTo(c+30,200,c+64,256)}else if(o=="bolts"){let c=a*64+8;i.moveTo(c+30,134),i.lineTo(c,200),i.lineTo(c+20,200),i.lineTo(c+8,250),i.lineTo(c+46,184),i.lineTo(c+24,184),i.lineTo(c+42,134)}else if(o=="stars"){let c=a*64+30;for(let l=0;l<10;l++){let h=l%2?10:25,u=l*.628-1.57;i.lineTo(c+Math.cos(u)*h,192+Math.sin(u)*h)}}else o=="stripes"&&i.rect(a*64,128,26,128);i.fill()}return i.restore(),this.tex=new as(t),this.tex.anisotropy=4,this.tex}cloth(e,t,i,s,r,o,a){let c=this.P,l=this.J,h=13524,u=rt["tights.ix"],d=rt["tights.vi"],f=p=>{let M=0;for(let T=0;T<4;T++){let y=rt.sj[p*4+T];(y>=7&&y<=11||y>=13&&y<=17)&&(M+=rt.sw[p*4+T]/255)}return M},g=p=>{let M=[];for(let T=0;T<u.length;T+=3)[0,1,2].some(y=>p(d[u[T+y]]))&&M.push(u[T],u[T+1],u[T+2]);return new Uint16Array(M)},v=this.decal(e),m={...this.u,uM:{value:Xt(e.shC||"#1f5a35")},uTr:{value:Xt(e.shC2||"#f2c321")},uWb:{value:Xt(e.wbC||e.shC2||"#f2c321")},uDec:{value:v},uSt:{value:e.shorts=="muay"||!e.shorts?1:e.shorts=="brief"?2:0},uPat:{value:e.pattern&&e.pattern!="none"?1:0},uTopC:{value:Xt(e.topC||"#17191d")},uTopC2:{value:Xt(e.topC2||"#c4442f")}};{let p=zu(c,7,h,fn,.55),M=new Float32Array(p);for(let R=h;R<fn;R++){let D=p[R*3],_=p[R*3+1],S=p[R*3+2],I=Math.max(0,(l[18].y+.06*i-_)/(l[18].y+.06*i-s)),z=Math.sign(D)||1,V=l[20],$=l[18],J=Math.min(1,Math.max(0,($.y-_)/($.y-V.y))),j=z*($.x+(V.x-$.x)*J)*Math.min(1,I*1.4),ae=$.z+(V.z-$.z)*J+.012*i,q=D-j,ye=S-ae,Se=Math.hypot(q,ye)||1,Pe=Math.atan2(ye,q),F=Math.sin(Pe*7+z*1.3+_*9)*.5+Math.sin(Pe*11-2)*.5,k=(.019+.03*Math.min(1.3,I)**1.2*(e.shorts=="brief"?.25:1)+F*.0065*I)*i,G=q*z<0?.62:1;M[R*3]=D+q/Se*k*G,M[R*3+2]=S+ye/Se*k*(ye<0?.9:1),M[R*3]*z<.002&&_<o-.01&&(M[R*3]=.002*z)}let T=g(R=>c[R*3+1]>s-.05*i&&c[R*3+1]<r+.05*i&&f(R)<.05),y=jo(M,d,T),w=wl(M,y,"tights",T),C=Ko(new qn({roughness:.5,side:Wt,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),m,{vh:`uniform vec3 uSway;uniform vec4 uHem;uniform float uT;
`,vb:"{float t=clamp((uHem.z+.05-position.y)/(uHem.z+.05-uHem.x),0.,1.2);transformed+=(uSway*.9+vec3(sin(uT*9.+position.x*40.),0.,cos(uT*8.+position.x*31.))*.0016*(1.+length(uSway)*30.))*t*t;}",fh:`uniform vec4 uHem,uTop;uniform vec3 uM,uTr,uWb;uniform sampler2D uDec;uniform float uSt,uPat;float gH;
`,color:`{float s=uTop.w,y=vRest.y,ax=abs(vRest.x);float sideD=abs(vRest.z-.005);float outer=step(uHem.w,ax);float hem=uHem.x+(uSt==1.?.05*s*exp(-pow(sideD/(.036*s),2.))*outer:0.)+(uSt==2.?.09*s*sst(.05*s,.15*s,ax):0.);
     if(y<hem||y>uHem.y+.004*s)discard;float wb=sst(uHem.y-.062*s,uHem.y-.0605*s,y);float tr=1.-sst(.0125*s,.0135*s,y-hem);if(uSt==1.)tr=max(tr,(1.-sst(.0065*s,.0075*s,sideD-.0))*outer*step(y,uHem.y));else if(uSt<.5)tr=max(tr*.8,(1.-sst(.014*s,.0155*s,sideD))*outer);
     vec3 q=vRest/s;float an=atan(vRest.z,vRest.x);float w=fbm(vec3(q.x*16.,q.y*7.,q.z*16.));gH=w*.012+sin(an*16.+q.y*22.+w*7.)*.0011*(1.-wb);float fw=1.-sst(.35,1.2,max(fwidth(y/s)*155.,fwidth(q.x)*250.));gH*=fw;gH+=fw*wb*(abs(sin(an*42.))*.0035+abs(sin((y-uHem.y)/s*155.))*.0035);gH+=tr*.0015;
     vec3 c=mix(uM,uTr,tr);vec2 d=vec2(vRest.x/(.26*s)+.5,(y-(uHem.y-.056*s))/(.05*s));float fr=step(0.,vRest.z);
     if(uPat>.5&&fr>.5){vec2 e=vec2(vRest.x/(.5*s)+.5,(y-uHem.x-.013*s)/(.09*s));if(e.y>0.&&e.y<1.){float a=texture2D(uDec,vec2(e.x,e.y*.5)).a;c=mix(c,uTr,a*(1.-tr));}}
     c=mix(c,uWb*(.8+.2*abs(sin((y-uHem.y)/s*155.))),wb);if(fr>.5&&d.x>0.&&d.x<1.&&d.y>0.&&d.y<1.){float a=texture2D(uDec,vec2(d.x,.5+d.y*.5)).a;c=mix(c,dot(uWb,vec3(.33))>.35?vec3(.015):vec3(.85),a*.92);}
     diffuseColor.rgb=c*(.75+.45*w);if(!gl_FrontFacing)diffuseColor.rgb*=.25;}`,normal:"normal=bumpH(-vViewPosition,normal,gH,1.);",rough:"roughnessFactor=.42+.25*vn(vRest*60.);"});t(w,C)}if(a!="none"){let p=zu(c,2,h,fn,.5),M=new Float32Array(p),T=jo(p,d,u);for(let C=h;C<fn;C++)for(let R=0;R<3;R++)M[C*3+R]+=T[C*3+R]*(a=="rash"?.004:.0085)*i;let y=g(C=>c[C*3+1]>r-.08*i&&(a=="rash"||f(C)<.93)),w=jo(M,d,y);t(wl(M,w,"tights",y),Ko(new qn({roughness:.7,side:Wt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),m,{fh:`uniform vec4 uHem,uTop;uniform vec3 uTopC,uTopC2,jW;float gH;
`,color:`{float s=uTop.w;vec3 a=vec3(abs(vRest.x),vRest.yz)/s;float sy=uTop.y/s,sx=uTop.z/s;float y=a.y;float e=1.;
     float nk=length(vec2(a.x,(y-(sy+.085))*(vRest.z>0.?.62:1.25)))-(vRest.z>0.?.092:.088);float arm=length(vec2((a.x-(sx+.045))*1.,(y-(sy+.0))*.62))-.125;
     if(uTop.x<1.5){e=min(nk,arm);e=min(e,y-(uHem.y/s-.045));}
     else if(uTop.x<2.5){e=min(a.y-(uHem.y/s-.045),(sy+.075)-y+a.x*.0);e=min(e,length(vRest/s-vec3(sign(vRest.x)*jW.x,jW.y,jW.z)/s)-.03);}
     else{e=min(nk,arm);e=min(e,y-(sy-.235));}
     if(e<0.)discard;float w=fbm(vec3(a.x*20.,a.y*9.,a.z*20.));gH=w*.008+(1.-sst(.006,.008,e))*.0014;if(uTop.x<1.5||uTop.x>2.5)gH+=sin(a.y*190.+w*9.)*.0011*sst(sy-.27,sy-.36,y);
     vec3 c=mix(uTopC2,uTopC,sst(.0075,.0085,e));if(uTop.x>1.5&&uTop.x<2.5)c=mix(c,uTopC2,step(.55,fract(a.x*2.6+a.y*1.5))*step(sx,a.x));diffuseColor.rgb=c*(.75+.4*w);if(!gl_FrontFacing)diffuseColor.rgb*=.3;}`,normal:"normal=bumpH(-vViewPosition,normal,gH,1.);"}))}}gear(e,t,i){let s=new Vu,r=this.J,o=this.P,a=this.N,c=B_(77),l=e.hair||{},h=l.color||"#0d0a09",u=r[5],d=r[36].y-u.y,f=[.62,0,1],g=[.85,0,2],v=[.22,1,0],m=[.36,0,3],p=rt["body.vi"],M=rt["body.ix"],T=[],y=(F,k)=>k.set((o[F*3]-u.x)/d,(o[F*3+1]-u.y)/d,(o[F*3+2]-u.z)/d),w=(F,k,G)=>(G=Math.min(1,Math.max(0,(G-F)/(k-F))),G*G*(3-2*G)),C=F=>{let k=.3+.4*w(.18,.62,F);return k+(.02-k)*w(-.05,-.42,F)},R=nt(),D=nt(),_=nt();for(let F=0;F<M.length;F+=3){let k=p[M[F]],G=p[M[F+1]],Q=p[M[F+2]];if(rt.sj[k*4]!=5)continue;y(k,R),y(G,D),y(Q,_);let L=(R.y+D.y+_.y)/3,P=(R.z+D.z+_.z)/3;L-C(P)<-.02||rt["body.uv"][M[F]*2]>.8&&Math.min(Math.abs(rt["body.uv"][M[F]*2+1]-.625),Math.abs(rt["body.uv"][M[F]*2+1]-.343))<.045||T.push([k,G,Q,L-C(P),D.sub(R).cross(_.sub(R)).length()])}let S=0,I=T.map(F=>S+=F[4]),z=()=>{let F=c()*S,k=0,G=I.length-1;for(;k<G;){let ne=k+G>>1;I[ne]<F?k=ne+1:G=ne}let Q=T[k],L=c(),P=c();L+P>1&&(L=1-L,P=1-P);let W=nt(),te=nt();return[[Q[0],1-L-P],[Q[1],L],[Q[2],P]].forEach(([ne,ie])=>{W.x+=o[ne*3]*ie,W.y+=o[ne*3+1]*ie,W.z+=o[ne*3+2]*ie,te.x+=a[ne*3]*ie,te.y+=a[ne*3+1]*ie,te.z+=a[ne*3+2]*ie}),{p:W,n:te.normalize(),h:Q[3],y:(W.y-u.y)/d}},V=(F,k,G)=>{let Q=[];for(let L=0;L<F*30&&Q.length<F;L++){let P=z();G&&!G(P)||Q.every(W=>W.p.distanceTo(P.p)>k)&&Q.push(P)}return Q},$=(F,k,G,Q,L,P,W,te,ne)=>{let ie=[],we=F.p.clone().addScaledVector(F.n,-.004*i),E=F.n.clone();E.x+=(c()-.5)*P,E.z+=(c()-.5)*P,E.normalize();let Le=c()*6.3,Ae=nt(u.x,u.y+d*.5,u.z);for(let he=0;he<=W;he++){let oe=he/W;ie.push(we.clone().add(nt(Math.cos(Le+oe*Q),0,Math.sin(Le+oe*Q)).multiplyScalar(G*.8*Math.min(1,oe*4)))),E.y-=L*(.5+oe),E.normalize(),we.addScaledVector(E,k/W);let We=we.clone().sub(Ae);We.z*=.86,We.y*=.9;let pe=d*.56+G;We.length()<pe&&oe>.15&&we.addScaledVector(we.clone().sub(Ae).normalize(),pe-We.length())}s.tube(ie,he=>G*(he>.93?.45:1)*(.9+.18*Math.sin(he*26+Le)),te,h,f,5,ne,(he,oe)=>.65+.6*he+.3*Math.sin(he*30+oe*6.28))},J=e.durag?"none":l.style||"twists",j=l.len??.5;if(J=="twists")for(let F of V(250,.0088*i,k=>k.h>0&&k.y>.3+.33*(l.fade??1)))$(F,(.022+.05*j)*(.7+c()*.55)*i,.0054*i,9,.34,.9,7,5,.012);if(J=="locs")for(let F of V(150,.012*i,k=>k.h>.03))$(F,(.1+.24*j)*(.85+c()*.3)*i,.0056*i,7,.42,.35,12,5,.055);if(J=="curls")for(let F of V(300,.0078*i,k=>k.h>0&&k.y>.3+.33*(l.fade??1)))$(F,(.03+.03*j)*i,.0042*i,16,.1,1.1,7,4,.006);if(J=="mohawk")for(let F of V(130,.0075*i,k=>Math.abs(k.p.x-u.x)<.02*i&&k.h>.05))$(F,(.035+.05*j)*(.85+c()*.3)*i,.005*i,5,-.02,.3,5,5,.01);if(J=="afro")for(let F of V(420,.0062*i,k=>k.h>.02))$(F,(.03+.05*j)*(.9+c()*.15)*i,.0085*i,14,-.01,.5,4,4,.004);if(J=="cornrows"||J=="ponytail"){for(let k=0;k<9;k++){let G=(k/8-.5)*2,Q=[];for(let L=0;L<=22;L++){let P=L/22,W=.95-P*2.35,te=nt(G*.8*Math.sin(Math.min(1,.45+P)*2.2),Math.cos(W)*1,Math.sin(W)*1).normalize(),ne=nt(u.x,u.y+d*.5,u.z),ie=-1,we=null;for(let Le of this._sc||(this._sc=V(900,.002*i))){let Ae=Le.p.clone().sub(ne).normalize().dot(te);Ae>ie&&(ie=Ae,we=Le)}let E=we.p.distanceTo(ne)*ie;Q.push(ne.clone().addScaledVector(te,E+.002*i))}if(J=="cornrows"){let L=Q[22].clone();for(let P=1;P<5;P++)Q.push(L.clone().add(nt(0,-.02*P*i*(1+j),-.004*P*i)))}s.tube(Q,L=>(.0062+.0014*Math.sin(L*95))*i,6,h,f,5,J=="cornrows"?.01:0,(L,P)=>.75+.4*Math.sin(L*95+P*6))}if(delete this._sc,J=="ponytail"){let k=nt(u.x,u.y+d*.82,u.z-d*.52);s.ball(k,.02*i,e.shC2||"#f2c321",g,5);for(let G=0;G<26;G++){let Q=[],L=k.clone().add(nt((c()-.5)*.016*i,(c()-.5)*.016*i,0)),P=nt((c()-.5)*.3,.25,-1),W=14;for(let te=0;te<=W;te++)Q.push(L.clone()),P.y-=.32,P.normalize(),L.addScaledVector(P,(.13+.25*j)*i/W);s.tube(Q,te=>.0062*i*(1-te*.5),5,h,f,5,.09,(te,ne)=>.7+.5*Math.sin(te*60+G))}}}let ae=rt["glove.p"],q=Di.bufs["glove.p"].s;for(let F of[0,1]){let k=r[F?17:11],G=r[F?32:28],Q=r[F?33:29],L=r[F?34:30],P=G.clone().sub(k).normalize(),W=Q.clone().sub(L).normalize(),te=nt().crossVectors(W,P).normalize();W.crossVectors(P,te).normalize(),F&&te.negate();let ne=F==1;if(this.palm=this.palm||[],this.palm[F]=te.clone(),e.hands=="gloves"){let ie=1.13*i,we=ae.length/3,E=new Float32Array(ae.length),Le=Xt(e.handC||"#15171a"),Ae=Xt(e.handC2||"#c4442f"),he=Xt("#0c0d0f");for(let oe=0;oe<we;oe++){let We=ae[oe*3]*q*ie,pe=ae[oe*3+1]*q*ie,Be=ae[oe*3+2]*q*ie;for(let ft=0;ft<3;ft++)E[oe*3+ft]=k.getComponent(ft)+W.getComponent(ft)*We+P.getComponent(ft)*pe+te.getComponent(ft)*Be}s.raw(E,rt["glove.ix"],0,m,F?17:11,ne,oe=>{let We=ae[oe*3+1]*q;return We<-.012&&We>-.088?[Ae,m]:We<=-.088||We<-.004?[he,m]:[Le,m]})}}let ye=(F,k,G,Q,L,P=40)=>{let W=r[F],te=r[k],ne=W.clone().lerp(te,G),ie=te.clone().sub(W).normalize(),we=nt(0,0,1).addScaledVector(ie,-ie.z).normalize(),E=nt().crossVectors(ie,we),Le=new Float32Array(P);for(let he=0;he<13380;he++){let oe=0;for(let ht=0;ht<4;ht++)L.includes(rt.sj[he*4+ht])&&(oe+=rt.sw[he*4+ht]);if(oe<120)continue;let We=nt(o[he*3],o[he*3+1],o[he*3+2]).sub(ne);if(Math.abs(We.dot(ie))>.03*i)continue;let pe=We.dot(we),Be=We.dot(E),ft=(Math.atan2(Be,pe)/6.2832+1)%1*P|0;for(let ht of[-2,-1,0,1,2])Le[(ft+ht+P)%P]=Math.max(Le[(ft+ht+P)%P],Math.hypot(pe,Be))}let Ae=0;for(let he of Le)Ae+=he/P;return he=>{let oe=(he/6.2832%1+1)%1*P,We=oe|0,pe=(Le[We]||Ae)*(1-oe+We)+(Le[(We+1)%P]||Ae)*(oe-We);return ne.clone().addScaledVector(we,Math.cos(he)*(pe+Q)).addScaledVector(E,Math.sin(he)*(pe+Q))}},Se=(F,k,G,Q,L,P=16)=>{Q.forEach((W,te)=>{let ne=[];for(let ie=0;ie<=72;ie++){let we=ie/72*6.2832,E=F(we),Le=we*P+te*6.2832/Q.length,Ae=E.clone().sub(F(we+3.1416)).normalize();ne.push(E.addScaledVector(Ae,Math.cos(Le)*G*.75).addScaledVector(k,Math.sin(Le)*G*.95))}s.tube(ne,G,6,W,g,L)})};if(e.armband)for(let F of[0,1]){let k=F?13:7,G=F?15:9,Q=r[G].clone().sub(r[k]).normalize(),L=ye(k,G,.5,.003*i,F?[14]:[8]);Se(L,Q,.0048*i,[e.abC||"#1f5a35",e.abC2||"#f2c321",e.abC2||"#f2c321"],F?14:8);let P=L(F?2.2:-2.2),W=P.clone().sub(L((F?2.2:-2.2)+3.1416)).normalize();s.ball(P,.0095*i,e.abC2||"#f2c321",g,F?14:8);for(let te=0;te<5;te++){let ne=[],ie=W.clone().add(nt((c()-.5)*.6,(c()-.2)*.7,(c()-.5)*.6)).normalize(),we=P.clone();for(let E=0;E<=6;E++)ne.push(we.clone()),ie.y-=.12,ie.normalize(),we.addScaledVector(ie,.0115*i);s.tube(ne,E=>(.0026+.0018*(E>.8))*i,4,te%2?e.abC||"#1f5a35":e.abC2||"#f2c321",g,F?14:8,.03)}}let Pe=(F,k,G=0)=>{let L=nt(u.x,u.y+d*F,u.z+d*.02),P=new Float32Array(48);for(let te=0;te<13380;te++){if(rt.sj[te*4]!=5)continue;let ne=o[te*3]-L.x,ie=o[te*3+2]-L.z,we=o[te*3+1]-L.y-ie*G;if(Math.abs(we)>.012*i)continue;let E=(Math.atan2(ie,ne)/6.2832+1)%1*48|0;for(let Le of[-1,0,1])P[(E+Le+48)%48]=Math.max(P[(E+Le+48)%48],Math.hypot(ne,ie))}let W=0;for(let te of P)W+=te/48;return te=>{let ne=(te/6.2832%1+1)%1*48,ie=ne|0,we=(P[ie]||W)*(1-ne+ie)+(P[(ie+1)%48]||W)*(ne-ie)+k;return nt(L.x+Math.cos(te)*we,L.y+Math.sin(te)*we*G,L.z+Math.sin(te)*we)}};if(e.headband=="mongkol"){let F=Pe(.72,.008*i,.12);Se(F,nt(0,1,0),.0068*i,[e.hbC||"#f2c321",e.hbC2||"#c4442f",e.hbC||"#f2c321"],5,14);let k=F(-1.57);for(let G=0;G<3;G++){let Q=[],L=k.clone(),P=nt((G-1)*.35,.1,-1);for(let W=0;W<=9;W++)Q.push(L.clone()),P.y-=.28,P.normalize(),L.addScaledVector(P,.02*i);s.tube(Q,.004*i,5,G%2?e.hbC2||"#c4442f":e.hbC||"#f2c321",g,5,.08)}}else if(e.headband=="band"){let F=Pe(.7,.0035*i,.1);for(let G of[-.012,-.004,.004,.012]){let Q=[];for(let L=0;L<=60;L++){let P=F(L/60*6.2832);P.y+=G*i,Q.push(P)}s.tube(Q,.0062*i,5,e.hbC||"#c4442f",g,5)}let k=F(-1.57);for(let G=0;G<2;G++){let Q=[],L=k.clone(),P=nt(G?.4:-.4,.2,-1);for(let W=0;W<=8;W++)Q.push(L.clone()),P.y-=.3,P.normalize(),L.addScaledVector(P,.02*i);s.tube(Q,.007*i,4,e.hbC||"#c4442f",g,5,.1)}}if(e.durag){let F=[...new Set(T.flatMap(P=>P.slice(0,3)))],k=new Map(F.map((P,W)=>[P,W])),G=new Float32Array(F.length*3);F.forEach((P,W)=>{for(let te=0;te<3;te++)G[W*3+te]=o[P*3+te]+a[P*3+te]*.0062*i});let Q=Xt(e.durC||"#15171b");s.raw(G,T.flatMap(P=>P.slice(0,3).map(W=>k.get(W))),0,g,5,!1,()=>[Q,[.42,0,2]]);let L=nt(u.x,u.y+d*.2,u.z-d*.5);for(let P=0;P<4;P++){let W=[],te=L.clone(),ne=nt((P-1.5)*.35,.1,-1);for(let ie=0;ie<=9;ie++)W.push(te.clone()),ne.y-=.3,ne.normalize(),te.addScaledVector(ne,.018*i);s.tube(W,ie=>(.006+ie*.004)*i,5,e.durC||"#15171b",[.42,0,2],5,.08)}}if(e.earring){let F=e.earring=="silver"?"#d8dde2":"#ffc94d";for(let k of[-1,1]){let G=0,Q=null;for(let P=0;P<13380;P++)if(rt.sj[P*4]==5){let W=(o[P*3+1]-u.y)/d;W>.1&&W<.17&&o[P*3]*k>G&&(G=o[P*3]*k,Q=nt(o[P*3],o[P*3+1],o[P*3+2]))}let L=[];for(let P=0;P<=20;P++){let W=P/20*6.2832;L.push(Q.clone().add(nt(Math.cos(W)*.0025*k*i,Math.sin(W)*.008*i-.007*i,Math.cos(W)*.0075*i)))}s.tube(L,.0017*i,6,F,v,5)}}if(e.chain){let F=e.chain=="silver"?"#d8dde2":"#ffc94d",k=[],G=r[4];for(let Q=0;Q<=96;Q++){let L=Q/96*6.2832,P=Math.cos(L),W=Math.sin(L)*.082*i,te=P,ne=G.y+(.012-.105*Math.max(0,P)**1.4)*i,ie=-9,we=P>0?1:-1;for(let E=0;E<13380;E+=1)Math.abs(o[E*3]-G.x-W)<.014*i&&Math.abs(o[E*3+1]-ne)<.016*i&&(ie=Math.max(ie,o[E*3+2]*we));k.push(nt(G.x+W,ne+(Math.abs(P)<.35?.012*i:0),Math.abs(P)<.3||ie<-8?G.z+P*.06*i:ie*we+we*.004*i))}for(let Q=0;Q<2;Q++)for(let L=1;L<96;L++)k[L].copy(k[L].clone().multiplyScalar(.5).addScaledVector(k[L-1],.25).addScaledVector(k[L+1],.25));s.tube(k,Q=>(.0026+.0011*Math.sin(Q*420))*i,6,F,v,3),s.ball(k[0].clone().add(nt(0,-.012*i,.004*i)),.011*i,F,v,3,[1,1.2,.4])}if(e.ankles=="shins")for(let F of[0,1]){let k=r[F?25:20],G=r[F?26:21],Q=G.clone().sub(k),L=Q.lengthSq(),P=F?25:20,W=new Map,te=[],ne=[],ie=[];for(let Le=0;Le<M.length;Le+=3){let Ae=[p[M[Le]],p[M[Le+1]],p[M[Le+2]]];if(Ae.every(he=>{if(rt.sj[he*4]!=P&&rt.sj[he*4+1]!=P)return 0;let oe=nt(o[he*3],o[he*3+1],o[he*3+2]).sub(k).dot(Q)/L;return oe>.06&&oe<.86&&a[he*3+2]>-.45}))for(let he of Ae){if(!W.has(he)){W.set(he,te.length/3);let oe=nt(o[he*3],o[he*3+1],o[he*3+2]).sub(k).dot(Q)/L,We=Math.min(1,Math.min((oe-.04)*9,(.9-oe)*9,(a[he*3+2]+.5)*2.4)),pe=(.004+.017*Math.max(0,We))*i;ie.push(oe);for(let Be=0;Be<3;Be++)te.push(o[he*3+Be]+a[he*3+Be]*pe)}ne.push(W.get(he))}}let we=Xt(e.ankC||"#15171a"),E=Xt(e.ankC2||"#c4442f");s.raw(new Float32Array(te),ne,0,m,P,!1,Le=>[ie[Le]<.2||ie[Le]>.74?E:we,m])}if(e.shades){let F=u.y+d*.47,k=0;for(let G=0;G<13380;G++)Math.abs(o[G*3+1]-F)<.01&&Math.abs(o[G*3])<.02&&(k=Math.max(k,o[G*3+2]));for(let G of[-1,1])s.ball(nt(G*.034*i,F,k-.004*i),.027*i,"#07080a",[.08,.4,0],5,[1.05,.72,.35]);s.tube([nt(-.012*i,F+.006*i,k+.004*i),nt(0,F+.009*i,k+.006*i),nt(.012*i,F+.006*i,k+.004*i)],.003*i,5,"#ffc94d",v,5);for(let G of[-1,1])s.tube([nt(G*.06*i,F,k-.01*i),nt(G*.078*i,F,k-.04*i),nt(G*.082*i,F,k-.1*i)],.0026*i,5,"#07080a",v,5)}s.b.length&&t(s.geo(),Ko(new qn({vertexColors:!0,roughness:.6,envMapIntensity:.6}),this.u,{vh:`attribute vec3 aMat;attribute float aSway;varying vec3 vMat;uniform vec3 uSway;uniform float uT;
`,vb:"vMat=aMat;transformed+=(uSway*22.+vec3(sin(uT*5.+position.y*30.),0.,cos(uT*4.3+position.x*30.))*.05)*aSway;",fh:`varying vec3 vMat;float gH;
`,color:"gH=0.;if(vMat.z>.5&&vMat.z<1.5){gH=vn(vRest*vec3(900.))*.0022;}else if(vMat.z>1.5&&vMat.z<2.5)gH=vn(vRest*1500.)*.0009;else if(vMat.z>2.5){gH=vn(vRest*420.)*.0003+fbm(vRest*38.)*.004;}",normal:"normal=bumpH(-vViewPosition,normal,gH,1.);",rough:"roughnessFactor=vMat.x;",metal:"metalnessFactor=vMat.y;",rk:.3}))}};var pt=(n=0,e=0,t=0)=>new U(n,e,t),vt=()=>new ii,z_={hip:[0,3],hr:[3,3],ch:[6,3],hd:[9,3],lh:[12,3],le:[15,3],rh:[18,3],re:[21,3],lf:[24,3],lr:[27,2],lk:[29,3],rf:[32,3],rr:[35,2],rk:[37,3],la:[40,1],ra:[41,1],lt:[42,1],rt:[43,1],aim:[44,1]},Ys=45,Si=(n,e)=>{let t=e?new Float32Array(e):new Float32Array(Ys);for(let i in n){let[s,r]=z_[i],o=n[i];if(r==1)t[s]=o;else for(let a=0;a<o.length;a++)o[a]!=null&&(t[s+a]=o[a])}return t},V_={hip:[0,-.055,-.02],hr:[-.62,.06,0],ch:[-.12,.16,0],hd:[0,.1,0],lh:[.07,.035,.31],le:[.55,-1,.05],rh:[-.055,.02,.2],re:[-.6,-1,-.1],lf:[.1,0,.2],lr:[0,-.12],lk:[.25,0,1],rf:[-.15,0,-.24],rr:[.42,-.85],rk:[-.55,0,1],lt:0,rt:0},El=Si(V_),Mi={muay:Si({lh:[.09,.09,.3],rh:[-.09,.08,.25],le:[.8,-1,.15],re:[-.8,-1,.1],hip:[0,-.03,-.03],hr:[-.45,0,0],ch:[-.05,.12,0],lf:[.11,0,.17],rf:[-.14,0,-.2]},El),kick:Si({lh:[.09,0,.33],hip:[0,-.05,0]},El),box:Si({hip:[0,-.085,0],hr:[-.75,.08,0],ch:[-.1,.24,0],lh:[.05,.03,.27],rh:[-.03,.03,.17]},El)},js={block:{lh:[.055,.09,.17],rh:[-.055,.09,.16],le:[.35,-1,.35],re:[-.35,-1,.35],ch:[-.02,.34,0],hr:[-.4,.12,0],hip:[0,-.09,-.03],hd:[0,.28,0]},blockLow:{lk:[.4,0,1],lf:[.13,.34,.2],la:1,lh:[.055,.06,.18],rh:[-.055,.08,.16],ch:[-.02,.25,0],hip:[-.03,-.02,-.08],hd:[0,.2,0]},fade:{hip:[-.2,-.2,-.2],hr:[-.8,.05,.2],ch:[-.35,.12,.42],hd:[.1,.1,.1],lh:[.05,.02,.24]},stun:{lh:[.12,-.2,.22],rh:[-.12,-.24,.18],ch:[.1,.42,.12],hd:[.1,.4,.2],hip:[0,-.13,0],hr:[-.3,.05,.06]},win:{lh:[.34,.42,.05],le:[1,-.2,-.2],rh:[-.34,.42,.05],re:[-1,-.2,-.2],hr:[0,-.02,0],ch:[0,-.16,0],hd:[0,-.2,0],hip:[0,-.01,0],lf:[.16,0,.05],rf:[-.16,0,-.03],rr:[0,-.2],lr:[0,.2]},flex:{lh:[.2,.05,.14],rh:[-.2,.05,.14],le:[1,.1,-.1],re:[-1,.1,-.1],hr:[-.15,0,0],ch:[0,-.05,0],hd:[0,0,0],hip:[0,-.01,0],lf:[.15,0,.04],rf:[-.16,0,-.06],rr:[0,-.3],lr:[0,.2]},rest:{lh:[.27,-.52,.05],rh:[-.27,-.52,.05],le:[.6,-.2,-1],re:[-.6,-.2,-1],hr:[0,0,0],ch:[0,.03,0],hd:[0,0,0],hip:[0,-.008,0],lf:[.13,0,.02],rf:[-.13,0,-.02],rr:[0,-.25],lr:[0,.25]},sit:{hip:[0,-.62,-.1],hr:[-.3,-.1,0],ch:[0,.4,.1],hd:[0,.35,0],lh:[.2,-.45,.3],rh:[-.3,-.52,-.15],lf:[.2,0,.42],rf:[-.22,0,.25],rr:[0,-.3],lk:[.3,1,.6],rk:[-.4,1,.5]},down:{hip:[0,-.86,-.35],hr:[0,-1.52,0],ch:[0,-.03,.05],hd:[.4,-.05,.25],lh:[.5,.12,-.08],rh:[-.42,.3,-.08],le:[1,0,-.6],re:[-1,0,-.6],lf:[.2,0,.5],rf:[-.16,.06,.3],lk:[.3,1,.2],rk:[-.4,1,.3],la:1,ra:1,lt:.7,rt:.5},fall:{hip:[0,-.42,-.28],hr:[-.1,-.75,.1],ch:[.1,.15,.15],hd:[.2,-.35,.2],lh:[.35,.25,.25],rh:[-.35,.3,.2],lf:[.16,.06,.4],rf:[-.2,0,.12],rr:[0,-.4],lk:[.3,1,.5],rk:[-.5,.6,.8]}},Yt=n=>n,rn={jab:Yt({n:"Jab",limb:"lh",at:"head",su:.12,ac:.05,rc:.17,dmg:4,rng:.98,lunge:.1,st:4,stun:.24,push:.1,k:[[.05,2,{hip:[0,-.06,0]}],[.12,1,{lh:[.02,.05,.62],le:[.7,-.6,0],ch:[-.42,.14,0],hr:[-.78,.05,0],hip:[.02,-.07,.08],aim:1,lt:1.3}],[.17,0,{lh:[.02,.05,.6],le:[.7,-.6,0],ch:[-.4,.14,0],hip:[.02,-.07,.08],aim:1,lt:1.3}]]}),bodyjab:Yt({n:"Body Jab",limb:"lh",at:"body",su:.15,ac:.05,rc:.2,dmg:4,rng:1,lunge:.13,st:5,stun:.24,push:.08,k:[[.06,2,{hip:[0,-.16,.02]}],[.15,1,{lh:[.02,-.08,.6],le:[.8,-.4,0],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}],[.2,0,{lh:[.02,-.08,.58],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}]]}),cross:Yt({n:"Cross",limb:"rh",at:"head",su:.17,ac:.05,rc:.24,dmg:8,rng:1.02,lunge:.12,st:7,stun:.34,push:.22,k:[[.08,2,{rh:[-.13,0,.1],hr:[-.8,.05,0],ch:[-.2,.1,0]}],[.17,1,{rh:[-.02,.05,.63],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.42,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}],[.22,0,{rh:[-.02,.05,.6],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.4,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}]]}),hook:Yt({n:"Lead Hook",limb:"lh",at:"head",arc:1,su:.2,ac:.06,rc:.27,dmg:9,rng:.86,lunge:.16,st:8,stun:.38,push:.18,k:[[.1,2,{lh:[.3,-.02,.14],le:[1,-.15,-.4],hr:[-.25,.05,0],ch:[.3,.15,0],hip:[.05,-.1,.04]}],[.2,1,{lh:[-.05,.07,.42],le:[1,.12,-.1],hr:[-1,.05,0],ch:[-.62,.12,-.1],hip:[.03,-.09,.08],lr:[.5,-.9],aim:1,lt:.7}],[.27,2,{lh:[-.26,.07,.3],le:[1,.1,0],hr:[-1.1,.05,0],ch:[-.8,.12,-.1],hip:[.02,-.09,.06],lr:[.5,-.9],lt:.7}]]}),bodyhook:Yt({n:"Liver Hook",limb:"lh",at:"body",arc:1,su:.21,ac:.06,rc:.28,dmg:9,rng:.84,lunge:.16,st:8,stun:.42,push:.14,k:[[.1,2,{lh:[.28,-.25,.1],le:[1,-.4,-.4],hr:[-.2,.1,0],ch:[.3,.25,.3],hip:[.08,-.2,.05]}],[.21,1,{lh:[-.02,-.1,.4],le:[1,-.25,-.1],hr:[-1,.1,0],ch:[-.5,.25,.22],hip:[.06,-.2,.1],lr:[.45,-.8],aim:1,lt:0}],[.28,2,{lh:[-.12,-.02,.34],le:[1,-.2,0],hr:[-1.05,.1,0],ch:[-.6,.2,.15],hip:[.05,-.17,.08],lr:[.45,-.8]}]]}),upper:Yt({n:"Uppercut",limb:"rh",at:"chin",arc:1,su:.22,ac:.06,rc:.3,dmg:10,rng:.82,lunge:.16,st:9,stun:.42,push:.16,k:[[.11,2,{rh:[-.16,-.34,.12],re:[-.6,-.6,-1],hr:[-.75,.1,0],ch:[-.35,.3,-.25],hip:[-.05,-.2,.02]}],[.22,1,{rh:[-.02,.12,.36],re:[-.3,-1,.1],hr:[.2,-.02,0],ch:[.35,-.02,0],hip:[0,-0,.1],rr:[.8,-.3],aim:1,rt:-1.2}],[.29,2,{rh:[-.02,.3,.28],re:[-.3,-1,.2],hr:[.25,-.04,0],ch:[.4,-.08,0],hip:[0,0,.08],rr:[.8,-.3],rt:-1.2}]]}),overhand:Yt({n:"Overhand",limb:"rh",at:"head",arc:1,su:.27,ac:.06,rc:.36,dmg:13,rng:1,lunge:.24,st:12,stun:.46,push:.35,k:[[.14,2,{rh:[-.32,.16,0],re:[-1,.3,-.3],hr:[-.85,.02,0],ch:[-.35,.02,.2]}],[.27,1,{rh:[.02,.06,.58],re:[-1,.35,0],hr:[.35,.15,0],ch:[.5,.38,.25],hip:[.08,-.14,.16],rr:[.85,-.2],aim:1,rt:1.5}],[.34,2,{rh:[.14,-.14,.42],re:[-1,.2,0],hr:[.45,.18,0],ch:[.55,.45,.25],hip:[.08,-.16,.16],rr:[.85,-.2],rt:1.5}]]}),elbow:Yt({n:"Slashing Elbow",limb:"re",at:"head",arc:1,su:.17,ac:.06,rc:.27,dmg:10,rng:.68,lunge:.2,st:8,stun:.4,push:.14,k:[[.08,2,{rh:[-.2,.1,.08],re:[-1,.2,-.2],hr:[-.6,0,0],ch:[-.3,.05,0]}],[.17,1,{rh:[.05,.06,.12],re:[-.4,.6,1],hr:[.3,.05,0],ch:[.55,.16,0],hip:[0,-.05,.14],rr:[.7,-.2],aim:1}],[.24,2,{rh:[.18,0,.12],re:[.5,.3,1],hr:[.4,.05,0],ch:[.7,.2,0],hip:[0,-.05,.13],rr:[.7,-.2],aim:.5}]]}),knee:Yt({n:"Knee",limb:"rk",at:"body",su:.2,ac:.07,rc:.28,dmg:11,rng:.76,lunge:.24,st:9,stun:.44,push:.22,k:[[.09,2,{lh:[.12,.16,.36],rh:[-.12,.16,.36],ch:[-.05,.2,0],hip:[0,-.06,.04]}],[.2,1,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.2],lh:[.1,-0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}],[.27,0,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.18],lh:[.1,-0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}]]}),low:Yt({n:"Low Kick",limb:"rf",at:"leg",arc:1,su:.22,ac:.07,rc:.32,dmg:7,rng:1.14,lunge:.08,st:7,stun:.28,push:.06,k:[[.11,2,{rf:[-.4,.18,-.15],ra:1,rk:[-1,.2,.4],hr:[-.5,0,0],hip:[.06,-.06,.02],lr:[.2,.5],rh:[-.12,-.02,.18]}],[.22,1,{rf:[0,.4,.75],ra:1,rk:[-.8,.1,.7],hr:[.75,-.06,.12],ch:[.1,.08,-.1],hip:[.07,-.07,.06],lr:[.4,.9],rh:[-.34,-.3,-.08],re:[-1,-.3,-.6],aim:1,rt:.8}],[.29,2,{rf:[.34,.3,.62],ra:1,rk:[-.4,.1,.9],hr:[1,-.02,.1],ch:[.2,.1,-.1],hip:[.07,-.07,.05],lr:[.4,1],rh:[-.34,-.3,-.08],re:[-1,-.3,-.6],rt:.8}],[.424,0,{rf:[-.24,.36,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.533,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),body:Yt({n:"Body Kick",limb:"rf",at:"body",arc:1,su:.27,ac:.07,rc:.37,dmg:12,rng:1.22,lunge:.1,st:11,stun:.42,push:.4,k:[[.13,2,{rf:[-.42,.55,-.05],ra:1,rk:[-1,.6,.5],hr:[-.2,-.1,.15],ch:[-.2,.1,0],hip:[.07,-.02,.02],lr:[.3,.8]}],[.27,1,{rf:[.02,1.02,.78],ra:1,rk:[-.9,.5,.5],hr:[.95,-.35,.42],ch:[.05,.1,-.22],hip:[.1,0,.04],lr:[.55,1.3],rh:[-.38,-.34,-.12],re:[-1,-.3,-.6],lh:[.06,.08,.18],aim:1,rt:.95}],[.34,2,{rf:[.4,.95,.62],ra:1,rk:[-.5,.4,.9],hr:[1.25,-.3,.4],ch:[.1,.1,-.22],hip:[.1,0,.04],lr:[.55,1.4],rh:[-.38,-.34,-.12],re:[-1,-.3,-.6],lh:[.06,.08,.18],rt:.95}],[.495,0,{rf:[-.24,.62,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.621,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),head:Yt({n:"Head Kick",limb:"rf",at:"head",arc:1,su:.33,ac:.07,rc:.44,dmg:17,rng:1.18,lunge:.14,st:15,stun:.52,push:.42,k:[[.16,2,{rf:[-.4,.75,0],ra:1,rk:[-1,.9,.5],hr:[-.1,-.2,.2],ch:[-.2,.1,0],hip:[.08,0,.02],lr:[.4,.9]}],[.33,1,{rf:[.02,1.55,.7],ra:1,rk:[-.9,.9,.4],hr:[1.05,-.7,.75],ch:[.05,.02,-.3],hip:[.12,.03,-.02],lr:[.65,1.5],rh:[-.4,-.36,-.14],re:[-1,-.3,-.6],lh:[.06,.08,.16],aim:1,rt:.95}],[.4,2,{rf:[.42,1.4,.5],ra:1,rk:[-.5,.8,.9],hr:[1.4,-.6,.7],ch:[.1,.05,-.3],hip:[.12,.02,-.02],lr:[.65,1.6],rh:[-.4,-.36,-.14],re:[-1,-.3,-.6],lh:[.06,.08,.16],rt:.95}],[.585,0,{rf:[-.24,.8,.3],ra:1,rk:[-.55,.7,.9],hr:[.3,-.08,.05],ch:[0,.12,0],hip:[.07,-.03,.02],lr:[.35,.55],rt:.7,re:[-.7,-.9,-.1]}],[.734,0,{rf:[-.27,.13,-.12],ra:1,rk:[-.7,.2,1],rr:[.3,-.7],hr:[-.25,.02,0],ch:[-.05,.13,0],hip:[.03,-.05,0],lr:[.12,.12],rt:.2}]]}),teep:Yt({n:"Teep",limb:"lf",at:"body",su:.2,ac:.08,rc:.28,dmg:6,rng:1.32,lunge:.1,st:6,stun:.3,push:.75,heel:1,k:[[.1,2,{lf:[.06,.75,.28],la:1,lk:[.1,1,.6],hr:[-.45,-.12,0],ch:[-.05,.15,0],hip:[-.04,0,-.05]}],[.2,1,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.08],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}],[.28,0,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.1],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}]]}),backfist:Yt({n:"Spinning Backfist",limb:"rh",at:"head",arc:1,rev:1,su:.34,ac:.07,rc:.36,dmg:14,rng:1.06,lunge:.2,st:12,stun:.5,push:.3,wrap:2,k:[[.13,0,{hr:[-1.9,.1,0],ch:[-.3,.15,0],hip:[.03,-.1,.05],lr:[.6,-1.3],rf:[-.1,.08,-.05],ra:.7,rh:[-.08,-.02,.16]}],[.24,0,{hr:[-3.3,.06,0],ch:[-.35,.1,0],hip:[0,-.09,.1],lr:[.6,-2.6],rf:[.05,.06,.25],ra:.7,rh:[-.16,.02,.14],re:[-1,-.2,0]}],[.34,1,{hr:[-4.1,.03,0],ch:[-.75,.02,-.06],hip:[0,-.07,.14],lr:[.5,-3.8],rf:[.06,0,.3],ra:0,rr:[.2,-4.2],rh:[-.62,.08,.05],re:[-.2,-1,-.4],aim:1,rt:.2}],[.42,2,{hr:[-4.6,.03,0],ch:[-.8,.02,-.04],hip:[0,-.07,.13],lr:[.5,-4.3],rf:[.04,0,.26],rr:[.2,-4.6],rh:[-.55,.02,-.1],re:[-.2,-1,-.4],rt:.2}],[.6,0,{hr:[-5.9,.05,0],ch:[-.3,.1,0],lr:[.2,-5.8],rf:[-.12,.06,-.12],ra:.6,rr:[.4,-6.8]}]]}),front:Yt({n:"Front Kick",limb:"rf",at:"chin",su:.25,ac:.07,rc:.33,dmg:10,rng:1.2,lunge:.12,st:9,stun:.4,push:.45,heel:1,k:[[.13,2,{rf:[-.06,.72,.24],ra:1,rk:[-.05,1,.7],hr:[0,-.16,0],ch:[-.02,.14,0],hip:[.04,0,.02],lr:[.25,.25],rt:.5}],[.25,1,{rf:[0,1.42,.78],ra:1,rk:[0,1,.2],hr:[.18,-.62,0],ch:[0,.3,0],hip:[.05,.02,.08],lr:[.55,.35],lh:[.12,-.02,.2],rh:[-.2,-.24,.06],aim:1,rt:.75}],[.32,2,{rf:[-.04,1,.55],ra:1,rk:[0,1,.4],hr:[.12,-.35,0],ch:[0,.2,0],hip:[.05,.01,.06],lr:[.45,.3],rh:[-.18,-.2,.08],rt:.6}],[.52,0,{rf:[-.2,.16,-.08],ra:1,rk:[-.5,.4,1],rr:[.3,-.75],hr:[-.25,.02,0],hip:[.02,-.04,0],lr:[.1,.05],rt:.2}]]}),revround:Yt({n:"Reverse Roundhouse",limb:"rf",at:"head",arc:1,rev:1,heel:1,su:.43,ac:.08,rc:.46,dmg:20,rng:1.2,lunge:.16,st:16,stun:.58,push:.5,wrap:1,k:[[.17,0,{hr:[-2,.12,0],ch:[-.4,.18,0],hip:[.05,-.1,.03],lr:[.6,-1.5],rf:[-.1,.1,-.1],ra:.7}],[.3,0,{hr:[-3.3,.25,-.15],ch:[-.35,.1,-.1],hip:[.07,-.03,0],lr:[.7,-2.7],rf:[.3,.85,.1],ra:1,rk:[.2,1,-.2]}],[.43,1,{hr:[-4.25,.3,-.62],ch:[-.2,.05,-.25],hip:[.1,.03,-.04],lr:[.7,-3.7],rf:[.05,1.55,.7],ra:1,rk:[.3,1,0],rh:[-.2,-.2,.1],aim:1,rt:.3}],[.52,2,{hr:[-4.8,.2,-.55],ch:[-.2,.05,-.2],hip:[.1,.02,-.03],lr:[.7,-4.2],rf:[-.5,1.3,.45],ra:1,rk:[-.4,.8,.3],rh:[-.2,-.2,.1],rt:.5}],[.74,0,{hr:[-5.8,.08,0],ch:[-.2,.12,0],hip:[.02,-.06,0],lr:[.3,-5.6],rf:[-.2,.15,-.1],ra:.7,rr:[.4,-.85]}]]}),superman:Yt({n:"Superman Punch",limb:"rh",at:"head",sp:1,su:.42,ac:.1,rc:.46,dmg:25,rng:1.5,lunge:1,st:0,stun:.8,push:.8,kd:1,k:[[.14,2,{hip:[0,-.2,0],hr:[-.75,.15,0],ch:[-.2,.25,0],rh:[-.14,-.02,.1],lh:[.08,.04,.26]}],[.28,0,{hip:[0,.12,.08],hr:[-.4,0,0],ch:[-.4,.02,0],rf:[-.08,.62,.18],ra:1,rk:[-.05,.8,1],lf:[.08,.2,-.05],la:.8,rh:[-.2,.08,.02],re:[-1,-.1,-.5],lh:[.1,.06,.34],lt:.5,rt:.6}],[.42,1,{hip:[0,.24,.22],hr:[.25,.42,0],ch:[.4,.12,-.05],rf:[-.16,.55,-.72],ra:1,rk:[-.1,-1,.35],lf:[.1,.3,-.3],la:1,lk:[.1,-.2,1],rh:[-.02,.06,.64],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:1,rt:1.3,lt:.7}],[.52,0,{hip:[0,.12,.22],hr:[.25,.36,0],ch:[.4,.15,-.05],rf:[-.16,.35,-.6],ra:1,rk:[-.1,-.6,.7],lf:[.1,.1,0],la:1,rh:[-.02,.06,.6],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:.8,rt:1.3,lt:.3}],[.68,0,{hip:[0,-.17,.08],hr:[-.2,.2,0],ch:[0,.2,0]}]]}),flyknee:Yt({n:"Flying Knee",limb:"rk",at:"chin",sp:1,su:.36,ac:.1,rc:.5,dmg:26,rng:1.35,lunge:.75,st:0,stun:.8,push:.7,kd:1,k:[[.14,2,{hip:[0,-.24,.02],ch:[-.1,.4,0],lh:[.16,-.2,.1],rh:[-.16,-.2,.1]}],[.36,1,{hip:[0,.42,.16],rf:[-.06,.95,0],ra:1,rk:[-.05,.8,1],lf:[.08,.42,-.28],la:1,lk:[.1,-.2,1],hr:[.1,-.28,0],ch:[0,.25,0],lh:[.1,0,.26],rh:[-.2,-.2,0],aim:1,rt:.6,lt:.8}],[.46,0,{hip:[0,.36,.18],rf:[-.06,.9,0],ra:1,rk:[-.05,.8,1],lf:[.08,.32,-.24],la:1,hr:[.1,-.28,0],ch:[0,.25,0],aim:.8,rt:.6,lt:.8}],[.66,0,{hip:[0,-.16,.06],hr:[-.3,.15,0]}]]}),spin:Yt({n:"Spinning Back Kick",limb:"rf",at:"body",sp:1,heel:1,su:.44,ac:.09,rc:.46,dmg:25,rng:1.3,lunge:.22,st:0,stun:.8,push:1.1,kd:1,k:[[.2,0,{hr:[-2.4,.1,0],ch:[-.3,.15,0],hip:[.05,-.08,.05],lr:[.6,-1.6],rf:[-.1,.12,-.1],ra:.7}],[.32,0,{hr:[-3.4,.3,0],ch:[-.35,.1,0],hd:[-.7,0,0],hip:[.07,-.03,.04],lr:[.7,-2.6],rf:[-.02,.7,.05],ra:1,rk:[-.2,1,-.3]}],[.44,1,{hr:[-3.75,.62,.1],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.08],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.53,0,{hr:[-3.75,.62,.1],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.1],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.75,0,{hr:[-5.6,.1,0],ch:[-.2,.1,0],hip:[0,-.06,0],lr:[.2,-5.4],rf:[-.15,.15,-.1],ra:.6}]],wrap:1}),blackout:Yt({n:"Blackout Uppercut",limb:"rh",at:"chin",sp:1,su:.36,ac:.08,rc:.48,dmg:26,rng:1.05,lunge:.42,st:0,stun:.8,push:.5,kd:1,arc:1,k:[[.2,2,{rh:[-.26,-.46,-.08],re:[-.6,-.3,-1],hr:[-1.05,.15,0],ch:[-.5,.42,-.35],hip:[-.1,-.34,.06]}],[.36,1,{rh:[0,.2,.36],re:[-.3,-1,.1],hr:[.4,-.12,0],ch:[.5,-.1,0],hip:[0,.1,.16],rr:[1,-.1],lr:[.5,0],aim:1,rt:-1.3}],[.46,2,{rh:[.04,.52,.16],re:[-.3,-.8,.5],hr:[.5,-.18,0],ch:[.55,-.22,0],hip:[0,.12,.12],rr:[1,-.1],lr:[.5,0],rt:-1.3}]]})},Al=(n,e,t,i,s)=>{let r=rn[e];rn[n]={...r,n:t,sp:1,kd:1,st:0,stun:.8,dmg:25,su:r.su*i,rc:r.rc*1.25,ac:r.ac+.02,k:r.k.map(([o,a,c])=>[o*i,a,c]),...s}};Al("haymaker","overhand","Haymaker",1.45,{lunge:.5,rng:1.2,push:.8});Al("liver","bodyhook","Liver Crusher",1.6,{lunge:.44,rng:1.06,push:.35});Al("money","hook","Money MoveMeant",1.7,{lunge:.46,rng:1.08,push:.7});Al("cyclone","revround","Cyclone Kick",1.08,{lunge:.36,rng:1.32,push:.9});var _m=["flyknee","spin","blackout","haymaker","liver","money","cyclone","superman"];for(let n in rn){let e=rn[n];e.id=n,e.dur=e.su+e.ac+e.rc,e.K=e.k.map(([t,i,s])=>[t,i,s])}var Gu=[n=>n*n*(3-2*n),n=>n*n*(.35+.65*n),n=>1-(1-n)*(1-n)];function bm(n,e,t,i){let s=t,r=0;for(let[c,l,h]of n.K){let u=Si(h,t);if(e<c){let d=Gu[l]((e-r)/(c-r));for(let f=0;f<Ys;f++)i[f]=s[f]+(u[f]-s[f])*d;return i}s=u,r=c}let o=n.wrap?(c=>(c[3]-=6.2832,c[28]-=6.2832,n.wrap>1&&(c[36]-=6.2832),c))(new Float32Array(t)):t,a=Gu[0](Math.min(1,(e-r)/(n.dur-r)));for(let c=0;c<Ys;c++)i[c]=s[c]+(o[c]-s[c])*a;return i}var xm=pt(1,0,0),Hu=pt(0,1,0),H_=pt(0,0,1),G_=new at,ds=(n,e,t)=>{let i=pt().crossVectors(n,e).normalize(),s=pt().crossVectors(i,n);return t.setFromRotationMatrix(G_.makeBasis(n,s,i))},W_=(n,e)=>vt().setFromEuler(new un(n[e+1],n[e],n[e+2],"YXZ")),Gr=class{constructor(e){this.setBody(e),this.cur=new Float32Array(El),this.out=new Float32Array(Ys),this.sp={};for(let t of["tp","ty","tr","hp","hy","hr","hz","hx","kn"])this.sp[t]=[0,0];this.pos=pt(),this.yaw=0,this.feet=[0,1].map(()=>({p:pt(),y:0,t:1,a:pt(),b:pt(),ya:0,yb:0})),this.init=!1,this.t=Math.random()*9,this.vel=pt(),this.wq=Array.from({length:28},vt),this.wp=Array.from({length:28},()=>pt()),this.pp=pt(),this.sw=pt()}setBody(e){this.b=e;let t=e.J;this.s=e.cfg.ht/1.8,this.arm=[0,1].map(i=>{let s=i?13:7,r=t[s],o=t[s+2],a=t[s+4],c=o.clone().sub(r),l=a.clone().sub(o),h=pt().crossVectors(c,l).normalize();return{o:s,l1:c.length(),l2:l.length(),d0:c.clone().normalize(),f0:l.clone().normalize(),u0:ds(c.clone().normalize(),h,vt()).invert(),v0:ds(l.clone().normalize(),h,vt()).invert()}}),this.leg=[0,1].map(i=>{let s=i?23:18,r=t[s],o=t[s+2],a=t[s+3],c=o.clone().sub(r).normalize(),l=a.clone().sub(o).normalize(),h=u=>pt().crossVectors(H_,u).normalize();return{o:s,l1:r.distanceTo(o),l2:o.distanceTo(a),d0:c,u0:ds(c,h(c),vt()).invert(),v0:ds(l,h(l),vt()).invert(),toe:t[s+4].clone().sub(a),ay:a.y}}),this.hipY=t[0].y}kick(e,t){this.sp[e][1]+=t}reset(){this.init=!1;for(let e in this.sp)this.sp[e]=[0,0]}update(e,t,i,s,r={}){this.t+=e;let o=this.cur,a=i>=99?1:1-Math.exp(-i*e);for(let F=0;F<Ys;F++)o[F]+=(t[F]-o[F])*a;for(let F in this.sp){let k=this.sp[F],G=F[0]=="h"&&F!="hz"&&F!="hx"?150:110,Q=F[0]=="h"?13:12;k[1]+=(-k[0]*G-k[1]*Q)*e,k[0]+=k[1]*e,k[0]=Math.max(-1.1,Math.min(1.1,k[0]))}let c=this.sp,l=this.s,h=this.b.J,u=this.wp,d=this.wq,f=r.live??1,g=vt().setFromAxisAngle(Hu,this.yaw),v=F=>F.multiplyScalar(l).applyQuaternion(g).add(this.pos),m=Math.sin(this.t*2.1)*f,p=Math.sin(this.t*(r.bounce||0))*(r.bounce?1:0),M=this.vel.copy(this.pos).sub(this.pp).divideScalar(Math.max(e,.001));(M.length()>12||!this.init)&&M.set(0,0,0),this.pp.copy(this.pos);let T=[];for(let F=0;F<2;F++){let k=F?32:24,G=this.feet[F],Q=v(pt(o[k],0,o[k+2])),L=this.yaw+o[k+4];this.init||(G.p.copy(Q),G.y=L,G.t=1);let P=o[F?41:40];if(G.t>=1){let W=Math.hypot(Q.x-G.p.x,Q.z-G.p.z),te=this.feet[1-F],ne=Math.atan2(Math.sin(L-G.y),Math.cos(L-G.y));P>.04?(G.p.copy(Q),G.y=L):W>(M.length()<.25&&o[44]<.05?.03:.11)*l&&(te.t>=1||W>.4*l)&&!(W<.32*l&&Math.hypot(te.p.x-te.w?.x,te.p.z-te.w?.z)>W)||W>.55*l?(G.t=0,G.a.copy(G.p),G.ya=G.y):G.y+=ne*Math.min(1,e*14)}if(G.w=Q,G.t<1){G.t=Math.min(1,G.t+e/(M.length()>1.6?.13:.17));let W=Gu[0](G.t);G.b.copy(Q).addScaledVector(M,.09*(1-G.t)),G.b.y=0,G.p.lerpVectors(G.a,G.b,W),G.y=G.ya+Math.atan2(Math.sin(L-G.ya),Math.cos(L-G.ya))*W,G.p.y=0,G.l=Math.sin(G.t*Math.PI)*.055*l}else G.l=0}let y=v(pt(o[0]+c.hx[0]*.25,0,o[2]+c.hz[0]*.3)),w=Math.min(0,-Math.abs(c.kn[0])*.25),C=this.hipY+(o[1]-.012*(1-m)*.4-.012*Math.abs(p)+w)*l,R=vt().multiplyQuaternions(g,W_(o,3)),D=vt().multiplyQuaternions(R,new ii().setFromEuler(new un(o[7]+c.tp[0]+m*.012,o[6]+c.ty[0],o[8]+c.tr[0],"YXZ")));for(let F=0;F<2;F++){let k=F?32:24,G=this.leg[F],Q=this.feet[F],L=Math.min(1,o[F?41:40]),P=Math.max(0,o[k+3])*1+Q.l*2.2,W=vt().setFromAxisAngle(Hu,Q.y),te=vt().multiplyQuaternions(W,vt().setFromAxisAngle(xm,P)),ne=Q.p.clone();ne.y=G.ay+Q.l;let ie=ne.clone().add(G.toe.clone().applyQuaternion(W)),we=ie.clone().sub(G.toe.clone().applyQuaternion(te)),E=v(pt(o[k],o[k+1],o[k+2]));E.y=Math.max(E.y,G.ay*.9),T[F]={p:we.lerp(E,L),q:te,tq:W,air:L}}y.y=C;for(let F=0;F<2;F++)for(let k=0;k<2;k++){if(T[k].air>.3)continue;let G=this.leg[k],Q=h[G.o].clone().sub(h[0]).applyQuaternion(R).add(y),L=Q.distanceTo(T[k].p),P=(G.l1+G.l2)*.992;L>P&&(y.y-=(L-P)*1.05)}y.y=Math.max(y.y,.13*l),d[0].copy(R),u[0].copy(y);let _=(F,k)=>u[F].copy(h[F]).sub(h[k]).applyQuaternion(d[k]).add(u[k]);_(1,0),d[1].copy(R).slerp(D,.3),_(2,1),d[2].copy(R).slerp(D,.68),_(3,2),d[3].copy(D),_(4,3);let S=o[9]-o[3]-o[6],I=Math.atan2(Math.sin(S),Math.cos(S)),z=Math.max(-1.35,Math.min(1.35,I))-I,V=vt().setFromEuler(new un(o[10]*.6+c.hp[0]+c.tp[0]*.4,this.yaw+o[9]+z+c.hy[0]+(r.look||0),o[11]+c.hr[0],"YXZ"));(o[4]<-.9||r.limp)&&V.copy(D).multiply(vt().setFromEuler(new un(o[10]+c.hp[0],o[9]+c.hy[0],o[11]+c.hr[0],"YXZ"))),d[4].copy(D).slerp(V,.45),_(5,4),d[5].copy(V);let $=o[3]+o[6]+c.ty[0],J=Math.atan2(Math.sin($),Math.cos($)),j=.6+.4*Math.min(1,Math.max(0,(Math.abs(J)-1.2)/.9)),ae=vt().setFromEuler(new un((o[4]+o[7])*.6,this.yaw+$-J*(1-j),(o[5]+o[8])*.6,"YXZ"));o[4]<-.9&&ae.copy(g).slerp(D,.6);let q=s?o[44]*(s.w??1):0;for(let F=0;F<2;F++){let k=this.arm[F],G=F?18:12,Q=F?12:6,L=F?"r":"l",P=pt(o[G],o[G+1]+(f?Math.sin(this.t*3.1+F*1.7)*.006:0),o[G+2]).multiplyScalar(l).applyQuaternion(ae).add(u[4]),W=pt(o[G+3],o[G+4],o[G+5]).applyQuaternion(ae).normalize();if(s&&s.limb==L+"h"&&q>0){let Z=s.p.clone(),Ue=Z.clone().sub(u[4]).normalize();P.lerp(Z.addScaledVector(Ue,-(this.b.cfg.hands=="gloves"?.2:.13)*l),q)}_(Q,3);let te=pt().copy(h[k.o]).sub(h[Q]).applyQuaternion(D).add(u[Q]),ne=P.clone().sub(te).normalize().applyQuaternion(vt().copy(D).invert());d[Q].copy(D).multiply(vt().slerp(vt().setFromUnitVectors(k.d0,ne),.2)),_(k.o,Q);let ie=u[k.o],we=P.clone().sub(ie),E=we.length(),Le=(k.l1+k.l2)*.996;E>Le&&(we.multiplyScalar(Le/E),E=Le);let Ae=Math.abs(k.l1-k.l2)+.06;E<Ae&&(we.normalize().multiplyScalar(Ae),E=Ae),we.normalize();let he=W.clone().addScaledVector(we,-W.dot(we)).normalize(),oe=(k.l1*k.l1+E*E-k.l2*k.l2)/(2*k.l1*E),We=Math.sqrt(Math.max(0,1-oe*oe)),pe=ie.clone().addScaledVector(we,oe*k.l1).addScaledVector(he,We*k.l1),Be=ie.clone().addScaledVector(we,E),ft=pt().crossVectors(he,we).normalize();if(s&&s.limb==L+"e"&&q>0){let Z=s.p.clone().sub(ie).normalize(),Ue=ie.clone().addScaledVector(Z,k.l1);pe.lerp(Ue,q).sub(ie).normalize().multiplyScalar(k.l1).add(ie);let xe=u[4].clone().addScaledVector(pt(F?.05:-.05,.02,.16).applyQuaternion(ae),l).sub(pe).normalize();Be=pe.clone().addScaledVector(xe,k.l2),ft=pt().crossVectors(pe.clone().sub(ie),Be.clone().sub(pe)).normalize()}let ht=pe.clone().sub(ie).normalize(),A=Be.clone().sub(pe).normalize(),x=ds(ht,ft,vt()).multiply(k.u0),H=vt().copy(d[Q]).multiply(vt().setFromUnitVectors(k.d0,ht.clone().applyQuaternion(vt().copy(d[Q]).invert())));d[k.o].copy(H).slerp(x,.5),d[k.o+1].copy(x),u[k.o+1].copy(h[k.o+1]).sub(h[k.o]).applyQuaternion(x).add(ie);let K=ds(A,ft,vt()).multiply(k.v0),re=(o[F?43:42]+.35)*(F?-1:1);d[k.o+2].copy(K),u[k.o+2].copy(pe),d[k.o+3].copy(vt().setFromAxisAngle(A,re*.5)).multiply(K),u[k.o+3].copy(h[k.o+3]).sub(h[k.o+2]).applyQuaternion(K).add(pe),d[k.o+4].copy(vt().setFromAxisAngle(A,re)).multiply(K),u[k.o+4].copy(Be)}let ye=this.yaw+o[3]+.5;for(let F=0;F<2;F++){let k=this.leg[F],G=F?32:24,Q=T[F],L=F?"r":"l",P=Q.air>.5?R:g;_(k.o,0);let W=u[k.o],te=Q.p;if(s&&s.limb==L+"f"&&q>0){let K=s.p.clone(),re=K.clone().sub(W).normalize();K.addScaledVector(re,-(s.heel?.1:.05)*l),te.lerp(K,q)}let ne=pt(o[F?37:29],o[F?38:30],o[F?39:31]).applyQuaternion(Q.air>.5?g:vt().setFromAxisAngle(Hu,ye+Math.atan2(Math.sin(this.feet[F].y-ye),Math.cos(this.feet[F].y-ye))*.5)).normalize(),ie=te.clone().sub(W),we=ie.length(),E=(k.l1+k.l2)*.997;we>E&&(we=E),we=Math.max(we,.16),ie.normalize();let Le=ne.addScaledVector(ie,-ne.dot(ie)).normalize(),Ae=(k.l1*k.l1+we*we-k.l2*k.l2)/(2*k.l1*we),he=Math.sqrt(Math.max(0,1-Ae*Ae)),oe=W.clone().addScaledVector(ie,Ae*k.l1).addScaledVector(Le,he*k.l1),We=W.clone().addScaledVector(ie,we),pe=pt().crossVectors(Le,ie).normalize();if(s&&s.limb==L+"k"&&q>0){let K=s.p.clone().sub(W).normalize();oe.lerp(W.clone().addScaledVector(K,k.l1),q).sub(W).normalize().multiplyScalar(k.l1).add(W);let re=pt(0,-1,-.45).applyQuaternion(g).normalize();We=oe.clone().addScaledVector(re,k.l2),pe=pt().crossVectors(pt(0,0,1).applyQuaternion(g),oe.clone().sub(W).normalize()).normalize(),pe.lengthSq()<.1&&pe.set(1,0,0).applyQuaternion(g),pe=pt(1,0,0).applyQuaternion(g)}let Be=oe.clone().sub(W).normalize(),ft=We.clone().sub(oe).normalize(),ht=ds(Be,pe,vt()).multiply(k.u0),A=vt().copy(R).multiply(vt().setFromUnitVectors(k.d0,Be.clone().applyQuaternion(vt().copy(R).invert())));d[k.o].copy(A).slerp(ht,.55),d[k.o+1].copy(ht),u[k.o+1].copy(h[k.o+1]).sub(h[k.o]).applyQuaternion(ht).add(W);let x=ds(ft,pe,vt()).multiply(k.v0);d[k.o+2].copy(x),u[k.o+2].copy(oe),u[k.o+3].copy(We);let H=vt().copy(x).multiply(vt().setFromAxisAngle(xm,o[F?43:42]));d[k.o+3].copy(Q.q).slerp(H,Q.air),u[k.o+4].copy(h[k.o+4]).sub(h[k.o+3]).applyQuaternion(d[k.o+3]).add(We),d[k.o+4].copy(Q.tq).slerp(H,Q.air)}this.init=!0;let Se=pt(1,1,1);for(let F=0;F<28;F++)this.b.bones[F].matrixWorld.compose(u[F],d[F],Se);let Pe=u[5].clone().sub(this.hp||u[5]).divideScalar(Math.max(e,.001));this.hp=u[5].clone(),Pe.length()>15&&Pe.set(0,0,0),this.sw.lerp(Pe.multiplyScalar(-.012),1-Math.exp(-9*e)),this.b.u.uSway.value.copy(this.sw)}point(e){let t=this.wp,i=this.wq,s=this.b.J,r=this.s;switch(e){case"head":return pt(0,.075,.075).multiplyScalar(r).applyQuaternion(i[5]).add(t[5]);case"chin":return pt(0,-.005,.085).multiplyScalar(r).applyQuaternion(i[5]).add(t[5]);case"body":return pt(0,-.01,.12).multiplyScalar(r).applyQuaternion(i[2]).add(t[2]);case"leg":return t[18].clone().lerp(t[20],.8);case"lh":return s[28].clone().sub(s[11]).applyQuaternion(i[11]).add(t[11]);case"rh":return s[32].clone().sub(s[17]).applyQuaternion(i[17]).add(t[17]);case"lf":return t[22].clone();case"rf":return t[27].clone().lerp(t[26],.4);case"re":return t[15].clone();case"le":return t[9].clone();case"rk":return t[25].clone();case"lk":return t[20].clone()}return t[3].clone()}};var Ti={coliseum:{n:"The Coliseum",d:"Sold-out bowl, one spotlight",key:["#ffe6c0",420],pos:[1.6,9.5,4.6],hemi:["#51627f","#8a7355",.55],fog:["#070a10",.018],rimA:[.45,.75,1.5],rimB:[1.5,1.05,.6],exp:1.18,crowd:1},soi:{n:"Neon Soi",d:"Bangkok back-street, light rain",key:["#ffd9d0",300],pos:[-2,8,4],hemi:["#5b3f86","#1f4a55",.8],fog:["#120a1c",.03],rimA:[.2,1.3,1.5],rimB:[1.7,.35,.9],exp:1.02,crowd:.8},warehouse:{n:"The Yard",d:"Underground warehouse, bare bulbs",key:["#ffcf8f",340],pos:[.6,7.5,3.4],hemi:["#6a5844","#33281e",.7],fog:["#120d09",.03],rimA:[1.2,.75,.35],rimB:[1.6,.9,.4],exp:1,crowd:.8},rooftop:{n:"Skyline Rooftop",d:"Forty floors up, helipad lights",key:["#e2ebff",330],pos:[2.5,9,4],hemi:["#38507a","#3a3340",.9],fog:["#0c1322",.009],rimA:[.5,.85,1.8],rimB:[1.8,.7,.35],exp:1.05,crowd:.35},temple:{n:"Temple of Eight Limbs",d:"Ruins at first light",key:["#ffd2a0",400],pos:[-7,6.5,5],hemi:["#b9a6ae","#6d5f50",.95],fog:["#c4937a",.011],rimA:[1.9,1,.5],rimB:[.7,.75,1.1],exp:.95,crowd:.25},gym:{n:"Eight Count Gym",d:"Old ring, morning light",key:["#fff0d8",320],pos:[2.5,7.5,4],hemi:["#a9b7c4","#6b5a48",1.3],fog:["#23262a",.012],rimA:[.7,.9,1.2],rimB:[1.1,.95,.75],exp:1,crowd:0},fadedome:{n:"Fade World Arena",d:"The title fight",key:["#fff2dc",470],pos:[1.5,10,3.4],hemi:["#4a5f8c","#7a6a4a",.7],fog:["#06080f",.014],rimA:[.4,.8,1.9],rimB:[1.9,1.3,.4],exp:1.05,crowd:1.3}},lt=(n=>()=>(n=n*16807%2147483647)/2147483647)(4242),et=(n,e=.8,t=0,i={})=>new qn({color:n,roughness:e,metalness:t,...i}),Jn=(n,e=1)=>new xi({color:new Ee(n).multiplyScalar(e)}),mt=(n,e,t,i,s=0,r=0,o=0)=>{let a=new je(new ji(n,e,t),i);return a.position.set(s,r,o),a},on=(n,e,t,i,s=0,r=0,o=0,a=20)=>{let c=new je(new Ds(n,e,t,a),i);return c.position.set(s,r,o),c};function fs(n,e,t){let i=et("#fff",.8);return i.onBeforeCompile=s=>{s.uniforms.cA={value:new Ee(e)},s.uniforms.cB={value:new Ee(t)},s.vertexShader=`varying vec3 vW;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`);let r={concrete:"float a=fbm(p*.7),b=fbm(p*3.3+9.),c=vn(p*60.);float cr=sst(.006,.0,abs(fbm(p*.8+4.)-.5))*sst(.45,.6,vn(p*.5));vec3 col=mix(cA,cB,sst(.3,.7,a*.65+b*.4));col*=.82+.25*c;col*=1.-cr*.55;float st=sst(.62,.7,fbm(p*1.3+20.));col*=1.-st*.35;gR=.62+.3*b-st*.25;gH=c*.003-cr*.02+b*.01;",wet:"float a=fbm(p*.6),b=fbm(p*4.),c=vn(p*90.);float pd=sst(.46,.56,fbm(p*.42+3.));vec3 col=mix(cA,cB,b)*(.7+.4*c);col*=mix(1.,.45,pd);gR=mix(.6,.05,pd);gH=(c*.004+b*.01)*(1.-pd);",stone:"vec2 g=p.xz/1.15;float row=floor(g.y);g.x+=.5*mod(row,2.);vec2 f=fract(g);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float id=h31(vec3(floor(g),1.));float j=sst(.0,.035,e+.012*vn(p*18.));float b=fbm(p*5.);vec3 col=mix(cA,cB,id*.6+b*.5)*(.75+.35*vn(p*40.));float ms=sst(.55,.7,fbm(p*1.1))*(1.-j*.5);col=mix(col,vec3(.12,.14,.05),ms*.45);col*=.35+.65*j;gR=.85;gH=j*.03+b*.015;",canvas:"float w=sin(p.x*900.)*sin(p.z*900.);float b=fbm(p*1.6);vec3 col=mix(cA,cB,sst(.45,.75,b)*.5);float r=length(p.xz);col=mix(col,cB,sst(.03,.0,abs(r-1.55))*.9);col*=.9+.12*vn(p*30.);float st=sst(.64,.68,fbm(p*4.+7.));col=mix(col,col*vec3(.72,.55,.5),st*.5);gR=.85;gH=b*.006;",roof:"float a=fbm(p*.8),c=vn(p*120.);vec3 col=mix(cA,cB,a)*(.7+.5*c);float r=length(p.xz);float ln=sst(.07,.05,abs(r-4.2));vec2 q=abs(p.xz);float H=max(step(abs(q.x-1.),.17)*step(q.y,1.9),step(q.y,.17)*step(q.x,1.));float wr=.55+.45*sst(.35,.55,fbm(p*6.));col=mix(col,vec3(.72,.62,.25),ln*wr);col=mix(col,vec3(.6),H*wr*.8);float pd=sst(.56,.62,fbm(p*.6+8.));col*=1.-.4*pd;gR=mix(.8,.18,pd);gH=c*.004*(1.-pd);"}[n];s.uniforms.uT2=qr,s.fragmentShader=`varying vec3 vW;uniform vec3 cA,cB;uniform float uT2;float gR,gH;
`+Kn+s.fragmentShader.replace("#include <color_fragment>",`{vec3 p=vec3(vW.x,0.,vW.z);${r}diffuseColor.rgb=col;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","{vec3 sp=-vViewPosition;vec2 d=vec2(dFdx(gH),dFdy(gH));vec3 a=dFdx(sp),b=dFdy(sp),r1=cross(b,normal),r2=cross(normal,a);float t=dot(a,r1);vec3 g=sign(t)*(d.x*r1+d.y*r2);vec3 q=(abs(t)*normal-g)*1e4;if(dot(q,q)>1e-20)normal=normalize(q);}")},i.customProgramCacheKey=()=>"fl"+n,i}var qr={value:0},Il={value:0},Wr={value:0},wm="mix(.3,1.,smoothstep(uFd-.75,uFd-.1,D))*mix(.5,1.,smoothstep(.5,2.6,D))";function q_(n){let e=n.clone(),t=n.onBeforeCompile,i=t.toString();return e.transparent=!0,e.depthWrite=!1,e.onBeforeCompile=(s,r)=>{t.call(n,s,r),s.uniforms.uFd=Wr,s.fragmentShader=`uniform float uFd;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float D=1./gl_FragCoord.w;if(D<uFd-.1){gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(.7));gl_FragColor.a*=`+wm+";}}")},e.customProgramCacheKey=()=>"see"+i,e}function Rl(n,e={}){let t=document.createElement("canvas");t.width=e.w||512,t.height=e.h||128;let i=t.getContext("2d");e.bg&&(i.fillStyle=e.bg,i.fillRect(0,0,t.width,t.height)),i.fillStyle=e.c||"#fff",i.textAlign="center",i.textBaseline="middle";let s=e.s||90;for(i.font=`${e.f||"italic 900"} ${s}px "Barlow Condensed",sans-serif`;i.measureText(n).width>t.width*.92&&s>10;)i.font=`${e.f||"italic 900"} ${s-=4}px "Barlow Condensed",sans-serif`;e.gl&&(i.shadowColor=e.c,i.shadowBlur=22),i.fillText(n,t.width/2,t.height/2),i.fillText(n,t.width/2,t.height/2),e.bd&&(i.strokeStyle=e.c,i.lineWidth=6,i.strokeRect(8,8,t.width-16,t.height-16));let r=new as(t);return r.colorSpace=Qt,r}function Jo(n,e,t){let i=[],s=new ri(.115,8,7);s.scale(.88,1.1,1),s.translate(0,1.62,0);let r=new Ls(.17,.42,3,9);r.scale(1.35,1,.8),r.translate(0,1.2,0);let o=new Ds(.17,.13,.95,7);o.translate(0,.47,0);let a=new Ls(.05,.5,2,6);a.rotateZ(.35),a.translate(.29,1.15,.03);let c=new Ls(.05,.5,2,6);c.rotateZ(-.35),c.translate(-.29,1.15,.03);let l=[],h=[],u=[],d=[];for(let[T,y]of[[s,0],[r,1],[o,2],[a,3],[c,3]]){let w=l.length/3;l.push(...T.attributes.position.array),h.push(...T.attributes.normal.array);for(let C=0;C<T.attributes.position.count;C++)u.push(y);for(let C of T.index.array)d.push(C+w)}let f=new Ct;f.setAttribute("position",new Qe(l,3)),f.setAttribute("normal",new Qe(h,3)),f.setAttribute("aP",new Qe(u,1)),f.setIndex(d);let g=T=>{let y=et("#fff",.9,0,T?{transparent:!0}:{});return y.customProgramCacheKey=()=>"crowd"+T,y.onBeforeCompile=w=>{w.uniforms.uT2=qr,w.uniforms.uX=Il,w.uniforms.uFd=Wr,w.vertexShader=`attribute float aP;attribute vec4 aR;varying vec3 vC;varying float vD;uniform float uT2,uX,uFd;
`+w.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;float e=.25+uX;transformed.y+=abs(sin(uT2*(2.4+aR.x*2.)+aR.y*20.))*.09*e;transformed.x+=sin(uT2*1.3+aR.y*30.)*.03;
  if(aP>2.5&&aR.z>.93-uX*.6){transformed.y=1.2+(1.35-transformed.y)*1.1+.2+sin(uT2*7.+aR.y*30.)*.05*e;}
  vec3 sk=mix(vec3(.3,.18,.12),vec3(.09,.045,.03),aR.x);vec3 cl=.012+.11*vec3(fract(aR.y*7.3),fract(aR.y*3.7),fract(aR.y*5.1));cl=mix(vec3(dot(cl,vec3(.33))),cl,.45);vD=-(modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,1.)).z;vC=aP<.5?mix(sk,sk*.12,step(1.66,position.y)):aP<1.5?cl:aP<2.5?cl*.3+.01:cl;`);let C=T;w.vertexShader=w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
if(`+(C?"vD>=uFd-.1":"vD<uFd-.1")+")gl_Position=vec4(2.,2.,2.,1.);"),w.fragmentShader=`varying vec3 vC;varying float vD;uniform float uFd;
`+w.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vC;"),C&&(w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float D=vD;gl_FragColor.a=`+wm+";}"))},y},v=g(!1),m=new ks(f,v,e.length),p=new Nt,M=new Float32Array(e.length*4);if(e.forEach(([T,y,w,C],R)=>{p.position.set(T,y,w),p.rotation.y=C??Math.atan2(-T,-w),p.scale.setScalar(.92+lt()*.16),p.updateMatrix(),m.setMatrixAt(R,p.matrix);for(let D=0;D<4;D++)M[R*4+D]=lt()}),f.setAttribute("aR",new Ki(M,4)),m.frustumCulled=!1,n.add(m),e.some(T=>Math.hypot(T[0],T[2])<14)){let T=new ks(f,g(!0),e.length);T.instanceMatrix=m.instanceMatrix,T.frustumCulled=!1,T.renderOrder=-1,n.add(T)}return m}function Pl(n,e,t="#dfe9ff",i=1){let s=new Ct,r=[],o=[];for(let l of e)r.push(...l),o.push(lt());s.setAttribute("position",new Qe(r,3)),s.setAttribute("aR",new Qe(o,1));let a=new St({transparent:!0,depthWrite:!1,blending:oi,uniforms:{uT:qr,uX:Il,uFd:Wr,c:{value:new Ee(t)},s:{value:i}},vertexShader:"attribute float aR;varying float vA;uniform float uT,uX,s,uFd;void main(){vec4 v=modelViewMatrix*vec4(position+vec3(sin(uT*1.1+aR*40.)*.05,sin(uT*1.7+aR*70.)*.04,0.),1.);gl_Position=projectionMatrix*v;gl_PointSize=s*(.6+aR*.9)*clamp(150./-v.z,2.,16.);vA=(.55+.45*sin(uT*(1.+aR*3.)+aR*50.))*(.55+.45*aR)+uX*step(.8,fract(aR*17.+floor(uT*12.)*.37))*2.;if(-v.z<uFd-.1)vA*=.12;}",fragmentShader:"varying float vA;uniform vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+.25*exp(-d*3.);gl_FragColor=vec4(c*a*vA*1.7,1.);}"}),c=new Do(s,a);c.frustumCulled=!1,n.add(c)}function Zo(n,e,t,i,s,r,o,a,c=.12){let l=Math.hypot(e-s,t,i-r),h=new Ds(.18,o,l,40,1,!0);h.translate(0,-l/2,0);let u=new St({transparent:!0,depthWrite:!1,side:Wt,blending:oi,uniforms:{uT:qr,c:{value:new Ee(a)},i:{value:c}},vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:Kn+"varying vec2 u;varying vec3 n,v;uniform vec3 c;uniform float uT,i;void main(){float e=pow(abs(dot(n,v)),1.8);float s=.55+.65*vn(vec3(u.x*46.,u.y*.7,uT*.12))*vn(vec3(u.x*17.,2.,uT*.07))*2.;gl_FragColor=vec4(c*i*e*s*pow(clamp(u.y,0.,1.),1.25),1.);}"}),d=new je(h,u);return d.position.set(e,t,i),d.quaternion.setFromUnitVectors(new U(0,-1,0),new U(s-e,-t,r-i).normalize()),n.add(d),d}var Ks=(n,e,t,i)=>Array.from({length:n},()=>{let s=lt()*6.283,r=e+lt()*(t-e);return[Math.cos(s)*r,i,Math.sin(s)*r]});function Sm(n,e,t,i=1.35){let s=et("#1b1e24",.4,.6);for(let[r,o]of[[1,1],[1,-1],[-1,1],[-1,-1]]){n.add(on(.05,.05,i+.15,s,r*e,(i+.15)/2,o*e));for(let a=0;a<4;a++)n.add(mt(.16,.13,.16,et(t[r*o>0?0:1],.5),r*e*.985,.38+a*.31,o*e*.985))}for(let r=0;r<4;r++){let o=et(t[r%t.length],.55),a=.38+r*.31;for(let c of[-1,1]){let l=on(.017,.017,e*2,o,0,a,c*e,8);l.rotation.z=Math.PI/2;let h=on(.017,.017,e*2,o,c*e,a,0,8);h.rotation.x=Math.PI/2,n.add(l,h)}}}var Cm={coliseum(n,e,t){let i=et(t?"#2c3a58":"#333e50",.85),s=et("#55637a",.6,.2),r=new je(new cs(16,64).rotateX(-Math.PI/2),t?fs("concrete","#23262e","#15181f"):fs("concrete","#a3927b","#6f6557"));r.receiveShadow=!0,n.add(r);let o=(h,u)=>n.add(new je(new Er(h.map(d=>new Ve(...d)),64),u));Mm(i),Mm(s);let a=[],c=[];for(let h=0;h<3;h++){let u=15.5+h*7.5,d=0+h*4.6;o([[u,d],[u,d+1.25],[u+.3,d+1.3],[u+.35,d+1.1]],s),o([[u+.35,d+1],[u+6.5,d+4.1],[u+6.9,d+4.4]],i);for(let f=0;f<5;f++){let g=u+.9+f*1.15,v=d+.45+f*.56,m=Math.floor(g*6.283/.95);for(let p=0;p<m;p++){let M=p/m*6.283+lt()*.03;if(M/6.283*12%1<.09)continue;let y=Math.cos(M)*g,w=Math.sin(M)*g;h<2&&lt()<(e?.62:.34)*(h?.55:1)&&a.push([y,v-.25,w]),lt()<.4&&c.push([y,v+1.15+lt()*.3,w])}}for(let f=0;f<12;f++){let g=(f+.045)/12*6.283,v=new hn;v.rotation.y=-g,v.add(mt(.2,1.7,1.7,s,u+6.85,d+4.95,0),mt(.1,1.2,.75,et("#0c0f14",.9),u+6.72,d+4.75,0),mt(.14,.07,1.1,Jn("#ffc98a",1.6),u+6.68,d+5.5,0));for(let m=0;m<9;m++)v.add(mt(.7,.12,1.25,s,u+.9+m*.66,d+1.2+m*.36,0));n.add(v)}}for(let h=0;h<12;h++){let u=(h+.55)/12*6.283,d=new hn;d.rotation.y=-u;let f=mt(.7,9,.9,s,23.3,8.5,0);d.add(f);let g=mt(.7,11,.9,s,20.4,16.2,0);g.rotation.z=.62,d.add(g),n.add(d)}let l=et("#20262f",.5,.5);for(let[h,u]of[[9,13],[9,14],[13,16]]){let d=new je(new Ar(h,.1,6,64),l);d.rotation.x=Math.PI/2,d.position.y=u,n.add(d)}for(let h=0;h<24;h++){let u=h/24*6.283,d=on(.05,.05,1.05,l,Math.cos(u)*9,13.5,Math.sin(u)*9,6);if(n.add(d),h%3==0){let f=mt(.7,.35,.5,Jn(t?"#cfe0ff":"#ffe3b8",2.4),Math.cos(u)*8.7,12.7,Math.sin(u)*8.7);f.lookAt(0,3,0),n.add(f),h%6==0&&Zo(n,Math.cos(u)*8.6,12.5,Math.sin(u)*8.6,Math.cos(u+2.6)*2,Math.sin(u+2.6)*2,2.2,t?"#9fc0ff":"#ffdca8",.1)}}Zo(n,0,14.5,-.5,0,-.4,5.4,"#ffe4bd",.3),Jo(n,a),Pl(n,c,"#e6eeff",1.7)},fadedome(n,e){Cm.coliseum(n,e,1);let t=mt(8.6,1,8.6,et("#11141b",.6),0,-.505,0);n.add(t);let i=new je(new sn(8.4,8.4).rotateX(-Math.PI/2),fs("canvas","#8f8c84","#2b62b8"));i.position.y=.004,i.receiveShadow=!0,n.add(i),Sm(n,4.1,["#f2c321","#c4442f","#e8e4da","#2b62b8"]);let s=Rl("FADE",{w:1024,h:512,s:420,c:"#f2f5ff",bg:"#070b18",gl:1});for(let r=0;r<4;r++){let o=new je(new sn(6.4,3.2),new xi({map:s})),a=r*Math.PI/2;o.position.set(Math.sin(a)*3.3,10,Math.cos(a)*3.3),o.rotation.y=a,o.rotation.x=0,n.add(o)}n.add(mt(6.4,3.4,6.4,et("#0a0d14",.6),0,10,0));for(let r=0;r<40;r++){let o=r/40*6.283,a=mt(.1,.35,2.1,Jn(r%2?"#2b62ff":"#ffb52b",.9),Math.cos(o)*15.35,.7,Math.sin(o)*15.35);a.rotation.y=-o,n.add(a)}},soi(n,e){let t=new je(new sn(70,70).rotateX(-Math.PI/2),fs("wet","#2c2b33","#1a1a20"));t.receiveShadow=!0,n.add(t);let i=["#ff3d7f","#21e0ff","#ffd23d","#8a5cff","#2bff9a"],s=["\u0E21\u0E27\u0E22\u0E44\u0E17\u0E22","FADE","\u0E23\u0E32\u0E0A\u0E32","24 \u0E0A\u0E21.","\u0E01\u0E4B\u0E27\u0E22\u0E40\u0E15\u0E35\u0E4B\u0E22\u0E27","BAR","\u0E19\u0E27\u0E14\u0E44\u0E17\u0E22","\u0E42\u0E23\u0E07\u0E41\u0E23\u0E21","FIGHT NIGHT","\u0E01\u0E32\u0E41\u0E1F"],r=[et("#2a2430",.9),et("#1f2830",.9),et("#31262a",.9)];for(let o=0;o<26;o++){let a=o/26*6.283,c=15+lt()*3,l=9+lt()*13,h=4.2,u=new hn;u.position.set(Math.cos(a)*c,0,Math.sin(a)*c),u.lookAt(0,0,0),u.add(mt(h,l,4,r[o%3],0,l/2,-2));for(let g=3.4;g<l-1;g+=1.7)for(let v=-1.4;v<=1.4;v+=1.4)lt()<.55&&u.add(mt(.8,1,.06,Jn(lt()<.6?"#ffc27a":lt()<.5?"#8fd8ff":"#ff9ac0",.18+lt()*.5),v,g,.03));let d=i[o%5],f=new je(new sn(o%3?3.1:1,o%3?.85:3),new xi({map:o%3?Rl(s[o%10],{c:d,gl:1,bd:1,bg:"#0a0710"}):Rl("\u0E21\u0E27\u0E22",{c:d,gl:1,bd:1,bg:"#0a0710",w:160,h:420,s:110}),color:new Ee(1.9,1.9,1.9)}));if(f.position.set(o%3?0:1.7,o%3?2.95+lt()*2:4.6,o%3?.45:.7),o%3||(f.rotation.y=.5),u.add(f),o%2){let g=mt(3.6,.08,1.7,et(i[(o+2)%5],.8),0,2.35,.9);g.rotation.x=.2,u.add(g,mt(3.2,.95,.9,et("#4a3426",.8),0,.47,1));for(let v=0;v<4;v++){let m=new je(new ri(.07,8,6),Jn("#ffcf8a",3));m.position.set(-1.3+v*.85,2.1,1.5),u.add(m)}}n.add(u)}for(let o=0;o<9;o++){let a=o/9*6.283,c=a+2.5+lt()*.8;for(let l=1;l<14;l++){let h=l/14,u=Math.cos(a)*13*(1-h)+Math.cos(c)*13*h,d=Math.sin(a)*13*(1-h)+Math.sin(c)*13*h,f=6.6-Math.sin(h*3.14)*1.4,g=new je(new ri(l%3?.05:.2,10,8),Jn(l%3?"#ffd9a0":["#ff5a3c","#ffb03c","#ff3d7f"][o%3],l%3?2.4:1.3));l%3||(g.scale.y=.8),g.position.set(u,f,d),n.add(g)}}Jo(n,Ks(e?330:160,6.6,11.5,0)),Pl(n,Ks(90,7,11.5,1.5)),$_(n,e?900:400)},warehouse(n,e){let t=new je(new sn(60,60).rotateX(-Math.PI/2),fs("concrete","#75695b","#4a4239"));t.receiveShadow=!0,n.add(t);let i=et("#5b382b",.95);i.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 vW;
`+Kn+l.fragmentShader.replace("#include <color_fragment>","{vec2 g=vec2(vW.x+vW.z,vW.y)*vec2(3.6,9.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float m=step(.05,f.x)*step(.12,f.y);float id=h31(vec3(floor(g),2.));diffuseColor.rgb*=mix(1.6,.6+.8*id,m)*(.6+.6*fbm(vW*1.2));}")};for(let l=0;l<4;l++){let h=new hn;h.rotation.y=l*Math.PI/2,h.add(mt(34,10,.5,i,0,5,-17));for(let u=-2;u<=2;u++)if(h.add(mt(.5,10,.6,et("#2b2a2c",.6,.4),u*7,5,-16.5)),u<2){h.add(mt(4,2.4,.1,Jn(l%2?"#5f7fa8":"#40536e",.35),u*7+3.5,6.8,-16.7));for(let d=0;d<4;d++)h.add(mt(.08,2.4,.14,et("#17171a"),u*7+1.9+d*1.05,6.8,-16.65))}n.add(h)}for(let l=-3;l<=3;l++)n.add(mt(34,.35,.25,et("#2a2623",.6,.4),0,9.3,l*5));for(let[l,h]of[[-5,-4],[5,-4],[-5,4],[5,4],[0,-9],[0,0]]){n.add(on(.012,.012,4,et("#111"),l,8,h,5),on(.07,.42,.28,et("#23211f",.5,.5),l,6,h));let u=new je(new ri(.13,12,8),Jn("#ffc27a",5));u.position.set(l,5.87,h),n.add(u),Zo(n,l,5.9,h,l,h,2.6,"#ffb868",.07)}let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.strokeStyle="#aab",r.lineWidth=5,r.beginPath(),r.moveTo(0,0),r.lineTo(64,64),r.moveTo(64,0),r.lineTo(0,64),r.stroke();let o=new as(s);o.wrapS=o.wrapT=_r,o.repeat.set(26,14),o.anisotropy=8;let a=new qn({map:o,transparent:!0,alphaTest:.35,side:Wt,color:"#8d8a86",metalness:.6,roughness:.45});for(let l=0;l<8;l++){let h=l/8*6.283+.39,u=new hn;u.rotation.y=-h;let d=4.35;if(l!=1&&l!=2){let f=new je(new sn(d,2),a);f.rotation.y=Math.PI/2,f.position.set(5.25,1,0),u.add(f)}u.add(on(.05,.05,2.1,et("#3a3a3d",.4,.7),5.25,1.05,d/2)),n.add(u)}let c=et("#6e4d2c",.9);for(let l=0;l<34;l++){let h=lt()*6.283,u=12.5+lt()*2.5,d=.9+lt()*.5,f=mt(d,d,d,c,Math.cos(h)*u,d/2+(lt()<.35?1.1:0),Math.sin(h)*u);f.rotation.y=lt(),n.add(f)}Jo(n,Ks(e?330:170,6.1,11.5,0)),Pl(n,Ks(80,6.4,11,1.55))},rooftop(n,e){let t=new je(new cs(11.5,48).rotateX(-Math.PI/2),fs("roof","#4a4d55","#34373f"));t.receiveShadow=!0,n.add(t),Tm(n,["#05080f","#101a33","#3a2c4a","#7a4a52"],1);for(let l=0;l<48;l++){let h=l/48*6.283;n.add(mt(.12,.12,.12,Jn(l%2?"#ff5a3c":"#ffd08a",3.2),Math.cos(h)*11.2,.3,Math.sin(h)*11.2))}let i=new je(new Ar(11.5,.28,8,64),et("#5a5d66",.8));i.rotation.x=Math.PI/2,i.position.y=.1,n.add(i),n.add(on(11.6,11.6,30,et("#1b1f29",.7),0,-15.1,0,48));let s=new ji(1,1,1);s.translate(0,.5,0);let r=et("#141a26",.35,.3);r.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vL,vNn;varying float vS;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=position*sc;vNn=normal;vS=instanceMatrix[3].x;`),l.fragmentShader=`varying vec3 vL,vNn;varying float vS;
`+Kn+l.fragmentShader.replace("#include <emissivemap_fragment>","{vec2 g=abs(vNn.y)>.5?vec2(0.):vec2(abs(vNn.x)>.5?vL.z:vL.x,vL.y)*vec2(1.25,.8);vec2 f=fract(g);float id=h31(vec3(floor(g),floor(vS)));float w=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.85)*step(.52,id)*step(abs(vNn.y),.5);totalEmissiveRadiance+=w*mix(vec3(1.,.66,.34),vec3(.55,.75,1.),step(.86,id))*(.25+fract(id*17.)*1.0);}")};let o=e?230:140,a=new ks(s,r,o),c=new Nt;for(let l=0;l<o;l++){let h=lt()*6.283,u=28+lt()*95,d=18+lt()*lt()*75;c.position.set(Math.cos(h)*u,-32,Math.sin(h)*u),c.scale.set(6+lt()*9,d,6+lt()*9),c.rotation.y=(lt()*4|0)*.39,c.updateMatrix(),a.setMatrixAt(l,c.matrix)}a.frustumCulled=!1,n.add(a);for(let[l,h]of[[-8.5,-5],[8.8,-4.5],[-6.8,-8]])n.add(mt(2.4,1.5,1.7,et("#5d636d",.5,.5),l,.75,h),on(.55,.55,.12,et("#2a2d33",.4,.6),l,1.56,h));for(let l of[-1,1]){n.add(on(.05,.07,4.6,et("#444a55",.5,.6),l*7.4,2.3,-7.2));let h=mt(.9,.5,.2,Jn("#dfe8ff",4),l*7.4,4.6,-7.1);h.lookAt(0,1,0),n.add(h),Zo(n,l*7.4,4.6,-7.1,0,0,2.4,"#b9ccff",.07)}Jo(n,Ks(e?95:60,7.2,10.2,0)),Pl(n,Ks(34,7.4,10,1.55))},temple(n,e){Tm(n,["#5a6fa0","#d79a86","#ffbf7d","#ffdca0"],0);let t=new je(new cs(60,48).rotateX(-Math.PI/2),et("#7a6a48",1));t.position.y=-.62,n.add(t);let i=new je(new cs(10,8).rotateX(-Math.PI/2),fs("stone","#b09a7c","#8a765c"));i.receiveShadow=!0,n.add(i);let s=et("#a78e70",.95),r=et("#8a7257",.95);n.add(on(10,10.4,.3,s,0,-.155,0,8),on(10.9,11.4,.32,r,0,-.46,0,8));let o=(h,u,d,f,g,v=1)=>{let m=new je(new Er(h.map(p=>new Ve(...p)),28),u);m.position.set(d,f,g),m.scale.setScalar(v),n.add(m)},a=[[3.4,0],[3.4,.7],[3,.8],[3,1.5],[2.6,1.6],[2.7,2.2],[2.3,2.4],[2.35,3.2],[2,4.3],[1.3,5.2],[.9,5.5],[.95,6],[.7,6.1],[.6,6.8],[.45,7.6],[.3,8.8],[.12,10.4],[0,11.5]];o(a,s,0,-.6,-27,1.5),o(a,r,-17,-.6,-24,1.05),o(a,r,17,-.6,-24,1.05),o(a,s,-30,-.6,4,1.2),o(a,s,29,-.6,8,1.2),o(a,r,3,-.6,30,1.2);for(let h=0;h<8;h++){let u=(h+.5)/8*6.283,d=[5,3.1,5.4,1.7,4.6,5.2,2.4,5][h],f=Math.cos(u)*9.2,g=Math.sin(u)*9.2;n.add(mt(1.25,.4,1.25,r,f,.2,g),on(.42,.48,d,s,f,.4+d/2,g,14)),d>4&&n.add(mt(1.15,.35,1.15,r,f,d+.55,g));let v=new je(new ri(.13,8,6),Jn("#ff9a3c",4));v.position.set(Math.cos(u)*7.9,.42,Math.sin(u)*7.9),n.add(v,on(.24,.14,.34,et("#3a2a1e",.7),Math.cos(u)*7.9,.18,Math.sin(u)*7.9,10))}let c=et("#3f4c26",.9,0,{side:Wt}),l=et("#5a4630",1);for(let h=0;h<26;h++){let u=lt()*6.283,d=19+lt()*20,f=6+lt()*5,g=Math.cos(u)*d,v=Math.sin(u)*d,m=on(.13,.24,f,l,g,f/2-.6,v,7);m.rotation.z=(lt()-.5)*.16,n.add(m);for(let p=0;p<11;p++){let M=new sn(.55,3.4,2,6);M.translate(0,1.7,0);let T=M.attributes.position;for(let w=0;w<T.count;w++){let C=T.getY(w);T.setZ(w,C*C*.2-Math.abs(T.getX(w))*.5),T.setX(w,T.getX(w)*(1-C/3.6))}M.computeVertexNormals();let y=new je(M,c);y.position.set(g,f-.6,v),y.rotation.set(1+lt()*.3,p*.571,0,"YXZ"),n.add(y)}}Jo(n,Ks(e?60:40,7.6,9.4,0).filter(h=>h[2]<4))},gym(n,e){let t=new je(new sn(26,26).rotateX(-Math.PI/2),et("#3a3734",.7));t.position.y=-.9,t.receiveShadow=!0,n.add(t);let i=new je(new sn(8.4,8.4).rotateX(-Math.PI/2),fs("canvas","#77828a","#a5392b"));i.receiveShadow=!0,n.add(i),n.add(mt(8.5,.88,8.5,et("#5b1f1a",.8),0,-.45,0)),Sm(n,4.05,["#c4442f","#e8e4da","#2b4f88"]);let s=et("#7c7466",.95),r=et("#6d2c22",.9);for(let l=0;l<4;l++){let h=new hn;h.rotation.y=l*Math.PI/2,h.add(mt(26,8,.4,s,0,3,-13),mt(26,1.5,.44,r,0,-.15,-12.98));for(let u=-1;u<=1;u++)if(l%2==0){h.add(mt(4,2.6,.1,Jn("#dfeaf5",1.05),u*7,4.2,-12.75));for(let d=-2;d<=2;d++)h.add(mt(.07,2.6,.16,et("#2a2a2a"),u*7+d*.95,4.2,-12.7));h.add(mt(4,.07,.16,et("#2a2a2a"),u*7,4.2,-12.7))}else{let d=new je(new sn(2.1,2.9),new qn({map:Rl(["FADE","TITLE","NIGHT"][u+1],{w:300,h:420,s:150,c:["#f2c321","#e8e4da","#fff"][u+1],bg:["#12161d","#a5392b","#1f5a35"][u+1]}),roughness:.8}));d.position.set(u*7,3.7,-12.75),h.add(d)}n.add(h)}let o=et("#7a1f18",.45),a=et("#18191c",.45),c=et("#888",.3,.9);for(let l=0;l<10;l++){let h=l<5,u=(h?-1:1)*8.6,d=-7+l%5*3.3;n.add(on(.2,.2,1.7,l%2?o:a,u,.65,d,20),on(.205,.205,.08,c,u,1.25,d,20),on(.012,.012,4.6,c,u,3.8,d,5))}for(let l of[-8.6,8.6])n.add(mt(.2,.2,18,et("#33363b",.5,.6),l,6.1,-1));for(let l of[-6,0,6])Zo(n,l,5.6,-12.6,l*.5,0,2.6,"#e8f0ff",.05);for(let[l,h]of[[-2,-1.5],[2,-1.5],[-2,2],[2,2]])n.add(mt(1.6,.1,.3,Jn("#fff3dd",2.6),l,6,h))}},Mm=n=>{n.side=Wt};function Tm(n,e,t){let i=new St({side:dn,depthWrite:!1,fog:!1,uniforms:{a:{value:e.map(r=>new Ee(r))},st:{value:t}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Kn+`varying vec3 p;uniform vec3 a[4];uniform float st;void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(a[3],a[2],smoothstep(0.,.09,h));c=mix(c,a[1],smoothstep(.06,.3,h));c=mix(c,a[0],smoothstep(.25,.8,h));float cl=smoothstep(.45,.8,fbm(vec3(d.x*3.,h*14.,d.z*3.)));c=mix(c,mix(a[3],a[2],.5)*1.1,cl*.5*smoothstep(.5,.05,h));if(st<.5){float s=max(0.,dot(d,normalize(vec3(-.35,.14,-1.))));c+=vec3(1.,.7,.35)*(pow(s,900.)*8.+pow(s,18.)*.5);}else{float n=h31(floor(d*190.));c+=step(.9975,n)*vec3(.7,.8,1.)*smoothstep(.1,.5,h);}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),s=new je(new ri(170,32,20),i);n.add(s)}function $_(n,e){let t=new Ct,i=[],s=[];for(let a=0;a<e;a++){let c=(lt()-.5)*18,l=(lt()-.5)*18,h=lt();for(let u of[0,1])i.push(c,u,l),s.push(h)}t.setAttribute("position",new Qe(i,3)),t.setAttribute("aR",new Qe(s,1));let r=new St({transparent:!0,depthWrite:!1,blending:oi,uniforms:{uT:qr},vertexShader:"attribute float aR;uniform float uT;void main(){vec3 q=position;float y=9.-mod(uT*(9.+aR*3.)+aR*90.,9.);q.y=y+q.y*.34;q.x+=q.y*.05;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(vec3(.32,.36,.42)*.5,1.);}"}),o=new Lo(t,r);o.frustumCulled=!1,n.add(o)}var kl=class{constructor(e,t){this.rd=e,this.scene=t,this.g=new hn,t.add(this.g),this.key=new Pr("#fff",300,0,.62,.55,1.6),this.key.castShadow=!0,this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.012,this.key.shadow.camera.near=2,this.key.shadow.camera.far=22,t.add(this.key,this.key.target),this.front=new Pr("#fff",60,0,.5,1,1.2),t.add(this.front,this.front.target),this.hemi=new Oo,t.add(this.hemi),this.fill=new Bo("#fff",.5),t.add(this.fill),this.pm=new Or(e)}load(e,t){if(this.id==e&&this.q==t)return;this.id=e,this.q=t,this.near?.forEach(c=>c.o.material=c.a),this.clones?.forEach(c=>c.dispose()),this.g.traverse(c=>{if(c.geometry){c.geometry.dispose();for(let l of[].concat(c.material))l.map?.dispose(),l.dispose()}}),this.g.clear();let i=Ti[e];Cm[e](this.g,t),this.key.color.set(i.key[0]),this.key.intensity=i.key[1]*.8,this.front.color.set(i.key[0]).lerp(new Ee("#fff"),.4),this.front.intensity=i.front||26,this.key.position.set(...i.pos);let s=t>1?2048:1024;this.key.shadow.mapSize.x!=s&&(this.key.shadow.mapSize.set(s,s),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.hemi.color.set(i.hemi[0]),this.hemi.groundColor.set(i.hemi[1]),this.hemi.intensity=i.hemi[2]*2.6,this.fill.color.set(i.hemi[0]),this.fill.position.set(-i.pos[0],3,6),this.fill.intensity=i.hemi[2]*1.3,this.scene.fog=new Ro(i.fog[0],i.fog[1]),this.scene.background=new Ee(i.fog[0]),$s.uRimA.value.setRGB(...i.rimA).multiplyScalar(.9),$s.uRimB.value.setRGB(...i.rimB).multiplyScalar(.9),this.exp=i.exp,this.g.traverse(c=>{c.isMesh&&!c.isInstancedMesh&&(c.updateMatrix(),c.matrixAutoUpdate=!1)}),this.g.updateMatrixWorld(!0),this.near=[];let r=new Wn,o=new Map;Wr.value=0,this.g.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||c.material.isShaderMaterial)return;r.setFromObject(c);let l=r.min,h=r.max,u=Math.max(l.x,-h.x,0),d=Math.max(l.z,-h.z,0);!u&&!d||Math.hypot(u,d)>14.5||l.y>3.6||h.y<.12||(o.has(c.material)||o.set(c.material,q_(c.material)),this.near.push({o:c,a:c.material,b:o.get(c.material),c:r.getCenter(new U),h:r.getSize(new U).multiplyScalar(.5),r:c.renderOrder}))}),this.clones=[...o.values()];let a=[];this.scene.traverse(c=>{c.isSkinnedMesh&&c.visible&&(a.push(c),c.visible=!1)}),this.env?.dispose(),this.env=this.pm.fromScene(this.scene,.02,.1,200),a.forEach(c=>c.visible=!0),this.scene.environment=this.env.texture,this.scene.environmentIntensity=1.2}update(e,t,i,s,r){if(s){let o=s.matrixWorld.elements,a=s.position,c=-o[8],l=-o[9],h=-o[10],u=f=>(f.x-a.x)*c+(f.y-a.y)*l+(f.z-a.z)*h,d=99;for(let f of r||[t]){let g=u(f);g>.6&&(d=Math.min(d,g))}Wr.value=d<99?d-.38:0;for(let f of this.near||[]){let g=u(f.c)-Math.abs(c)*f.h.x-Math.abs(l)*f.h.y-Math.abs(h)*f.h.z,v=g<Wr.value-.1,m=v?f.b:f.a;f.o.material!==m&&(f.o.material=m,f.o.renderOrder=v?-1:f.r)}this.front.position.copy(s.position).add(new U(-1.2,1.1,0)),this.front.target.position.set(t.x,1.15,t.z)}qr.value+=e,Il.value+=(i-Il.value)*(1-Math.exp(-4*e)),this.key.target.position.set(t.x*.7,.6,t.z*.7)}};var $r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},X_=new Us(-1,1,1,-1,0,1),Wu=class extends Ct{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},Y_=new Wu,Xr=class{constructor(e){this._mesh=new je(Y_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yr=class extends wi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof St?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zs.clone(e.uniforms),this.material=new St({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qo=class extends wi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ll=class extends wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ve);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yr($r),this.copyPass.material.blending=_i,this.clock=new Vo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(o instanceof Qo?i=!0:o instanceof Ll&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fl=class extends wi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Em={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var jr=class n extends wi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,o,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new $t(r,o,{type:Pn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new $t(r,o,{type:Pn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Em;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new St({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zs.clone($r.uniforms),this.blendMaterial=new St({uniforms:this.copyUniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new xi,this._fsQuad=new Xr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new St({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new St({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};jr.BlurDirectionX=new Ve(1,0);jr.BlurDirectionY=new Ve(0,1);var Kr=(n,e,t)=>new U(n,e,t),Ul=class{constructor(e,t){this.cam=t,this.N=420,this.p=Array.from({length:this.N},()=>({l:0})),this.i=0;let i=this.G=new zo;i.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let s=(o,a)=>{let c=new Ki(new Float32Array(this.N*a),a);return c.setUsage(vu),i.setAttribute(o,c),c};this.aP=s("aP",4),this.aV=s("aV",4),this.aC=s("aC",4);let r=new St({transparent:!0,depthWrite:!1,blending:Mc,blendSrc:Tc,blendDst:xr,vertexShader:"attribute vec4 aP,aV,aC;varying vec2 u;varying vec4 c;varying float k;void main(){u=position.xy;c=aC;k=aV.w;vec4 v=viewMatrix*vec4(aP.xyz,1.);vec3 d=(viewMatrix*vec4(aV.xyz,0.)).xyz;float L=length(d.xy);vec2 a=L>.001?d.xy/L:vec2(1.,0.);vec2 b=vec2(-a.y,a.x);v.xy+=a*position.x*(aP.w+L)+b*position.y*aP.w;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 u;varying vec4 c;varying float k;void main(){float d=length(u);float a;vec3 o=c.rgb;if(k<.5){a=smoothstep(1.,.2,abs(u.y))*smoothstep(1.,.3,abs(u.x));}else if(k<1.5){a=smoothstep(1.,.75,d);o*=.35+1.6*smoothstep(.45,.0,length(u-vec2(-.3,.35)))+.5*smoothstep(.6,1.,d);a*=.75;}else{a=pow(max(0.,1.-d),1.6)*.5;}a*=c.a;gl_FragColor=vec4(o*a,k<.5?0.:a);}"});this.mesh=new je(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh),this.rings=Array.from({length:4},()=>{let o=new je(new sn(2,2),new St({transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,uniforms:{t:{value:1},s:{value:0},c:{value:new Ee("#fff")}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Kn+"varying vec2 u;uniform float t,s;uniform vec3 c;void main(){float r=length(u),a=atan(u.y,u.x);float n=vn(vec3(a*14.,s,1.))+.6*vn(vec3(a*37.,s,4.));float o=0.;for(int i=0;i<2;i++){float R=(.18+float(i)*.24)+t*.55;float w=(.055-.02*float(i))*(1.-t);o+=smoothstep(w,w*.3,abs(r-R)-n*.045*(r>R?1.:.4));}float sp=step(.72,vn(vec3(a*22.,s*3.,2.)))*smoothstep(.1+t*.6,.3+t*.6,r)*smoothstep(.55+t*.45,.35+t*.5,r);o=o*.55+sp*.9;gl_FragColor=vec4(c*o*pow(clamp(1.-t,0.,1.),1.3)*.9,1.);}"}));return o.visible=!1,o.renderOrder=6,e.add(o),o}),this.ri=0,this.trails=[0,1].map(()=>{let a=new Ct,c=new Rt(new Float32Array(96),3),l=new Float32Array(64),h=[];for(let d=0;d<16;d++)l.set([d/15,0,d/15,1],d*4),d&&h.push(d*2-2,d*2-1,d*2,d*2-1,d*2+1,d*2);a.setAttribute("position",c),a.setAttribute("uv",new Rt(l,2)),a.setIndex(h);let u=new je(a,new St({transparent:!0,depthWrite:!1,side:Wt,blending:oi,uniforms:{o:{value:0},c:{value:new Ee("#cfe0ff")}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Kn+"varying vec2 u;uniform float o;uniform vec3 c;void main(){float s=smoothstep(.35,.75,vn(vec3(u.y*15.,u.x*1.5,3.)));float a=pow(clamp(1.-u.x,0.,1.),1.4)*s*smoothstep(0.,.15,u.y)*smoothstep(1.,.85,u.y);gl_FragColor=vec4(c*a*o*.8,1.);}"}));return u.frustumCulled=!1,u.visible=!1,u.n=16,u.h=[],e.add(u),u})}add(e,t,i,s,r,o,a=1,c=9.8,l=.5){let h=this.p[this.i=(this.i+1)%this.N];h.x=e.clone(),h.v=t,h.l=h.L=i,h.s=s,h.k=r,h.c=o,h.a=a,h.g=c,h.d=l}hit(e,t,i,s){let r=()=>Math.random()-.5,o=s?10:14+i*26|0,a=new Ee(s?"#ffd9a0":"#f4f8ff"),c=new Ee("#b9c9d8");for(let l=0;l<o;l++){let h=Math.random()*6.283,u=Kr(0,1,0),f=Kr().crossVectors(t,u).normalize().multiplyScalar(Math.cos(h)).add(Kr(0,Math.sin(h),0)).multiplyScalar(2.2+Math.random()*4.5*(.6+i)).addScaledVector(t,Math.random()*.8*2.5);this.add(e.clone().addScaledVector(f,.02),f,.12+Math.random()*.2,.0045+Math.random()*.003,0,a,1.6,2,3)}if(!s)for(let l=0;l<8+i*34;l++){let h=t.clone().multiplyScalar(.6+Math.random()*3.2*(.5+i)).add(Kr(r()*2.4,.4+Math.random()*2.4,r()*2.4));this.add(e.clone().add(Kr(r()*.1,r()*.1,r()*.1)),h,.5+Math.random()*.5,.004+Math.random()*.0085,1,c,1,9.8,.6)}if(!s||i>.5){let l=this.rings[this.ri=(this.ri+1)%4];l.visible=!0,l.position.copy(e),l.quaternion.copy(this.cam.quaternion),l.z=s?.22:.24+i*.42,l.material.uniforms.t.value=0,l.material.uniforms.s.value=Math.random()*50,l.material.uniforms.c.value.set(s?"#ffcf8f":"#eef3ff")}}dust(e,t=8,i="#8c8276"){let s=new Ee(i).multiplyScalar(.35);for(let r=0;r<t;r++){let o=Math.random()*6.283,a=.3+Math.random()*.9;this.add(e.clone().setY(.05),Kr(Math.cos(o)*a,.15+Math.random()*.3,Math.sin(o)*a),.7+Math.random()*.6,.1+Math.random()*.14,2,s,.55,-.15,2.2)}}trail(e,t,i,s,r){let o=this.trails[e];if(s?(o.h.unshift([t.clone(),i.clone()]),o.h.length>o.n&&o.h.pop(),o.material.uniforms.o.value=1,r&&o.material.uniforms.c.value.set(r)):o.fade=1,!s&&(o.material.uniforms.o.value*=.8,o.material.uniforms.o.value<.03)){o.h.length=0,o.visible=!1;return}if(o.h.length<2)return;o.visible=!0;let a=o.geometry.attributes.position;for(let c=0;c<o.n;c++){let l=o.h[Math.min(c,o.h.length-1)];a.setXYZ(c*2,l[0].x,l[0].y,l[0].z),a.setXYZ(c*2+1,l[1].x,l[1].y,l[1].z)}a.needsUpdate=!0}update(e){let t=this.aP.array,i=this.aV.array,s=this.aC.array;for(let r=0;r<this.N;r++){let o=this.p[r];if(o.l>0){o.l-=e,o.v.y-=o.g*e,o.v.multiplyScalar(Math.exp(-o.d*e)),o.x.addScaledVector(o.v,e),o.x.y<.01&&o.k==1&&(o.l=0);let a=Math.max(0,o.l/o.L),c=o.k==0?.028:o.k==1?.006:0;t.set([o.x.x,o.x.y,o.x.z,o.k==2?o.s*(1.8-a):o.s],r*4),i.set([o.v.x*c,o.v.y*c,o.v.z*c,o.k],r*4),s.set([o.c.r,o.c.g,o.c.b,o.a*(o.k==2?Math.sin(a*3.14):Math.min(1,a*2.5))],r*4)}else t[r*4+3]=0,s[r*4+3]=0,i[r*4]=i[r*4+1]=i[r*4+2]=0}this.aP.needsUpdate=this.aV.needsUpdate=this.aC.needsUpdate=!0;for(let r of this.rings)if(r.visible){let o=r.material.uniforms.t;o.value+=e/.34,o.value>=1&&(r.visible=!1),r.scale.setScalar(r.z*(1+o.value*.5))}}},j_={uniforms:{tDiffuse:{value:null},uE:{value:1},uT:{value:0},uP:{value:0},uC:{value:new Ve(.5,.5)},uD:{value:0},uV:{value:1},uF:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uE,uT,uP,uD,uV,uF;uniform vec2 uC;
vec3 ok(vec3 c){vec3 s=clamp(c,0.,60.);float t=s.r+s.g+s.b;return (t>=0.&&t<=180.)?s:vec3(0.);}
vec3 aces(vec3 x){x*=.62;mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-uC;vec3 c;if(uP>.01){c=vec3(0.);for(int i=0;i<7;i++){float t=float(i)/6.;vec2 q=uC+d*(1.-uP*.045*t);c+=vec3(ok(texture2D(tDiffuse,q+d*uP*.007).rgb).r,ok(texture2D(tDiffuse,q).rgb).g,ok(texture2D(tDiffuse,q-d*uP*.007).rgb).b);}c/=7.;}else c=ok(texture2D(tDiffuse,u).rgb);
 c=aces(c*uE*(1.+uF));c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.08-uD*.95);c=mix(c,c*c*(3.-2.*c),.12);c+=vec3(-.006,.0,.012)*(1.-l);
 float v=length((u-.5)*vec2(1.05,1.));c*=1.-uV*smoothstep(.4,1.,v)*.6;float g=fract(sin(dot(gl_FragCoord.xy+fract(uT)*91.7,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.022;gl_FragColor=vec4(c,1.);}`},Nl=class{constructor(e,t,i){this.rd=e,this.scene=t,this.cam=i,this.punch=0,this.n=0,this.dark=0,this.onFail=()=>{}}drop(){this.comp?.renderTarget1.dispose(),this.comp?.renderTarget2.dispose(),this.bloom?.dispose(),this.f?.dispose?.(),this.comp=this.bloom=this.f=null}target(e,t,i,s){let r=this.rd.getContext(),o=new $t(e,t,{type:s,samples:i});try{for(;r.getError(););this.rd.setRenderTarget(o),this.rd.clear();let a=r.checkFramebufferStatus(r.FRAMEBUFFER)==r.FRAMEBUFFER_COMPLETE&&!r.getError();if(this.rd.setRenderTarget(null),a)return o}catch{}return this.rd.setRenderTarget(null),o.dispose(),null}setup(e,t,i,s){let r=[e,t,i,s].join();if(r==this.k)return;this.k=r,this.drop(),this.watch=12,this.dark=0;let o=this.rd;if(this.simple=e<0,o.toneMapping=this.simple?kc:Xn,o.outputColorSpace=this.simple?Qt:yi,this.simple)return;let a=o.getContext(),c=a.getExtension("EXT_color_buffer_float")||a.getExtension("EXT_color_buffer_half_float"),l=0;if(e>0)try{l=Math.min(4,a.getInternalformatParameter(a.RENDERBUFFER,c?a.RGBA16F:a.RGBA8,a.SAMPLES)?.[0]||0)}catch{}let h=Math.round(t*s),u=Math.round(i*s),d=c&&l&&this.target(h,u,l,Pn)||c&&this.target(h,u,0,Pn)||this.target(h,u,0,Yn);if(!d){this.fail();return}if(this.comp=new Dl(o,d),this.comp.setPixelRatio(s),this.comp.setSize(t,i),this.comp.addPass(new Fl(this.scene,this.cam)),e>0&&c){this.bloom=new jr(new Ve(t/2,i/2),.34,.55,.92);let f=this.bloom.materialHighPassFilter;f.fragmentShader=`vec3 ok(vec3 c){vec3 s=clamp(c,0.,60.);float t=s.r+s.g+s.b;return (t>=0.&&t<=180.)?s:vec3(0.);}
`+f.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel=vec4(ok(texture2D(tDiffuse,vUv).rgb),1.);"),this.comp.addPass(this.bloom)}this.f=new Yr(j_),this.comp.addPass(this.f)}fail(){this.simple||(this.k=null,this.onFail())}hit(e,t){if(this.punch=Math.max(this.punch,e),t&&this.f){let i=t.clone().project(this.cam);this.f.uniforms.uC.value.set(i.x*.5+.5,i.y*.5+.5)}}check(){if(this.n++,this.simple||!(this.watch>0?this.n%25==0:this.n%240==0))return;this.watch--;let e=this.rd.getContext(),t=new Uint8Array(4),i=e.drawingBufferWidth,s=e.drawingBufferHeight,r=0;for(let o=1;o<5&&r<9;o++)for(let a=1;a<6;a++)e.readPixels(i*a/6|0,s*(.12+o*.13)|0,1,1,e.RGBA,e.UNSIGNED_BYTE,t),r=Math.max(r,t[0],t[1],t[2]);r<9?(this.watch=Math.max(this.watch,6),++this.dark>=3&&this.fail()):this.dark=0}render(e,t,i=0){if(this.punch*=Math.exp(-7*e),!(!this.simple&&!this.comp))try{if(this.simple)this.rd.toneMappingExposure=t*.95,this.rd.setRenderTarget(null),this.rd.render(this.scene,this.cam);else{let s=this.f.uniforms;s.uT.value+=e,s.uP.value=this.punch,s.uE.value=t,s.uD.value=i,s.uF.value=this.punch*.25,this.comp.render(e)}this.check()}catch(s){console.error(s),this.fail()}}};var zt=(n=0,e=0,t=0)=>new U(n,e,t),Ol=(n,e,t)=>Math.min(t,Math.max(e,n)),Mn=Math.random,ce={P:1,H:2,K:4,R:8,E:16,B:32,F:64,S:128},K_={muay:{sp:"flyknee"},kick:{sp:"spin"},box:{sp:"blackout"}};function ps(n,e,t,i){let s=n=="box";switch(e){case ce.P:return t=="d"?"bodyjab":t=="b"?"backfist":"jab";case ce.H:return t=="f"?"hook":t=="d"?"upper":t=="b"?"bodyhook":"cross";case ce.K:return s?t=="d"?"bodyjab":"bodyhook":t=="f"?"teep":t=="b"?"front":"low";case ce.R:return s?t=="d"?"upper":"overhand":t=="f"?"head":t=="b"?"revround":t=="d"?"low":"body";case ce.E:return s?t=="f"?"hook":"upper":n=="kick"||t=="f"||t=="d"?"knee":"elbow";case ce.S:return t=="f"?"superman":i&&rn[i]?i:K_[n].sp}}var Am=["idle","atk","block","hit","stun","down","up","fade","ko","win","intro"],J_=(n,e)=>Si(js[n],Mi[e]),Bl=class{constructor(e,t,i,s){this.m=e,this.side=t,this.cfg=i,this.style=i.style||"muay",this.stat={pow:5,spd:5,stm:5,def:5,chin:5,...s},this.body=new Hr(e.rd,i,{size:e.q>1?2048:1024}),e.scene.add(this.body.group),this.rig=new Gr(this.body),this.poses={};for(let r in js)this.poses[r]=J_(r,this.style);this.out=new Float32Array(Ys),this.maxHp=100+this.stat.chin*3,this.pos=zt(),this.vel=zt(),this.c={land:0,throw:0,blocks:0,fades:0,perfect:0,counter:0,kd:0,kdd:0,sp:0,best:0,dmg:0,taken:0,by:{},rw:0},this.reset(1)}dispose(){this.m.scene.remove(this.body.group),this.body.dispose()}reset(e){let t=this.side?1:-1;this.pos.set(t*.95,0,0),this.yaw=this.side?-Math.PI/2:Math.PI/2,this.hp=this.maxHp,this.stam=100,e&&(this.meter=0),this.rock=0,this.set("idle"),this.mv=null,this.buf=null,this.combo=0,this.comboT=0,this.hitDone=0,this.fcd=0,this.inv=0,this.blockT=0,this.kb=zt(),this.rig?.reset(),this.rig.pos.copy(this.pos),this.rig.yaw=this.yaw,this.boost=0}set(e,t=0){this.st=e,this.t=0,this.d=t}get opp(){return this.m.f[1-this.side]}busy(){return!["idle","block"].includes(this.st)}fwd(){return zt(Math.sin(this.yaw),0,Math.cos(this.yaw))}start(e){let t=rn[e];if(!t)return;let i=t.sp?0:2.2+t.dmg*.55;this.set("atk"),this.mv=t,this.hitDone=0,this.stam=Math.max(0,this.stam-i*(1.25-this.stat.stm*.05)),t.sp&&(this.meter=0,this.c.sp++,this.m.ev("special",{s:this.side,n:t.n})),this.c.throw++,this.sfx=0}step(e,t){let i=this.opp,s=this.stat;this.t+=e,this.fcd-=e,this.inv-=e,this.comboT>0&&(this.comboT-=e)<=0&&(this.combo=0),this.rock=Math.max(0,this.rock-e*(4+s.chin*.5)),t.press?this.buf={b:t.press,d:t.dir,t:.26}:this.buf&&(this.buf.t-=e)<0&&(this.buf=null);let r=this.st=="idle"||this.st=="block";this.stam=Math.min(100,this.stam+e*(r?(this.st=="block"?7:15)+s.stm*.9:2));let a=Math.atan2(i.pos.x-this.pos.x,i.pos.z-this.pos.z)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),["down","ko","win"].includes(this.st)||(this.yaw+=a*Math.min(1,e*(this.st=="atk"?5:12)));let c=this.fwd(),l=zt(c.z,0,-c.x),h=(1.55+s.spd*.075)*(.72+.28*this.stam/100),u=zt(),d=(.93+s.spd*.018)*(.8+.2*Math.min(1,this.stam/45));if(r){let f=this.buf;if(f){let g=f.b;g==ce.F?this.fcd<=0&&this.stam>10&&(this.buf=null,this.fd=zt().addScaledVector(l,t.sx||(Mn()<.5?-1:1)).addScaledVector(c,f.d=="f"?.7:-.75).normalize(),this.set("fade"),this.inv=.3,this.fcd=.55,this.stam-=10,this.c.fades++,this.m.ev("fade",{s:this.side})):g!=ce.S||this.meter>=100?(this.buf=null,this.start(ps(this.style,g,f.d,this.cfg.sp))):(this.buf=null,this.m.ev("nometer",{s:this.side}))}}if(this.st=="idle"||this.st=="block"){t.block&&this.st!="block"?this.set("block"):!t.block&&this.st=="block"&&this.t>.1&&this.set("idle");let f=this.st=="block"?.45:1;u.addScaledVector(c,(t.mx||0)*h*f*(t.mx<0?.86:1)).addScaledVector(l,(t.sx||0)*h*.7*f)}else if(this.st=="atk"){let f=this.mv,g=e*d;this.t+=g-e;let v=this.t,m=this.pos.distanceTo(i.pos),p=f.sp?.62:.7;if(v<f.su){let M=v/f.su,T=f.lunge/f.su*2*M*(f.id=="flyknee"?1.1:1);m>p&&u.addScaledVector(c,T*d)}if(v>=f.su-.1&&!this.sfx&&(this.sfx=1,this.m.ev("swing",{s:this.side,p:f.dmg})),v>=f.su&&v<=f.su+f.ac+g&&!this.hitDone&&this.m.tryHit(this,i,f),this.buf&&v>f.su+f.ac+f.rc*(/[fk]$/.test(f.limb)?this.hitDone?.5:.8:this.hitDone?.1:.55)&&!f.sp)if(this.st="idle",this.buf.b==ce.F&&this.fcd>0)this.buf=null;else return this.step(0,{...t,press:0});v>=f.dur&&this.set("idle")}else if(this.st=="fade"){let f=this.t/.34;u.addScaledVector(this.fd,4.2*Math.max(0,1-f)),(f>=1||this.buf&&f>.55)&&this.set("idle")}else this.st=="hit"?this.t>=this.d&&this.set("idle"):this.st=="stun"?this.t>=this.d&&(this.set("idle"),this.rock=0):this.st=="down"?this.t>this.d&&this.hp>0&&(this.set("up"),this.inv=1.3,this.m.ev("getup",{s:this.side})):this.st=="up"&&this.t>.95&&this.set("idle");this.vel.lerp(u,1-Math.exp(-(this.st=="atk"?30:13)*e)),this.pos.addScaledVector(this.vel,e).addScaledVector(this.kb,e),this.kb.multiplyScalar(Math.exp(-6.5*e))}pose(e){let t=this.rig,i=this.st,s=Mi[this.style],r=13,o=null,a={bounce:this.style=="muay"?5.2:7.4,live:1},c=this.opp,l=1-this.stam/100;if(!(i=="atk"&&this.mv.wrap)){let u=t.cur;for(let d of[3,28,36])u[d]<-3.6&&(u[d]+=6.2832)}if(i=="atk")s=bm(this.mv,this.t,s,this.out),r=Math.min(60,18+this.t*420),o={limb:this.mv.limb,p:c.rig.point(this.mv.at),heel:this.mv.heel,w:this.t<this.mv.su+this.mv.ac&&this.m.reach(this,c,this.mv)?1:0};else if(i=="block")s=this.low?this.poses.blockLow:this.poses.block,r=24,a.bounce=0;else if(i=="fade")s=this.poses.fade,r=22,a.bounce=0;else if(i=="stun")s=this.poses.stun,r=9,t.sp.tr[1]+=Math.sin(this.t*7)*e*9,t.sp.hr[1]+=Math.sin(this.t*5)*e*12,a.bounce=0;else if(i=="down"||i=="ko"){let u=i=="ko"&&this.d<0?0:1;s=this.t<.26&&u?this.poses.fall:this.poses.down,r=this.t<.26?11:9,a={bounce:0,live:i=="ko"?.5:1,limp:1}}else i=="up"?(s=this.t<.42?this.poses.sit:Mi[this.style],r=this.t<.42?8:9,a.bounce=0):i=="win"?(s=this.t%4<2.2?this.poses.win:this.poses.flex,r=5,a.bounce=3):i=="intro"?(s=this.t<1.6?this.poses.rest:this.t<2.6?this.poses.flex:Mi[this.style],r=6,a.bounce=0):i=="hit"&&(r=10,a.bounce=0);t.pos.copy(this.pos),t.yaw=this.yaw,t.update(e,s,r,o,a);let h=this.body.u;h.uSweat.value=.25+.75*Math.min(1,l*.5+(1-this.hp/this.maxHp)*.7),h.uBruise.value+=((1-this.hp/this.maxHp)*1.1-h.uBruise.value)*Math.min(1,e*3),h.uFlash.value.multiplyScalar(Math.exp(-14*e)),this.inv>0&&i=="fade"?h.uFlash.value.setRGB(.25,.5,1.1):this.meter>=100&&h.uFlash.value.lerp(new Ee(.5,.34,.08).multiplyScalar(.45+.35*Math.sin(t.t*7)),.25)}},ea=class{constructor(e,t){this.f=e,this.l=t,this.t=.6,this.q=[],this.in={mx:0,sx:0},this.bt=0}think(e){let t=this.f,i=t.opp,s=this.l,r=this.in;r.press=0;let o=t.pos.distanceTo(i.pos);if(this.t-=e,this.bt-=e,i.st=="down"||i.st=="up"||i.st=="ko")return r.mx=o<1.7?-.8:0,r.sx=0,r.block=!1,this.q.length=0,r;if(i.st=="atk"&&i.t<.05+e&&!this.seen){this.seen=1;let a=Mn(),c=.12+s*.068,l=.01+s*.022;o<1.7&&(a<l&&i.mv.su>.18?this.re=["f",i.mv.su*.45]:a<l+c&&(this.re=["b",Math.max(.02,.13-s*.011)]))}if(i.st!="atk"&&(this.seen=0),this.re&&(this.re[1]-=e)<=0)return this.re[0]=="f"?(r.press=ce.F,r.dir="b",s>4&&(this.q=[[.32,ce.H,""]])):(this.bt=.34+Mn()*.25,s>5&&Mn()<.5&&(this.q=[[.36,ce.P,""],[.2,ce.H,""]])),this.re=null,r;if(r.block=this.bt>0,this.q.length&&!r.block){let a=this.q[0];return(a[0]-=e)<=0&&(this.q.shift(),r.press=a[1],r.dir=a[2]),r.mx=o>1.05?1:0,r}if(this.t<=0){let a=t.style=="box",c=a?1.12:1.38;if(this.t=(.95-s*.062)*(.5+Mn()*.9),t.stam<28&&Mn()<.7)return r.mx=-1,r.sx=Mn()<.5?1:-1,r;if(o<c+.12){let h=[[[0,ce.P,""]],[[0,ce.P,""],[.2,ce.H,""]],[[0,ce.K,""]],[[0,ce.R,""]],[[0,ce.K,"f"]],[[0,ce.P,""],[.18,ce.H,""],[.26,ce.K,""]],[[0,ce.H,"f"],[.3,ce.H,""]],[[0,ce.E,""],[.28,ce.E,"f"]],[[0,ce.P,""],[.18,ce.H,""],[.27,ce.H,"f"],[.33,ce.R,""]],[[0,ce.H,"b"],[.32,ce.H,"f"]],[[0,ce.K,""],[.36,ce.R,"f"]],[[0,ce.K,"b"]],[[0,ce.P,""],[.2,ce.P,"b"]],[[0,ce.K,""],[.36,ce.R,"b"]],[[0,ce.P,"d"],[.22,ce.H,"d"],[.34,ce.H,"f"]]],u=Math.min(h.length,3+Math.round(s*1.5));t.meter>=100&&Mn()<.25+s*.05?this.q=[[0,ce.S,Mn()<.5?"f":""]]:Mn()<.5+s*.05&&(this.q=h[Mn()*u|0].map(d=>[...d])),r.mx=Mn()<.3?-.6:0,r.sx=Mn()<.4?(Mn()<.5?1:-1)*.7:0}else r.mx=1,r.sx=Mn()<.3?(Mn()<.5?1:-1)*.6:0}return o<.72&&(r.mx=Math.min(r.mx,-.3)),r}},zl=class{constructor(e,t){Object.assign(this,{rd:e.rd,scene:e.scene,cam:e.cam,fx:e.fx,post:e.post,arena:e.arena,q:e.q,o:t,on:t.on||(()=>{})}),this.f=[],this.f=[new Bl(this,0,t.p1,t.s1),new Bl(this,1,t.p2,t.s2)],this.ai=t.ai==null?null:new ea(this.f[1],t.ai),t.demo&&(this.ai0=new ea(this.f[0],t.demo)),this.spd=1,this.round=1,this.need=t.rounds==1?1:2,this.clock=t.time||75,this.phase="intro",this.pt=0,this.stop=0,this.slow=1,this.slowT=0,this.shake=0,this.cp=zt(0,1.4,5),this.ct=zt(0,1,0),this.cut=null,this.hype=0,this.des=0,this.time=0,this.evq=[],this.bound=["gym","fadedome"].includes(t.arena)?3.45:4.6,this.inputs=[{mx:0,sx:0},{mx:0,sx:0}],t.skipIntro&&(this.phase="ready",this.pt=0);for(let i of this.f)i.set(t.skipIntro?"idle":"intro");this.f.forEach(i=>{i.pose(.016)}),this.fr=zt(0,0,1),this.tr=[0,0]}setAuto(e,t){this.ai0=e?new ea(this.f[0],t):null,Object.assign(this.inputs[0],{mx:0,sx:0,block:!1,press:0})}dispose(){this.f.forEach(e=>e.dispose()),this.fx.trails.forEach(e=>{e.visible=!1,e.h.length=0})}ev(e,t={}){this.net=="host"&&this.evq.push([e,t.p?.isVector3?{...t,p:[t.p.x,t.p.y,t.p.z]}:t]),this.fire(e,t)}fire(e,t){this.view(e,t),this.on(e,t,this)}reach(e,t,i){return e.pos.distanceTo(t.pos)<=i.rng*(e.rig.s*.5+t.rig.s*.5)+.12&&!["down","ko","up"].includes(t.st)}tryHit(e,t,i){if(!this.reach(e,t,i))return;if(t.inv>0){t.st=="fade"&&!e.hitDone&&(e.hitDone=1,t.c.perfect++,t.boost=1.4,t.meter=Math.min(100,t.meter+22),this.ev("perfect",{s:t.side}),this.slowmo(.35,.5));return}let s=t.fwd().dot(zt().subVectors(e.pos,t.pos).normalize());e.hitDone=1;let r=t.st=="atk"&&t.t<t.mv.su+t.mv.ac,o=t.st=="block"&&s>0&&!i.sp,a=this.o.training,c=i.dmg*(.78+e.stat.pow*.044)*(1.12-t.stat.def*.024)*(.65+.35*Math.min(1,e.stam/50));r&&(c*=1.4),e.boost&&(c*=e.boost,e.boost=0),e.combo>1&&(c*=Math.max(.5,1-.09*(e.combo-1))),c*=(this.o.dmg||1)*.6;let l=t.rig.point(i.at),h=zt().subVectors(t.pos,e.pos).setY(0).normalize(),u=Ol(i.dmg/20,.12,1);if(o){let d=i.at=="leg";t.low=d,c*=d?.4:.14,t.stam=Math.max(0,t.stam-i.dmg*1.1),t.c.blocks++,t.meter=Math.min(100,t.meter+3),t.kb.addScaledVector(h,i.push*1.6),t.rig.kick("hz",-u*3),t.rig.kick("tp",-u*2),t.stam<=0&&(t.set("stun",1.1),t.stam=30,this.ev("guardbreak",{s:t.side}))}else{e.c.land++,e.c.by[i.id]=(e.c.by[i.id]||0)+1,e.c.dmg+=c,t.c.taken+=c,r&&e.c.counter++,e.combo++,e.comboT=1.15,e.c.best=Math.max(e.c.best,e.combo),e.meter=Math.min(100,e.meter+i.st*.8+(r?5:0)),t.meter=Math.min(100,t.meter+i.st*.35),t.kb.addScaledVector(h,i.push*3.4);let d=i.id,f=(i.limb[0]=="r"?1:-1)*(i.rev?-1:1),g=1+u*2.2;i.at=="head"?(t.rig.kick("hy",(i.arc?-f*13:0)*g*.55),t.rig.kick("hp",i.arc?-1:-9*g*.7),t.rig.kick("hr",i.arc?f*4*g:0),t.rig.kick("ty",i.arc?-f*4*g:f*2),t.rig.kick("tp",-3.2*g)):i.at=="chin"?(t.rig.kick("hp",-13*g*.6),t.rig.kick("tp",-5*g)):i.at=="body"?(t.rig.kick("tp",i.id=="teep"||i.id=="spin"?3:5.5*g*.6),t.rig.kick("tr",i.arc?f*4*g*.5:0),t.rig.kick("hz",-4*g*.6),t.rig.kick("hp",3)):(t.rig.kick("kn",5),t.rig.kick("tr",-f*3),t.rig.kick("hx",f*2)),i.at!="leg"&&(t.rock+=c*(i.at=="body"?1.1:1.8)*(1.15-t.stat.chin*.035));let v=t.st;a&&a.inf?t.hp=Math.max(1,t.hp-c*.5):t.hp-=c,t.hp<=0&&!a?(t.hp=0,t.set("ko",1),t.kb.addScaledVector(h,1.6),t.rig.kick("tp",-7),this.slowmo(.16,1.5),this.cine(e,t,1),this.ev("ko",{s:t.side,p:l,dir:h})):i.kd||v=="stun"&&i.dmg>=8?(t.set("down",1.15),t.kb.addScaledVector(h,1.4),t.rig.kick("tp",-6),e.c.kd++,t.c.kdd++,t.rock=0,this.slowmo(.3,.7),this.ev("kd",{s:t.side,p:l})):t.rock>30+t.stat.chin*1.6&&v!="stun"?(t.set("stun",1.35),t.rock=0,this.ev("stun",{s:t.side,p:l})):v!="stun"&&t.set("hit",i.stun*(r?1.35:1)*Math.max(.45,1.08-.08*e.combo))}this.ev("hit",{s:e.side,p:l,dir:[h.x,h.z],pw:u,bl:o,c:r,n:i.n,id:i.id,combo:e.combo,sp:!!i.sp,dmg:Math.round(c)}),this.stop=Math.max(this.stop,o?.035:.045+u*.085),i.sp&&!o&&t.hp>0&&(this.slowmo(.22,.65),this.cine(e,t))}slowmo(e,t){this.net!="guest"&&(this.slow=e,this.slowT=t)}cine(e,t,i){let s=e.fwd(),r=zt(s.z,0,-s.x);r.dot(this.fr)<0&&r.negate();let o=e.pos.clone().lerp(t.pos,.55);this.cut={t:0,d:i?1.5:.62,ko:i,p:o.clone().addScaledVector(r,i?3:2.8).addScaledVector(s,i?.8:.45).setY(i?1.05:1.2),l:o.clone().setY(i?1.05:1.3)}}view(e,t){if(e=="hit"){let i=Array.isArray(t.p)?zt(...t.p):t.p,s=zt(t.dir[0],0,t.dir[1]);this.fx.hit(i,s,t.pw,t.bl),this.post.hit(t.bl?.12:.2+t.pw*.75,i),this.shake=Math.max(this.shake,t.bl?.012:.015+t.pw*.05),this.hype=Math.min(1,this.hype+(t.bl?.03:.1+t.pw*.35));let r=this.f[1-t.s];t.bl||r.body.u.uFlash.value.setRGB(1,1,1).multiplyScalar(.3+t.pw*.5),this.net=="guest"&&(r.rig.kick("hp",-6*t.pw),r.rig.kick("tp",-4*t.pw),r.rig.kick("hy",(Math.random()-.5)*16*t.pw))}(e=="kd"||e=="ko")&&(this.hype=1,setTimeout(()=>{this.f[t.s]&&this.fx.dust(this.f[t.s].pos,16)},e=="ko"?900:350))}snap(){return{r:this.round,c:this.clock,ph:this.phase,pt:this.pt,sl:this.slow,f:this.f.map(e=>[+e.pos.x.toFixed(3),+e.pos.z.toFixed(3),+e.yaw.toFixed(3),Am.indexOf(e.st),+e.t.toFixed(3),e.mv?.id||0,+e.hp.toFixed(1),+e.stam.toFixed(1),+e.meter.toFixed(1),e.c.rw,+e.d.toFixed(2),e.combo,e.low?1:0,e.inv>0?1:0]),e:this.evq.splice(0)}}apply(e){this.round=e.r,this.clock=e.c,e.ph!=this.phase&&(this.phase=e.ph),this.pt=e.pt,this.slow=e.sl,e.f.forEach((t,i)=>{let s=this.f[i];s.tp=zt(t[0],0,t[1]),s.pos.distanceTo(s.tp)>1.2&&s.pos.copy(s.tp),s.yaw=t[2];let r=Am[t[3]];(r!=s.st||Math.abs(s.t-t[4])>.12||t[5]&&s.mv?.id!=t[5])&&(s.st=r,s.t=t[4]),s.mv=t[5]?rn[t[5]]:null,s.hp=t[6],s.stam=t[7],s.meter=t[8],s.c.rw=t[9],s.d=t[10],s.combo=t[11],s.low=t[12],s.inv=t[13]?.1:0});for(let[t,i]of e.e)this.fire(t,i)}roundEnd(e,t){this.phase="end",this.pt=0,e>=0&&this.f[e].c.rw++,this.ev("round",{w:e,why:t,r:this.round})}update(e){e=Math.min(e,.05),this.time+=e;let t=1,i=this.spd;this.slowT>0?(this.slowT-=e*i,t=this.slow):this.slow=1,this.net=="guest"&&(t=this.slow||1);let s=e*t*i;this.stop>0&&(this.stop-=e*i,s=0),this.pt+=e*i;let[r,o]=this.f;if(this.net=="guest")for(let c of this.f)c.t+=s,c.tp&&c.pos.lerp(c.tp,1-Math.exp(-18*e)),c.st=="atk"&&c.mv&&(c.t=Math.min(c.t,c.mv.dur));else{if(this.phase=="intro"&&this.pt>3.4){this.phase="ready",this.pt=0;for(let u of this.f)u.set("idle")}this.phase=="ready"&&(this.rdy||(this.rdy=1,this.ev("ready",{r:this.round})),this.pt>(this.o.training?.5:1.5)&&(this.phase="fight",this.pt=0,this.rdy=0,this.ev("fight")));let c=s,l=[this.inputs[0],this.inputs[1]],h=this.phase=="fight";if(s>0){h&&!this.o.training&&(this.clock-=s),this.ai0&&h&&(l[0]=this.ai0.think(s)),this.ai&&h&&(l[1]=this.ai.think(s)),this.o.dummy&&h&&(l[1]=this.o.dummy(this,s));let u=1;for(;c>1e-5;){let d=Math.min(c,.016666666666666666);c-=d,this.f.forEach((f,g)=>f.step(d,h?u?l[g]:{...l[g],press:0}:{mx:0,sx:0})),u=0,this.collide()}for(let d of this.inputs)d.press=0}if(h&&!this.o.training){if(r.st=="ko"||o.st=="ko"){let u=r.st=="ko"?1:0;this.roundEnd(u,"KO")}else if(this.clock<=0){this.clock=0;let u=r.hp/r.maxHp,d=o.hp/o.maxHp;this.roundEnd(Math.abs(u-d)<.01?r.c.dmg>=o.c.dmg?0:1:u>d?0:1,"TIME")}}if(this.phase=="end"){let u=r.c.rw>o.c.rw||r.c.rw==o.c.rw&&r.hp>o.hp?0:1,d=this.f[r.hp<=0?1:o.hp<=0?0:u];if(this.pt>1.9&&d.st=="idle"&&d.set("win"),this.pt>4.4)if(Math.max(r.c.rw,o.c.rw)>=this.need)this.phase="over",this.ev("over",{w:r.c.rw>=this.need?0:1});else{this.round++,this.clock=this.o.time||75;let f=this.f.map(g=>g.meter);this.f.forEach((g,v)=>{g.reset(),g.meter=f[v]}),this.phase="ready",this.pt=0,this.cut=null}}}if(this.f.forEach(c=>c.pose(s>0?s:e*.04)),this.f.forEach((c,l)=>{if(c.st=="atk"&&c.t>c.mv.su-.13&&c.t<c.mv.su+c.mv.ac+.05){let u=c.mv.limb,d=c.rig.point(u),f=u[1]=="f"?c.rig.wp[u[0]=="r"?25:20]:u[1]=="h"?c.rig.wp[u[0]=="r"?15:9]:c.rig.wp[u[1]=="k"?u[0]=="r"?23:18:13];s>0&&this.fx.trail(l,d,d.clone().lerp(f,.3),!0,c.mv.sp?"#ffd27a":"#cfe0ff")}else this.fx.trail(l,null,null,!1)}),this.phase=="fight")for(let c of this.f)for(let l of c.rig.feet)l.t>0&&l.t<.05&&this.o.arena!="gym"&&Math.random()<.3&&this.fx.dust(l.p,1);this.fx.update(s>0?s:e*.15),this.hype=Math.max(this.phase=="end"?.8:0,this.hype-e*.5),this.camera(e);let a=r.pos.clone().lerp(o.pos,.5);this.arena.update(e*Math.max(t,.3),a,this.hype,this.cam,[r.pos,o.pos]),this.post.render(e,this.arena.exp,this.des)}collide(){let[e,t]=this.f,i=zt().subVectors(t.pos,e.pos).setY(0),s=i.length()||.01,r=e.st=="down"||t.st=="down"||e.st=="ko"||t.st=="ko"?.4:.58;s<r&&(i.multiplyScalar((r-s)/2/s),e.pos.sub(i),t.pos.add(i));for(let o of this.f){let a=this.bound;if(this.o.arena=="gym"||this.o.arena=="fadedome")o.pos.x=Ol(o.pos.x,-a,a),o.pos.z=Ol(o.pos.z,-a,a);else{let c=Math.hypot(o.pos.x,o.pos.z);c>a&&o.pos.multiplyScalar(a/c)}}}camera(e){let[t,i]=this.f,s=t.pos.clone().lerp(i.pos,.5),r=zt().subVectors(i.pos,t.pos).setY(0),o=r.length();r.normalize();let a=zt(-r.z,0,r.x);a.dot(this.fr)<0&&a.dot(this.fr)>-.2&&a.copy(this.fr),this.fr.lerp(a,1-Math.exp(-2.4*e)).normalize();let c=this.cam.aspect,l=this.cam.fov*Math.PI/360,h=(o+1.55)/2/Math.tan(l)/c,u=innerHeight<440&&c>1.2,d=u?4.55:3.75,f=Ol(Math.max(h,d),d,c<.8?9:6.4),g=s.clone().addScaledVector(this.fr,f).setY((u?1.42:1.25)+f*.045),v=s.clone().setY(c<.8?.72:u?1.36:1.1),m=5;if(this.phase=="intro"){let y=this.pt<1.7?0:1,w=this.f[y],C=this.pt-(y?1.7:0),R=w.fwd(),D=zt(R.z,0,-R.x);D.dot(this.fr)<0&&D.negate();let _=w.rig.s;g=w.pos.clone().addScaledVector(R,1.5-C*.12).addScaledVector(D,.75-C*.2).setY((1.42+C*.05)*_),v=w.pos.clone().setY(1.42*_),m=99}if(this.phase=="end"&&this.pt>1.9){let y=this.f[t.st=="win"?0:1],w=this.pt-1.9;g=y.pos.clone().addScaledVector(y.fwd().applyAxisAngle(zt(0,1,0),-.5+w*.22),2.5).setY(.8+w*.12),v=y.pos.clone().setY(1.3),m=this.pt<2?99:6}if(this.cut){let y=this.cut;y.t+=e,y.t<y.d?(g=y.p.clone().add(zt(y.t*.18,y.t*.05,0)),v=y.ko?i.st=="ko"?i.rig.wp[3].clone().lerp(y.l,.4):t.rig.wp[3].clone().lerp(y.l,.4):y.l,m=y.t<e*1.5?99:8):(this.cut=null,m=99)}let p=m>50?1:1-Math.exp(-m*e);this.cp.lerp(g,p),this.ct.lerp(v,p),this.shake*=Math.exp(-9*e);let M=this.shake,T=this.time*60;this.cam.position.copy(this.cp).add(zt(Math.sin(T*1.7)*M,Math.sin(T*2.3)*M,0)),this.cam.lookAt(this.ct),this.cam.updateMatrixWorld(),this.des+=((this.phase=="end"&&this.pt<1.5&&(t.st=="ko"||i.st=="ko")?.55:0)-this.des)*Math.min(1,e*6)}};var pn=n=>({g:"m",tone:.66,race:{af:1,as:0,ca:0},mus:.78,wt:-.15,ht:1.83,def:.75,face:{},hair:{style:"twists",color:"#0d0a09",len:.45,fade:1},beard:"none",browT:1,eye:"#3a2414",top:"none",hands:"wraps",handC:"#f0c02a",handC2:"#f0c02a",ankles:"wraps",ankC:"#e8e4da",ankC2:"#e8e4da",shorts:"muay",shC:"#1f5a35",shC2:"#f2c321",wbC:"#f2c321",style:"muay",tatA:"none",tatL:"none",tatC:"none",tatB:"none",...n}),mn={kai:pn({id:"kai",name:'Kai "Eight Limbs" Mercer',nick:"KAI",armband:1,abC:"#1f5a35",abC2:"#f2c321",earring:"gold",face:{jaw:.2,cheek:.35,smile:.5,brow:.35,lips:.1},hair:{style:"twists",color:"#0d0a09",len:.5,fade:1}}),dre:pn({id:"dre",sp:"blackout",name:'Dre "Blackout" Coleman',nick:"DRE",tone:.72,style:"kick",top:"tank",topC:"#15171a",topC2:"#15171a",hands:"gloves",handC:"#15171a",handC2:"#d2452c",ankC:"#15171a",ankC2:"#15171a",shorts:"box",shC:"#b83a26",shC2:"#b83a26",wbC:"#a33220",mus:.85,wt:0,face:{jaw:.45,square:.4,brow:.75,smile:-.5,noseW:.2},hair:{style:"twists",color:"#0b0908",len:.7,fade:.9}}),niran:pn({id:"niran",name:"Niran Srisai",nick:"NIRAN",tone:.46,race:{af:0,as:1,ca:0},ht:1.74,mus:.75,wt:-.4,hair:{style:"buzz",color:"#0a0808",fade:1},shC:"#a51f2b",shC2:"#f4f0e6",wbC:"#f4f0e6",handC:"#f4f0e6",handC2:"#a51f2b",headband:"mongkol",hbC:"#f2c321",hbC2:"#a51f2b",armband:1,abC:"#a51f2b",abC2:"#f4f0e6",tatB:"geometric",tatC:"geometric",pattern:"flames",face:{cheek:.3,jaw:-.1}}),rico:pn({id:"rico",sp:"liver",name:'Rico "Concrete" Valdez',nick:"RICO",tone:.4,race:{af:.15,as:.25,ca:.6},ht:1.78,mus:.85,wt:.35,def:.5,style:"box",hands:"gloves",handC:"#8d1f1f",handC2:"#e8e4da",ankles:"none",shorts:"box",shC:"#14181f",shC2:"#c9a23a",wbC:"#c9a23a",beard:"goatee",hair:{style:"buzz",color:"#100c0a",fade:.4},tatA:"smoke",tatC:"tribal",face:{jaw:.5,noseB:.5,square:.5,brow:.5},scar:1}),mika:pn({id:"mika",name:"Mika Tanaka",nick:"MIKA",g:"f",tone:.2,race:{af:0,as:1,ca:0},ht:1.69,mus:.75,wt:-.3,def:.5,style:"kick",top:"bra",topC:"#e8e4da",topC2:"#2b62b8",hands:"mma",handC:"#1c2230",handC2:"#2b62b8",shC:"#2b62b8",shC2:"#e8e4da",wbC:"#e8e4da",hair:{style:"ponytail",color:"#120d0c",len:.5,fade:1},browT:.7,eye:"#2a1a10",pattern:"bolts",face:{jaw:-.4,lips:.2}}),zuri:pn({id:"zuri",name:'Zuri "Hornet" Okafor',nick:"ZURI",g:"f",tone:.8,ht:1.76,mus:.9,wt:-.2,def:.6,style:"muay",top:"bra",topC:"#15171a",topC2:"#f2a51d",hands:"wraps",handC:"#f2a51d",handC2:"#15171a",shC:"#15171a",shC2:"#f2a51d",wbC:"#f2a51d",hair:{style:"cornrows",color:"#0b0908",len:.6,fade:1},browT:.75,armband:1,abC:"#15171a",abC2:"#f2a51d",earring:"gold",tatL:"geometric",face:{lips:.3,cheek:.5,jaw:-.2}}),anton:pn({id:"anton",name:'Anton "Winter" Volkov',nick:"VOLKOV",tone:.06,race:{af:0,as:0,ca:1},ht:1.93,mus:1,wt:.25,style:"kick",hands:"gloves",handC:"#e8e4da",handC2:"#2b3a55",ankles:"shins",ankC:"#2b3a55",ankC2:"#e8e4da",shorts:"box",shC:"#2b3a55",shC2:"#e8e4da",wbC:"#e8e4da",hair:{style:"mohawk",color:"#b98d4e",len:.3,fade:1},beard:"full",eye:"#5d86a8",tatA:"tribal",tatC:"tribal",face:{jaw:.6,square:.6,brow:.6,noseB:.3,chin:.4}}),marcus:pn({id:"marcus",sp:"haymaker",name:'Marcus "Gravity" Boone',nick:"BOONE",tone:.9,ht:1.98,mus:1,wt:.75,def:.5,style:"box",hands:"gloves",handC:"#5b2a86",handC2:"#ffc94d",shorts:"box",shC:"#5b2a86",shC2:"#ffc94d",wbC:"#ffc94d",ankC:"#15171a",ankC2:"#ffc94d",hair:{style:"bald",color:"#0a0808"},beard:"full",chain:"gold",face:{jaw:.6,noseW:.5,headW:.3,brow:.4}}),sol:pn({id:"sol",sp:"cyclone",name:'Sol "Afterglow" Reyes',nick:"SOL",tone:.52,race:{af:.5,as:.2,ca:.3},ht:1.8,mus:.85,wt:-.3,style:"kick",hands:"mma",handC:"#0e5f63",handC2:"#ff7a3d",shC:"#0e5f63",shC2:"#ff7a3d",wbC:"#ff7a3d",ankC:"#ff7a3d",ankC2:"#0e5f63",hair:{style:"locs",color:"#2a1710",len:.35,fade:1},headband:"band",hbC:"#ff7a3d",beard:"stubble",tatA:"geometric",tatL:"smoke",pattern:"stars",face:{cheek:.3,smile:.3}}),phantom:pn({id:"phantom",name:'Isaiah "The Phantom" Cross',nick:"PHANTOM",tone:.62,ht:1.88,mus:1,wt:0,def:.95,style:"muay",hands:"wraps",handC:"#f4f0e6",handC2:"#15171a",shC:"#0c0d10",shC2:"#f4f0e6",wbC:"#f4f0e6",ankC:"#15171a",ankC2:"#f4f0e6",armband:1,abC:"#15171a",abC2:"#f4f0e6",hair:{style:"twists",color:"#e6e2da",len:.4,fade:1},eye:"#8d9aa6",tatA:"smoke",tatB:"tribal",tatC:"smoke",scar:2,pattern:"bolts",face:{jaw:.4,cheek:.6,brow:.8,chin:.2}}),og:pn({id:"og",name:"Og Dom P",nick:"OG DOM P",tone:.7,ht:1.8,mus:.92,wt:.05,def:.7,style:"box",sp:"money",hands:"gloves",handC:"#0f1013",handC2:"#f2c321",shorts:"box",shC:"#0f1013",shC2:"#f2c321",wbC:"#f2c321",ankC:"#0f1013",ankC2:"#f2c321",hair:{style:"twists",color:"#120d0a",len:.85,fade:1},beard:"full",chain:"gold",earring:"gold",tatA:"smoke",tatC:"tribal",pattern:"stars",face:{jaw:.35,square:.3,brow:.4,smile:.25,lips:.1}}),tempo:pn({id:"tempo",name:'Teresa "Tempo" Quintana',nick:"TEMPO",g:"f",tone:.42,race:{af:.05,as:.35,ca:.6},ht:1.68,mus:.8,wt:-.2,def:.55,style:"box",sp:"liver",top:"tank",topC:"#a51f4b",topC2:"#f1ede3",hands:"gloves",handC:"#a51f4b",handC2:"#f1ede3",ankles:"none",shorts:"box",shC:"#f1ede3",shC2:"#a51f4b",wbC:"#a51f4b",hair:{style:"ponytail",color:"#1a100c",len:.7,fade:1},browT:.8,tatL:"geometric",face:{cheek:.3,jaw:-.2,lips:.2,smile:.2}}),freight:pn({id:"freight",name:'Walt "Freight" Hollis',nick:"FREIGHT",tone:.14,race:{af:0,as:0,ca:1},ht:1.91,mus:.8,wt:1,def:.25,style:"box",sp:"haymaker",hands:"gloves",handC:"#7a1f1a",handC2:"#d9c7a0",shorts:"long",shC:"#24406b",shC2:"#d9c7a0",wbC:"#d9c7a0",ankC:"#e8e4da",hair:{style:"bald",color:"#6d6a66"},beard:"full",tatA:"tribal",tatC:"geometric",scar:2,eye:"#5d86a8",face:{jaw:.6,square:.6,noseB:.7,noseW:.4,brow:.6,headW:.4}}),riptide:pn({id:"riptide",name:'Leilani "Riptide" Kahale',nick:"RIPTIDE",g:"f",tone:.45,race:{af:.1,as:.75,ca:.15},ht:1.72,mus:.85,wt:-.05,def:.55,style:"muay",top:"bra",topC:"#0e5f63",topC2:"#f1ede3",hands:"wraps",handC:"#2ec4c9",handC2:"#0e5f63",shC:"#0e5f63",shC2:"#2ec4c9",wbC:"#f1ede3",ankC:"#2ec4c9",ankC2:"#0e5f63",pattern:"flames",hair:{style:"ponytail",color:"#1d120c",len:1,fade:1},browT:.8,armband:1,abC:"#0e5f63",abC2:"#f1ede3",tatA:"tribal",tatL:"tribal",face:{cheek:.35,lips:.35,smile:.3}}),metronome:pn({id:"metronome",name:'Yusuf "Metronome" Demir',nick:"DEMIR",tone:.26,race:{af:.05,as:.2,ca:.75},ht:1.84,mus:.88,wt:-.1,def:.75,style:"kick",sp:"spin",hands:"gloves",handC:"#e06a1b",handC2:"#15171a",ankles:"shins",ankC:"#e06a1b",ankC2:"#15171a",shorts:"muay",shC:"#15171a",shC2:"#e06a1b",wbC:"#e06a1b",pattern:"stripes",hair:{style:"curls",color:"#17100c",len:.3,fade:1},beard:"stubble",browT:1.4,slit:1,face:{noseB:.5,noseL:.2,jaw:.3,brow:.3,chin:.2}}),canopy:pn({id:"canopy",name:'Tiago "Canopy" Moraes',nick:"CANOPY",tone:.56,race:{af:.5,as:.3,ca:.2},ht:1.79,mus:.72,wt:-.45,def:.85,style:"muay",sp:"cyclone",hands:"mma",handC:"#1f5a35",handC2:"#f2c321",shC:"#2b4f88",shC2:"#2f9b62",wbC:"#f2c321",ankC:"#2f9b62",ankC2:"#f2c321",hair:{style:"mohawk",color:"#e0c48a",len:.7,fade:1},headband:"band",hbC:"#2f9b62",armband:1,abC:"#2f9b62",abC2:"#f2c321",tatB:"smoke",face:{cheek:.4,jaw:-.1,smile:.4,lips:.2}})},Rm=()=>pn({id:"me",name:"New Fighter",nick:"ROOKIE",mus:.7,wt:0,def:.55,face:{},hair:{style:"twists",color:"#0d0a09",len:.4,fade:1}});var Pm=[["super-freak","Super Freak","OG DOM P ft. BankrolTookie"],["on-my-way","On My Way","OG DOM P ft. BankrolTookie"],["lil-phony-homie","Lil Phony Homie","OG DOM P"],["expensive-habits","Expensive Habits","OG DOM P, KT5"],["dump-on-eeemmmmm","Dump On Eeemmmmm","OG DOM P"],["ready-or-not","Ready or Not","OG DOM P"],["early-bird","Early Bird","OG DOM P"],["bankrol","BankRol","OG DOM P, KT5"],["dont-even-try","Don't Even Try","OG DOM P, KT5"],["money-movemeant","Money MoveMeant","OG DOM P"],["fuck-cuh","Fuck Cuh","OG DOM P"],["uhhhhh","Uhhhhh","OG DOM P, KT5"],["5s-trippin","5s Trippin","OG DOM P, BankrolTookie, KT5"],["24-kobe-love","24 Kobe Love","OG DOM P, KT5, BankrolTookie"],["pop-hid","P.O.P H.I.D","OG DOM P, KT5"],["type-shit","Type Shit","OG DOM P, KT5, BankrolTookie"],["i-heart-u","I Heart U","OG DOM P, KT5, BankrolTookie"]];var Oe,Jr,Tn,Ft,Vl,na,ta,Zr,ms=n=>440*2**((n-69)/12);function ia(){if(Oe){Oe.resume?.();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Oe=new n,Jr=Oe.createDynamicsCompressor(),Jr.threshold.value=-10,Jr.ratio.value=5,Jr.connect(Oe.destination),Tn=Oe.createGain(),Tn.gain.value=Ui.m,Zr=Oe.createAnalyser(),Zr.fftSize=64,Tn.connect(Zr),Tn.connect(Jr),Ft=Oe.createGain(),Ft.gain.value=Ui.s,Ft.connect(Jr),Vl=Oe.createBuffer(1,Oe.sampleRate*2,Oe.sampleRate);let e=Vl.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=Oe.createBuffer(2,Oe.sampleRate*1.8,Oe.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let c=0;c<a.length;c++)a[c]=(Math.random()*2-1)*(1-c/a.length)**3.2}na=Oe.createConvolver(),na.buffer=t;let i=Oe.createGain();i.gain.value=.35,na.connect(i),i.connect(Tn);let s=Oe.createBufferSource();s.buffer=Vl,s.loop=!0,s.playbackRate.value=.7;let r=Oe.createBiquadFilter();r.type="bandpass",r.frequency.value=720,r.Q.value=.55,ta=Oe.createGain(),ta.gain.value=0,s.connect(r),r.connect(ta),ta.connect(Ft),s.start()}var Ui={m:.55,s:.9,set(n,e){this[n]=e,Oe&&(n=="m"?Tn:Ft).gain.setTargetAtTime(e,Oe.currentTime,.05),n=="m"&&(xt.el.volume=e)}},Qr=n=>{Oe&&ta.gain.setTargetAtTime(n,Oe.currentTime,.25)},Im=(n,e,t,i,s)=>{let r=Oe.createGain();return r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(i,n+e),r.gain.exponentialRampToValueAtTime(1e-4,n+e+t),r.connect(s),r},On=(n,e,t,i,s,r,o,a)=>{let c=Oe.createBufferSource();c.buffer=Vl;let l=Oe.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(s,n),a&&l.frequency.exponentialRampToValueAtTime(a,n+e),l.Q.value=r,c.connect(l),l.connect(Im(n,.002,e,t,o)),c.start(n,Math.random()),c.stop(n+e+.05)},Vt=(n,e,t,i,s,r,o,a=.002,c=s)=>{let l=Oe.createOscillator();return l.type=e,l.frequency.setValueAtTime(t,n),i&&l.frequency.exponentialRampToValueAtTime(i,n+c),l.connect(Im(n,a,s,r,o)),l.start(n),l.stop(n+a+s+.05),l},jt={hit(n,e){if(!Oe)return;let t=Oe.currentTime;Vt(t,"sine",150-n*50,42,.13+n*.12,.7+n*.5,Ft),On(t,.05+n*.05,.5+n*.45,"lowpass",2600-n*900,.7,Ft,500),On(t,.018,.45,"highpass",3200,.5,Ft),n>.5&&On(t+.01,.22,.28*n,"bandpass",420,.8,Ft,160),e&&(Vt(t,"sine",90,28,.7,1.1,Ft),On(t,.5,.4,"lowpass",900,.5,Ft,120))},block(){if(!Oe)return;let n=Oe.currentTime;Vt(n,"triangle",210,95,.09,.45,Ft),On(n,.06,.32,"bandpass",900,1,Ft,420)},swing(n){if(!Oe)return;let e=Oe.currentTime;On(e,.12+n*.008,.1+n*.007,"bandpass",500+n*10,1.4,Ft,1500-n*30)},fade(){if(!Oe)return;let n=Oe.currentTime;On(n,.28,.28,"bandpass",300,2.5,Ft,3200),Vt(n,"sine",240,880,.25,.1,Ft,.02)},perfect(){if(!Oe)return;let n=Oe.currentTime;[74,81,86].forEach((e,t)=>Vt(n+t*.05,"sine",ms(e),0,.5,.16,Ft)),Vt(n,"sine",70,35,.6,.7,Ft)},bell(n=1){if(Oe)for(let e=0;e<n;e++){let t=Oe.currentTime+e*.28;[[880,.34,1.5],[1318,.2,1.1],[2217,.13,.8],[3110,.07,.45]].forEach(([i,s,r])=>Vt(t,"sine",i,0,r,s,Ft)),On(t,.02,.3,"highpass",4e3,1,Ft)}},cheer(n=1){if(!Oe)return;let e=Oe.currentTime;for(let t=0;t<3;t++)On(e+t*.06,1.3+n,.16*n,"bandpass",620+t*420,.8,Ft,900+t*380)},ui(){if(!Oe)return;let n=Oe.currentTime;On(n,.03,.2,"highpass",2400,1,Ft),Vt(n,"triangle",330,180,.05,.13,Ft)},ok(){if(!Oe)return;let n=Oe.currentTime;[67,74].forEach((e,t)=>Vt(n+t*.07,"triangle",ms(e),0,.18,.16,Ft))},level(){if(!Oe)return;let n=Oe.currentTime;[62,66,69,74,78].forEach((e,t)=>Vt(n+t*.08,"triangle",ms(e),0,.5,.17,Ft))}};var Z_=[{n:"Walkout",a:"Fade FM Originals",g:"Trap",bpm:142,root:38,ch:[0,0,8,7],k:"x.....x...x.....",s:"........x.......",h:"x.x.x.xxx.x.xxxx",b:"x.....x...x...x.",l:[12,null,15,null,19,null,15,14,12,null,null,10,12,null,7,null],lt:"bell",p:1},{n:"Eight Limbs",a:"Fade FM Originals",g:"Muay Thai drums",bpm:118,root:45,ch:[0,0,5,0],k:"x..x..x.x..x..x.",s:"....x..x....x.xx",h:"x.xxx.xxx.xxx.xx",b:"x.......x.....x.",l:[12,14,16,19,16,14,12,null,21,19,16,14,16,null,14,12],lt:"reed",p:0,dr:1},{n:"Concrete Lungs",a:"Fade FM Originals",g:"Drill",bpm:144,root:36,ch:[0,8,5,7],k:"x..x......x..x..",s:"......x.......x.",h:"x..x..x.x..x..xx",b:"x..x..x...x..x..",l:[null,12,null,null,15,null,14,null,null,12,null,11,null,null,8,null],lt:"pluck",p:1},{n:"Midnight Soi",a:"Fade FM Originals",g:"Synthwave",bpm:104,root:33,ch:[0,8,3,10],k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x.",b:"x.xxx.xxx.xxx.xx",l:[24,null,null,27,null,31,null,null,29,null,27,null,24,null,22,null],lt:"saw",p:1},{n:"Corner Stool",a:"Fade FM Originals",g:"Lo-fi",bpm:82,root:41,ch:[0,5,10,3],k:"x......x..x.....",s:"....x.......x..x",h:"x.x.x.x.x.x.x.x.",b:"x......x..x.....",l:[19,null,22,null,null,24,null,22,null,19,null,null,17,null,15,null],lt:"keys",p:2},{n:"Undisputed",a:"Fade FM Originals",g:"Phonk",bpm:132,root:37,ch:[0,0,3,10],k:"x...x...x...x..x",s:"....x.......x...",h:"x.xxx.xxx.xxx.xx",b:"x..x..x.x..x..x.",l:[12,12,null,15,null,12,null,10,12,null,19,null,18,15,12,null],lt:"cow",p:0},{n:"Last Round",a:"Fade FM Originals",g:"Cinematic",bpm:96,root:38,ch:[0,8,3,7],k:"x.......x.x.....",s:"............x...",h:"x.x.x.x.x.x.x.xx",b:"x...x...x...x...",l:[12,15,19,24,19,15,12,15,14,17,20,26,20,17,14,17],lt:"str",p:1,dr:1}],Q_=[0,3,7,10];function e1(n,e,t,i,s,r){let o=ms(i),a=Oe.createGain();a.gain.value=1,a.connect(Tn);let c=Oe.createGain();if(c.gain.value=.5,a.connect(c),c.connect(na),t=="bell")Vt(n,"sine",o,0,.7,r,a),Vt(n,"sine",o*3.01,0,.22,r*.35,a);else if(t=="pluck")Vt(n,"triangle",o,0,.32,r*1.2,a),Vt(n,"square",o,0,.06,r*.2,a);else if(t=="keys"){let l=Vt(n,"sine",o,0,.9,r,a,.006);Vt(n,"triangle",o*2,0,.3,r*.25,a),l.detune.value=Math.random()*14-7}else if(t=="cow")Vt(n,"square",o*1.5,0,.16,r*.38,a),Vt(n,"square",o*2.24,0,.12,r*.26,a);else{let l=Oe.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(t=="reed"?2600:t=="str"?1500:2400,n),l.frequency.exponentialRampToValueAtTime(t=="reed"?1300:600,n+s),l.Q.value=t=="reed"?5:2,l.connect(a);for(let h of t=="reed"?[0]:[-9,8]){let u=Vt(n,"sawtooth",t=="reed"?o*.97:o,t=="reed"?o:0,s,r*.42,l,t=="str"?.03:.01,.05);u.detune.value=h}}}var qu=class{constructor(){this.el=new Audio,this.tracks=[.../claude/.test(location.hostname)?[]:Pm.map(([e,t,i])=>({n:t,g:i,kind:"file",own:1,url:"music/"+e+".m4a"})),...Z_.map(e=>({...e,kind:"syn"}))],this.el.preload="none",this.i=0,this.on=!1,this.el.loop=!1,this.el.volume=.55,this.el.onended=()=>this.next(),this.step=0,this.cb=()=>{}}get cur(){return this.tracks[this.i]}play(){if(ia(),!Oe)return;this.on=!0;let e=this.cur;e.kind=="file"?(clearInterval(this.iv),this.src!=e.url&&(this.src=e.url,this.el.src=e.url),this.el.volume=Ui.m,this.el.play().catch(t=>{t.name=="AbortError"||this.src!=e.url||(this.on=!1,this.cb(t))})):(this.el.pause(),this.nt=Oe.currentTime+.08,clearInterval(this.iv),this.iv=setInterval(()=>this.sched(),30)),this.cb()}pause(){this.on=!1,clearInterval(this.iv),this.el.pause(),this.cb()}toggle(){this.on?this.pause():this.play()}go(e){let t=this.on;this.pause(),this.i=(this.i+e+this.tracks.length)%this.tracks.length,this.step=0,this.src=null,t?this.play():this.cb()}next(){this.go(1)}prev(){this.go(-1)}sel(e){this.go(e-this.i),this.on||this.play()}add(e,t){this.tracks.push({n:e.replace(/\.[^.]+$/,"").slice(0,40),a:"Your music",g:"My songs",kind:"file",url:URL.createObjectURL(t),key:e}),this.cb()}remove(e){let t=this.tracks[e];if(!(t?.kind!="file"||t.own))return e==this.i?this.go(-1):e<this.i&&this.i--,this.tracks.splice(e,1),URL.revokeObjectURL(t.url),this.cb(),t.key}sched(){if(Oe.state!="running"){this.nt=Oe.currentTime+.1;return}for(;this.nt<Oe.currentTime+.16;){this.tick(this.nt);let e=60/this.cur.bpm/4,t=this.cur.g=="Lo-fi"?this.step%2?.82:1.18:1;if(this.nt+=e*t,this.step++,this.step>=1024){this.next();return}}}tick(e){let t=this.cur,i=this.step%16,s=this.step/16|0,r=s%16,o=60/t.bpm/4,a=t.ch[s%4],c=t.root+a,l=s<4,h=r>=12&&r<14&&s>8,u=!l&&!h;if(t.k[i]=="x"&&!h&&!(l&&s<2)&&(Vt(e,"sine",t.dr?170:150,t.dr?62:44,t.dr?.28:.24,.85,Tn),On(e,.012,.2,"highpass",2500,1,Tn)),t.s[i]=="x"&&u&&(On(e,.15,.34,"bandpass",t.dr?900:1900,.7,Tn),Vt(e,"triangle",t.dr?260:210,t.dr?170:140,.1,.3,Tn)),t.h[i]=="x"&&s>=1&&(On(e,i%4==2?.06:.028,.1+(i%2?0:.04),"highpass",8e3,.8,Tn),u&&t.g=="Trap"&&i==14&&s%2))for(let f of[.33,.66])On(e+o*f,.02,.08,"highpass",8500,1,Tn);if(t.b[i]=="x"&&(u||h)){let f=t.g=="Synthwave"?.16:.42;Vt(e,t.g=="Synthwave"?"sawtooth":"sine",ms(c),ms(c)*.985,f,t.g=="Synthwave"?.16:.5,Tn,.004),Vt(e,"triangle",ms(c+12),0,f*.5,.09,Tn)}if(t.p&&i==0){let f=o*15;for(let g of Q_.slice(0,t.p==2?4:3)){let v=Oe.createBiquadFilter();v.type="lowpass",v.frequency.value=l?500:900,v.connect(Tn);let m=Oe.createOscillator(),p=Oe.createOscillator(),M=Oe.createGain();m.type=p.type=t.p==2?"triangle":"sawtooth",m.frequency.value=ms(c+24+(g==3&&[8,3,10].includes(a)?4:g)),p.frequency.value=m.frequency.value,p.detune.value=9,M.gain.setValueAtTime(0,e),M.gain.linearRampToValueAtTime(t.p==2?.05:.026,e+.12),M.gain.setValueAtTime(t.p==2?.05:.026,e+f*.7),M.gain.linearRampToValueAtTime(0,e+f),m.connect(M),p.connect(M),M.connect(v),v.connect(na),m.start(e),p.start(e),m.stop(e+f),p.stop(e+f)}}let d=t.l[(i+(s%4==3?8:0))%16];d!=null&&(r%8>=2||h)&&!(s%8==7&&i>11)&&e1(e,t,t.lt,t.root+24+d,o*2.4,.13)}levels(e=12){if(!Zr||!this.on)return Array(e).fill(0);if(this.cur.kind=="file")return Array.from({length:e},(i,s)=>.3+.5*Math.abs(Math.sin(performance.now()/160+s*1.7)));let t=new Uint8Array(Zr.frequencyBinCount);return Zr.getByteFrequencyData(t),Array.from({length:e},(i,s)=>t[1+s*2]/255)}},xt=new qu;var km=["flyknee","spin","blackout","haymaker","liver","money","cyclone","superman"],gn=(n,e,t,i)=>({t:n,f:e,n:t,x:i}),gs=(n,...e)=>e.reduce((t,i)=>t+(n.by[i]||0),0),$e={ko:gn("Win by knockout",(n,e)=>e.why=="KO"&&e.won?1:0,1,60),fast:n=>gn(`Win a round in under ${n}s`,(e,t)=>t.fast&&t.fast<=n?1:0,1,60),jabs:n=>gn(`Land ${n} jabs`,e=>gs(e,"jab","bodyjab"),n,30),punch:n=>gn(`Land ${n} punches`,e=>gs(e,"jab","bodyjab","cross","hook","bodyhook","upper","overhand","blackout","backfist","superman","haymaker","liver","money"),n,35),kicks:n=>gn(`Land ${n} kicks`,e=>gs(e,"low","body","head","teep","spin","front","revround","cyclone"),n,40),low:n=>gn(`Land ${n} low kicks`,e=>gs(e,"low"),n,35),body:n=>gn(`Land ${n} body shots`,e=>gs(e,"bodyjab","bodyhook","body","teep","knee","spin"),n,40),clinch:n=>gn(`Land ${n} elbows, knees or uppercuts`,e=>gs(e,"elbow","knee","upper","flyknee","blackout"),n,40),power:n=>gn(`Land ${n} power punches`,e=>gs(e,"cross","hook","bodyhook","upper","overhand","backfist"),n,35),combo:n=>gn(`Land a ${n}-hit combo`,e=>e.best,n,45),block:n=>gn(`Block ${n} strikes`,e=>e.blocks,n,35),fade:n=>gn(`Perfect Fade ${n} strike${n>1?"s":""}`,e=>e.perfect,n,55),counter:n=>gn(`Land ${n} counters`,e=>e.counter,n,45),special:n=>gn(`Land your signature move${n>1?` ${n} times`:""}`,e=>gs(e,...km),n,50),stand:gn("Never get knocked down",(n,e)=>e.done?n.kdd==0&&e.won?1:0:(n.kdd,0),1,45),health:n=>gn(`Win a round with ${n}% health left`,(e,t)=>t.bestHp>=n?1:0,1,55),kd:n=>gn("Score a knockdown",e=>e.kd,n,50)},Lm=[()=>$e.ko,()=>$e.fast(35),()=>$e.jabs(8),()=>$e.punch(18),()=>$e.body(8),()=>$e.combo(4),()=>$e.block(8),()=>$e.fade(2),()=>$e.counter(3),()=>$e.special(1),()=>$e.stand,()=>$e.health(60),()=>$e.kd(1),()=>$e.clinch(5)],Hl=[{n:"Eight Count",d:"Everybody starts in the same ring.",f:[{o:"rico",a:"gym",l:1,obj:[$e.jabs(5),$e.punch(12),$e.ko],x:90,s:[["Coach Mae","You want on the Fade circuit? Nobody asks to get on. You get noticed."],["Coach Mae","Rico has never lost a spar in this gym. Go get noticed."],["Rico","I hit like the building fell on you, kid."]],w:"Coach Mae: Huh. Rico is still looking for his mouthpiece. Tomorrow, the Yard."},{o:"zuri",a:"warehouse",l:2,obj:[$e.block(5),$e.body(5),$e.combo(3)],x:110,s:[["Vee Laurent","No cameras, no commission. Just a cage and people who talk."],["Zuri","They call me Hornet. You only hear me after it stings."]],w:"Vee Laurent: The clip has two million views. I run Fade. We should talk."},{o:"sol",a:"warehouse",l:3,obj:[$e.fade(1),$e.kicks(6),$e.ko],x:130,s:[["Vee Laurent","Win tonight and I fly you to Bangkok. Lose and I never met you."],["Sol","No hard feelings. I just really want that plane ticket."]],w:"Sol: Window seat. Take the window seat."}]},{n:"Soi Season",d:"Bangkok teaches you the other four limbs.",f:[{o:"niran",a:"soi",l:4,obj:[$e.low(5),$e.block(8),$e.stand],x:150,s:[["Coach Mae","Rain on the street, no ropes. Keep your feet under you."],["Niran","I had my first fight at eight. This is number two hundred."]],w:"Niran: Two hundred and one, then. Come back tomorrow. I will show you the knee."},{o:"mika",a:"soi",l:5,obj:[$e.counter(2),$e.combo(4),$e.fast(45)],x:170,s:[["Mika","You telegraph your right. I have watched every fight you ever had. Twice."],["Coach Mae","So show her something that is not on tape."]],w:"Mika: Fine. That one was not on tape."},{o:"kai",a:"temple",l:6,obj:[$e.clinch(5),$e.fade(2),$e.ko],x:200,s:[["Kai","Eight limbs. You have been fighting with two and a half."],["Kai","Beat me here and the whole circuit has to say your name."]],w:"Kai: Say it with me. Eight limbs. Now go win something with them."}]},{n:"Skyline",d:"Bigger names. Longer drops.",f:[{o:"marcus",a:"rooftop",l:6,obj:[$e.body(10),$e.stand,$e.special(1)],x:220,s:[["Boone","They call me Gravity. Look over the edge and think about that."],["Coach Mae","Do not trade with him. Fade, then make him pay."]],w:"Boone: Huh. So that is what falling feels like."},{o:"anton",a:"rooftop",l:7,obj:[$e.counter(3),$e.kicks(8),$e.health(40)],x:240,s:[["Volkov","Where I am from, this is warm weather."],["Vee Laurent","He broke two sparring partners this week. The gate loves him."]],w:"Vee Laurent: Coliseum. Saturday. It sold out in nine minutes."},{o:"dre",a:"coliseum",l:8,obj:[$e.combo(5),$e.fade(2),$e.ko],x:280,s:[["Dre","I turn the lights off. That is the whole job."],["Coach Mae","He is the best right hand alive. So be somewhere else when it lands."]],w:"Dre: ...Who turned the lights back on?"}]},{n:"The Fade",d:"One name left above yours.",f:[{o:"kai",a:"coliseum",l:8,obj:[$e.clinch(7),$e.block(10),$e.kd(1)],x:300,s:[["Kai","I taught you that knee. I did not teach you the answer to it."],["Vee Laurent","Winner gets the eliminator. Loser gets a handshake."]],w:"Kai: Now I am going to have to learn the answer."},{o:"dre",a:"fadedome",l:9,obj:[$e.counter(4),$e.special(2),$e.health(35)],x:330,s:[["Dre","I have watched that knockout every night since. Not tonight."],["Coach Mae","The Phantom is in the front row. Do not look at him."]],w:"The Phantom: Finally."},{o:"phantom",a:"fadedome",l:10,obj:[$e.fade(3),$e.combo(5),$e.ko],x:500,s:[["Coach Mae","I trained him before you. He never lost because he never stayed for the hit."],["The Phantom","Thirty-one fights. Nobody has ever touched me twice."],["Coach Mae","Then touch him three times."]],w:"Coach Mae: Best Fade fighter in the world. I should have charged you more."}]}],ci=Hl.flatMap((n,e)=>n.f.map((t,i)=>({...t,ch:e,k:i}))),t1={muay:[["jab","cross"],["jab","cross","low"],["cross","hook","body"]],kick:[["jab","cross"],["jab","cross","low"],["hook","cross","head"]],box:[["jab","cross"],["jab","cross","hook"],["bodyhook","hook","overhand"]]},n1={muay:["low","body","teep","elbow","knee"],kick:["low","body","teep","head","knee"],box:["bodyhook","upper","hook","overhand","bodyjab"]},eo=[{id:"basics",n:"Fundamentals",d:"Straight punches at range.",x:60,m:"idle",t:n=>[{k:"land",id:["jab"],n:5,t:"Land 5 jabs"},{k:"land",id:["cross"],n:5,t:"Land 5 crosses"},{k:"seq",q:["jab","cross"],n:3,t:"Jab, then cross. 3 times"}]},{id:"arsenal",n:"Full Arsenal",d:"One of everything your style has.",x:80,m:"idle",t:n=>n1[n].map(e=>({k:"land",id:[e],n:3,name:e}))},{id:"combos",n:"Combination Work",d:"Link strikes before the hit-stun ends.",x:100,m:"idle",t:n=>t1[n].map(e=>({k:"seq",q:e,n:2})).concat({k:"c",f:e=>e.best,n:5,t:"Land a 5-hit combo"})},{id:"shell",n:"Shell Defense",d:"Your partner throws. You keep your hands up.",x:90,m:"attack",t:n=>[{k:"c",f:e=>e.blocks,n:8,t:"Block 8 strikes"}]},{id:"fade",n:"The Fade",d:"Slip as the strike lands. Time slows, damage goes up.",x:130,m:"attack",t:n=>[{k:"c",f:e=>e.perfect,n:4,t:"Perfect Fade 4 strikes"},{k:"c",f:e=>e.counter,n:3,t:"Land 3 counters"}]},{id:"spinning",n:"Spins and Front Kicks",d:"Hold back and strike. Big risk, big damage.",x:120,m:"idle",t:n=>[{k:"land",id:["backfist"],n:3,t:"Land 3 Spinning Backfists: back + Jab"},...n=="box"?[]:[{k:"land",id:["front"],n:3,t:"Land 3 Front Kicks: back + Low"},{k:"land",id:["revround"],n:3,t:"Land 3 Reverse Roundhouses: back + High"}]]},{id:"power",n:"Signature Move",d:"Fill the meter, then let it go.",x:110,m:"meter",t:n=>[{k:"land",id:km.slice(0,7),n:2,t:"Land your signature move twice"},{k:"land",id:["superman"],n:2,t:"Land 2 Superman Punches: hold forward, press Special"}]},{id:"spar",n:"Open Sparring",d:"Live partner, no clock, no knockouts.",x:0,m:"spar",t:n=>[]}],i1=[[1,"Rookie"],[4,"Prospect"],[8,"Contender"],[12,"Headliner"],[16,"Champion"],[20,"Best Fade Fighter"]],$u=n=>i1.filter(e=>n>=e[0]).pop()[1],vs=n=>90+n*45,Dm=[["pow","Power","Damage on every strike"],["spd","Speed","Hands, feet and footwork"],["stm","Stamina","Gas tank and recovery"],["def","Defense","Damage taken goes down"],["chin","Chin","Health and stun resistance"]],Js=(n,e)=>{let t=Math.min(9,1.5+n*.72);return e=="box"?{pow:t+1,spd:t,stm:t,def:t-.5,chin:t+.5}:e=="kick"?{pow:t,spd:t+1,stm:t,def:t,chin:t}:{pow:t+.5,spd:t,stm:t+.5,def:t,chin:t}},Zs={durag:2,band:2,stars:2,mongkol:3,stripes:3,chain:4,geometric:4,bolts:5,shades:6,smoke:6,flames:7,shins:3},Fm="fade-save-1",ee={me:null,mine:[],act:0,xp:0,lvl:1,sp:0,st:{pow:3,spd:3,stm:3,def:3,chin:3},prog:0,stars:{},drills:{},w:0,l:0,ko:0,pick:"kai",set:{q:null,m:.55,s:.9}};try{let n=JSON.parse(localStorage.getItem(Fm));n&&Object.assign(ee,n)}catch{}var li=()=>{try{localStorage.setItem(Fm,JSON.stringify(ee))}catch{}};function Xu(n){ee.xp+=n;let e=0;for(;ee.xp>=vs(ee.lvl)&&ee.lvl<30;)ee.xp-=vs(ee.lvl),ee.lvl++,ee.sp+=2,e++;return li(),e}var to={muay:[["One-Two",["jab","cross"]],["Chop the Tree",["jab","cross","low"]],["Hook, Line",["jab","hook","low"]],["Open the Ribs",["cross","hook","body"]],["Elbow Room",["jab","cross","elbow"]],["Climb the Ladder",["low","cross","head"]],["Eight Limbs",["jab","cross","elbow","knee"]],["Curtain Call",["jab","cross","hook","S"]]],kick:[["One-Two",["jab","cross"]],["Dutch Classic",["cross","hook","low"]],["Straight Through",["jab","cross","front"]],["Open the Ribs",["jab","hook","body"]],["High Road",["hook","cross","head"]],["Spin Doctor",["jab","cross","backfist"]],["Around the World",["low","cross","revround"]],["Curtain Call",["jab","cross","hook","S"]]],box:[["One-Two",["jab","cross"]],["Double Up",["jab","jab","cross"]],["One-Two-Three",["jab","cross","hook"]],["Down, Up",["bodyjab","cross","hook"]],["Elevator",["jab","upper","hook"]],["Rib Check",["bodyhook","hook","cross"]],["Four on the Floor",["jab","cross","bodyhook","overhand"]],["Curtain Call",["jab","cross","hook","S"]]]};var Yu={kai:{age:27,wt:172,reach:74,from:"New Orleans, Louisiana",rec:"34-5-1",ko:21,since:2016,b:["Kai walked into a Muay Thai gym at fourteen because it was air-conditioned. He left with a black eye and a coach.","At nineteen he moved to Bangkok with one bag, slept above the gym for three years and won a stadium belt on his third try. He came home fighting with all eight limbs and has not been stopped since 2021."],known:"Knees in close and a grin that gets under your skin."},dre:{age:29,wt:178,reach:76,from:"Detroit, Michigan",rec:"29-3-0",ko:25,since:2015,b:["Dre was a Golden Gloves kid who got bored of using half his body. He added kicks at twenty-two and the knockouts doubled.","They call him Blackout after a night in Cleveland when the arena lost power two seconds after he landed. He still says it was him."],known:"The best right hand on the circuit."},niran:{age:31,wt:147,reach:70,from:"Buriram, Thailand",rec:"188-9-2",ko:64,since:2003,b:["Niran had his first fight at eight years old, at a temple fair, for a bag of rice and a radio. His family still has the radio.","Nearly two hundred fights later he has beaten three generations of challengers. He trains at four in the morning and naps before title fights."],known:"Low kicks that end nights early."},rico:{age:33,wt:185,reach:72,from:"San Antonio, Texas",rec:"22-8-1",ko:17,since:2013,b:["Rico poured concrete with his uncles by day and boxed at the Eight Count Gym by night. The nickname came from the job. The reputation came from the gym.","He lost his first three pro fights and won the next eleven. Nobody at Eight Count has ever put him down in a spar."],known:"Body shots and a chin made of sidewalk."},mika:{age:24,wt:132,reach:67,from:"Osaka, Japan",rec:"19-2-0",ko:8,since:2020,b:["Mika studied engineering until she realized fights were a better puzzle. She films every opponent, builds a chart, then beats the chart.","Her two losses came to the same woman. She has watched those tapes more than four hundred times, and the rematch is already booked."],known:"Reading you before you move."},zuri:{age:26,wt:146,reach:71,from:"Lagos, Nigeria",rec:"24-3-0",ko:16,since:2018,b:["Zuri ran track before she fought, and it shows. She closes distance faster than anyone on the roster.","She made her name in cage nights at the Yard, winning six straight without leaving the first round. Vee Laurent signed her on the spot."],known:"Elbows from nowhere."},anton:{age:32,wt:214,reach:79,from:"Murmansk, Russia",rec:"31-6-0",ko:26,since:2014,b:["Anton learned to kick on frozen pads in a navy gym above the Arctic Circle. Everything after that felt soft.","He won two European kickboxing titles, then left because the travel was easy and the opponents were easier. Sparring partners charge him double."],known:"Kicks you hear from the parking lot."},marcus:{age:35,wt:248,reach:82,from:"Memphis, Tennessee",rec:"38-4-0",ko:33,since:2011,b:["Marcus played college football until a knee ended it. He started boxing to rehab and never gave the gym its key back.","He held a heavyweight belt for four years. The nickname Gravity came from a broadcaster, who noticed that everyone who stood near him went down."],known:"One punch. Usually the first one."},sol:{age:25,wt:163,reach:73,from:"San Juan, Puerto Rico",rec:"17-5-2",ko:9,since:2019,b:["Sol grew up between a boxing uncle and a capoeira aunt, and refused to pick one. The style that came out has no name yet.","He is the most watched fighter on the circuit and the least predictable. He has won fights with moves he admits he made up on the way in."],known:"Angles, rhythm and showing off."},phantom:{age:30,wt:188,reach:78,from:"Baltimore, Maryland",rec:"31-0-0",ko:28,since:2017,b:["Isaiah was Coach Mae's first champion. He left her gym without saying goodbye, and neither of them will say why.","Thirty-one fights, thirty-one wins. No opponent has landed two clean shots in a row. He invented the timing everyone now calls the Fade."],known:"Not being there."},og:{age:32,wt:182,reach:75,from:"The Yard",rec:"27-2-0",ko:22,since:2014,b:["Og Dom P came up fighting for the door money at the Yard, with his own songs playing for his walkouts. The crowd learned the words before they learned his record.","He turned down two promoters who wanted to own his name, then built his own team, the MoveMeant, and won eighteen in a row under it. He calls his shots in the hook, then lands one."],known:"A lead hook on beat and a walkout nobody skips."},tempo:{age:28,wt:135,reach:68,from:"Albuquerque, New Mexico",rec:"25-1-1",ko:11,since:2017,b:["Teresa played drums in a mariachi band before she boxed. She still counts bars under her breath, and trainers say you can hear her set you up on the four.","She won a national amateur title at nineteen, then unified two belts at lightweight. Her only loss was a split decision she has never watched."],known:"Volume. A hundred punches a round, all in time."},freight:{age:38,wt:262,reach:81,from:"Gary, Indiana",rec:"44-11-2",ko:39,since:2007,b:["Walt drove trucks for twelve years and fought on weekends wherever the route went. He has knocked people out in twenty-six states.","He retired twice. Both times a younger man said something about his age on camera, and both times Walt drove there overnight."],known:"Slow feet, heavy freight."},riptide:{age:26,wt:141,reach:69,from:"Hilo, Hawaii",rec:"21-4-0",ko:12,since:2018,b:["Leilani surfed big water before she ever wrapped her hands. Her first coach was a lifeguard who taught Muay Thai on the sand.","She fights the way she surfs. She waits, reads the set, then goes all at once. Four of her last five wins ended with a knee."],known:"Patience, then a flood."},metronome:{age:30,wt:170,reach:76,from:"Rotterdam, Netherlands",rec:"41-7-1",ko:23,since:2012,b:["Yusuf comes from the hard Dutch school. Punch to open the door, low kick to take it off the hinges, repeat until the referee objects.","He throws the same four-strike combination in every fight. Everyone knows it is coming. Forty-one of them could not stop it."],known:"The same combination, forever."},canopy:{age:23,wt:158,reach:73,from:"Manaus, Brazil",rec:"16-1-0",ko:13,since:2021,b:["Tiago learned to fight in a river town gym with a dirt floor and one heavy bag. The bag was mostly tape.","He is the youngest fighter on the circuit and the highest jumper. Scouts came to see someone else on his card and left with his number."],known:"Kicks that come over the top."}},ju=n=>{let e=Math.round(n*39.37);return`${e/12|0}'${e%12}"`};var Ku=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return s1(e).buffer}};function s1(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Qu(n){return new Ju(n).unpack()}function ed(n){let e=new Zu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Ju=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Zu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Ku,this._textEncoder=new TextEncoder}};var Nm=!0,Om=!0;function no(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ni(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){sa("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Bm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Nm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function zm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Om=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function sa(){if(typeof window=="object"){if(Nm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function io(n,e){Om&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Vm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(no(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(no(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(no(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=no(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Um(n){return Object.prototype.toString.call(n)==="[object Object]"}function nd(n){return Um(n)?Object.keys(n).reduce(function(e,t){let i=Um(n[t]),s=i?nd(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function td(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?td(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{td(n,n.get(s),t)})}))}function id(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&td(n,a,s)})}),s}var ql={};Ta(ql,{fixNegotiationNeeded:()=>ld,shimAddTrackRemoveTrack:()=>cd,shimAddTrackRemoveTrackWithNative:()=>Gm,shimGetSendersWithDtmf:()=>od,shimGetUserMedia:()=>Gl,shimMediaStream:()=>sd,shimOnTrack:()=>rd,shimPeerConnection:()=>Wl,shimSenderReceiverGetStats:()=>ad});var Hm=sa;function Gl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(v=>g.label.toLowerCase().includes(v)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=i(a.video),Hm("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Hm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function sd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function rd(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ni(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function od(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ad(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>id(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ni(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>id(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Gm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function cd(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Gm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new n.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let v=r(this,g);d[0].apply(null,[v])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=u[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>h.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Wl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function ld(n,e){e.version>102||Ni(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Yl={};Ta(Yl,{shimAddTransceiver:()=>gd,shimCreateAnswer:()=>xd,shimCreateOffer:()=>yd,shimGetDisplayMedia:()=>Wm,shimGetParameters:()=>vd,shimGetStats:()=>ud,shimGetUserMedia:()=>$l,shimOnTrack:()=>hd,shimPeerConnection:()=>Xl,shimRTCDataChannel:()=>md,shimReceiverGetStats:()=>fd,shimRemoveStream:()=>pd,shimSenderGetStats:()=>dd});function $l(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){io("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Wm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function hd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Xl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function ud(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function dd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function fd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ni(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function pd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){io("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function md(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function gd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function vd(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function yd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function xd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var jl={};Ta(jl,{shimAudioContext:()=>Ed,shimCallbacksAPI:()=>Sd,shimConstraints:()=>qm,shimCreateOfferLegacy:()=>Cd,shimGetUserMedia:()=>Md,shimLocalStreamsAPI:()=>_d,shimRTCIceServerUrls:()=>Td,shimRemoteStreamsAPI:()=>bd,shimTrackEventTransceiver:()=>wd});function _d(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function bd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Sd(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Md(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(qm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function qm(n){return n&&n.video!==void 0?Object.assign({},n,{video:nd(n.video)}):n}function Td(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(io("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function wd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Cd(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Ed(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Pd={};Ta(Pd,{removeExtmapAllowMixed:()=>Zl,shimAddIceCandidateNullOrEmpty:()=>ca,shimConnectionState:()=>Jl,shimMaxMessageSize:()=>oa,shimParameterlessSetLocalDescription:()=>la,shimRTCIceCandidate:()=>ra,shimRTCIceCandidateRelayProtocol:()=>Kl,shimSendThrowTypeError:()=>aa});var so=xf(Rd());function ra(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=so.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ni(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Kl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ni(n,"icecandidate",e=>{if(e.candidate){let t=so.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function oa(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=so.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=so.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=so.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function aa(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ni(n,"datachannel",s=>(t(s.channel,s.target),s))}function Jl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Zl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ca(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function la(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var r1=xf(Rd());function $m({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=sa,i=Vm(n),s={browserDetails:i,commonShim:Pd,extractVersion:no,disableLog:Bm,disableWarnings:zm,sdp:r1};switch(i.browser){case"chrome":if(!ql||!Wl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=ql,ca(n,i),la(n,i),Gl(n,i),sd(n,i),Wl(n,i),rd(n,i),cd(n,i),od(n,i),ad(n,i),ld(n,i),ra(n,i),Kl(n,i),Jl(n,i),oa(n,i),aa(n,i),Zl(n,i);break;case"firefox":if(!Yl||!Xl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Yl,ca(n,i),la(n,i),$l(n,i),Xl(n,i),ud(n,i),hd(n,i),pd(n,i),dd(n,i),fd(n,i),md(n,i),gd(n,i),vd(n,i),yd(n,i),xd(n,i),ra(n,i),Jl(n,i),oa(n,i),aa(n,i);break;case"safari":if(!jl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=jl,ca(n,i),la(n,i),Td(n,i),Cd(n,i),Sd(n,i),_d(n,i),bd(n,i),wd(n,i),Md(n,i),Ed(n,i),ra(n,i),Kl(n,i),oa(n,i),aa(n,i),Zl(n,i);break;default:t("Unsupported browser!");break}return s}var o1=$m({window:typeof window>"u"?void 0:window}),Id=o1;function tr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var eh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function a1(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var kd=Id.default||Id,ha=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return kd.browserDetails.browser}getVersion(){return kd.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=kd.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},c1=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Ym=()=>Math.random().toString(36).slice(2),Xm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Ld=class extends eh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Xm,this.browser=ha.getBrowser(),this.browserVersion=ha.getVersion(),this.pack=ed,this.unpack=Qu,this.supports=(function(){let t={browser:ha.isBrowserSupported(),webRTC:ha.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Xm),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ha.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=c1,this.randomToken=Ym}},Bn=new Ld,l1="PeerJS: ";var Dd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[l1,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},ke=new Dd,qd={},h1=Object.prototype.hasOwnProperty,In="~";function pa(){}Object.create&&(pa.prototype=Object.create(null),new pa().__proto__||(In=!1));function u1(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function jm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new u1(t,i||n,s),o=In?In+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Ql(n,e){--n._eventsCount===0?n._events=new pa:delete n._events[e]}function Cn(){this._events=new pa,this._eventsCount=0}Cn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)h1.call(t,i)&&e.push(In?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Cn.prototype.listeners=function(e){var t=In?In+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Cn.prototype.listenerCount=function(e){var t=In?In+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Cn.prototype.emit=function(e,t,i,s,r,o){var a=In?In+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Cn.prototype.on=function(e,t,i){return jm(this,e,t,i,!1)};Cn.prototype.once=function(e,t,i){return jm(this,e,t,i,!0)};Cn.prototype.removeListener=function(e,t,i,s){var r=In?In+e:e;if(!this._events[r])return this;if(!t)return Ql(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Ql(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Ql(this,r)}return this};Cn.prototype.removeAllListeners=function(e){var t;return e?(t=In?In+e:e,this._events[t]&&Ql(this,t)):(this._events=new pa,this._eventsCount=0),this};Cn.prototype.off=Cn.prototype.removeListener;Cn.prototype.addListener=Cn.prototype.on;Cn.prefixed=In;Cn.EventEmitter=Cn;qd=Cn;var nr={};tr(nr,"ConnectionType",()=>xs);tr(nr,"PeerErrorType",()=>Kt);tr(nr,"BaseConnectionErrorType",()=>Fd);tr(nr,"DataConnectionErrorType",()=>$d);tr(nr,"SerializationType",()=>oh);tr(nr,"SocketEventType",()=>ys);tr(nr,"ServerMessageType",()=>wn);var xs=(function(n){return n.Data="data",n.Media="media",n})({}),Kt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Fd=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),$d=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),oh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ys=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),wn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Km="1.5.5",Ud=class extends qd.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Km),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),ke.log("Server message received:",r)}catch{ke.log("Invalid server message",s.data);return}this.emit(ys.Message,r)},this._socket.onclose=s=>{this._disconnected||(ke.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ys.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ke.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ke.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:wn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ys.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},th=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===xs.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ke.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;ke.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(ke.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:wn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ke.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Fd.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ke.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Fd.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ke.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ke.log("Listening for data channel"),e.ondatachannel=o=>{ke.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},ke.log("Listening for remote stream"),e.ontrack=o=>{ke.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===xs.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){ke.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);ke.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ke.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===xs.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:wn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Kt.WebRTC,s),ke.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Kt.WebRTC,i),ke.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();ke.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ke.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:wn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Kt.WebRTC,s),ke.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Kt.WebRTC,i),ke.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;ke.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),ke.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Kt.WebRTC,o),ke.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){ke.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ke.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Kt.WebRTC,t),ke.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ke.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ke.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){ke.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},nh=class extends qd.EventEmitter{emitError(e,t){ke.error("Error:",t),this.emit("error",new Nd(`${e}`,t))}},Nd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},ih=class extends nh{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Vd,da=class da extends ih{get type(){return xs.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||da.ID_PREFIX+Bn.randomToken(),this._negotiator=new th(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ke.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case wn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case wn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:ke.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ke.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Vd=new WeakMap,lo(da,Vd,da.ID_PREFIX="mc_");var sh=da,Od=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Km),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ke.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Bn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Bn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ke.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Hd,Gd,er=class er extends ih{get type(){return xs.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||er.ID_PREFIX+Ym(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new th(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ke.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ke.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ke.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError($d.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case wn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case wn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ke.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Hd=new WeakMap,Gd=new WeakMap,lo(er,Hd,er.ID_PREFIX="dc_"),lo(er,Gd,er.MAX_BUFFERED_AMOUNT=8388608);var rh=er,ma=class extends rh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>rh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ke.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ua=class extends ma{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new eh,this.serialization=oh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Qu(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=a1(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=ed(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ke.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Bd=class extends ma{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=oh.None}},zd=class extends ma{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Bn.chunkedMTU){this.emitError($d.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=oh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Wd,fa=class fa extends nh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Bd,json:zd,binary:ua,"binary-utf8":ua,default:ua},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Bn.CLOUD_HOST,port:Bn.CLOUD_PORT,path:"/",key:fa.DEFAULT_KEY,token:Bn.randomToken(),config:Bn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Bn.CLOUD_HOST?this._options.secure=Bn.isSecure():this._options.host==Bn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ke.setLogFunction(this._options.logFunction),ke.logLevel=this._options.debug||0,this._api=new Od(t),this._socket=this._createServerConnection(),!Bn.supports.audioVideo&&!Bn.supports.data){this._delayedAbort(Kt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Bn.validateId(i)){this._delayedAbort(Kt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Kt.ServerError,s))}_createServerConnection(){let e=new Ud(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ys.Message,t=>{this._handleMessage(t)}),e.on(ys.Error,t=>{this._abort(Kt.SocketError,t)}),e.on(ys.Disconnected,()=>{this.disconnected||(this.emitError(Kt.Network,"Lost connection to server."),this.disconnect())}),e.on(ys.Close,()=>{this.disconnected||this._abort(Kt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case wn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case wn.Error:this._abort(Kt.ServerError,i.msg);break;case wn.IdTaken:this._abort(Kt.UnavailableID,`ID "${this.id}" is taken`);break;case wn.InvalidKey:this._abort(Kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case wn.Leave:ke.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case wn.Expire:this.emitError(Kt.PeerUnavailable,`Could not connect to peer ${s}`);break;case wn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),ke.warn(`Offer received for existing Connection ID:${r}`)),i.type===xs.Media){let c=new sh(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===xs.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{ke.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){ke.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):ke.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){ke.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ke.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new sh(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){ke.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ke.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ke.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;ke.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ke.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ke.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Kt.ServerError,t))}};Wd=new WeakMap,lo(fa,Wd,fa.DEFAULT_KEY="peerjs");var ga=fa;var Jm="fade-kbx1-",Zm="ABCDEFGHJKLMNPQRSTUVWXYZ",ah=class{constructor(e){this.on=e,this.role=null}close(){try{this.c?.close(),this.p?.destroy(),this.bc?.close()}catch{}this.c=this.p=this.bc=null,this.role=null,this.dead=1}send(e){this.bc?this.bc.postMessage({r:this.role,m:e}):this.c?.open&&this.c.send(e)}wire(e){this.c=e,e.on("open",()=>{this.on("open"),this.role=="host"&&this.p?.disconnect()}),e.on("data",t=>this.on("msg",t)),e.on("close",()=>!this.dead&&this.on("lost")),e.on("error",()=>this.on("lost"))}local(e){this.role=e,this.bc=new BroadcastChannel("fade-local"),this.bc.onmessage=t=>{t.data.r!=this.role&&(t.data.m.t=="knock"?(this.send({t:"knock2"}),this.on("open")):t.data.m.t=="knock2"?this.on("open"):this.on("msg",t.data.m))},e=="guest"&&this.send({t:"knock"})}host(e){return new Promise((t,i)=>{this.dead=0,this.role="host",e=e||Array.from({length:4},()=>Zm[Math.random()*Zm.length|0]).join("");let s=this.p=new ga(Jm+e);s.on("open",()=>t(e)),s.on("error",r=>{i(r),this.on("err",r.type)}),s.on("connection",r=>{if(this.c?.open){r.close();return}this.wire(r)})})}join(e){return new Promise((t,i)=>{this.dead=0,this.role="guest";let s=this.p=new ga,r=setTimeout(()=>i({type:"timeout"}),9e3);s.on("open",()=>{let o=s.connect(Jm+e.toUpperCase(),{reliable:!0});this.wire(o),o.on("open",()=>{clearTimeout(r),t()})}),s.on("error",o=>{clearTimeout(r),i(o)})})}async quick(e){for(let t=1;t<=4;t++){e?.(t);try{return await this.join("OPEN"+t),"guest"}catch(i){let s=i?.type;if(this.close(),s!="peer-unavailable"&&s!="timeout")throw i;try{return await this.host("OPEN"+t),"host"}catch(r){if(this.close(),r?.type!="unavailable-id")throw r}}}throw{type:"busy"}}};function ch(n=!0){let e=["M0 0H84V23H29V40H72V62H29V100H0Z","M84 100L118 0H152L183 100H152L147 82H121L115.500 100ZM127 61H141.500L134.600 35Z","M193 0H242Q274 0 274 32V68Q274 100 242 100H193ZM222 23V77H236Q245 77 245 67V33Q245 23 236 23Z","M286 0H372V23H315V39H362V60H315V77H372V100H286Z"],t=[[-6,14,3.2,60],[-6,30,4.2,96],[-6,47,2.6,50],[-6,66,4.4,120],[-6,84,3,74]].map(([r,o,a,c])=>`<rect x="${r}" y="${o}" width="${c}" height="${a}" fill="#000"/>`).join(""),i=[[84,24,150,2.4],[190,52,96,2.6],[84,74,120,2.8],[283,31,46,2.6],[283,69,60,3]].map(([r,o,a,c])=>`<rect x="${r}" y="${o}" width="${a}" height="${c}" fill="#000"/>`).join(""),s=[[-92,6,84,5],[-60,20,56,3],[-130,37,122,6],[-48,52,44,2.6],[-108,58,102,3.6],[-150,73,142,5],[-66,91,62,5]].map(([r,o,a,c],l)=>`<rect ${n?'class="k"':""} x="${r}" y="${o}" width="${a}" height="${c}" fill="url(#fs)"/>`).join("");return`<svg class="logo" viewBox="-70 -6 480 112" role="img" aria-label="Fade"><defs><linearGradient id="fs" x1="0" x2="1"><stop offset="0" stop-color="#f2c321" stop-opacity="0"/><stop offset="1" stop-color="#f2c321"/></linearGradient><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stop-color="#f2c321"/><stop offset=".22" stop-color="#fff3d6"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="fm"><rect x="-10" y="-5" width="400" height="110" fill="#fff"/>${t}${i}</mask></defs><g transform="skewX(-20) translate(36 0)"><g>${s}</g><path d="${e.join("")}" fill="url(#fl)" fill-rule="evenodd" mask="url(#fm)"/></g></svg>`}var it=n=>document.querySelector(n),Dn=it("#ui"),di=it("#hud"),Bi=it("#pad"),ro=(n,e,t)=>new U(n,e,t),Zt=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),mh=matchMedia("(pointer:coarse)").matches,an={bk:'<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg>',nx:'<svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M4 4v16l11-8zM16 4h4v16h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M20 4v16L9 12zM4 4h4v16H4z"/></svg>'},Fe={},xn="home",ve=null,Gt=null,kt=null,ue={},Qm=0,va=1,Xd=0,e0=0,Yd=0,cn=!1,vn=()=>{let n=ee.pick;return n.startsWith("my")?ee.mine[+n.slice(2)]||mn.kai:mn[n]||mn.kai},dh=()=>[...ee.mine.map((n,e)=>["my"+e,n]),...Object.entries(mn)],yn=n=>n.startsWith("my")?ee.mine[+n.slice(2)]:mn[n],ui=n=>n.name.replace(/ ".*?"/,""),oo={muay:"Muay Thai",kick:"Kickboxing",box:"Boxing"},Jd=n=>{if(!n.startsWith("my"))return Yu[n];let e=ee.mine[+n.slice(2)]||{},t=e.bio||{};return{age:t.age||21,wt:t.wt||Math.round((e.g=="f"?21.5:23.5)*e.ht*e.ht*2.2046*(1+(e.mus-.7)*.14+(e.wt||0)*.2)),reach:Math.round(e.ht*39.37*1.03),from:t.from||"Parts unknown",rec:`${ee.w}-${ee.l}-0`,ko:ee.ko,b:[t.text||"The story starts here. Win fights and it writes itself."]}},jd=n=>Jd(n).rec,Ln=n=>{it(".toast")?.remove();let e=document.createElement("div");e.className="toast",e.textContent=n,Dn.append(e),setTimeout(()=>e.remove(),2200)};async function d1(){it("#bl").innerHTML=ch();let n=Fe.rd=new _l({canvas:it("#c"),antialias:!1,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Sc,n.toneMapping=Xn,n.outputColorSpace=yi;let e=new URLSearchParams(location.search);Fe.q=e.has("q")?+e.get("q"):ee.set.q??(mh||navigator.hardwareConcurrency<5?1:2),Ui.m=ee.set.m,Ui.s=ee.set.s,xt.el.volume=Ui.m,Fe.scene=new Is,Fe.cam=new ln(34,1,.05,260),Fe.fx=new Ul(Fe.scene,Fe.cam),Fe.post=new Nl(n,Fe.scene,Fe.cam),Fe.safe=e.has("q")?+e.get("q")<0:!!ee.set.safe,Fe.q=Math.max(0,Fe.q),Fe.post.onFail=()=>{Fe.safe=ee.set.safe=1,li(),ya(),Ln("Switched to simple graphics so this phone can show the fight")},f1(n),Fe.arena=new kl(n,Fe.scene),await Promise.all([ym("body.bin"),document.fonts.load('italic 900 40px "Barlow Condensed"'),document.fonts.load('italic 500 20px "Barlow Condensed"'),document.fonts.load('italic 700 20px "Barlow Condensed"')]),ya(),addEventListener("resize",ya),it("#bt").textContent="Building the arena",await new Promise(t=>setTimeout(t,30)),Mt("home"),requestAnimationFrame(r0),setTimeout(()=>{it("#boot").style.opacity=0,setTimeout(()=>it("#boot").remove(),500)},200),_1(),"serviceWorker"in navigator&&location.protocol=="https:"&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__f={g:Fe,save:ee,get match(){return ve},get stage(){return Gt},go:Mt,start:ir,A:Ut,nav:Pt,GP:Ye,COMBOS:to,BIOS:Yu,keyFor:tf,sigOf:hf,cxp:lf,drawHud:l0,ROSTER:mn,npc:Js,FIGHTS:ci,DRILLS:eo,OBJ:$e,radio:xt,startLocal:t=>D1(t),radioS:xt},window.done=1}function f1(n){n.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();let t=0;try{t=+sessionStorage.getItem("fade-lost")||0,sessionStorage.setItem("fade-lost",t+1)}catch{}if(Fe.lost)return;Fe.lost=1,xt.pause(),Fe.q>0&&!t?ee.set.q=0:(ee.set.q=0,ee.set.safe=1),li();let i=document.createElement("div");i.id="boot",i.innerHTML=`<div>${ch()}</div><p>${t<3?"Restarting on a lighter graphics setting":"This browser ran out of graphics memory. Close other tabs, or open the link in Chrome or Safari."}</p>`,document.body.append(i),t<3&&setTimeout(()=>location.reload(),900)})}function ya(){let n=innerWidth,e=innerHeight;Fe.fix||(va=Math.min(devicePixelRatio||1,Fe.safe?1:[.9,1.5,2][Fe.q])),Fe.rd.setPixelRatio(va),Fe.rd.setSize(n,e,!1),Fe.cam.aspect=n/e,Fe.cam.fov=n<e?42:34,Fe.cam.updateProjectionMatrix(),Fe.post.setup(Fe.safe?-1:Fe.q,n,e,va)}function r0(n){requestAnimationFrame(r0);let e=Math.min(.1,(n-Qm)/1e3||.016);if(Qm=n,!(document.hidden||Fe.lost)){if(Yd+=e,++e0==50){let t=Yd/50;e0=Yd=0,t>.026&&++Xd>1&&va>.62?(va*=.82,Fe.fix=1,Xd=0,ya()):t<.022&&(Xd=0)}I1(),P1()&&k1(e),R1(),ve?((!cn||ve.net)&&ve.update(e),ve&&!di.hidden&&l0(e)):Gt&&Gt.update(e),ba()}}var Zd=class{constructor(e){this.b=[],this.ang=0,this.zoom=0,this.arena=e,this.t=0,this.cp=null,Fe.arena.load(e,Fe.q),Qr(.012)}async set(e,t){this.mode=t,this.want=e;let i=JSON.stringify(e);if(i!=this.k){this.k=i;for(let s=0;s<Math.max(e.length,this.b.length);s++){let r=e[s],o=this.b[s];if(!r){o&&(Fe.scene.remove(o.body.group),o.body.dispose(),this.b[s]=null);continue}let a=JSON.stringify(r);if(!(o&&o.k==a))if(o)o.body.set(r),o.rig.setBody(o.body),o.k=a;else{let c=new Hr(Fe.rd,r,{size:Fe.q>1?2048:1024});Fe.scene.add(c.group),this.b[s]={body:c,rig:new Gr(c),k:a,pt:0}}}this.b=this.b.filter(Boolean)}}dispose(){this.b.forEach(e=>{Fe.scene.remove(e.body.group),e.body.dispose()}),this.b=[]}update(e){this.t+=e;let t=this.b.length,i=innerWidth<innerHeight;this.b.forEach((c,l)=>{let h=c.rig,u=c.body.cfg.style||"muay",d=Mi[u],f={bounce:u=="muay"?5:7},g=this.ang;this.mode=="create"?(d=Si(js.rest,Mi[u]),f.bounce=0,this.zoom<.5&&this.t%9>5.5&&(d=Si(js.flex,Mi[u]))):this.mode=="talk"&&(d=this.t<1.6?Si(js.flex,Mi[u]):Mi[u]),t==2?(h.pos.set(l?.62:-.62,0,0),h.yaw=l?-1:1):(h.pos.set(0,0,0),h.yaw=(this.mode=="create"?0:-.35)+g),h.update(e,d,7,null,f)});let s=(this.b[0]?.body.cfg.ht||1.8)/1.8,r,o;if(t==2)r=ro(0,1.35,i?5.6:4.2),o=ro(0,i?.75:.72,0);else{let c=this.zoom,l=(i?5:3.9)*(1-c)+(i?1.75:1.25)*c,h=1*s*(1-c)+1.63*s*c,u=i?0:-(l*(this.mode=="create"||this.mode=="panel"?.25:.24)),d=i?-(l*(this.mode=="home"?.13:this.mode=="talk"?.04:.2)):0;r=ro(u*.4,h+.15+d,l),o=ro(u,h+d,0)}this.cp||(this.cp=r.clone(),this.cl=o.clone());let a=1-Math.exp(-5*e);this.cp.lerp(r,a),this.cl.lerp(o,a),Fe.cam.position.copy(this.cp).add(ro(Math.sin(this.t*.4)*.04,Math.sin(this.t*.31)*.02,0)),Fe.cam.lookAt(this.cl),Fe.cam.updateMatrixWorld(),Fe.fx.update(e),Fe.arena.update(e,ro(0,0,0),.05,Fe.cam),Fe.post.render(e,Fe.arena.exp)}},Ci=(n,e,t="coliseum")=>{ve&&(ve.dispose(),ve=null),di.hidden=Bi.hidden=!0,(!Gt||Gt.arena!=t)&&(Gt?.dispose(),Gt=new Zd(t)),Gt.set(n,e),e!="create"&&(Gt.zoom=0,Gt.ang=0)},Oi=(n,e="home")=>`<div class="top"><button class="bk" data-a="go:${e}" aria-label="Back">${an.bk}</button><h2>${n}</h2></div>`,_t=(n,e,t="")=>`<button class="btn ${t}" data-a="${e}"><span>${n}</span></button>`,Qd=(n,e)=>`<ul class="ob">${n.map((t,i)=>`<li class="${e?.[i]?"ok":""}">${t.t}</li>`).join("")}</ul>`,ef=()=>`<div class="radio"><button data-a="go:radio" aria-label="Open radio"><div class="eq">${"<i></i>".repeat(6)}</div></button><button class="t" data-a="go:radio"><b id="rn"></b><span id="ra"></span></button><div class="ctl"><button data-a="r:prev" aria-label="Previous track">${an.prev}</button><button data-a="r:play" id="rp" aria-label="Play or pause"></button><button data-a="r:next" aria-label="Next track">${an.next}</button></div></div>`,o0={home(){Ci([vn()],"home");let n=ci[Math.min(ee.prog,ci.length-1)];return`<div class="home">${ch()}<nav class="menu"><button data-a="go:career">Career<small>${ee.prog>=ci.length?"Undisputed":"Fight "+(ee.prog+1)+": "+ui(mn[n.o])}</small></button><button data-a="go:quick">Quick Fight</button><button data-a="go:sim">Simulation</button><button data-a="go:training">Training</button><button data-a="go:online">Online</button><button data-a="go:fighters">Create Fighter</button><button data-a="go:settings">Settings</button></nav>${ef()}</div><button class="chip" data-a="go:stats"><b>${$u(ee.lvl)}</b><span>Level ${ee.lvl}${ee.sp?` \xB7 ${ee.sp} points to spend`:""}</span><div class="bar"><i style="width:${ee.xp/vs(ee.lvl)*100}%"></i></div></button>`},radio(){return`<div class="panel">${Oi("Fade FM")}${ef()}<div class="scroll">${xt.tracks.map((n,e)=>`<button class="item ${e==xt.i?"on":""}" data-a="r:sel:${e}">${n.kind=="file"&&!n.own?`<span class="r" data-a="r:del:${e}">Remove</span>`:""}<h3>${Zt(n.n)}</h3><p>${n.g}</p></button>`).join("")}</div><div class="row">${_t("Add your songs","r:add","q")}</div></div>`},stats(){return`<div class="panel">${Oi("Your record")}<div class="scroll"><h3>${$u(ee.lvl)}, level ${ee.lvl}</h3><p style="color:var(--dim);margin:4px 0 14px">${ee.w} wins, ${ee.l} losses, ${ee.ko} by knockout</p><p style="margin-bottom:12px">${ee.sp?`${ee.sp} skill points to spend`:"Win fights, hit objectives and finish drills to earn skill points."}</p>${Dm.map(([n,e,t])=>`<div class="st"><b>${e}</b><div class="bar"><i style="width:${ee.st[n]*10}%"></i></div><span>${ee.st[n]}</span>${ee.sp&&ee.st[n]<10?`<button class="pl" data-a="sp:${n}" aria-label="Add ${e}">+</button>`:"<span></span>"}</div><p style="color:var(--dim);font-size:15px;margin:-4px 0 12px">${t}</p>`).join("")}</div></div>`},fighters(){return Ci([vn()],"panel"),`<div class="panel">${Oi("Fighters")}<div class="row">${_t("Bio","bio:"+ee.pick)}${_t("New fighter","new","go")}${ee.pick.startsWith("my")?_t("Edit","edit","q")+_t("Delete","del","q"):_t("Copy","copy","q")}</div><div class="scroll">${dh().map(([n,e])=>`<button class="item ${n==ee.pick?"on":""}" data-a="pick:${n}"><span class="r">${jd(n)}</span><h3>${Zt(e.name)}</h3><p>${oo[e.style]}, ${ju(e.ht)}, ${Jd(n).wt} lb</p></button>`).join("")}</div></div>`},bio(){let n=ue.bio,e=yn(n)||mn.kai,t=Jd(n),i=dh().map(r=>r[0]);Ci([e],"panel");let s=(r,o)=>`<div><span>${r}</span><b>${o}</b></div>`;return`<div class="panel"><div class="top"><button class="bk" data-a="go:${ue.bk||"fighters"}" aria-label="Back">${an.bk}</button><h2>${Zt(ui(e))}</h2><span class="sp"></span><button class="bk" data-a="bioN:-1" aria-label="Previous fighter">${an.bk}</button><button class="bk" data-a="bioN:1" aria-label="Next fighter">${an.nx}</button></div><div class="scroll"><p class="nn">${(e.name.match(/"(.*?)"/)||[])[1]?`&ldquo;${Zt(e.name.match(/"(.*?)"/)[1])}&rdquo;, `:""}${oo[e.style]}</p><div class="tale">${s("Record",t.rec)}${s("Knockouts",t.ko)}${s("Age",t.age)}${s("Height",ju(e.ht))}${s("Weight",t.wt+" lb")}${s("Reach",t.reach+'"')}</div>${t.b.map(r=>`<p class="bt">${Zt(r)}</p>`).join("")}<div class="lns"><p class="ln"><span>Special move</span><b>${rn[ps(e.style||"muay",ce.S,"",e.sp)].n}</b></p><p class="ln"><span>From</span><b>${Zt(t.from)}</b></p>${t.since?`<p class="ln"><span>Fighting since</span><b>${t.since}</b></p>`:""}${t.known?`<p class="ln"><span>Known for</span><b>${Zt(t.known)}</b></p>`:""}</div><div class="row" style="margin:14px 0">${n==ee.pick?"":_t("Fight as "+Zt((e.nick||ui(e)).split(" ")[0]),"useF:"+n,"go")}${n.startsWith("my")?_t("Edit bio","editB:"+n,"q"):""}</div></div></div>`},create(){return Ci([ue.c],"create"),Gt.zoom=["Face","Hair"].includes(ue.tab)?1:0,`<div class="panel"><div class="top"><button class="bk" data-a="go:fighters" aria-label="Back">${an.bk}</button><input type="text" id="nm" maxlength="26" value="${Zt(ue.c.name)}" aria-label="Fighter name">${_t("Save","savef","go")}</div><div class="tabs">${Object.keys(t0).map(n=>`<button class="${n==ue.tab?"on":""}" data-a="tab:${n}">${n}</button>`).join("")}</div><div class="scroll" id="ed">${t0[ue.tab]().join("")}</div></div>`},career(){Ci([vn()],"panel");let n=0;return`<div class="panel">${Oi("Career")}<div class="scroll">${Hl.map((e,t)=>`<h2 style="font-size:27px;margin:${t?18:2}px 0 2px">${e.n}</h2><p style="color:var(--dim);margin-bottom:8px">${e.d}</p>${e.f.map(i=>{let s=n++,r=ee.stars[s]||[],o=s>ee.prog;return`<button class="item ${s==ee.prog?"on":s<ee.prog?"dn":"lk"}" ${o?"disabled":""} data-a="cf:${s}"><span class="r">${s<ee.prog?"Won":"+"+i.x+" XP"}</span><h3>${mn[i.o].name}</h3><p>${Ti[i.a].n}</p>${o?"":Qd(i.obj,r)}</button>`}).join("")}`).join("")}</div></div>`},say(){let n=ci[ue.k],[e,t]=n.s[ue.i];Ci([mn[n.o]],"talk",n.a),Gt.t=Gt.t||0;let i=ue.i==n.s.length-1;return`<div class="vs"><h2>${mn[n.o].name}</h2><p>${Hl[n.ch].n}, ${Ti[n.a].n}</p></div><div class="say"><b>${e}</b><p>${t}</p>${i?`<b style="margin-top:6px">Objectives</b>${Qd(n.obj,ee.stars[ue.k])}`:""}<div class="row"><span class="sp"></span>${_t("Back","go:career","q")}${i?_t("Fight","cgo","go"):_t("Next","snext","go")}</div></div>`},quick(){let n=ue.qk??(ue.qk=ee.qk||{a:ee.pick,b:"dre",ar:"coliseum",l:4,r:3});yn(n.a)||(n.a="kai"),yn(n.b)||(n.b="dre"),Ci([yn(n.a),yn(n.b)],"vs",n.ar);let e=(t,i)=>{let s=yn(n[t]);return`<div class="pk"><button data-a="q:${t}:-1" aria-label="Previous">${an.bk}</button><button class="nmb" data-a="bio:${n[t]}"><span>${i}</span><b>${Zt(ui(s))}</b><span>${oo[s.style]}, ${jd(n[t])}</span></button><button data-a="q:${t}:1" aria-label="Next">${an.nx}</button></div>`};return`<div style="position:absolute;top:calc(12px + var(--st));left:calc(18px + var(--sL))">${Oi("Quick Fight")}</div><div class="pickr">${e("a","You")}<div class="md" style="display:grid;gap:9px;justify-items:center"><div class="pk" style="width:min(300px,76vw)"><button data-a="q:ar:-1" aria-label="Previous location">${an.bk}</button><div><b>${Ti[n.ar].n}</b><span>${Ti[n.ar].d}</span></div><button data-a="q:ar:1" aria-label="Next location">${an.nx}</button></div><div class="opts" style="justify-content:center">${[["Easy",2],["Medium",4],["Hard",7],["Fade",10]].map(([t,i])=>`<button class="${n.l==i?"on":""}" data-a="q:l:${i}">${t}</button>`).join("")}<button data-a="q:r:${n.r==3?1:3}">${n.r==3?"Best of 3":"1 round"}</button></div>${_t("Fight","qgo","go")}</div>${e("b","Opponent")}</div>`},sim(){let n=ue.sm??(ue.sm=ee.sm||{a:"kai",b:"dre",ar:"coliseum",la:7,lb:7,r:3});yn(n.a)||(n.a="kai"),yn(n.b)||(n.b="dre"),Ci([yn(n.a),yn(n.b)],"vs",n.ar);let e=(t,i)=>{let s=yn(n[t]);return`<div><div class="pk"><button data-a="q:${t}:-1" aria-label="Previous">${an.bk}</button><button class="nmb" data-a="bio:${n[t]}"><span>${i}</span><b>${Zt(ui(s))}</b><span>${oo[s.style]}, ${jd(n[t])}</span></button><button data-a="q:${t}:1" aria-label="Next">${an.nx}</button></div><div class="opts" style="justify-content:center;margin-top:6px"><button data-a="q:l${t}">Skill: ${nf.find(r=>r[1]==n["l"+t])[0]}</button></div></div>`};return`<div style="position:absolute;top:calc(12px + var(--st));left:calc(18px + var(--sL))">${Oi("Simulation")}</div><div class="pickr">${e("a","Fighter 1")}<div class="md" style="display:grid;gap:9px;justify-items:center"><div class="pk" style="width:min(300px,76vw)"><button data-a="q:ar:-1" aria-label="Previous location">${an.bk}</button><div><b>${Ti[n.ar].n}</b><span>Sit back and watch the AI fight</span></div><button data-a="q:ar:1" aria-label="Next location">${an.nx}</button></div><div class="opts" style="justify-content:center"><button data-a="q:rand">Random matchup</button><button data-a="q:r:${n.r==3?1:3}">${n.r==3?"Best of 3":"1 round"}</button></div>${_t("Watch","sgo","go")}</div>${e("b","Fighter 2")}</div>`},training(){return Ci([vn()],"panel","gym"),`<div class="panel">${Oi("Training")}<div class="scroll"><button class="item" data-a="go:combos"><span class="r">${to[vn().style].filter((n,e)=>ee.drills["c-"+vn().style+e]).length}/8</span><h3>Combo Trainer</h3><p>Learn ${oo[vn().style]} combos step by step, with a demo.</p></button>${eo.map((n,e)=>`<button class="item ${ee.drills[n.id]?"dn":""}" data-a="dr:${e}">${n.x?`<span class="r">${ee.drills[n.id]?"Done":"+"+n.x+" XP"}</span>`:""}<h3>${n.n}</h3><p>${n.d}</p></button>`).join("")}</div></div>`},combos(){let n=vn(),e=n.style;return Ci([n],"panel","gym"),`<div class="panel">${Oi("Combo Trainer","training")}<p style="color:var(--dim)">${oo[e]} combos for ${Zt(ui(n))}. Pick a fighter with another style to see theirs.</p><div class="scroll">${to[e].map(([t,i],s)=>{let r=ee.drills["c-"+e+s];return`<button class="item ${r?"dn":""}" data-a="cb:${s}"><span class="r">${r?"Done":"+"+lf(s)+" XP"}</span><h3>${t}</h3><p>${i.map(o=>rn[hf(o,n)].n).join(", ")}</p></button>`}).join("")}</div></div>`},online(){Ci([vn()],"panel");let n=ue.on;return`<div class="panel">${Oi("Online","offnet")}<div class="scroll"><p style="margin-bottom:14px">Fighting as <b>${Zt(vn().name)}</b></p>${/claude/.test(location.hostname)?"<p>Online fights need the Vercel version of Fade. This preview page blocks player-to-player connections. Everything else plays here.</p>":n?n.code?`<p>Send your friend this code</p><div class="code">${n.code}</div><p style="color:var(--dim);margin:12px 0">The fight starts as soon as they join.</p>${_t("Cancel","go:offnet","q")}`:`<h3>${n.msg}</h3><div class="row" style="margin-top:14px">${_t("Cancel","go:offnet","q")}</div>`:`<div class="row" style="margin-bottom:22px">${_t("Find a match","on:quick","go")}</div><h3>Fight a friend</h3><p style="color:var(--dim);margin:4px 0 10px">One of you makes a room, the other types the code.</p><div class="row">${_t("Make a room","on:host")}</div><div class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="code" maxlength="5" placeholder="Room code" autocapitalize="characters" autocomplete="off" aria-label="Room code">${_t("Join","on:join")}</div>`}</div></div>`},offnet(){return kt?.close(),kt=null,ue.on=null,o0[xn=xn=="online"?"home":"online"]()},settings(){return`<div class="panel">${Oi("Settings")}<div class="scroll"><div class="f"><div class="lb"><span>Graphics</span></div><div class="opts">${["Simple","Fast","Balanced","Best"].map((n,e)=>[n,e-1]).map(([n,e])=>`<button class="${(Fe.safe?-1:Fe.q)==e?"on":""}" data-a="gq:${e}">${n}</button>`).join("")}</div></div>${_a("Music volume","v:m",Ui.m,0,1,.05)}${_a("Effects volume","v:s",Ui.s,0,1,.05)}<h3 style="margin:18px 0 6px">Controls</h3>${af(vn())}<h3 style="margin:18px 0 6px">Keyboard</h3><p style="color:var(--dim)">Move with WASD or arrows. J jab, K cross, U low kick, I body kick, L elbow or knee, Space block, Shift fade, O signature move. T turns Auto Fight on or off. Esc pauses.</p><h3 style="margin:18px 0 6px">Controller</h3><table class="mv">${[["Left stick or D-pad","Move, and choose in menus"],["X / \u25A1","Jab"],["Y / \u25B3","Cross. In menus, plays or pauses the radio"],["A / \u2715","Low. In menus, selects"],["B / \u25CB","High. In menus, goes back"],["RB / R1","Clinch. In menus, next tab or track"],["LB / L1","Block. In menus, previous tab or track"],["RT / R2","Fade"],["LT / L2","Special"],["View / Share","Auto Fight on or off"],["Start / Options","Pause"],["Right stick","Scroll, and turn your fighter"]].map(([n,e])=>`<tr><td><b>${n}</b></td><td>${e}</td></tr>`).join("")}</table></div></div>`}},af=n=>{let e=n.style||"muay",t=(s,r)=>rn[ps(e,s,r)].n;return`<table class="mv">${[["Jab",ce.P],["Cross",ce.H],["Low",ce.K],["High",ce.R],["Clinch",ce.E]].map(([s,r])=>{let o=[["",""],["f","forward: "],["b","back: "],["d","down: "]].map(([a,c])=>[c,t(r,a)]).filter((a,c,l)=>!c||a[1]!=l[0][1]);return`<tr><td><b>${s}</b></td><td>${o.map(a=>a[0]+a[1]).join("<br>")}</td></tr>`}).join("")}<tr><td><b>Block</b></td><td>Hold. Signature moves break it.</td></tr><tr><td><b>Fade</b></td><td>Slip out. Time it as a strike lands to slow time and hit harder.</td></tr><tr><td><b>Special</b></td><td>${rn[ps(e,ce.S,"",n.sp)].n}<br>forward: Superman Punch<br>Needs a full gold meter.</td></tr></table>`},cf=(n,e)=>e.split(".").reduce((t,i)=>t?.[i],n),p1=(n,e,t)=>{let i=e.split("."),s=i.pop();i.reduce((r,o)=>r[o]??(r[o]={}),n)[s]=t},_a=(n,e,t,i,s,r)=>`<div class="f"><label><span>${n}</span></label><input type="range" min="${i}" max="${s}" step="${r}" value="${t}" data-p="${e}" aria-label="${n}"></div>`,hi=(n,e,t=-1,i=1,s=.05)=>_a(n,e,cf(ue.c,e)??(e=="browT"?1:0),t,i,s),Jt=(n,e,t,i)=>`<div class="f"><div class="lb"><span>${n}</span></div><div class="opts">${t.map(([s,r])=>{let o=Zs[s]>ee.lvl;return`<button class="${(cf(ue.c,e)??i)==s?"on":""} ${o?"lk":""}" data-a="${o?"lock:"+Zs[s]:"set:"+e+":"+s}">${r}${o?" \xB7 Lv "+Zs[s]:""}</button>`}).join("")}</div></div>`,m1=["#15171a","#4a4f57","#9aa1aa","#f1ede3","#7a1f1a","#c4442f","#ff7a3d","#f2c321","#1f5a35","#2f9b62","#0e5f63","#2ec4c9","#2b4f88","#3d7bff","#5b2a86","#c23b86"],g1=["#0d0a09","#2a1710","#4b2a18","#7a4a28","#b98d4e","#e0c48a","#e6e2da","#7d8590","#8a1f1a","#c4442f","#2b62b8","#5b2a86"],v1=["#1d110a","#3a2414","#5a3a1c","#6d6a2c","#4c6b45","#5d86a8","#8d9aa6"],kn=(n,e,t=m1)=>`<div class="f"><div class="lb"><span>${n}</span></div><div class="sw">${t.map(i=>`<button class="${cf(ue.c,e)==i?"on":""}" style="background:${i}" data-a="set:${e}:${i}" aria-label="${n} ${i}"></button>`).join("")}</div></div>`,lf=n=>40+n*12,hf=(n,e)=>n=="S"?ps(e.style,ce.S,"",e.sp):n,tf=(n,e)=>{for(let t of["","f","b","d"])for(let i of[ce.P,ce.H,ce.K,ce.R,ce.E,ce.S])if(ps(e.style,i,t,e.sp)==n)return[i,t]},Kd={[ce.P]:["Jab","J","X","\u25A1"],[ce.H]:["Cross","K","Y","\u25B3"],[ce.K]:["Low","U","A","\u2715"],[ce.R]:["High","I","B","\u25CB"],[ce.E]:["Clinch","L","RB","R1"],[ce.S]:["Special","O","LT","L2"]},y1=(n,e)=>Ye.used?Kd[n][Ye.ps?3:2]:mh?(e.style=="box"?{[ce.K]:"Hook",[ce.R]:"Over",[ce.E]:"Upper"}[n]:0)||Kd[n][0]:Kd[n][1],nf=[["Easy",2],["Medium",4],["Hard",7],["Fade",10]],lh=n=>n.map(e=>[e,e[0].toUpperCase()+e.slice(1)]),t0={Body:()=>[Jt("Build","g",[["m","Male"],["f","Female"]]),`<div class="f"><label><span>Skin tone</span></label><input type="range" min="0" max="1" step=".02" value="${ue.c.tone}" data-p="tone" aria-label="Skin tone" style="background:linear-gradient(90deg,${[0,.17,.33,.5,.67,.83,1].map(n=>"#"+Sl(n).getHexString(Qt)).join()});height:26px"></div>`,hi("Height","ht",1.55,2.08,.01),hi("Muscle","mus",.1,1.1),hi("Weight","wt"),hi("Definition","def",0,1),hi("Waist","face.waist")],Face:()=>[hi("African features","race.af",0,1),hi("Asian features","race.as",0,1),hi("European features","race.ca",0,1),...[["Jaw width","jaw"],["Jaw shape","square"],["Chin","chin"],["Chin length","chinH"],["Cheekbones","cheek"],["Nose width","noseW"],["Nose length","noseL"],["Nose bridge","noseB"],["Lips","lips"],["Mouth width","mouthW"],["Brow","brow"],["Expression","smile"],["Head width","headW"]].map(([n,e])=>hi(n,"face."+e)),kn("Eyes","eye",v1),Jt("Scars","scar",[[0,"None"],[1,"Cheek"],[2,"Cheek and brow"]],0)],Hair:()=>[Jt("Style","hair.style",lh(Fi.hair)),hi("Length","hair.len",0,1),hi("Fade height","hair.fade",.2,1.1),kn("Hair color","hair.color",g1),Jt("Beard","beard",lh(Fi.beard)),hi("Eyebrows","browT",.4,1.6),Jt("Brow slit","slit",[[0,"No"],[1,"Yes"]],0)],Ink:()=>["tatA:Arm sleeve","tatC:Chest","tatB:Back","tatL:Leg sleeve"].map(n=>{let[e,t]=n.split(":");return Jt(t,e,lh(Fi.tat),"none")}),Shorts:()=>[Jt("Cut","shorts",[["muay","Muay Thai"],["box","Boxing"],["long","Long"],["brief","Short"]]),kn("Main","shC"),kn("Trim","shC2"),kn("Waistband","wbC"),Jt("Pattern","pattern",lh(["none","stars","stripes","bolts","flames"]),"none"),`<div class="f"><label><span>Waistband name</span></label><input type="text" id="nick" maxlength="12" value="${Zt(ue.c.nick)}" aria-label="Waistband name"></div>`,Jt("Top","top",[...ue.c.g=="m"?[["none","None"]]:[],["tank","Tank"],["rash","Rash guard"],["bra","Sports top"]]),kn("Top color","topC"),kn("Top trim","topC2")],Gear:()=>[Jt("Hands","hands",[["wraps","Wraps"],["gloves","Boxing gloves"],["mma","Fingerless"]]),kn("Hand color","handC"),kn("Cuff color","handC2"),Jt("Legs","ankles",[["none","Bare"],["wraps","Ankle wraps"],["shins","Shin guards"]]),kn("Leg gear color","ankC"),kn("Leg gear trim","ankC2"),Jt("Knee sleeves","knee",[[0,"Off"],[1,"On"]],0),Jt("Arm bands","armband",[[0,"Off"],[1,"On"]],0),kn("Arm band color","abC"),kn("Arm band accent","abC2")],Extras:()=>[Jt("Headband","headband",[["none","None"],["band","Headband"],["mongkol","Mongkol"]],"none"),kn("Headband color","hbC"),Jt("Durag","durag",[[0,"Off"],...Zs.durag>ee.lvl?[["durag","On"]]:[[1,"On"]]],0),kn("Durag color","durC"),Jt("Earrings","earring",[["none","None"],["gold","Gold"],["silver","Silver"]],"none"),Jt("Chain","chain",[["none","None"],...Zs.chain>ee.lvl?[["chain","Gold"]]:[["gold","Gold"],["silver","Silver"]]],"none"),Jt("Sunglasses","shades",[[0,"Off"],...Zs.shades>ee.lvl?[["shades","On"]]:[[1,"On"]]],0)],Style:()=>[Jt("Fighting style","style",[["muay","Muay Thai"],["kick","Kickboxing"],["box","Boxing"]]),Jt("Special move","sp",_m.slice(0,7).filter(n=>ue.c.style=="box"?!"flyknee spin cyclone".includes(n):!0).map(n=>[n,rn[n].n]),ps(ue.c.style,ce.S,"")),af(ue.c)],Bio:()=>{let n=ue.c.bio||{},e=(t,i,s,r)=>`<div class="f"><label><span>${t}</span></label><input type="text" data-b="${i}" id="b-${i}" maxlength="${s}" value="${Zt(n[i]??r??"")}" aria-label="${t}"></div>`;return[_a("Age","bio.age",n.age||21,18,55,1),_a("Weight (lb)","bio.wt",n.wt||170,100,300,1),e("From","from",40),e("Bio","text",400),'<p style="color:var(--dim)">Height comes from the Body tab. Record and knockouts come from your own fights.</p>']}},n0,sf=(n,e)=>{if(e!==""&&!isNaN(e)&&(e=+e),e=="none"&&["headband","earring","chain"].includes(n)&&(e=0),p1(ue.c,n,e),n=="style"&&delete ue.c.sp,n=="bio.age"||n=="bio.wt"){let t=it(`[data-p="${n}"]`)?.previousElementSibling;t&&(t.innerHTML=`<span>${n=="bio.age"?"Age":"Weight (lb)"}</span><b>${e}</b>`);return}n=="g"&&(e=="f"&&(!ue.c.top||ue.c.top=="none")&&(ue.c.top="bra"),e=="f"&&(ue.c.beard="none")),clearTimeout(n0),n0=setTimeout(()=>xn=="create"&&Gt.set([structuredClone(ue.c)],"create"),90)};function Mt(n){xn=n;let e=it(".panel .scroll")?.scrollTop||0,t=Mt.p==n,i=o0[n]();Dn.innerHTML=i,Mt.p=n,t&&it(".panel .scroll")&&(it(".panel .scroll").scrollTop=e),n=="radio"&&!t&&it(".item.on")?.scrollIntoView({block:"center"}),ba(1)}var x1=0;function ba(n){let e=it("#rp");if(!e)return;let t=xt.on+xt.cur.n;if((n||ba.s!=t)&&(ba.s=t,e.innerHTML=xt.on?an.pause:an.play,it("#rn").textContent=xt.cur.n,it("#ra").textContent=xt.cur.g),++x1%3==0){let i=xt.levels(6);document.querySelectorAll(".eq i").forEach((s,r)=>s.style.height=8+i[r]*92+"%")}}xt.cb=n=>{n&&Ln(n.name=="NotAllowedError"?"Tap the screen once, then press play":"That song did not load. Check your connection"),xn=="radio"&&Mt("radio")};var Ut={go:n=>Mt(n),pick:n=>{ee.pick=n,li(),Mt("fighters")},r(n,e){if(n=="play")xt.toggle();else if(n=="next")xt.next();else if(n=="prev")xt.prev();else if(n=="sel")xt.sel(+e);else if(n=="add")it("#files").click();else if(n=="del"){let t=xt.remove(+e);t&&uf("readwrite",i=>i.delete(t))}},sp(n){ee.sp>0&&ee.st[n]<10&&(ee.sp--,ee.st[n]++,li(),jt.ok(),Mt("stats"))},bio(n){ue.bio=n,ue.bk=xn=="bio"?ue.bk:xn,Mt("bio")},bioN(n){let e=dh().map(t=>t[0]);ue.bio=e[(e.indexOf(ue.bio)+ +n+e.length)%e.length],Mt("bio")},useF(n){ee.pick=n,li(),Ln("Now fighting as "+ui(yn(n))),Mt("bio")},editB(n){ee.pick=n,ue.ix=+n.slice(2),ue.c=structuredClone(ee.mine[ue.ix]),ue.tab="Bio",Mt("create")},cb(n){let e=vn(),t=e.style,[i,s]=to[t][+n],r=s.map(o=>hf(o,e));Ut.train({id:"c-"+t+n,n:i,x:lf(+n),m:"combo",ci:+n,q:r,t:()=>[{k:"seq",q:r,n:3,t:"Land it 3 times"}]})},demo(){let n=ve;!n?.o.drill?.q||n.phase!="fight"||(n.demoQ={i:0,t:0},n.log=[],Ei("Watch"))},new(){ue.c=Rm(),ue.ix=null,ue.tab="Body",Mt("create")},copy(){ue.c=structuredClone(vn()),ue.c.name=ui(ue.c)+" II",ue.ix=null,ue.tab="Body",Mt("create")},edit(){ue.ix=+ee.pick.slice(2),ue.c=structuredClone(ee.mine[ue.ix]),ue.tab="Body",Mt("create")},del(){if(!ue.sure||Date.now()-ue.sure>3e3){ue.sure=Date.now(),Ln("Tap Delete again to remove this fighter");return}ee.mine.splice(+ee.pick.slice(2),1),ee.pick="kai",li(),Mt("fighters")},savef(){let n=ue.c;n.id="me",n.name.trim()||(n.name="New Fighter"),ue.ix==null?(ee.mine.push(n),ee.pick="my"+(ee.mine.length-1)):ee.mine[ue.ix]=n,li(),jt.ok(),Mt("fighters"),Ln("Fighter saved")},tab(n){ue.tab=n,Mt("create"),it("#ed").scrollTop=0},set(n,...e){sf(n,e.join(":")),Mt("create")},lock(n){Ln(`Unlocks at level ${n}`)},cf(n){ue.k=+n,ue.i=0,Gt&&(Gt.t=0),Mt("say")},snext(){ue.i++,Mt("say")},cgo(){let n=ci[ue.k];ir({mode:"career",p1:vn(),p2:mn[n.o],s1:ee.st,s2:Js(n.l,mn[n.o].style),ai:n.l,arena:n.a,rounds:3,obj:n.obj,xp:n.x})},q(n,e){let t=xn=="sim",i=t?ue.sm:ue.qk,s=dh().map(a=>a[0]),r=Object.keys(Ti),o=a=>a[Math.random()*a.length|0];if(n=="la"||n=="lb")i[n]=nf[(nf.findIndex(a=>a[1]==i[n])+1)%4][1];else if(n=="rand"){i.a=o(s);do i.b=o(s);while(i.b==i.a);i.ar=o(r)}else if(n=="l"||n=="r")i[n]=+e;else{let a=n=="ar"?r:s;i[n]=a[(a.indexOf(i[n])+ +e+a.length)%a.length]}ee[t?"sm":"qk"]=i,li(),Mt(xn)},sgo(){let n=ue.sm,e=yn(n.a),t=yn(n.b);ir({mode:"sim",p1:e,p2:t,s1:Js(n.la,e.style),s2:Js(n.lb,t.style),demo:n.la,ai:n.lb,arena:n.ar,rounds:n.r,obj:[],xp:0})},spd(){ve&&(ve.spd=ve.spd==1?2:ve.spd==2?4:1,rf())},auto(){let n=ve;!n||n.phase=="over"||!c0(n)||(n.auto=!n.auto,n.setAuto(n.auto,Math.max(6,n.o.ai||0,Math.min(10,3+ee.lvl*.4))),rf(),df(),Ln(n.auto?"Auto Fight on. The AI has your fighter":"You have control"))},qgo(){let n=ue.qk,e=[...Lm].sort(()=>Math.random()-.5).slice(0,3).map(t=>t());ir({mode:"quick",p1:yn(n.a),p2:yn(n.b),s1:ee.st,s2:Js(n.l,yn(n.b).style),ai:n.l,arena:n.ar,rounds:n.r,obj:e,xp:40+n.l*9})},dr(n){Ut.train(eo[+n])},train(n){let e=vn(),t=e==mn.dre?mn.kai:mn.dre;ir({mode:"train",drill:n,p1:e,p2:t,s1:ee.st,s2:Js(3,"kick"),ai:n.m=="spar"?3:null,arena:"gym",training:{inf:1},skipIntro:1,obj:[]})},again(){ir(ue.last)},home(){fh("home")},menu(){let n=ue.last?.mode;fh(n=="career"?"career":n=="quick"?"quick":n=="sim"?"sim":n=="train"?ue.last.drill.q?"combos":"training":"home")},cnext(){Ut.cf(Math.min(ee.prog,ci.length-1))},pause(){!ve||cn||(cn=!0,Dn.innerHTML=`<div class="panel"><div class="top"><h2>${ve.net?"Menu":"Paused"}</h2></div><div class="row">${_t(ve.net?"Back to the fight":"Resume","resume","go")}${ve.net?"":_t("Restart","again","q")}${_t("Quit","menu","q")}</div>${ef()}<div class="scroll"><h3 style="margin:6px 0">Moves</h3>${af(ao().cfg)}</div></div>`,ba(1))},resume(){cn=!1,Dn.innerHTML=""},gq(n){Fe.safe=ee.set.safe=+n<0?1:0,Fe.q=ee.set.q=Math.max(0,+n),li(),Fe.fix=0,ya();let e=Fe.arena.id;Fe.arena.id=null,Fe.arena.load(e,Fe.q),Mt("settings")},async on(n){if(ia(),n=="host"){uh(),ue.on={msg:"Opening a room"},Mt("online");try{ue.on={code:await kt.host()},xn=="online"&&Mt("online")}catch(e){hh(e)}}else if(n=="join"){let e=it("#code").value.trim().toUpperCase();if(e.length<4)return Ln("Type the room code first");uh(),ue.on={msg:"Joining room "+Zt(e)},Mt("online");try{await kt.join(e)}catch(t){hh(t)}}else if(n=="quick"){uh(),ue.on={msg:"Looking for an opponent"},Mt("online");try{await kt.quick()=="host"&&xn=="online"&&!ve&&(ue.on={msg:"Waiting for the next fighter to join"},Mt("online"))}catch(e){hh(e)}}}};document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e)return;ia(),jt.ui();let[t,...i]=e.dataset.a.split(":");n.stopPropagation(),Ut[t]?.(...i)});document.addEventListener("input",n=>{var t;let e=n.target;if(e.id=="nm")ue.c.name=e.value,ue.nk||(ue.c.nick=ue.c.nick);else if(e.dataset.b)((t=ue.c).bio??(t.bio={}))[e.dataset.b]=e.value;else if(e.id=="nick")sf("nick",e.value||"FADE"),ue.c.nick=e.value;else if(e.dataset.p)if(e.dataset.p.startsWith("v:")){let i=e.dataset.p.slice(2);Ui.set(i,+e.value),ee.set[i]=+e.value,li()}else sf(e.dataset.p,e.value)});var xa=null;it("#c").addEventListener("pointerdown",n=>{xa=n.clientX});addEventListener("pointermove",n=>{xa!=null&&Gt&&!ve&&(Gt.ang+=(n.clientX-xa)*.011,xa=n.clientX)});addEventListener("pointerup",()=>xa=null);var uf=(n,e)=>new Promise(t=>{try{let i=indexedDB.open("fade-songs",1);i.onupgradeneeded=()=>i.result.createObjectStore("s"),i.onsuccess=()=>{let s=i.result.transaction("s",n).objectStore("s");t(e(s))},i.onerror=()=>t(null)}catch{t(null)}}),_1=()=>uf("readonly",n=>{n.openCursor().onsuccess=e=>{let t=e.target.result;t&&(xt.add(t.key,t.value),t.continue())}});it("#files").onchange=n=>{let e=xt.tracks.length;for(let t of n.target.files)xt.add(t.name,t),uf("readwrite",i=>i.put(t,t.name));xt.tracks.length>e&&xt.sel(e),n.target.value=""};var ao=()=>ve.f[ve.net=="guest"?1:0];function ir(n){if(ue.last=n,cn=!1,Gt?.dispose(),Gt=null,ve?.dispose(),Dn.innerHTML="",Fe.arena.load(n.arena,Fe.q),n.mode=="train"&&(n.dummy=n.drill.m=="spar"?null:b1(n.drill.m)),ve=new zl(Fe,{...n,on:S1}),ve.net=n.net||null,ve.done=!1,ve.bestHp=0,ve.obN=n.obj.map(()=>0),ve.lvlUps=0,n.mode=="train"){let e=n.drill.t(n.p1.style);ve.tasks=e.map(t=>({...t,t:t.t||(t.q?t.q.map(i=>rn[i].n).join(", ")+`. ${t.n} times`:`Land ${t.n}: ${rn[t.name].n}`),c:0})),ve.log=[]}w1(),di.hidden=!1,rf(),df(),Qr(Ti[n.arena].crowd*.05)}function fh(n){kt&&(kt.close(),kt=null,ue.on=null),cn=!1,ve?.dispose(),ve=null,Qr(0),Mt(n)}var b1=n=>{let e=1.2,t={mx:0,sx:0};return(i,s)=>{let r=i.f[1],o=i.f[0];t.press=0,t.block=!1;let a=r.pos.distanceTo(o.pos);return t.mx=a>1.75?.6:a<.8&&n!="attack"?-.35:0,n=="combo"&&(t.mx=a>1.02?1:a<.7?-.4:0),(n=="meter"||n=="combo")&&(o.meter=Math.min(100,o.meter+s*24)),n=="attack"&&(t.mx=a>1.1?1:0,(e-=s)<0&&a<1.35&&(e=1.15+Math.random()*.7,t.press=[ce.P,ce.H,ce.R,ce.K][Math.random()*4|0],t.dir="")),t}};function a0(){return ve.o.obj.map(e=>Math.min(e.n,e.f(ao().c,ve)))}function S1(n,e,t){let i=t.net=="guest"?1:0;if(n=="hit"){if(e.bl?jt.block():jt.hit(e.pw,e.sp),!e.bl&&e.pw>.5&&jt.cheer(e.pw),e.combo>1&&!e.bl){let s=it(".co."+(e.s?"b":"a"));s.innerHTML=`${e.combo} hits${e.c?"<small>Counter</small>":""}`,s.classList.add("on"),clearTimeout(s._),s._=setTimeout(()=>s.classList.remove("on"),1e3)}else if(e.c&&!e.bl){let s=it(".co."+(e.s?"b":"a"));s.innerHTML="Counter",s.classList.add("on"),clearTimeout(s._),s._=setTimeout(()=>s.classList.remove("on"),800)}if(t.tasks&&e.s==0&&!e.bl&&t.demoQ)t.log.push([e.id,t.time]);else if(t.tasks&&e.s==0&&!e.bl){t.log.push([e.id,t.time]);let s=t.tasks[t.ti||0];if(s?.k=="land"&&s.id.includes(e.id)&&s.c++,s?.k=="seq"){let r=t.log.slice(-s.q.length);r.length==s.q.length&&r.every((o,a)=>o[0]==s.q[a]&&(!a||o[1]-r[a-1][1]<1.6))&&(s.c++,t.log=[],t.okT=t.time,t.o.drill.q&&jt.ok())}}navigator.vibrate&&mh&&!e.bl&&e.pw>.4&&navigator.vibrate(18)}else if(n=="swing")jt.swing(e.p);else if(n=="fade")jt.fade();else if(n=="perfect")jt.perfect(),Ei("Faded");else if(n=="special")Ei(e.n);else if(n=="nometer")e.s==i&&Ln("Fill the gold meter first");else if(n=="stun")Ei("Rocked");else if(n=="guardbreak")Ei("Guard broken");else if(n=="kd")jt.cheer(1.2),Qr(.16),setTimeout(()=>ve&&Qr(Ti[t.o.arena].crowd*.05),2500);else if(n=="ko")jt.cheer(2),setTimeout(()=>ve&&Ei("Knockout"),500);else if(n=="ready")Ei(t.o.training?t.o.drill.n:t.need==1?"One round":"Round "+e.r);else if(n=="fight")jt.bell(1),t.o.training||Ei("Fight");else if(n=="round"){jt.bell(3);let s=e.w==i;t.why=e.why,s&&(t.fast=Math.min(t.fast||99,(t.o.time||75)-t.clock),t.bestHp=Math.max(t.bestHp,ao().hp/ao().maxHp*100)),e.why=="TIME"&&Ei("Time")}else n=="over"&&(t.won=e.w==i,t.done=!0,setTimeout(()=>ve==t&&T1(),300))}function Ei(n){let e=it(".big");e&&(e.textContent=n,e.style.fontSize=n.length>9?`min(${150/n.length}vw,92px)`:"",e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}function M1(){let n=ve,[e,t]=n.f,i=n.f[n.won?0:1],s=o=>o.throw?Math.round(o.land/o.throw*100)+"%":"0%";di.hidden=Bi.hidden=!0;let r=[["Rounds won",o=>o.c.rw],["Strikes landed",o=>o.c.land+" of "+o.c.throw],["Accuracy",o=>s(o.c)],["Best combo",o=>o.c.best],["Knockdowns",o=>o.c.kd],["Counters",o=>o.c.counter],["Blocked",o=>o.c.blocks],["Perfect fades",o=>o.c.perfect]];Dn.innerHTML=`<div class="panel"><h2 style="font-size:44px;color:var(--gold)">${Zt(ui(i.cfg))} wins</h2><p style="color:var(--dim)">${n.why=="KO"?"By knockout":"On points"}</p><div class="scroll"><table class="mv tape"><tr><td></td><td><b>${Zt(e.cfg.nick||ui(e.cfg))}</b></td><td><b>${Zt(t.cfg.nick||ui(t.cfg))}</b></td></tr>${r.map(([o,a])=>`<tr><td>${o}</td><td>${a(e)}</td><td>${a(t)}</td></tr>`).join("")}</table></div><div class="row">${_t("Run it back","again","go")}${_t("Change fighters","menu","q")}</div></div>`}function T1(){let n=ve,e=n.o;if(e.mode=="sim")return M1();let t=0,i="",s=[];if(e.mode=="career"||e.mode=="quick"){s=a0().map((u,d)=>u>=e.obj[d].n);let h=e.mode=="career"?ee.stars[ue.k]||[]:[];t=n.won?e.xp:Math.round(e.xp*.3),e.obj.forEach((u,d)=>{s[d]&&!h[d]&&(t+=u.x)}),n.won?ee.w++:ee.l++,n.won&&n.why=="KO"&&ee.ko++,e.mode=="career"&&(ee.stars[ue.k]=s.map((u,d)=>u||h[d]||!1),n.won&&ue.k==ee.prog?ee.prog++:n.won&&ue.k<ee.prog&&(t=Math.round(t*.5))),i=Qd(e.obj,s)}else e.net&&(t=n.won?120:50,n.won?ee.w++:ee.l++);let r=ee.lvl,o=Xu(t);o&&setTimeout(()=>jt.level(),500),di.hidden=Bi.hidden=!0;let a=ao().c,c=e.mode=="career"?ci[ue.k]:null,l=c&&n.won&&ee.prog>=ci.length&&ue.k==ci.length-1;Dn.innerHTML=`<div class="panel"><h2 style="font-size:58px;color:${n.won?"var(--gold)":"var(--red)"}">${l?"Best Fade fighter":n.won?"You win":"You lose"}</h2><div class="scroll">${c&&n.won?`<p style="margin-bottom:12px">${c.w}</p>`:""}${i}<p style="color:var(--dim);margin:12px 0">${a.land} of ${a.throw} strikes landed, best combo ${a.best}, ${a.blocks} blocked, ${a.perfect} perfect fades</p><h3>+${t} XP</h3><div class="bar" style="margin:6px 0"><i id="xb" style="width:0"></i></div><p>${o?`Level ${ee.lvl}. ${o*2} skill points to spend.`:`Level ${ee.lvl}, ${vs(ee.lvl)-ee.xp} XP to the next one.`}</p></div><div class="row">${e.net?"":n.won&&c&&ee.prog<ci.length?_t("Next fight","cnext","go"):_t(n.won?"Fight again":"Rematch","again","go")}${o?_t("Spend points","spend"):""}${_t("Menu","menu","q")}</div></div>`,setTimeout(()=>{let h=it("#xb");h&&(h.style.width=ee.xp/vs(ee.lvl)*100+"%")},60)}Ut.spend=()=>{fh("stats")};var Qn={};function w1(){let n=ve.f,e=(s,r)=>`<div class="hp ${r}"><div class="n"><span>${Zt(ui(n[s].cfg))}</span><span>${ve.o.training?"":'<i class="pip"></i>'.repeat(ve.need)}</span></div><div class="hb"><i class="g"></i><i class="v"></i></div><div class="sb"><i></i></div><div class="sb m"><i></i></div></div>`;di.className=ve.o.drill?.q?"cb":"",di.innerHTML=e(0,"a")+e(1,"b")+`<div class="clk"></div><button class="pz" data-a="pause" aria-label="Pause">${an.pause}</button><button class="au"></button><div class="cmb"></div><div class="tr"></div><div class="big"></div><div class="co a"></div><div class="co b"></div>`,Qn.p=["a","b"].map(s=>{let r=di.querySelector(".hp."+s);return{v:r.querySelector(".v"),g:r.querySelector(".g"),s:r.querySelector(".sb i"),m:r.querySelector(".m i"),mb:r.querySelector(".m"),pp:r.querySelectorAll(".pip")}}),Qn.c=it(".clk"),Qn.t=it(".tr"),Qn.k="";let t=ve.f[ve.net=="guest"?1:0].style=="box",i=[["Jab",ce.P,150,18,"y"],["Cross",ce.H,82,12,"y"],[t?"Hook":"Low",ce.K,162,88,"r"],[t?"Over":"High",ce.R,92,80,"r"],[t?"Upper":"Clinch",ce.E,16,52,"r"],["Fade",ce.F,218,40,"fd"],["Block",ce.B,14,122,""],["Special",ce.S,86,150,"s"]];Bi.innerHTML='<div id="stk"><div class="o"><i></i></div></div>'+i.map(([s,r,o,a,c])=>`<button class="pb ${c}" data-b="${r}" style="right:calc(${o}px + var(--sR));bottom:calc(${a+10}px + var(--sb))">${s}</button>`).join(""),A1()}var c0=n=>!n.net&&!n.o.net&&n.o.mode!="sim"&&(!n.o.training||n.o.drill.m=="spar"),df=()=>{Bi.hidden=!mh||!!Ye.used||di.hidden||!!ve?.auto||ve?.o.mode=="sim"};function rf(){let n=it(".au"),e=ve;if(!n||!e)return;let t=e.o.mode=="sim",i=e.o.drill?.q;n.hidden=!t&&!i&&!c0(e),n.dataset.a=t?"spd":i?"demo":"auto",n.textContent=i?"Watch demo":t?`Speed ${e.spd}x`:e.auto?"Auto Fight: On":"Auto Fight",n.classList.toggle("on",!!e.auto)}function C1(n){let e=n.o.drill?.q;if(!e)return;let t=n.f[0],i=(h,u)=>!u||h[u][1]-h[u-1][1]<1.3,s=0,r=n.log;for(let h=Math.min(e.length,r.length);h>0;h--){let u=r.slice(-h);if(u.every((d,f)=>d[0]==e[f]&&i(u,f))){s=h;break}}s<e.length&&r.length&&n.time-r[r.length-1][1]>1.3&&(s=0),n.okT&&n.time-n.okT<.7&&(s=e.length);let o=t.cfg,a={f:"\u2192 ",b:"\u2190 ",d:"\u2193 ","":""},c=e.map((h,u)=>{let[d,f]=tf(h,o)||[ce.P,""];return`<div class="${u<s?"ok":u==s?"nx":""}"><b>${a[f]}${y1(d,o)}</b><span>${rn[h].n}</span></div>`}).join("");Qn.cb!==c&&(Qn.cb=c,it(".cmb").innerHTML=c);let l=n.demoQ;if(l&&n.phase=="fight"){let h=n.inputs[0],u=n.f[1],d=t.pos.distanceTo(u.pos);h.block=!1,h.sx=0,h.mx=d>.92?1:0;let f=e[l.i],g=e[l.i-1];if(l.i>=e.length){t.st!="atk"&&(l.done=(l.done||0)+1),l.done>30&&(n.demoQ=null,Ei("Your turn"),n.log=[]),h.mx=0;return}let v=l.i?t.st=="atk"&&t.mv.id==g&&t.hitDone&&t.t>l.at:t.st=="idle"&&d<1&&!["down","up","hit"].includes(u.st)&&(rn[e[e.length-1]].sp?t.meter>=100:1);if(t.st=="atk"&&t.mv.id==f&&t.t<.1&&l.s)l.i++,l.s=0,l.at=0;else if(v||l.s){let[m,p]=tf(f,o);h.press=m,h.dir=p,l.s=1}l.i&&t.st=="idle"&&!l.s&&(l.x=(l.x||0)+1)>25?(l.i=0,l.x=0):t.st=="atk"&&(l.x=0)}}function l0(){let n=ve;C1(n),di.style.opacity=n.phase=="intro"||cn?0:1,Bi.style.opacity=n.phase=="intro"||cn?0:1,n.f.forEach((i,s)=>{let r=Qn.p[s],o=`scaleX(${Math.max(0,i.hp/i.maxHp)})`;r.v.style.transform=o,r.g.style.transform=o,r.s.style.transform=`scaleX(${i.stam/100})`,r.m.style.transform=`scaleX(${i.meter/100})`,r.mb.classList.toggle("full",i.meter>=100),r.pp.forEach((a,c)=>a.classList.toggle("on",c<i.c.rw))});let e=n.o.training?"":Math.ceil(n.clock);Qn.cl!==e&&(Qn.cl=e,Qn.c.textContent=e),Bi.hidden||Bi.querySelector(".s")?.classList.toggle("full",ao().meter>=100);let t;if(n.tasks){n.ti??(n.ti=0);let i=n.tasks[n.ti];i&&(i.k=="c"&&(n.base??(n.base=i.f(n.f[0].c)),i.c=i.f(n.f[0].c)-(i.f(n.f[0].c)>=n.base&&i.t.includes("combo")?0:n.base)),i.c>=i.n&&(n.ti++,n.base=null,n.log=[],jt.ok(),n.ti>=n.tasks.length&&E1())),t=n.tasks.map((s,r)=>`<li class="${r<n.ti?"ok":""}" ${r>n.ti?'style="opacity:.5"':""}>${s.t}${r==n.ti?` <b>${Math.max(0,Math.min(s.c,s.n))}/${s.n}</b>`:""}</li>`).join("")}else n.o.obj.length?t=a0().map((i,s)=>{let r=n.o.obj[s];return i>=r.n&&!n.obN[s]&&n.phase!="over"&&(n.obN[s]=1,jt.ok()),`<li class="${i>=r.n?"ok":""}">${r.t}${r.n>1&&i<r.n?` ${i}/${r.n}`:""}</li>`}).join(""):t="";t!==Qn.k&&(Qn.k=t,Qn.t.innerHTML=t?`<ul class="ob">${t}</ul>`:"")}function E1(){let n=ve,e=n.o.drill,t=!ee.drills[e.id],i=t?e.x:Math.round(e.x*.35);ee.drills[e.id]=(ee.drills[e.id]||0)+1;let s=Xu(i);Ei("Drill done"),setTimeout(()=>{if(ve!=n)return;s&&jt.level(),n.phase="over",di.hidden=Bi.hidden=!0;let r=e.q?e.ci:eo.indexOf(e),o=e.q&&to[n.f[0].cfg.style][r+1],a=e.q?o&&{n:o[0]}:eo[r+1];Dn.innerHTML=`<div class="panel"><h2>${e.n} done</h2><div class="scroll"><h3>+${i} XP</h3><div class="bar" style="margin:8px 0"><i style="width:${ee.xp/vs(ee.lvl)*100}%"></i></div><p>${s?`Level ${ee.lvl}. ${s*2} skill points to spend.`:`Level ${ee.lvl}, ${vs(ee.lvl)-ee.xp} XP to the next one.`}</p></div><div class="row">${a?_t(a.n,(e.q?"cb:":"dr:")+(r+1),"go"):""}${s?_t("Spend points","spend"):""}${_t(e.q?"All combos":"Training menu","menu","q")}</div></div>`},1400)}var Zn={},i0={KeyJ:ce.P,KeyK:ce.H,KeyU:ce.K,KeyI:ce.R,KeyL:ce.E,ShiftLeft:ce.F,ShiftRight:ce.F,KeyO:ce.S},En={x:0,y:0,b:0,p:0};addEventListener("keydown",n=>{n.target.tagName=="INPUT"&&n.target.type=="text"||(ve&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!n.repeat&&(Zn[n.code]=1,i0[n.code]&&(En.p=i0[n.code]),n.code=="KeyT"&&ve&&!cn&&(ve.o.mode=="sim"?Ut.spd():ve.o.drill?.q?Ut.demo():Ut.auto()),n.code=="Escape"&&ve&&ve.phase!="over"&&(cn?Ut.resume():Ut.pause())))});addEventListener("keyup",n=>Zn[n.code]=0);addEventListener("blur",()=>{for(let n in Zn)Zn[n]=0;En.b=0});document.addEventListener("visibilitychange",()=>{document.hidden&&ve&&!ve.net&&ve.phase=="fight"&&Ut.pause()});function A1(){let n=it("#stk"),e=n.querySelector(".o"),t=e.querySelector("i"),i=null,s,r,o=c=>{let l=(c.clientX-s)/44,h=(c.clientY-r)/44,u=Math.hypot(l,h);u>1&&(l/=u,h/=u),En.x=Math.abs(l)<.22?0:l,En.y=Math.abs(h)<.3?0:h,t.style.transform=`translate(${l*36}px,${h*36}px)`},a=c=>{c.pointerId==i&&(i=null,En.x=En.y=0,t.style.transform="",e.style.cssText="")};n.onpointerdown=c=>{if(i!=null)return;ia(),i=c.pointerId;try{n.setPointerCapture(i)}catch{}let l=n.getBoundingClientRect();s=c.clientX,r=c.clientY,e.style.cssText=`left:${s-l.left}px;top:${r-l.top}px;bottom:auto;translate:0 0`,o(c)},n.onpointermove=c=>c.pointerId==i&&o(c),n.onpointerup=n.onpointercancel=a,Bi.querySelectorAll(".pb").forEach(c=>{let l=+c.dataset.b;c.onpointerdown=h=>{h.preventDefault(),c.classList.add("dn"),l==ce.B?En.b=1:En.p=l},c.onpointerup=c.onpointercancel=c.onpointerleave=()=>{c.classList.remove("dn"),l==ce.B&&(En.b=0)}})}function R1(){if(!ve||cn&&!ve.net){En.p=0;return}if(ve.demoQ){En.p=0,Ye.hit>>9&1&&(Ye.hit=0,Ut.pause());return}let n=(Zn.KeyD||Zn.ArrowRight?1:0)-(Zn.KeyA||Zn.ArrowLeft?1:0)||En.x,e=(Zn.KeyS||Zn.ArrowDown?1:0)-(Zn.KeyW||Zn.ArrowUp?1:0)||En.y,t=Zn.Space||En.b,i=En.p;if(En.p=0,Ye.on){let l=u=>Ye.now>>u&1,h=u=>Ye.hit>>u&1;Math.abs(Ye.x)>.25&&(n=Ye.x),Math.abs(Ye.y)>.35&&(e=Ye.y),n=n||l(15)-l(14),e=e||l(13)-l(12),l(4)&&(t=1);for(let[u,d]of[[6,ce.S],[7,ce.F],[5,ce.E],[1,ce.R],[0,ce.K],[3,ce.H],[2,ce.P]])if(h(u)){i=d;break}if(h(8)&&!cn&&(ve.o.mode=="sim"?Ut.spd():ve.o.drill?.q?Ut.demo():Ut.auto()),h(9)&&ve.phase!="over")return Ye.hit=0,Ut.pause()}cn&&(n=e=i=t=0);let s=ve.net=="guest",r=s?-n:n,o=(s?1:-1)*e*-1,a=r>.45?"f":r<-.45?"b":e>.5?"d":"",c=ve.inputs[s?1:0];c.mx=r,c.sx=-o*(Math.abs(r)>.6?.4:1),c.block=!!t,i&&(c.press=i,c.dir=a),kt&&ve.net&&(kt.acc=(kt.acc||0)+1,s?(kt.send({t:"i",i:{mx:+c.mx.toFixed(2),sx:+c.sx.toFixed(2),block:c.block,press:i||0,dir:a}}),c.press=0):kt.acc%2==0&&kt.send({t:"s",s:ve.snap()}))}var Ye={on:0,now:0,hit:0,x:0,y:0,rx:0,ry:0,ps:0,used:0},P1=()=>!!Dn.querySelector("[data-a]")&&(!ve||cn||di.hidden);function I1(){let n=null;try{for(let i of navigator.getGamepads?.()||[])i?.connected&&(!n||i.buttons.some(s=>s.pressed))&&(n=i)}catch{}if(!n){Ye.on&&(Ye.on=0,Ye.now=Ye.hit=0,of(0),ve&&!ve.net&&ve.phase=="fight"&&!cn&&(Ut.pause(),Ln("Controller disconnected")));return}let e=0;n.buttons.forEach((i,s)=>{s<17&&(i.pressed||i.value>.5)&&(e|=1<<s)}),Ye.hit=e&~Ye.now,Ye.now=e;let t=n.axes;Ye.x=t[0]||0,Ye.y=t[1]||0,Ye.rx=t[2]||0,Ye.ry=t[3]||0,Ye.on||(Ye.on=1,Ye.hit=0,Ye.ps=/054c|dualsh|dualse|playstation/i.test(n.id)&&!/xbox/i.test(n.id)?1:0,Ln("Controller connected")),(Ye.hit||Math.hypot(Ye.x,Ye.y)>.5)&&of(1)}function of(n){Ye.used!=n&&(Ye.used=n,document.body.classList.toggle("gpad",!!n),ve&&df(),n||Pt.set(null))}addEventListener("pointerdown",()=>of(0),!0);var Pt={el:null,key:null,rep:0,dir:"",scr:"",list(){return[...(it("#osk")||Dn).querySelectorAll("[data-a]:not([disabled]),input")].filter(e=>e.offsetWidth&&!e.closest("[disabled]"))},id:n=>n.dataset.a||n.dataset.p||n.id,set(n){this.el?.classList.remove("gf"),this.el=n,n&&(this.key=this.id(n),n.classList.add("gf"),n.scrollIntoView({block:"nearest",inline:"nearest"}))},ensure(){if(this.el?.isConnected&&this.el.offsetWidth&&(!it("#osk")||this.el.closest("#osk"))){this.el.classList.add("gf");return}let n=this.list();this.set(n.find(e=>this.id(e)==this.key)||n.find(e=>e.matches(".scroll .item.on"))||n.find(e=>e.matches(".menu button,.btn.go"))||n.find(e=>!e.matches(".bk"))||n[0]||null)},move(n){let e=this.el;if(!e)return;let t=e.getBoundingClientRect(),i=n=="l"||n=="r",s=n=="l"||n=="u"?-1:1,r=null,o=1e9;for(let a of this.list()){if(a==e||i&&(a.contains(e)||e.contains(a))&&!a.matches("span"))continue;let c=a.getBoundingClientRect(),l=i?(c.left+c.right-(t.left+t.right))/2*s:(c.top+c.bottom-(t.top+t.bottom))/2*s;if(l<4)continue;let h=i?Math.max(0,c.top-t.bottom,t.top-c.bottom):Math.max(0,c.left-t.right,t.left-c.right),u=i?Math.abs(c.top+c.bottom-t.top-t.bottom)/2:Math.abs(c.left-t.left);if(i&&h>t.height*1.5)continue;let d=l+h*3+u*(i?1.2:.12);d<o&&(o=d,r=a)}if(r)this.set(r),jt.ui();else if(!i){let a=it(".panel .scroll");a&&a.scrollBy({top:n=="u"?-130:130,behavior:"smooth"})}},slide(n){let e=this.el,t=+e.min,i=+e.max,s=Math.max(+e.step||.01,(i-t)/24);e.value=Math.min(i,Math.max(t,+e.value+n*s)),e.dispatchEvent(new Event("input",{bubbles:!0}))}};function k1(n){if(!Ye.on)return;let e=h=>Ye.now>>h&1,t=h=>Ye.hit>>h&1;if(!Ye.used)return;L1(),Pt.ensure();let i=e(15)-e(14)||(Math.abs(Ye.x)>.55?Math.sign(Ye.x):0),s=e(13)-e(12)||(Math.abs(Ye.y)>.55?Math.sign(Ye.y):0),r=Math.abs(Ye.x)>Math.abs(Ye.y)&&!(e(12)||e(13))?i>0?"r":i<0?"l":"":s>0?"d":s<0?"u":i>0?"r":i<0?"l":"",o=Pt.el?.type=="range"&&(r=="l"||r=="r");if(r!=Pt.dir?(Pt.dir=r,Pt.rep=.36,r&&(o?Pt.slide(r=="r"?1:-1):Pt.move(r))):r&&(Pt.rep-=n)<=0&&(Pt.rep=o?.05:.12,o?Pt.slide(r=="r"?1:-1):Pt.move(r)),Math.abs(Ye.ry)>.25){let h=it(".panel .scroll");h&&(h.scrollTop+=Ye.ry*n*900)}Math.abs(Ye.rx)>.2&&Gt&&(Gt.ang+=Ye.rx*n*3);let a=h=>{let u=typeof h=="string"?Dn.querySelector(h):h;if(u)return u.click(),!0},c=Ye.hit;Ye.hit=0;let l=h=>c>>h&1;if(c){if(it("#osk")){l(0)?a(Pt.el):l(1)||l(9)?Ut.k("done"):l(2)?Ut.k("del"):l(3)&&Ut.k(" ");return}if(l(0)){let h=Pt.el;if(!h)return;h.type=="text"?Ji(h):h.type!="range"&&a(h)}else if(l(1))cn?Ut.resume():a(".bk")||a('[data-a="go:offnet"]')||a('[data-a="menu"]')||a('[data-a="go:career"]');else if(l(4)||l(5)){let h=[...Dn.querySelectorAll(".tabs button")];if(h.length){let u=h.findIndex(g=>g.classList.contains("on")),d=h[(u+(l(5)?1:-1)+h.length)%h.length];Pt.key=null,Pt.set(null),d.click();let f=it("#ed [data-a],#ed input");f&&Pt.set(f)}else(xn=="quick"||xn=="sim")&&!ve?a(`[data-a="q:ar:${l(5)?1:-1}"]`):(l(5)?xt.next():xt.prev(),Ln(xt.cur.n))}else l(3)?(xt.toggle(),Ln(xt.on?xt.cur.n:"Radio paused")):l(9)&&(cn?Ut.resume():xn=="create"&&!ve?Ut.savef():a(".btn.go"))}}function L1(){let n=it("#hint");n||(n=document.createElement("div"),n.id="hint",document.body.append(n));let e=Ye.ps?["\u2715","\u25CB","\u25A1","\u25B3","L1","R1"]:["A","B","X","Y","LB","RB"],t=it("#osk")?[[e[0],"Type"],[e[2],"Delete"],[e[3],"Space"],[e[1],"Done"]]:[[Pt.el?.type=="range"?"\u25C0 \u25B6":e[0],Pt.el?.type=="range"?"Adjust":Pt.el?.type=="text"?"Type":"Select"],[e[1],cn?"Resume":"Back"],[e[4]+" "+e[5],it(".tabs")?"Tabs":(xn=="quick"||xn=="sim")&&!ve?"Location":"Track"],[e[3],"Radio"]],i=t.map(([s,r])=>`<b>${s}</b> ${r}`).join("<i></i>");n._s!=i&&(n._s=i,n.innerHTML=i)}var ph=null;function Ji(n){ph=n,Pt.back=Pt.id(n);let e=n.id=="code",t=document.createElement("div");t.id="osk",t.innerHTML=`<div class="ot"></div>${["1234567890","QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(i=>`<div class="or">${[...i].map(s=>`<button data-a="k:${s}">${s}</button>`).join("")}</div>`).join("")}<div class="or">${e?"":'<button data-a="k:shift">Shift</button><button class="w" data-a="k: ">Space</button>'}<button data-a="k:del">Delete</button><button class="dn" data-a="k:done">Done</button></div>`,Dn.querySelectorAll(".gf").forEach(i=>i.classList.remove("gf")),Dn.append(t),Ji.up=!0,Ji.show(),Pt.set(t.querySelector('[data-a="k:Q"]'))}Ji.show=()=>{let n=it("#osk .ot");n&&(n.textContent=(ph.value||"")+"_")};Ut.k=n=>{let e=ph;if(e){if(n=="done"){it("#osk")?.remove(),ph=null,Pt.key=Pt.back,Pt.el=null;return}if(n=="shift"){Ji.up=!Ji.up;return}n=="del"?e.value=e.value.slice(0,-1):e.value.length<(e.maxLength>0?e.maxLength:30)&&(e.value+=Ji.up||e.id=="code"?n:n.toLowerCase(),Ji.up=n==" "||e.id=="code"),e.dispatchEvent(new Event("input",{bubbles:!0})),Ji.show()}};var hh=n=>{let e=n?.type;kt?.close(),kt=null,ue.on=null,xn=="online"&&Mt("online"),Ln(e=="peer-unavailable"?"No room with that code":e=="busy"?"Every open room is full. Try again in a minute":e=="unavailable-id"?"That room is taken. Try again":"Could not connect. Check your internet and try again")};function uh(){return kt?.close(),kt=new ah((n,e)=>{if(n=="open")kt.send({t:"hi",c:vn(),s:ee.st});else if(n=="lost")ve?.net?ve.phase!="over"&&(fh("online"),Ln("Your opponent left")):hh({});else if(n=="msg")if(e.t=="hi"){if(kt.opp=e,kt.role=="host"){let t=Object.keys(Ti),i=t[Math.random()*t.length|0];kt.send({t:"go",ar:i}),s0(i,"host")}}else if(e.t=="go"){let t=()=>kt.opp?s0(e.ar,"guest"):setTimeout(t,60);t()}else if(e.t=="i"&&ve){let t=ve.inputs[1],i=e.i,s=t.press;Object.assign(t,i),!i.press&&s&&(t.press=s)}else e.t=="s"&&ve?.net=="guest"&&ve.apply(e.s)}),kt}function s0(n,e){let t=vn(),i=kt.opp,s=e=="host",r={pow:5,spd:5,stm:5,def:5,chin:5};ir({mode:"net",net:e,p1:s?t:i.c,p2:s?i.c:t,s1:r,s2:r,arena:n,rounds:3,obj:[],xp:0}),ve.net=e,Dn.innerHTML=""}function D1(n){uh(),kt.local(n)}d1().catch(n=>{console.error(n),it("#bt").textContent="This browser could not start the 3D engine. Try the latest Chrome or Safari."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
