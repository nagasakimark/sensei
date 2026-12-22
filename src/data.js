// Every unit, in teaching order. The English lives in units/*.txt (see units/HOW-TO-EDIT.txt).
import lt1 from './units/lets-try-1.txt';
import lt2 from './units/lets-try-2.txt';
import nh5 from './units/new-horizon-5.txt';
import nh6 from './units/new-horizon-6.txt';
import {parseBook} from './parse.js';
export const GRADES=[lt1,lt2,nh5,nh6].map((t,i)=>{const units=parseBook(t);return{grade:i+3,book:units[0].book,color:units[0].color,units}});
export const DAYS=GRADES.flatMap(g=>g.units);
export function parse(s){ // -> tokens [{t, post, bad}]
  return s.split(' ').map(w=>{const bad=w.includes('*');w=w.replace(/\*/g,'').replace(/_/g,' ');
    const m=w.match(/^(.*?)([.,?!]*)$/);return{t:m[1],post:m[2],bad};});
}
export const plain=s=>s.replace(/\*/g,'').replace(/_/g,' ');
export const fixed=(s,fix)=>s.replace(/\*[^*]+\*/,fix).replace(/_/g,' ');
export const named=(s,n)=>s.replace(/\{n\}/g,n).replace(/\{N\}/g,n.toUpperCase().split('').join('-'));
