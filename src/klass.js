// The class remembers: each student's habit (a mistake that keeps coming back), facts and stickers.
import {KINDS,HABITS,DOTS,kind} from './habits.js';
import {FACTS,byQ,own,says} from './facts.js';
import {DAYS,plain,fixed} from './data.js';
import {SHEETS,sticker,FAVE} from './stickers.js';
export function makeClass(h){
  const {el,once,wait,sfx,babble,clear,burst,save,store,shuffle}=h,W=()=>h.W;
  const rec=c=>save.habit[c.i]||(save.habit[c.i]={step:0,n:0});
  const cur=c=>HABITS[c.s.p][rec(c).step],knows=(c,k)=>HABITS[c.s.p].slice(0,rec(c).step).includes(k);
  const known=c=>save.facts[c.i]||[],learnFact=(c,f)=>{const l=save.facts[c.i]||(save.facts[c.i]=[]);if(!l.includes(f.k)){l.push(f.k);store.set(save);return true}};
  // which mistake does this student make? Their own habit first, never one they have mastered.
  function take(ws,c){let i=ws.findIndex(w=>kind(w)===cur(c));if(i<0)i=ws.findIndex(w=>!knows(c,kind(w)));return i<0?null:ws.splice(i,1)[0]}
  // a question about favorites, birthdays or dreams gets the student's own answer
  function answer(q,rights,c){const f=byQ(q);return f?says(f,own(f,c.s)[1]):rights[0]}
  function personal(q,w,c){
    const f=w&&byQ(q);if(!f)return w;const mine=own(f,c.s)[1],[a,z]=f.s.split('{w}'),full=fixed(w.s,w.cards[0]);if(!full.startsWith(a)||!full.endsWith(z))return w;
    const old=full.slice(a.length,full.length-z.length),bad=plain(w.s.match(/\*[^*]+\*/)[0]);kind(w);
    if(w.cards[0]===old)return[bad,...w.cards.slice(1)].some(x=>x.toLowerCase()===mine.toLowerCase())?w:{...w,cards:[mine,...w.cards.slice(1)]};
    const s=w.s.replace(old,mine);return s===w.s||fixed(s,w.cards[0])!==says(f,mine)?w:{...w,s};
  }
  const dots=(n,full)=>Array.from({length:DOTS},(_,i)=>`<i class="${full||i<n?'on':''}"></i>`).join('');
  // one lesson learned: fill a dot, and celebrate when the habit is gone
  async function learn(bad,c){
    const k=kind(bad);if(k!==cur(c))return;const r=rec(c);r.n++;r.log={s:bad.s,cards:bad.cards};const win=r.n>=DOTS;document.querySelectorAll('.habit').forEach(e=>e.remove());
    const b=el('habit',`<b class="en">${c.s.n}</b> ${KINDS[k].icon} ${KINDS[k].ja}<span class="dots">${dots(r.n)}</span>`);setTimeout(()=>b.remove(),win?3600:2600);sfx.pop();
    if(win){r.step++;r.n=0;delete r.log;h.run.bonus+=500;h.run.mastered=(h.run.mastered||0)+1;store.set(save);W().students.forEach(s=>{s.face('happy');s.hop=.6+Math.random()*.4});c.setPose('cheer');await wait(300);
      const e=el('master',`<small>${KINDS[k].icon} ${KINDS[k].ja}</small><h2><span class="en">${c.s.n}</span> さんは もう だいじょうぶ！</h2><p class="en">I can do it now!</p><em>ボーナス ¥500</em>`);sfx.fan();sfx.clap();babble('I can do it now!',c.s.pit);burst(['🎉','⭐','👏','✨'],innerWidth/2,innerHeight/2,26);await wait(2600);e.remove()}
    store.set(save);
  }
  const slip=(bad,c)=>{if(kind(bad)===cur(c)){rec(c).log={s:bad.s,cards:bad.cards};store.set(save)}}; // the player believed it
  // a mistake from an earlier unit, for the daily review
  function old(D){
    const us=DAYS.filter(u=>save.stars[u.id]&&u.id!==D.id);if(!us.length)return null;
    const all=us.flatMap(u=>[...u.ask.flatMap(q=>q.wrong.map(w=>({...w,q:q.q,u}))),...u.rows.flatMap(r=>r.bad.map(([s,cards])=>({s,cards,q:r.q,pic:r.pic+(r.tag?` (${r.tag})`:''),u})))]).filter(w=>!/\{/.test(w.s+w.cards.join()));
    for(const c of shuffle(W().students).sort((a,b)=>rec(b).n-rec(a).n)){const k=cur(c);if(!k)continue;const l=all.filter(w=>kind(w)===k);if(!l.length)continue;
      const r=rec(c),m=l.find(w=>r.log&&w.s===r.log.s),w=m&&Math.random()<.5?m:shuffle(l)[0];return{c,bad:personal(w.q||'',w,c),q:w.q,pic:w.pic,u:w.u}}
    return null;
  }

  // ---------- class chart and student pages ----------
  const sheet=id=>SHEETS.find(s=>s.id===id);
  const open=()=>FACTS.filter(f=>f.g<=h.now());
  async function page(c){
    const b=save.book[c.i]||{n:0,l:[]},r=rec(c),k=cur(c),fv=sheet(FAVE[(c.s.p+c.s.cls)%12]),kn=known(c),s=el('over'),st=b.l.slice(-9);
    const done=HABITS[c.s.p].slice(0,r.step).map(x=>`<span class="ok">✔ ${KINDS[x].icon} ${KINDS[x].ja}</span>`).join('');
    const p=el('page',`<img alt="" src="${W().photo(c.i)}"><div class="who"><h2 class="en">${c.s.n}</h2>
      <div class="hb">${k?`<b>いまの くせ</b> ${KINDS[k].icon} ${KINDS[k].ja}<span class="dots">${dots(r.n)}</span>${r.log?`<p class="en"><s>${plain(r.log.s.replace('{n}',c.s.n))}</s> → ${fixed(r.log.s.replace('{n}',c.s.n),`<u>${r.log.cards[0]}</u>`)}</p>`:`<p>${DOTS}かい 正しく おしえると なおるよ</p>`}`:'<b>くせは ぜんぶ なおったよ！ すごい！</b>'}${done?`<div>${done}</div>`:''}</div></div>
      <section class="facts">${FACTS.map(f=>{const on=kn.includes(f.k),o=own(f,c.s),lock=f.g>h.now();return`<span class="${on?'on':lock?'lock':''}"><i class="${/^[\d:/]+$/.test(o[0])&&on?'num':''}">${on?o[0]:lock?'🔒':f.icon}</i><b class="en">${on?o[1]:lock?`<small>${f.g}年生</small>`:'？'}</b></span>`}).join('')}</section>
      <section class="stk">${b.n?`<small>シール<br><b>${b.n}</b>まい<br>${fv.d[0][0]} すき</small>`:'<small>シール<br>0まい</small>'}${st.map(l=>{const q=sheet(l[0]);return q?sticker(q,l[1]):''}).join('')}${Array(9-st.length).fill('<span class="gap"></span>').join('')}</section>`,s);
    p.style.setProperty('--c',c.s.top);const yn=el('yn','',s),any=h.SK.any(),i=await once([el('btn','とじる',yn,'button'),el('btn hot',any?'🌟 シールを あげる':'🛍️ シールを 買う',yn,'button')]);sfx.tap();s.remove();return i;
  }
  async function chart(menu,shop){
    for(;;){
      clear();h.music(true);const S=W().students,won=S.reduce((a,c)=>a+rec(c).step,0),F=open(),sh=el('sheet books',`<h2>クラスの みんな<small>なおった くせ ${won}/${S.length*3}　　わかった こと ${S.reduce((a,c)=>a+known(c).length,0)}/${S.length*FACTS.length}</small></h2>`),gr=el('kids','',sh);
      const bs=S.map(c=>{const l=save.book[c.i]?.l.at(-1),q=l&&sheet(l[0]),r=rec(c),k=cur(c);return el('kidcard',`<img alt="" src="${W().photo(c.i)}"><b class="en">${c.s.n}</b><div class="kh">${'⭐'.repeat(r.step)}${k?`<em>${KINDS[k].icon}</em><span class="dots">${dots(r.n)}</span>`:''}</div><small>💬 ${known(c).filter(x=>F.some(f=>f.k===x)).length}/${F.length}</small>${q?sticker(q,l[1]):''}`,gr,'button')});
      const back=el('btn','← もどる',sh,'button'),i=await once([...bs,back]);sfx.tap();if(i===bs.length)return menu();
      if(await page(S[i])){if(!h.SK.any())return shop();h.music(false);await h.SK.reward(S[i])}
    }
  }
  return{take,answer,personal,learn,slip,old,chart,known,learnFact,cur,knows,open};
}
