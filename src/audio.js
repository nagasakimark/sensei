let C,M,muted=false;
export function unlock(){if(!C){C=new (window.AudioContext||window.webkitAudioContext)();M=C.createGain();M.gain.value=muted?0:.5;M.connect(C.destination)}if(C.state==='suspended')C.resume()}
export const setMute=m=>{muted=m;if(M)M.gain.value=m?0:.5};
function tone(f,t,d,type='sine',v=.3,f2){if(!C)return;const o=C.createOscillator(),g=C.createGain(),s=C.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(M);o.start(s);o.stop(s+d+.03)}
function noise(t,d,f,v){if(!C)return;const n=C.sampleRate*d|0,b=C.createBuffer(1,n,C.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=C.createBufferSource(),q=C.createBiquadFilter(),g=C.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.8;g.gain.value=v;s.connect(q).connect(g).connect(M);s.start(C.currentTime+t)}
export const sfx={
  tap(){tone(620,0,.07,'triangle',.22,760)},
  good(){[660,880,1320].forEach((f,i)=>tone(f,i*.08,.28,'triangle',.26))},
  bad(){tone(240,0,.22,'square',.09,170);tone(190,.16,.3,'square',.08,130)},
  hands(){[0,.05,.1,.16].forEach((t,i)=>noise(t,.12,900+i*350,.25))},
  pen(){noise(0,.09,3800,.16)},paper(){noise(0,.28,2400,.4)},
  rub(){noise(0,.16,1500,.22)},chalk(){tone(1500,0,.04,'triangle',.12,900);noise(0,.05,4200,.2)},grind(){noise(0,.13,700,.4)},
  stamp(){tone(120,0,.16,'sine',.7,60);noise(0,.06,700,.5)},
  pop(){tone(380,0,.12,'sine',.35,980)},coin(){tone(988,0,.09,'square',.09);tone(1319,.08,.35,'square',.09)},
  bell(){const c=[659,523,587,392,0,392,587,659,523];c.forEach((f,i)=>f&&[1,2,3.01].forEach((m,j)=>tone(f*m*.5,i*.42,1.1,'sine',.24/(j*1.8+1))))},
  bell2(){[784,659].forEach((f,i)=>tone(f,i*.22,.7,'sine',.28))},
  clap(){for(let i=0;i<16;i++)noise(Math.random()*.75,.05,1100+Math.random()*1500,.22)},
  fan(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.11,.32,'triangle',.26))},
  tune(p=1){[0,4,7,12,7].forEach((n,i)=>tone(523*2**(n/12)*(p>1.2?1.12:1),i*.13,.25,'triangle',.2))},
  wow(){for(let i=0;i<5;i++)tone(420+i*60,i*.03,.5,'triangle',.07,760+i*70)}
};
// made-up babble, one blip per syllable; never real words
export function babble(text,pit=1){if(!C)return 0;const v=(text.toLowerCase().match(/[aeiouy]+/g)||['a']);let t=.02;const q=/\?/.test(text);
  v.forEach((a,i)=>{const o=C.createOscillator(),f=C.createBiquadFilter(),g=C.createGain(),s=C.currentTime+t,d=.12+Math.random()*.04,b=230*pit*(1+Math.random()*.16+(q&&i>=v.length-1?.32:0));
    o.type='sawtooth';o.frequency.setValueAtTime(b,s);o.frequency.linearRampToValueAtTime(b*(i%2?.92:1.08),s+d);f.type='bandpass';f.Q.value=3;const F={a:900,e:620,i:420,o:560,u:400,y:450}[a[0]]||700;f.frequency.setValueAtTime(F*.8*pit**.4,s);f.frequency.linearRampToValueAtTime(F*1.6*pit**.4,s+d);
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.42,s+.02);g.gain.linearRampToValueAtTime(0,s+d);o.connect(f).connect(g).connect(M);o.start(s);o.stop(s+d+.02);t+=d+.025});return t*1000}

// a gentle original tune for the menus
let mt=0,mi=0;const A=[0,4,7,9,7,4,2,4, 5,9,12,9,7,4,2,-1, 0,4,7,12,11,7,9,7, 5,4,2,4,0,-1,0,-1],Bs=[0,-1,7,-1,5,-1,7,-1,0,-1,9,-1,5,7,0,-1];
export function music(on){clearInterval(mt);mt=0;if(!on)return;mt=setInterval(()=>{if(!C||muted||document.hidden)return;const n=A[mi%A.length];if(n>=0||mi%8<7&&n!==-1)tone(523.25*2**(n/12),0,.42,'triangle',.075);if(mi%2===0){const b=Bs[(mi/2)%Bs.length];if(b>=0)tone(130.8*2**(b/12),0,.5,'sine',.11)}mi++},235)}
