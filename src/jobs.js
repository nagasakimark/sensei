// The other school jobs: Question Time, Who Is It?, Board Work and the pencil break.
import {HX} from './hall.js';
import {parse,named} from './data.js';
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
  }

  // ---------- Who Is It? ----------
  // Each fact is one choice from a group: a yes/no pair, or one of several values.
  const chip=f=>`<span class="chip ${f.tone}${f.tag.length>4?' s':''}"><i>${f.icon}</i>${f.tag}</span>`,key=fs=>fs.map(f=>f.s).sort().join('|');
  async function whoTask(D){
    const W=h.W,plan=[[3,2],[4,3],[5,3]];
    for(let n=0;n<plan.length;n++){
      let [kn,fn]=plan[n];clear();seat();el('prog',progress('プリント',plan.length,n));badge();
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

  // ---------- Board Work ----------
  async function boardTask(D){
    const W=h.W;clear();seat();W.tdesk.visible=false;W.views.wall(.8);el('prog',progress('こくばん',4,0));badge();
    const wipe=W.doodles(),pad=el('wipe'),er=el('eraser'),tip=el('tip','<b style="color:var(--ok)">こくばんけし</b>で きれいに しよう');er.style.left='70%';er.style.top='76%';
    await live(new Promise(r=>{let on=false,last=null,snd=0,over=false;
      const go=e=>{er.style.left=e.clientX+'px';er.style.top=e.clientY+'px';if(!on||over)return;const p=W.boardXY(e.clientX,e.clientY);if(!p)return;let q=last||p,d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=Math.max(1,d/40|0),v=0;for(let i=1;i<=m;i++)v=wipe(q[0]+(p[0]-q[0])*i/m,q[1]+(p[1]-q[1])*i/m);last=p;if(performance.now()-snd>170&&d>4){snd=performance.now();sfx.rub()}if(v>.86){over=true;r()}};
      pad.onpointerdown=e=>{on=true;last=null;try{pad.setPointerCapture(e.pointerId)}catch{}go(e)};pad.onpointermove=go;pad.onpointerup=pad.onpointercancel=()=>{on=false;last=null}}));
    W.board('','');sfx.good();burst(['✨'],innerWidth/2,innerHeight/2,14);pad.remove();er.remove();tip.remove();await wait(600);
    const list=[...pickN(D.board.filter(b=>!b.extra),1),...pickN(D.board.filter(b=>b.extra),2)];
    for(let n=0;n<3;n++){
      W.board('','');const S=list[n],tk=parse(S.s),end=tk.at(-1).post,words=tk.map(t=>t.t);clear();el('prog',progress('こくばん',4,n+1));badge();
      const B=el('chalk',`<small>${S.ja}</small><div class="slots en">${words.map(()=>'<span></span>').join('')}<b>${end}</b></div>`),sl=[...B.querySelectorAll('span')];
      const bank=el('bank'),deck=shuffle([...words,...(S.extra?[S.extra]:[])]);if(deck.slice(0,words.length).join()===words.join())deck.reverse();
      const cs=deck.map(w=>el('card',w,bank,'button'));if(words.length>6)B.classList.add('many'),bank.classList.add('many');fit(bank,.96);const at=words.map(()=>null);const tip=n===0&&el('tip','カードを じゅんばんに タッチ！');let miss=0;h.run.total++;window.__t=words;
      await live(new Promise(r=>{
        const draw=()=>sl.forEach((s,i)=>{s.textContent=at[i]===null?'':deck[at[i]];s.className=at[i]===null?'':'in'});let busy=false;
        sl.forEach((s,i)=>s.onclick=()=>{if(busy||at[i]===null)return;cs[at[i]].classList.remove('used');at[i]=null;sfx.tap();draw()});
        cs.forEach((c,k)=>c.onclick=()=>{if(busy||c.classList.contains('used'))return;const i=at.indexOf(null);if(i<0)return;at[i]=k;c.classList.add('used');sfx.chalk();draw();
          if(at.includes(null))return;
          if(at.every((k,i)=>deck[k]===words[i]))return r();
          busy=true;miss++;sfx.bad();if(tip)tip.innerHTML='赤い カードを なおそう';sl.forEach((s,i)=>deck[at[i]]!==words[i]&&s.classList.add('bad'));
          setTimeout(()=>{at.forEach((k,i)=>{if(deck[k]!==words[i]){cs[k].classList.remove('used');at[i]=null}});if(miss>1){const f=at.indexOf(null);cs.forEach((c,k)=>c.classList.toggle('glow',!c.classList.contains('used')&&deck[k]===words[f]))}busy=false;draw()},850*(window.__fast||1))});
      }));
      if(!miss){h.run.got++;cheer()}else h.note(S.s);tip&&tip.remove();bank.remove();B.remove();W.board(S.s,S.ja);sfx.good();burst(['✨','⭐'],innerWidth/2,innerHeight*.45,12);[.8,1,1.25].forEach(p=>babble(S.s,p));const t=el('tip','みんなで よもう！');await wait(2300);t.remove();
    }
    W.tdesk.visible=true;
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
  return{questionTime,whoTask,boardTask,pencils};
}
