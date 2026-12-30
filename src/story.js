// STORY MODE. Everything here is plain data, so new episodes are added by appending to EPISODES at the bottom.
//
// An episode:  {id, n:name, p:place, d:one-line summary, hub:{a:arena, city, l:level of local money fights}, ch:[chapters]}
// A chapter:   {n:name, steps:[...]}  After its last step the player lands in the hub, where they can train, take money fights or go on.
// Steps:
//   {s:'arena', w:'castId', l:[[who,'line'],...]}      scene. who is a cast id, 'me' or '' for the narrator. w is who stands with you
//   {q:'question', o:[['choice text',{effects},[who,'reply']],...]}   effects: cash, rep, trust, set:'flag'
//   {f:'castId', a:'arena', l:level, p:purse, rounds, friendly:1, must:1, obj:[...], win:[lines], lose:[lines]}
//   {t:'pow|spd|stm|def|chin', by:'castId', l:[lines before]}    a lesson: a short drill, then +1 to that stat
//   {gym:'gymId'}   join a gym        {fx:{cash,rep,trust,set}}   change something quietly
//   any step can carry if:'flag' or if:'!flag' to appear only on that path
// In lines: {n} fighter's name, {h} hometown, {drive} the reason they fight.
import {mkF,ROSTER} from './presets.js';
export const DRIVES={family:['Family','somebody at home needs me to'],money:['Money','the bills keep winning'],respect:['Respect','nobody in {h} ever learned my name'],escape:['A way out','it is the only door I found open'],love:['Love of it','it is the one place my head goes quiet']};
export const EDGE={pow:['Heavy hands','More power from day one'],spd:['Quick feet','Faster hands and feet'],stm:['Big engine','Never out of breath'],def:['Hard to hit','Better defense'],chin:['Iron chin','Takes a shot, stays up']};
export const CAST={
 pops:mkF({id:'pops',name:'Pops Ledger',nick:'POPS',role:'Your first coach',tone:.7,ht:1.76,mus:.55,wt:.8,def:.1,style:'box',eye:'#3a2414',top:'tee',topC:'#1f5a35',topC2:'#f1ede3',shorts:'pants',shM:'mesh',shC:'#2a2e35',shC2:'#f1ede3',wbC:'#2a2e35',ankles:'none',hands:'mma',handC:'#15171a',handC2:'#15171a',hair:{style:'buzz',color:'#8b867d',fade:.3},beard:'full',face:{jaw:.3,noseW:.5,cheek:-.2,brow:.3,headW:.2}}),
 deuce:mkF({id:'deuce',name:'Dex "Deuce" Rollins',nick:'DEUCE',role:'Rival',sp:'money',tone:.36,race:{af:.35,as:.1,ca:.55},ht:1.82,mus:.88,wt:-.1,def:.8,style:'box',hands:'gloves',glM:'patent',handC:'#3d7bff',handC2:'#f1ede3',shorts:'box',shM:'foil',shC:'#f1ede3',shC2:'#3d7bff',wbC:'#3d7bff',ankles:'none',hair:{style:'curls',color:'#2a1710',len:.45,fade:.9},earring:'silver',chain:'silver',beard:'stubble',tatC:'geometric',face:{jaw:.3,smile:.5,brow:.2,chin:.2}}),
 vee:mkF({id:'vee',name:'Vee Laurent',nick:'VEE',role:'Fixer',g:'f',tone:.55,race:{af:.5,as:.1,ca:.4},ht:1.72,mus:.4,wt:0,def:.2,top:'tank',topC:'#0f1013',topC2:'#f2c321',shorts:'pants',shC:'#15171a',shC2:'#f2c321',wbC:'#15171a',ankles:'none',hands:'mma',handC:'#15171a',handC2:'#15171a',hair:{style:'cornrows',color:'#0d0a09',len:.7},shades:1,earring:'gold',chain:'gold',face:{cheek:.4,lips:.3,jaw:-.2}}),
 odile:mkF({id:'odile',name:'Captain Odile',nick:'CAPTAIN',role:'Coach, Marseille',g:'f',tone:.16,race:{af:0,as:0,ca:1},ht:1.7,mus:.7,wt:.1,def:.45,style:'kick',top:'tank',topC:'#2b4f88',topC2:'#f1ede3',shorts:'pants',shC:'#15171a',shC2:'#2b4f88',wbC:'#2b4f88',handC:'#f1ede3',handC2:'#2b4f88',hair:{style:'ponytail',color:'#b9b6ae',len:.3},eye:'#5d86a8',scar:1,tatA:'tribal',face:{jaw:.2,cheek:.3,noseL:.3,chin:.2}}),
 lek:mkF({id:'lek',name:'Kru Lek',nick:'KRU LEK',role:'Coach, Bangkok',tone:.5,race:{af:0,as:1,ca:0},ht:1.62,mus:.8,wt:.1,def:.5,style:'muay',top:'none',shC:'#5b2a86',shC2:'#f2c321',wbC:'#f2c321',handC:'#f1ede3',handC2:'#f1ede3',armband:1,abC:'#5b2a86',abC2:'#f2c321',hair:{style:'buzz',color:'#8f8b84',fade:.5},tatB:'geometric',tatC:'geometric',face:{cheek:.4,jaw:.1,smile:.3}}),
 akane:mkF({id:'akane',name:'The Accountant',nick:'ACCOUNTANT',role:'Coach, Tokyo',g:'f',tone:.14,race:{af:0,as:1,ca:0},ht:1.66,mus:.6,wt:-.2,def:.5,style:'kick',sp:'spin',top:'tee',topC:'#15171a',topC2:'#f1ede3',shorts:'pants',shC:'#15171a',shC2:'#f1ede3',wbC:'#f1ede3',hands:'wraps',handC:'#f1ede3',handC2:'#f1ede3',ankles:'none',hair:{style:'ponytail',color:'#0d0a09',len:.9},face:{cheek:.2,lips:-.1,jaw:-.3}}),
 tenant:mkF({id:'tenant',name:'The Tenant',nick:'TENANT',role:'Nobody knows',sp:'haymaker',tone:.72,ht:1.86,mus:1,wt:.1,def:.6,style:'box',top:'rash',topC:'#0c0d10',topC2:'#7a1f1a',hands:'gloves',glM:'suede',handC:'#0c0d10',handC2:'#7a1f1a',shorts:'box',shM:'velvet',shC:'#0c0d10',shC2:'#7a1f1a',wbC:'#7a1f1a',ankles:'wraps',ankC:'#0c0d10',ankC2:'#0c0d10',durag:1,durC:'#0c0d10',shades:1,beard:'full',face:{jaw:.4,brow:.5}}),
 junior:mkF({id:'junior',name:'Junior Ledger',nick:'JUNIOR',role:'The Tenant, unmasked',tone:.72,ht:1.86,mus:1,wt:.1,def:.6,style:'box',top:'rash',topC:'#0c0d10',topC2:'#7a1f1a',hands:'gloves',glM:'suede',handC:'#0c0d10',handC2:'#7a1f1a',shorts:'box',shM:'velvet',shC:'#0c0d10',shC2:'#7a1f1a',wbC:'#7a1f1a',ankC:'#0c0d10',ankC2:'#0c0d10',hair:{style:'buzz',color:'#0d0a09',fade:.8},beard:'full',face:{jaw:.4,brow:.5,noseW:.5}}),
 forklift:mkF({id:'forklift',name:'Forklift',nick:'FORKLIFT',role:'Works nights',tone:.3,race:{af:.1,as:.2,ca:.7},ht:1.9,mus:.7,wt:.95,def:.2,style:'box',hands:'wraps',handC:'#9aa1aa',handC2:'#9aa1aa',top:'tank',topC:'#c4442f',topC2:'#15171a',shorts:'long',shC:'#24406b',shC2:'#24406b',wbC:'#15171a',ankles:'none',hair:{style:'bald',color:'#2a1710'},beard:'goatee',face:{jaw:.5,headW:.3,noseW:.3}}),
 saint:mkF({id:'saint',name:'The Harbor Saint',nick:'SAINT',role:'Undefeated in Marseille',sp:'spin',tone:.44,race:{af:.4,as:0,ca:.6},ht:1.85,mus:.85,wt:0,def:.7,style:'kick',hands:'mma',handC:'#f1ede3',handC2:'#2ec4c9',shM:'satin',shC:'#f1ede3',shC2:'#2ec4c9',wbC:'#2ec4c9',ankC:'#f1ede3',ankC2:'#2ec4c9',headband:'band',hbC:'#f1ede3',hair:{style:'locs',color:'#4b2a18',len:.4},beard:'full',tatA:'geometric',tatC:'smoke',face:{cheek:.3,noseL:.3}}),
 canary:mkF({id:'canary',name:'Canary',nick:'CANARY',role:'Talks too much',g:'f',tone:.24,race:{af:0,as:.2,ca:.8},ht:1.7,mus:.75,wt:-.3,def:.5,style:'kick',top:'bra',topC:'#f2c321',topC2:'#15171a',hands:'mma',handC:'#f2c321',handC2:'#15171a',shC:'#f2c321',shC2:'#15171a',wbC:'#15171a',ankC:'#15171a',hair:{style:'ponytail',color:'#e0c48a',len:.6},eye:'#4c6b45',face:{smile:.6,cheek:.2}}),
 nightshift:mkF({id:'nightshift',name:'Night Shift',nick:'NIGHT SHIFT',role:'Soi regular',tone:.48,race:{af:0,as:1,ca:0},ht:1.75,mus:.8,wt:-.2,def:.6,style:'muay',handC:'#c4442f',handC2:'#f1ede3',shM:'foil',shC:'#7a1f1a',shC2:'#f1ede3',wbC:'#f1ede3',pattern:'bolts',hair:{style:'mohawk',color:'#c4442f',len:.4},tatB:'tribal',tatL:'tribal',armband:1,abC:'#c4442f',abC2:'#f1ede3',face:{cheek:.3}}),
 twophones:mkF({id:'twophones',name:'Two Phones',nick:'2 PHONES',role:'Collects for the Landlord',sp:'cyclone',tone:.1,race:{af:0,as:0,ca:1},ht:1.88,mus:.9,wt:.2,def:.5,style:'kick',hands:'gloves',glM:'chrome',handC:'#9aa1aa',handC2:'#15171a',shorts:'box',shC:'#15171a',shC2:'#9aa1aa',wbC:'#9aa1aa',ankles:'shins',ankC:'#15171a',ankC2:'#9aa1aa',hair:{style:'buzz',color:'#4b2a18',fade:.6},beard:'stubble',shades:1,chain:'silver',scar:2,face:{jaw:.6,square:.5}}),
 niran:ROSTER.niran,mika:ROSTER.mika,kai:ROSTER.kai,
};
export const SAY={landlord:'The Landlord'};
export const GYMS={
 pops:{n:'Quarter Cycle Boxing',d:'A ring rope, two bags and nine washing machines.',coach:'pops',a:'basement',cap:4,cost:0},
 odile:{n:'Pier 9 Savate',d:'Captain Odile teaches feet first, everything else second.',coach:'odile',a:'docks',cap:6,cost:60},
 lek:{n:'Sor. Lek Gym',d:'Up at five. Run, clinch, eat, sleep, run.',coach:'lek',a:'gym',cap:8,cost:120},
 akane:{n:'Floor 40',d:'The Accountant audits every bad habit you own.',coach:'akane',a:'rooftop',cap:10,cost:200}};
