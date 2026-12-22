import * as T from 'three';
import {paint,merge,rbox,VMAT,makeChar,faceGeo} from './char.js';
import {roster,TEACHERS,PARENTS,PRINCIPAL} from './students.js';
import {decor,OUTFITS} from './decor.js';
import {buildHall,HX} from './hall.js';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
const JP="'Zen Maru',sans-serif";
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const plane=(w,h,t,x,y,z,ry=0,lit=true)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new (lit?T.MeshLambertMaterial:T.MeshBasicMaterial)({map:t,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry;return m};
function harbour(g,w,h){
  let s=g.createLinearGradient(0,0,0,h*.6);s.addColorStop(0,'#5fb9f2');s.addColorStop(1,'#d8f2ff');g.fillStyle=s;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,.92)';for(const[x,y,r]of[[.12,.13,40],[.17,.11,54],[.22,.14,38],[.55,.08,34],[.6,.06,46],[.65,.09,34],[.88,.18,36],[.92,.16,44]]){g.beginPath();g.arc(x*w,y*h,r,0,7);g.fill()}
  const hill=(b,a,f,p,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,b*h-Math.abs(Math.sin(x/w*f+p))*a*h-Math.sin(x/w*f*2.7+p)*a*h*.2);g.lineTo(w,h);g.fill()};
  hill(.5,.13,5,.4,'#8cc3b0');hill(.55,.14,3.4,1.2,'#5fae7c');
  // houses climbing the slopes
  let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;const roofs=['#c9624b','#5b7fa8','#8a8f99','#b98a55','#6b9a8c'];
  for(let i=0;i<260;i++){const x=R()*w,y=(.45+R()*.13)*h;if(x>w*.3&&x<w*.72&&y<h*.55)continue;const z=7+R()*8;g.fillStyle=R()>.4?'#fff6e6':'#f0e2cc';g.fillRect(x,y,z*1.3,z);g.fillStyle=roofs[i%5];g.beginPath();g.moveTo(x-3,y);g.lineTo(x+z*.65,y-z*.6);g.lineTo(x+z*1.3+3,y);g.fill()}
  s=g.createLinearGradient(0,h*.6,0,h);s.addColorStop(0,'#58b5d6');s.addColorStop(1,'#2f86b5');g.fillStyle=s;g.fillRect(0,h*.6,w,h*.4);
  g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<90;i++)g.fillRect(R()*w,h*(.61+R()*.36),10+R()*26,2);
  // the white cable-stayed bridge at the harbour mouth
  g.strokeStyle='#fff';g.fillStyle='#fff';const dy=h*.5,A=w*.36,B=w*.66;g.lineWidth=7;g.beginPath();g.moveTo(w*.16,dy+5);g.quadraticCurveTo(w*.51,dy-9,w*.86,dy+5);g.stroke();
  for(const x of[A,B]){g.lineWidth=8;g.beginPath();g.moveTo(x-13,h*.62);g.lineTo(x-4,h*.26);g.moveTo(x+13,h*.62);g.lineTo(x+4,h*.26);g.stroke();g.lineWidth=1.6;for(let k=1;k<10;k++)for(const d of[-1,1]){g.beginPath();g.moveTo(x,h*.27+k*3);g.lineTo(x+d*k*w*.0162,dy);g.stroke()}}
  g.fillStyle='#fff';g.beginPath();g.moveTo(w*.44,h*.68);g.lineTo(w*.58,h*.68);g.lineTo(w*.565,h*.715);g.lineTo(w*.45,h*.715);g.fill();g.fillRect(w*.47,h*.645,w*.07,h*.036);g.fillStyle='#e4573d';g.fillRect(w*.5,h*.615,w*.018,h*.032);
}
export function build(canvas,cls=0){
  let duty=roster(cls);
  const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
  const S=new T.Scene();S.background=new T.Color('#bfe6fa');const cam=new T.PerspectiveCamera(46,2,.1,60);
  S.add(new T.HemisphereLight('#ffffff','#f7dfc4',2.35));
  const sun=new T.DirectionalLight('#ffe9c4',2.0);sun.position.set(7,7.5,5);sun.target.position.set(0,0,-.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:1,far:20});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
  const shell=[],fur=[],W=4.6,B=-5.2,F=5.4,H=3.1,wall='#fff3dc',wood='#e9b77e',dk='#c98d54';
  // floor boards
  for(let i=0;i<14;i++)shell.push(paint(new T.BoxGeometry(2*W/14-.012,.1,F-B),i%3?'#dfa76c':(i%2?'#d79d61':'#e6b27a'),-W+(i+.5)*2*W/14,-.05,(F+B)/2));
  shell.push(paint(new T.BoxGeometry(2*W,.02,F-B),'#b67c46',0,-.06,(F+B)/2));
  shell.push(paint(new T.BoxGeometry(2*W,.1,F-B),'#fffaf0',0,H+.05,(F+B)/2));
  shell.push(paint(new T.BoxGeometry(2*W,H,.1),wall,0,H/2,B-.05),paint(new T.BoxGeometry(2*W,H,.1),wall,0,H/2,F+.05));
  shell.push(paint(new T.BoxGeometry(.1,H,F-B),wall,-W-.05,H/2,(F+B)/2));
  shell.push(paint(new T.BoxGeometry(.12,.95,F-B),wood,W+.05,.475,(F+B)/2),paint(new T.BoxGeometry(.12,.55,F-B),wall,W+.05,H-.275,(F+B)/2));
  for(let i=0;i<=5;i++){const z=B+i*(F-B)/5;shell.push(paint(new T.BoxGeometry(.14,H,.22),wall,W+.05,H/2,z));if(i<5){const m=z+(F-B)/10;shell.push(paint(rbox(.07,1.62,.05,.01),'#ffffff',W+.03,1.75,m),paint(rbox(.07,.05,2,.01),'#ffffff',W+.03,2.52,m),paint(rbox(.16,.06,2,.02),'#ffffff',W-.03,.97,m));
    for(const d of[-.86,-.78,.78,.86])shell.push(paint(rbox(.07,1.75,.1,.035),d%.86?'#ffe3a8':'#ffd98e',W-.1,1.72,m+d))}}
  // wainscot, doors, skirting
  shell.push(paint(new T.BoxGeometry(.03,.95,F-B),wood,-W+.015,.475,(F+B)/2),paint(new T.BoxGeometry(.05,.05,F-B),dk,-W+.02,.97,(F+B)/2));
  for(const z of[-3.8,3.6]){shell.push(paint(rbox(.08,2.25,1.9,.02),'#f7c98d',-W+.05,1.12,z),paint(rbox(.05,2.3,.05,.01),dk,-W+.1,1.15,z));for(const d of[-.46,.46])shell.push(paint(rbox(.05,.8,.7,.02),'#cdeefb',-W+.09,1.62,z+d))}
  // back cubbies with randoseru
  const cols=['#d8344a','#2b3a5e','#f08bb0','#6b4a2f','#7a5cc2','#3aa0b8','#d8344a','#2f7a53','#1f2430','#f08bb0','#8a5a34','#5aa7e0'];
  fur.push(paint(rbox(7.6,1.0,.5,.03),wood,0,.5,B+.26));
  for(let i=0;i<12;i++){const x=-3.45+i*.627;fur.push(paint(rbox(.55,.72,.06,.02),'#8d5f36',x,.5,B+.5));
    fur.push(paint(rbox(.42,.5,.22,.09),cols[i],x,.42,B+.56),paint(rbox(.4,.32,.05,.05),cols[i],x,.53,B+.68),paint(rbox(.07,.05,.03,.01),'#ffd66b',x,.36,B+.7))}
  fur.push(paint(rbox(7.7,.06,.58,.02),dk,0,1.03,B+.28));
  for(const[x,cc]of[[-3.4,'#4fae5a'],[3.4,'#6cc24a']]){fur.push(paint(new T.CylinderGeometry(.13,.1,.2,12),'#e4744a',x,1.16,B+.3));for(let i=0;i<7;i++)fur.push(paint(new T.SphereGeometry(.09,8,6),cc,x+Math.cos(i*.9)*.12,1.38+(i%3)*.08,B+.3+Math.sin(i*.9)*.1,0,0,Math.cos(i)*.6,.7,1.6,.7))}
  fur.push(paint(rbox(.75,.4,.36,.05),'#bfeaf7',2.35,1.27,B+.3),paint(rbox(.77,.05,.38,.02),'#3a6fb0',2.35,1.08,B+.3),paint(new T.SphereGeometry(.06,8,6),'#ff7a2e',2.25,1.28,B+.49,0,0,0,1.5,1,.6),paint(new T.ConeGeometry(.05,.08,5),'#ff7a2e',2.13,1.28,B+.49,0,0,-1.57));
  // front: board, platform, teacher's desk
  shell.push(paint(rbox(5.2,1.5,.08,.02),dk,0,1.72,F-.04),paint(rbox(5.0,.07,.16,.02),wood,0,.96,F-.1));
  shell.push(paint(rbox(6.4,.14,1.3,.02),'#cf9356',0,.07,F-.65));
  shell.push(paint(rbox(.5,.32,.2,.03),'#8a6a4a',-1.6,2.78,F-.1),paint(new T.CylinderGeometry(.24,.24,.06,24),'#ffffff',1.6,2.78,F-.06,Math.PI/2,0,0),paint(rbox(.02,.16,.02,.005),'#333',1.6,2.84,F-.1),paint(rbox(.12,.02,.02,.005),'#333',1.55,2.78,F-.1));
  const td=[paint(rbox(1.9,.07,.8,.03),wood,0,.82,0),paint(rbox(1.7,.76,.06,.02),dk,0,.41,-.3),paint(rbox(.08,.78,.6,.02),dk,-.82,.4,0),paint(rbox(.08,.78,.6,.02),dk,.82,.4,0),
    paint(rbox(.36,.05,.26,.02),'#3a86d8',-.66,.88,.05,0,.3,0),paint(rbox(.34,.045,.25,.02),'#ffd23f',-.65,.925,.05,0,.1,0),paint(new T.CylinderGeometry(.065,.055,.15,12),'#e4573d',.72,.93,-.1)];
  for(let i=0;i<4;i++)td.push(paint(new T.CylinderGeometry(.011,.011,.24,6),['#2f9e6e','#ffb400','#e2473c','#3a86d8'][i],.72+Math.cos(i*1.6)*.03,1.04,-.1+Math.sin(i*1.6)*.03,Math.sin(i*1.6)*.2,0,-Math.cos(i*1.6)*.2));
  const tdesk=new T.Mesh(merge(td),VMAT);tdesk.castShadow=tdesk.receiveShadow=true;tdesk.position.set(0,0,3.0);S.add(tdesk);
  // student desks & chairs
  const seats=[];
  for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=-2.7+k*1.8,z=.9-r*1.85;seats.push([x,z]);const st='#8fa0ad',P=(g,c,X,Y,Z)=>fur.push(paint(g,c,x+X,Y,z+Z));
    P(rbox(.98,.05,.56,.02),wood,0,.72,.46);P(rbox(.86,.12,.44,.02),st,0,.64,.46);
    for(const a of[-.42,.42]){P(rbox(.04,.68,.04,.01),st,a,.34,.68);P(rbox(.04,.68,.04,.01),st,a,.34,.26);P(rbox(.05,.04,.56,.01),st,a,.03,.46)}
    P(rbox(.46,.05,.42,.02),dk,0,.4,-.02);P(rbox(.46,.26,.04,.02),dk,0,.78,-.24);for(const a of[-.2,.2]){P(rbox(.035,.9,.035,.01),st,a,.45,-.22);P(rbox(.035,.4,.035,.01),st,a,.2,.16)}
    if((r+k)%2)P(rbox(.24,.02,.32,.01),['#ff8fb1','#6ec04a','#5cc7e8'][k%3],-.27,.755,.46);else P(rbox(.3,.05,.09,.03),['#e2473c','#3a86d8','#8d6bd1'][(r+k)%3],.25,.77,.55)}
  const SMAT=VMAT.clone();const sm=new T.Mesh(merge(shell),SMAT);sm.receiveShadow=true;S.add(sm);const fm=new T.Mesh(merge(fur),VMAT);fm.castShadow=fm.receiveShadow=true;S.add(fm);
  // pictures
  const port=tex(1536,614,harbour),bg=new T.Mesh(new T.PlaneGeometry(22,8.8),new T.MeshBasicMaterial({map:port}));bg.position.set(W+6,1.15,-3.2);bg.rotation.y=-Math.PI/2+.12;S.add(bg);
  const sho=['友だち','元気','海','希望','笑顔','夢'];
  S.add(plane(5.5,1.12,tex(1100,224,(g,w,h)=>{sho.forEach((t,i)=>{const x=i*w/6+14;g.fillStyle='#fffdf7';g.fillRect(x,6,150,206);g.strokeStyle='#d9cfbd';g.strokeRect(x,6,150,206);g.fillStyle='#1c1c22';g.textAlign='center';g.textBaseline='middle';const n=[...t].length;g.font=`900 ${n==1?120:n==2?88:64}px ${JP}`;[...t].forEach((c,j)=>g.fillText(c,x+75,109+(j-(n-1)/2)*(n==2?96:66)))})}),-.75,2.05,B+.02));
  S.add(plane(1.5,1.12,tex(420,314,(g,w,h)=>{g.fillStyle='#3f8f62';g.fillRect(0,0,w,h);g.fillStyle='#fff6da';g.font=`900 44px ${JP}`;g.textAlign='center';g.fillText('ENGLISH',w/2,58);const c=['#ffd23f','#ff8fb1','#5cc7e8','#ff9a2e','#a5d64c','#c9a8ff'];'ABCDEF'.split('').forEach((l,i)=>{const x=40+(i%3)*120,y=84+(i/3|0)*108;g.fillStyle=c[i];g.beginPath();g.roundRect(x,y,100,92,14);g.fill();g.fillStyle='#fff';g.font='70px Pook,sans-serif';g.fillText(l,x+50,y+70)})}),3.05,2.05,B+.02));
  const boardC=document.createElement('canvas');boardC.width=1280;boardC.height=360;const boardT=new T.CanvasTexture(boardC);boardT.colorSpace=T.SRGBColorSpace;boardT.anisotropy=4;
  S.add(plane(4.98,1.4,boardT,0,1.74,F-.095,Math.PI));
  function board(a,b,extra){const g=boardC.getContext('2d'),w=1280,h=360;g.fillStyle='#2d6f56';g.fillRect(0,0,w,h);g.globalAlpha=.07;g.fillStyle='#fff';for(let i=0;i<9;i++){g.beginPath();g.ellipse((i*397)%w,(i*173)%h,190,26,-.2,0,7);g.fill()}g.globalAlpha=1;
    g.fillStyle='#fffdf2';g.textAlign='center';g.font='96px Pook,sans-serif';let z=96;while(g.measureText(a).width>820&&z>40)g.font=(z-=4)+'px Pook,sans-serif';g.fillText(a,w/2,165);g.font=`700 44px ${JP}`;g.fillStyle='#ffe37a';g.fillText(b||'',w/2,250);
    g.fillStyle='#ff9db4';g.font=`700 30px ${JP}`;g.textAlign='right';g.fillText(`日直　${duty[0].n}・${duty[1].n}`,w-34,330);boardT.needsUpdate=true}
  board('Hello!','');
  // chalk doodles that can be rubbed off: returns a wipe(x,y) that says how much is clean (0-1)
  function doodles(){const clean=document.createElement('canvas');clean.width=1280;clean.height=360;board('','');const cx=clean.getContext('2d');cx.drawImage(boardC,0,0);const g=boardC.getContext('2d');g.lineCap='round';g.lineJoin='round';
    const ink=['#fffdf2','#ffe37a','#ff9db4','#a9e4ff'],P=(c,w,f)=>{g.strokeStyle=ink[c];g.fillStyle=ink[c];g.lineWidth=w;g.beginPath();f();g.stroke()},A=(x,y,r,a=0,b=7)=>{g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.arc(x,y,r,a,b)};
    P(0,7,()=>{A(170,170,78);A(145,152,5);A(196,152,5);A(170,176,30,.3,2.84);g.moveTo(104,130);g.lineTo(98,62);g.lineTo(146,98);g.moveTo(236,130);g.lineTo(242,62);g.lineTo(194,98);g.moveTo(60,176);g.lineTo(104,184);g.moveTo(280,176);g.lineTo(236,184)});
    P(1,8,()=>{A(1110,120,52);for(let i=0;i<10;i++){const a=i*.628;g.moveTo(1110+Math.cos(a)*68,120+Math.sin(a)*68);g.lineTo(1110+Math.cos(a)*92,120+Math.sin(a)*92)}});
    g.save();g.translate(-20,-64);P(3,7,()=>{g.moveTo(960,300);g.quadraticCurveTo(1010,250,1070,300);g.quadraticCurveTo(1010,345,960,300);g.lineTo(925,272);g.lineTo(925,328);g.lineTo(960,300);A(1044,294,4)});g.restore();
    P(2,7,()=>{for(let i=0;i<5;i++){const a=i*1.257-1.57,b=a+.628;A(380+Math.cos(a)*26,292+Math.sin(a)*26,20)}A(380,292,9)});
    g.textAlign='center';g.fillStyle=ink[0];g.font='92px Pook,sans-serif';g.fillText('Good morning!',640,132);g.fillStyle=ink[1];g.font="700 54px 'Zen Maru'";g.fillText('7 × 8 ＝ 56',640,226);g.fillStyle=ink[2];g.fillText('らくがき だいすき',680,318);boardT.needsUpdate=true;
    const n=new Uint8Array(32*9);let done=0;
    return(x,y)=>{g.save();g.beginPath();g.ellipse(x,y,84,58,0,0,7);g.clip();g.drawImage(clean,0,0);g.restore();boardT.needsUpdate=true;for(let i=0;i<32;i++)for(let j=0;j<9;j++)if(!n[j*32+i]&&((i*40+20-x)/92)**2+((j*40+20-y)/66)**2<1){n[j*32+i]=1;done++}return done/n.length}}
  const ray=new T.Raycaster(),bpl=new T.Plane(new T.Vector3(0,0,1),-(F-.095)),bhit=new T.Vector3();
  const boardXY=(px,py)=>{ray.setFromCamera({x:px/innerWidth*2-1,y:1-py/innerHeight*2},cam);if(!ray.ray.intersectPlane(bpl,bhit))return null;return[(.5-bhit.x/4.98)*1280,(.5-(bhit.y-1.74)/1.4)*360]};
  const students=roster(cls).map((s,i)=>{const c=makeChar(s);c.i=i;c.home=seats[i];c.g.position.set(seats[i][0],0,seats[i][1]);S.add(c.g);return c});
  const teachers=TEACHERS.map((s,i)=>{const c=makeChar(s);c.g.rotation.y=Math.PI;c.g.visible=false;S.add(c.g);return c});
  // parents and the principal, for open class days
  let guests=null,stage=false,scale=1;
  function parents(on){if(on&&!guests){guests=[...PARENTS.map((p,i)=>{const c=makeChar(p);c.g.position.set(-3+i*1.2,0,-4.25);return c}),makeChar(PRINCIPAL)];guests[6].g.position.set(-3.75,0,-2.2);guests[6].g.rotation.y=.55;guests.forEach(c=>S.add(c.g))}
    (guests||[]).forEach(c=>{c.g.visible=on;c.setPose('stand');c.face('normal')});R.shadowMap.needsUpdate=true;return guests}
  // the sports ground, a long way from the school building; made the first time it is needed
  let ground=null,marks=[];const emo={};
  function field(on){if(on&&!ground){const l=[],X=66;l.push(paint(new T.BoxGeometry(60,.1,26),'#8ccf6e',X,-.06,-2),paint(new T.BoxGeometry(60,.1,3.1),'#dfa06a',X,-.04,.35));for(const z of[-1.15,-.0-.0+.33,1.85])l.push(paint(new T.BoxGeometry(60,.012,.06),'#ffffff',X,.016,z));
      l.push(paint(rbox(26,4.6,2,.05),'#fff3dc',X+1,2.3,-9.5),paint(rbox(26.6,.4,2.6,.05),'#c9624b',X+1,4.75,-9.5));for(let i=0;i<12;i++)for(const y of[1.3,3.3])l.push(paint(rbox(1.5,1.1,.1,.03),'#9ed8f2',X-11+i*2.15,y,-8.46));
      for(let i=0;i<8;i++){const x=X-14+i*4.2;l.push(paint(new T.CylinderGeometry(.14,.18,1.2,8),'#8a5a34',x,.6,-6.4),paint(new T.SphereGeometry(.95,12,9),'#4fae5a',x,1.9,-6.4),paint(new T.SphereGeometry(.65,10,8),'#5fbf66',x+.5,2.4,-6.2))}
      const c=['#e2473c','#ffd23f','#3a86d8','#2f9e6e','#ffffff','#ff9a2e'];for(let i=0;i<60;i++)l.push(paint(rbox(.34,.24,.02,.005),c[i%6],X-15+i*.5,3.0-Math.abs(Math.sin(i*.31))*.4,-3.6));for(let i=0;i<7;i++)l.push(paint(new T.CylinderGeometry(.04,.04,3.1,8),'#f4f4ef',X-15+i*5.05,1.55,-3.6));
      ground=new T.Mesh(merge(l),VMAT);S.add(ground)}if(ground)ground.visible=on;if(!on)props([])}
  function props(l){marks.forEach(m=>S.remove(m));marks=l.map(([e,x])=>{const m=emo[e]||(emo[e]=new T.SpriteMaterial({map:tex(128,128,g=>{g.font='96px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,64,70)})}));const p=new T.Sprite(m);p.scale.setScalar(.95);p.position.set(x+.15,.5,1.05);S.add(p);return p})}
  const track=x=>{hideFor=[];cur.p.set(x,1.75,6.1);cur.l.set(x,1.0,0);to.p.copy(cur.p);to.l.copy(cur.l);k=1};
  // the newest drawings go up between the two doors
  let pins=[];function pin(l){pins.forEach(m=>{S.remove(m);m.material.map.dispose();m.geometry.dispose()});pins=l.map((c,i)=>{const t=tex(512,358,(g,w,h)=>g.drawImage(c,0,0,w,h)),m=plane(1.12,.784,t,-W+.05,1.95+(i%2?.06:-.04),1.75-i*1.28,Math.PI/2);m.rotation.z=(i%2?1:-1)*.03;S.add(m);return m})}
  const hunt=on=>decorate('hunt',on);
  const SPOTS={box_in:V(-1.6,.5,2.1),box_by:V(-.82,.16,2.2),chair_on:V(0,.7,2.15),chair_under:V(0,.24,2.2),chair_by:V(.66,.16,2.2),table_on:V(1.6,.8,2.1),table_under:V(1.6,.28,2.2),table_by:V(2.5,.16,2.1),window:V(4.1,1.3,.1),door:V(-4.1,.5,-3.6),fish:V(1.7,1.3,-4.8)};
  const project=p=>{const v=p.clone().project(cam);return{x:(v.x*.5+.5)*innerWidth,y:(.5-v.y*.5)*innerHeight}};
  // buy a decoration / wear an outfit
  const deco={};const decorate=(id,on)=>{if(on&&!deco[id])S.add(deco[id]=decor(id));if(deco[id])deco[id].visible=on;R.shadowMap.needsUpdate=true};
  function dress(i,id){const o=OUTFITS.find(o=>o.id===id),old=teachers[i];const c=makeChar({...TEACHERS[i],...(o?{hat:o.id,top:o.top,tie:o.tie}:{})});c.g.rotation.y=Math.PI;c.g.visible=old.g.visible;c.g.position.copy(old.g.position);S.remove(old.g);S.add(c.g);teachers[i]=c;return c}
  // each grade has its own light, wall colour and slightly taller students
  function setGrade(g){const k=[['#ffffff','#ffffff','#ffe9c4'],['#eefbe6','#fff8e0','#fff0c8'],['#e6f1ff','#ffffff','#fff4dc'],['#ffe9e0','#ffd2ae','#ffcf9a']][g-3]||[];SMAT.color.set(k[0]);bg.material.color.set(k[1]);sun.color.set(k[2]);scale=[.93,.97,1.01,1.05][g-3];students.forEach(c=>c.g.scale.setScalar(scale))}
  const hall=buildHall(S,{tex,plane,harbour:port}),shades=students.map(()=>{const h=hall.shadow();h.visible=false;return h});
  // camera
  const cur={p:V(0,2.25,4.7),l:V(0,.95,-1.6)},from={p:V(0,0,0),l:V(0,0,0)},to={p:cur.p.clone(),l:cur.l.clone()};let k=1,dur=1,hideFor=[];
  function look(p,l,d=.8){from.p.copy(cur.p);from.l.copy(cur.l);to.p.copy(p);to.l.copy(l);k=0;dur=d;if(!d){k=1;cur.p.copy(p);cur.l.copy(l)}}
  const wide=()=>1;
  const views={
    cls:d=>{hideFor=[];look(V(0,2.35,4.75+(wide()-1)*2),V(0,.86,-1.7),d)},
    student:(c,d)=>{const[x,z]=[c.g.position.x,c.g.position.z];hideFor=students.filter(o=>Math.abs(o.g.position.x-x)<.5&&o.g.position.z>z+.5);look(V(x*.93,1.5,z+2.2),V(x,1.17,z),d)},
    gift:(c,d)=>{const[x,z]=[c.g.position.x,c.g.position.z];hideFor=students.filter(o=>Math.abs(o.g.position.x-x)<1&&o.g.position.z>z+.5||o!==c&&o.g.position.x>x&&Math.abs(o.g.position.z-z)<.5);look(V(x+.62,1.68,z+1.95),V(x+.42,1.03,z),d)},
    hunt:d=>look(V(0,2.0,5.3),V(0,.78,.6),d),
    deskLow:d=>{hideFor=[];look(V(.95,1.62,4.35),V(.95,.62,1.5),d)},
    desk:d=>{hideFor=[];look(V(.95,1.62,4.35),V(.95,1.02,1.5),d)},
    lineup:d=>{hideFor=[];look(V(0,1.55,5.05),V(0,1.08,2),d)},
    hall:d=>{hideFor=[];look(V(HX+.15,1.45,2.75),V(HX,1.12,-2),d)},
    hallLow:d=>{hideFor=[];look(V(HX+.1,1.5,2.75),V(HX,.86,-1.2),d)},
    wall:d=>look(V(0,1.72,2.05),V(0,1.66,5.3),d),
    stage:d=>{hideFor=[];look(V(0,1.95,-.9),V(0,1.3,5),d)},
    shopT:d=>look(V(-.85,1.75,1.1),V(-.85,1.42,5),d),
    shopD:d=>{hideFor=[];look(V(.3,2.45,5.0),V(-2.7,.95,-3),d)},
    front:d=>look(V(0,1.75,.15-(wide()-1)*2.4),V(0,1.32,5),d),
    result:d=>look(V(-.05,1.62,1.65-(wide()-1)*1.6),V(-1.25,1.3,5),d)};
  let W0=0,H0=0,q=1;
  function size(){const w=innerWidth,h=innerHeight;if(w===W0&&h===H0)return;W0=w;H0=h;R.setPixelRatio(Math.min(devicePixelRatio||1,1.5)*q);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<1.9?Math.min(80,2*Math.atan(Math.tan(23*Math.PI/180)*1.9/cam.aspect)*180/Math.PI):46;cam.updateProjectionMatrix()}
  const quality=v=>{q=v;W0=0;size()};
  const v3=V(0,0,0);
  const headPos=(c,dy=.42)=>{c.head.getWorldPosition(v3);v3.y+=dy;v3.project(cam);return{x:(v3.x*.5+.5)*innerWidth,y:(-v3.y*.5+.5)*innerHeight}};
  function frame(t,dt,dry){size();if(k<1){k=Math.min(1,k+dt/dur);const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;cur.p.lerpVectors(from.p,to.p,e);cur.l.lerpVectors(from.l,to.l,e)}
    cam.position.copy(cur.p);cam.lookAt(cur.l);const front=cur.l.z>3&&cur.l.x>-20&&!stage;
    for(const c of students){c.g.visible=!front&&!hideFor.includes(c);if(c.g.visible)c.update(t,dt)}students.forEach((c,i)=>{const h=shades[i],on=Math.abs(c.g.position.x)>20;h.visible=on;if(on)h.position.set(c.g.position.x,.02,c.g.position.z)});for(const c of teachers)if(c.g.visible)c.update(t,dt);if(guests&&guests[0].g.visible&&!front)for(const c of guests)c.update(t,dt);cam.updateMatrixWorld();if(!dry)R.render(S,cam)}
  // graduation day has passed: twelve new students take the seats
  function newClass(n){duty=roster(n);duty.forEach((s,i)=>{const o=students[i];S.remove(o.g);o.g.traverse(m=>m.geometry&&m.geometry.dispose&&m.geometry!==faceGeo&&m.geometry.dispose());const c=makeChar(s);c.i=i;c.home=seats[i];c.g.position.set(seats[i][0],0,seats[i][1]);c.g.scale.setScalar(scale);S.add(c.g);students[i]=c});for(const k in photos)delete photos[k];hideFor=[];R.shadowMap.needsUpdate=true}
  // a little photo of one student, for thank-you cards
  const photos={};function photo(i){if(photos[i])return photos[i];const c=students[i],m=c.mood,p=c.pose,vis=students.map(o=>o.g.visible),pos=c.g.position.clone(),A=cam.aspect;students.forEach(o=>o.g.visible=o===c);if(guests)guests.forEach(o=>o.g.visible=false);
    c.g.position.set(c.home[0],0,c.home[1]);c.setPose('stand');c.face('happy');c.head.rotation.set(0,.12,.06);const y=1.18*scale;cam.position.set(c.home[0]+.1,y+.12,c.home[1]+1.25);cam.lookAt(c.home[0],y,c.home[1]);cam.updateMatrixWorld();R.render(S,cam);
    const e=document.createElement('canvas');e.width=e.height=220;const w=R.domElement.width,h=R.domElement.height,s=Math.min(w,h);e.getContext('2d').drawImage(R.domElement,(w-s)/2,(h-s)/2,s,s,0,0,220,220);students.forEach((o,k)=>o.g.visible=vis[k]);c.setPose(p);c.face(m);c.g.position.copy(pos);return photos[i]=e.toDataURL('image/jpeg',.85)}
  R.shadowMap.needsUpdate=true;
  return{newClass,pin,field,props,track,hunt,SPOTS,project,parents,decorate,dress,setGrade,photo,setStage:v=>{stage=v},R,S,cam,students,teachers,views,frame,headPos,hide:l=>{hideFor=l},board,doodles,boardXY,quality,shadows:v=>{R.shadowMap.enabled=v;sun.castShadow=v;S.traverse(o=>{if(o.material)o.material.needsUpdate=true})},tdesk};
}
