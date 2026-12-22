import {build,V} from './scene.js';
import {GRADES,DAYS,EVENTS,parse,plain,fixed,named} from './data.js';
import {DECOR,OUTFITS} from './decor.js';
import {makeExtras} from './extras.js';
import {makeStickers} from './stickers.js';
import {kind} from './habits.js';
import {makeEvents} from './events.js';
import {makeArt} from './pictures.js';
import {makeClass} from './klass.js';
import {makeJobs} from './jobs.js';
import {unlock,setMute,sfx,babble,music} from './audio.js';
const $=s=>document.querySelector(s),ui=$('#ui'),fx=$('#fx');
const ADDR=location.search+location.hash,TEACH=/teacher/.test(ADDR),OPEN=TEACH||/open/.test(ADDR);
let J,EX,SK,KL,EV,ART,W,sess=0,followers=[],slow=false,cam3=null;
const store={get(){try{return JSON.parse(localStorage.getItem('eigo-sensei-sim'))||{}}catch{return{}}},set(o){try{localStorage.setItem('eigo-sensei-sim',JSON.stringify(o))}catch{}}};
const save=Object.assign({teacher:0,yen:0,stars:{},plays:{},mute:false,visits:{},cards:{},own:[],off:[],outfit:'',taught:0,ended:false,seals:{},book:{},habit:{},facts:{},me:{},art:[],done:0,cls:0,post:[],ev:{}},store.get());
for(const k of['stars','plays'])for(const[a,b]of[['lt1-5','g3-5'],['nh5-3','g5-3']])if(save[k][a]!==undefined){save[k][b]=save[k][a];delete save[k][a]} // saves from the first sample
const el=(cls,html='',p=ui,tag='div')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;p.appendChild(e);return e};
const never=new Promise(()=>{});
const live=(p)=>{const s=sess;return p.then(v=>s===sess?v:never)};
const wait=ms=>live(new Promise(r=>setTimeout(r,ms*(window.__fast||1))));
const shuffle=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n);
const O='<svg class="m" viewBox="0 0 100 100"><path d="M55 12C22 10 8 40 16 64s44 32 62 10 12-60-28-60"/></svg>',X='<svg class="m" viewBox="0 0 100 100"><path d="M18 18L82 82"/><path d="M82 18L18 82"/></svg>';
const FLOWER=(()=>{let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4-.4,b=a+Math.PI/4,r=66,c=112,p=(q,m)=>(100+Math.cos(q)*m).toFixed(1)+' '+(100+Math.sin(q)*m).toFixed(1);d+=(i?'':'M'+p(a,r))+`C${p(a+.05,c)} ${p(b-.05,c)} ${p(b,r)}`}
  let s='M100 100';for(let i=1;i<=58;i++){const a=i*.33,r=i*.86;s+=`L${(100+Math.cos(a)*r).toFixed(1)} ${(100+Math.sin(a)*r).toFixed(1)}`}
  return`<svg viewBox="-14 -14 228 228" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/><path d="${s}"/></svg>`})();
const fit=(e,max=.9)=>{const w=e.scrollWidth,m=innerWidth*max;if(w>m)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*m/w+'px';return e};
const follow=(e,c,dy,minY=0)=>{followers.push({e,c,dy,minY});place(followers.at(-1))};
const rem=()=>parseFloat(getComputedStyle(document.documentElement).fontSize);
function place(f){const p=W.headPos(f.c,f.dy);if(f.e.classList.contains('bubble')){const h=f.e.offsetWidth/2+8;p.x=Math.max(h,Math.min(innerWidth-h,p.x))}f.e.style.left=p.x+'px';f.e.style.top=Math.max(p.y,f.minY*rem())+'px'}
function clear(){ui.innerHTML='';followers=[]}
const once=(els,type='click')=>live(new Promise(r=>els.forEach((e,i)=>e.addEventListener(type,()=>r(i)))));
const cheer=()=>{if(run?.D.visit)EX.clap()};
function burst(em,x=innerWidth/2,y=innerHeight/2,n=16){for(let i=0;i<n;i++){const e=el('fly',em[i%em.length],fx);e.style.left=x+'px';e.style.top=y+'px';const a=Math.random()*6.28,d=(120+Math.random()*260);e.style.setProperty('--x',Math.cos(a)*d+'px');e.style.setProperty('--y',Math.sin(a)*d-80+'px');e.style.setProperty('--r',(Math.random()*500-250)+'deg');setTimeout(()=>e.remove(),1300)}}
const seat=()=>W.students.forEach(c=>{c.g.position.set(c.home[0],0,c.home[1]);c.g.rotation.y=0;c.setPose('sit');c.face('normal')});
const others=(me,m,hop)=>W.students.forEach(c=>{if(c!==me){c.face(m);if(hop)c.hop=.6+Math.random()*.4}});

