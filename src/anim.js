// Procedural animation: every pose is a small vector, solved to the skeleton with IK so feet stay planted and strikes land on the target.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion();
const IDX={hip:[0,3],hr:[3,3],ch:[6,3],hd:[9,3],lh:[12,3],le:[15,3],rh:[18,3],re:[21,3],lf:[24,3],lr:[27,2],lk:[29,3],rf:[32,3],rr:[35,2],rk:[37,3],la:[40,1],ra:[41,1],lt:[42,1],rt:[43,1],aim:[44,1]};
const N=45;
const mk=(o,b)=>{const a=b?new Float32Array(b):new Float32Array(N);for(const k in o){const [i,n]=IDX[k],v=o[k];if(n==1)a[i]=v;else for(let q=0;q<v.length;q++)if(v[q]!=null)a[i+q]=v[q]}return a};
const GUARD={hip:[0,-.055,-.02],hr:[-.62,.06,0],ch:[-.12,.16,0],hd:[0,.1,0],lh:[.07,.035,.31],le:[.55,-1,.05],rh:[-.055,.02,.2],re:[-.6,-1,-.1],lf:[.1,0,.2],lr:[0,-.12],lk:[.25,0,1],rf:[-.15,0,-.24],rr:[.42,-.85],rk:[-.55,0,1],lt:0,rt:0};
export const G=mk(GUARD);
export const STY={muay:mk({lh:[.09,.09,.3],rh:[-.09,.08,.25],le:[.8,-1,.15],re:[-.8,-1,.1],hip:[0,-.03,-.03],hr:[-.45,0,0],ch:[-.05,.12,0],lf:[.11,0,.17],rf:[-.14,0,-.2]},G),kick:mk({lh:[.09,.0,.33],hip:[0,-.05,0]},G),box:mk({hip:[0,-.085,0],hr:[-.75,.08,0],ch:[-.1,.24,0],lh:[.05,.03,.27],rh:[-.03,.03,.17]},G)};
// where the guard sits, from the centre of the head: out to the side, up, forward. Lead hand, rear hand, then both hands when blocking
export const HANDS={box:[[.15,-.18,.285],[.15,-.2,.135],[.135,-.125,.1]],kick:[[.145,-.19,.285],[.148,-.195,.125],[.135,-.125,.1]],muay:[[.142,-.13,.24],[.145,-.125,.16],[.13,-.12,.11]]};
export const P={
 block:{lh:[.055,.09,.17],rh:[-.055,.09,.16],le:[.35,-1,.35],re:[-.35,-1,.35],ch:[-.02,.34,0],hr:[-.4,.12,0],hip:[0,-.09,-.03],hd:[0,.28,0]},
 blockLow:{lk:[.4,0,1],lf:[.13,.34,.2],la:1,lh:[.055,.06,.18],rh:[-.055,.08,.16],ch:[-.02,.25,0],hip:[-.03,-.02,-.08],hd:[0,.2,0]},
 fade:{hip:[-.2,-.2,-.2],hr:[-.8,.05,.2],ch:[-.35,.12,.42],hd:[.1,.1,.1],lh:[.05,.02,.24]},
 stun:{lh:[.12,-.2,.22],rh:[-.12,-.24,.18],ch:[.1,.42,.12],hd:[.1,.4,.2],hip:[0,-.13,0],hr:[-.3,.05,.06]},
 win:{lh:[.34,.42,.05],le:[1,-.2,-.2],rh:[-.34,.42,.05],re:[-1,-.2,-.2],hr:[0,-.02,0],ch:[0,-.16,0],hd:[0,-.2,0],hip:[0,-.01,0],lf:[.16,0,.05],rf:[-.16,0,-.03],rr:[0,-.2],lr:[0,.2]},
 flex:{lh:[.2,.05,.14],rh:[-.2,.05,.14],le:[1,.1,-.1],re:[-1,.1,-.1],hr:[-.15,0,0],ch:[0,-.05,0],hd:[0,0,0],hip:[0,-.01,0],lf:[.15,0,.04],rf:[-.16,0,-.06],rr:[0,-.3],lr:[0,.2]},
 rest:{lh:[.25,-.63,.05],rh:[-.25,-.63,.05],le:[.35,-.1,-1],re:[-.35,-.1,-1],lt:.2,rt:.2,hr:[0,0,0],ch:[0,.03,0],hd:[0,0,0],hip:[0,-.008,0],lf:[.13,0,.02],rf:[-.13,0,-.02],rr:[0,-.25],lr:[0,.25]},
 sit:{hip:[0,-.62,-.1],hr:[-.3,-.1,0],ch:[0,.4,.1],hd:[0,.35,0],lh:[.2,-.45,.3],rh:[-.3,-.52,-.15],lf:[.2,0,.42],rf:[-.22,0,.25],rr:[0,-.3],lk:[.3,1,.6],rk:[-.4,1,.5]},
 down:{hip:[0,-.86,-.35],hr:[0,-1.52,0],ch:[0,-.03,.05],hd:[.4,-.05,.25],lh:[.5,.12,-.08],rh:[-.42,.3,-.08],le:[1,0,-.6],re:[-1,0,-.6],lf:[.2,.0,.5],rf:[-.16,.06,.3],lk:[.3,1,.2],rk:[-.4,1,.3],la:1,ra:1,lt:.7,rt:.5},
 fall:{hip:[0,-.42,-.28],hr:[-.1,-.75,.1],ch:[.1,.15,.15],hd:[.2,-.35,.2],lh:[.35,.25,.25],rh:[-.35,.3,.2],lf:[.16,.06,.4],rf:[-.2,0,.12],rr:[0,-.4],lk:[.3,1,.5],rk:[-.5,.6,.8]},
};
// keys: [time, ease, overrides]; ease 0 smooth, 1 accelerate, 2 decelerate
const m=(o)=>o,mask=o=>{const a=new Uint8Array(N);for(const k in o){const [i,n]=IDX[k];if(n==1)a[i]=1;else o[k].forEach((v,q)=>{if(v!=null)a[i+q]=1})}return a};
export const MOVES={
 jab:m({n:'Jab',limb:'lh',at:'head',su:.12,ac:.05,rc:.17,dmg:4,rng:.98,lunge:.1,st:4,stun:.24,push:.1,k:[[.05,2,{hip:[0,-.06,0]}],[.12,1,{lh:[.02,.05,.62],le:[.7,-.6,0],ch:[-.42,.14,0],hr:[-.78,.05,0],hip:[.02,-.07,.08],aim:1,lt:1.3}],[.17,0,{lh:[.02,.05,.6],le:[.7,-.6,0],ch:[-.4,.14,0],hip:[.02,-.07,.08],aim:1,lt:1.3}]]}),
 bodyjab:m({n:'Body Jab',limb:'lh',at:'body',su:.15,ac:.05,rc:.2,dmg:4,rng:1,lunge:.13,st:5,stun:.24,push:.08,k:[[.06,2,{hip:[0,-.16,.02]}],[.15,1,{lh:[.02,-.08,.6],le:[.8,-.4,0],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}],[.2,0,{lh:[.02,-.08,.58],ch:[-.35,.3,.12],hip:[.03,-.27,.12],aim:1,lt:1.3}]]}),
 cross:m({n:'Cross',limb:'rh',at:'head',su:.17,ac:.05,rc:.24,dmg:8,rng:1.02,lunge:.12,st:7,stun:.34,push:.22,k:[[.08,2,{rh:[-.13,.0,.1],hr:[-.8,.05,0],ch:[-.2,.1,0]}],[.17,1,{rh:[-.02,.05,.63],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.42,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}],[.22,0,{rh:[-.02,.05,.6],re:[-.8,-.5,0],hr:[.22,.1,0],ch:[.4,.2,-.08],hip:[-.02,-.08,.1],rr:[.75,-.3],aim:1,rt:1.3,lh:[.08,.04,.16]}]]}),
 // hooks: elbow comes up and out, the bent arm swings round in a wide arc in front of the body, lands on the side of the target, then comes straight back to the cheek. The chest turns about 65 degrees and stops there
 hook:m({n:'Lead Hook',limb:'lh',at:'head',arc:1,hk:1,su:.2,ac:.06,rc:.27,dmg:9,rng:.86,lunge:.16,st:8,stun:.38,push:.18,k:[
  [.08,0,{lh:[.34,-.05,.11],le:[.98,-.35,-.32],hr:[-.34,.06,0],ch:[.22,.16,.04],hip:[.05,-.1,.02],rh:[-.06,.02,.19]}],
  [.145,0,{lh:[.46,.03,.18],le:[.82,.12,-.67],hr:[-.62,.05,0],ch:[.04,.14,0],hip:[.04,-.09,.06],lr:[.25,-.5],rh:[-.06,.02,.19],lt:.3}],
  [.2,1,{lh:[.36,.06,.31],le:[.48,.16,-.99],hr:[-.92,.05,0],ch:[-.24,.12,-.06],hip:[.03,-.09,.08],lr:[.5,-.85],rh:[-.06,.02,.18],aim:1,lt:.6}],
  [.275,0,{lh:[.23,.04,.35],le:[.45,.10,-.96],hr:[-1.0,.05,0],ch:[-.32,.12,-.06],hip:[.03,-.09,.07],lr:[.5,-.85],rh:[-.06,.02,.18],aim:.35,lt:.5}],
  [.38,0,{lh:[.22,.0,.23],le:[.60,-.6,-.53],hr:[-.8,.06,0],ch:[-.2,.15,0],hip:[.01,-.07,.03],lr:[.2,-.45],lt:.15}]]}),
 bodyhook:m({n:'Liver Hook',limb:'lh',at:'body',arc:1,hk:1,su:.21,ac:.06,rc:.28,dmg:9,rng:.84,lunge:.16,st:8,stun:.42,push:.14,k:[
  [.085,0,{lh:[.30,-.27,.11],le:[.99,-.5,-.34],hr:[-.3,.12,0],ch:[.24,.28,.26],hip:[.08,-.2,.04],rh:[-.06,.03,.19]}],
  [.15,0,{lh:[.43,-.24,.19],le:[.84,-.25,-.65],hr:[-.6,.12,0],ch:[.06,.28,.24],hip:[.07,-.21,.08],lr:[.25,-.45],rh:[-.06,.03,.19],lt:-.3}],
  [.21,1,{lh:[.35,-.2,.28],le:[.5,-.12,-.97],hr:[-.92,.1,0],ch:[-.2,.26,.2],hip:[.06,-.2,.1],lr:[.45,-.8],rh:[-.06,.03,.18],aim:1,lt:-.5}],
  [.285,0,{lh:[.21,-.15,.32],le:[.48,-.1,-.95],hr:[-1.0,.1,0],ch:[-.28,.24,.16],hip:[.05,-.18,.09],lr:[.45,-.8],rh:[-.06,.03,.18],aim:.35,lt:-.4}],
  [.39,0,{lh:[.22,-.06,.22],le:[.61,-.7,-.53],hr:[-.8,.08,0],ch:[-.18,.2,.06],hip:[.03,-.12,.04],lr:[.2,-.4]}]]}),
 upper:m({n:'Uppercut',limb:'rh',at:'chin',arc:1,su:.22,ac:.06,rc:.3,dmg:10,rng:.82,lunge:.16,st:9,stun:.42,push:.16,k:[[.11,2,{rh:[-.16,-.34,.12],re:[-.6,-.6,-1],hr:[-.75,.1,0],ch:[-.35,.3,-.25],hip:[-.05,-.2,.02]}],[.22,1,{rh:[-.02,.12,.36],re:[-.3,-1,.1],hr:[.2,-.02,0],ch:[.35,-.02,0],hip:[0,-.0,.1],rr:[.8,-.3],aim:1,rt:-1.2}],[.29,2,{rh:[-.02,.3,.28],re:[-.3,-1,.2],hr:[.25,-.04,0],ch:[.4,-.08,0],hip:[0,.0,.08],rr:[.8,-.3],rt:-1.2}]]}),
 overhand:m({n:'Overhand',limb:'rh',at:'head',arc:1,su:.27,ac:.06,rc:.36,dmg:13,rng:1,lunge:.24,st:12,stun:.46,push:.35,k:[[.14,2,{rh:[-.32,.16,.0],re:[-1,.3,-.3],hr:[-.85,.02,0],ch:[-.35,.02,.2]}],[.27,1,{rh:[.02,.06,.58],re:[-1,.35,0],hr:[.35,.15,0],ch:[.5,.38,.25],hip:[.08,-.14,.16],rr:[.85,-.2],aim:1,rt:1.5}],[.34,2,{rh:[.14,-.14,.42],re:[-1,.2,0],hr:[.45,.18,0],ch:[.55,.45,.25],hip:[.08,-.16,.16],rr:[.85,-.2],rt:1.5}]]}),
 elbow:m({n:'Slashing Elbow',limb:'re',at:'head',arc:1,su:.17,ac:.06,rc:.27,dmg:10,rng:.68,lunge:.2,st:8,stun:.4,push:.14,k:[[.08,2,{rh:[-.2,.1,.08],re:[-1,.2,-.2],hr:[-.6,0,0],ch:[-.3,.05,0]}],[.17,1,{rh:[.05,.06,.12],re:[-.4,.6,1],hr:[.3,.05,0],ch:[.55,.16,0],hip:[0,-.05,.14],rr:[.7,-.2],aim:1}],[.24,2,{rh:[.18,.0,.12],re:[.5,.3,1],hr:[.4,.05,0],ch:[.7,.2,0],hip:[0,-.05,.13],rr:[.7,-.2],aim:.5}]]}),
 knee:m({n:'Knee',limb:'rk',at:'body',su:.2,ac:.07,rc:.28,dmg:11,rng:.76,lunge:.24,st:9,stun:.44,push:.22,k:[[.09,2,{lh:[.12,.16,.36],rh:[-.12,.16,.36],ch:[-.05,.2,0],hip:[0,-.06,.04]}],[.2,1,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.2],lh:[.1,-.0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}],[.27,0,{rf:[-.08,.5,.05],ra:1,rk:[-.1,.6,1],hr:[.2,-.38,0],ch:[0,.12,0],hip:[.04,.04,.18],lh:[.1,-.0,.24],rh:[-.14,-.02,.2],lr:[.35,-.1],aim:1,rt:.6}]]}),
 // round kicks (low, body, high): the hip turns over, the knee leads across the body with the heel tucked behind it, then the shin whips in and lands with the instep and lower shin. Toes stay pointed, standing foot pivots out
 low:m({n:'Low Kick',limb:'rf',at:'leg',arc:1,sh:[.15,.1],fl:1,su:.22,ac:.07,rc:.32,dmg:7,rng:1.14,lunge:.08,st:7,stun:.28,push:.06,k:[
  [.07,0,{hr:[-.6,.03,0],ch:[-.06,.16,0],hip:[.04,-.09,.03],lr:[.15,.3],rf:[-.22,.05,-.24],ra:.5,rk:[-.4,.1,1],rh:[-.1,.02,.19],aim:0}],
  [.15,0,{hr:[.2,-.05,.12],ch:[-.16,.12,-.04],hip:[.07,-.06,.05],lr:[.4,.95],rf:[-.44,.36,.06],ra:1,rk:[.05,.4,.9],rh:[-.16,-.1,.17],re:[-.7,-1,-.15],rt:.85}],
  [.22,1,{hr:[1.12,-.12,.24],ch:[-.02,.1,-.14],hip:[.09,-.06,.06],lr:[.5,1.45],rf:[-.04,.42,.8],ra:1,rk:[.5,.5,.3],rh:[-.21,-.2,.15],re:[-.7,-1,-.15],aim:1,rt:.95}],
  [.29,0,{hr:[1.34,-.08,.2],ch:[.06,.12,-.12],hip:[.08,-.06,.05],lr:[.48,1.6],rf:[.28,.36,.6],ra:1,rk:[.85,.35,.35],rh:[-.21,-.2,.15],aim:0,rt:.9}],
  [.4,0,{hr:[.62,-.06,.08],ch:[0,.13,-.03],hip:[.07,-.04,.03],lr:[.36,.85],rf:[-.08,.42,.3],ra:1,rk:[.2,.55,.95],rh:[-.14,-.08,.18],re:[-.65,-1,-.1],rt:.5}],
  [.52,0,{hr:[-.2,.02,0],ch:[-.05,.14,0],hip:[.03,-.06,0],lr:[.12,.15],rf:[-.24,.13,-.12],ra:.85,rk:[-.4,.2,1],rr:[.3,-.7],rt:.1}]]}),
 body:m({n:'Body Kick',limb:'rf',at:'body',arc:1,sh:[.2,.1],fl:1,su:.29,ac:.07,rc:.4,dmg:12,rng:1.22,lunge:.1,st:11,stun:.42,push:.4,k:[
  [.07,0,{hr:[-.76,.05,-.03],ch:[-.02,.16,.03],hip:[.04,-.1,.05],lr:[.1,.25],rf:[-.17,.0,-.26],ra:0,rr:[.9,-.55],rk:[-.6,.1,1],rh:[-0.1,0.04,0.2],re:[-.7,-1,-.1],lh:[.1,.08,.27],aim:0}],
  [.145,0,{hr:[-.15,-.06,.14],ch:[-.22,.13,-.03],hip:[.08,-.03,.05],lr:[.38,.65],rf:[-.42,.42,-.16],ra:1,rk:[-.25,.4,.9],rh:[-0.2,-0.1,0.13]}],
  [.22,0,{hr:[.5,-.2,.3],ch:[-.36,.1,-.14],hip:[.1,-.01,.04],lr:[.52,1.05],rf:[-.5,.7,.14],rk:[.4,.7,.55],rh:[-0.3,-0.26,0.04],re:[-.75,-1,-.25],lh:[.06,.09,.2],aim:.05,rt:.85}],
  [.29,1,{hr:[1.08,-.37,.46],ch:[-.02,.08,-.25],hip:[.11,.0,.03],lr:[.58,1.42],rf:[.02,1.02,.78],rk:[.95,.3,.05],rh:[-0.3,-0.3,0.04],re:[-.75,-1,-.25],aim:1,rt:.95}],
  [.365,0,{hr:[1.36,-.3,.4],ch:[.1,.1,-.2],hip:[.1,.0,.03],lr:[.56,1.62],rf:[.36,.94,.58],ra:1,rk:[.85,.35,.3],rh:[-0.3,-0.3,0.04],aim:0,rt:.9}],
  [.46,0,{hr:[.95,-.18,.22],ch:[.06,.12,-.08],hip:[.09,-.02,.02],lr:[.45,1.2],rf:[.1,.72,.44],rk:[.5,.5,.7],rh:[-0.28,-0.18,0]}],
  [.57,0,{hr:[.22,-.05,.06],ch:[.0,.13,.0],hip:[.06,-.04,.02],lr:[.26,.62],rf:[-.18,.44,.16],ra:1,rk:[-.05,.5,1],rh:[-0.13,-0.02,0.14],re:[-.8,-.9,-.1],rt:.4}],
  [.67,0,{hr:[-.3,.03,.0],ch:[-.06,.13,.0],hip:[.03,-.07,.0],lr:[.08,.08],rf:[-.21,.1,-.16],ra:.8,rk:[-.65,.2,1],rr:[.5,-.7],rt:.15}]]}),
 head:m({n:'Head Kick',limb:'rf',at:'head',arc:1,sh:[.135,.1],fl:1,su:.36,ac:.07,rc:.47,dmg:17,rng:1.18,lunge:.14,st:15,stun:.52,push:.42,k:[
  // sink and load onto the front leg, back heel lifts
  [.09,0,{hr:[-.78,.06,-.04],ch:[-.02,.18,.04],hip:[.05,-.11,.05],lr:[.12,.25],rf:[-.17,.0,-.26],ra:0,rr:[.95,-.55],rk:[-.6,.1,1],rh:[-0.1,0.05,0.2],re:[-.7,-1,-.1],lh:[.1,.08,.27],aim:0}],
  // knee drives up and out with the heel tucked behind it
  [.18,0,{hr:[-.2,-.1,.2],ch:[-.24,.14,-.04],hip:[.09,-.03,.05],lr:[.42,.7],rf:[-.4,.5,-.2],ra:1,rk:[-.25,.5,.85],rh:[-0.2,-0.08,0.14]}],
  // hips turn over before the shin comes round
  [.27,0,{hr:[.52,-.36,.5],ch:[-.42,.08,-.2],hip:[.12,.01,.02],lr:[.62,1.2],rf:[-.52,.96,.12],rk:[.5,.85,.35],rh:[-0.3,-0.26,0.04],re:[-.75,-1,-.25],lh:[.05,.1,.2],aim:.05,rt:.85}],
  [.36,1,{hr:[1.2,-.72,.8],ch:[-.1,.02,-.36],hip:[.13,.035,-.02],lr:[.7,1.65],rf:[.02,1.55,.7],rk:[.95,.15,-.15],rh:[-0.3,-0.3,0.04],re:[-.75,-1,-.25],aim:1,rt:.95}],
  [.44,0,{hr:[1.52,-.62,.7],ch:[.08,.06,-.3],hip:[.12,.02,-.02],lr:[.68,1.9],rf:[.4,1.4,.46],ra:1,rk:[.9,.2,.15],rh:[-0.3,-0.3,0.04],aim:0,rt:.9}],
  // shin folds back in and the leg unwinds the way it came
  [.55,0,{hr:[1.12,-.34,.42],ch:[.06,.12,-.12],hip:[.1,.0,.0],lr:[.55,1.5],rf:[.16,.98,.42],rk:[.65,.5,.55],rh:[-0.3,-0.2,0]}],
  [.67,0,{hr:[.34,-.1,.12],ch:[.0,.14,.0],hip:[.07,-.03,.02],lr:[.34,.8],rf:[-.16,.6,.2],ra:1,rk:[-.05,.6,.95],rh:[-0.14,-0.02,0.14],re:[-.8,-.9,-.1],rt:.4}],
  [.79,0,{hr:[-.26,.03,.0],ch:[-.06,.14,.02],hip:[.03,-.07,.0],lr:[.1,.12],rf:[-.22,.12,-.16],ra:.85,rk:[-.65,.2,1],rr:[.55,-.7],rt:.15}]]}),
 teep:m({n:'Teep',limb:'lf',at:'body',su:.2,ac:.08,rc:.28,dmg:6,rng:1.32,lunge:.1,st:6,stun:.3,push:.75,heel:1,k:[[.1,2,{lf:[.06,.75,.28],la:1,lk:[.1,1,.6],hr:[-.45,-.12,0],ch:[-.05,.15,0],hip:[-.04,.0,-.05]}],[.2,1,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.08],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}],[.28,0,{lf:[.02,.98,.95],la:1,lk:[.1,1,.3],hr:[-.5,-.42,0],ch:[-.05,.1,0],hip:[-.04,.01,.1],rr:[.3,-1],rh:[-.09,.04,.18],lh:[.14,-.12,.2],aim:1,lt:-.35}]]}),
 backfist:m({n:'Spinning Backfist',limb:'rh',at:'head',arc:1,rev:1,fl:1,su:.4,ac:.07,rc:.42,dmg:14,rng:1.06,lunge:.2,st:12,stun:.5,push:.3,wrap:2,k:[
  // step across with the front foot, coil, fists tight to the chest
  [.1,0,{hr:[-.98,.1,.03],ch:[-.12,.2,.05],hip:[.05,-.12,.06],lf:[.0,0,.25],lr:[.4,-.75],rf:[-.13,0,-.2],ra:0,rr:[.7,-1.3],rh:[-.08,-.08,.16],re:[-.6,-1,-.1],lh:[.08,.02,.2],aim:0}],
  // back to them, turning on the ball of the front foot
  [.2,0,{hr:[-2.05,.1,.05],ch:[-.2,.16,.05],hip:[.02,-.1,.12],lf:[-.02,0,.25],lr:[.62,-1.8],rf:[-.1,.09,-.08],ra:.85,rr:[.4,-2.4],rk:[0,.2,1],rh:[-.1,-.1,.15],re:[-.8,-.8,0]}],
  // hips have already passed; the elbow opens and drags the fist behind it
  [.3,0,{hr:[-3.36,.05,.02],ch:[-.18,.08,.0],hip:[-.01,-.08,.15],lr:[.6,-3.05],rf:[.1,.08,.14],ra:.85,rr:[.3,-3.6],rk:[0,.2,1],rh:[-.2,-.02,.1],re:[-1,.05,-.1],aim:0,rt:.6}],
  [.4,1,{hr:[-4.42,.03,-.03],ch:[-.62,.02,-.08],hip:[-.01,-.07,.16],lr:[.45,-4.0],rf:[.1,0,.3],ra:0,rr:[.12,-4.4],rh:[-.63,.09,.03],re:[-.3,-1,-.4],lh:[.1,-.06,.16],aim:1,rt:.2}],
  // the arm sails past and the body follows it round
  [.49,0,{hr:[-5.12,.05,-.02],ch:[-.56,.08,-.05],hip:[.0,-.08,.13],lr:[.3,-4.7],rf:[.08,0,.26],ra:0,rr:[.25,-4.9],rh:[-.5,.0,.12],re:[-.6,-1,-.35],lh:[.1,.0,.2],le:[.6,-1,0],aim:0,rt:.25}],
  [.62,0,{hr:[-5.94,.07,.0],ch:[-.32,.14,.02],hip:[.01,-.1,.06],lf:[.05,0,.2],lr:[.16,-5.6],rf:[-.02,.08,.02],ra:.8,rr:[.4,-5.9],rk:[0,.2,1],rh:[-.22,-.04,.2],re:[-.7,-1,-.2],lh:[.09,.03,.24],le:[.55,-1,.05]}],
  [.75,0,{hr:[-6.55,.05,.0],ch:[-.14,.16,.0],hip:[.0,-.09,.0],lr:[.04,-6.2],rf:[-.14,.02,-.18],ra:.3,rr:[.3,-6.9]}]]}),
 front:m({n:'Front Kick',limb:'rf',at:'chin',su:.25,ac:.07,rc:.33,dmg:10,rng:1.2,lunge:.12,st:9,stun:.4,push:.45,heel:1,k:[[.13,2,{rf:[-.06,.72,.24],ra:1,rk:[-.05,1,.7],hr:[.0,-.16,0],ch:[-.02,.14,0],hip:[.04,.0,.02],lr:[.25,.25],rt:.5}],[.25,1,{rf:[0,1.42,.78],ra:1,rk:[0,1,.2],hr:[.18,-.62,0],ch:[0,.3,0],hip:[.05,.02,.08],lr:[.55,.35],lh:[.12,-.02,.2],rh:[-.2,-.24,.06],aim:1,rt:.75}],[.32,2,{rf:[-.04,1.0,.55],ra:1,rk:[0,1,.4],hr:[.12,-.35,0],ch:[0,.2,0],hip:[.05,.01,.06],lr:[.45,.3],rh:[-.18,-.2,.08],rt:.6}],[.52,0,{rf:[-.2,.16,-.08],ra:1,rk:[-.5,.4,1],rr:[.3,-.75],hr:[-.25,.02,0],hip:[.02,-.04,0],lr:[.1,.05],rt:.2}]]}),
 revround:m({n:'Reverse Roundhouse',limb:'rf',at:'head',arc:1,rev:1,heel:1,fl:1,su:.48,ac:.08,rc:.5,dmg:20,rng:1.2,lunge:.16,st:16,stun:.58,push:.5,wrap:1,k:[
  [.11,0,{hr:[-1.0,.11,.03],ch:[-.14,.2,.04],hip:[.06,-.13,.05],lf:[.03,0,.22],lr:[.4,-.75],rf:[-.14,0,-.2],ra:0,rr:[.8,-1.3],rh:[-.09,-.04,.17],re:[-.6,-1,-.1],lh:[.09,.03,.22],aim:0}],
  [.215,0,{hr:[-2.12,.12,.04],ch:[-.18,.16,.02],hip:[.06,-.09,.05],lr:[.64,-1.9],rf:[-.1,.14,-.12],ra:.9,rk:[0,.2,1],rh:[-.13,-.1,.15],lh:[.12,-.02,.18]}],
  // knee comes up across the body while the hips keep turning
  [.315,0,{hr:[-3.24,.18,-.16],ch:[-.24,.1,-.08],hip:[.08,-.03,.02],lr:[.7,-2.85],rf:[.2,.62,-.06],ra:1,rk:[0,.2,1],rh:[-.2,-.18,.1],lh:[.2,-.06,.12]}],
  // leg unfolds on the far side and sweeps in flat
  [.4,0,{hr:[-4.0,.26,-.44],ch:[-.26,.06,-.18],hip:[.1,.01,-.02],lr:[.7,-3.4],rf:[.5,1.22,.36],rk:[0,.2,1],rh:[-.3,-.28,.02],lh:[.26,-.04,.06],aim:.05,rt:.3}],
  [.48,1,{hr:[-4.6,.3,-.64],ch:[-.2,.04,-.26],hip:[.1,.03,-.04],lr:[.7,-3.85],rf:[.05,1.55,.72],ra:1,rk:[0,.2,1],rh:[-.36,-.34,-.08],lh:[.24,-.02,.08],aim:1,rt:.4}],
  [.57,0,{hr:[-5.12,.22,-.54],ch:[-.2,.06,-.2],hip:[.1,.02,-.03],lr:[.66,-4.45],rf:[-.5,1.3,.4],rk:[0,.2,1],rh:[-.3,-.26,.0],lh:[.16,.02,.16],aim:0,rt:.5}],
  // heel hooks back under, then the leg drops in behind
  [.69,0,{hr:[-5.68,.12,-.22],ch:[-.18,.12,-.06],hip:[.07,-.03,.0],lr:[.45,-5.15],rf:[-.42,.72,.06],ra:1,rk:[0,.2,1],rh:[-.18,-.08,.1],re:[-.8,-.8,-.1],lh:[.1,.04,.25]}],
  [.83,0,{hr:[-6.25,.06,-.02],ch:[-.16,.15,.0],hip:[.03,-.08,.0],lf:[.08,0,.18],lr:[.15,-5.95],rf:[-.22,.17,-.16],ra:.85,rk:[0,.2,1],rr:[.5,-.7],rh:[-.09,.03,.2],rt:.1}],
  [.95,0,{hr:[-6.75,.04,.0],ch:[-.1,.15,.0],hip:[.0,-.075,-.01],lr:[.0,-6.35],rf:[-.16,.02,-.23],ra:.2}]]}),
 superman:m({n:'Superman Punch',limb:'rh',at:'head',sp:1,su:.42,ac:.1,rc:.46,dmg:25,rng:1.5,lunge:1.0,st:0,stun:.8,push:.8,kd:1,k:[[.14,2,{hip:[0,-.2,.0],hr:[-.75,.15,0],ch:[-.2,.25,0],rh:[-.14,-.02,.1],lh:[.08,.04,.26]}],[.28,0,{hip:[0,.12,.08],hr:[-.4,.0,0],ch:[-.4,.02,0],rf:[-.08,.62,.18],ra:1,rk:[-.05,.8,1],lf:[.08,.2,-.05],la:.8,rh:[-.2,.08,.02],re:[-1,-.1,-.5],lh:[.1,.06,.34],lt:.5,rt:.6}],[.42,1,{hip:[0,.24,.22],hr:[.25,.42,0],ch:[.4,.12,-.05],rf:[-.16,.55,-.72],ra:1,rk:[-.1,-1,.35],lf:[.1,.3,-.3],la:1,lk:[.1,-.2,1],rh:[-.02,.06,.64],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:1,rt:1.3,lt:.7}],[.52,0,{hip:[0,.12,.22],hr:[.25,.36,0],ch:[.4,.15,-.05],rf:[-.16,.35,-.6],ra:1,rk:[-.1,-.6,.7],lf:[.1,.1,.0],la:1,rh:[-.02,.06,.6],re:[-.8,-.3,0],lh:[.09,.04,.16],aim:.8,rt:1.3,lt:.3}],[.68,0,{hip:[0,-.17,.08],hr:[-.2,.2,0],ch:[0,.2,0]}]]}),
 flyknee:m({n:'Flying Knee',limb:'rk',at:'chin',sp:1,su:.36,ac:.1,rc:.5,dmg:26,rng:1.35,lunge:.75,st:0,stun:.8,push:.7,kd:1,k:[[.14,2,{hip:[0,-.24,.02],ch:[-.1,.4,0],lh:[.16,-.2,.1],rh:[-.16,-.2,.1]}],[.36,1,{hip:[0,.42,.16],rf:[-.06,.95,.0],ra:1,rk:[-.05,.8,1],lf:[.08,.42,-.28],la:1,lk:[.1,-.2,1],hr:[.1,-.28,0],ch:[0,.25,0],lh:[.1,.0,.26],rh:[-.2,-.2,.0],aim:1,rt:.6,lt:.8}],[.46,0,{hip:[0,.36,.18],rf:[-.06,.9,.0],ra:1,rk:[-.05,.8,1],lf:[.08,.32,-.24],la:1,hr:[.1,-.28,0],ch:[0,.25,0],aim:.8,rt:.6,lt:.8}],[.66,0,{hip:[0,-.16,.06],hr:[-.3,.15,0]}]]}),
 spin:m({n:'Spinning Back Kick',limb:'rf',at:'body',sp:1,heel:1,su:.44,ac:.09,rc:.46,dmg:25,rng:1.3,lunge:.22,st:0,stun:.8,push:1.1,kd:1,k:[[.1,0,{hr:[-1.25,.08,0],ch:[-.2,.17,0],hip:[.04,-.09,.03]}],[.2,0,{hr:[-2.3,.1,0],ch:[-.3,.15,0],hip:[.05,-.08,.05],lr:[.6,-1.6],rf:[-.1,.12,-.1],ra:.7}],[.32,0,{hr:[-3.25,.3,0],ch:[-.3,.1,0],hd:[-.7,0,0],hip:[.07,-.03,.04],lr:[.7,-2.6],rf:[-.02,.7,.05],ra:1,rk:[-.2,1,-.3]}],[.44,1,{hr:[-3.82,.62,.1],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.08],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.53,0,{hr:[-4.1,.58,.08],ch:[-.35,-.1,0],hd:[-.6,0,0],hip:[.08,.02,.1],lr:[.7,-2.9],rf:[0,1.05,.95],ra:1,rk:[-.3,1,-.2],aim:1,rt:-.4}],[.62,0,{hr:[-4.7,.36,.04],ch:[-.28,.02,0],hd:[-.3,0,0],hip:[.06,-.01,.05],lr:[.5,-4],rf:[-.05,.62,.3],ra:1,rk:[-.25,1,.2]}],[.76,0,{hr:[-5.7,.12,0],ch:[-.2,.1,0],hip:[.02,-.06,.01],lr:[.2,-5.4],rf:[-.15,.15,-.1],ra:.6}]],wrap:1}),
 blackout:m({n:'Blackout Uppercut',limb:'rh',at:'chin',sp:1,su:.36,ac:.08,rc:.48,dmg:26,rng:1.05,lunge:.42,st:0,stun:.8,push:.5,kd:1,arc:1,k:[[.2,2,{rh:[-.26,-.46,-.08],re:[-.6,-.3,-1],hr:[-1.05,.15,0],ch:[-.5,.42,-.35],hip:[-.1,-.34,.06]}],[.36,1,{rh:[0,.2,.36],re:[-.3,-1,.1],hr:[.4,-.12,0],ch:[.5,-.1,0],hip:[0,.1,.16],rr:[1,-.1],lr:[.5,0],aim:1,rt:-1.3}],[.46,2,{rh:[.04,.52,.16],re:[-.3,-.8,.5],hr:[.5,-.18,0],ch:[.55,-.22,0],hip:[0,.12,.12],rr:[1,-.1],lr:[.5,0],rt:-1.3}]]}),
 // a two-footed kangaroo kick: drop, spring, tuck, then both heels at once
 roo:m({n:'Roo Thump',limb:'rf',at:'body',sp:1,heel:1,fl:1,su:.42,ac:.09,rc:.56,dmg:26,rng:1.42,lunge:.42,st:0,stun:.8,push:1.2,kd:1,k:[
  [.14,0,{hip:[0,-.27,-.03],hr:[-.32,.14,0],ch:[-.05,.42,0],lh:[.2,-.2,.14],rh:[-.2,-.2,.14],le:[.7,-.8,-.3],re:[-.7,-.8,-.3],lf:[.11,0,.12],rf:[-.12,0,-.1],la:0,ra:0,lr:[0,0],rr:[.2,-.3],aim:0}],
  [.29,0,{hip:[0,.24,.08],hr:[-.12,-.22,0],ch:[0,.34,0],lf:[.11,.6,.3],rf:[-.11,.6,.3],la:1,ra:1,lk:[.12,1,.5],rk:[-.12,1,.5],lh:[.3,.04,.16],rh:[-.3,.04,.16],lt:.2,rt:.2}],
  [.42,1,{hip:[0,.3,-.06],hr:[-.05,-.8,0],ch:[0,.12,0],lf:[.1,1.1,.74],rf:[-.07,1.12,.78],lk:[.12,1,.2],rk:[-.12,1,.2],lh:[.38,-.22,-.02],rh:[-.38,-.22,-.02],le:[.8,-.3,-.6],re:[-.8,-.3,-.6],aim:1}],
  [.53,0,{hip:[0,.24,-.06],hr:[-.1,-.6,0],ch:[0,.24,0],lf:[.11,.9,.66],rf:[-.1,.9,.66],aim:0}],
  [.7,0,{hip:[0,-.02,.0],hr:[-.3,-.05,0],ch:[0,.24,0],lf:[.12,.2,.2],rf:[-.13,.18,-.04],la:1,ra:1,lk:[.2,.4,1],rk:[-.3,.4,1],lh:[.26,-.12,.18],rh:[-.24,-.12,.16]}],
  [.82,0,{hip:[0,-.21,.0],hr:[-.45,.12,0],ch:[-.05,.32,0],lf:[.11,0,.18],rf:[-.15,0,-.2],la:0,ra:0,lh:[.12,-.02,.26],rh:[-.12,-.02,.2]}]]}),
 // leaping lead hook, feet leave together and land with the punch
 taper:m({n:'Fresh Fade',limb:'lh',at:'head',arc:1,hk:1,sp:1,fl:1,su:.36,ac:.08,rc:.5,dmg:26,rng:1.16,lunge:.62,st:0,stun:.8,push:.8,kd:1,k:[
  [.14,0,{hip:[.06,-.25,.0],hr:[-.1,.16,0],ch:[.32,.32,.14],lh:[.24,-.16,.1],le:[1,-.35,-.4],rh:[-.08,.02,.18],lf:[.11,0,.16],rf:[-.15,0,-.2],la:0,ra:0,rr:[.7,-.6],aim:0}],
  [.26,0,{hip:[.05,-.02,.12],hr:[-.45,.02,0],ch:[.2,.14,0],lh:[.44,.0,.18],le:[.95,.05,-.5],lf:[.1,.13,.28],rf:[-.15,.1,-.26],la:.9,ra:.9,lk:[.25,.3,1],rk:[-.5,.1,1]}],
  [.36,1,{hip:[.03,-.09,.18],hr:[-.95,.05,0],ch:[-.28,.12,-.1],lh:[.37,.07,.31],le:[.48,.16,-.99],rh:[-.07,.04,.17],lf:[.1,0,.3],lr:[.5,-1.0],la:0,rf:[-.15,.02,-.2],ra:.2,aim:1,lt:.7}],
  [.45,0,{hip:[.02,-.1,.17],hr:[-1.06,.06,.02],ch:[-.36,.14,-.08],lh:[.24,.05,.35],le:[.45,.1,-.96],lr:[.55,-1.1],ra:0,rf:[-.15,0,-.18],aim:.3}],
  [.62,0,{hip:[.02,-.16,.08],hr:[-.82,.08,0],ch:[-.2,.2,0],lh:[.2,-.02,.24],le:[.6,-.7,-.5],lr:[.15,-.5],aim:0}]]}),
 // ta-TA: a quick left just to say hello, then the right hand comes all the way round behind it
 twopiece:m({n:'Eastwood Eliminator',limb:'rh',at:'head',sp:1,fl:1,su:.4,ac:.08,rc:.52,dmg:26,rng:1.24,lunge:.26,st:0,stun:.8,push:.75,kd:1,k:[
  [.07,0,{hip:[.02,-.12,.02],hr:[-.66,.06,0],ch:[-.1,.16,.02],lh:[.1,.02,.24],rh:[-.09,.02,.17],aim:0}],
  [.15,0,{hip:[.04,-.1,.1],hr:[-.86,.04,0],ch:[-.42,.12,-.03],lh:[.01,.07,.6],le:[.6,-.5,-.1],rh:[-.1,.03,.13],re:[-.8,-.9,-.2],lf:[.11,0,.26],lt:1.1}],
  [.25,0,{hip:[-.05,-.2,.06],hr:[-1.0,.1,0],ch:[-.5,.24,-.14],lh:[.12,.02,.26],le:[.6,-1,.1],rh:[-.3,-.06,-.04],re:[-1,-.15,-.55],lt:.2,rt:.2,rr:[.4,-.5]}],
  [.4,1,{hip:[.02,-.1,.12],hr:[.12,.06,0],ch:[.46,.16,-.08],hd:[0,.04,0],lh:[.11,.04,.17],rh:[.0,.08,.62],re:[-.75,-.25,-.1],lf:[.11,0,.3],rf:[-.13,.02,-.12],rr:[1,-.1],aim:1,rt:1.4}],
  [.5,0,{hip:[.04,-.13,.12],hr:[.24,.1,0],ch:[.56,.22,-.05],rh:[.1,-.02,.5],re:[-.75,-.4,-.05],aim:.4,rt:1.3}],
  [.68,0,{hip:[.02,-.15,.08],hr:[-.25,.06,0],ch:[.1,.18,0],rh:[-.1,-.04,.24],re:[-.7,-.9,-.1],rr:[.4,-.4],aim:0,rt:.3}]]}),
 // a leaping elbow that comes straight down: sink, spring off both feet with the arm cocked overhead, drop the point of the elbow, land heavy
 destroyer:m({n:'The Destroyer',limb:'re',at:'head',sp:1,fl:1,su:.44,ac:.09,rc:.56,dmg:27,rng:1.12,lunge:.34,st:0,stun:.8,push:.4,kd:1,k:[
  [.15,0,{hip:[0,-.27,.0],hr:[-.62,.16,0],ch:[-.22,.36,.04],hd:[0,-.16,0],lh:[.15,-.1,.24],le:[.7,-.9,-.2],rh:[-.22,-.3,.02],re:[-.8,-.3,-.8],lf:[.11,0,.16],rf:[-.15,0,-.2],la:0,ra:0,rr:[.6,-.6],aim:0}],
  [.31,0,{hip:[0,.2,.06],hr:[-.5,-.12,0],ch:[-.38,-.14,-.1],hd:[0,.12,0],lh:[.12,.08,.34],rh:[-.16,.2,-.1],re:[-.55,1,.25],rf:[-.1,.72,.2],lf:[.1,.24,-.12],la:1,ra:1,rk:[-.1,.6,1],lk:[.12,.1,1],lt:.4,rt:.3}],
  [.44,1,{hip:[0,.15,.08],hr:[.05,.1,0],ch:[.34,.26,.02],hd:[0,.04,0],lh:[.16,-.16,.2],rh:[-.08,.06,.12],re:[-.35,.3,1],rf:[-.12,.42,-.1],lf:[.1,.2,.04],rk:[-.1,.1,1],aim:1,rt:.2}],
  [.55,0,{hip:[0,-.06,.05],hr:[.12,.16,0],ch:[.4,.34,.03],rh:[-.06,-.16,.24],re:[-.6,-.6,.6],rf:[-.15,.08,-.16],lf:[.11,.0,.2],la:.1,ra:.3,aim:.15}],
  [.68,0,{hip:[0,-.25,.02],hr:[0,.14,0],ch:[.16,.36,0],hd:[0,-.16,0],lh:[.16,-.08,.22],rh:[-.14,-.16,.2],re:[-.8,-.8,-.2],rf:[-.15,0,-.2],lf:[.11,0,.18],la:0,ra:0,aim:0}]]}),
 // axe kick: the leg swings up the outside, hangs, and the heel comes down
 menace:m({n:'Red Menace',limb:'rf',at:'head',sp:1,heel:1,fl:1,su:.48,ac:.09,rc:.54,dmg:26,rng:1.2,lunge:.4,st:0,stun:.8,push:.45,kd:1,k:[
  [.1,0,{hr:[-.7,.08,0],ch:[-.04,.2,0],hip:[.04,-.12,.05],lr:[.1,.1],rf:[-.17,0,-.26],ra:0,rr:[.95,-.5],rk:[-.4,.2,1],rh:[-.12,.02,.18],re:[-.7,-1,-.1],lh:[.12,.05,.24],aim:0}],
  [.22,0,{hr:[-.2,-.22,.12],ch:[-.12,.2,-.05],hip:[.07,.0,.03],lr:[.35,.4],rf:[-.42,.95,.34],ra:1,rk:[-.4,.8,.7],rh:[-.3,-.2,.04]}],
  [.35,0,{hr:[.12,-.66,.16],ch:[-.04,.22,-.08],hip:[.07,.05,.0],lr:[.6,.55],rf:[-.1,1.95,.36],rk:[-.1,.2,1],rh:[-.38,-.2,-.05],re:[-1,-.4,-.5],lh:[.22,-.06,.18],aim:0}],
  [.48,1,{hr:[.16,-.4,.08],ch:[.04,.26,-.02],hip:[.06,.02,.08],lr:[.5,.5],rf:[.0,1.5,.76],rk:[0,.5,1],rh:[-.36,-.34,-.1],lh:[.16,.0,.2],aim:1}],
  [.57,0,{hr:[.12,.02,.02],ch:[.04,.4,.0],hip:[.05,-.06,.1],lr:[.3,.35],rf:[.0,.72,.78],ra:1,rk:[0,.6,1],aim:0}],
  [.72,0,{hr:[-.1,.08,0],ch:[-.02,.3,0],hip:[.04,-.12,.08],lr:[.1,.15],rf:[-.08,.12,.34],ra:.8,rk:[-.3,.4,1],rh:[-.18,-.1,.14],re:[-.8,-.9,-.1]}],
  [.88,0,{hr:[-.4,.05,0],ch:[-.05,.18,0],hip:[.01,-.09,.0],rf:[-.16,.03,-.12],ra:.35}]]}),
};
// spinning elbow: the backfist's footwork, but folded tight and thrown from closer
MOVES.deuces={...MOVES.backfist,n:'Double Deuce',limb:'re',sp:1,kd:1,rng:.98,lunge:.62,st:0,stun:.8,dmg:26,push:.7,rc:.5,k:MOVES.backfist.k.map(([t,e,p])=>[t,e,{...p,...(t==.3?{rh:[-.1,-.02,.12],re:[-1,.1,-.3]}:t==.4?{rh:[-.06,.04,.12],re:[-1,.3,-.3],hip:[-.01,-.08,.2]}:t==.49?{rh:[-.02,.02,.14],re:[-1,.2,.1]}:t==.62?{rh:[-.12,-.04,.14]}:{})}])};
// signature versions: longer wind-up, bigger step in, knockdown power
const sig=(id,src,n,q,o)=>{const s=MOVES[src];MOVES[id]={...s,n,sp:1,kd:1,st:0,stun:.8,dmg:25,su:s.su*q,rc:s.rc*1.25,ac:s.ac+.02,k:s.k.map(([t,e,p])=>[t*q,e,p]),...o}};
sig('haymaker','overhand','Haymaker',1.45,{lunge:.5,rng:1.2,push:.8});sig('liver','bodyhook','Liver Crusher',1.6,{lunge:.44,rng:1.06,push:.35});sig('money','hook','Money MoveMeant',1.7,{lunge:.46,rng:1.08,push:.7});sig('cyclone','revround','Cyclone Kick',1.08,{lunge:.36,rng:1.32,push:.9});
sig('typhoon','head','Taipei Typhoon',1.35,{lunge:.42,rng:1.34,push:.9});sig('bigd','overhand','The Big D Drop',1.3,{lunge:.55,rng:1.22,push:.9});sig('fifth','flyknee','Fifth Gear',.86,{lunge:.95,rng:1.5,rc:.46,push:.9});sig('rotation','upper','Heavy Rotation',1.4,{lunge:.5,rng:1.1,push:.6});sig('eazy','backfist','Eazy Does It',1.05,{lunge:.42,rng:1.25,push:.9});sig('bankroll','cross','Bankroll Breaker',1.55,{lunge:.6,rng:1.3,push:.9});sig('letter','elbow','Letter of the Law',1.45,{lunge:.62,rng:1.15,push:.8});sig('locamotion','front','Loca Motion',1.3,{lunge:.5,rng:1.36,push:1});sig('ransom','bodyhook','King\'s Ransom',1.5,{lunge:.56,rng:1.14,push:.5});
sig('cashout','superman','Cash Out',1.2,{lunge:.85,rng:1.5,push:.9});sig('doublex','spin','Double X',1.12,{lunge:.5,rng:1.4,push:1});sig('brushfire','knee','Brushfire',1.35,{lunge:.72,rng:1.2,push:.8});sig('sweep','low','Savoy Sweep',1.5,{lunge:.5,rng:1.3,push:.35});sig('flow','body','Flow State',1.3,{lunge:.5,rng:1.36,push:.8});
export const SIGS=['flyknee','spin','blackout','haymaker','liver','money','cyclone','typhoon','bigd','fifth','rotation','eazy','bankroll','letter','locamotion','ransom','cashout','doublex','brushfire','sweep','flow','roo','taper','deuces','menace','destroyer','twopiece','superman'];
for(const k in MOVES){const v=MOVES[k];v.id=k;v.dur=v.su+v.ac+v.rc;v.K=v.k.map(([t,e,o])=>[t,e,{...o,_:mk(o)},mask(o)]);
 // a round kick that lands stops on the target, wrapped round the far side, and comes back the way it went in. Only a miss swings on through
 if(v.sh){const c=v.k.findIndex(q=>q[0]>=v.su-.005),K=v.k,hit=K[c][2],R=v.dur-v.su,back=(j,q,o)=>[v.su+R*q,0,{...K[j][2],aim:0,...o}],kk=[...K.slice(0,c+1),[v.su+Math.min(.1,R*.24),0,{...hit}],back(c-1,.46,{hip:K[c][2].hip,ra:1}),...(c>2?[back(c-2,.68,{ra:1})]:[]),[v.su+R*.86,0,{...K[K.length-1][2]}]];
  v.H={...v,K:kk.map(([t,e,o])=>[t,e,{...o,_:mk(o)},mask(o)])}}}
