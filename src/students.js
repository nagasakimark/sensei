// Every class has twelve students. Names are short nicknames with no meaning about food, colour or animals,
// so a name can never say anything about how someone looks. 72 names: six classes before any name comes back.
const L='#f7cfa8',M='#eab98c',D='#b87a4e',K='#7d4c30';
const NAMES=['Piko Cosmo Ziggy Lulu Pogo Melody Dash Nova Kiki Tobi Stella Rex','Mimi Otto Bingo Tilly Finn Carol Gus Luna Zoe Hugo Vivi Kip','Pippa Astro Zack Nelly Toto Ellie Ace Wendy Roxy Theo Fifi Dex',
 'Lala Pixel Buzz Daisy Ned Polly Skip Iris Trixie Monty Gigi Ozzy','Bonnie Arlo Ted Peggy Wally Sally Nate Flora Tess Rollo Sophie Ike','Betty Edgar Zeke Maggie Duke Heidi Cody Fern Lottie Percy Hattie Ralph'].map(x=>x.split(' '));
const BASE=[
 {skin:L,hair:'#46343a',style:'bob',top:'#ff8fb1',pit:1.35},{skin:L,hair:'#3a3340',style:'bowl',top:'#f4f4ef',pit:1.0,glasses:'#2f5bd0'},{skin:M,hair:'#5a3a2c',style:'spiky',top:'#6ec04a',pit:.9},{skin:L,hair:'#6a3d22',style:'twin',top:'#ff9a2e',acc:'#ff6a1a',pit:1.45},
 {skin:M,hair:'#35313c',style:'short',top:'#3d4a66',pit:.85},{skin:L,hair:'#4a2d22',style:'pony',top:'#5cc7e8',acc:'#ffffff',pit:1.4},{skin:M,hair:'#34343f',style:'short',top:'#2e8f74',pit:.95,capc:'#e2473c'},{skin:L,hair:'#4a2f33',style:'long',top:'#a8324a',acc:'#ffd23f',pit:1.25},
 {skin:D,hair:'#4a3226',style:'curly',top:'#f2c230',pit:1.3},{skin:M,hair:'#3a2a22',style:'bowl',top:'#8d6bd1',pit:1.05},{skin:K,hair:'#33261f',style:'bun',top:'#f0683c',acc:'#ffd23f',pit:1.2},{skin:L,hair:'#8a5a2c',style:'spiky',top:'#a5d64c',pit:.9,glasses:'#e2473c'}];
// boy and girl names line up with these seats, so later classes shuffle within each group
const GIRL=[0,3,5,7,8,10],BOY=[1,2,4,6,9,11],TOPS=['#ff8fb1','#5cc7e8','#f2c230','#6ec04a','#8d6bd1','#ff9a2e','#a8324a','#2e8f74','#3d4a66','#f0683c','#a5d64c','#4f7fd0'],HAIR=['#46343a','#3a3340','#5a3a2c','#6a3d22','#35313c','#4a2d22','#8a5a2c'],ACC=['#ffd23f','#ffffff','#ff8fb1','#5cc7e8'],SPEC=['#2f5bd0','#e2473c','#2a2a33'];
const rosters={};
export function roster(n=0){
  if(rosters[n])return rosters[n];const names=NAMES[n%NAMES.length];
  if(!n)return rosters[0]=BASE.map((b,i)=>({...b,n:names[i],p:i,cls:0}));
  let z=n*7919+5;const R=()=>(z=(z*16807)%2147483647)/2147483647,mix=a=>{a=[...a];for(let i=a.length;i-->1;){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  const g=mix(['bob','twin','pony','long','bun',R()<.5?'curly':'bob']),b=mix(['bowl','spiky','short','short','curly','spiky']),tops=mix(TOPS),skins=mix([L,L,L,L,L,M,M,M,M,D,D,K]),prof=mix([0,1,2,3,4,5,6,7,8,9,10,11]),spec=mix([0,1,2,3,4,5,6,7,8,9,10,11]).slice(0,2),capAt=BOY[R()*6|0];
  return rosters[n]=names.map((nm,i)=>{const girl=GIRL.includes(i),style=girl?g[GIRL.indexOf(i)]:b[BOY.indexOf(i)],skin=skins[i],dark=skin===D||skin===K,s={n:nm,p:prof[i],cls:n,skin,hair:dark?['#33261f','#3a2a22'][R()*2|0]:HAIR[R()*HAIR.length|0],style,top:tops[i],acc:ACC[R()*4|0],pit:girl?1.2+R()*.28:.84+R()*.24};
    if(spec.includes(i))s.glasses=SPEC[R()*3|0];if(i===capAt&&style==='short')s.capc='#3a6fb0';return s});
}
export const TEACHERS=[
 {n:'A',skin:L,hair:'#4a342e',style:'short',top:'#2f6fb5',tie:'#ffd23f',leg:'#3a3f55',adult:1,glasses:'#2a2a33'},
 {n:'B',skin:M,hair:'#3a211a',style:'pony',top:'#e4573d',leg:'#2d3a58',acc:'#ffd23f',adult:1},
 {n:'C',skin:K,hair:'#33261f',style:'curly',top:'#2fa07a',tie:'#f4f4ef',leg:'#4a3a2e',adult:1},
 {n:'D',skin:L,hair:'#b5763a',style:'bob',top:'#f0b429',leg:'#5b3f73',adult:1},
];
export const PARENTS=[
 {n:'p1',skin:L,hair:'#3a3340',style:'bob',top:'#7fb7a8',leg:'#4a4a5a',adult:1},
 {n:'p2',skin:M,hair:'#33261f',style:'short',top:'#59647a',tie:'#c9a227',leg:'#3a3f4d',adult:1},
 {n:'p3',skin:K,hair:'#33261f',style:'bun',top:'#e8a24a',acc:'#ffffff',leg:'#5b3f33',adult:1},
 {n:'p4',skin:L,hair:'#8d8a92',style:'bun',top:'#a78bbd',acc:'#c9a227',leg:'#4a4458',adult:1,glasses:'#7a6a4a'},
 {n:'p5',skin:D,hair:'#33261f',style:'curly',top:'#4f8fc4',leg:'#3a3f4d',adult:1},
 {n:'p6',skin:L,hair:'#6a4a3a',style:'long',top:'#e58a9b',acc:'#ffffff',leg:'#55506a',adult:1}];
export const PRINCIPAL={n:'principal',skin:L,hair:'#c9c6cc',style:'short',top:'#2f3550',tie:'#b3203a',leg:'#2f3550',adult:1,glasses:'#55555f'};
