import {SIGS as SG} from './anim.js';
import {FIRST} from './presets.js';
const O=(t,f,n,x)=>({t,f,n,x});
const by=(c,...k)=>k.reduce((s,i)=>s+(c.by[i]||0),0);
export const OBJ={
 ko:O('Win by knockout',(c,m)=>m.why=='KO'&&m.won?1:0,1,60),fast:(s)=>O(`Win a round in under ${s}s`,(c,m)=>m.fast&&m.fast<=s?1:0,1,60),
 jabs:n=>O(`Land ${n} jabs`,c=>by(c,'jab','bodyjab'),n,30),punch:n=>O(`Land ${n} punches`,c=>by(c,'jab','bodyjab','cross','hook','bodyhook','upper','overhand','blackout','backfist','superman','haymaker','liver','money'),n,35),
 kicks:n=>O(`Land ${n} kicks`,c=>by(c,'low','body','head','teep','spin','front','revround','cyclone'),n,40),low:n=>O(`Land ${n} low kicks`,c=>by(c,'low'),n,35),body:n=>O(`Land ${n} body shots`,c=>by(c,'bodyjab','bodyhook','body','teep','knee','cknee','spin'),n,40),
 clinch:n=>O(`Land ${n} elbows, knees or uppercuts`,c=>by(c,'elbow','knee','cknee','upper','flyknee','blackout'),n,40),power:n=>O(`Land ${n} power punches`,c=>by(c,'cross','hook','bodyhook','upper','overhand','backfist'),n,35),
 combo:n=>O(`Land a ${n}-hit combo`,c=>c.best,n,45),block:n=>O(`Block ${n} strikes`,c=>c.blocks,n,35),fade:n=>O(`Perfect Fade ${n} strike${n>1?'s':''}`,c=>c.perfect,n,55),counter:n=>O(`Land ${n} counters`,c=>c.counter,n,45),special:n=>O(`Land a special or signature move${n>1?` ${n} times`:''}`,c=>by(c,...SG,'triple'),n,50),
 stand:O('Never get knocked down',(c,m)=>m.done?(c.kdd==0&&m.won?1:0):(c.kdd?0:0),1,45),health:p=>O(`Win a round with ${p}% health left`,(c,m)=>m.bestHp>=p?1:0,1,55),kd:n=>O('Score a knockdown',c=>c.kd,n,50)};