// ---------- title / menus ----------
async function title(){
  clear();EV.dress(null);W.field(false);W.hunt(false);W.hide([]);seat();music(false);W.parents(false);W.setStage(false);W.setGrade(EX.now());W.teachers.forEach(t=>t.g.visible=false);W.views.cls(1);
  W.students.forEach((c,i)=>{if(i%3==1){c.setPose('raise');c.face('happy')}});
  el('logo','<h1>Eigo <i>Sensei</i> Simulator</h1><p>きょうから きみが 英語の <ruby>先生<rt>せんせい</rt></ruby>！</p>');
  await once([el('big start',Object.keys(save.stars).length?'つづきから':'はじめる',ui,'button')]);unlock();sfx.bell();
  if(store.get().teacher===undefined)await choose();menu();
}
async function choose(){
  clear();W.teachers.forEach((t,k)=>W.dress(k,''));W.board('Who are you?','きみは どの 先生？');W.views.front(.01);
  const sx=i=>(i-1.5)*-1.05;
  W.teachers.forEach((t,i)=>{t.g.visible=true;t.g.position.set(sx(i),.14,3.95);t.setPose('stand');t.face('normal')});W.tdesk.visible=false;
  el('head','<ruby>先生<rt>せんせい</rt></ruby>を えらぼう');W.frame(0,.05);
  const bs=W.teachers.map((t,i)=>{const b=el('pick','<span>えらぶ</span>',ui,'button');b.style.left=W.headPos(t,0).x+'px';b.setAttribute('aria-label','先生'+(i+1));return b});
  W.teachers.forEach((t,k)=>0);const i=await once(bs);save.teacher=i;store.set(save);sfx.good();W.teachers[i].setPose('cheer');W.teachers[i].face('happy');bs.forEach(b=>b.remove());await wait(1100);
  W.tdesk.visible=true;W.teachers.forEach(t=>t.g.visible=false);W.teachers.forEach((t,k)=>W.dress(k,k===i?save.outfit:''));
}
const menu=()=>EX.menu();