const EASE=[t=>t*t*(3-2*t),t=>t*t*(.35+.65*t),t=>1-(1-t)*(1-t)];
// Motion curves. Every joint follows one smooth curve through its key poses, so speed carries across them instead of stopping at each one.
// The body also moves in sequence: hips first, then chest, then the free arms, with the striking limb last, like a whip.
const LEAD=new Float32Array(N);{const set=(k,v)=>{const [i,n]=IDX[k];for(let q=0;q<n;q++)LEAD[i+q]=v};set('hip',.03);set('hr',.036);set('ch',.016);set('lh',-.03);set('le',-.03);set('rh',-.03);set('re',-.03);set('lr',.012)}
const slope=(h0,d0,h1,d1)=>{if(d0*d1<=0)return 0;const a=2*h1+h0,b=h1+2*h0;return (a+b)/(a/d0+b/d1)};
const KT=new Float32Array(16),KV=new Float32Array(16),KE=new Uint8Array(16);
const TURN=new Uint8Array(N);for(const k of ['hr','ch','lr','rr']){const [i,n]=IDX[k];TURN.fill(1,i,i+n)}
export function movePose(mv,t,base,out){const K=mv.K,n=K.length,D=mv.dur,L=mv.limb||'--',env=Math.min(1,t/.09)*Math.min(1,Math.max(0,(D-t)/.12)),k=mv.sp?1.15:1,hand=L[1]=='h'||L[1]=='e',lo=L=='--'?99:hand?(L[0]=='r'?18:12):(L[0]=='r'?32:24),hi=lo+(hand?6:8),ha=L=='--'?99:(L[0]=='r'?41:40);
 for(let i=0;i<N;i++){let c=1;KT[0]=0;KV[0]=base[i];KE[0]=0;for(let j=0;j<n;j++){const q=K[j];if(mv.fl){if(!q[3][i])continue;KV[c]=q[2]._[i]}else KV[c]=q[3][i]?q[2]._[i]:base[i];KT[c]=q[0];KE[c++]=q[1]}
  KT[c]=D;KV[c]=(mv.to||base)[i]-(mv.wrap&&(i==3||i==28||(mv.wrap>1&&i==36))?6.2832:0);KE[c++]=0;
  const on=(i>=lo&&i<hi)||i==ha||i==44,tt=Math.max(0,Math.min(D,t+(mv.wrap&&TURN[i]?.02*env:on?0:LEAD[i]*env*k)));let a=0;while(a<c-2&&tt>KT[a+1])a++;const h=KT[a+1]-KT[a];if(h<1e-5){out[i]=KV[a+1];continue}
  const d=(KV[a+1]-KV[a])/h;let m0=0,m1=0;if(a>0){const hp=KT[a]-KT[a-1];m0=slope(hp,(KV[a]-KV[a-1])/hp,h,d)}if(a<c-2){const hn=KT[a+2]-KT[a+1];m1=slope(h,d,hn,(KV[a+2]-KV[a+1])/hn);/* a strike is still speeding up when it lands */if(KE[a+1]==1&&on)m1=Math.abs(m1)>Math.abs(d*1.5)?m1:d*1.5}
  const u=(tt-KT[a])/h,u2=u*u,u3=u2*u;out[i]=KV[a]*(2*u3-3*u2+1)+h*m0*(u3-2*u2+u)+KV[a+1]*(3*u2-2*u3)+h*m1*(u3-u2)}
 // a spin is one turn shared by the whole body: the hips set it, both feet pivot by the same amount, and the chest only winds a little ahead of them
 if(mv.wrap){const a=out[3]-base[3];out[28]=base[28]+a;out[36]=base[36]+a;out[6]=base[6]+(out[6]-base[6])*.5}
 return out}
