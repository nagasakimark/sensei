// Everything around the lessons: timetable, open class days, thank-you cards, shop and graduation.
import {GRADES,DAYS,EVENTS} from './data.js';
import {DECOR,OUTFITS} from './decor.js';
import {SHEETS,sheetView,PER} from './stickers.js';
export function makeExtras(h){
  const {el,ui,fx,once,wait,live,sfx,babble,music,shuffle,pickN,clear,seat,burst,fit,save,store,choose,day,one,TASKS,TEACH,OPEN,SK}=h;
  // Classes go in order: every unit of a grade, then its open class day, then the next grade. After grade 6 comes graduation.
  const done=u=>!!save.stars[u.id];
  const next=()=>{for(const g of GRADES){const u=g.units.find(u=>!done(u));if(u)return{g,u};if(!save.visits[g.grade])return{g,visit:true}}return{g:GRADES[3],end:true}};
  const now=()=>next().g.grade,openGrade=g=>OPEN||g.grade<=now();
  // A special day can be taught once each time its season comes round.
  const season=D=>D.month.includes(new Date().getMonth()+1),evKey=D=>D.id+'-'+new Date().getFullYear(),evDone=D=>!!save.ev[evKey(D)],evOpen=D=>TEACH||OPEN||season(D)&&!evDone(D)&&DAYS.some(done);
  const special=()=>DAYS.some(done)&&[...EVENTS].sort((a,b)=>a.month.length-b.month.length).find(D=>season(D)&&!evDone(D)); // the shortest season first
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
      clear();const g=GRADES[tab-3],sh=el('sheet menu'),nx=next();W().setGrade(g?tab:now());
      const hd=el('tabs','',sh),tb=GRADES.map(x=>{const b=el('tab'+(x===g?' on':'')+(openGrade(x)?'':' lock'),`${x.grade}年生<small>${x.book}</small>`,hd,'button');b.style.setProperty('--c',x.color);return b});tb.push(el('tab ev'+(g?'':' on'),'🎉 イベント<small>とくべつな 日</small>',hd,'button'));
      el('purse',`¥${save.yen.toLocaleString()}${save.cls?`<small>${save.cls+1}つ目の クラス</small>`:''}`,sh);
      const gr=el('grid',"",sh),acts=[],bs=[],no=t=>()=>{sfx.bad();msg.textContent=t};gr.style.setProperty('--c',g?.color);
      if(!g){gr.classList.add('evs');EVENTS.forEach(D=>{const ok=evOpen(D),sn=season(D),dn=evDone(D),t=dn?'おわったよ。 また 来年！':`${D.month.join('・')}月に できるよ`,b=el('unit event'+(ok?'':' lock'),`${sn&&!dn?'<u>いまの きせつ！</u>':''}<i>${ok||dn?D.icon:'🔒'}</i><span><b class="en">${D.title}</b><em>${ok&&!dn?D.ja+(sn?'　1かいだけ':''):t}</em><span class="st">${stars(D.id)}${save.stars[D.id]?' 🏆':''}</span></span>`,gr,'button');b.style.setProperty('--c',D.color);bs.push(b);acts.push(ok?()=>day({...D,grade:now()}):no(sn&&!dn?'さいしょの じゅぎょうの あとで できるよ':t))})}
      else if(!openGrade(g))el('wall',`<b>🔒</b>${g.grade-1}年生が おわったら ひらくよ`,gr);
      else{
        g.units.forEach(u=>{const dn=done(u),is=nx.u===u,b=el('unit'+(is?' next':dn?' done':OPEN?'':' lock'),`<small>${u.unit}</small><b class="en">${u.title}</b><em>${u.ja}</em><span class="st">${dn||is||OPEN?stars(u.id):'🔒'}</span>${is?'<u>つぎ！</u>':dn?'<u class="ok">✔</u>':''}`,gr,'button');bs.push(b);acts.push(TEACH?()=>pickJob(u):OPEN||is?()=>day(u):no(dn?'この じゅぎょうは もう おわったよ':'じゅんばんに すすもう！'))});
        const dn=save.visits[g.grade],is=nx.visit&&nx.g===g,v=el('unit visit'+(is?' next':dn?' done':OPEN?'':' lock'),`<small>${is||dn||OPEN?'おうちの 人が 来る！':'ぜんぶ おわったら'}</small><b>じゅぎょう<br>さんかん</b><span class="st">${stars('visit'+g.grade)}</span>${is?'<u>つぎ！</u>':dn?'<u class="ok">✔</u>':''}`,gr,'button');bs.push(v);acts.push(OPEN||is?()=>day(visitDay(g)):no(dn?'もう おわったよ':'じゅんばんに すすもう！'));
      }
      const msg=el('msgline','',sh),ft=el('foot','',sh),ev=special(),D=nx.end?null:nx.visit?visitDay(nx.g):nx.u;
      const go=el('btn hot go',nx.end?'さいごの 日<b>🎓 そつぎょうしき</b>':`▶ つぎの じゅぎょう<b class="${nx.visit?'':'en'}">${nx.visit?nx.g.grade+'年生 じゅぎょうさんかん':nx.u.unit+'  '+nx.u.title}</b>`,ft,'button'),f=[[go,nx.end?ending:()=>{music(false);return day(D)}]];
      if(ev)f.push([el('btn sp',`${ev.icon} ${ev.ja} スペシャル<small>いまだけ・1かいだけ</small>`,ft,'button'),()=>{music(false);return day({...ev,grade:now()})}]);
      for(const[t,n,a]of[['🛍️','おみせ',shop],['💌','てがみ',letters],['👧','クラス',()=>h.KL.chart(menu,()=>shop(2))],['🧑‍🏫','先生',async()=>{await choose();return menu()}]])f.push([el('btn ic',`<i>${t}</i>${n}`,ft,'button'),a]);
      const all=[...tb,...bs,...f.map(x=>x[0])];let i;for(;;){i=await once(all);const v=all[i];if(i>4&&i<5+bs.length&&!OPEN&&(v.classList.contains('lock')||v.classList.contains('done')))acts[i-5]();else break}sfx.tap();
      if(i<5){tab=i+3;continue}
      if(i<5+bs.length){music(false);return acts[i-5]()}
      return f[i-5-bs.length][1]();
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
    if(D.visit){const was=save.visits[D.grade];save.visits[D.grade]=1;store.set(save);if(!was)await certificate(D);if(D.grade===6&&!was)return ending();tab=now();return}
    if(D.event){await h.EV.prize(D,first);return}tab=now();
    if(!save.cards[D.id]){save.cards[D.id]=1;store.set(save);await letter(D,true)}
const g=GRADES[D.grade-3];if(first&&g.units.every(done)&&!save.visits[g.grade]){clear();const b=el('intro',`<small>おしらせ</small><h2>つぎは じゅぎょうさんかん！</h2><p>おうちの 人と 校長先生が<br>じゅぎょうを 見に 来るよ。</p>`);sfx.fan();await once([el('big','わかった！',b,'button')]);sfx.tap()}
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
      clear();music(true);const art=t===2?save.post:save.art,sh=el('sheet mailbox'),tb=['💌 てがみ','🖍️ もらった 絵','📮 そつぎょうせいから'].map((n,i)=>el('btn'+(i===t?' hot':''),n+` ${i===2?save.post.length:i?save.art.length:Object.keys(save.cards).length+'/'+DAYS.length}`,sh.querySelector('.tabs2')||el('tabs2','',sh),'button'));let bs=[];
      if(!t){const gr=el('mail','',sh);bs=DAYS.map(u=>{const on=save.cards[u.id],b=el('env'+(on?'':' lock'),on?`<img alt="" src="${W().photo(sender(u))}"><small>${u.grade}年 ${u.unit}</small>`:`<b>？</b><small>${u.grade}年 ${u.unit}</small>`,gr,'button');b.style.setProperty('--c',u.color);return b})}
      else{const gr=el('gallery','',sh);if(!art.length)el('none2',t===2?'そつぎょうした クラスの みんなから、<br>はがきが とどくよ':'みんなの しつもんに こたえると、<br>いつか すてきな 絵が とどくかも…',gr);bs=art.map((a,i)=>{const b=el('thumb','',gr,'button');b.style.rotate=(i%3-1)*1.3+'deg';setTimeout(()=>b.isConnected&&(b.innerHTML=`<img alt="" src="${h.ART.url(a,360)}">`),30+i*60);return b})}
      const back=el('btn','← もどる',sh,'button'),i=await once([...tb,...bs,back]);sfx.tap();if(i<3){t=i;continue}if(i===3+bs.length)return menu();if(t)await h.ART.show(art[i-3]);else if(save.cards[DAYS[i-3].id])await letter(DAYS[i-3],false);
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
    if(!save.art.some(a=>a.k==='class'&&(a.c||0)===save.cls))save.art.push({k:'class',v:0,by:0,t:save.teacher,c:save.cls});store.set(save);await h.ART.show(save.art.find(a=>a.k==='class'&&(a.c||0)===save.cls),true);h.ART.pin();
    const st=Object.values(save.stars).reduce((a,b)=>a+b,0),e=el('intro end',`<small>Eigo Sensei Simulator</small><h2>きみは さいこうの 先生！</h2><p>おしえた 英語　<b>${save.taught}</b>　　あつめた ★　<b>${st}</b>　　てがみ　<b>${Object.keys(save.cards).length}</b></p><p class="en" style="font-size:2rem">Thank you for playing!</p>`);music(true);
    await once([el('big','あたらしい クラスへ',e,'button')]);sfx.tap();w.setStage(false);seat();T.g.rotation.y=Math.PI;T.g.visible=false;w.tdesk.visible=true;fx.innerHTML='';await newClass();return menu();
  }
  // April again: the graduates are at junior high school, and twelve new third-graders arrive
  async function newClass(){
    const keep=Object.fromEntries(Object.entries(save.stars).filter(([k])=>k.startsWith('ev-')));Object.assign(save,{cls:save.cls+1,stars:keep,plays:{},visits:{},cards:{},habit:{},facts:{},book:{},me:{},ended:false});store.set(save);tab=3;
    clear();const w=W();w.newClass(save.cls);w.setGrade(3);h.ART.pin();seat();w.views.cls(.01);sfx.bell();
    const s=el('sheet books','<h2>あたらしい 3年生！<small>なまえを おぼえよう</small></h2>'),g=el('kids new','',s);w.students.forEach(c=>el('kidcard',`<img alt="" src="${w.photo(c.i)}"><b class="en">${c.s.n}</b>`,g));babble('nice to meet you',1.2);await once([el('big','<span class="en">Nice to meet you!</span>',s,'button')]);sfx.tap();
  }
  return{evKey,evDone,next,newClass,menu,after,crowd,clap,now,ending,visitDay};
}
