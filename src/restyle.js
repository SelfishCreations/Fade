// any fighter in any style. The change is always worked out from the fighter's own look, so going back to their own style brings back exactly what they wore.
import {GEAR} from './body.js';
// special moves thrown with a knee, shin or foot: a boxer cannot use these
export const KICKSP='flyknee spin cyclone typhoon fifth letter locamotion doublex brushfire sweep flow roo deuces menace destroyer eclipse xspot freak boss bakbak'.split(' ');
const THAI=['mask','elephant','giant'],h=s=>[...(s||'x')].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7);
export function restyle(c,st){if(!c||!st||st==c.style||!GEAR[st])return c;const n={...c,style:st,hands:GEAR[st]},A=c.handC||'#f2c321',B=c.handC2||'#15171a';
 // take off what belongs to the old style
 if(c.style=='muay'){n.armband=0;if(c.headband=='mongkol')n.headband=0}
 if(['boots','shins','none',undefined].includes(c.ankles)||st=='box')n.ankles=st=='box'?'boots':'wraps';
 if(st=='box'||c.style=='box'){n.ankC=A;n.ankC2=B}
 // cut and artwork of the trunks. Panels and capes are personal and stay
 if(st=='box'){if(c.shorts!='panel'){n.shorts=c.shorts=='long'?'long':'box';if([...THAI,'dragons','script'].includes(c.print))n.print=c.g=='f'?'chevron':'none'}
  if(c.g!='f'&&(!c.top||c.top=='none')&&c.shorts!='panel'&&!c.robe){n.robe='satin';n.robeC=c.shC||A;n.robeC2=c.shC2||B;n.shTrim=c.shTrim||'fringe'}
  if(KICKSP.includes(c.sp))n.sp='blackout'}
 else if(c.style=='box'){n.robe=0;if(['fringe','waist','sides'].includes(c.shTrim))n.shTrim=0;if(c.shorts!='panel'){n.shorts='muay';n.shTrim=0;if(!c.print||['none','chevron','eagle','script'].includes(c.print))n.print=st=='muay'?THAI[h(c.id)%3]:['name','drip'][h(c.id)%2]}}
 // the other way round, Thai lettering stays with Muay Thai
 if(st=='kick'&&c.style=='muay'&&THAI.includes(c.print)&&c.shorts!='panel')n.print=['name','drip'][h(c.id)%2];
 return n}
