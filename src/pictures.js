// Students remember what the teacher tells them, and draw a picture about it on a later day.
import {artist,THINGS} from './crayon.js';
import {FACTS,fact,own} from './facts.js';
import {roster,TEACHERS} from './students.js';
// which drawing goes with which answer, in the order of the lists in facts.js
const DRAW={food:'pudding pizza sushi egg ramen ice burger pasta chicken curry cake steak',sport:'waves shuttle soccer tennis baseball basket volley pong',animal:'rabbit cat lion dog horse dolphin bear bird elephant koala penguin',subject:'music science shoe pan math paint globe abc',
 can:'waves piano unicycle pan shoe dance guitar mic paint jump',place:'pizza city lion koala tower palm panda pyramid elephant',treasure:'bear telescope soccer dog glove camera guitar ring cat book mic watch',dream:'cake rocket doctor dog baseball dolphin guitar bouquet pan dino mic board'};
const COLOR=['#ff8fb1','#8d5bd0','#4fb04a','#ff9a2e','#3a86d8','#f5c21d','#e2473c'];
// what the student writes, says when they remember, and the answer to that (yes / wrong yes / no)
const SAY={bed:['You go to bed at {w}!','You go to bed at {w}, right?','do'],birthday:['Your birthday is {w}!','Your birthday is {w}, right?','it is'],can:['You can {w}!','You can {w}, right?','can'],place:['Let\'s go to {w}!','You want to go to {w}, right?','do'],treasure:['Your treasure is your {w}!','Your treasure is your {w}, right?','it is'],dream:['You want to be {w}!','You want to be {w}, right?','do']},LIKE=['You like {w}!','You like {w}, right?','do'];
const say=(k,v,i)=>(SAY[k]||LIKE)[i].replace('{w}',fact(k).all[v][1]);
export const recall=(k,v)=>{const a=(SAY[k]||LIKE)[2];return{q:say(k,v,1),yes:a==='it is'?'Yes, it is!':a==='can'?'Yes, I can!':'Yes, I do!',bad:a==='do'?'Yes, I am!':'Yes, I do!',no:a==='it is'?"No, it isn't.":a==='can'?"No, I can't.":"No, I don't."}};
const THANKS=['Thank you, Sensei!','English is fun!','You are a great teacher!','I like your class!','Thank you for teaching me!'];
const cache={},look=(s,adult)=>({hair:s.hair,style:s.style,skin:s.skin,top:s.top,leg:s.leg||'#3f5fa8',tie:adult&&s.tie,glasses:s.glasses,cap:s.capc,adult});
export const keyOf=a=>[a.k,a.v,a.by,a.t,a.c||0].join('-');
// a = {k: topic, v: which answer, by: student, t: teacher}. k = 'class' is the picture from everybody.
export function picture(a){
  const id=keyOf(a);if(cache[id])return cache[id];const cv=document.createElement('canvas'),all=a.k==='class',ti=FACTS.findIndex(f=>f.k===a.k),seed=all?5:ti*13+a.v*5+a.by*3+1,A=artist(cv,seed,roster(a.c||0)[a.by].p),T=look(TEACHERS[a.t],true);
  if(all){A.sky();A.ground();roster(a.c||0).forEach((s,i)=>{const k=i%6;A.person(100+k*140+(i>5?0:-34)+(k>2?34:0)*(i>5?0:1),i>5?560:452,i>5?.92:.8,{...look(s),arm:i%3})});A.person(450,500,1.14,{...T,arm:2});A.text('We love English!',450,190,66,'#e2473c',true,760);A.text('Thank you, Sensei!   From everyone',450,618,38,'#3a5bb0',true,840);return cache[id]=A.done()}
  const S=roster(a.c||0)[a.by],night=a.k==='bed',o=[[190,455,715],[715,455,190],[330,700,150]][seed%3],mir=seed%2?-1:1;A.sky(night);A.ground(night);
  const big=seed%3===2?2.35:2.15,m=A.box(o[1],374,big),f=fact(a.k),w=f.all[a.v];
  if(a.k==='color')THINGS.crayon(m,COLOR[a.v]);else if(a.k==='day')THINGS.calendar(m,w[1].slice(0,3));else if(night)THINGS.clock(m,w[1]);else if(a.k==='birthday')THINGS.candles(m);else THINGS[DRAW[a.k].split(' ')[a.v]](m);
  if(a.k==='color')T.top=COLOR[a.v];A.person(o[0],562,1.42,{...T,arm:1+(seed%2)});A.person(o[2],560,1.36,{...look(S),arm:seed%4===1?1:2});
  A.heart((o[0]+o[2])/2+(seed%3===2?0:mir*150),seed%3===2?330:285,1.15);const c=['#e2473c','#3a5bb0','#8d5bd0','#2f8f4e','#d9632a'];A.text(say(a.k,a.v,0),450,200,64,night?'#3a5bb0':c[seed%5],true,800);
  A.text(`${THANKS[(a.by*7+ti*3+a.v*2)%5]}   ${S.n}`,450,616,40,c[(seed+2)%5],true,840);return cache[id]=A.done();
}
// ---------- postcards from students who have gone on to junior high school ----------
const NEWS=[
 {ja:'部活も 英語も がんばって いるよ',d:s=>DRAW.sport.split(' ')[at('sport',s)],t:s=>["I'm a junior high","school student now!",`I'm on the ${own(fact('sport'),s)[1]}`,'team. I like English!']},
 {ja:'まい日 英語を 勉強して いるよ',d:()=>'abc',t:()=>['Junior high school is fun!','I study English every day.','My favorite subject','is English!']},
 {ja:'英語の テストで 100点！',d:()=>'test',t:()=>['I had an English test.','I got 100 points!','You are a great teacher.','Thank you!']},
 {ja:'ゆめの ために がんばって いるよ',d:s=>DRAW.dream.split(' ')[at('dream',s)],t:s=>['I like junior high school.','I want to be',`${own(fact('dream'),s)[1]}.`,'I study English hard!']},
 {ja:'英語で 友だちが できたよ',d:()=>'friends',t:()=>['I have a new friend','from Australia.','We talk in English.','It is fun!']},
 {ja:'行きたかった ところへ 行ったよ',d:s=>DRAW.place.split(' ')[at('place',s)],t:s=>[`I went to ${own(fact('place'),s)[1]}!`,'I enjoyed the food.','I talked in English.','It was great!']},
 {ja:'英語の 歌を 歌って いるよ',d:()=>'mic',t:()=>["I'm in the music club.",'I sing English songs.','I remember your class.','I had fun!']},
 {ja:'英語の 本を 読んで いるよ',d:()=>'book',t:()=>["How are you? I'm great!",'I can read English books.','I like English.','Thank you, Sensei!']}];
