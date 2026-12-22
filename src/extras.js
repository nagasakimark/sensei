// Everything around the lessons: timetable, open class days, thank-you cards, shop and graduation.
import {GRADES,DAYS,EVENTS} from './data.js';
import {DECOR,OUTFITS} from './decor.js';
import {SHEETS,sheetView,PER} from './stickers.js';
export function makeExtras(h){
  const {el,ui,fx,once,wait,live,sfx,babble,music,shuffle,pickN,clear,seat,burst,fit,save,store,choose,day,one,TASKS,TEACH,OPEN,SK}=h;
  const NEED=5,done=u=>!!save.stars[u.id],count=g=>g.units.filter(done).length;
  const openGrade=g=>OPEN||g.grade===3||!!save.visits[g.grade-1],openVisit=g=>OPEN||count(g)>=NEED;
  const now=()=>{let r=3;for(const g of GRADES)if(g.grade===3||save.visits[g.grade-1])r=g.grade;return r};
  let tab=null;const stars=(id,n=3)=>{const k=save.stars[id]||0;return`<i>${'★'.repeat(k)}</i>${'★'.repeat(n-k)}`};
  const cardId=u=>DAYS.indexOf(u),sender=u=>(cardId(u)*5+3)%12;

  // An open class day mixes questions from the units already taught.
  function visitDay(g){
    const us=g.units.filter(done).length>=3?g.units.filter(done):g.units,all=k=>us.flatMap(u=>u[k]);
    return{id:'visit'+g.grade,visit:true,book:g.book,grade:g.grade,unit:g.grade+'年生',title:'じゅぎょうさんかん',perPaper:4,ask:all('ask'),rows:all('rows'),asks:all('asks'),board:all('board').filter(b=>b.s.split(' ').length<8),pairs:[],slots:[]};
  }

  async function menu(){
    clear();h.EV.dress(null);W().field(false);W().hunt(false);W().hide([]);seat();h.fast=false;music(true);W().parents(false);W().setStage(false);W().tdesk.visible=true;W().teachers.forEach(t=>t.g.visible=false);
    if(tab===null)tab=now();
    for(;;){
      clear();const g=GRADES[tab-3],sh=el('sheet menu');W().setGrade(g?tab:now());
      const hd=el('tabs','',sh),tb=GRADES.map(x=>{const b=el('tab'+(x===g?' on':'')+(openGrade(x)?'':' lock'),`${x.grade}年生<small>${x.book}</small>`,hd,'button');b.style.setProperty('--c',x.color);return b});{const b=el('tab ev'+(g?'':' on'),'🎉 イベント<small>とくべつな 日</small>',hd,'button');tb.push(b)}
      el('purse',`¥${save.yen.toLocaleString()}`,sh);
      const gr=el('grid',"",sh),acts=[],bs=[];gr.style.setProperty('--c',g?.color);
      if(!g){gr.classList.add('evs');const all=DAYS.filter(done).length,mon=new Date().getMonth()+1;EVENTS.forEach(D=>{const ok=OPEN||all>=D.need,b=el('unit event'+(ok?'':' lock'),`${D.month.includes(mon)&&ok?'<u>いまの きせつ！</u>':''}<i>${ok?D.icon:'🔒'}</i><span><b class="en">${D.title}</b><em>${ok?D.ja:`あと ${D.need-all} Unitで ひらく`}</em><span class="st">${stars(D.id)}${save.stars[D.id]?' 🏆':''}</span></span>`,gr,'button');b.style.setProperty('--c',D.color);bs.push(b);acts.push(()=>day({...D,grade:now()}))})}
      else if(!openGrade(g)){el('wall',`<b>🔒</b>${g.grade-1}年生の じゅぎょうさんかんが おわったら ひらくよ`,gr)}
      else{
        g.units.forEach(u=>{const b=el('unit',`<small>${u.unit}</small><b class="en">${u.title}</b><em>${u.ja}</em><span class="st">${stars(u.id)}</span>`,gr,'button');bs.push(b);acts.push(()=>TEACH?pickJob(u):day(u))});
        const ok=openVisit(g),v=el('unit visit'+(ok?'':' lock'),`<small>${ok?'おうちの 人が 来る！':`あと ${NEED-count(g)}つで ひらく`}</small><b>じゅぎょう<br>さんかん</b><span class="st">${stars('visit'+g.grade)}</span>`,gr,'button');bs.push(v);acts.push(()=>ok?day(visitDay(g)):null);
      }
      const ft=el('foot','',sh),n=Object.keys(save.cards).length,f=[['🛍️ おみせ',shop],[`💌 てがみと 絵 ${n+save.art.length}`,letters],['👧 クラスの みんな',()=>h.KL.chart(menu,()=>shop(2))],['🧑‍🏫 先生を かえる',async()=>{await choose();return menu()}]];if(save.ended)f.push(['🎓 そつぎょうしき',ending]);
      const fb=f.map(([t])=>el('btn',t,ft,'button'));
      const i=await once([...tb,...bs,...fb]);sfx.tap();
      if(i<5){tab=i+3;continue}
      if(i<5+bs.length){const a=acts[i-5];if(a){const v=bs[i-5];if(v.classList.contains('lock')){sfx.bad();continue}music(false);return a()}}
      else {const go=f[i-5-bs.length][1];return go()}
    }
  }
  const W=()=>h.W;
  async function pickJob(u){
    const s=el('over'),b=el('intro',`<small>${u.book}　${u.unit}</small><h2 class="en">${u.title}</h2>`,s),box=el('joblist','',b),ks=Object.keys(TASKS).filter(k=>k!=='make'||h.testable(u).length>1);
    const bs=[el('btn hot','1日 ぜんぶ',box,'button'),...ks.map(k=>el('btn',TASKS[k].ja,box,'button')),el('btn','もどる',box,'button')];const i=await once(bs);sfx.tap();
    if(i===0)return day(u);if(i<=ks.length)return one(u,ks[i-1]);return menu();
  }

  // ---------- open class day: the crowd ----------
  let guests=[];
  function crowd(){guests=W().parents(true)}
  function clap(){sfx.clap();guests.forEach((c,i)=>{c.face('happy');c.setPose(i%2?'cheer':'stand');c.hop=.5+Math.random()*.5;setTimeout(()=>{c.setPose('stand');c.face('normal')},1500)});
    let g=document.querySelector('.claps');if(!g)g=el('claps','',fx);const e=el('fly','👏',fx);e.style.left=innerWidth*(.2+Math.random()*.6)+'px';e.style.top=innerHeight*.35+'px';e.style.setProperty('--x','0px');e.style.setProperty('--y','-160px');e.style.setProperty('--r','20deg');setTimeout(()=>e.remove(),1300)}

  // ---------- after a day ----------
  async function after(D,first){
    if(D.visit){const was=save.visits[D.grade];save.visits[D.grade]=1;store.set(save);if(!was)await certificate(D);if(D.grade===6&&!save.ended)return ending();if(!was)tab=Math.min(6,D.grade+1);return}
    if(D.event){await h.EV.prize(D,first);return}
    if(!save.cards[D.id]){save.cards[D.id]=1;store.set(save);await letter(D,true)}
    const g=GRADES[D.grade-3];if(first&&count(g)===NEED&&!save.visits[g.grade]){clear();const b=el('intro',`<small>おしらせ</small><h2>じゅぎょうさんかんが できるよ！</h2><p>おうちの 人が じゅぎょうを 見に 来るよ。<br>まだの Unit は あとからでも できるよ。</p>`);sfx.fan();await once([el('big','わかった！',b,'button')]);sfx.tap()}
  }
  async function certificate(D){
    clear();W().views.front(.01);W().board('Great teacher!',`${D.grade}年生の じゅぎょう`);const n=save.stars[D.id]||1;
    const c=el('cert',`<h2>しょうじょう</h2><p>${D.grade}年生の 先生 どの</p><p>あなたは ${D.grade}年生に 英語を<br>${n===3?'すばらしく':n===2?'とても よく':'いっしょうけんめい'} おしえました。<br>ここに これを ひょうします。</p><div class="sig">校長先生 <b>印</b></div>`);
    sfx.fan();sfx.clap();burst(['🌸','🎉','⭐','👏'],innerWidth/2,innerHeight*.4,26);await wait(900);const b=el('big','ありがとう ございます！',c,'button');await once([b]);sfx.tap();
    if(D.grade<6){clear();const x=el('intro',`<small>あたらしい 1年</small><h2>${D.grade+1}年生の 先生に なったよ！</h2><p>${GRADES[D.grade-2].book}<br>みんなも すこし 大きく なったね。</p>`);W().setGrade(D.grade+1);seat();W().views.cls(.01);sfx.bell();await once([el('big','すすむ',x,'button')]);sfx.tap()}
  }

  // ---------- thank-you cards ----------
  const html=u=>{const c=W().students[sender(u)],n=c.s.n;return`<img alt="" src="${W().photo(sender(u))}"><div><small>To: Sensei</small><p class="en">${u.card.replace(/\{n\}/g,n).replace(/\{N\}/g,n.toUpperCase().split('').join('-'))}</p><small class="en">From ${n}</small></div>`};
  async function letter(u,fresh){
    const s=el('over');const c=el('letter',html(u),s);c.style.setProperty('--c',u.color);if(fresh){el('head','てがみが とどいたよ！',s);sfx.pop();burst(['💌','💛','✨'],innerWidth/2,innerHeight/2,14);babble(u.card,W().students[sender(u)].s.pit)}
    await wait(fresh?700:50);await once([el('big',fresh?'たいせつに しまう':'とじる',s,'button')]);sfx.tap();s.remove();
  }
  async function letters(t=0){
    for(;;){
      clear();music(true);const art=save.art,sh=el('sheet mailbox'),tb=['💌 てがみ','🖍️ もらった 絵'].map((n,i)=>el('btn'+(i===t?' hot':''),n+` ${i?art.length:Object.keys(save.cards).length+'/'+DAYS.length}`,sh.querySelector('.tabs2')||el('tabs2','',sh),'button'));let bs=[];
      if(!t){const gr=el('mail','',sh);bs=DAYS.map(u=>{const on=save.cards[u.id],b=el('env'+(on?'':' lock'),on?`<img alt="" src="${W().photo(sender(u))}"><small>${u.grade}年 ${u.unit}</small>`:`<b>？</b><small>${u.grade}年 ${u.unit}</small>`,gr,'button');b.style.setProperty('--c',u.color);return b})}
      else{const gr=el('gallery','',sh);if(!art.length)el('none2','みんなの しつもんに こたえると、<br>いつか すてきな 絵が とどくかも…',gr);bs=art.map((a,i)=>{const b=el('thumb','',gr,'button');b.style.rotate=(i%3-1)*1.3+'deg';setTimeout(()=>b.isConnected&&(b.innerHTML=`<img alt="" src="${h.ART.url(a,360)}">`),30+i*60);return b})}
      const back=el('btn','← もどる',sh,'button'),i=await once([...tb,...bs,back]);sfx.tap();if(i<2){t=i;continue}if(i===2+bs.length)return menu();if(t)await h.ART.show(art[i-2]);else if(save.cards[DAYS[i-2].id])await letter(DAYS[i-2],false);
    }
  }

  // ---------- shop ----------
  async function shop(t=0){
    music(true);W().tdesk.visible=true;
    for(;;){
      clear();const seal=t===2,list=[DECOR,OUTFITS,SHEETS.filter(s=>!s.ev)][t],own=x=>!seal&&save.own.includes(x.id+(t?'!':'')),wear=x=>!seal&&(t?save.outfit===x.id:own(x)&&!save.off.includes(x.id));seat();
      const me=()=>W().teachers[save.teacher],show=()=>{W().teachers.forEach(c=>c.g.visible=false);if(t===1){me().g.visible=true;me().g.position.set(-2.35,.14,3.9);me().setPose('stand')}};W().board('Shop','おみせ');show();t===1?W().views.shopT(.01):W().views.shopD(.01);W().tdesk.visible=t!==1;
      const sh=el('shop',`<div class="tabs2"></div><div class="goods${seal?' four4':''}"></div><p class="msg">${['きょうしつを かざろう','先生の ふくを かえよう','テストに はったり、みんなに あげたり できるよ'][t]}</p>`),tb=['きょうしつ','先生の ふく','シール'].map((n,i)=>el('btn'+(i===t?' hot':''),n,sh.querySelector('.tabs2'),'button'));el('purse in',`¥${save.yen.toLocaleString()}`,sh.querySelector('.tabs2'));
      const gs=list.map(x=>el('good'+(own(x)?' own':'')+(wear(x)?' on':''),`<i>${seal?x.d.slice(0,2).map(d=>d[0]).join(''):x.icon}</i><span>${x.ja}</span><b>${own(x)?(wear(x)?(t?'きて いる':'かざって いる'):(t?'きる':'かざる')):'¥'+x.yen.toLocaleString()}</b>${seal?`<small>もって いる　${SK.left(x.id)}まい</small>`:''}`,sh.querySelector('.goods'),'button'));
      const back=el('btn back','← もどる',sh,'button'),i=await once([...tb,...gs,back]);sfx.tap();
      if(i<3){t=i;continue}if(i===3+gs.length){W().teachers.forEach(c=>c.g.visible=false);W().tdesk.visible=true;return menu()}
      const x=list[i-3],k=x.id+(t?'!':'');
      if(!own(x)){
        // try it on first, then decide
        const old=save.outfit;if(seal)el('',sheetView(x));else if(t){W().dress(save.teacher,x.id);show();me().setPose('wave');me().face('happy')}else W().decorate(x.id,true);
        const can=save.yen>=x.yen,m=sh.querySelector('.msg');m.innerHTML=can?`${x.ja}${seal?' シール '+PER+'まい':''}を ¥${x.yen.toLocaleString()} で 買う？`:`あと ¥${(x.yen-save.yen).toLocaleString()} たりないよ。 じゅぎょうを がんばろう！`;sh.querySelector('.goods').classList.add('dim');gs[i-3].classList.add('sel');
        const yn=el('yn','',sh),bs=can?[el('btn hot','買う！',yn,'button'),el('btn','やめる',yn,'button')]:[el('btn','わかった',yn,'button')],a=await once(bs);
        if(can&&a===0){save.yen-=x.yen;if(seal)SK.buy(x);else{save.own.push(k);if(t)save.outfit=x.id}sfx.coin();burst(['✨','🎉',seal?x.d[0][0]:x.icon],innerWidth*.72,innerHeight*.45,18);store.set(save);await wait(700)}
        else{sfx.tap();if(seal);else if(t)W().dress(save.teacher,old);else W().decorate(x.id,false)}
      }else{if(t){save.outfit=save.outfit===x.id?'':x.id;W().dress(save.teacher,save.outfit)}else{if(save.off.includes(x.id))save.off=save.off.filter(o=>o!==x.id);else save.off.push(x.id);W().decorate(x.id,!save.off.includes(x.id))}store.set(save)}
    }
  }

  // ---------- graduation ----------
  async function ending(){
    clear();music(false);save.ended=true;store.set(save);seat();const w=W();w.setGrade(6);w.parents(false);w.setStage(true);w.tdesk.visible=false;w.board('Congratulations!','');
    w.students.forEach((c,i)=>{const back=i%2,k=i>>1;c.g.position.set((k-2.5)*.92+(back?.4:0),back?.14:0,back?4.55:3.55);c.g.rotation.y=Math.PI;c.setPose('stand');c.face('happy')});
    const T=w.teachers[save.teacher];w.teachers.forEach(t=>t.g.visible=false);w.views.stage(.01);sfx.bell();
    const sid=setInterval(()=>{if(!document.querySelector('.grad')||document.querySelector('.end')){clearInterval(sid);return}const e=el('petal','🌸',fx);e.style.left=Math.random()*100+'%';e.style.setProperty('--d',(Math.random()*200-60)+'px');setTimeout(()=>e.remove(),5200)},260);el('grad');
    const h1=el('head','そつぎょう おめでとう！');await wait(1800);
    for(const[i,t]of[[1,'I like English!'],[4,'I can speak English!'],[8,'We had fun!'],[10,'My hero is you!']]){const c=w.students[i],b=el('bubble en',t);h.follow(b,c,.42,6);c.setPose('wave');c.hop=1;babble(t,c.s.pit);await wait(1900);b.remove();c.setPose('stand')}
    T.g.visible=true;T.g.position.set(0,0,2.55);T.g.rotation.y=Math.PI*.12;T.setPose('stand');T.face('happy');w.students.forEach((c,i)=>{c.setPose('cheer');c.hop=1});sfx.fan();sfx.clap();const y=fit(el('right low','<b class="en">Thank you, Sensei!</b>'),.8);['thank you sensei','thank you sensei','thank you sensei'].forEach((t,i)=>babble(t,.9+i*.3));burst(['🌸','🎉','💐','✨'],innerWidth/2,innerHeight/2,40);await wait(3400);y.remove();h1.remove();
    if(!save.art.some(a=>a.k==='class'))save.art.push({k:'class',v:0,by:0,t:save.teacher});store.set(save);await h.ART.show(save.art.find(a=>a.k==='class'),true);h.ART.pin();
    const st=Object.values(save.stars).reduce((a,b)=>a+b,0),e=el('intro end',`<small>Eigo Sensei Simulator</small><h2>きみは さいこうの 先生！</h2><p>おしえた 英語　<b>${save.taught}</b>　　あつめた ★　<b>${st}</b>　　てがみ　<b>${Object.keys(save.cards).length}</b></p><p class="en" style="font-size:2rem">Thank you for playing!</p>`);music(true);
    await once([el('big','おしまい',e,'button')]);sfx.tap();w.setStage(false);seat();T.g.rotation.y=Math.PI;T.g.visible=false;w.tdesk.visible=true;fx.innerHTML='';w.views.cls(.6);return menu();
  }
  return{menu,after,crowd,clap,now,ending,visitDay};
}
