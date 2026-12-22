// Content check: npm run check
import {execFileSync} from 'child_process';import {readFileSync} from 'fs';
execFileSync('node_modules/.bin/esbuild',['src/data.js','--bundle','--format=esm','--loader:.txt=text','--outfile=build/data.mjs','--log-level=error']);
const {GRADES,DAYS,EVENTS,parse,plain,fixed}=await import('../build/data.mjs');
let n=0,bad=0;const no=(D,...a)=>{bad++;console.log('✗',D.book,D.unit,...a)};const uniq=a=>new Set(a.map(x=>x.toLowerCase())).size===a.length;
const words=s=>parse(s.replace('{n}','Name')).map(t=>t.t);const okay=s=>/[.?!]$/.test(s);
for(const D of[...DAYS,...EVENTS]){
  const badSent=(s,c,where)=>{n++;const m=s.match(/\*[^*]+\*/g)||[];if(m.length!==1||/ /.test(m[0]))no(D,where,'one *mistake* only, joined with _:',s);if(c.length!==3||!uniq(c))no(D,where,'needs 3 different cards:',s,c);if(c.some(x=>x.toLowerCase()===plain(m[0]||'').toLowerCase()))no(D,where,'card repeats the mistake:',s);if(!okay(s))no(D,where,'no end mark:',s)};
  for(const q of D.ask){if(q.wrong.length<2)no(D,'question needs 2 wrong answers:',q.q);if(!okay(q.q)&&!/[】)）\p{Emoji}\ufe0f]$/u.test(q.q))no(D,'question end mark:',q.q);
    for(const r of q.right)if(!okay(r))no(D,'no end mark:',r);
    for(const w of q.wrong){badSent(w.s,w.cards,'ask');if(!w.gag||!w.why||w.why==='?')no(D,'no emoji or hint:',w.s);if(q.right.includes(plain(w.s)))no(D,'also right:',w.s);for(const c of w.cards.slice(1))if(q.right.includes(fixed(w.s,c)))no(D,'two right cards:',w.s,c)}}
  for(const r of D.rows){if(!okay(r.s))no(D,'no end mark:',r.s);for(const[s,c]of r.bad){badSent(s,c,'paper');if(fixed(s,c[0])!==plain(r.s))no(D,'fix does not give the right answer:',s,'->',fixed(s,c[0]),'≠',r.s);if(plain(s)===r.s)no(D,'not wrong:',s)}}
  for(const a of D.asks){n++;if(a.cards.length!==3||!uniq(a.cards)||!a.why)no(D,'Question Time:',a.q)}
  for(const b of D.board){n++;const w=words(b.s);if(!okay(b.s))no(D,'board end mark:',b.s);if(b.extra&&w.includes(b.extra))no(D,'extra card repeats:',b.s);if(w.length>9)no(D,'board too long:',b.s);if(/[.?!] /.test(b.s))no(D,'two sentences:',b.s)}
  n+=D.pairs.length+D.slots.length;for(const s of D.slots)if(!uniq(s.map(v=>v.s)))no(D,'same choice twice');
  if(D.event){n+=D.game.length;const w={race:[8,3],map:[8,4],show:[8,4],treat:[6,3],gift:[8,5],eggs:[8,3]}[D.tasks[1]];if(D.game.length<w[0]||D.game.some(f=>f.length!==w[1]||f.some(x=>!x)))no(D,'game lines');for(const t of D.tasks)if({ask:D.ask.length<4,pen:D.rows.length<8,hall:D.asks.length<6,board:D.board.length<4||D.board.filter(b=>b.extra).length<2,who:D.pairs.length<8&&D.slots.length<3}[t])no(D,'too little for',t);continue}
  if(D.ask.length<4||D.asks.length<6||D.board.length<4||D.rows.length<D.perPaper*2||(D.pairs.length<8&&D.slots.length<3)||!D.board.some(b=>!b.extra)||D.board.filter(b=>b.extra).length<2)no(D,'too little content',D.ask.length,D.asks.length,D.board.length,D.rows.length,D.pairs.length,D.slots.length);
}
if(GRADES.map(g=>g.units.length).join()!=='9,9,8,8')no(DAYS[0],'units per grade',GRADES.map(g=>g.units.length));
console.log(DAYS.length,'units,',EVENTS.length,'special days,',n,'items checked,',bad,'problems');
if(process.argv.includes('--words')){ // vocabulary not in the My Picture Dictionary list
  const t=readFileSync(process.argv.at(-1),'utf8');const known=new Set((t.match(/"w": "([^"]+)"/g)||[]).flatMap(x=>x.slice(6,-1).toLowerCase().split(' ')));const c={};
  for(const D of DAYS)for(const s of[...D.ask.flatMap(q=>[q.q,...q.right]),...D.rows.map(r=>r.s),...D.board.map(b=>b.s)])for(const w of(s.toLowerCase().match(/[a-z']+/g)||[]))if(!known.has(w)&&!known.has(w.replace(/s$/,'')))c[w]=(c[w]||0)+1;console.log(Object.keys(c).sort().join(' '))}
process.exit(bad?1:0);
