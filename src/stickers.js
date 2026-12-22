// Sticker sheets: bought in the shop, then given to students or stuck on their tests. Always optional.
// Each sheet has 4 designs x 3. d = [picture, English on the sticker, Japanese]. like = how a student talks about it.
export const SHEETS=[
 {id:'animal',ja:'どうぶつ',like:'animals',c:'#ff8f5c',yen:1200,d:[['🐱','Great!','すごい！'],['🐶','Good job!','よく できました！'],['🐼','Nice!','いいね！'],['🐰','Super!','さいこう！']]},
 {id:'sweet',ja:'スイーツ',like:'sweets',c:'#f06ba0',yen:1200,d:[['🍰','Wonderful!','すばらしい！'],['🍩','Yay!','やったね！'],['🍭','So good!','とても いいね！'],['🍓','Lovely!','すてき！']]},
 {id:'sea',ja:'うみ',like:'the sea',c:'#2f9fd0',yen:1200,d:[['🐬','Amazing!','びっくり、すごい！'],['🐢','Keep going!','その ちょうし！'],['🐙','Well done!','よく できたね！'],['🐠','Cool!','かっこいい！']]},
 {id:'flower',ja:'はな',like:'flowers',c:'#d765b8',yen:1200,d:[['🌸','Beautiful!','きれい！'],['🌻','Good work!','よく がんばったね！'],['🌷','Thank you!','ありがとう！'],['🍀','Good luck!','がんばって！']]},
 {id:'sport',ja:'スポーツ',like:'sports',c:'#3aa655',yen:1500,d:[['⚽','Nice work!','いい かんじ！'],['🏀','Great effort!','どりょくが すごい！'],['⚾','Nice try!','いい ちょうせん！'],['🎾','Way to go!','その ちょうし！']]},
 {id:'space',ja:'うちゅう',like:'space',c:'#6a5bd0',yen:1500,d:[['🚀','Fantastic!','すばらしい！'],['🌟','You\'re a star!','きみは スター！'],['🪐','Wow!','わあ！'],['🌙','Good thinking!','よく かんがえたね！']]},
 {id:'dino',ja:'きょうりゅう',like:'dinosaurs',c:'#5b9a2f',yen:1500,d:[['🦖','Awesome!','すごすぎる！'],['🦕','You did it!','できたね！'],['🥚','Good try!','よく やってみたね！'],['🌋','So strong!','とても つよい！']]},
 {id:'gold',ja:'キラキラ',like:'',c:'#e0a100',yen:3000,gold:1,d:[['👑','Perfect!','かんぺき！'],['🏆','No. 1!','いちばん！'],['💎','Brilliant!','かがやいて いるよ！'],['🥇','Excellent!','とても すばらしい！']]}];
export const PER=12;
// one favourite for each of the 12 students, in the order of students.js
const FAVE=['sweet','space','dino','animal','sport','sea','sport','flower','animal','dino','sweet','space'];
const sheet=id=>SHEETS.find(s=>s.id===id);
export const sticker=(s,k,cls='')=>`<span class="sk ${cls}${s.gold?' gold':''}" style="--c:${s.c}"><i>${s.d[k][0]}</i><b class="en">${s.d[k][1]}</b></span>`;
export const sheetView=s=>`<div class="sheetview" style="--c:${s.c}"><h3>${s.ja} シール<small>${PER}まい</small></h3><div>${Array.from({length:PER},(_,i)=>sticker(s,i%4)).join('')}</div></div>`;