export const POOL=[()=>OBJ.ko,()=>OBJ.fast(35),()=>OBJ.jabs(8),()=>OBJ.punch(18),()=>OBJ.body(8),()=>OBJ.combo(4),()=>OBJ.block(8),()=>OBJ.fade(2),()=>OBJ.counter(3),()=>OBJ.special(1),()=>OBJ.stand,()=>OBJ.health(60),()=>OBJ.kd(1),()=>OBJ.clinch(5)];
export const CH=[
 {n:'Eight Count',d:'Everybody starts in the same ring.',f:[
  {o:'tata',a:'gym',l:1,obj:[OBJ.jabs(5),OBJ.punch(12),OBJ.ko],x:90,s:[['Coach Mae','You want on the Fade circuit? Nobody asks to get on. You get noticed.'],['Coach Mae','Lil Ta Ta runs this gym after dark. Go get noticed.'],['EBE Lil Ta Ta','I say ta-ta twice. You only hear the first one.']],w:'Coach Mae: Huh. He is still waving. Tomorrow, the Yard.'},
  {o:'peachy',a:'warehouse',l:2,obj:[OBJ.block(5),OBJ.body(5),OBJ.combo(3)],x:110,s:[['Vee Laurent','No cameras, no commission. Just a cage and people who talk.'],['Peachy Weachy','Hi! Nothing personal. Watch your head.']],w:'Vee Laurent: The clip has two million views. I run Fade. We should talk.'},
  {o:'deuceb',a:'warehouse',l:3,obj:[OBJ.fade(1),OBJ.kicks(6),OBJ.ko],x:130,s:[['Vee Laurent','Win tonight and I fly you to Bangkok. Lose and I never met you.'],['Deuce Baby','No hard feelings. I just really want that plane ticket.']],w:'Deuce Baby: Window seat. Take the window seat.'}]},
 {n:'Soi Season',d:'Bangkok teaches you the other four limbs.',f:[
  {o:'taiwan',a:'soi',l:4,obj:[OBJ.low(5),OBJ.block(8),OBJ.stand],x:150,s:[['Coach Mae','Rain on the street, no ropes. Keep your feet under you.'],['John Taiwan','I kick wide on wet ground. I never miss on wet ground.']],w:'John Taiwan: Good. Come back tomorrow. I will show you the high one.'},
  {o:'unyekia',a:'soi',l:5,obj:[OBJ.counter(2),OBJ.combo(4),OBJ.fast(45)],x:170,s:[['Unyekia Ayan','You will think it is a front kick. Everybody does.'],['Coach Mae','Watch the hip, not the foot.']],w:'Unyekia Ayan: Fine. You watched the hip.'},
  {o:'xtina',a:'temple',l:6,obj:[OBJ.clinch(5),OBJ.fade(2),OBJ.ko],x:200,s:[['Xtina Guadalupe Marie','Two elbows. I sign my name with them.'],['Xtina Guadalupe Marie','Beat me here and the whole circuit has to learn yours.']],w:'Xtina Guadalupe Marie: Okay. Now go make them spell it right.'}]},
 {n:'Skyline',d:'Bigger names. Longer drops.',f:[
  {o:'patty',a:'rooftop',l:6,obj:[OBJ.body(10),OBJ.stand,OBJ.special(1)],x:220,s:[['Patty Wagon','Somebody is leaving in the wagon tonight. Seats are free.'],['Coach Mae','Do not trade with her. Fade, then make her pay.']],w:'Patty Wagon: Huh. So this is what the back seat looks like.'},
  {o:'bruno',a:'rooftop',l:7,obj:[OBJ.counter(3),OBJ.kicks(8),OBJ.health(40)],x:240,s:[['Bruno the Bruiser','Shoulder first. Questions after.'],['Vee Laurent','He broke two sparring partners this week. The gate loves him.']],w:'Vee Laurent: Coliseum. Saturday. It sold out in nine minutes.'},
  {o:'neek',a:'coliseum',l:8,obj:[OBJ.combo(5),OBJ.fade(2),OBJ.ko],x:280,s:[['Neek Neek','When I turn around, that is your cue to run.'],['Coach Mae','She is not showing off. That is the setup. Be somewhere else when it lands.']],w:'Neek Neek: Okay, okay. You can dance.'}]},
 {n:'The Fade',d:'One name left above yours.',f:[
  {o:'jefe',a:'coliseum',l:8,obj:[OBJ.clinch(7),OBJ.block(10),OBJ.kd(1)],x:300,s:[['El Jefe Mason','This will be a short meeting.'],['Vee Laurent','Winner gets the eliminator. Loser gets a handshake.']],w:'El Jefe Mason: Meeting adjourned. You are the boss now.'},
  {o:'sheldon',a:'fadedome',l:9,obj:[OBJ.counter(4),OBJ.special(2),OBJ.health(35)],x:330,s:[['Sheldon the Don','I bow to everyone once. Then they bow to me.'],['Coach Mae','Og Dom P is in the front row. Do not look at him.']],w:'Og Dom P: Finally.'},
  {o:'og',a:'fadedome',l:10,obj:[OBJ.fade(3),OBJ.combo(5),OBJ.ko],x:500,s:[['Coach Mae','One hundred fights. One hundred wins. Ninety-nine of them never heard the last bell.'],['Og Dom P','A hundred people had a plan. Come get in line.'],['Coach Mae','Then be the first one he remembers.']],w:'Coach Mae: Best Fade fighter in the world. I should have charged you more.'}]}];
