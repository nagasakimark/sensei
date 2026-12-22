// The school hallway, built well away from the classroom.
import * as T from 'three';
import {paint,merge,rbox,VMAT} from './char.js';
export const HX=-40;
export function buildHall(S,{tex,plane,harbour}){
  const l=[],wall='#fff3dc',wood='#e9b77e',dk='#c98d54',W=1.9,B=-11,F=5,Z=(B+F)/2,D=F-B,H=2.9;const P=(...a)=>l.push(paint(...a));
  for(let i=0;i<8;i++)P(new T.BoxGeometry(D/8-.02,.1,2*W),i%2?'#d9c9a6':'#e6d8b8',0,-.05,B+(i+.5)*D/8,0,Math.PI/2,0);
  P(new T.BoxGeometry(.09,.012,D),'#8fbf9f',0,.004,Z);
  P(new T.BoxGeometry(2*W,.1,D),'#fffaf0',0,H+.05,Z);P(new T.BoxGeometry(2*W,H,.1),wall,0,H/2,B);
  P(new T.BoxGeometry(.1,H,D),wall,-W-.05,H/2,Z);P(new T.BoxGeometry(.03,.95,D),wood,-W+.015,.475,Z);P(new T.BoxGeometry(.05,.05,D),dk,-W+.02,.97,Z);
  P(new T.BoxGeometry(.1,.95,D),wood,W+.05,.475,Z);P(new T.BoxGeometry(.1,.5,D),wall,W+.05,H-.25,Z);
  for(let i=0;i<=8;i++){const z=B+i*D/8;P(new T.BoxGeometry(.12,H,.16),wall,W+.05,H/2,z);if(i<8){P(rbox(.06,1.5,.05,.01),'#fff',W+.03,1.7,z+D/16);P(rbox(.14,.06,D/8,.02),'#fff',W-.02,.97,z+D/16)}}
  for(const z of[-7.5,-2.4,2.6]){P(rbox(.08,2.2,2.0,.02),'#f7c98d',-W+.05,1.1,z);P(rbox(.05,2.25,.05,.01),dk,-W+.1,1.12,z);for(const d of[-.5,.5])P(rbox(.05,.8,.72,.02),'#cdeefb',-W+.09,1.6,z+d);P(rbox(.5,.24,.04,.02),'#ffffff',-W+.32,2.45,z-.9)}
  // hand-washing sinks, a familiar sight in every school hallway
  P(rbox(.55,.14,3.2,.04),'#dfe8ec',W-.3,.78,-4.4);P(rbox(.5,.75,3.1,.03),'#b9c9d1',W-.28,.38,-4.4);
  for(let i=0;i<5;i++){const z=-5.6+i*.6;P(new T.CylinderGeometry(.022,.022,.2,8),'#9fb0ba',W-.1,.98,z);P(new T.CylinderGeometry(.02,.02,.14,8),'#9fb0ba',W-.17,1.06,z,0,0,Math.PI/2);P(new T.SphereGeometry(.04,8,6),i%2?'#e2473c':'#3a86d8',W-.1,1.1,z);if(i<4)P(rbox(.09,.06,.13,.025),'#fff7a8',W-.36,.88,z+.3)}
  for(const[z,c]of[[-8.9,'#e2473c'],[.2,'#2f9e6e']]){P(rbox(.3,.62,.3,.04),c,-W+.22,.31,z);P(rbox(.32,.06,.32,.02),'#fff',-W+.22,.64,z)}
  const m=new T.Mesh(merge(l),VMAT);m.position.x=HX;S.add(m);
  const bg=new T.Mesh(new T.PlaneGeometry(24,9.6),new T.MeshBasicMaterial({map:harbour}));bg.position.set(HX+W+5,1.3,-6);bg.rotation.y=-Math.PI/2+.25;S.add(bg);
  const F2="900 PXpx 'Zen Maru',sans-serif";
  S.add(plane(3.1,1.6,tex(620,320,(g,w,h)=>{g.fillStyle='#b98a55';g.fillRect(0,0,w,h);g.fillStyle='#d9a66a';g.fillRect(12,12,w-24,h-24);const c=['#ff8fb1','#ffd23f','#5cc7e8','#a5d64c'];['ろうかは','あるこう','English','Week!'].forEach((t,i)=>{const x=34+(i%2)*284,y=30+(i/2|0)*134;g.save();g.translate(x+134,y+60);g.rotate((i%3-1)*.03);g.fillStyle=c[i];g.fillRect(-130,-56,260,112);g.fillStyle='#2a2f3a';g.textAlign='center';g.textBaseline='middle';g.font=F2.replace('PX',48);g.fillText(t,0,4);g.restore()})}),HX,1.65,B+.07));
  ['5年1組','5年2組','6年1組'].forEach((t,i)=>S.add(plane(.48,.22,tex(192,88,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2a2f3a';g.textAlign='center';g.textBaseline='middle';g.font=F2.replace('PX',46);g.fillText(t,w/2,h/2+3)}),HX-W+.32,2.45,[2.6,-2.4,-7.5][i]-.875)));
  const shade=new T.Mesh(new T.CircleGeometry(.26,20),new T.MeshBasicMaterial({color:'#6b4a2f',transparent:true,opacity:.28,depthWrite:false}));shade.rotation.x=-Math.PI/2;
  return{shadow(){const s=shade.clone();S.add(s);return s}};
}