// defensive movement, played like a move: rolls under, pulls back, or steps off line with the guard still up
export const EV={
 weave:{dur:.56,K:[[.13,2,{hip:[.14,-.26,.02],ch:[-.1,.34,-.3],hd:[0,-.16,.05]}],[.28,0,{hip:[0,-.42,.07],ch:[-.12,.56,0],hd:[0,-.34,0]}],[.42,0,{hip:[-.16,-.24,.06],ch:[-.16,.32,.32],hd:[0,-.14,-.05]}]]},
 lean:{dur:.46,K:[[.12,2,{hip:[-.02,-.08,-.17],ch:[-.1,-.4,.1],hd:[0,.3,0],rk:[-.6,0,1]}],[.29,0,{hip:[-.02,-.08,-.18],ch:[-.1,-.42,.12],hd:[0,.3,0]}]]},
 step:{dur:.36,K:[[.1,2,{hip:[0,-.13,0],ch:[-.1,.26,.16]}],[.24,0,{hip:[0,-.11,0],ch:[-.1,.24,.08]}]]}};
for(const k in EV)EV[k].K=EV[k].K.map(([t,e,o])=>[t,e,{...o,_:mk(o)},mask(o)]);
// getting up: roll onto one side, sit, plant the rear palm behind you, push through it and the front foot, stand into the guard
const GK=[[.17,0,{hip:[-.03,-.8,-.3],hr:[-.2,-.62,.1],ch:[-.12,.3,.1],hd:[.05,.3,0],lh:[.2,-.18,.3],rh:[-.34,-.3,-.1],le:[.8,-.6,-.2],re:[-.7,.1,-.8],lf:[.17,0,.42],rf:[-.17,0,.3],lr:[0,.1],rr:[0,-.25],lk:[.2,1,.6],rk:[-.25,1,.6],la:.3,ra:.3,lt:.3,rt:.3}],
 [.36,0,{hip:[-.02,-.76,-.2],hr:[-.3,-.22,.06],ch:[-.1,.36,.06],hd:[0,.12,0],lh:[.17,-.36,.36],rh:[-.32,-.42,-.12],le:[.9,-.2,-.3],re:[-.6,.15,-1],lf:[.15,0,.38],rf:[-.16,0,.22],la:0,ra:0}],
 [.55,0,{hip:[.03,-.44,.02],hr:[-.42,.3,.02],ch:[-.06,.42,.02],hd:[0,-.1,0],lh:[.17,-.4,.3],rh:[-.26,-.42,-.02],le:[.9,-.3,-.3],re:[-.7,.0,-.9],lf:[.13,0,.26],rf:[-.17,0,-.04],rr:[.45,-.5],lk:[.25,.4,1],rk:[-.4,.3,1]}],
 [.74,0,{hip:[.01,-.17,.01],hr:[-.52,.17,0],ch:[-.08,.3,0],hd:[0,-.02,0],lh:[.12,-.1,.28],rh:[-.14,-.14,.2],le:[.6,-1,0],re:[-.6,-1,-.1],lf:[.11,0,.19],rf:[-.15,0,-.2],lt:.1,rt:.1}]].map(([t,e,o])=>[t,e,{...o,_:mk(o)},mask(o)]),GU={};
