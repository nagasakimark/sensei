// The six special days: school events and holidays. Each has one game of its own; the English is in units/special-days.txt.
import {SHEETS,sheetView} from './stickers.js';
export const COSTUME={sports:['red'],trip:[],festival:['party','cat','flower','wizard','frog','crown'],halloween:['witch','ghost','pumpkin','cat','wizard','dragon'],christmas:['santa','deer'],easter:['bunny','chick','flower']};
const NAME={witch:'a witch',ghost:'a ghost',pumpkin:'a pumpkin',cat:'a black cat',wizard:'a wizard',dragon:'a dragon'};
const NUM=['zero','one','two','three','four','five'],cap=s=>s[0].toUpperCase()+s.slice(1);
export function makeEvents(h){
  const {el,ui,fx,once,wait,live,sfx,babble,shuffle,pickN,follow,clear,seat,burst,progress,badge,fit,cheer,save,store}=h,W=()=>h.W;
  const prog=(t,n,k)=>{el('prog',progress(t,n,k));badge()};
  let on=null;
  // costumes and decorations go on for the day and come off afterwards
  function dress(k){if(on===k)return;if(on){W().decorate('x_'+on,false);W().students.forEach(c=>c.wear(null))}on=k||null;if(!k)return;W().decorate('x_'+k,true);const l=COSTUME[k];if(l.length)W().students.forEach((c,i)=>c.wear(l[(i*5+(i>>2))%l.length]))}

  // ---------- Sports Day: a relay. Call the right command and the runner clears the course ----------
  async function race(D){
    const w=W(),me=pickN(w.students,3),rival=w.students.find(c=>!me.includes(c)),X0=60,GAP=3,cmds=[];rival.wear('white');
    while(cmds.length<9){const g=D.game[Math.random()*D.game.length|0];if(!cmds.slice(-3).includes(g))cmds.push(g)}
    clear();w.field(true);const crowd=w.students.filter(c=>!me.includes(c)&&c!==rival);
    const place=leg=>{w.students.forEach(c=>c.setPose('stand'));crowd.forEach((c,i)=>{c.g.position.set(X0-1.5+i*1.75,0,-2.5);c.g.rotation.y=0;c.setPose(i%2?'cheer':'stand');c.face('happy')});me.forEach((c,i)=>{c.g.rotation.y=Math.PI/2;c.g.position.set(i===leg?X0:X0-30,0,1)});rival.g.rotation.y=Math.PI/2};
    place(0);w.track(X0+1);const s=el('intro',`<small>うんどうかい</small><h2>赤組 リレー！</h2><p>絵を 見て、英語で かけ声を かけよう。<br>白組より 先に ゴール できるかな？</p>`);await once([el('big','よーい、ドン！',s,'button')]);sfx.bell2();s.remove();
    let rp=0,over=false,won=null;const meter=el('meter2','<b>🚩</b><i class="r">赤</i><i class="w">白</i>'),show=(p)=>{meter.children[1].style.left=6+p/9*84+'%';meter.children[2].style.left=6+Math.min(9,rp)/9*84+'%'};let mp=0;
    // the white team keeps running, at a pace that leaves time to read
    (async()=>{rival.setPose('run');while(!over){await wait(50);rp+=50/7200;const leg=Math.floor(Math.min(8.99,mp)/3);rival.g.position.set(X0+Math.max(-3,Math.min(12,(rp-leg*3)*GAP)),0,-.35);if(rival.hop<=0)rival.hop=.5;show(mp)}})();
    for(let n=0;n<9;n++){
      const leg=n/3|0,c=me[leg],g=cmds[n];if(n%3===0){if(n){sfx.good();place(leg)}w.props(cmds.slice(n,n+3).map((g,i)=>[g[0],X0+(i+.8)*GAP]))}
      const x0=n%3?X0+(n%3-1+.8)*GAP-.75:X0,x1=X0+(n%3+.8)*GAP-.75;c.setPose('run');c.face('normal');
      for(let k=1;k<=14;k++){c.g.position.x=x0+(x1-x0)*k/14;mp=n+(k/14)*.7;w.track(c.g.position.x+1);if(k%3===0)c.hop=.6;await wait(42)}
      c.setPose('stand');c.face('think');clearUI(meter);const q=el('q',`<b>${g[0]}</b><small>${g[2]}</small>`),box=el('reply'),opt=shuffle([g,...pickN(D.game.filter(x=>x!==g),2)]),bs=opt.map(o=>el('card',o[1],box,'button'));let miss=0;h.run.total++;window.__t=g[1];
      await live(new Promise(r=>bs.forEach((b,i)=>b.onclick=()=>{if(opt[i]===g)return r();if(b.classList.contains('no'))return;miss++;rp+=.12;b.classList.add('no');sfx.bad();c.face('confused');c.shake=.6})));if(!miss)h.run.got++;else h.note(g[1]);
      box.remove();q.remove();sfx.good();const y=fit(el('right low',`<b class="en">${g[1]}</b>`),.6);babble(g[1],1);c.face('happy');const p=w.headPos(c,0);burst([g[0],'✨'],p.x+60,p.y,9);
      const E=g[1];c.setPose(/Dance|Throw/.test(E)?'cheer':/Eat/.test(E)?'offer':'stand');c.hop=1;if(/Turn/.test(E)){for(let k=1;k<=10;k++){c.g.rotation.y=Math.PI/2+Math.PI*2*k/10;await wait(45)}}else await wait(/Stop/.test(E)?350:480);
      if(/Jump/.test(E))for(let k=1;k<=6;k++){c.g.position.x+=.2;await wait(35)}y.remove();mp=n+1;if(n===8){for(let k=1;k<=10;k++){c.g.position.x+=.12;w.track(c.g.position.x+1);await wait(35)}}
    }
    won=rp<9;over=true;clear();w.students.forEach(c=>{c.face('happy');c.hop=1});me.forEach((c,i)=>{c.g.rotation.y=0;c.setPose('cheer');c.g.position.set(X0+7.4+i*.9,0,1)});rival.g.rotation.y=0;rival.setPose('stand');rival.g.position.set(X0+10.4,0,1);w.props([]);w.track(X0+8.8);
    const e=el('master',`<small>${won?'1い':'2い'}</small><h2>${won?'赤組の かち！':'おしい！ あと すこし！'}</h2><p class="en">${won?'We did it!':'Nice run!'}</p>${won?'<em>ボーナス ¥500</em>':''}`);if(won)h.run.bonus+=500;sfx.fan();sfx.clap();burst(['🎉','🚩','✨','👏'],innerWidth/2,innerHeight/2,26);await wait(2900);e.remove();
    rival.wear('red');w.field(false);seat();
  }
  const clearUI=keep=>document.querySelectorAll('.reply,.q,.right').forEach(e=>e!==keep&&e.remove());

  // ---------- School trip: drive the bus ----------
  async function map(D){
    const w=W(),C=5,R=4,S=132,ks=pickN(w.students,3),DX=[0,1,0,-1],DY=[-1,0,1,0];let pos=[0,3],dir=0;clear();seat();w.views.cls(.6);
    const cells=[];for(let x=0;x<C;x++)for(let y=0;y<R;y++)if(!(x===0&&y===3))cells.push([x,y]);const at=shuffle(cells).slice(0,8),pl=D.game.slice(0,8).map((g,i)=>({g,x:at[i][0],y:at[i][1]}));
    const best=(from,d,t)=>{const seen=new Set(),q=[[...from,d,0,null]];while(q.length){const[x,y,o,n,f]=q.shift(),k=x+','+y+','+o;if(seen.has(k))continue;seen.add(k);if(x===t.x&&y===t.y)return[n,f];const a=x+DX[o],b=y+DY[o];if(a>=0&&b>=0&&a<C&&b<R)q.push([a,b,o,n+1,f||'Go straight.']);q.push([x,y,(o+1)%4,n+1,f||'Turn right.'],[x,y,(o+3)%4,n+1,f||'Turn left.'])}};
    const M=el('map');let turn=0;
    const X=x=>70+x*S,Y=y=>66+y*S*.88,svg=`<svg viewBox="0 0 ${X(C-1)+70} ${Y(R-1)+66}"><rect width="100%" height="100%" rx="26" fill="#a9dc8c"/><path d="M${X(3)+30} ${Y(0)+30}h72v56h-72zM${X(0)+30} ${Y(1)+30}h72v56h-72z" fill="#7ec7ea"/>${Array.from({length:R},(_,y)=>`<path d="M${X(0)} ${Y(y)}H${X(C-1)}"/>`).join('').replace(/<path /g,'<path stroke="#fffaf0" stroke-width="34" stroke-linecap="round" ')}${Array.from({length:C},(_,x)=>`<path stroke="#fffaf0" stroke-width="34" stroke-linecap="round" d="M${X(x)} ${Y(0)}V${Y(R-1)}"/>`).join('')}${pl.map(p=>`<g transform="translate(${X(p.x)} ${Y(p.y)})"><circle r="31" fill="#fff" stroke="#e2473c" stroke-width="4"/><text y="13" font-size="36" text-anchor="middle">${p.g[0]}</text><text class="en lb" y="50" text-anchor="middle">${p.g[1].replace('the ','')}</text></g>`).join('')}<g class="bus"><rect x="-17" y="-26" width="34" height="52" rx="8" fill="#ffb400" stroke="#7a4b00" stroke-width="3"/><rect x="-12" y="-21" width="24" height="12" rx="3" fill="#bfeaff"/><path d="M0 -46L13 -31H-13Z" fill="#e2473c"/></g></svg>`;
    M.innerHTML=svg;const bus=M.querySelector('.bus'),put=()=>{bus.style.transform=`translate(${X(pos[0])}px,${Y(pos[1])}px) rotate(${turn}deg)`};put();
    const P=el('panel mapp');let first=true;const goals=[];
    for(let n=0;n<3;n++){
      const c=ks[n],far=shuffle(pl.filter(p=>!goals.includes(p))).map(p=>[p,best(pos,dir,p)[0]]).filter(a=>a[1]>=3).sort((a,b)=>Math.abs(a[1]-4-n)-Math.abs(b[1]-4-n)),goal=(far[0]||[pl.find(p=>!goals.includes(p)&&(p.x!==pos[0]||p.y!==pos[1]))])[0],par=best(pos,dir,goal)[0];goals.push(goal);let moves=0,bump=0;h.run.total++;
      document.querySelectorAll('.prog').forEach(e=>e.remove());prog('バス',3,n);
      P.innerHTML=`<div class="say2"><img alt="" src="${w.photo(c.i)}"><div><b class="en">${goal.g[2]}</b><small hidden>${goal.g[3]}</small></div></div>`;babble(goal.g[2],c.s.pit);const ja=el('btn','？ 日本語',P,'button');ja.onclick=()=>{P.querySelector('small').hidden=false;ja.remove()};
      const row=el('cmds','',P),cb=[['⬅️','Turn left.'],['⬆️','Go straight.'],['➡️','Turn right.']].map(([i,t])=>{const b=el('cmd',`<i>${i}</i><span class="en">${t}</span>`,row,'button');b.dataset.t=t;return b}),tip=el('note',first?'赤い やじるしが バスの 向き。 バスから 見て 左・右 だよ':'',P);first=false;
      for(;;){window.__t=best(pos,dir,goal)[1];const i=await once(cb.map(b=>{const n=b.cloneNode(true);b.replaceWith(n);return n}).map((n,i)=>cb[i]=n));moves++;babble(cb[i].dataset.t,.8);
        if(i===1){const a=pos[0]+DX[dir],b=pos[1]+DY[dir];if(a<0||b<0||a>=C||b>=R){bump++;sfx.bad();tip.textContent='そっちに 道は ないよ！';continue}pos=[a,b];sfx.tap()}else{dir=(dir+(i?1:3))%4;turn+=i?90:-90;sfx.pop()}
        put();await wait(330);const here=pl.find(p=>p.x===pos[0]&&p.y===pos[1]);if(here===goal&&i===1)break;tip.textContent=here&&i===1?`ここは ${here.g[1]} だよ`:''}
      if(moves<=par+4&&!bump)h.run.got++;const r=M.getBoundingClientRect();sfx.fan();burst([goal.g[0],'🎉','✨'],r.left+r.width/2,r.top+r.height/2,18);P.innerHTML=`<div class="say2"><img alt="" src="${w.photo(c.i)}"><div><b class="en">Here we are!<br>Thank you, Sensei!</b></div></div><div class="note">${goal.g[0]} <span class="en">${goal.g[1]}</span>${moves<=par?'　さいたんコース！':''}</div>`;babble('here we are thank you',c.s.pit);h.note(goal.g[2].split('. ').at(-1));await wait(2300);
    }
  }

  // ---------- Culture festival: give out the parts, then watch ----------
  async function show(D){
    const w=W(),all=shuffle(w.students),acts=[];clear();w.tdesk.visible=false;
    for(let n=0;n<2;n++){
      clear();seat();prog('ショー',2,n);const kids=all.slice(n*4,n*4+4),parts=pickN(D.game.filter(g=>!acts.some(a=>a[1]===g)),4);w.views.lineup(n?.4:.8);w.hide(w.students.filter(c=>!kids.includes(c)));
      kids.forEach((c,i)=>{c.setPose('stand');c.face('normal');c.g.position.set((i-1.5)*1.22,0,2);c.hop=1});await wait(500);
      const no=kids.map((_,i)=>parts[(i+1+(n&&i%2?1:0))%4]),bs=kids.map((c,i)=>{const p=parts[i],q=no[i]===p?parts[(i+1)%4]:no[i],L=n?shuffle([p[2],q[3]]):[p[2],q[3]],b=el('think part',`<div class="en"><span>${L[0]}</span><span>${L[1]}</span></div>`,ui,'button');b.setAttribute('aria-label',c.s.n);follow(b,c,.4,9);return b});
      const P=el('slip poster',`<small>🎭 ショーの やくを きめよう</small><p></p>`),order=shuffle([0,1,2,3]);
      for(let k=0;k<3;k++){const i=order[k],p=parts[i];P.querySelector('p').innerHTML=`${p[0]} <b class="en">${p[1]}</b>　だれが いい？`;let miss=0;h.run.total++;window.__t=i;
        await live(new Promise(r=>bs.forEach((b,j)=>b.onclick=()=>{if(b.classList.contains('done')||b.classList.contains('no'))return;if(j===i)return r();miss++;sfx.bad();b.classList.add('no');kids[j].shake=.6;kids[j].face('confused')})));
        if(!miss){h.run.got++;cheer()}bs.forEach(b=>b.classList.remove('no'));bs[i].classList.add('done');bs[i].innerHTML=`<div class="got">${p[0]} <span class="en">${p[1]}</span></div>`;kids[i].face('happy');kids[i].setPose('cheer');kids[i].hop=1;sfx.good();h.note(p[2]);acts.push([kids[i],p]);await wait(700)}
      const i=order[3];bs[i].classList.add('done');bs[i].innerHTML=`<div class="got">${parts[i][0]} <span class="en">${parts[i][1]}</span></div>`;kids[i].face('happy');kids[i].setPose('cheer');acts.push([kids[i],parts[i]]);sfx.fan();await wait(1500);
    }
    // the show
    clear();w.hide([]);w.setStage(true);w.tdesk.visible=false;w.board('Welcome to our show!','がくげい会');w.students.forEach((c,i)=>{c.g.position.set((i%6-2.5)*.92+(i>5?.4:0),i>5?.14:0,i>5?4.55:3.85);c.g.rotation.y=Math.PI;c.setPose('stand');c.face('happy')});w.views.stage(.01);sfx.clap();el('head','ショーの はじまり！');await wait(1700);
    for(const[c,p]of acts){const z=c.g.position.z,x=c.g.position.x;c.g.position.set(0,0,2.6);c.setPose(/Dancer|Singer/.test(p[1])?'cheer':/Announcer/.test(p[1])?'wave':'offer');c.hop=1;const t=el('actname',`${p[0]} <b class="en">${p[1]}: ${c.s.n}</b>`),q=w.headPos(c,.1);sfx.tune?.(c.s.pit);burst([p[0],'🎵','✨'],q.x,q.y,10);await wait(1250);t.remove();c.g.position.set(x,z>4?.14:0,z);c.setPose('stand')}
    w.students.forEach(c=>{c.setPose('cheer');c.hop=1});sfx.fan();sfx.clap();burst(['👏','🎉','🌸','✨'],innerWidth/2,innerHeight/2,34);const y=el('right low','<b class="en">Thank you for watching!</b>');await wait(2600);y.remove();w.setStage(false);w.tdesk.visible=true;w.students.forEach(c=>c.g.rotation.y=0);seat();
  }

  // ---------- Halloween: trick or treat ----------
  async function treat(D){
    const w=W(),kids=[];for(const c of shuffle(w.students))if(kids.length<4&&!kids.some(k=>k.hat===c.hat))kids.push(c);const plan=[1,2,2,3];
    for(let n=0;n<4;n++){
      const c=kids[n],want=pickN(D.game,plan[n]).map((g,i)=>[g,1+(Math.random()*(n?4:3)|0)]),say=want.map(([g,k])=>NUM[k]+' '+(k>1?g[2]:g[1])),line=cap(say.length>1?say.slice(0,-1).join(', ')+' and '+say.at(-1):say[0])+', please.';
      clear();seat();prog('おかし',4,n);w.students.filter(s=>!kids.includes(s)).slice(0,2).forEach((p,i)=>{p.setPose('stand');p.g.position.set(-41.15+i*.62,0,-3.7);p.g.rotation.y=i?-1.1:1.1;p.face('happy')});
      w.views.hallLow(.01);c.setPose('cheer');c.face('happy');c.g.position.set(-39.95,0,-3.4);const b=el('bubble en','Trick or treat!');follow(b,c,.5,9.6);babble('trick or treat',c.s.pit);for(let k=0;k<=22;k++){c.g.position.z=-3.4+3.75*k/22;if(k%5===0)c.hop=.8;await wait(38)}
      c.setPose('stand');b.innerHTML=`I'm ${NAME[c.hat]||'a ghost'}!`;babble("i'm a ghost",c.s.pit);await wait(1300);b.innerHTML=line;fit(b,.8);babble(line,c.s.pit);
      const T=el('treat','<div class="items"></div><div class="bag"><i>🛍️</i><span></span></div>'),have=D.game.map(()=>0),bag=T.querySelector('.bag span'),draw=()=>{bag.innerHTML='';D.game.forEach((g,i)=>{for(let k=0;k<have[i];k++){const e=el('sw',g[0],bag,'button');e.setAttribute('aria-label','remove '+g[1]);e.onclick=()=>{have[i]--;sfx.tap();draw()}}})};
      D.game.forEach((g,i)=>{const e=el('item',`<i>${g[0]}</i>`,T.firstChild,'button');e.dataset.i=i;e.onclick=()=>{if(have.reduce((a,b)=>a+b,0)>14)return;have[i]++;sfx.pop();draw()}});const give=el('btn hot','<span class="en">Here you are!</span>',T.lastChild,'button'),tip=n?null:el('tip top','ほしい おかしを、ちょうどの 数だけ ふくろに 入れよう');
      let miss=0;h.run.total++;window.__t={treat:D.game.map(g=>want.find(x=>x[0]===g)?.[1]||0)};
      await live(new Promise(r=>give.onclick=()=>{const bad=D.game.findIndex((g,i)=>have[i]!==(want.find(x=>x[0]===g)?.[1]||0));if(bad<0)return r();miss++;sfx.bad();c.face('confused');c.shake=.5;const g=D.game[bad],k=want.find(x=>x[0]===g)?.[1];b.innerHTML=line.replace(k?NUM[k]+' '+(k>1?g[2]:g[1]):'\0',m=>`<u>${m}</u>`)+`<small>${k?`${g[0]} の 数を たしかめよう`:`${g[0]} は いらないよ`}</small>`}));
      if(!miss)h.run.got++;h.note(line);tip?.remove();T.remove();b.innerHTML='Thank you! Happy Halloween!';babble('thank you happy halloween',c.s.pit);c.face('happy');c.setPose('cheer');c.hop=1;sfx.good();burst(['🎃','🍬','👻','✨'],innerWidth/2,innerHeight/2,18);await wait(1700);
    }
  }

  // ---------- Christmas: what's in the box? ----------
  async function gift(D){
    const w=W(),gs=pickN(D.game,4),ks=pickN(w.students,4);
    for(let n=0;n<4;n++){
      const g=gs[n],c=ks[n];clear();seat();prog('プレゼント',4,n);c.setPose('offer');c.face('happy');w.views.gift(c,.7);await wait(600);const b=el('bubble en',"What's in the box?");follow(b,c,.55,5.6);babble("what's in the box?",c.s.pit);
      const box=el('gbox','🎁'),P=el('panel gifts','<p>ヒントを 読んで あてよう</p><ul class="en"></ul><div class="pics five"></div>'),ul=P.querySelector('ul'),opt=shuffle([g,...pickN(D.game.filter(x=>x!==g),4)]),pb=opt.map(o=>el('pic1',o[0],P.querySelector('.pics'),'button'));let k=0,miss=0;
      const hint=()=>{el('',g[2+k],ul,'li');babble(g[2+k],c.s.pit);k++;more.hidden=k>2;more.textContent=`つぎの ヒント（あと ${3-k}）`},more=el('btn','',P,'button');more.onclick=()=>{sfx.tap();hint()};hint();h.run.total++;window.__t=g[0];
      await live(new Promise(r=>pb.forEach((e,i)=>e.onclick=()=>{if(opt[i]===g)return r();miss++;sfx.bad();e.classList.add('no');c.shake=.5;b.innerHTML=`No, it isn't.`;if(k<3)hint()})));
      if(!miss)h.run.got++;const pay=[0,300,200,100][k];h.run.bonus+=miss?0:pay;P.remove();b.remove();const m=fit(el('mine en',`Is it ${g[1]}?`),.6);babble('is it',.8);await wait(1000);box.textContent=g[0];box.classList.add('open');c.setPose('cheer');c.face('happy');c.hop=1;const y=el('bubble en','Yes, it is!');follow(y,c,.55,5.6);babble('yes it is',c.s.pit);sfx.fan();burst([g[0],'🎄','⭐','✨'],innerWidth*.45,innerHeight*.6,18);h.note(`It's ${g[1]}.`);
      if(!miss){const e=el('gpay',`ヒント ${k}つで せいかい！　¥${pay}`);setTimeout(()=>e.remove(),1700)}await wait(1800);m.remove();
    }
  }

  // ---------- Easter: egg hunt ----------
  const COL=['#ff8fb1','#5cc7e8','#ffd23f','#a5d64c','#c9a8ff','#ff9a2e'],egg=(i,s=1)=>`<svg class="egg" viewBox="0 0 60 78" style="width:${3.4*s}rem"><path d="M30 2C48 2 58 32 58 48a28 28 0 0 1-56 0C2 32 12 2 30 2Z" fill="${COL[i%6]}"/><path d="M4 38l9 8 9-8 8 8 9-8 9 8 8-8" fill="none" stroke="#fff" stroke-width="5"/><g fill="#fff"><circle cx="20" cy="60" r="4"/><circle cx="32" cy="64" r="4"/><circle cx="44" cy="58" r="4"/><circle cx="30" cy="22" r="4"/></g></svg>`;
  async function eggs(D){
    const w=W();clear();seat();w.hunt(true);w.hide(w.students);w.tdesk.visible=false;w.views.hunt(.01);const spots=w.SPOTS,gs=[];for(const g of shuffle(D.game))if(gs.length<6&&gs.filter(x=>x[0].split('_')[0]===g[0].split('_')[0]).length<2)gs.push(g);
    const bask=el('basket','🧺');await wait(300);const bs=D.game.map((g,i)=>{const b=el('spot','<span>？</span>',ui,'button');b.dataset.i=i;return b}),put=()=>bs.forEach((b,i)=>{const p=w.project(spots[D.game[i][0]]);b.style.left=p.x+'px';b.style.top=p.y+'px'});put();const iv=setInterval(()=>bs[0].isConnected?put():clearInterval(iv),120);
    for(let n=0;n<6;n++){
      const g=gs[n],i=D.game.indexOf(g);document.querySelectorAll('.prog,.q').forEach(e=>e.remove());prog('たまご',6,n);const q=el('q',`<b class="en">${g[1]}</b><small></small>`);babble(g[1],.9);let miss=0;h.run.total++;window.__t={spot:i};
      await live(new Promise(r=>bs.forEach((b,j)=>b.onclick=()=>{if(j===i)return r();miss++;sfx.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');q.lastChild.textContent=`ヒント：${g[2]}`})));
      if(!miss)h.run.got++;h.note(g[1]);sfx.good();const e=el('found',egg(n)),r=bs[i].getBoundingClientRect(),t=bask.getBoundingClientRect();e.style.left=r.left+r.width/2+'px';e.style.top=r.top+r.height/2+'px';burst(['✨','🌷'],r.left+r.width/2,r.top+r.height/2,10);await wait(650);e.style.left=t.left+t.width/2+'px';e.style.top=t.top+t.height*.3+'px';e.classList.add('in');await wait(520);e.remove();const m=el('mini',egg(n,.42),bask,'span');sfx.pop();
    }
    bs.forEach(b=>b.remove());document.querySelectorAll('.q').forEach(e=>e.remove());el('q','<b class="en">How many eggs do you have?</b>');const o=shuffle(['I have six eggs.','I have six egg.','I am six eggs.']),bx=el('reply'),cb=o.map(t=>el('card',t,bx,'button'));let miss=0;h.run.total++;window.__t='I have six eggs.';
    await live(new Promise(r=>cb.forEach((b,i)=>b.onclick=()=>{if(o[i]===window.__t)return r();miss++;sfx.bad();b.classList.add('no')})));if(!miss)h.run.got++;bx.remove();sfx.fan();burst(['🥚','🐰','🌷','✨'],innerWidth/2,innerHeight/2,26);const y=el('right low','<b class="en">I have six eggs.</b><small>ぜんぶ 見つけたね！</small>');await wait(1900);y.remove();w.hunt(false);w.hide([]);w.tdesk.visible=true;seat();
  }

  // ---------- the day's prize: a sticker sheet that is not in the shop ----------
  async function prize(D,first){
    const s=SHEETS.find(s=>s.id===D.event),a=save.seals[s.id]||[0,0,0,0];save.seals[s.id]=a.map(n=>n+(first?3:1));store.set(save);clear();seat();W().views.cls(.5);
    const b=el('intro prize',`<small>${D.icon} ${D.ja}</small><h2>${first?'とくべつな シールを もらったよ！':'シールを 4まい もらったよ！'}</h2><p>テストに はったり、みんなに あげたり しよう</p>`);el('',sheetView(s));sfx.fan();burst([D.icon,'🎉','✨'],innerWidth/2,innerHeight/2,24);await once([el('big','やったー！',b,'button')]);sfx.tap();
  }
  return{dress,prize,race,map,show,treat,gift,eggs};
}
