// The other school jobs: Question Time, Who Is It?, Board Work and the pencil break.
import {HX} from './hall.js';
import {parse,named,plain} from './data.js';
import {FACTS,own,says} from './facts.js';
import {recall} from './pictures.js';
import {kindOf} from './habits.js';
export function makeJobs(h){
  const {el,ui,once,wait,live,sfx,babble,shuffle,pickN,follow,clear,seat,burst,progress,badge,fit,cheer}=h;

  // ---------- Question Time ----------
  async function questionTime(D){
    const W=h.W,qs=pickN(D.asks,D.visit?3:4),kids=pickN(W.students,qs.length),n0=qs.length;
    for(let n=0;n<n0;n++){
      const Q=qs[n],c=kids[n];clear();seat();el('prog',progress('しつもん',n0,n));badge();
      // two friends chatting further down the hall
      const pals=W.students.filter(s=>!kids.includes(s)).slice(0,2);pals.forEach((p,i)=>{p.setPose('stand');p.g.position.set(HX-1.15+i*.62,0,-3.7);p.g.rotation.y=i?-1.1:1.1;p.face(i?'talk':'happy')});
      W.views.hall(n?.01:.01);c.setPose('wave');c.face('happy');c.g.position.set(HX+.05,0,-3.4);const call=el('bubble','先生！');follow(call,c,.36,3);babble('sensei',c.s.pit);
      for(let k=0;k<=22;k++){c.g.position.z=-3.4+3.75*k/22;if(k%5===0)c.hop=.8;await wait(38)}
      call.remove();c.setPose('stand');c.face('talk');const b=el('bubble en ask',`${Q.pic?`<i>${Q.pic}</i>`:''}${Q.q}<small>${Q.ja}</small>`);fit(b,.8);follow(b,c,.36,9.6);await wait(babble(Q.q,c.s.pit)+80);c.face('normal');
      const tip=n===0&&el('tip top','なんて こたえる？');const box=el('reply'),o=shuffle(Q.cards),bs=o.map(t=>el('card',t,box,'button'));const all=o.join('').length;if(all>50)bs.forEach(e=>e.style.fontSize=Math.max(1.35,2.4*50/all)+'rem');let miss=0;h.run.total++;
      window.__t=Q.cards[0];await live(new Promise(r=>bs.forEach((e,i)=>e.onclick=()=>{
        if(o[i]===Q.cards[0])return r();
        miss++;sfx.bad();e.classList.add('no');c.face('confused');c.shake=.5;b.innerHTML=`${o[i].replace(/[.!?]$/,'')}…？<small>${miss>1?Q.why:'あれ？ なにか ちがう みたい'}</small>`;
      })));
      tip&&tip.remove();if(!miss){h.run.got++;cheer()}else h.note(Q.cards[0]);box.remove();b.remove();
      const mine=fit(el('right low',`<b class="en">${Q.cards[0]}</b><small>${Q.why}</small>`),.85);babble(Q.cards[0],.8);sfx.good();c.face('happy');c.setPose('cheer');c.hop=1;await wait(700);
      const t=el('bubble en','Thank you!');follow(t,c,.36,9.6);babble('thank you',c.s.pit);await wait(1250);t.remove();mine.remove();
    }
    if(!D.visit)await aboutYou(D);
  }

  // Somebody wants to know about the teacher. Any answer is right, and the class remembers it.
  async function aboutYou(D){
    const f=shuffle(h.ART.open(D.grade))[0];if(!f)return;const W=h.W,c=shuffle(W.students)[0];clear();seat();badge();W.views.hall(.01);c.setPose('wave');c.face('happy');c.g.position.set(HX+.05,0,-3.4);for(let k=0;k<=22;k++){c.g.position.z=-3.4+3.75*k/22;if(k%5===0)c.hop=.8;await wait(38)}
    c.setPose('stand');const b=el('bubble en ask',`${f.q}<small>${f.ja}</small>`);fit(b,.8);follow(b,c,.36,9.6);await wait(babble(f.q,c.s.pit)+80);const tip=el('tip top','きみの ことを 教えて！ どれでも いいよ'),box=el('reply free'),o=pickN(f.all,4),bs=o.map(x=>el('card',`<i class="${/^[\d:/]+$/.test(x[0])?'num':''}">${x[0]}</i>${x[1]}`,box,'button'));fit(box,.94);window.__t=bs[0].textContent;
    const x=o[await once(bs)];sfx.good();tip.remove();box.remove();b.remove();h.ART.tell(f,x,c);const m=fit(el('right low',`<b class="en">${says(f,x[1])}</b><small>${c.s.n} さんは おぼえて おくよ！</small>`),.85);babble(says(f,x[1]),.8);c.face('happy');c.setPose('cheer');c.hop=1;await wait(800);const t=el('bubble en','Oh, nice! Thank you!');follow(t,c,.36,9.6);babble('oh nice thank you',c.s.pit);await wait(1600);t.remove();m.remove();
  }

  // ---------- Who Is It? ----------
  // Each fact is one choice from a group: a yes/no pair, or one of several values.
  const chip=f=>`<span class="chip ${f.tone}${f.tag.length>4?' s':''}"><i>${f.icon}</i>${f.tag}</span>`,key=fs=>fs.map(f=>f.s).sort().join('|');
  async function whoTask(D){
    const W=h.W,plan=[[3,2],[4,3],[5,3]];
    for(let n=0;n<plan.length;n++){
      let [kn,fn]=plan[n];clear();seat();el('prog',progress('プリント',plan.length,n));badge();if(n===2&&await friends())continue;
      const slots=shuffle(D.slots),pairs=shuffle(D.pairs),groups=[...slots,...pairs],G=groups.slice(0,fn),spare=slots.length?[]:pairs.slice(fn,fn+3);
      const target=G.map((g,i)=>D.pairs.includes(g)?g[i===0?0:i===1?1:Math.random()*2|0]:g[Math.random()*g.length|0]),seen=new Set([key(target)]),sets=[target];
      if(kn===5&&G.some(g=>g.some(f=>f.tag.length>5)))kn=4;
      for(let t=0;sets.length<kn&&t<300;t++){const f=[...target];let i=(sets.length-1+(t>60?t:0))%fn;const change=i=>{if(spare.length&&Math.random()<.35)f[i]=spare[Math.random()*spare.length|0][f[i].tone==='y'?0:1];else{const o=G[i].filter(v=>v!==target[i]);f[i]=o[Math.random()*o.length|0]}};change(i);if(sets.length>2&&Math.random()<.5)change((i+1)%fn);if(new Set(f.map(v=>v.s)).size===fn&&!seen.has(key(f))){seen.add(key(f));sets.push(f)}}
      const kids=pickN(W.students,sets.length),who=shuffle(sets),gap=sets.length>4?.99:1.14;
      W.students.forEach(s=>{if(!kids.includes(s))s.g.visible=false});W.hide(W.students.filter(s=>!kids.includes(s)));W.views.lineup(n?.4:.9);W.hide(W.students.filter(s=>!kids.includes(s)));
      kids.forEach((c,i)=>{c.setPose('stand');c.face('normal');c.g.position.set((i-(kids.length-1)/2)*gap,0,2.0);c.hop=1});
      const P=el('slip',`<div>なまえ <u>${'？'}</u></div><p class="en">${target.map(f=>`<span>${f.s}</span>`).join('')}<b>Who am I?</b></p>`);fit(P,.94);sfx.paper();babble('who am i?',1);
      if(n===0)await wait(500);
      const bs=kids.map((c,i)=>{const b=el('think','<div>'+who[i].map(chip).join('')+'</div>',ui,'button');b.setAttribute('aria-label',c.s.n);follow(b,c,.4,9);return b});
      const tip=n===0&&el('tip top','なまえが ない プリント！ だれの かな？');let miss=0;h.run.total++;
      const w=window.__t=who.indexOf(target);
      await live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{
        if(b.classList.contains('no'))return;if(i===w)return r();
        miss++;sfx.bad();b.classList.add('no');kids[i].shake=.6;kids[i].face('confused');
        const cs=[...b.querySelectorAll('.chip')];who[i].forEach((f,k)=>{if(!target.some(x=>x.s===f.s))cs[k].classList.add('bad')});
        P.querySelectorAll('span').forEach((s,k)=>s.classList.toggle('look',!who[i].some(x=>x.s===target[k].s)));
        if(tip)tip.innerHTML='ちがう ところを くらべて みよう';
      })));
      if(!miss){h.run.got++;cheer()}tip&&tip.remove();const c=kids[w];P.querySelectorAll('span').forEach(s=>s.classList.remove('look'));P.querySelector('u').innerHTML=`<em class="en">${c.s.n}</em>`;bs.forEach((b,i)=>i===w?b.classList.add('yes'):b.classList.add('hide'));
      c.setPose('cheer');c.face('happy');c.hop=1;kids.forEach(k=>k!==c&&k.face('happy'));sfx.good();const p=W.headPos(c,0);burst(['✨','⭕','🎉'],p.x,p.y,14);await wait(500);bs[w].remove();const t=el('bubble en',`I'm ${c.s.n}!`);follow(t,c,.4,7);babble("i'm "+c.s.n,c.s.pit);await wait(1500);t.remove();
    }
    W.hide([]);
  }

  // The class quiz: no clues, only what the player has found out by talking.
  async function friends(){
    const W=h.W,K=h.KL,know=c=>FACTS.filter(f=>K.known(c).includes(f.k)),ks=shuffle(W.students.filter(c=>know(c).length>1));if(ks.length<3)return false;
    const val=(f,c)=>own(f,c.s)[1];let pick=null;for(const c of ks){const fs=pickN(know(c),2),kids=[c,...ks.filter(o=>o!==c&&fs.some(f=>val(f,o)!==val(f,c)))].slice(0,4);if(kids.length>2){pick={c,fs,kids:shuffle(kids)};break}}if(!pick)return false;
    const{c,fs,kids}=pick;W.views.lineup(.5);W.hide(W.students.filter(s=>!kids.includes(s)));kids.forEach((k,i)=>{k.setPose('stand');k.g.position.set((i-(kids.length-1)/2)*1.14,0,2);k.hop=1});
    const P=el('slip',`<div>なまえ <u>？</u></div><p class="en">${fs.map(f=>`<span>${says(f,val(f,c))}</span>`).join('')}<b>Who am I?</b></p>`);fit(P,.94);sfx.paper();const tip=el('tip top','ヒントなし！ みんなと 話した ことを 思い出そう');
    const bs=kids.map(k=>{const b=el('think',`<div class="nm en">${k.s.n}</div>`,ui,'button');follow(b,k,.4,9);return b});let miss=0;h.run.total++;const w=window.__t=kids.indexOf(c);
    await live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('no'))return;if(i===w)return r();miss++;sfx.bad();b.classList.add('no');kids[i].shake=.6;bs.forEach((b,j)=>b.innerHTML='<div>'+fs.map(f=>{const o=own(f,kids[j].s),k=K.known(kids[j]).includes(f.k);return`<span class="chip y s"><i>${k?o[0].length>4?f.icon:o[0]:'？'}</i>${k?o[1].split(' ').slice(-1)[0]:''}</span>`}).join('')+'</div>');tip.textContent='ノートを 見て みよう'})));
    if(!miss){h.run.got++;h.run.bonus+=300;cheer()}tip.remove();P.querySelector('u').innerHTML=`<em class="en">${c.s.n}</em>`;bs.forEach(b=>b.remove());c.setPose('cheer');c.face('happy');c.hop=1;sfx.good();const p=W.headPos(c,0);burst(['💛','✨'],p.x,p.y,14);const t=el('bubble en','You know me!');follow(t,c,.4,7);babble('you know me',c.s.pit);await wait(1900);t.remove();return true;
  }

  // ---------- Board Work ----------
  // put the word cards in order; the answer comes back as the number of misses
  async function order(B,sl,words,extra,first){
    const bank=el('bank'),deck=shuffle([...words,...(extra?[extra]:[])]);if(deck.slice(0,words.length).join()===words.join())deck.reverse();
    const cs=deck.map(w=>el('card',w,bank,'button'));if(words.length>6)B.classList.add('many'),bank.classList.add('many');fit(bank,.96);const at=words.map(()=>null);const tip=first&&el('tip','カードを じゅんばんに タッチ！');let miss=0;h.run.total++;window.__t=words;
    await live(new Promise(r=>{
      const draw=()=>sl.forEach((s,i)=>{s.textContent=at[i]===null?'':deck[at[i]];s.className=at[i]===null?'':'in'});let busy=false;
      sl.forEach((s,i)=>s.onclick=()=>{if(busy||at[i]===null)return;cs[at[i]].classList.remove('used');at[i]=null;sfx.tap();draw()});
      cs.forEach((c,k)=>c.onclick=()=>{if(busy||c.classList.contains('used'))return;const i=at.indexOf(null);if(i<0)return;at[i]=k;c.classList.add('used');sfx.chalk();draw();
        if(at.includes(null))return;
        if(at.every((k,i)=>deck[k]===words[i]))return r();
        busy=true;miss++;sfx.bad();if(tip)tip.innerHTML='赤い カードを なおそう';sl.forEach((s,i)=>deck[at[i]]!==words[i]&&s.classList.add('bad'));
        setTimeout(()=>{at.forEach((k,i)=>{if(deck[k]!==words[i]){cs[k].classList.remove('used');at[i]=null}});if(miss>1){const f=at.indexOf(null);cs.forEach((c,k)=>c.classList.toggle('glow',!c.classList.contains('used')&&deck[k]===words[f]))}busy=false;draw()},850*(window.__fast||1))});
    }));
    tip&&tip.remove();bank.remove();return miss;
  }
  async function boardTask(D){
    const W=h.W;clear();seat();W.tdesk.visible=false;W.views.wall(.8);el('prog',progress('こくばん',4,0));badge();
    const wipe=W.doodles(),pad=el('wipe'),er=el('eraser'),tip=el('tip','<b style="color:var(--ok)">こくばんけし</b>で きれいに しよう');er.style.left='70%';er.style.top='76%';
    await live(new Promise(r=>{let on=false,last=null,snd=0,over=false;
      const go=e=>{er.style.left=e.clientX+'px';er.style.top=e.clientY+'px';if(!on||over)return;const p=W.boardXY(e.clientX,e.clientY);if(!p)return;let q=last||p,d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=Math.max(1,d/40|0),v=0;for(let i=1;i<=m;i++)v=wipe(q[0]+(p[0]-q[0])*i/m,q[1]+(p[1]-q[1])*i/m);last=p;if(performance.now()-snd>170&&d>4){snd=performance.now();sfx.rub()}if(v>.86){over=true;r()}};
      pad.onpointerdown=e=>{on=true;last=null;try{pad.setPointerCapture(e.pointerId)}catch{}go(e)};pad.onpointermove=go;pad.onpointerup=pad.onpointercancel=()=>{on=false;last=null}}));
    W.board('','');sfx.good();burst(['✨'],innerWidth/2,innerHeight/2,14);pad.remove();er.remove();tip.remove();await wait(600);
    const list=[...pickN(D.board.filter(b=>!b.extra),1),...pickN(D.board.filter(b=>b.extra),2)];
    for(let n=0;n<3;n++){
      W.board('','');const L0=list[n],who=W.students[n].s.n,S={...L0,s:named(L0.s,who),ja:named(L0.ja,who)},tk=parse(S.s),end=tk.at(-1).post,words=tk.map(t=>t.t);clear();el('prog',progress('こくばん',4,n+1));badge();
      const B=el('chalk',`<small>${S.ja}</small><div class="slots en">${words.map(()=>'<span></span>').join('')}<b>${end}</b></div>`),sl=[...B.querySelectorAll('span')];
      const miss=await order(B,sl,words,S.extra,n===0);
      if(!miss){h.run.got++;cheer()}else h.note(S.s);B.remove();W.board(S.s,S.ja);sfx.good();burst(['✨','⭐'],innerWidth/2,innerHeight*.45,12);[.8,1,1.25].forEach(p=>babble(S.s,p));const t=el('tip','みんなで よもう！');await wait(2300);t.remove();
    }
    W.tdesk.visible=true;
  }


  // ---------- Make the Test ----------
  const askable=q=>/^[A-Z][\x20-\x7e]*\?$/.test(q.q)&&!/[.?!] /.test(q.q)&&q.q.split(' ').length>2&&q.q.split(' ').length<9&&q.wrong.length>1;
  const testable=D=>D.ask.filter(askable);
  const line=(w,x)=>w.s.replace(/\*[^*]+\*/,x).replace(/_/g,' ');
  async function makeTest(D){
    const W=h.W,qs=pickN(testable(D),2),made=[],P=k=>{el('prog',progress('テストづくり',4,k));badge()},nm=t=>named(t,W.students[0].s.n);
    clear();seat();W.tdesk.visible=false;W.board('','');W.views.wall(.8);
    const e=el('intro',`<small>テストづくり</small><h2>きみが テストを つくる！</h2><p>① しつもんを つくる　② 正しい 答えを えらぶ<br>③ <b style="color:var(--ok)">ひっかけの 答え</b>を つくる</p>`);await once([el('big','つくる！',e,'button')]);sfx.tap();
    for(let n=0;n<qs.length;n++){
      const Q=qs[n],w=shuffle(Q.wrong)[0],right=nm(line(w,w.cards[0])),tk=parse(Q.q),words=tk.map(t=>t.t);clear();W.board('','');P(n*2);
      // 1. the question
      const decoy=['is','do','what','you','like','can','are'].find(x=>!words.some(v=>v.toLowerCase()===x)),B=el('chalk',`<small>${Q.ja.replace(/[？?]$/,'')}？</small><div class="slots en">${words.map(()=>'<span></span>').join('')}<b>?</b></div>`);
      let miss=await order(B,[...B.querySelectorAll('span')],words,words.length<7?decoy:null,n===0);if(!miss)h.run.got++;B.remove();W.board(Q.q,Q.ja);sfx.good();babble(Q.q,.8);await wait(900);
      // 2. the right answer
      clear();P(n*2);const other=shuffle(D.ask.filter(q=>q!==Q&&!Q.right.some(r=>q.right.includes(r))).flatMap(q=>q.right)).map(nm).find(r=>r!==right&&!Q.right.map(nm).includes(r))||nm(line(Q.wrong[1],Q.wrong[1].cards[1])),bad1=nm(plain(shuffle(Q.wrong)[0].s));
      let tip=el('tip top','<b style="color:var(--ok)">正しい 答え</b>は どれ？'),box=el('reply'),o=shuffle([right,other,bad1]),bs=o.map(t=>el('card',t,box,'button'));if(o.join('').length>50)bs.forEach(b=>b.style.fontSize=Math.max(1.35,2.4*50/o.join('').length)+'rem');h.run.total++;miss=0;window.__t=right;
      await live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{if(o[i]===right)return r();miss++;sfx.bad();b.classList.add('no')})));if(!miss)h.run.got++;sfx.good();
      // 3. swap one word to make a wrong answer
      clear();P(n*2+1);const gap=nm(w.s).split(' ').map(t=>t.includes('*')?`<u>${w.cards[0]}</u>${t.replace(/.*\*/,'')}`:t.replace(/_/g,' ')).join(' ');
      const F=el('swap',`<p>赤い ことばを かえて、<b style="color:var(--ok)">ひっかけの 答え</b>を つくろう</p><div class="ab en"><b>A</b>${right}</div><div class="ab en"><b>B</b><span>${gap}</span></div>`),cw=shuffle([plain(w.s.match(/\*[^*]+\*/)[0]),w.cards[1],w.cards[2],w.cards[0]].map(nm)),cb=el('cards','',F),cs=cw.map(t=>el('card',t,cb,'button'));let pick;fit(F.lastChild.previousSibling,.8);
      window.__t=cw.find(x=>x!==w.cards[0]);await live(new Promise(r=>cs.forEach((b,i)=>b.onclick=()=>{if(cw[i]===w.cards[0]){sfx.bad();b.classList.add('no');F.querySelector('p').innerHTML='それは <b style="color:var(--ok)">正しい 答え</b>だよ！　ちがう ことばに しよう';return}pick=cw[i];r()})));
      const u=F.querySelector('u'),wrong=nm(line(w,pick));u.textContent=pick;u.className='new';sfx.pen();cb.remove();await wait(900);made.push({Q,right,wrong,w,kind:kindOf(pick,w.cards[0])});
    }
    // the class takes the test
    clear();W.tdesk.visible=true;seat();W.students.forEach(c=>c.setPose('write'));W.views.cls(.8);const g=el('intro','<h2>テスト スタート！</h2><p>みんな がんばって いるよ…</p>');sfx.bell2();await wait(1900);g.remove();
    for(let n=0;n<made.length;n++){
      const m=made[n],ab=Math.random()<.5,R=ab?'A':'B',X=ab?'B':'A';clear();seat();
      el('q list',`<b class="en">${m.Q.q}</b><div class="en"><span><i>A</i>${ab?m.right:m.wrong}</span><span><i>B</i>${ab?m.wrong:m.right}</span></div>`);
      // a close word fools people, and so does the mistake a student still makes. A silly word fools nobody.
      const easy=m.kind==='word',weak=shuffle(W.students.filter(c=>h.KL.cur(c)===m.kind)).slice(0,2),rest=shuffle(W.students.filter(c=>!weak.includes(c)&&!h.KL.knows(c,m.kind))),out=easy?[]:[...weak,...rest].slice(0,2+(Math.random()*2|0)+(weak.length>1?1:0));
      const bs=W.students.map(c=>{const bad=out.includes(c),b=el('kid ans '+((bad?X:R)==='A'?'a':'b'),`<span>${bad?X:R}</span>`,ui,'button');b.setAttribute('aria-label',c.s.n);follow(b,c,.42+(.9-c.home[1])*.11);c.setPose('raise');return b});sfx.hands();window.__t=out.map(c=>c.i);
      if(!out.length){const t=el('right low',`<b style="font:900 2.2rem 'Zen Maru'">みんな 正解！</b><small>ひっかけが かんたんすぎたかも。 にている ことばを えらんで みよう</small>`);W.students.forEach(c=>c.face('happy'));sfx.good();await wait(3000);t.remove();continue}
      h.run.bonus+=out.length*100;const tip=el('tip',`ひっかけ 大せいこう！ まちがえた <b style="color:var(--ok)">${out.length}人</b>を タッチ`);let left=out.length;h.run.total++;let miss=0;
      await live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{const c=W.students[i];if(b.classList.contains('ok'))return;if(!out.includes(c)){miss++;sfx.bad();c.shake=.5;tip.innerHTML=`${c.s.n} さんは <b style="color:var(--ok)">あって いるよ</b>`;return}
        b.classList.add('ok');b.firstChild.textContent=R;c.face('happy');c.hop=1;sfx.good();if(!--left)r();else tip.innerHTML=`あと <b style="color:var(--ok)">${left}人</b>`})));
      if(!miss){h.run.got++;cheer()}tip.remove();h.note(m.right);const y=fit(el('right low',`<b class="en">${m.right}</b><small>${m.w.why}</small>`),.8);[.8,1,1.25].forEach(p=>babble(m.right,p));const L=out.find(c=>h.KL.cur(c)===m.kind);await wait(1500);if(L)await h.KL.learn({...m.w,kind:m.kind},L);else await wait(600);y.remove();
    }
  }

  // ---------- Talk at break time ----------
  // "You like pizza, right?" Answer with the right short answer; saying no means they will ask again.
  async function remember(c,k){
    const m=h.save.me[k],R=recall(k,m.v),b=fit(el('bubble en',R.q),.6);follow(b,c,.36,5);c.face('talk');await wait(babble(R.q,c.s.pit)+150);c.face('happy');
    const p=el('panel',`<p>${c.s.n} さん、先生の ことを おぼえて いたよ！</p>`),o=shuffle([R.yes,R.bad,R.no]),bs=o.map(t=>el('ask1',`<span><b class="en">${t}</b></span>`,p,'button'));let miss=0;h.run.total++;let a;
    await live(new Promise(r=>bs.forEach((e,i)=>e.onclick=()=>{if(o[i]===R.bad){miss++;sfx.bad();e.classList.add('no');p.querySelector('p').textContent='しつもんの ことばに あわせて こたえよう';return}a=o[i];r()})));if(!miss)h.run.got++;p.remove();
    const no=a===R.no,me=el('mine en',a);babble(a,.8);sfx.good();await wait(900);b.innerHTML=no?'Oh, sorry!':'I knew it!';babble(b.textContent,c.s.pit);c.hop=1;if(no)delete h.save.me[k];else burst(['💛','✨'],innerWidth*.4,innerHeight*.45,10);h.store.set(h.save);await wait(1300);me.remove();b.remove();
  }
  async function chat(D){
    const W=h.W,K=h.KL,F=FACTS.filter(f=>f.g<=Math.max(3,D.grade));clear();seat();W.tdesk.visible=true;W.views.cls(.7);
    el('head','だれと 話す？');const bs=W.students.map(c=>{const n=F.filter(f=>K.known(c).includes(f.k)).length,b=el('kid',`<span class="en">${c.s.n}<small>${n>=F.length?'★':n+'/'+F.length}</small></span>`,ui,'button');follow(b,c,-.36);return b}),c=W.students[await once(bs)];sfx.tap();
    clear();c.setPose('stand');c.face('happy');W.views.gift(c,.7);await wait(650);let hi=el('bubble en','Hello, Sensei!');follow(hi,c,.36,5);babble('hello sensei',c.s.pit);c.setPose('wave');await wait(1100);hi.remove();c.setPose('stand');
    const mk=h.ART.memory();if(mk&&Math.random()<.7)await remember(c,mk);
    const news=shuffle(F.filter(f=>!K.known(c).includes(f.k))),olds=shuffle(F.filter(f=>K.known(c).includes(f.k)));let last=null;
    for(let n=0;n<2;n++){
      const ch=[...news,...olds].slice(0,3),p=el('panel',`<p>${c.s.n} さんに 聞いて みよう　${n+1}/2</p>`),qb=ch.map(f=>el('ask1',`<i>${f.icon}</i><span><b class="en">${f.q}</b><small>${f.ja}</small></span>`,p,'button')),f=ch[await once(qb)];sfx.tap();p.remove();last=f;
      const mine=fit(el('mine en',f.q),.5);babble(f.q,.8);c.face('think');await wait(1300);mine.remove();
      const o=own(f,c.s),t=says(f,o[1]),b=fit(el('bubble en',t),.6);follow(b,c,.36,5);c.face('talk');await wait(babble(t,c.s.pit)+200);c.face('normal');
      const p2=el('panel',`<p>📒 ノートに メモしよう。 どれかな？</p><div class="pics"></div>`),opt=shuffle([o,...pickN(f.all.filter(x=>x!==o),3)]),pb=opt.map(x=>el('pic1'+(x[0].length>3&&/\d/.test(x[0])?' num':''),x[0],p2.lastChild,'button'));let miss=0;h.run.total++;window.__t=o[0];
      await live(new Promise(r=>pb.forEach((e,i)=>e.onclick=()=>{if(opt[i]===o)return r();miss++;sfx.bad();e.classList.add('no');c.shake=.5;babble(t,c.s.pit)})));if(!miss)h.run.got++;
      const fresh=K.learnFact(c,f);sfx.pen();c.face('happy');c.hop=1;b.remove();p2.innerHTML=`<p>📒 ${fresh?'あたらしい ことが わかった！':'おぼえて いたね！'}</p><div class="memo"><i>${o[0]}</i><b class="en">${o[1]}</b></div>`;burst(fresh?['📒','✨']:['✨'],innerWidth*.72,innerHeight*.6,8);const i=news.indexOf(f);if(i>=0)news.splice(i,1);else olds.splice(olds.indexOf(f),1);await wait(1500);p2.remove();
    }
    // now the student asks, and any answer is right. The class remembers it.
    const nw=h.ART.open(D.grade);if(nw.length&&!nw.includes(last))last=shuffle(nw)[0];const b=el('bubble en',last.q);follow(b,c,.36,5);c.face('talk');babble(last.q,c.s.pit);await wait(700);c.face('normal');const mineO=own(last,c.s),opt=shuffle([mineO,...pickN(last.all.filter(x=>x!==mineO),3)]),p=el('panel',`<p>こんどは きみの 番！ 自由に こたえよう</p>`),ab=opt.map(x=>el('ask1',`<i class="${/^[\d:/]+$/.test(x[0])?'num':''}">${x[0]}</i><span><b class="en">${says(last,x[1])}</b></span>`,p,'button')),x=opt[await once(ab)];sfx.tap();p.remove();b.remove();
    const me=fit(el('mine en',says(last,x[1])),.5);babble(says(last,x[1]),.8);h.ART.tell(last,x,c);await wait(1100);const same=x===mineO,r=el('bubble en',same?'Really? Me, too!':['Oh, nice!','That\'s cool!','Good!'][Math.random()*3|0]);follow(r,c,.36,5);c.face('happy');c.setPose('cheer');c.hop=1;babble(same?'me too':'nice',c.s.pit);sfx.good();if(same)burst(['💛','✨'],innerWidth*.4,innerHeight*.45,12);await wait(1700);me.remove();r.remove();h.run.bonus+=200;
  }

  // ---------- pencil break: no English, just a rest ----------
  async function pencils(){
    const W=h.W;clear();seat();W.views.desk(.7);let nice=0;const cols=['#ffb400','#3a86d8','#e2473c'];el('head','ひとやすみ：えんぴつを けずろう');
    for(let n=0;n<3;n++){
      const box=el('sharp'),btn=el('big hold','おして けずる',ui,'button');let p=0,on=false,done=false,last=0;
      const draw=()=>{const s=Math.max(0,p-1.12)*330,tip=Math.min(1,p)*92,x0=70+s*1.0;box.innerHTML=`<svg viewBox="0 0 900 260"><rect x="560" y="26" width="270" height="208" rx="34" fill="#2f9ec4"/><rect x="560" y="176" width="270" height="58" rx="26" fill="#227a99"/><circle cx="586" cy="118" r="36" fill="#14333f"/><rect x="640" y="56" width="150" height="66" rx="16" fill="#d9f4ff"/><g transform="translate(${on?Math.sin(performance.now()/18)*2:0} 0)"><rect x="${x0}" y="92" width="${430-s}" height="52" fill="${cols[n]}"/><rect x="${x0}" y="110" width="${430-s}" height="16" fill="#fff" opacity=".35"/><rect x="${x0-34}" y="92" width="36" height="52" fill="#c4ccd4"/><rect x="${x0-62}" y="92" width="32" height="52" rx="12" fill="#ff9db4"/><path d="M500 92L${500+tip} ${118-(1-Math.min(1,p))*22}V${118+(1-Math.min(1,p))*22}L500 144Z" fill="#f3d2a2"/>${p>.55?`<path d="M${500+tip-30*Math.min(1,p)} ${118-9}L${500+tip} 118L${500+tip-30*Math.min(1,p)} ${118+9}Z" fill="#33333c"/>`:''}</g></svg><div class="gauge"><u></u><i style="left:${Math.min(100,p/1.5*100)}%"></i></div>`};draw();
      await live(new Promise(r=>{const stop=()=>{if(!on||done)return;on=false;done=p>.25;if(done)r();else draw()};
        const step=t=>{if(!box.isConnected||done)return;requestAnimationFrame(step);if(!on){last=t;return}const dt=Math.min(.05,(t-last)/1000);last=t;const b=p;p+=dt*(.62+n*.16);if((p*9|0)!==(b*9|0)){sfx.grind();const e=el('shave','',box);e.style.setProperty('--x',(Math.random()*90-60)+'px')}draw();if(p>=1.5){done=true;on=false;r()}};requestAnimationFrame(step);
        btn.onpointerdown=e=>{e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch{}on=true};btn.onpointerup=btn.onpointercancel=stop;btn.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();on=true}};btn.onkeyup=stop;window.__sharp=v=>{p=v;draw();done=true;r()}}));
      btn.remove();const ok=p>=.88&&p<=1.12;draw();if(ok){nice++;sfx.good();burst(['✨'],innerWidth/2,innerHeight*.4,12)}else sfx.bad();const t=el('right low',`<b style="font:900 2.5rem 'Zen Maru'">${ok?'ピカピカ！':p<.88?'まだ まるいよ':'みじかく なっちゃった！'}</b>`);await wait(950);t.remove();box.remove();
    }
    h.run.bonus+=nice*100;if(nice){const t=el('right',`<b style="font:900 2.5rem 'Zen Maru'">ボーナス ¥${nice*100}</b>`);sfx.coin();await wait(1000);t.remove()}
  }
  return{questionTime,whoTask,boardTask,pencils,makeTest,chat,testable};
}