// ---------- one school day ----------
let run;
// jobs that belong to one special day
const SPECIAL={race:'リレーで おうえんする',map:'バスで あんないする',show:'ショーの やくを きめる',treat:'おかしを くばる',gift:'プレゼントを あてる',eggs:'たまごを さがす'};
const TASKS={
  make:{ja:'テストを つくる',go:D=>J.makeTest(D)},
  ask:{ja:'みんなに しつもんする',go:D=>askTask(D)},
  pen:{ja:'テストの まるつけを する',go:D=>paperTask(D)},
  hall:{ja:'ろうかで しつもんに こたえる',go:D=>J.questionTime(D)},
  who:{ja:'なまえが ない プリントの もちぬしを さがす',go:D=>J.whoTask(D)},
  board:{ja:'こくばんに 英語の 文を かく',go:D=>J.boardTask(D)},
  chat:{ja:'みんなと 話す',go:D=>J.chat(D)},
  rest:{ja:'えんぴつけずり',go:()=>J.pencils()},
};
// Every day has Ask the Class or Red Pen. The next unit, or the same unit again, starts one step along.
const ROTA=[['ask','who','pen'],['hall','pen','make'],['ask','board','who'],['pen','make','ask'],['who','ask','board'],['make','hall','pen'],['ask','board','who'],['pen','hall','make']];
const jobs=D=>ROTA[(DAYS.indexOf(D)+(save.plays[D.id]||0))%ROTA.length].map(t=>t==='make'&&J.testable(D).length<2?'board':t);
const newRun=D=>({D,got:0,total:0,missed:[],fixed:[],spoiled:0,bonus:0});
const note=s=>{if(!run.fixed.includes(s))run.fixed.push(s)};
async function day(D){
  run=newRun(D);const T=D.tasks||(D.visit?['ask','hall','board','pen']:jobs(D));EV.dress(D.event);music(false);W.setGrade(D.grade);W.parents(!!D.visit);if(D.visit)EX.crowd();clear();seat();W.tdesk.visible=true;W.teachers.forEach(t=>t.g.visible=false);W.views.cls(.9);sfx.bell();
  const b=el('intro',`<small>${D.book}　${D.unit}</small><h2 class="${D.visit?'':'en'}">${D.title}</h2>${D.visit?'<p style="font-size:1.3rem;margin:.2rem 0">おうちの 人と 校長先生が 見に 来たよ！</p>':''}<ol>${T.map(t=>`<li>${SPECIAL[t]||TASKS[t].ja}</li>`).join('')}</ol><br>`);
  await once([el('big','じゅぎょう スタート',b,'button')]);sfx.tap();
  if(!D.visit&&!(D.no%3===0&&D.no<9&&!save.stars[D.id]&&await ART.mail()))await ART.deliver();
  for(let i=0;i<T.length;i++){if(i){if(!await comeback()&&!run.review&&!D.visit&&!D.event)await review(D);if(i===2&&!D.visit&&!D.event)await rest(D);await title2(i,T[i])}await(SPECIAL[T[i]]?EV[T[i]](D):TASKS[T[i]].go(D))}
  if(run.missed.length)await extra();const first=!save.stars[D.id];save.plays[D.id]=(save.plays[D.id]||0)+1;save.done++;await result(D);W.parents(false);await EX.after(D,first);menu();
}
async function title2(i,t){if(t==='pen')return;clear();const e=el('intro',`<small>${i+1}じかんめ</small><h2 style="margin:.4rem 0">${SPECIAL[t]||TASKS[t].ja}</h2>`);sfx.bell2();await wait(1500);e.remove()}
async function one(D,t){run=newRun(D);music(false);W.setGrade(D.grade);clear();seat();W.tdesk.visible=true;await TASKS[t].go(D);if(run.missed.length)await extra();if(run.total)await result(D,true);menu()}
// A student who was taught badly says it again before the next task: a second chance to notice.
async function comeback(){
  const m=run.missed.find(m=>!m.back);if(!m)return false;m.back=true;await tell(m);return true;
}
async function tell(m,ok){
  clear();seat();W.tdesk.visible=true;hosBadge();const c=m.c;
  if(m.q||m.pic)el('q',`<b class="en">${m.pic?m.pic+' ':''}${m.q||''}</b>`);
  c.setPose('stand');c.face('happy');W.views.student(c,.7);const s0=el('bubble','先生！ 聞いて！');follow(s0,c,.36,12.2);babble('sensei',c.s.pit);await wait(1100);s0.remove();
  c.face('talk');const said=ok?fixed(m.bad.s,m.bad.cards[0]):plain(m.bad.s),u=fit(el('bubble en',said),.82);follow(u,c,.36,12.2);await wait(babble(said,c.s.pit)+150);c.face('normal');window.__t=ok?null:m.bad;const yes=await judge(false);u.remove();
  if(m.old){run.total++;if(ok){if(yes){run.got++;sfx.good();c.face('happy');c.setPose('cheer');others(c,'happy',1);const r=fit(el('right low',`<b class="en">${said}</b><small>まえに ならった 英語、おぼえて いたね！</small>`),.8);await wait(1700);r.remove()}else{run.spoiled++;c.face('sad');sfx.bad();el('tip','あれ？　これは <b style="color:var(--ok)">あって いるよ</b>！');await wait(1900)}return}if(yes)run.missed.push({...m,old:0,back:true})}
  if(yes){c.face('happy');others(c,'confused');sfx.bad();el('tip',`${c.s.n} さんは まだ まちがえて おぼえて いるよ…`);await wait(1900);KL.slip(m.bad,c);return}
  run.got=Math.min(run.total,run.got+1);sfx.good();run.missed=run.missed.filter(x=>x!==m);hosBadge();c.face('think');const t=run.total,g=run.got;await fixIt(m.bad,c);run.total=t;run.got=g;(await chorus(m.bad,c)).remove();
}
// Once a day somebody brings back a mistake from an earlier unit. Sometimes they have remembered it correctly.
async function review(D){
  const m=KL.old(D);if(!m)return;run.review=true;clear();const e=el('intro',`<small>ふくしゅう</small><h2>${m.u.grade}年生 ${m.u.unit}</h2><p class="en" style="font-size:2rem;margin:.2rem 0 .4rem">${m.u.title}</p>`);sfx.bell2();await wait(1500);e.remove();await tell({...m,old:1},Math.random()<.3);
}
async function rest(D){
  clear();seat();W.tdesk.visible=true;W.views.cls(.7);const b=el('intro',`<small>やすみじかん</small><h2>なにを する？</h2>`),bx=el('yn','',b),i=await once([el('big talk','💬 みんなと 話す',bx,'button'),el('big','✏️ えんぴつけずり',bx,'button')]);sfx.tap();await(i?J.pencils():J.chat(D));
}
const progress=(name,n,k)=>`<span>${name}</span><span>${Array.from({length:n},(_,i)=>`<i class="${i<k?'on':''}"></i>`).join('')}</span>`;
function hosBadge(){document.querySelectorAll('.hos').forEach(e=>e.remove());if(run.missed.length)el('hos','ほしゅう：'+run.missed.length+'人')}