export const getUp=(st)=>GU[st]??={dur:.95,fl:1,K:GK,to:STY[st]};
// how much weight is on the planted hand at each moment
export const plantW=t=>EASE[0](Math.max(0,Math.min(1,(t-.06)/.14)))*(1-EASE[0](Math.max(0,Math.min(1,(t-.5)/.16))));
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),M4=new T.Matrix4();
const basis=(d,h,q)=>{const c=V().crossVectors(d,h).normalize(),h2=V().crossVectors(c,d);return q.setFromRotationMatrix(M4.makeBasis(d,h2,c))};
const eul=(a,o)=>Q().setFromEuler(new T.Euler(a[o+1],a[o],a[o+2],'YXZ'));
export class Rig{
 constructor(body){this.setBody(body);this.cur=new Float32Array(G);this.out=new Float32Array(N);this.sp={};for(const k of ['tp','ty','tr','hp','hy','hr','hz','hx','kn'])this.sp[k]=[0,0];this.pos=V();this.yaw=0;this.feet=[0,1].map(()=>({p:V(),y:0,t:1,a:V(),b:V(),ya:0,yb:0}));this.init=false;this.t=Math.random()*9;this.vel=V();this.wq=Array.from({length:28},Q);this.wp=Array.from({length:28},()=>V());this.pp=V();this.sw=V()}
 setBody(b){this.b=b;const J=b.J;this.s=b.cfg.ht/1.8;this.arm=[0,1].map(i=>{const o=i?13:7,S=J[o],E=J[o+2],W=J[o+4],u=E.clone().sub(S),f=W.clone().sub(E);const h=V().crossVectors(u,f).normalize();return{o,l1:u.length(),l2:f.length(),d0:u.clone().normalize(),f0:f.clone().normalize(),u0:basis(u.clone().normalize(),h,Q()).invert(),v0:basis(f.clone().normalize(),h,Q()).invert()}});
  this.leg=[0,1].map(i=>{const o=i?23:18,H=J[o],K=J[o+2],A=J[o+3],u=K.clone().sub(H).normalize(),f=A.clone().sub(K).normalize(),h=(d)=>V().crossVectors(Z,d).normalize();return{o,l1:H.distanceTo(K),l2:K.distanceTo(A),d0:u,u0:basis(u,h(u),Q()).invert(),v0:basis(f,h(f),Q()).invert(),toe:J[o+4].clone().sub(A),ay:A.y}});
  this.hipY=J[0].y}
 kick(k,v){this.sp[k][1]+=v}
 reset(){this.init=false;this.ep=this.kp=null;for(const k in this.sp)this.sp[k]=[0,0]}
 // target: Float32Array pose, rate: blend speed, aim:{limb,p}
 update(dt,pose,rate,aim,opt={}){
  this.t+=dt;const c=this.cur,k=rate>=99?1:1-Math.exp(-rate*dt);for(let i=0;i<N;i++)c[i]+=(pose[i]-c[i])*k;
  for(const n in this.sp){const s=this.sp[n],st=n[0]=='h'&&n!='hz'&&n!='hx'?150:110,dm=n[0]=='h'?13:12;s[1]+=(-s[0]*st-s[1]*dm)*dt;s[0]+=s[1]*dt;s[0]=Math.max(-1.1,Math.min(1.1,s[0]))}
  const S=this.sp,s=this.s,J=this.b.J,W=this.wp,R=this.wq,live=opt.live??1,yq=Q().setFromAxisAngle(Y,this.yaw),toW=v=>v.multiplyScalar(s).applyQuaternion(yq).add(this.pos);
  const br=Math.sin(this.t*2.1)*live,bo=Math.sin(this.t*(opt.bounce||0))*(opt.bounce?1:0);
  // --- feet
  const v=this.vel.copy(this.pos).sub(this.pp).divideScalar(Math.max(dt,.001));if(v.length()>12||!this.init)v.set(0,0,0);this.pp.copy(this.pos);
  const foot=[];for(let i=0;i<2;i++){const o=i?32:24,f=this.feet[i],want=toW(V(c[o],0,c[o+2]));const wy=this.yaw+c[o+4];
   if(!this.init){f.p.copy(want);f.y=wy;f.t=1}
   const air=c[i?41:40];if(f.t>=1){const d=Math.hypot(want.x-f.p.x,want.z-f.p.z),oth=this.feet[1-i];const dy=Math.atan2(Math.sin(wy-f.y),Math.cos(wy-f.y));if(air>.04){if(!f.up){f.up=1;(f.o??=V()).copy(f.p).sub(want);f.o.y=0;if(f.o.length()>.8*s)f.o.setLength(.8*s)}f.o.multiplyScalar(Math.exp(-13*dt));f.p.copy(want).add(f.o);f.y+=dy*(1-Math.exp(-(opt.piv||30)*dt))}else if((d>(v.length()<.25&&c[44]<.05?.03:.11)*s&&(oth.t>=1||d>.4*s)&&!(d<.32*s&&Math.hypot(oth.p.x-oth.w?.x,oth.p.z-oth.w?.z)>d))||d>.55*s){f.t=0;f.a.copy(f.p);f.ya=f.y}else f.y+=dy*(1-Math.exp(-(opt.piv||14)*dt))}
   if(air<=.04)f.up=0;f.w=want;if(f.t<1){f.t=Math.min(1,f.t+dt/(v.length()>1.6?.13:.17));const e=EASE[0](f.t);f.b.copy(want).addScaledVector(v,.09*(1-f.t));f.b.y=0;f.p.lerpVectors(f.a,f.b,e);f.y=f.ya+Math.atan2(Math.sin(wy-f.ya),Math.cos(wy-f.ya))*e;f.p.y=0;f.l=Math.sin(f.t*Math.PI)*.055*s}else f.l=0}
  // --- pelvis + spine
  // head movement: boxers never stand still, everyone tilts into a sideways step
  const sw=opt.sway||0,sp=this.t*2.3,sx=Math.sin(sp)*.05*sw,lv=v.x*Math.cos(this.yaw)-v.z*Math.sin(this.yaw),tl=(this.tl=(this.tl||0)+(Math.max(-.16,Math.min(.16,lv*.1))-(this.tl||0))*Math.min(1,dt*8));
  const H=toW(V(c[0]+S.hx[0]*.25+sx,0,c[2]+S.hz[0]*.3));// full-body reach: if the arm or leg alone would fall short of its target, the hips slide in to close the gap
  {let rq=0;if(aim&&c[44]*(aim.w??1)>.05&&this.sh0){const i=aim.limb[0]=='r'?1:0,h=aim.limb[1],A=h=='h'?this.arm[i]:h=='f'?this.leg[i]:null,o=h=='h'?this.sh0[i]:this.hp0?.[i];if(A&&o){const L=A.l1+A.l2,D=aim.p.distanceTo(o)-(h=='h'?.14:.06)*s;rq=Math.max(0,Math.min(.16*s,D-L*.97))*Math.min(1,c[44])}}this.rch=(this.rch||0)+(rq-(this.rch||0))*Math.min(1,dt*(rq>(this.rch||0)?26:9));if(this.rch>.002){H.x+=Math.sin(this.yaw)*this.rch;H.z+=Math.cos(this.yaw)*this.rch}}
  const drop=Math.min(0,-Math.abs(S.kn[0])*.25);let hy=this.hipY+(c[1]-.012*(1-br)*.4-.012*Math.abs(bo)+drop-.05*sw*Math.cos(sp)**2)*s;
  const hq=Q().multiplyQuaternions(yq,eul(c,3)),chq=Q().multiplyQuaternions(hq,new T.Quaternion().setFromEuler(new T.Euler(c[7]+S.tp[0]+br*.012+.07*sw*Math.cos(sp)**2,c[6]+S.ty[0],c[8]+S.tr[0]-sx*2.6-tl,'YXZ')));
  // foot goals
  for(let i=0;i<2;i++){const o=i?32:24,L=this.leg[i],f=this.feet[i],air=Math.min(1,c[i?41:40]),pit=Math.max(0,c[o+3])*(1)+f.l*2.2,fq=Q().setFromAxisAngle(Y,f.y),pq=Q().multiplyQuaternions(fq,Q().setFromAxisAngle(X,pit));const g=f.p.clone();g.y=L.ay+f.l;
   const toe=g.clone().add(L.toe.clone().applyQuaternion(fq)),ank=toe.clone().sub(L.toe.clone().applyQuaternion(pq));const a=toW(V(c[o],c[o+1],c[o+2]));if(f.up)a.add(f.o);a.y=Math.max(a.y,L.ay*.9);foot[i]={p:ank.lerp(a,air),q:pq,tq:fq,air}}
  H.y=hy;for(let it=0;it<2;it++)for(let i=0;i<2;i++){if(foot[i].air>.3)continue;const L=this.leg[i],hp=J[L.o].clone().sub(J[0]).applyQuaternion(hq).add(H),d=hp.distanceTo(foot[i].p),mx=(L.l1+L.l2)*.992;if(d>mx)H.y-=(d-mx)*1.05}
  H.y=Math.max(H.y,.13*s);
  R[0].copy(hq);W[0].copy(H);const ch=(i,p)=>W[i].copy(J[i]).sub(J[p]).applyQuaternion(R[p]).add(W[p]);
  ch(1,0);R[1].copy(hq).slerp(chq,.3);ch(2,1);R[2].copy(hq).slerp(chq,.68);ch(3,2);R[3].copy(chq);ch(4,3);
  const lw=c[9]-c[3]-c[6],ld=Math.atan2(Math.sin(lw),Math.cos(lw)),lt=Math.max(-1.35,Math.min(1.35,ld)),lh=this.lk=rate>=99||this.lk==null?lt:this.lk+(lt-this.lk)*(1-Math.exp(-(Math.abs(lt-this.lk)>1.2?15:26)*dt)),lc=lh-ld;const look=Q().setFromEuler(new T.Euler(c[10]*.6+S.hp[0]+S.tp[0]*.4,this.yaw+c[9]+lc+S.hy[0]+(opt.look||0),c[11]+S.hr[0],'YXZ'));
  if(c[4]<-.9||opt.limp)look.copy(chq).multiply(Q().setFromEuler(new T.Euler(c[10]+S.hp[0],c[9]+S.hy[0],c[11]+S.hr[0],'YXZ')));
  R[4].copy(chq).slerp(look,.45);ch(5,4);R[5].copy(look);
  // --- arms
  const gt=c[3]+c[6]+S.ty[0],gw=Math.atan2(Math.sin(gt),Math.cos(gt)),gk=.6+.4*Math.min(1,Math.max(0,(Math.abs(gw)-1.2)/.9)),gq=Q().setFromEuler(new T.Euler((c[4]+c[7])*.6,this.yaw+gt-gw*(1-gk),(c[5]+c[8])*.6,'YXZ'));if(c[4]<-.9)gq.copy(yq).slerp(chq,.6);
  const aimW=aim?c[44]*(aim.w??1):0;
  // guard: a hand that is not busy sits beside its own cheek, one on each side, so the eyes look out between the gloves
  const gdv=Math.atan2(Math.sin(gt+.74),Math.cos(gt+.74)),gsw=!opt.turn?0:EASE[0](Math.max(0,Math.min(1,(Math.abs(gdv)-.55)/.6))),gyq=gsw>0?Q().copy(yq).slerp(Q().setFromAxisAngle(Y,this.yaw+gdv),gsw):yq;
  // in an emote the palms face the fighter's own body: in at the head with the arms up, back at the belly when a hand is in front, in at the thighs when they hang.
  // A twist above rest turns the palm on from there (hands together); below zero is a palm turned up and out on purpose.
  const tp=this.twp||[null,null],tn=[null,null];const PALM=(i,q3,f1,Wr,lt0,t0)=>{if(!opt.palm||!this.b.palm?.[i])return t0;const up=Math.max(0,Math.min(1,(Wr.y-W[3].y)/(.35*s))),A=V().lerpVectors(W[2],W[5],up),T=V(A.x-Wr.x,0,A.z-Wr.z);if(T.lengthSq()<1e-6)return t0;T.normalize().addScaledVector(V(0,0,-1).applyQuaternion(yq),1.5*up*Math.max(0,1-Math.max(0,lt0-.2))).normalize();/* holding a belt up high the palm grips it from behind: knuckles to the back, thumb towards the head */if(i==1&&this.b.belt&&this.b.bk.endsWith('raise')){const k=up*up*(3-2*up);T.multiplyScalar(1-k).addScaledVector(V(.25,0,1).applyQuaternion(yq),k*1.4).normalize()}const T2=T.clone().addScaledVector(f1,-T.dot(f1)),l=T2.length(),pl=this.b.palm[i].clone().applyQuaternion(q3);pl.addScaledVector(f1,-pl.dot(f1)).normalize();T2.normalize();
   let a=Math.atan2(V().crossVectors(pl,T2).dot(f1),pl.dot(T2));a+=(i?-1:1)*Math.max(0,lt0-.2);const z=(i?-1:1)*.2;a=z+Math.atan2(Math.sin(a-z),Math.cos(a-z));a=Math.max(z-2.75,Math.min(z+2.75,a));if(tp[i]!=null&&Math.abs(a-tp[i])>3)a=tp[i]>z?z+Math.min(2.75,Math.max(tp[i]-z,1.6)):z-Math.min(2.75,Math.max(z-tp[i],1.6));const w=EASE[0](Math.max(0,Math.min(1,(l-.15)/.4)))*(1-EASE[0](Math.max(0,Math.min(1,-lt0/.6))));a=t0+(a-t0)*w;const p=tp[i];if(p!=null&&dt>0&&dt<.06){const m=7*dt;a=p+Math.max(-m,Math.min(m,(a-p)*(1-Math.exp(-9*dt))))}return tn[i]=a};
  const gd=opt.guard,hc=gd&&V(0,.09,.03).multiplyScalar(s).applyQuaternion(R[5]).add(W[5]);
  const HO=[V(),V()],ARM=i=>{const A=this.arm[i],o=i?18:12,cl=i?12:6,key=i?'r':'l';
   let tg=V(c[o],c[o+1]+(live?Math.sin(this.t*3.1+i*1.7)*.006:0),c[o+2]).multiplyScalar(s).applyQuaternion(gq).add(W[4]);const pole=V(c[o+3],c[o+4],c[o+5]).applyQuaternion(gq).normalize();
   let gwt=0;if(gd){const D=q=>Math.hypot(c[o]-q[o],c[o+1]-q[o+1],c[o+2]-q[o+2]),a=D(gd.idle),b=D(gd.block),q=Math.min(a,b),x=Math.max(0,Math.min(1,(q-.05)/.13)),w=1-x*x*(3-2*x);gwt=w;if(w>0){const u=a/(a+b+1e-5),g=gd.at,e=g[i?1:0],f=g[2],mixv=k=>e[k]*(1-u)+f[k]*u,sd=i?-1:1;tg.lerp(V(sd*mixv(0),mixv(1),mixv(2)+(i?-.012:.012)*u).multiplyScalar(s).applyQuaternion(gyq).add(hc),w);pole.lerp(V(sd*(.5-.1*u),-1,.12).normalize().applyQuaternion(gyq),w).normalize()}}
   if(aim&&aim.limb==key+'h'&&aimW>0){const t=aim.p.clone(),n=t.clone().sub(W[4]).normalize();const G2=this.b.cfg.hands=='gloves';if(aim.hk)t.addScaledVector(V(n.z,0,-n.x).normalize(),(i?-1:1)*(G2?.19:.15)*s).addScaledVector(n,-(G2?.1:.07)*s);else t.addScaledVector(n,-(G2?.2:.13)*s);tg.lerp(t,aimW)}
   if(aim&&aim.limb==key+'h'&&!opt.spin){/* a punch never carries on past the fighter's own far shoulder */const p=tg.clone().sub(W[4]).applyQuaternion(yq.clone().invert()),q=i?-1:1,x=p.x*q,lm=-.1*s;if(x<lm){p.x=q*(lm+(x-lm)*.3);p.z=Math.max(p.z,.26*s*Math.min(1,(lm-x)/(.08*s)));tg.copy(p.applyQuaternion(yq).add(W[4]))}}
   if(opt.plant&&i==1&&opt.plant>0){/* palm on the floor behind the hip; the elbow points back and out, never in */const w=opt.plant,fl=toW(V(-.3,0,-.46));fl.y=(this.b.cfg.hands=='gloves'?.1:.075)*s;tg.lerp(fl,w);pole.lerp(V(-.75,.25,-.65).normalize().applyQuaternion(yq),w).normalize()}
   ch(cl,3);const sh0=V().copy(J[A.o]).sub(J[cl]).applyQuaternion(chq).add(W[cl]);const cd=tg.clone().sub(sh0).normalize().applyQuaternion(Q().copy(chq).invert());
   R[cl].copy(chq).multiply(Q().slerp(Q().setFromUnitVectors(A.d0,cd),.2));ch(A.o,cl);const Sh=W[A.o];(this.sh0??=[V(),V()])[i].copy(Sh);
   // hands stay outside the body: big hips and bellies push them out
   const G=this.b.girth;if(G&&!opt.limp&&c[4]>-.9&&c[44]<.05){const iq=R[1].clone().invert(),p=tg.clone().sub(W[0]).applyQuaternion(iq);let w=0,fr=0,bk=0;for(const e of [0,.06,.12,.17]){const q=(p.y-e*s-G.y0)/G.h;if(q<0||q>G.n)continue;const j=Math.min(G.n-1,q|0),u=q-j,m=k=>k[j]+(k[j+1]-k[j])*u;w=Math.max(w,m(G.w));fr=Math.max(fr,m(G.f));bk=Math.min(bk,m(G.b))}
    if(w>0){const zc=(fr+bk)/2,rx=w+.09*s,rz=(fr-bk)/2+.07*s,X=p.x/rx,Zz=(p.z-zc)/rz,r=Math.hypot(X,Zz);if(r<1&&r>.05){p.x/=r;p.z=zc+(p.z-zc)/r;tg.copy(p.applyQuaternion(R[1]).add(W[0]))}}}
   tg.add(HO[i]);let d=tg.clone().sub(Sh),L=d.length();const mx=(A.l1+A.l2)*.996;if(L>mx){d.multiplyScalar(mx/L);L=mx}const mn=Math.abs(A.l1-A.l2)+.06;if(L<mn){d.normalize().multiplyScalar(mn);L=mn}d.normalize();
   const pp=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
   if(opt.palm&&this.b.chest){/* an arm lying across the body goes round the chest: swing the elbow out, and carry the hand forward if that is not enough */const G=this.b.chest,iq=R[3].clone().invert(),sI=Sh.clone().sub(W[3]).applyQuaternion(iq),dI=tg.clone().sub(Sh).applyQuaternion(iq),pI=pp.clone().applyQuaternion(iq),e=V(),w=V(),q=V(),dd=V(),p1=V();
    const pen=(a,z)=>{dd.copy(dI);dd.z+=z;let l=Math.min(mx,Math.max(mn,dd.length()));dd.normalize();p1.copy(pI).addScaledVector(dd,-pI.dot(dd)).normalize().applyAxisAngle(dd,a);const ca=(A.l1*A.l1+l*l-A.l2*A.l2)/(2*A.l1*l),sa=Math.sqrt(Math.max(0,1-ca*ca));e.copy(sI).addScaledVector(dd,ca*A.l1).addScaledVector(p1,sa*A.l1);w.copy(sI).addScaledVector(dd,l);let m=0;
     for(let k=0;k<9;k++){const up=k<3,t=up?.5+.17*k:(k-3)/5;q.copy(up?sI:e).lerp(up?e:w,t);const y=(q.y-G.y0)/G.h;if(y<0||y>G.n)continue;const j=Math.min(G.n-1,y|0),u=y-j,g=n=>n[j]+(n[j+1]-n[j])*u,f=g(G.f),b=g(G.b),ra=(up?.045:.05)*s,rx=g(G.w)+ra,rz=(f-b)/2+ra,r=Math.hypot(q.x/rx,(q.z-(f+b)/2)/rz);if(r<1)m=Math.max(m,(1-r)*rz)}return m};
    const S0=(this.cz??=[[0,0],[0,0]])[i];let ba=0,bz=0;if(pen(0,0)>.004){let bc=1e9;const sg=i?-1:1;for(const z of [0,.05,.1,.15,.2])for(let k=-8;k<=8;k++){const a=k*.2,c0=pen(a,z*s)*40+Math.abs(a)*.3+z*3+Math.abs(a-S0[0])*.12;if(c0<bc){bc=c0;ba=a;bz=z*s}}}
    const k=dt>0&&dt<.06?1-Math.exp(-14*dt):1;if(!HO[i].lengthSq()){S0[0]+=(ba-S0[0])*k;S0[1]+=(bz-S0[1])*k}if(Math.abs(S0[0])>.004||S0[1]>.001){tg.addScaledVector(V(0,0,1).applyQuaternion(R[3]),S0[1]);d=tg.clone().sub(Sh);L=Math.min(mx,Math.max(mn,d.length()));d.normalize();pp.addScaledVector(d,-pp.dot(d)).normalize().applyAxisAngle(d,S0[0])}}
   {/* elbows swing round, they never flip across */const l=(this.ep??=[null,null]),o=l[i];if(o&&dt>0&&dt<.06&&!opt.limp&&live){o.addScaledVector(d,-o.dot(d));if(o.lengthSq()>.02){o.normalize();const an=o.angleTo(pp),mx=17*dt;if(an>mx){const cr=V().crossVectors(o,pp).dot(d);pp.copy(o).applyAxisAngle(d,(cr>=0?1:-1)*mx)}}}l[i]=pp.clone()}const ca=(A.l1*A.l1+L*L-A.l2*A.l2)/(2*A.l1*L),sa=Math.sqrt(Math.max(0,1-ca*ca));let E=Sh.clone().addScaledVector(d,ca*A.l1).addScaledVector(pp,sa*A.l1),Wr=Sh.clone().addScaledVector(d,L),h=V().crossVectors(pp,d).normalize();
   if(aim&&aim.limb==key+'e'&&aimW>0){const ed=aim.p.clone().sub(Sh).normalize(),E2=Sh.clone().addScaledVector(ed,A.l1);E.lerp(E2,aimW).sub(Sh).normalize().multiplyScalar(A.l1).add(Sh);const back=W[4].clone().addScaledVector(V(i?.05:-.05,.02,.16).applyQuaternion(gq),s).sub(E).normalize();Wr=E.clone().addScaledVector(back,A.l2);h=V().crossVectors(E.clone().sub(Sh),Wr.clone().sub(E)).normalize()}
   if(E.y<.055*s||Wr.y<.05*s){E.y=Math.max(E.y,.055*s);const w=Wr.clone().sub(E);Wr.copy(E).addScaledVector(w.normalize(),A.l2);if(Wr.y<.05*s){Wr.y=.05*s;const q=Wr.clone().sub(E),fl=Math.hypot(q.x,q.z)||1,ny=E.y-.05*s,nl=Math.sqrt(Math.max(1e-4,A.l2*A.l2-ny*ny));Wr.x=E.x+q.x/fl*nl;Wr.z=E.z+q.z/fl*nl}h=V().crossVectors(E.clone().sub(Sh),Wr.clone().sub(E));if(h.lengthSq()<1e-6)h.set(0,1,0);h.normalize()}
   const u1=E.clone().sub(Sh).normalize(),f1=Wr.clone().sub(E).normalize();
   const q2=basis(u1,h,Q()).multiply(A.u0),sw=Q().copy(R[cl]).multiply(Q().setFromUnitVectors(A.d0,u1.clone().applyQuaternion(Q().copy(R[cl]).invert())));
   R[A.o].copy(sw).slerp(q2,.5);R[A.o+1].copy(q2);W[A.o+1].copy(J[A.o+1]).sub(J[A.o]).applyQuaternion(q2).add(Sh);
   const q3=basis(f1,h,Q()).multiply(A.v0),lt0=c[i?43:42],/* in the guard the palms face in and a little back at the fighter; a punch turns the fist over as it goes out */tw=PALM(i,q3,f1,Wr,lt0,((aim&&lt0>0&&(aim.limb==key+'h'||aim.sh)?lt0*.35:lt0)+.35-.95*gwt*Math.max(0,Math.min(1,1-lt0/1.3)))*(i?-1:1)),wr=aim&&aim.limb==key+'h'&&aimW>.3,ex=opt.palm?Math.sign(tw)*Math.max(0,Math.abs(tw)-1.1):0;R[A.o+2].copy(q3);if(ex)R[A.o+2].premultiply(Q().setFromAxisAngle(f1,ex*.6));W[A.o+2].copy(E);R[A.o+3].copy(Q().setFromAxisAngle(f1,tw*.5+ex*.3)).multiply(q3);W[A.o+3].copy(J[A.o+3]).sub(J[A.o+2]).applyQuaternion(q3).add(E);
   R[A.o+4].copy(Q().setFromAxisAngle(f1,tw)).multiply(q3);if(wr){const n=aim.p.clone().sub(Wr).normalize();R[A.o+4].premultiply(Q().slerp(Q().setFromUnitVectors(f1,n),Math.min(.55,aimW*.55)))}if(opt.plant>0&&i==1&&this.b.cfg.hands!='gloves'){const o=V(-.55,-.12,-.8).normalize().applyQuaternion(yq);R[A.o+4].premultiply(Q().slerp(Q().setFromUnitVectors(f1,o),opt.plant*.85))}W[A.o+4].copy(Wr)};
  const ep0=(this.ep||[]).map(v=>v&&v.clone());ARM(0);ARM(1);
  // hands are solid to each other. Side by side they meet and stop; when they cross, one passes in front of the other
  if(!opt.limp){const gl=this.b.cfg.hands=='gloves',r2=(gl?.122:.07)*s,L0=(gl?-.075:.0)*s,L1=(gl?.125:.085)*s,J=this.b.J,hd=[0,1].map(i=>J[i?32:28].clone().sub(J[i?17:11]).normalize()),fw=V(0,0,1).applyQuaternion(R[3]).setY(0).normalize(),lf=V(fw.z,0,-fw.x),a0=V(),a1=V(),b0=V(),b1=V(),d=V(),u=V(),v=V(),w=V();
   const near=()=>{const q0=hd[0].clone().applyQuaternion(R[11]),q1=hd[1].clone().applyQuaternion(R[17]);a0.copy(W[11]).addScaledVector(q0,L0);a1.copy(W[11]).addScaledVector(q0,L1);b0.copy(W[17]).addScaledVector(q1,L0);b1.copy(W[17]).addScaledVector(q1,L1);
    u.subVectors(a1,a0);v.subVectors(b1,b0);w.subVectors(a0,b0);const A=u.dot(u),B=u.dot(v),C=v.dot(v),D=u.dot(w),E=v.dot(w),Z=A*C-B*B,cl=x=>Math.max(0,Math.min(1,x));let p=Z>1e-9?cl((B*E-C*D)/Z):0,t=(B*p+E)/C;if(t<0){t=0;p=cl(-D/A)}else if(t>1){t=1;p=cl((B-D)/A)}return d.copy(w).addScaledVector(u,p).addScaledVector(v,-t).length()};
   let D=near();if(D>r2+.05*s)this.fr=0;else if(D<r2){const z=d.dot(fw);if(!this.fr)this.fr=z<-.012*s?-1:1;const aL=aim&&aimW>.02&&aim.limb=='lh',aR=aim&&aimW>.02&&aim.limb=='rh';
    for(let n=0;n<8&&D<r2-.0015*s;n++){const x=d.dot(lf),k=EASE[0](Math.max(0,Math.min(1,(-x-.1*r2)/(.55*r2)))),nm=lf.clone().multiplyScalar(1-k).addScaledVector(fw,this.fr*k).normalize(),e=d.dot(nm),t=-e+Math.sqrt(Math.max(0,e*e+r2*r2-D*D))+.0008*s,f=.5+.3*k*this.fr,g=aL?0:aR?1:f;HO[0].addScaledVector(nm,t*g);HO[1].addScaledVector(nm,-t*(1-g));this.ep=ep0.map(v=>v&&v.clone());ARM(0);ARM(1);D=near()}}}
  this.twp=tn;
  // --- legs
  const kb=this.yaw+c[3]+.5;
  for(let i=0;i<2;i++){const L=this.leg[i],o=i?32:24,f=foot[i],key=i?'r':'l',fr=f.air>.5?hq:yq;ch(L.o,0);const Hp=W[L.o];(this.hp0??=[V(),V()])[i].copy(Hp);let tg=f.p;
   if(aim&&aim.limb==key+'f'&&aimW>0){const t=aim.p.clone();const back=t.clone().sub(Hp).normalize();if(aim.sh){const bh=back.clone().setY(0).normalize();t.addScaledVector(V(bh.z,0,-bh.x),(i?-1:1)*aim.sh[0]*s).addScaledVector(back,aim.sh[1]*s)}else t.addScaledVector(back,-(aim.heel?.1:.05)*s);tg.lerp(t,aimW)}
   const p0=V(c[i?37:29],c[i?38:30],c[i?39:31]),aw=EASE[0](Math.max(0,Math.min(1,(f.air-.1)/.8))),pole=p0.clone().applyQuaternion(Q().setFromAxisAngle(Y,kb+Math.atan2(Math.sin(this.feet[i].y-kb),Math.cos(this.feet[i].y-kb))*.5)).normalize().multiplyScalar(1-aw).addScaledVector(p0.clone().applyQuaternion(opt.spin?Q().setFromAxisAngle(Y,this.yaw+c[3]):yq).normalize(),aw).normalize();{const l=(this.kp??=[null,null]);if(l[i]&&dt>0&&!opt.limp){const a=l[i].angleTo(pole),mx=20*dt;if(a>mx&&a<3.1)pole.copy(l[i].clone().lerp(pole,mx/a).normalize())}l[i]=pole.clone()}
   let d=tg.clone().sub(Hp),D=d.length();const mx=(L.l1+L.l2)*.997;if(D>mx)D=mx;D=Math.max(D,.16);d.normalize();const pp=pole.addScaledVector(d,-pole.dot(d)).normalize(),ca=(L.l1*L.l1+D*D-L.l2*L.l2)/(2*L.l1*D),sa=Math.sqrt(Math.max(0,1-ca*ca));let K=Hp.clone().addScaledVector(d,ca*L.l1).addScaledVector(pp,sa*L.l1),An=Hp.clone().addScaledVector(d,D),h=V().crossVectors(pp,d).normalize();
   if(aim&&aim.limb==key+'k'&&aimW>0){const kd=aim.p.clone().sub(Hp).normalize();K.lerp(Hp.clone().addScaledVector(kd,L.l1),aimW).sub(Hp).normalize().multiplyScalar(L.l1).add(Hp);const dn=V(0,-1,-.45).applyQuaternion(yq).normalize();An=K.clone().addScaledVector(dn,L.l2);h=V().crossVectors(V(0,0,1).applyQuaternion(yq),K.clone().sub(Hp).normalize()).normalize();if(h.lengthSq()<.1)h.set(1,0,0).applyQuaternion(yq);h=V(1,0,0).applyQuaternion(yq)}
   const u1=K.clone().sub(Hp).normalize(),f1=An.clone().sub(K).normalize(),q2=basis(u1,h,Q()).multiply(L.u0),sw=Q().copy(hq).multiply(Q().setFromUnitVectors(L.d0,u1.clone().applyQuaternion(Q().copy(hq).invert())));
   R[L.o].copy(sw).slerp(q2,.55);R[L.o+1].copy(q2);W[L.o+1].copy(J[L.o+1]).sub(J[L.o]).applyQuaternion(q2).add(Hp);
   const q3=basis(f1,h,Q()).multiply(L.v0);R[L.o+2].copy(q3);W[L.o+2].copy(K);W[L.o+3].copy(An);
   const aq=Q().copy(q3).multiply(Q().setFromAxisAngle(X,c[i?43:42]));R[L.o+3].copy(f.q).slerp(aq,f.air);W[L.o+4].copy(J[L.o+4]).sub(J[L.o+3]).applyQuaternion(R[L.o+3]).add(An);R[L.o+4].copy(f.tq).slerp(aq,f.air)}
  this.init=true;this.b.track(W[0]);const one=V(1,1,1);for(let i=0;i<28;i++)this.b.bones[i].matrixWorld.compose(W[i],R[i],one);
  // secondary motion for hair, cords and shorts
  const hv=W[5].clone().sub(this.hp||W[5]).divideScalar(Math.max(dt,.001));this.hp=W[5].clone();if(hv.length()>15)hv.set(0,0,0);this.sw.lerp(hv.multiplyScalar(-.012),1-Math.exp(-9*dt));this.b.u.uSway.value.copy(this.sw);this.b.legCaps?.(W);this.b.beltTick?.(this);this.b.sleeve?.update(dt,W,R)}
 point(n){const W=this.wp,R=this.wq,J=this.b.J,s=this.s;switch(n){case'head':return V(0,.075,.075).multiplyScalar(s).applyQuaternion(R[5]).add(W[5]);case'chin':return V(0,-.005,.085).multiplyScalar(s).applyQuaternion(R[5]).add(W[5]);case'body':return V(0,-.01,.12).multiplyScalar(s).applyQuaternion(R[2]).add(W[2]);case'leg':return W[18].clone().lerp(W[20],.8);case'lh':return J[28].clone().sub(J[11]).applyQuaternion(R[11]).add(W[11]);case'rh':return J[32].clone().sub(J[17]).applyQuaternion(R[17]).add(W[17]);case'lf':return W[22].clone();case'rf':return W[27].clone().lerp(W[26],.4);case're':return W[15].clone();case'le':return W[9].clone();case'rk':return W[25].clone();case'lk':return W[20].clone()}return W[3].clone()}
}
export {mk,N};