const at=(k,s)=>fact(k).all.indexOf(own(fact(k),s));
export function postcard(a){ // {c: class, by: student, m: message}
  const id='p'+[a.c,a.by,a.m].join('-');if(cache[id])return cache[id];const cv=document.createElement('canvas'),s=roster(a.c)[a.by],N=NEWS[a.m],A=artist(cv,a.c*97+a.by*7+a.m+3,1),d=N.d(s),L=look(s);
  const uni={...L,top:'#34466f',leg:'#3a3f55',tie:'#d8344a',cap:null};A.line([392,34,392,596],'#c9b99a',4);A.ground(false,392);
  if(d==='friends'){A.person(118,560,1.42,{...uni,arm:2});A.person(280,560,1.42,{hair:'#c98a3a',style:'curly',skin:'#f7cfa8',top:'#34466f',leg:'#3a3f55',tie:'#d8344a',arm:2});A.heart(200,250,1.5)}
  else{A.person(108,562,1.5,{...uni,arm:1});const m=A.box(280,330,1.75);if(d==='test'){m.p([-42,-50,42,-50,42,50,-42,50],null);A.text('100',280,325,54,'#e2473c',true);m.l([-26,14,26,12],'#e2473c');m.l([-26,20,26,19],'#e2473c');A.star(335,215,1)}else THINGS[d](m)}
  A.star(70,80,1);A.star(330,90,.8,'#8fd0f0');const st=A.box(815,88,1);st.p([-46,-54,46,-54,46,54,-46,54],null,'#3a86d8');A.flower(815,118,1.1,'#ff8fb1');for(const r of[34,44])st.arc(-52,44,r,0,6.6,'#a9b4bf',.6);
  A.text('Dear Sensei,',416,112,46,'#3a5bb0',false,262);N.t(s).forEach((t,i)=>A.text(t,420,232+i*74,44,'#4a3b3f',false,450));A.text('From '+s.n,600,572,48,'#e2473c',false,270);return cache[id]=A.done();
}
export function makeArt(h){
  const {el,fx,once,wait,sfx,babble,clear,seat,burst,follow,fit,save,store,shuffle}=h,W=()=>h.W;
  const url=(a,w=900)=>{const c=a.m===undefined?picture(a):postcard(a);if(w===900)return c.toDataURL('image/jpeg',.88);const s=document.createElement('canvas');s.width=w;s.height=w*.7;s.getContext('2d').drawImage(c,0,0,s.width,s.height);return s.toDataURL('image/jpeg',.85)};
  // the player's own answers. A new answer can lead to a new picture.
  const tell=(f,x,c)=>{const v=f.all.indexOf(x),old=save.me[f.k];save.me[f.k]={v,by:c.i,d:save.done,got:old&&old.v===v?old.got:0};store.set(save)};
  const open=g=>FACTS.filter(f=>f.g<=Math.max(3,g)&&!save.me[f.k]);
  const memory=()=>shuffle(Object.keys(save.me).filter(k=>save.me[k].d<save.done))[0];
  const pin=()=>W().pin(save.art.slice(-4).map(picture));
  // before the first lesson of a later day
  async function deliver(){
    const k=Object.keys(save.me).filter(k=>!save.me[k].got&&save.me[k].d<save.done).sort((a,b)=>save.me[a].d-save.me[b].d)[0];if(!k)return;const e=save.me[k],w=W(),c=w.students[e.by],a={k,v:e.v,by:e.by,t:save.teacher,c:save.cls};
    clear();seat();w.tdesk.visible=true;c.setPose('wave');c.face('happy');w.views.gift(c,.7);await wait(550);let b=el('bubble en','Good morning, Sensei!');follow(b,c,.36,5.6);babble('good morning sensei',c.s.pit);picture(a);await wait(1300);b.innerHTML='This is for you!';c.setPose('offer');c.hop=1;babble('this is for you',c.s.pit);await wait(1200);
    e.got=1;save.art.push(a);store.set(save);await show(a,true);b.innerHTML="You're welcome!";c.setPose('cheer');c.face('happy');c.hop=1;w.students.forEach(s=>s!==c&&s.face('happy'));babble("you're welcome",c.s.pit);pin();const t=el('tip','きょうしつの かべに かざったよ！');await wait(1700);b.remove();t.remove();
  }
  // twice a year somebody from the last class writes to their old teacher
  async function mail(){
    const c=save.cls-1;if(c<0)return false;const sent=save.post.filter(p=>p.c===c),who=shuffle([...Array(12).keys()].filter(i=>!sent.some(p=>p.by===i)))[0],m=[0,...shuffle([1,2,3,4,5,6,7])].find(m=>!sent.some(p=>p.m===m));if(who===undefined||m===undefined)return false;
    const a={c,by:who,m},s=roster(c)[who];clear();seat();W().views.cls(.5);const e=el('intro',`<small>📮 ゆうびん</small><h2>はがきが とどいたよ！</h2><p>中学生に なった <b class="en" style="font-size:1.9rem">${s.n}</b> さんから</p>`);sfx.bell2();await once([el('big','読む',e,'button')]);sfx.paper();
    save.post.push(a);store.set(save);e.remove();await show(a,true);return true;
  }
  async function show(a,fresh){
    if(a.m!==undefined){const s=el('over'),p=el('drawing post',`<img alt="" src="${url(a)}"><p>${NEWS[a.m].ja}</p>`,s);if(fresh){burst(['📮','💛','✨'],innerWidth/2,innerHeight/2,18);babble('dear sensei how are you',1);await wait(700)}await once([el('big',fresh?'たいせつに しまう':'とじる',s,'button')]);sfx.tap();s.remove();return}
    const s=el('over'),p=el('drawing',`<img alt="${a.k==='class'?'We love English!':say(a.k,a.v,0)}" src="${url(a)}">`,s);if(fresh){sfx.paper();setTimeout(()=>sfx.fan(),350);burst(['💛','🖍️','✨'],innerWidth/2,innerHeight/2,20)}
    if(fresh){const r=el('reply art','',s);await wait(900);const ts=['Thank you!',"It's beautiful!",'I love it!'],i=await once(ts.map(t=>el('card',t,r,'button')));babble(ts[i],.8);sfx.good();burst(['💖','💛'],innerWidth/2,innerHeight/2,16)}
    else{await once([el('big','とじる',s,'button')]);sfx.tap()}s.remove();
  }
  return{mail,tell,open,memory,deliver,show,pin,url,picture};
}
