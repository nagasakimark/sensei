// Content check: node src/check.mjs
import {DAYS,parse,plain,fixed} from './data.js';
let n=0,bad=0;const no=(...a)=>{bad++;console.log('✗',...a)};const uniq=a=>new Set(a).size===a.length;
for(const D of DAYS){
  for(const q of D.ask)for(const w of q.wrong){n++;if((w.s.match(/\*/g)||[]).length!==2||w.cards.length!==3||!uniq(w.cards))no(D.id,w.s);if(q.right.includes(plain(w.s)))no(D.id,'also right:',w.s);if(!w.why||!w.gag)no(D.id,'no why/gag',w.s);
    for(const c of w.cards.slice(1))if(q.right.includes(fixed(w.s,c)))no(D.id,'second right card',c,w.s)}
  for(const r of D.rows)for(const[s,c]of r.bad){n++;if(fixed(s,c[0])!==r.s||c.length!==3||!uniq(c))no(D.id,s,'->',fixed(s,c[0]),'≠',r.s)}
  for(const a of D.asks){n++;if(a.cards.length!==3||!uniq(a.cards)||!a.why)no(D.id,a.q)}
  for(const b of D.board){n++;const w=parse(b.s).map(t=>t.t);if(b.extra&&w.includes(b.extra))no(D.id,'extra repeats',b.s);if(!/[.?!]$/.test(b.s))no(D.id,'no end mark',b.s)}
  if(D.asks.length<5||D.board.length<4||D.who.items.length<8||D.rows.length<D.perPaper*3)no(D.id,'too little content');
}
console.log(n,'items checked,',bad,'problems');process.exit(bad?1:0);