export const FIGHTS=CH.flatMap((c,i)=>c.f.map((f,j)=>({...f,ch:i,k:j})));
const T3={muay:[['jab','cross'],['jab','cross','low'],['cross','hook','body']],kick:[['jab','cross'],['jab','cross','low'],['hook','cross','head']],box:[['jab','cross'],['jab','cross','hook'],['bodyhook','hook','overhand']]};
const KIT={muay:['low','body','teep','elbow','knee'],kick:['low','body','teep','head','knee'],box:['bodyhook','upper','hook','overhand','bodyjab']};
// the one-minute first lesson
export const INTRO={id:'intro',n:'First Lesson',d:'',x:60,m:'intro',t:s=>[{k:'c',f:c=>Math.floor(c.walk||0),n:3,pm:'still',tip:1,t:'Move around for 3 seconds'},{k:'land',id:['jab'],n:3,t:'Land 3 jabs'},{k:'land',id:['cross'],n:2,t:'Land 2 crosses'},{k:'c',f:c=>c.blocks,n:3,pm:'easy',sh:[['','Hold it']],t:'Hold Block and stop 3 punches'},{k:'c',f:c=>c.pb||0,n:1,pm:'easy',sh:[['','Tap just before it lands']],t:'Perfect Block: let go, then tap Block right as the punch arrives'}]};
export const DRILLS=[
 {id:'basics',n:'Fundamentals',d:'Straight punches at range.',x:60,m:'idle',t:s=>[{k:'land',id:['jab'],n:5,t:'Land 5 jabs'},{k:'land',id:['cross'],n:5,t:'Land 5 crosses'},{k:'seq',q:['jab','cross'],n:3,t:'Jab, then cross. 3 times'}]},
 {id:'arsenal',n:'Full Arsenal',d:'One of everything your style has.',x:80,m:'idle',t:s=>KIT[s].map(i=>({k:'land',id:[i],n:3,name:i}))},
 {id:'combos',n:'Combination Work',d:'Link strikes before the hit-stun ends.',x:100,m:'idle',t:s=>T3[s].map(q=>({k:'seq',q,n:2})).concat({k:'c',f:c=>c.best,n:5,t:'Land a 5-hit combo'})},
 {id:'shell',n:'Shell Defense',d:'Your partner throws. You keep your hands up.',x:90,m:'attack',t:s=>[{k:'c',f:c=>c.blocks,n:8,t:'Block 8 strikes'},{k:'c',f:c=>c.pb||0,n:3,sh:[['','Tap just before it lands']],t:'Time 3 Perfect Blocks: tap Block as the strike arrives'}]},
 {id:'lowguard',n:'Low Guard',d:'Check low kicks and shut down body shots. Hold down and press Block.',x:100,m:'lows',t:s=>[{k:'c',f:c=>c.checks||0,n:4,lo:'leg',sh:[['↓ ','Low guard']],t:'Check 4 low kicks: hold down + Block'},{k:'c',f:c=>c.lows||0,n:3,lo:'body',sh:[['↓ ','Low guard']],t:'Stop 3 body kicks with the low guard'},{k:'c',f:c=>c.blocks,n:8,lo:'mix',sh:[['','Head: high guard'],['↓ ','Legs and body: low guard']],t:'Read them: block 8 mixed strikes'}]},
 {id:'clinch',n:'The Clinch',d:'Lock up behind the neck, throw knees, and get out when it happens to you.',x:110,m:'clinch',t:s=>[...(s=='box'?[]:[{k:'c',f:c=>c.cl||0,n:2,sh:[['','Up close','E']],t:'Get close and grab the neck 2 times: Clinch'},{k:'c',f:c=>c.by.cknee||0,n:5,sh:[['','Grab, then knee','E']],t:'Land 5 knees from the clinch'}]),{k:'c',f:c=>c.blocks,n:4,pm:'grab',sh:[['','Hold it against the knees']],t:'Your partner grabs you. Hold Block to stop 4 knees'},{k:'c',f:c=>c.push||0,n:3,pm:'grab',sh:[['','Tap to push them off','P']],t:'Push them off 3 times: tap Jab or any strike'}]},
 {id:'headmove',n:'Head Movement',d:'Bob and weave, lean back, side step, dash.',x:110,m:'dodge',t:s=>[{k:'c',f:c=>c.weave,n:4,t:'Bob and weave 4 times: down + Fade'},{k:'c',f:c=>c.lean,n:4,t:'Lean back 4 times: back + Fade'},{k:'c',f:c=>c.step,n:4,t:'Side step 4 times: up + Fade'},{k:'c',f:c=>c.dash||0,n:4,t:'Dash 4 times: the Dash button, or tap forward or back twice'}]},
 {id:'fade',n:'The Fade',d:'Slip as the strike lands. Time slows, damage goes up.',x:130,m:'attack',t:s=>[{k:'c',f:c=>c.perfect,n:4,t:'Perfect Fade 4 strikes'},{k:'c',f:c=>c.counter,n:3,t:'Land 3 counters'}]},
 {id:'spinning',n:'Spins and Front Kicks',d:'Hold back and strike. Big risk, big damage.',x:120,m:'idle',t:s=>[{k:'land',id:['backfist'],n:3,t:'Land 3 Spinning Backfists: back + Jab'},...(s=='box'?[]:[{k:'land',id:['front'],n:3,t:'Land 3 Front Kicks: back + Low'},{k:'land',id:['revround'],n:3,t:'Land 3 Reverse Roundhouses: back + High'}])]},
 {id:'power',n:'Special and Signature',d:'Two meters, two big moves.',x:110,m:'meter',t:s=>[{k:'land',id:[{muay:'flyknee',kick:'superman',box:'triple'}[s]],n:2,t:{muay:'Land 2 Flying Knees: press Special',kick:'Land 2 Superman Punches: press Special',box:'Land the jab, cross, lead hook twice: press Special'}[s]},{k:'land',id:SG,n:2,t:'Land your signature move twice: press Signature'}]},
 {id:'spar',n:'Open Sparring',d:'Live partner, no clock, no knockouts.',x:0,m:'spar',t:s=>[]}];