async function askTask(D){
  const qs=pickN(D.ask,D.visit?4:3),plan=shuffle([['R'],['W','R'],['W','W','R']]);
  if(plan[0].length>2)plan.reverse();
  let pool=shuffle(W.students);
  for(let n=0;n<qs.length;n++){
    const Q=qs[n],seq=plan[n%plan.length],rs=shuffle(Q.right),ws=shuffle(Q.wrong);clear();seat();W.views.cls(.8);
    el('prog',progress('しつもん',qs.length,n));hosBadge();
    const q=el('q',`<b class="en">${Q.q}</b><small>${Q.ja}</small>`);fit(q.firstChild,innerWidth/innerHeight<1.5?.46:.52);babble(Q.q,.8);await wait(950);
    if(pool.length<4)pool=shuffle(W.students);
    let hands=[];for(const want of[0,1,2,3]){const c=pool.find(c=>!hands.includes(c)&&!hands.some(h=>h.home[0]===c.home[0]))||pool.find(c=>!hands.includes(c));if(c)hands.push(c)}
    hands.forEach((c,i)=>setTimeout(()=>{c.setPose('raise');c.face('happy')},i*110));sfx.hands();await wait(480);
    for(let k=0;k<seq.length;k++){
      const c=await callOn(hands,n===0&&k===0);hands=hands.filter(h=>h!==c);pool=pool.filter(h=>h!==c);
      const bad=seq[k]==='W'?forKid(KL.personal(Q.q,KL.take(ws,c),c),c):null,s=bad?bad.s:named(KL.answer(Q.q,rs,c),c.s.n);
      c.setPose('stand');c.face('talk');W.views.student(c,.75);await wait(560);
      const b=fit(el('bubble en',plain(s)),.82);follow(b,c,.36,12.2);await wait(babble(s,c.s.pit)+120);c.face('normal');
      window.__t=bad;const yes=await judge(n===0&&k===0);b.remove();run.total++;
      const px=W.headPos(c,.1);
      if(!bad&&yes){run.got++;cheer();c.face('happy');c.hop=1;c.setPose('cheer');others(c,'happy',1);sfx.good();burst(['⭕','😊','✨'],px.x,px.y);const r=fit(el('right low',`<b class="en">${plain(s)}</b>`),.8);await wait(1500);r.remove();break}
      if(!bad&&!yes){run.spoiled++;c.face('sad');others(c,'confused');sfx.bad();el('tip','あれ？　この こたえは <b style="color:var(--ok)">あって いるよ</b>！');const r=el('bubble en',plain(s));follow(r,c,.36,12.2);await wait(2300);break}
      if(bad&&!yes){run.got++;sfx.tap();c.face('think');const gb=el('gag',bad.gag);follow(gb,c,.4,12.4);await wait(250);sfx.pop();await fixIt(bad,c,b);gb.remove();
        const r=await chorus(bad,c);r.remove()}
      else if(bad){ // believed the teacher, so the mistake will come back
        KL.slip(bad,c);run.missed.push({c,bad,q:Q.q});c.face('happy');others(c,'confused');sfx.bad();burst(['❓'],px.x,px.y,10);hosBadge();
        el('tip',`みんな ふしぎそう… ${c.s.n} さんは まちがえて おぼえちゃった！`);await wait(2400);break}
      if(k<seq.length-1){c.setPose('sit');c.face('normal');others(null,'normal');hands.forEach(h=>{h.setPose('raise');h.face('happy')});W.views.cls(.7);sfx.hands();await wait(650)}
    }
  }
}
// Each student has a favourite kind of mistake, so players can learn who does what.
const forKid=(b,c)=>b&&{...b,s:named(b.s,c.s.n),cards:b.cards.map(x=>named(x,c.s.n))};
function callOn(hands,first){
  const as=hands.map(c=>{const a=el('arrow','',ui,'button');a.setAttribute('aria-label',c.s.n);follow(a,c,.42);return a});
  const tip=el('tip','手を あげている 人を タッチ！');if(!first)tip.classList.add('hide');
  return live(new Promise(r=>{const done=i=>{removeEventListener('pointerdown',h);as.forEach(a=>a.remove());tip.remove();sfx.tap();r(hands[i])};
    as.forEach((a,i)=>a.onclick=()=>done(i));
    const h=e=>{if(e.target.id!=='ui'&&e.target.id!=='c')return;let bi=-1,bd=95*rem()/16;hands.forEach((c,i)=>{const p=W.headPos(c,-.1),d=Math.hypot(p.x-e.clientX,p.y-e.clientY);if(d<bd){bd=d;bi=i}});if(bi>=0)done(bi)};
    addEventListener('pointerdown',h)}));
}
async function judge(first){
  const o=el('mark o',O+'<span>あっている</span>',ui,'button'),x=el('mark x',X+'<span>まちがい</span>',ui,'button');const t=first&&el('tip','しつもんに 正しく こたえているかな？');
  const i=await once([o,x]);o.remove();x.remove();t&&t.remove();return i===0;
}
// find the wrong word, then choose the right one
async function fixIt(bad,c){
  window.__t=bad;const f=el('fix','<p>おしい！ <b>どの ことば</b>が へん？</p>');const row=el('row','',f),tk=parse(bad.s);
  const ts=tk.map(t=>{const e=el('tile',t.t+t.post,row,'button');return e}),wi=tk.findIndex(t=>t.bad);let miss=0;
  for(;;){const i=await once(ts.map(t=>{const n=t.cloneNode(true);t.replaceWith(n);return n}).map((n,i)=>ts[i]=n));if(i===wi)break;miss++;sfx.bad();ts[i].classList.remove('no');void ts[i].offsetWidth;ts[i].classList.add('no');if(miss>1)ts[wi].classList.add('hint')}
  sfx.pen();ts[wi].className='tile hit';f.querySelector('p').innerHTML='正しい ことばを えらぼう';miss+=await cards(f,bad.cards);
  ts[wi].className='tile done';ts[wi].textContent=bad.cards[0]+tk[wi].post;run.total++;if(!miss){run.got++;cheer()}f.remove();return miss;
}
async function cards(p,cs,cls='cards'){
  const box=el(cls,'',p);let miss=0;const o=shuffle(cs),bs=o.map(w=>el('card',w,box,'button'));
  return live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{if(o[i]===cs[0]){sfx.good();box.remove();r(miss)}else{miss++;sfx.bad();b.classList.add('no')}})));
}
const mk=(bad)=>{const t=parse(bad.s);return t.map(x=>x.bad?`<u>${bad.cards[0]}</u>${x.post}`:x.t+x.post).join(' ')};
async function chorus(bad,c){
  const s=fixed(bad.s,bad.cards[0]);if(!run.fixed.includes(s))run.fixed.push(s);
  c.face('happy');c.hop=1;others(c,'happy',1);const r=fit(el('right low',`<b class="en">${mk(bad)}</b><small>${bad.why||'その ちょうし！'}</small>`),.8);
  sfx.good();await wait(250);[.8,1,1.25].forEach(p=>babble(s,p));const l=KL.learn(bad,c);await wait(2100);await l;return r;
}

