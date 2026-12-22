// Every unit, in teaching order. The English lives in units/*.txt (see units/HOW-TO-EDIT.txt).
import lt1 from './units/lets-try-1.txt';
import lt2 from './units/lets-try-2.txt';
import nh5 from './units/new-horizon-5.txt';
import nh6 from './units/new-horizon-6.txt';
import days from './units/special-days.txt';
import {parseBook} from './parse.js';
export const GRADES=[lt1,lt2,nh5,nh6].map((t,i)=>{const units=parseBook(t);return{grade:i+3,book:units[0].book,color:units[0].color,units}});
export const DAYS=GRADES.flatMap(g=>g.units);
// Six special days. need = how many units must be finished first. month = when it is in season.
const EV={sports:{tasks:['ask','race','board'],need:3,icon:'🏃',month:[5,9,10],color:'#e2473c'},trip:{tasks:['hall','map','pen'],need:10,icon:'🚌',month:[5,6,10],color:'#2f9fd0'},festival:{tasks:['who','show','board'],need:18,icon:'🎭',month:[11],color:'#8d5bd0'},
  halloween:{tasks:['ask','treat','pen'],need:0,icon:'🎃',month:[10],color:'#f07d1a'},christmas:{tasks:['hall','gift','board'],need:0,icon:'🎄',month:[12],color:'#c62f3a'},easter:{tasks:['ask','eggs','who'],need:0,icon:'🐰',month:[3,4],color:'#e889b5'}};
export const EVENTS=parseBook(days).map(D=>{const k=D.id.slice(3);return{...D,...EV[k],id:'ev-'+k,event:k,unit:D.ja}});
export function parse(s){ // -> tokens [{t, post, bad}]
  return s.split(' ').map(w=>{const bad=w.includes('*');w=w.replace(/\*/g,'').replace(/_/g,' ');
    const m=w.match(/^(.*?)([.,?!]*)$/);return{t:m[1],post:m[2],bad};});
}
export const plain=s=>s.replace(/\*/g,'').replace(/_/g,' ');
export const fixed=(s,fix)=>s.replace(/\*[^*]+\*/,fix).replace(/_/g,' ');
export const named=(s,n)=>s.replace(/\{n\}/g,n).replace(/\{N\}/g,n.toUpperCase().split('').join('-'));