export const EPISODES=[
{id:'e1',n:'Quarter Cycle',p:'{h}',d:'A laundromat, a basement and the first cash fight.',hub:{a:'basement',city:'{h}',l:2},ch:[
 {n:'Basement Rent',steps:[
  {s:'basement',w:'pops',l:[['','{h}. Under the Quarter Cycle laundromat, eleven at night.'],['pops','You are early. Fighters are late. Dishwashers are early.'],['me','I want to learn. I can pay on Fridays.'],['pops','Everybody can pay on Fridays. Why do you want to get hit in the face for a living?'],['me','Because {drive}.'],['pops','Hm. That one might last past Friday. Hands up. One on each side of your face, so you can see who is robbing you.']]},
  {t:'def',by:'pops',l:[['pops','Before you throw anything, learn to not be there. Move your head.']]},
  {s:'basement',w:'pops',l:[['pops','You move like somebody who has been yelled at. That is useful.'],['','Upstairs, a dryer buzzes. Nobody goes to get it.']]},
  {gym:'pops'}]},
 {n:'The Good Student',steps:[
  {s:'basement',w:'deuce',l:[['','Three weeks later. The best fighter in the gym finally looks at you.'],['deuce','So you are {n}. Pops says you have eyes. I have eyes too. Mine come with hands.'],['pops','Friendly round. Friendly. I just fixed that rope.'],['deuce','Super friendly.']]},
  {f:'deuce',a:'basement',l:2,p:0,friendly:1,win:[['deuce','You got lucky. Do it again in front of people.'],['pops','That was not luck. That was three weeks. Go home, both of you.']],lose:[['deuce','See? Friendly.'],['pops','You kept standing in front of him. Tomorrow we fix your feet.']]},
  {q:'Deuce holds out a glove to touch. The whole gym is watching.',o:[['Touch gloves',{trust:1,set:'cool'},['deuce','Polite. That will get beaten out of you.']],['Leave him hanging',{rep:1,set:'beef'},['deuce','Oh, we are doing that. Okay. I can do that.']]]}]},
 {n:'Four Hundred Dollars',steps:[
  {s:'basement',w:'pops',l:[['','A letter is taped to the gym door. Pops reads it twice and folds it small.'],['me','What is it?'],['pops','Rent. Went up four hundred dollars. The building has a new owner. Signs everything "the Landlord". No name. Like a bad movie.'],['me','I could fight for it.'],['pops','No.'],['pops','...There is a warehouse. They pay cash. If you go, you go with me.']]},
  {f:'forklift',a:'warehouse',l:3,p:400,must:1,win:[['forklift','Good shot. I have work at six. Can somebody drive me?'],['pops','Four hundred. In twenties. Do not smile at it, it can hear you.']],lose:[['pops','Breathe. He is big and he is slow. Be somewhere else when he swings, then make him pay for it.']]},
  {q:'The money is warm in your pocket. Pops has not asked for it.',o:[['Give him all of it',{cash:-400,trust:2,set:'paid'},['pops','...I am going to write this down. I am going to write down that you did this.']],['Give him half',{cash:-200,trust:1,set:'half'},['pops','Half is honest. Half is a lot more than I had an hour ago.']],['Say nothing',{trust:-1,set:'kept'},['pops','Good night, then. Watch the third stair, it is loose.']]]},
  {s:'warehouse',w:'vee',l:[['vee','Nice work. You fight like the money is for somebody else.'],['me','It is.'],['vee','Vee Laurent. I move fighters from places like this to places with better lighting. When you outgrow the laundromat, call me.'],['','She leaves a card. On the back somebody has already written: I know about the rent.']]}]},
 {n:'Not Friendly',steps:[
  {s:'basement',w:'deuce',l:[['deuce','You fought at the Yard? I asked Pops for the Yard for two years.'],['me','So ask him why.'],['deuce','I am asking you. Right now. No headgear, no Pops.']]},
  {s:'basement',w:'deuce',if:'cool',l:[['deuce','You touched my glove that day. I kind of hate that I remember it.']]},
  {s:'basement',w:'deuce',if:'beef',l:[['deuce','You left my hand hanging in front of everybody. I have been waiting to give it to you.']]},
  {f:'deuce',a:'basement',l:4,p:0,friendly:1,win:[['deuce','...Fine. FINE. Tell Pops I am done sweeping his floor.'],['','He takes his gloves and his poster. The tape leaves a clean square on the wall.']],lose:[['deuce','That is what two years looks like.'],['','He takes his gloves and his poster anyway. The tape leaves a clean square on the wall.']]},
  {s:'basement',w:'pops',l:[['pops','He called somebody. A car came. Nobody from this street has a car like that.'],['pops','Listen. I taught you what I have. It fits in a basement. Somebody has to teach you what I do not know.'],['me','You are my coach.'],['pops','I am your first coach. It is a different job. Call the woman with the card.']]},
  {fx:{trust:2,rep:2}}]}]},
{id:'e2',n:'Port of Call',p:'Marseille',d:'Dock fights, a new coach, and an envelope you should not open.',hub:{a:'docks',city:'Marseille',l:4},ch:[
 {n:'Container Class',steps:[
  {s:'docks',w:'vee',l:[['','Marseille. Nine hours in a seat that did not recline.'],['vee','Rules here are simple. Container doors open, two people go in the light, one gets paid well and one gets paid badly.'],['me','Where do I train?'],['vee','See the woman yelling at a crane? Her.']]},
  {s:'docks',w:'odile',l:[['odile','You are the laundry one. Show me your feet.'],['me','My feet?'],['odile','I drove tugboats for thirty years. You do not turn a ship with its fists. Captain Odile. You will hate me until about Thursday.']]},
  {t:'spd',by:'odile',l:[['odile','One, two. Again. If I hear your heels, we start over.']]},
  {gym:'odile'}]},
 {n:'Canary Sings',steps:[
  {s:'docks',w:'canary',l:[['canary','Hi! You are {n}! I am Canary! I am going to fight you and also tell everyone about it!'],['me','Is she always like this?'],['odile','She is worse when she wins.']]},
  {f:'canary',a:'docks',l:4,p:300,win:[['canary','Ow! Great! Okay, free gossip, because you hit me nicely. Somebody is buying up fight gyms. All over. Little ones. Same signature every time.'],['me','The Landlord.'],['canary','I did not say it. You said it. I am a bird, I just repeat things.']],lose:[['canary','I win! And you still get gossip, because I am generous. Somebody is buying up little fight gyms everywhere. Same signature. The Landlord. Spooky, right?']]},
  {fx:{rep:1}}]},
 {n:'The Envelope',steps:[
  {s:'docks',w:'twophones',l:[['twophones','The Harbor Saint tomorrow. Big night. People love the Saint.'],['','He puts down one phone and picks up the other. This one is already ringing.'],['landlord','You are a promising investment, {n}. I would like you to lie down in the second round.'],['me','Who is this?'],['landlord','The person your coach pays rent to.']]},
  {q:'The envelope holds nine hundred in cash.',o:[['Hand it back',{rep:3,trust:1,set:'clean'},['twophones','He is not going to like that. Between us? I did.']],['Take the money',{cash:900,rep:-2,trust:-1,set:'dirty'},['landlord','Sensible. We will get along.']]]},
  {if:'clean',f:'saint',a:'docks',l:5,p:700,win:[['saint','Nobody has done that on this dock. Come back when you are bored. I will be waiting, and I will be better.'],['odile','You were heavy on the left foot. Otherwise I have no notes. Do not tell anyone I said that.']],lose:[['saint','You could have taken their money and saved yourself this. I respect that you did not.'],['odile','You lost honest. It pays badly and it lasts longer.']]},
  {if:'dirty',s:'docks',w:'saint',l:[['','Second round. He throws something slow. You go with it.'],['saint','That did not hurt you. We both know that did not hurt you.'],['','The crowd boos the lights on their way out. Odile is already gone from your corner.']]},
  {if:'dirty',s:'docks',w:'odile',l:[['odile','I saw the envelope.'],['me','It was nine hundred. Pops needs it.'],['odile','Then send it to him. And tomorrow you run until you have sweated it out.']]}]},
 {n:'Old Friends',steps:[
  {s:'docks',w:'deuce',l:[['deuce','Miss me? New gloves, new shorts, new management.'],['me','You are fighting for the Landlord.'],['deuce','I am fighting for whoever picked up the phone. How is Pops?'],['me','Ask him yourself.'],['deuce','...Put your hands up.']]},
  {f:'deuce',a:'docks',l:6,p:500,must:1,win:[['deuce','Bangkok. That is where they send the ones they want to keep. You did not hear it from me.'],['me','Why tell me?'],['deuce','Because he asked about you. Not me. You.']],lose:[['odile','He leans on the right hand because it always works. Make it not work.']]},
  {s:'docks',w:'odile',l:[['odile','I have taught you to stand and I have taught you to leave. Next you need elbows, and I am too old to learn elbows.'],['odile','A man in Bangkok owes me for a boat. Tell him the Captain sent you. He will pretend he is not happy.']]},
  {fx:{trust:2,rep:2}}]}]},
{id:'e3',n:'Neon Rent',p:'Bangkok',d:'Five in the morning, eight limbs, and a fighter with no face.',hub:{a:'soi',city:'Bangkok',l:6},ch:[
 {n:'Five in the Morning',steps:[
  {s:'gym',w:'lek',l:[['','Bangkok. Your body says midnight. The rooster says otherwise.'],['lek','The Captain sent you? I do not know any captain.'],['me','She said you owe her a boat.'],['lek','...Come in. Take off your shoes. Do not tell the others about the boat.']]},
  {t:'stm',by:'lek',l:[['lek','Run first. Then we find out who you are when you are tired. That person does all the fighting.']]},
  {gym:'lek'},
  {s:'gym',w:'niran',l:[['niran','New one. You sleep in the bunk by the fan. The fan does not work.'],['me','Thanks for the warning.'],['niran','It is not a warning. It used to be my bunk.']]}]},
 {n:'Friendly, Again',steps:[
  {s:'gym',w:'niran',l:[['lek','Light sparring. Smile at each other.'],['niran','I am smiling.'],['','He is not smiling.']]},
  {f:'niran',a:'gym',l:6,p:0,friendly:1,win:[['niran','Your left hand lies. I like it. Teach me and I will tell you which noodle cart will not kill you.'],['lek','Now you are both smiling. Terrible. Run.']],lose:[['niran','You drop your hand when you think. Think less. Come, I will show you which noodle cart will not kill you.']]},
  {q:'After dark, Niran shows you a phone video. A fighter in black with a covered face, ending people in under a minute.',o:[['"Who is that?"',{set:'asked'},['niran','They call it the Tenant. Fights when the Landlord wants a gym to close.']],['"I can beat that."',{rep:1,set:'bold'},['niran','The last three people said that. One of them runs the noodle cart now.']]]}]},
 {n:'The Soi Pays Cash',steps:[
  {s:'soi',w:'vee',l:[['vee','Three fights on this street tonight and all of them pay. I got you the good one.'],['me','Which one is the good one?'],['vee','The one where he is late because of his actual job.']]},
  {f:'nightshift',a:'soi',l:7,p:900,win:[['nightshift','I have to be at the hotel desk in twenty minutes. Do I look okay?'],['vee','He looks terrible. Pay the fighter.']],lose:[['nightshift','Sorry. I was in a hurry.'],['vee','You will get him on the rematch. He always does rematches. He needs the money too.']]},
  {s:'soi',w:'pops',l:[['','A call from {h}. The picture freezes on the ceiling, then finds him.'],['pops','They changed the locks. I still have the old key, so I guess I own a key.'],['me','I am sending money.'],['pops','Keep it. Find out who. I would like to know whose name I have been cursing.']]},
  {s:'soi',w:'pops',if:'kept',l:[['pops','I know about the four hundred. I counted it before you did. I am not mad. I just wanted to say I know.']]},
  {fx:{trust:1}}]},
 {n:'Collections',steps:[
  {s:'soi',w:'twophones',l:[['twophones','This gym is on the list now. Nothing personal. I liked the envelope thing.'],['me','What does it take to get it off the list?'],['twophones','Me, on my back, in front of witnesses. He respects paperwork.']]},
  {f:'twophones',a:'soi',l:6.5,p:1000,must:1,win:[['twophones','Consider it stamped.'],['','Both of his phones ring. He answers neither.']],lose:[['lek','He spins because he is afraid to stand close. Stand close.']]},
  {s:'soi',w:'tenant',l:[['','At the end of the street, a figure in black. No crowd sound. Just rain.'],['tenant','You wrap your hands the old way. Over the thumb, twice. Who taught you that?'],['me','My coach.'],['tenant','Mine too.'],['','When the light changes, there is nobody there.']]},
  {fx:{rep:3}}]}]},
{id:'e4',n:'High Ground',p:'Tokyo',d:'Forty floors up, a guest list of eight, and a face you half know.',hub:{a:'rooftop',city:'Tokyo',l:8},ch:[
 {n:'The Audit',steps:[
  {s:'rooftop',w:'vee',l:[['','Tokyo. The elevator has no button for this floor. Vee has a key.'],['vee','The Quiet Eight. Invitation only. No cameras, no names. The Landlord watches all of it.'],['me','And the winner?'],['vee','Gets a meeting.']]},
  {s:'rooftop',w:'akane',l:[['akane','I have reviewed your fights. You waste eleven percent of everything you do.'],['me','Is that bad?'],['akane','You have been losing to yourself for years. I used to keep the Landlord\'s books. Now I keep fighters. Begin.']]},
  {t:'pow',by:'akane',l:[['akane','Power is not effort. Power is effort with nothing left over. Show me.']]},
  {gym:'akane'}]},
 {n:'Quiet Eight',steps:[
  {s:'rooftop',w:'mika',l:[['mika','Quarter-final. I bow, you bow, then I try to take your head off. After, there is a very good curry place.'],['me','Winner pays?'],['mika','Loser picks.']]},
  {f:'mika',a:'rooftop',l:8,p:1200,must:1,win:[['mika','Ugh. Okay. I pick. Extra spicy. For you, not for me.']],lose:[['akane','You admired your own jab. Four times. Do not admire it. Follow it.']]},
  {s:'rooftop',w:'akane',l:[['akane','I will tell you one number. Fourteen. That is how many gyms he owns. He started with one, and he did not buy it.'],['me','Then how did he get it?'],['akane','Somebody signed it over. Ask your coach.']]}]},
 {n:'The Golden Boy',steps:[
  {s:'rooftop',w:'deuce',l:[['deuce','Semi-final. Look at us. Two kids from under a laundromat.'],['me','You could walk away from him.'],['deuce','I tried. It turns out I signed something.'],['deuce','So beat me properly. If I lose this one, I am worth nothing to him. That is the nicest thing anyone could do for me.']]},
  {f:'deuce',a:'rooftop',l:9,p:1500,must:1,win:[['deuce','Free agent. Wow. It hurts exactly this much.']],lose:[['akane','He told you what he wants. Give it to him. With both hands.']]},
  {q:'Deuce is sitting on the helipad line with his gloves off.',o:[['Pull him up',{trust:1,rep:1,set:'ally'},['deuce','Fine. Friends. But I get the good bag when we go home.']],['Leave him to it',{set:'alone'},['deuce','Yeah. Go. He is waiting for you.']]]}]},
 {n:'The Tenant',steps:[
  {s:'temple',w:'tenant',l:[['','They move the final. A car, a plane with no windows, then stone steps and torches at first light.'],['tenant','Over the thumb, twice.'],['me','Pops Ledger. Quarter Cycle Boxing. You trained there.'],['tenant','I was born there.']]},
  {s:'temple',w:'deuce',if:'ally',l:[['deuce','I am in your corner. Do not make it weird. He loads the right hand, I felt it once and I still taste it.']]},
  {f:'tenant',a:'temple',l:10,p:3000,rounds:3,must:1,win:[['','The shades crack. The black cloth comes loose.']],lose:[['','You wake up looking at the sky. Somebody has put a folded towel under your head. The Tenant is waiting for you to stand.'],['tenant','Again.']]},
  {s:'temple',w:'junior',l:[['junior','Junior. Junior Ledger. He never told you he had a kid.'],['me','He never told me a lot of things.'],['junior','Ask him who signed the first gym over. Ask him what he got for it.'],['junior','Ask him who the Landlord used to train.']]},
  {s:'temple',w:null,l:[['','Your phone rings. No number.'],['landlord','Congratulations, {n}. The position of Tenant has just become available.'],['landlord','Come and see me. Bring the old man.'],['','End of Season 1, Part One.']]},
  {fx:{rep:5,cash:500,set:'part1'}}]}]},
// Add the next episode here. While `soon` is set it shows in the list as a teaser and cannot be started.
{id:'e5',n:'Eviction Notice',p:'Location unknown',d:'The meeting. The old man. The first gym.',soon:1,hub:{a:'coliseum',city:'',l:9},ch:[]}];
// ------------------------------------------------------------------ strangers who take money fights
const AL=['Cash Only','Second Helping','Tax Season','Loose Change','The Substitute','Cousin','Brick Oven','Left Luggage','Rain Check','Uncle Trouble','Soft Launch','Big Tuesday','Overtime','Spare Key','The Plumber','Quiet Lauren','Mr. Tuesday','No Refunds','Half Price','Last Bus','Copper','Static','Grandma\'s Favorite','Wet Paint'],CO=['#15171a','#4a4f57','#f1ede3','#7a1f1a','#c4442f','#ff7a3d','#f2c321','#1f5a35','#2f9b62','#0e5f63','#2ec4c9','#2b4f88','#5b2a86','#c23b86'];
export function stranger(seed){let s=seed*7919+13;const r=()=>(s=(s*16807)%2147483647)/2147483647,p=L=>L[r()*L.length|0];for(let i=0;i<5;i++)r();const g=r()<.35?'f':'m',st=p(['muay','kick','box']),a=p(CO);let b=p(CO);if(b==a)b='#f1ede3';const n=AL[seed%AL.length];
 return mkF({id:'x'+seed,name:n,nick:n.toUpperCase().slice(0,12),role:'Stranger',g,tone:r(),race:p([{af:1,as:0,ca:0},{af:0,as:1,ca:0},{af:0,as:0,ca:1},{af:.4,as:.2,ca:.4}]),ht:g=='f'?1.62+r()*.16:1.7+r()*.26,mus:.6+r()*.4,wt:-.4+r()*1.2,def:.3+r()*.5,style:st,top:g=='f'?p(['bra','tank']):p(['none','none','tank']),topC:a,topC2:b,hands:st=='box'?'gloves':p(['wraps','mma','gloves']),glM:p(['leather','patent','suede']),handC:a,handC2:b,ankles:p(['none','wraps','wraps']),ankC:a,ankC2:b,shorts:st=='box'?'box':p(['muay','box']),shM:p(['satin','mesh','velvet','camo']),shC:a,shC2:b,wbC:b,hair:{style:g=='f'?p(['ponytail','cornrows','twists']):p(['bald','buzz','twists','locs','mohawk','curls','afro']),color:p(['#0d0a09','#2a1710','#7a4a28','#7d8590']),len:r(),fade:1},beard:g=='f'?'none':p(['none','stubble','goatee','full']),tatA:p(['none','none','tribal','smoke']),tatC:p(['none','none','geometric']),scar:p([0,0,1,2]),face:{jaw:r()-.4,cheek:r()-.5,noseW:r()-.5,brow:r()-.4}})}
