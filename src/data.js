// Units, in teaching order. To add one, write src/units/<id>.js and list it here.
import lt1_5 from './units/lt1-5.js';
import nh5_3 from './units/nh5-3.js';
export const DAYS=[lt1_5,nh5_3];
export const LATER = ["Let's Try! 1　ほかの Unit","Let's Try! 2",'New Horizon 5　ほかの Unit','New Horizon 6'];
export function parse(s){ // -> tokens [{t, pre, post, bad}]
  return s.split(' ').map(w=>{const bad=w.includes('*');w=w.replace(/\*/g,'').replace(/_/g,' ');
    const m=w.match(/^(.*?)([.,?!]*)$/);return{t:m[1],post:m[2],bad};});
}
export const plain=s=>s.replace(/\*/g,'').replace(/_/g,' ');
export const fixed=(s,fix)=>s.replace(/\*[^*]+\*/,fix).replace(/_/g,' ');