export function makeStickers(h){
  const {el,fx,once,wait,live,sfx,babble,clear,seat,burst,follow,fit,save,store,rem}=h,W=()=>h.W;
  const left=id=>(save.seals[id]||[]).reduce((a,b)=>a+b,0),any=()=>SHEETS.some(s=>left(s.id));
  const buy=s=>{const a=save.seals[s.id]||[0,0,0,0];save.seals[s.id]=a.map(n=>n+PER/4);store.set(save)};
  const book=c=>save.book[c.i]||(save.book[c.i]={n:0,l:[]});
  const wear=()=>W().students.forEach(c=>{const l=save.book[c.i]?.l.at(-1);if(l){const s=sheet(l[0]);if(s)c.badge(s.d[l[1]][0],s.c)}});
  // hand one over: stock goes down, the student's book fills up, and the student answers in English
  function give(c,s,k){
    save.seals[s.id][k]--;const b=book(c);b.n++;b.l.push([s.id,k]);if(b.l.length>18)b.l.shift();store.set(save);
    const f=sheet(FAVE[c.i]),love=s===f||s.gold;c.badge(s.d[k][0],s.c);c.face('happy');c.hop=1;c.setPose(love?'cheer':'wave');sfx.stamp();if(love)sfx.fan();else sfx.good();
    const t=s.gold?'Wow! Thank you, Sensei!':love?`Wow! I love ${f.like}!`:`Thank you! I like ${f.like}.`;babble(t,c.s.pit);return{t,love};
  }
  // the tray: sheets along the top, four stickers below. pick(s,k,event) runs on pointer down
  let last=null;
  function tray(p,pick){
    const t=el('tray','',p);
    const draw=()=>{t.innerHTML='';const own=SHEETS.filter(s=>left(s.id));if(!own.length){el('none','シールが なくなったよ。<br>おみせで 買えるよ！',t);return}if(!own.includes(last))last=own[0];
      const tb=el('stabs','',t);own.forEach(s=>{const b=el('stab'+(s===last?' on':''),s.d[0][0],tb,'button');b.style.setProperty('--c',s.c);b.setAttribute('aria-label',s.ja);b.onclick=()=>{last=s;sfx.tap();draw()}});
      const r=el('four','',t);last.d.forEach((d,k)=>{const n=save.seals[last.id][k],b=el('one'+(n?'':' zero'),sticker(last,k)+`<small>${d[2]}</small><u>${n}</u>`,r,'button');b.dataset.k=k;if(!n){b.disabled=true;return}const s=last;b.onpointerdown=e=>{e.preventDefault();pick(s,k,e,b)};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(s,k,null,b)}}})};
    draw();return draw;
  }

  // ---------- on a marked test: drag a sticker onto the paper, or tap the sticker and then the paper ----------
  async function onPaper(P,c){
    if(!any())return;document.querySelectorAll('.say').forEach(e=>e.remove());
    const box=el('seals','<p>ごほうびの シールを はる？</p>'),msg=box.firstChild;let held=null,ghost=null,from=null;P.classList.add('stickable');W().views.deskLow(.5);
    const drop=()=>{ghost?.remove();ghost=null;held=null;box.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))};
    const move=e=>{if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}};
    const on=e=>{const r=P.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom};
    const stick=(x,y)=>{const[s,k]=held,r=P.getBoundingClientRect(),e=el('stuck',sticker(s,k),P);const m=2.6*rem();e.style.left=Math.min(r.width-m,Math.max(m,x-r.left))/r.width*100+'%';e.style.top=Math.min(r.height-m,Math.max(m,y-r.top))/r.height*100+'%';e.style.rotate=(Math.random()*24-12)+'deg';
      drop();const a=give(c,s,k);msg.innerHTML=`<b class="en">${a.t}</b>`;burst(a.love?['💛','✨','💛']:['✨'],x,y,a.love?14:7);draw();next.textContent='つぎへ'};
    const draw=tray(box,(s,k,e,b)=>{drop();held=[s,k];b.classList.add('held');sfx.pop();if(!e){const r=P.getBoundingClientRect();return stick(r.right-r.width*.25,r.top+r.height*.5)}
      try{b.releasePointerCapture(e.pointerId)}catch{}from=[e.clientX,e.clientY];ghost=el('ghost',sticker(s,k),fx);move(e);msg.textContent='テストの すきな ところに はろう'});
    const next=el('btn hot done','はらない',box,'button');
    const up=e=>{if(!held)return;if(on(e))return stick(e.clientX,e.clientY);if(from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>rem()*2)drop();else{ghost?.remove();ghost=null}from=null};
    const down=e=>{if(held&&!ghost&&on(e)){ghost=el('ghost',sticker(...held),fx);move(e)}};
    const ac=new AbortController(),o={signal:ac.signal};addEventListener('pointermove',move,o);addEventListener('pointerup',up,o);addEventListener('pointerdown',down,o);addEventListener('pointercancel',drop,o);
    // the home button removes the tray without finishing, so stop listening then too
    const iv=setInterval(()=>{if(!box.isConnected){ac.abort();clearInterval(iv)}},500);
    await once([next]);ac.abort();clearInterval(iv);drop();sfx.tap();P.classList.remove('stickable');W().views.desk(.4);box.remove();
  }

  // ---------- to any student ----------
  async function reward(only){
    const w=W();w.teachers.forEach(t=>t.g.visible=false);w.tdesk.visible=true;
    for(;;){
      clear();seat();w.hide([]);let c=only;
      if(!c){w.views.cls(.7);el('head','だれに シールを あげる？');const bs=w.students.map(c=>{const b=el('kid',`<span class="en">${c.s.n}</span>`,undefined,'button');follow(b,c,-.36);return b}),end=el('btn end','おわり',undefined,'button');const i=await once([...bs,end]);sfx.tap();if(i===bs.length){clear();return}c=w.students[i]}
      clear();c.setPose('stand');c.face('happy');w.views.gift(c,.7);await wait(600);
      const box=el('seals wide',`<p><b class="en">${c.s.n}</b> さんに どの シールを あげる？</p>`),msg=box.firstChild;let bub=null,busy=false;
      const draw=tray(box,async(s,k,e,b)=>{if(busy)return;busy=true;bub?.remove();const r=b.getBoundingClientRect(),p=w.headPos(c,-.48),g=el('ghost go',sticker(s,k),fx);g.style.left=r.left+r.width/2+'px';g.style.top=r.top+r.height/3+'px';sfx.pop();await wait(30);g.style.left=p.x+'px';g.style.top=p.y+'px';await wait(430);g.remove();
        const a=give(c,s,k);burst(a.love?['💛','💖','✨']:['✨','⭐'],p.x,p.y,a.love?20:9);bub=fit(el('bubble en',a.t),.8);follow(bub,c,.36,5);msg.innerHTML=s.gold?'とても うれしそう！':a.love?'<b>いちばん すきな シール</b>だったみたい！':`${s.d[k][1]}　＝　${s.d[k][2]}`;draw();busy=false});
      const yn=el('yn','',box),bs=[el('btn',only?'もどる':'ほかの 人に あげる',yn,'button'),...(only?[]:[el('btn hot done','おわり',yn,'button')])];const i=await once(bs);sfx.tap();if(only||i){clear();seat();return}
    }
  }

  // ---------- sticker book ----------
  async function bookPage(c){
    const b=save.book[c.i]||{n:0,l:[]},f=sheet(FAVE[c.i]),s=el('over'),p=el('page',`<img alt="" src="${W().photo(c.i)}"><div><h2 class="en">${c.s.n}</h2><p>${b.n?`<b class="en">I like ${f.like}.</b> ${f.d[0][0]}`:'すきな シールは なにかな？<br>1まい あげると わかるよ'}</p><small>もらった シール　<b>${b.n}</b>まい</small></div><section>${Array.from({length:18},(_,i)=>{const l=b.l[i],q=l&&sheet(l[0]);return q?sticker(q,l[1]):'<span class="gap"></span>'}).join('')}</section>`,s);
    p.style.setProperty('--c',c.s.top);const yn=el('yn','',s),bs=[el('btn','とじる',yn,'button'),el('btn hot',any()?'シールを あげる':'おみせで シールを 買う',yn,'button')];const i=await once(bs);sfx.tap();s.remove();return i;
  }
  async function books(menu,shop){
    for(;;){
      clear();h.music(true);const sh=el('sheet books','<h2>シールちょう</h2>'),gr=el('kids','',sh),bs=W().students.map(c=>{const b=save.book[c.i],l=b?.l.at(-1),q=l&&sheet(l[0]);return el('kidcard',`<img alt="" src="${W().photo(c.i)}"><b class="en">${c.s.n}</b><small>${b?b.n:0}まい</small>${q?sticker(q,l[1]):''}`,gr,'button')});
      const back=el('btn','← もどる',sh,'button'),i=await once([...bs,back]);sfx.tap();if(i===bs.length)return menu();
      if(await bookPage(W().students[i])){if(!any())return shop();h.music(false);await reward(W().students[i])}
    }
  }
  return{any,left,buy,onPaper,reward,books,wear};
}
