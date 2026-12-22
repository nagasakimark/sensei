// The kinds of mistake a student can keep making. Every wrong sentence in the unit files is sorted into one of these.
export const KINDS={be:{ja:'am・is・are',icon:'🟰'},do:{ja:'do・can の こたえ方',icon:'🙋'},at:{ja:'at・in・on など',icon:'📍'},form:{ja:'s や ing など ことばの 形',icon:'🔧'},look:{ja:'にている つづり',icon:'👀'},word:{ja:'ことばの いみ',icon:'💭'}};
const has=(l,w)=>l.split(' ').includes(w);
const dist=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));return d[a.length][b.length]};
const PAST='go went eat ate see saw buy bought have had is was are were do did make made get got come came give gave enjoy enjoyed play played visit visited watch watched study studied use used cook cooked want wanted'.split(' ');
export function kindOf(bad,fix){
  const b=bad.toLowerCase().replace(/_/g,' '),f=fix.toLowerCase(),BE="am is are i'm you're he's she's it's isn't aren't not was were",DO="do does don't doesn't can can't did didn't",AT='at in on to of for from by under with';
  const i=PAST.indexOf(b),k=PAST.indexOf(f);if(i>=0&&k>=0&&i>>1===k>>1)return'form';
  if(f+'s'===b||b+'s'===f||f+'es'===b||b+'es'===f)return'form';if(b.length>2&&f.length>2&&(f===b+'ing'||b===f+'ing'||f===b+'ed'||f===b+'d'||b===f+'ed'||/ing$/.test(f)&&f.slice(0,3)===b.slice(0,3)))return'form';
  if(has(AT,f)&&(has(AT,b)||b.length<4))return'at';if(has(DO,f)||has(DO,b))return'do';if(has(BE,f)||has(BE,b))return'be';
  if(dist(b,f)<=Math.max(1,Math.floor(Math.max(b.length,f.length)*.42)))return'look';return'word';
}
export const kind=w=>w.kind||(w.kind=kindOf(w.s.match(/\*([^*]+)\*/)[1],w.cards[0]));

// three habits for each student, in the order of students.js. The next one starts when the last is mastered.
export const HABITS=[['be','look','at'],['look','do','form'],['look','be','at'],['do','look','form'],['do','be','at'],['look','do','at'],['look','be','form'],['be','do','form'],['do','look','at'],['be','look','form'],['be','do','at'],['do','be','form']];
export const DOTS=3;