// ---------- marking ----------
function strokes(pad,box,cb,nudge){ // draw a circle or a cross; unclear marks wipe themselves
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('style','position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:var(--ok)');svg.setAttribute('class','m');pad.appendChild(svg);
  let ss=[],cur=null,line=null,tm;
  const pt=e=>{const r=pad.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const wipe=()=>{ss=[];svg.innerHTML=''};
  pad.onpointerdown=e=>{e.preventDefault();unlock();clearTimeout(tm);try{pad.setPointerCapture(e.pointerId)}catch{}cur=[pt(e)];line=document.createElementNS(ns,'polyline');line.setAttribute('stroke-width',6*rem()/16);svg.appendChild(line);sfx.pen()};
  pad.onpointermove=e=>{if(!cur)return;for(const v of(e.getCoalescedEvents?.()||[e]).concat(e))cur.push(pt(v));line.setAttribute('points',cur.map(p=>p.join()).join(' '))};
  pad.onpointerup=pad.onpointercancel=()=>{if(!cur)return;ss.push(cur);cur=null;if(ss.length>3){ss.shift();svg.firstChild.remove()}const k=classify(ss,rem());if(k){tm=setTimeout(()=>{wipe();cb(k==='o')},k==='o'?160:220)}else tm=setTimeout(()=>{wipe();nudge()},ss.length>1?500:1100)};
}
export function classify(ss,r=16){
  const inf=s=>{let L=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;s.forEach((p,i)=>{if(i)L+=Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});const D=Math.hypot(x1-x0,y1-y0),a=s[0],b=s.at(-1);return{L,D,w:x1-x0,h:y1-y0,gap:Math.hypot(a[0]-b[0],a[1]-b[1]),a,b}};
  const A=ss.map(inf).filter(i=>i.D>r*.9);if(!A.length)return null;
  const turn=s=>{let t=0,q=[s[0]];for(const p of s)if(Math.hypot(p[0]-q.at(-1)[0],p[1]-q.at(-1)[1])>r*.45)q.push(p);for(let i=2;i<q.length;i++){let d=Math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0])-Math.atan2(q[i-1][1]-q[i-2][1],q[i-1][0]-q[i-2][0]);while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;t+=d}return Math.abs(t)};
  {const s=ss.at(-1),i=inf(s);if(i.D>r*.9&&turn(s)>4.3&&i.L>i.D*1.9&&i.w>i.h*.35&&i.h>i.w*.35)return'o'} // the newest stroke counts, whatever was scribbled before
  if(A.length<2)return null;
  const [p,q]=A.slice(-2),st=i=>i.L<i.D*1.35;
  if(st(p)&&st(q)){const X=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(X(p.a,p.b,q.a)*X(p.a,p.b,q.b)<0&&X(q.a,q.b,p.a)*X(q.a,q.b,p.b)<0)return'x'}
  return null;
}
function makePapers(D){
  const rows=shuffle(D.rows),out=[],bads=shuffle(D.perPaper===3?(Math.random()<.4?[0,2]:[1,2]):[2,2]);
  for(let i=0;i<(D.visit?1:2);i++){const set=[],words=new Set();while(set.length<D.perPaper&&rows.length){const j=rows.findIndex(r=>!words.has(r.pic));set.push(rows.splice(j<0?0:j,1)[0]);words.add(set.at(-1).pic)}
    const ix=pickN(set.map((_,k)=>k),bads[i]);out.push(set.map((r,k)=>{const b=ix.includes(k)?r.bad[Math.random()*r.bad.length|0]:null;return{...r,wrong:b&&{s:b[0],cards:b[1]}}}))}
  return out;
}
async function paperTask(D){
  clear();seat();W.views.cls(.6);const b=el('intro',`<small>まるつけ</small><h2>テストの まるつけ</h2><p style="font-size:1.4rem;margin:.3rem 0 1.1rem;line-height:1.6">絵と 英語は あっているかな？<br>正しい → ○　　まちがい → ✕ を かいて、なおそう</p>`);
  await once([el('big','はじめる',b,'button')]);sfx.tap();clear();W.views.desk(.8);
  const papers=makePapers(D),NP=papers.length,kids=[];papers.forEach(p=>{const ws=p.filter(r=>r.wrong).map(r=>r.wrong),pool=shuffle(W.students).filter(c=>!kids.includes(c)),sc=c=>ws.reduce((a,w)=>a+(kind(w)===KL.cur(c)?2:KL.knows(c,kind(w))?-3:0),0);pool.sort((a,b)=>sc(b)-sc(a));kids.push(pool[0])});papers.forEach((p,i)=>p.forEach(r=>{const n=kids[i].s.n;r.s=named(r.s,n);if(r.wrong)r.wrong=forKid(r.wrong,kids[i])}));
  for(let n=0;n<NP;n++){
    const c=kids[n],rows=papers[n];clear();seat();el('prog',progress('テスト',NP,n));hosBadge();
    c.setPose('stand');c.g.position.set(-1.9,0,1.75);c.face('happy');c.hop=1;await wait(120);
    const t0=performance.now();c.walk=1;for(let k=0;k<=12;k++){c.g.position.x=-1.9+1.62*k/12;c.g.position.z=1.75+.35*k/12;if(k%4==0)c.hop=.9;await wait(38)}c.setPose('offer');
    const P=el('paper out'+(D.perPaper>3?' four':''),`<div class="ph"><span>${D.visit?'まとめ':D.unit} テスト</span><span class="nm">なまえ <b class="en">${c.s.n}</b></span></div>`);
    const L=rows.map(r=>{const s=r.wrong?r.wrong.s:r.s;return el('li',`<div class="pic${[...r.pic].length>3?' long':''}">${r.pic}${r.tag?`<span class="${r.tone==='+'?'can':r.tone==='-'?'cant':'lab'}">${r.tag}</span>`:''}</div><div class="an en">${r.q?`<small>${r.q}</small>`:''}${parse(s).map(t=>`<span class="w">${t.t}${t.post}</span>`).join(' ')}</div><div class="box"></div>`,P)});
    L.forEach(li=>{const a=li.querySelector('.an');if(a.scrollWidth>a.clientWidth+2)a.style.fontSize='2rem'});sfx.paper();await wait(40);P.classList.remove('out');slow=true;await wait(420);c.setPose('stand');c.face('normal');
    let right=0,clean=true;
    for(let i=0;i<rows.length;i++){
      const r=rows[i],li=L[i],box=li.querySelector('.box');li.classList.add('on');
      window.__t=r.wrong;const yes=await markRow(P,li,box,n===0&&i===0);run.total++;const bad=r.wrong;
      if(!bad){right++;box.innerHTML=O;if(yes){run.got++;c.face('happy');sfx.tap()}else{clean=false;run.spoiled++;sfx.bad();c.face('sad');const s=el('say',`先生、これは <b style="color:var(--ok)">あって いるよ</b>！`);await wait(1700);s.remove()}}
      else if(yes){box.innerHTML=O;right++;clean=false;KL.slip(bad,c);run.missed.push({c,bad,pic:r.pic,q:r.q});c.face('confused');sfx.tap();}
      else{box.innerHTML=X;run.got++;sfx.tap();c.face('think');await fixRow(li,bad,c);c.face('happy')}
      li.classList.remove('on');li.classList.add('end');await wait(260);
    }
    const sc=el('score',`${right}/${rows.length}`,P);sfx.stamp();await wait(450);hosBadge();
    const all=rows.every(r=>!r.wrong);
    if(clean&&all){const st=el('stamp',FLOWER,P);sfx.fan();burst(['🌸','✨','⭕']);el('say',`ぜんぶ 正しい！　<b>はなまる</b>！`);c.setPose('cheer');c.face('happy');await wait(1900)}
    else if(clean){sfx.fan();el('say',`まるつけ <b style="color:var(--ok)">パーフェクト</b>！<br><span class="en" style="font-size:1.9rem">Thank you!</span>`);c.setPose('cheer');c.face('happy');c.hop=1;burst(['✨','⭕'],innerWidth*.25,innerHeight*.5,10);await wait(1700)}
    else{el('say',run.missed.some(m=>m.c===c)?`${c.s.n} さん：「あれ…？ 本当に これで いいの？」`:'つぎの テストを 見よう');c.face(run.missed.some(m=>m.c===c)?'confused':'normal');await wait(2100)}
    await SK.onPaper(P,c);P.classList.add('up');sfx.paper();slow=false;await wait(420);
  }
}
function markRow(P,li,box,first){
  return live(new Promise(r=>{
    const pad=el('pad','',li);let tip;const wrap=el('sbtn',''),o=el('mark o',O,wrap,'button'),x=el('mark x',X,wrap,'button');o.setAttribute('aria-label','あっている');x.setAttribute('aria-label','まちがい');
    if(first)tip=el('say','赤ペンで ○ か ✕ を かこう。<br>下の ボタンでも いいよ');
    const done=v=>{pad.remove();wrap.remove();tip?.remove();r(v)};o.onclick=()=>done(true);x.onclick=()=>done(false);
    strokes(pad,box,done,()=>{tip?.remove();tip=el('say','○ か ✕ を 大きく かいてね')});
  }));
}
async function fixRow(li,bad,c){
  const an=li.querySelector('.an');an.classList.add('ask');const tip=el('say','どの ことばが へん？<br>タッチしよう');const tk=parse(bad.s),wi=tk.findIndex(t=>t.bad),ws=[...an.querySelectorAll('.w')];let miss=0;
  await live(new Promise(r=>ws.forEach((w,i)=>w.onclick=()=>{if(i===wi)return r();miss++;sfx.bad();w.classList.remove('no');void w.offsetWidth;w.classList.add('no');if(miss>1)ws[wi].classList.add('hint')})));
  ws.forEach(w=>w.onclick=null);an.classList.remove('ask');ws[wi].className='w cut';sfx.pen();tip.innerHTML='正しい ことばを えらぼう';
  miss+=await cards(ui,bad.cards,'pcards');el('',bad.cards[0],ws[wi],'em');run.total++;if(!miss)run.got++;const s=fixed(bad.s,bad.cards[0]);if(!run.fixed.includes(s))run.fixed.push(s);babble(s,1);tip.remove();await wait(850);await KL.learn(bad,c);
}

