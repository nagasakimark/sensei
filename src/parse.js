// Turns the plain-text unit files into data. The format is explained in units/HOW-TO-EDIT.txt
const cut=(s,c='|')=>s.split(c).map(x=>x.trim());
const und=s=>s.replace(/_/g,' ');
export function parseBook(text){
  const units=[];let B,U,q;
  text.split(/\r?\n/).forEach((raw,i)=>{const l=raw.trim();if(!l||l.startsWith('//'))return;const k=l[0],r=l.slice(1).trim(),f=cut(r);
    try{
      if(k==='@'){B={book:f[0],grade:+f[1],per:+f[2],color:f[3]};return}
      if(k==='#'){U={id:`g${B.grade}-${f[0]}`,book:B.book,grade:B.grade,color:B.color,no:+f[0],unit:'Unit '+f[0],title:f[1],ja:f[2],perPaper:B.per,ask:[],rows:[],asks:[],board:[],game:[],slots:[],pairs:[],card:'Thank you!'};units.push(U);return}
      if(k==='?'){q={q:f[0],ja:f[1],right:cut(f[2],' / '),wrong:[]};U.ask.push(q)}
      else if(k==='x')q.wrong.push({s:f[0],cards:cut(f[1],' / ').map(und),gag:f[2],why:f[3]});
      else if(k==='='){const m=f[0].match(/^(.*?)\s*(?:\[([+-]?)(.*)\])?$/),e={pic:m[1].trim()};if(m[3])e.tag=m[3],e.tone=m[2];let j=1;if(f[1].startsWith('q:'))e.q=f[j++].slice(2).trim();e.s=f[j++];e.bad=cut(f[j],' ; ').map(b=>{const[s,c]=cut(b,' > ');return[s,cut(c,' / ').map(und)]});U.rows.push(e)}
      else if(k==='h')U.asks.push({pic:f[0],q:f[1],ja:f[2],cards:cut(f[3],' / '),why:f[4]});
      else if(k==='b')U.board.push({s:f[0],ja:f[1],extra:f[2]});
      else if(k==='g')U.game.push(f);
      else if(k==='c')U.card=r;
      else if(k==='w'){for(const it of cut(f[4],', ')){const[ic,...w]=it.split(' '),x=und(w.join(' '));U.pairs.push([{icon:ic,tag:f[2],tone:'y',s:f[0].replace('{w}',x)},{icon:ic,tag:f[3],tone:'n',s:f[1].replace('{w}',x)}])}}
      else if(k==='s')U.slots.push(cut(f[1],' ; ').map(it=>{const[ic,...w]=it.split(' '),[e,t]=ic.split('=');return{icon:e,tag:t||'',tone:'y',s:f[0].replace('{w}',und(w.join(' ')))}}));
      else throw 0;
    }catch(e){throw new Error(`Unit file, line ${i+1}: ${l}`)}
  });
  return units;
}