export const TITLES=[[1,'Rookie'],[4,'Prospect'],[8,'Contender'],[12,'Headliner'],[16,'Champion'],[20,'Best Fade Fighter']];
export const title=l=>TITLES.filter(t=>l>=t[0]).pop()[1];
export const need=l=>90+l*45;
export const STATS=[['pow','Power','Damage on every strike'],['spd','Speed','Hands, feet and footwork'],['stm','Stamina','Gas tank and recovery'],['def','Defense','Damage taken goes down'],['chin','Chin','Health and stun resistance']];
export const npc=(l,st)=>{const b=Math.min(9,1.5+l*.72);return st=='box'?{pow:b+1,spd:b,stm:b,def:b-.5,chin:b+.5}:st=='kick'?{pow:b,spd:b+1,stm:b,def:b,chin:b}:{pow:b+.5,spd:b,stm:b+.5,def:b,chin:b}};
export const UNLOCK={}; // every look is open from the start
const KEY='fade-save-1';
export const save={me:null,mine:[],act:0,xp:0,lvl:1,sp:0,st:{pow:3,spd:3,stm:3,def:3,chin:3},prog:0,stars:{},drills:{},w:0,l:0,ko:0,pick:FIRST,set:{q:null,m:.55,s:.9}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)Object.assign(save,s)}catch(e){}
export const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
export function gain(x){save.xp+=x;let up=0;while(save.xp>=need(save.lvl)&&save.lvl<30){save.xp-=need(save.lvl);save.lvl++;save.sp+=2;up++}store();return up}

// combo trainer: every one of these links before the other fighter can recover
export const COMBOS={
 muay:[['One-Two',['jab','cross']],['Chop the Tree',['jab','cross','low']],['Hook, Line',['jab','hook','low']],['Open the Ribs',['cross','hook','body']],['Elbow Room',['jab','cross','elbow']],['Climb the Ladder',['low','cross','head']],['Eight Limbs',['jab','cross','elbow','knee']],['Curtain Call',['jab','cross','hook','S']]],
 kick:[['One-Two',['jab','cross']],['Dutch Classic',['cross','hook','low']],['Straight Through',['jab','cross','front']],['Open the Ribs',['jab','hook','body']],['High Road',['hook','cross','head']],['Spin Doctor',['jab','cross','backfist']],['Around the World',['low','cross','revround']],['Curtain Call',['jab','cross','hook','S']]],
 box:[['One-Two',['jab','cross']],['Double Up',['jab','jab','cross']],['One-Two-Three',['jab','cross','hook']],['Down, Up',['bodyjab','cross','hook']],['Elevator',['jab','upper','hook']],['Rib Check',['bodyhook','hook','cross']],['Four on the Floor',['jab','cross','bodyhook','overhand']],['Curtain Call',['jab','cross','hook','S']]]};