// ---------- extra lesson: mistakes that got through come back ----------
async function extra(){
  clear();seat();W.views.cls(.7);const b=el('intro',`<small>ほうかご</small><h2>ほしゅうの じかん</h2><p style="font-size:1.4rem;margin:.3rem 0 1.1rem;line-height:1.6">まちがえて おぼえた 人が いるよ。<br>正しい 英語を おしえて あげよう</p>`);
  await once([el('big','おしえる',b,'button')]);sfx.tap();
  for(const m of run.missed.slice(0,4)){clear();seat();const c=m.c;c.setPose('stand');c.face('confused');W.views.student(c,.7);
    if(m.q||m.pic)el('q',`<b class="en">${m.pic?m.pic+' ':''}${m.q||''}</b>`);await wait(650);const u=fit(el('bubble en',plain(m.bad.s)),.82);follow(u,c,.36,12.2);await wait(babble(m.bad.s,c.s.pit)+200);
    const t=run.total,g=run.got;await fixIt(m.bad,c);run.total=t;run.got=Math.min(t,g+1);u.remove();(await chorus(m.bad,c)).remove()}
}

async function result(D,single){
  clear();const T=W.teachers[save.teacher],pc=Math.round(100*run.got/Math.max(1,run.total)),stars=pc>=90?3:pc>=70?2:1,again=single||(D.event?EX.evDone(D):!!save.stars[D.id]),pay=again?0:1000+run.got*100+run.bonus+(stars===3?1000:0);
  if(!single)save.stars[D.id]=Math.max(save.stars[D.id]||0,stars);if(D.event)save.ev[EX.evKey(D)]=1;save.yen+=pay;save.taught+=run.fixed.length;store.set(save);
  W.tdesk.visible=true;W.board('Good job!','きょうも おつかれさま');W.teachers.forEach(t=>t.g.visible=false);T.g.visible=true;T.g.position.set(-2.45,.14,3.55);T.setPose(stars>1?'cheer':'wave');T.face(stars>1?'happy':'normal');W.views.result(.01);sfx.fan();
  const r=el('res',`<h2>${D.visit?'じゅぎょうさんかん おわり！':'じゅぎょう おわり！'}<span><i>${'★'.repeat(stars)}</i>${'★'.repeat(3-stars)}</span></h2><div style="font-size:1.25rem;margin-top:.4rem">クラスの りかい　${pc}%</div><div class="meter"><i></i></div>${run.fixed.length?`<div style="font-size:1.25rem">きょうの 英語</div><ul class="en">${run.fixed.slice(0,6).map(s=>`<li>${s}</li>`).join('')}</ul>`:''}<div class="pay"><span>きゅうりょう</span><b>${again?'れんしゅう':'¥'+pay.toLocaleString()}</b>${SK.any()?'<button class="btn seal">🌟 シールを あげる</button>':''}<button class="big">つぎへ</button></div>`);
  await wait(60);r.querySelector('.meter i').style.width=pc+'%';setTimeout(()=>sfx.coin(),900);if(stars===3)burst(['🌸','⭐','✨','🎉'],innerWidth*.75,innerHeight*.45,24);
  const bs=[...r.querySelectorAll('button')],i=await once(bs);sfx.tap();if(i<bs.length-1){T.g.visible=false;await SK.reward()}
}

// ---------- boot ----------
function scale(){const w=innerWidth,h=innerHeight;document.documentElement.style.fontSize=Math.max(7,16*Math.min(w/1366,h/598)*(h>680&&w/h<1.9?.98:1))+'px'}
addEventListener('resize',scale);scale();
addEventListener('contextmenu',e=>e.preventDefault());
$('#mute').onclick=()=>{save.mute=!save.mute;store.set({...store.get(),mute:save.mute});setMute(save.mute);$('#mute').textContent=save.mute?'🔇':'🔊'};
$('#full').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})};
$('#home').onclick=()=>{sess++;music(false);slow=false;fx.innerHTML='';W.tdesk.visible=true;W.hide([]);title()};
(async()=>{
  try{await Promise.all([document.fonts.load('40px Pook','A'),document.fonts.load("700 40px 'Zen Maru'",'友'),document.fonts.load("900 40px 'Zen Maru'",'海')])}catch{}
  W=build($('#c'),save.cls);const X={get W(){return W},get run(){return run},get SK(){return SK},el,ui,fx,once,wait,live,sfx,babble,music,shuffle,pickN,follow,clear,seat,burst,fit,save,store,rem,now:()=>OPEN?6:EX.now()};ART=makeArt(X);KL=makeClass(X);SK=makeStickers({get W(){return W},el,fx,once,wait,live,sfx,babble,music,follow,clear,seat,burst,fit,save,store,rem});SK.wear();EV=makeEvents({KL,note,cheer,progress,badge:hosBadge,...Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(X)).filter(([,d])=>!d.get).map(([k,d])=>[k,d.value])),get W(){return W},get run(){return run}});EX=makeExtras({ART,testable:D=>J.testable(D),SK,KL,EV,get W(){return W},get run(){return run},el,ui,fx,once,wait,live,sfx,babble,music,shuffle,pickN,follow,clear,seat,burst,fit,save,store,choose,day,one,TASKS,TEACH,OPEN,set fast(v){slow=v}});
  save.own.forEach(id=>DECOR.some(d=>d.id===id)&&!save.off.includes(id)&&W.decorate(id,true));if(save.outfit)W.dress(save.teacher,save.outfit);ART.pin();
  window.__EX=EX;EX.__one=(u,t)=>{sess++;fx.innerHTML='';slow=false;W.field(false);W.hunt(false);W.setStage(false);W.hide([]);EV.dress(null);seat();const D=DAYS.find(d=>d.id===u)||{...EVENTS.find(d=>d.id===u),grade:5};run=newRun(D);if(D.event)EV.dress(D.event);if(SPECIAL[t])return EV[t](D);return t==='review'?review(D):TASKS[t].go(D)};window.__SK=SK;window.__KL=KL;window.__ART=ART;window.__EV=EV;window.__EVENTS=EVENTS;window.__save=save;J=makeJobs({KL,ART,fx,save,store,fit,cheer,get W(){return W},get run(){return run},el,ui,once,wait,live,sfx,babble,shuffle,pickN,follow,clear,seat,burst,progress,badge:hosBadge,rem,note});setMute(save.mute);$('#mute').textContent=save.mute?'🔇':'🔊';window.__W=W;window.__run=()=>run;window.__classify=classify;window.__DAYS=DAYS;
  let last=performance.now(),acc=0,cnt=0,lvl=0,t=0,skip=0,warm=0;
  function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000;if(slow&&++skip%3){return}last=now;const dt=Math.min(.05,raw);t+=dt;W.frame(t,dt);followers=followers.filter(f=>f.e.isConnected);followers.forEach(place);
    if(!slow&&raw<.5&&!document.hidden){if(++warm<30)return;acc+=raw;if(++cnt===60){const ms=acc/60*1000;acc=cnt=0;if(ms>30&&lvl<3){lvl++;if(lvl===1)W.quality(.75);if(lvl===2)W.shadows(false);if(lvl===3)W.quality(.55)}}}}
  if(!window.__manual)requestAnimationFrame(loop);else window.__step=(n=1,dry)=>{for(let i=0;i<n;i++){t+=.05;W.frame(t,.05,dry||i<n-1)}followers=followers.filter(f=>f.e.isConnected);followers.forEach(place)};
  $('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),500);title();
})();
