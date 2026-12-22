// Children's crayon drawings, made with code. Every line wobbles, colouring-in goes over the edges, and each student has their own style.
const TAU=Math.PI*2,INK='#4a3b3f';
const rng=s=>()=>((s=Math.imul(s^s>>>15,s|1))^(s+=Math.imul(s^s>>>7,s|61)),((s^s>>>14)>>>0)/4294967296);
let grain;function noise(){if(grain)return grain;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256),r=rng(77);for(let i=0;i<65536;i++)d.data[i*4+3]=r()<.2?90+r()*165:r()*62;g.putImageData(d,0,0);return grain=c}
export const W=900,H=630;
// k: wobble, gap: how far apart the colouring lines are, ang: their direction, bg: what they always draw in the sky
const HAND=[{k:1,gap:8,ang:.5,bg:'hearts'},{k:.6,gap:7,ang:.1,bg:'stars'},{k:1.7,gap:11,ang:-.6,bg:'clouds'},{k:1.1,gap:9,ang:.9,bg:'rainbow'},{k:1.3,gap:10,ang:-.2,bg:'birds'},{k:.8,gap:8,ang:.3,bg:'clouds'},{k:1.6,gap:11,ang:1.1,bg:'birds'},{k:.7,gap:7,ang:-.8,bg:'flowers'},{k:1.2,gap:9,ang:.6,bg:'hearts'},{k:1.8,gap:12,ang:-.4,bg:'stars'},{k:1,gap:8,ang:.2,bg:'rainbow'},{k:1.4,gap:10,ang:-1,bg:'clouds'}];
export function artist(cv,seed,i=0,w=W,h=H){
  cv.width=w;cv.height=h;const L=document.createElement('canvas');L.width=w;L.height=h;const g=L.getContext('2d'),R=rng(seed*7919+13),st=HAND[i%12],J=n=>(R()-.5)*2*n;g.lineCap=g.lineJoin='round';
  function line(p,col,wd=7,amp=1){ // p = flat list of points
    const a=[];for(let n=0;n<p.length-2;n+=2){const x=p[n],y=p[n+1],X=p[n+2],Y=p[n+3],d=Math.hypot(X-x,Y-y),m=Math.max(1,d/9|0);for(let q=0;q<m;q++)a.push([x+(X-x)*q/m,y+(Y-y)*q/m])}a.push([p.at(-2),p.at(-1)]);
    const f1=R()*9,f2=R()*9,A=1.9*st.k*amp;g.strokeStyle=col;g.globalAlpha=.93;let o=null;a.forEach(([x,y],n)=>{x+=Math.sin(n*.55+f1)*A+J(.5);y+=Math.cos(n*.48+f2)*A+J(.5);if(o){g.lineWidth=wd*(.82+R()*.34);g.beginPath();g.moveTo(...o);g.lineTo(x,y);g.stroke()}o=[x,y]});
  }
  const ring=(x,y,rx,ry,rot=0,over=1.06)=>{const p=[],s=R()*TAU,n=Math.max(12,(rx+ry)/4|0),e1=J(.05),e2=J(.05);for(let q=0;q<=n*over;q++){const a=s+q/n*TAU,u=Math.cos(a)*rx*(1+e1*Math.sin(a*2)),v=Math.sin(a)*ry*(1+e2*Math.cos(a*2));p.push(x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot))}return p};
  function scrib(p,col,wd=8,gap=st.gap,ang=st.ang){const c=Math.cos(ang),s=Math.sin(ang),q=[];let y0=1e9,y1=-1e9;for(let n=0;n<p.length;n+=2){const u=p[n]*c+p[n+1]*s,v=-p[n]*s+p[n+1]*c;q.push([u,v]);y0=Math.min(y0,v);y1=Math.max(y1,v)}
    const back=(u,v)=>[u*c-v*s,u*s+v*c];let run=[],flip=false;const end=()=>{if(run.length>3)line(run,col,wd,.6);run=[]};
    for(let y=y0+gap*.4;y<y1;y+=gap*(.75+R()*.45)){const xs=[];q.forEach((a,n)=>{const b=q[(n+1)%q.length];if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))});xs.sort((a,b)=>a-b);if(xs.length!==2)end();for(let n=0;n+1<xs.length;n+=2){let a=xs[n]-J(3*st.k),b=xs[n+1]+J(3*st.k);if(flip)[a,b]=[b,a];run.push(...back(a,y),...back(b,y+gap*.3));flip=!flip;if(xs.length!==2)end()}}end();
  }
  // drawing helpers in a small box around (x,y): m.e = oval, m.p = shape, m.l = line, m.t = letters
  function box(x,y,s,mir=1){const T=p=>p.map((v,n)=>n%2?y+v*s:x+v*s*mir),lw=Math.max(3.5,Math.min(7,s*5));return{
    e(cx,cy,rx,ry,fill,out=INK,rot=0){const p=ring(x+cx*s*mir,y+cy*s,rx*s,ry*s,rot*mir);if(fill)scrib(p,fill,Math.min(9,Math.max(4,s*7)),Math.min(st.gap,Math.max(4,rx*s*.5)));if(out)line(p,out,lw)},
    p(pts,fill,out=INK){const p=T(pts);if(fill)scrib(p,fill,Math.min(9,Math.max(4,s*7)));if(out)line([...p,p[0],p[1]],out,lw)},l(pts,c=INK,wd=1){line(T(pts),c,lw*wd)},t(t,cx,cy,sz,c=INK){text(t,x+cx*s*mir,y+cy*s,sz*s,c,true)},s,arc(cx,cy,r,a,b,c=INK,wd=1,ry=r){const p=[];for(let q=0;q<=14;q++){const t=a+(b-a)*q/14;p.push(cx+Math.cos(t)*r,cy+Math.sin(t)*ry)}line(T(p),c,lw*wd)}}}
  function text(t,x,y,sz,col,mid,max){g.save();g.font=sz+'px Pook,sans-serif';let wd=g.measureText(t).width*1.06;if(max&&wd>max){sz*=max/wd;wd=max;g.font=sz+'px Pook,sans-serif'}g.textAlign='left';g.fillStyle=g.strokeStyle=col;g.globalAlpha=.95;let X=mid?x-wd/2:x;for(const c of t){const z=.94+R()*.14;g.save();g.translate(X,y+J(sz*.045*st.k));g.rotate(J(.05*st.k));g.scale(z,z);g.lineWidth=sz*.055;g.strokeText(c,0,0);g.fillText(c,0,0);g.restore();X+=g.measureText(c).width*1.06}g.restore()}
  function person(x,y,s,o){ // y = the ground
    const m=box(x,y,s),b=o.adult?1:.78,hy=-118*b-38,top=-118*b;
    m.l([-12,-48*b,-15,-4],o.leg,1.7);m.l([12,-48*b,15,-4],o.leg,1.7);m.e(-20,-3,11,5,INK);m.e(20,-3,11,5,INK);
    const up=o.arm||0;m.l([-18,top+14,-46,top+(up?-24:44)],o.skin,1.5);m.l([18,top+14,46,top+(up>1?-24:o.arm?-24:44)],o.skin,1.5);for(const d of[-1,1]){const Y=top+(up?-24:44),k=up?-1:1;for(const f of[-6,0,6])m.l([d*46,Y,d*(50+Math.abs(f)*.2)+f,Y+k*10],o.skin,.8)}
    m.p([-17,top+2,17,top+2,30,-44*b,-30,-44*b],o.top);if(o.tie)m.p([-4,top+4,4,top+4,3,top+34,-3,top+34],o.tie,null);
    const back={long:()=>m.p([-40,hy-6,40,hy-6,46,hy+58,-46,hy+58],o.hair,null),pony:()=>m.e(47,hy+6,11,30,o.hair,null,-.3),twin:()=>{m.e(-50,hy+12,12,24,o.hair,null,.4);m.e(50,hy+12,12,24,o.hair,null,-.4)},bun:()=>{m.e(-26,hy-38,14,14,o.hair,null);m.e(26,hy-38,14,14,o.hair,null)},bob:()=>m.p([-43,hy-10,43,hy-10,48,hy+30,-48,hy+30],o.hair,null)}[o.style];back&&back();
    m.e(0,hy,38,36,o.skin);if(o.style==='curly')for(let n=0;n<11;n++){const a=Math.PI*(1.02+n*.096);m.arc(Math.cos(a)*36,hy+Math.sin(a)*34,9,0,TAU*1.3,o.hair,1.4)}
    const cap=[];for(let n=0;n<=12;n++){const a=Math.PI+Math.PI*n/12;cap.push(Math.cos(a)*40,hy-7+Math.sin(a)*34)}if(o.style==='spiky'){const z=[];for(let n=0;n<=6;n++)z.push(-40+n*13.3,hy-12-Math.sin(n/6*Math.PI)*22,-34+n*13.3,hy-34-Math.sin(n/6*Math.PI)*24);m.p([...z,38,hy-10],o.hair,null)}else m.p([...cap,26,hy-14,0,hy-20,-26,hy-14],o.cap||o.hair,null);if(o.cap)m.l([-14,hy-12,46,hy-10],o.cap,2);
    m.e(-13,hy+1,2.6,4,INK);m.e(13,hy+1,2.6,4,INK);m.arc(0,hy+8,15,.15,Math.PI-.15,'#d8344a',1.1,12);m.e(-25,hy+12,6,4,'#ff9db4',null);m.e(25,hy+12,6,4,'#ff9db4',null);if(o.glasses){m.arc(-13,hy+1,10,0,TAU*1.05,o.glasses,.7);m.arc(13,hy+1,10,0,TAU*1.05,o.glasses,.7);m.l([-3,hy,3,hy],o.glasses,.7)}
  }
  const heart=(x,y,s,c='#ff6f91')=>{const p=[];for(let n=0;n<=20;n++){const t=n/20*TAU;p.push(Math.pow(Math.sin(t),3)*16,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)))}box(x,y,s).p(p,c,c)};
  const star=(x,y,s,c='#ffc928')=>{const p=[];for(let n=0;n<10;n++){const a=n*Math.PI/5-Math.PI/2,r=n%2?8:19;p.push(Math.cos(a)*r,Math.sin(a)*r)}box(x,y,s).p(p,c,'#e09a00')};
  const flower=(x,y,s,c)=>{const m=box(x,y,s);m.l([0,0,0,-34],'#3f9a4a',1.3);m.e(9,-14,8,4,'#5cbf5a',null,-.5);for(let n=0;n<5;n++){const a=n*TAU/5;m.e(Math.cos(a)*10,-44+Math.sin(a)*10,7,7,c,c)}m.e(0,-44,5,5,'#ffc928','#e09a00')};
  const cloud=(x,y,s)=>{const m=box(x,y,s);m.arc(-24,0,16,1.6,4.9,'#6fb9e8');m.arc(-4,-11,19,3.3,6,'#6fb9e8');m.arc(20,-2,17,4.4,7.9,'#6fb9e8');m.l([-24,16,24,15],'#6fb9e8')};
  function sky(night){
    if(night){const m=box(w-105,95,1.15);m.p([0,-44,-22,-34,-33,-8,-27,20,-6,40,20,40,2,24,-6,0,-2,-24],'#ffd23f','#e0a100');for(let n=0;n<7;n++)star(60+n*105+J(25),60+J(30),.6+R()*.4);return}
    const sx=R()<.5?70:w-70,m=box(sx,64,1);m.e(0,0,42,42,'#ffb02e','#f07d1a');for(let n=0;n<11;n++){const a=n*TAU/11+J(.1);m.l([Math.cos(a)*54,Math.sin(a)*54,Math.cos(a)*(76+J(7)),Math.sin(a)*(76+J(7))],'#f07d1a',1.2)}const l=sx<w/2,X=n=>l?210+n:60+n;
    if(st.bg==='rainbow'){['#e2473c','#ff9a2e','#ffd23f','#5cbf5a','#3a86d8','#8d5bd0'].forEach((c,n)=>{const p=[];for(let a=0;a<=16;a++){const t=Math.PI+a/16*Math.PI;p.push(w/2+Math.cos(t)*(205-n*12),138+Math.sin(t)*(124-n*11))}line(p,c,10)})}
    else for(let n=0;n<5;n++){const x=X(n*142+J(20)),y=62+J(26);({hearts:()=>heart(x,y,1+R()*.4,['#ff6f91','#ff9db4','#e2473c'][n%3]),stars:()=>star(x,y,.9+R()*.4,['#ffc928','#ff9a2e','#8fd0f0'][n%3]),clouds:()=>n%2||cloud(x+20,y+8,1.2),flowers:()=>n%2?heart(x,y,.8):cloud(x,y,1),birds:()=>{const b=box(x,y,1);b.l([-20,-6,-8,-14,0,0,8,-14,20,-6],INK,.9)}})[st.bg]()}
  }
  function ground(night){const y=h-112,p=[0,y];for(let x=0;x<=w;x+=30)p.push(x,y+Math.sin(x/90+seed)*7+J(4));scrib([...p,w,h-62,0,h-62],night?'#9b7ad0':'#7cc65a',10,11,.05);for(let n=0;n<16;n++){const x=n*58+J(20);line([x,y+4,x+J(6),y-16],night?'#7f5cc0':'#4fa544',6)}if(st.bg==='flowers'||seed%3===0)for(const x of[70,w-60])flower(x+J(20),y+14,1.05,['#ff8fb1','#8d5bd0','#ff9a2e'][seed%3])}
  function done(){g.globalAlpha=1;g.globalCompositeOperation='destination-out';g.fillStyle=g.createPattern(noise(),'repeat');g.fillRect(0,0,w,h);const o=cv.getContext('2d');o.fillStyle='#fffdf6';o.fillRect(0,0,w,h);o.fillStyle='#e9e2cf';for(let n=0;n<500;n++)o.fillRect(R()*w,R()*h,1.4,1.4);o.drawImage(L,0,0);return cv}
  return{box,line,scrib,ring,text,person,heart,star,flower,cloud,sky,ground,done,R,J,st,w,h};
}

// ---------- things to draw, each in a box about 100 wide, centred on (0,0) ----------
const B='#8a5a34',K='#4a3b3f',r='#e2473c',o='#ff9a2e',y='#ffd23f',G='#5cbf5a',b='#3a86d8',s='#8fd0f0',v='#8d5bd0',p='#ff8fb1',n='#e8b46a',w0='#ffffff',gy='#a9b4bf',PI=Math.PI;
const eyes=(m,x,Y,d=11,z=3)=>{m.e(x-d,Y,z,z*1.3,K);m.e(x+d,Y,z,z*1.3,K)},grin=(m,x,Y,q=8)=>m.arc(x,Y,q,.1,PI-.1,K,.9);
const plate=(m,Y=24)=>m.e(0,Y,54,14,null,b),ball=(m,c)=>m.e(0,0,40,40,c);
export const THINGS={
 pudding:m=>{plate(m);m.p([-26,-22,26,-22,36,22,-36,22],y);m.p([-26,-24,26,-24,29,-8,14,-12,4,-4,-10,-11,-29,-8],B,B);m.e(0,-32,6,6,r)},
 pizza:m=>{m.p([-44,-30,44,-30,0,50],y);m.e(0,-34,47,9,n);for(const[a,c]of[[-16,-12],[14,-8],[0,16]])m.e(a,c,8,8,r);m.l([-4,-20,4,-16],G,1.4)},
 sushi:m=>{for(const[x,Y,c]of[[-28,8,'#ff8a5c'],[28,-6,r]]){m.p([x-24,Y+2,x+24,Y-2,x+25,Y+20,x+17,Y+27,x-18,Y+27,x-25,Y+19],null);for(const[d,q]of[[-12,12],[2,16],[12,9],[-4,20]])m.l([x+d,Y+q,x+d+5,Y+q+1],gy,.8);m.p([x-27,Y-4,x+25,Y-8,x+28,Y+5,x-26,Y+9],c);for(const d of[-12,0,12])m.l([x+d,Y-4,x+d+4,Y+4],w0,.8)}},
 egg:m=>{plate(m);m.e(0,6,42,18,y);m.l([-20,2,-12,10,-4,0,4,10,12,1,22,8],r,1.5)},
 ramen:m=>{m.p([-48,0,48,0,30,38,-30,38],r);m.e(0,0,48,10,'#f3d2a2');for(let i=0;i<4;i++)m.l([-26+i*12,-4,-20+i*12,3,-24+i*12,7],y,1.2);m.e(16,-3,9,6,w0,p);m.l([10,-6,48,-46],B,1.2);m.l([20,-6,54,-40],B,1.2);for(const d of[-24,-6])m.l([d,-18,d+6,-28,d,-38],gy)},
 ice:m=>{m.p([-22,2,22,2,0,54],n);m.l([-14,8,8,34],B,.6);m.l([14,8,-8,34],B,.6);m.e(0,-12,24,20,p);m.e(0,-38,18,15,s);m.e(0,-56,5,5,r)},
 burger:m=>{m.arc(0,-6,42,PI,PI*2,K,1,30);m.p([-42,-6,-34,-26,-14,-35,14,-35,34,-26,42,-6],n,null);m.l([-46,-2,-30,5,-15,-3,0,5,15,-3,30,5,46,-2],G,2);m.p([-42,6,42,6,42,18,-42,18],B);m.p([-42,22,42,22,36,38,-36,38],n);for(const d of[-18,0,18])m.e(d,-22,2,1.4,w0)},
 pasta:m=>{plate(m,20);for(let i=0;i<7;i++)m.arc(-22+i*7,6+(i%2)*5,14,0,PI*1.8,y,1.1);m.e(0,-6,18,9,r);m.e(-6,-14,6,6,B);m.e(9,-12,6,6,B)},
 chicken:m=>{m.e(-10,-8,34,26,'#c9762c',K,-.4);m.l([16,12,40,34],w0,3);m.l([18,16,38,36]);m.l([24,8,44,30]);m.e(44,32,6,5,w0);m.e(37,39,6,5,w0)},
 curry:m=>{plate(m,14);m.e(-20,4,26,15,w0);m.e(20,6,28,15,'#b8691f');m.e(14,2,5,5,o);m.e(30,4,5,5,G);m.e(24,12,5,4,y)},
 cake:m=>{m.p([-40,-4,40,-4,40,36,-40,36],w0);m.l([-40,14,40,14],p,2.4);m.l([-40,-2,-30,6,-20,-2,-10,6,0,-2,10,6,20,-2,30,6,40,-2],p,1.4);for(const d of[-24,0,24])m.p([d-7,-8,d+7,-8,d,-22],r)},
 candles:m=>{THINGS.cake(m);for(const[d,c]of[[-13,b],[12,G]]){m.l([d,-6,d,-34],c,1.6);m.e(d,-43,4,7,o)}},
 steak:m=>{plate(m);m.p([-34,6,-26,-16,4,-22,32,-10,34,10,8,20,-20,20],'#a84f35');m.l([-16,-8,-4,10],K,.7);m.l([2,-12,14,8],K,.7);m.e(30,20,6,5,o)},
 waves:m=>{for(const Y of[-8,14,36])m.l([-60,Y,-45,Y-10,-30,Y,-15,Y-10,0,Y,15,Y-10,30,Y,45,Y-10,60,Y],b,1.8);m.e(28,-32,11,11,n);m.p([18,-36,39,-36,36,-46,22,-47],r,null);m.l([18,-26,-4,-32,-22,-18],n,2)},
 shuttle:m=>{m.p([-10,14,10,14,30,-36,-30,-36],w0);for(const d of[-12,0,12])m.l([d*.5,14,d*1.4,-36],K,.6);m.e(0,24,12,12,r)},
 soccer:m=>{ball(m,null);m.p([-13,-6,0,-16,13,-6,8,10,-8,10],K);for(const[a,c]of[[-1.57,1],[-.3,1],[.95,1],[2.2,1],[3.45,1]])m.l([Math.cos(a)*16,Math.sin(a)*15,Math.cos(a)*38,Math.sin(a)*38]);for(const a of[-.9,.35,1.6,2.8,4.05])m.e(Math.cos(a)*33,Math.sin(a)*33,6,6,K)},
 tennis:m=>{m.e(-8,-16,26,32,null,r,.5);for(const d of[-14,-4,6]){m.l([-26,d*1.4-14,10,d*1.4-10],gy,.6);m.l([d-8,-42,d-8,10],gy,.6)}m.l([-22,14,-38,48],B,2.6);m.e(34,20,14,14,'#d5e64a')},
 baseball:m=>{m.p([-46,40,-38,46,24,-30,8,-42],n);m.e(30,20,18,18,w0);m.arc(18,20,14,-1,1,r,.9);m.arc(42,20,14,2.1,4.2,r,.9)},
 basket:m=>{ball(m,o);m.l([-40,0,40,0]);m.l([0,-40,0,40]);m.arc(-42,0,30,-.9,.9);m.arc(42,0,30,2.2,4.1)},
 volley:m=>{ball(m,null);m.arc(-10,-34,44,.2,1.5,b,1.4);m.arc(34,10,40,2.4,3.7,y,1.6);m.arc(-26,26,34,-1.3,.3,b,1.4);m.l([0,0,-34,-20],y,1.6)},
 pong:m=>{m.e(-6,-12,28,30,r);m.l([4,18,12,46],B,3);m.e(38,-22,8,8,w0)},
 rabbit:m=>{m.e(-14,-44,9,24,w0,K,-.15);m.e(14,-44,9,24,w0,K,.15);m.l([-14,-54,-14,-36],p,1.5);m.l([14,-54,14,-36],p,1.5);m.e(0,4,32,29,null);eyes(m,0,0);m.e(0,9,4,3,p);grin(m,0,11,7);m.e(-20,12,5,4,p,null);m.e(20,12,5,4,p,null)},
 cat:m=>{m.p([-32,-14,-30,-46,-8,-28],o);m.p([32,-14,30,-46,8,-28],o);m.e(0,2,36,30,o);eyes(m,0,-3,13);m.e(0,7,4,3,p);grin(m,-5,9,5);grin(m,5,9,5);for(const d of[-1,1])for(const q of[-3,4])m.l([d*20,8+q,d*46,5+q*2],K,.6)},
 lion:m=>{for(let i=0;i<12;i++){const a=i*PI/6;m.e(Math.cos(a)*34,Math.sin(a)*33,13,13,'#c9762c','#a85b1c')}m.e(0,0,30,28,y);eyes(m,0,-5,10);m.e(0,4,5,4,K);grin(m,0,7,8)},
 dog:m=>{m.e(0,0,33,30,n);m.e(-34,2,10,24,B,K,.25);m.e(34,2,10,24,B,K,-.25);eyes(m,0,-6);m.e(0,5,6,5,K);grin(m,0,9,9);m.e(0,22,5,8,p,r)},
 horse:m=>{m.p([-14,-40,10,-44,26,-8,40,18,28,32,10,22,0,14,-4,46,-34,46,-30,-10],B);m.p([-14,-44,-26,-36,-34,-10,-36,20,-28,18,-20,-16],K,K);m.e(12,-14,3,4,K);m.p([-6,-42,2,-58,8,-42],B);m.e(32,20,2,2,K);m.arc(24,20,9,.6,2,K,.8)},
 dolphin:m=>{m.p([-50,26,-34,2,-8,-20,22,-22,40,-6,54,-2,42,6,20,12,-6,12,-30,24,-34,44,-44,34,-58,38],b);m.p([0,-21,10,-42,20,-22],b);m.e(28,-8,3,3,K);m.arc(34,-4,10,.4,1.8,K,.8);m.l([-30,56,-15,48,0,56,15,48,30,56],s,1.6)},
 bear:m=>{m.e(-26,-28,12,12,B);m.e(26,-28,12,12,B);m.e(0,0,35,32,B);eyes(m,0,-6,13);m.e(0,10,14,11,n);m.e(0,5,5,4,K);grin(m,0,9,6)},
 bird:m=>{m.e(-4,4,34,24,s);m.e(24,-20,16,15,s);m.p([38,-22,54,-17,38,-12],o);m.e(27,-23,2.6,3,K);m.e(-10,2,18,11,b,K,.3);m.p([-36,2,-58,-10,-54,12],b);m.l([-8,28,-10,44],o,1.2);m.l([6,28,6,44],o,1.2)},
 elephant:m=>{m.e(-12,4,38,28,gy);m.e(24,-14,24,22,gy);m.e(12,-12,14,19,'#c3ccd6');m.l([44,-10,54,14,46,34,54,38],gy,3.4);m.e(32,-18,2.6,3.4,K);for(const d of[-34,-14,8])m.p([d-7,28,d+7,28,d+7,50,d-7,50],gy);m.l([-50,0,-60,18],K)},
 monkey:m=>{m.e(-36,0,12,13,n);m.e(36,0,12,13,n);m.e(0,-2,34,33,B);m.e(0,6,25,23,n);eyes(m,0,-2,9);m.e(0,8,2,2,K);grin(m,0,12,11)},
 penguin:m=>{m.e(0,6,30,42,K);m.e(0,14,20,30,w0);m.e(-30,10,8,24,K,K,.35);m.e(30,10,8,24,K,K,-.35);m.e(-9,-18,6,7,w0);m.e(9,-18,6,7,w0);m.e(-8,-17,2,3,K);m.e(8,-17,2,3,K);m.p([-7,-9,7,-9,0,0],o);m.e(-12,50,11,5,o);m.e(12,50,11,5,o)},
 koala:m=>{m.e(-32,-20,18,17,gy);m.e(32,-20,18,17,gy);m.e(-32,-18,9,8,p,null);m.e(32,-18,9,8,p,null);m.e(0,2,33,30,gy);eyes(m,0,-4,14);m.e(0,4,7,12,K);grin(m,0,18,6)},
 panda:m=>{m.e(-26,-28,12,12,K);m.e(26,-28,12,12,K);m.e(0,0,36,32,null);m.e(-14,-4,9,11,K,K,.4);m.e(14,-4,9,11,K,K,-.4);m.e(-13,-4,2.5,3,w0,w0);m.e(13,-4,2.5,3,w0,w0);m.e(0,9,5,4,K);grin(m,0,12,7);m.l([44,44,48,-30],G,2);m.e(56,-24,10,4,G,G,-.5);m.e(40,-8,9,4,G,G,.5)},
 calendar:(m,t)=>{m.p([-42,-38,42,-38,42,44,-42,44],w0);m.p([-42,-38,42,-38,42,-18,-42,-18],r);for(const d of[-22,22])m.l([d,-48,d,-32],K,1.3);m.t(t||'Sun',0,26,36,K)},
 clock:(m,t)=>{m.e(0,0,42,42,w0,b);const[h,q]=(t||'9:00').split(':').map(Number),a=q/60*PI*2-PI/2,c=(h%12+q/60)/12*PI*2-PI/2;for(let i=0;i<12;i++){const z=i*PI/6;m.l([Math.cos(z)*34,Math.sin(z)*34,Math.cos(z)*38,Math.sin(z)*38],K,.9)}m.l([0,0,Math.cos(a)*30,Math.sin(a)*30],r,1.2);m.l([0,0,Math.cos(c)*20,Math.sin(c)*20],K,1.8)},
 music:m=>{m.e(-26,26,13,10,v,v,-.3);m.e(22,18,13,10,v,v,-.3);m.l([-14,24,-14,-34,33,-42,33,16],v,1.8);m.l([-14,-24,33,-32],v,1.8);m.e(-46,-20,6,5,p,p);m.l([-41,-22,-41,-46],p,1.2)},
 science:m=>{m.p([-10,-44,10,-44,10,-14,34,36,-34,36,-10,-14],null);m.p([-20,8,20,8,33,35,-33,35],G,null);m.e(-6,20,4,4,w0,w0);m.e(8,26,3,3,w0,w0);for(const[x,Y,z]of[[22,-26,6],[30,-44,4],[18,-52,3]])m.e(x,Y,z,z,s,b)},
 shoe:m=>{m.p([-44,-14,-20,-20,-6,-4,24,4,46,14,46,28,-44,28],r);m.l([-44,30,46,30],w0,3);m.l([-46,34,48,34],K);for(const d of[-12,-2,8])m.l([d,-6+d*.3,d+9,-14+d*.3],w0,1.4);for(const Y of[-10,4,18])m.l([-72,Y,-54,Y],s,1.5)},
 pan:m=>{m.e(-10,8,38,20,'#6b7683');m.l([26,4,60,-10],K,3.2);m.e(-12,5,20,11,w0);m.e(-10,4,7,6,y);for(const d of[-26,-8,10])m.l([d,-18,d+5,-28,d,-38],gy)},
 math:m=>{m.t('1+2=3',0,-6,40,r);m.t('5x4=20',0,38,34,b);m.l([-52,46,54,44],G,1.2)},
 paint:m=>{m.e(-4,6,46,32,n);m.e(-22,16,8,7,w0);for(const[x,Y,c]of[[-28,-6,r],[-8,-14,y],[14,-12,G],[28,4,b],[16,20,v]])m.e(x,Y,7,6,c,c);m.l([22,-22,50,-54],B,1.8);m.e(20,-20,5,6,r,r,.8)},
 globe:m=>{m.e(0,-4,36,36,s);m.p([-24,-20,-4,-28,2,-10,-12,4,-24,-4],G,G);m.p([6,2,24,-4,22,16,8,20],G,G);m.arc(0,-4,46,-1.2,1.9,y,1.6);m.p([-20,48,20,48,8,38,-8,38],B)},
 abc:m=>{m.t('A',-34,18,56,r);m.t('B',2,24,54,b);m.t('C',38,16,56,G);m.l([-52,34,56,36],y,2)},
 piano:m=>{m.p([-50,-24,50,-24,50,30,-50,30],w0);for(let i=1;i<8;i++)m.l([-50+i*12.5,-24,-50+i*12.5,30],K,.8);for(const i of[1,2,4,5,6])m.p([-54+i*12.5,-24,-46+i*12.5,-24,-46+i*12.5,6,-54+i*12.5,6],K);m.e(-20,-46,6,5,v,v);m.l([-14,-48,-14,-66],v);m.e(20,-42,6,5,p,p);m.l([26,-44,26,-62],p)},
 unicycle:m=>{m.e(0,24,30,30,null);for(let i=0;i<6;i++){const a=i*PI/6;m.l([-Math.cos(a)*28,24-Math.sin(a)*28,Math.cos(a)*28,24+Math.sin(a)*28],gy,.6)}m.l([0,24,0,-36],r,2.2);m.e(0,-40,18,7,b);m.l([-14,30,14,18],K,1.4)},
 bike:m=>{for(const d of[-32,32]){m.e(d,18,21,21,null);m.e(d,18,3,3,K)}m.l([-32,18,-10,-14,22,-14,32,18],r,1.8);m.l([-10,-14,2,18,22,-14],r,1.8);m.l([-32,18,2,18],r,1.8);m.l([-10,-14,-13,-26],K,1.4);m.e(-13,-28,10,4,B);m.l([22,-14,18,-32,32,-34],K,1.6)},
 guitar:m=>{m.e(-16,24,22,19,o);m.e(-2,4,16,14,o);m.e(-10,17,8,8,K);m.l([4,-4,40,-46],B,3.4);m.p([36,-44,46,-60,54,-52,44,-40],B);m.l([-20,28,40,-48],w0,.7)},
 mic:m=>{m.e(16,-24,18,18,gy);m.l([4,-34,28,-14],K,.7);m.l([6,-20,24,-34],K,.7);m.p([0,-12,8,-4,-28,42,-38,34],K);m.e(-32,-20,6,5,v,v);m.l([-26,-22,-26,-42],v);m.e(38,16,6,5,p,p);m.l([44,14,44,-6],p)},
 jump:m=>{m.l([-30,40,-22,10,-8,34,2,-4,14,28,24,-24],s,1.6);m.p([24,-46,38,-22,10,-22],r);m.l([-44,46,44,46],G,2)},
 dance:m=>{m.e(0,-34,13,13,n);m.p([-8,-20,8,-20,26,18,-26,18],p);m.l([-8,-16,-34,-34],n,1.6);m.l([8,-16,34,-36],n,1.6);m.l([-8,18,-16,44],n,1.6);m.l([8,18,28,36],n,1.6);m.e(-46,-8,6,5,v,v);m.l([-40,-10,-40,-30],v);m.e(44,6,6,5,b,b);m.l([50,4,50,-16],b)},
 city:m=>{for(const[x,q,c]of[[-38,-10,s],[-14,-44,gy],[12,-24,y],[36,-52,p]]){m.p([x-11,q,x+11,q,x+11,46,x-11,46],c);for(let Y=q+12;Y<38;Y+=16)for(const d of[-4,5])m.e(x+d,Y,2,2.4,w0,K)}m.l([-14,-44,-14,-60])},
 tower:m=>{m.l([-34,48,-12,0,-5,-56,0,-64,5,-56,12,0,34,48],B,1.9);m.l([-14,48,0,26,14,48],B,1.6);m.l([-24,24,24,24],B,1.7);m.l([-13,0,13,0],B,1.7);m.l([-8,-24,8,-24],B,1.3);m.l([-20,20,12,2],B,.8);m.l([20,20,-12,2],B,.8)},
 palm:m=>{m.l([4,48,-2,20,6,-14],B,3.6);for(const[x,Y]of[[-40,-10],[-32,-38],[2,-52],[40,-36],[46,-8]])m.l([6,-16,(6+x)/2,(-16+Y)/2-10,x,Y],G,2.8);m.e(0,-10,6,6,B);m.e(12,-8,6,6,B);m.l([-56,50,-30,42,0,50,30,42,58,50],b,1.8)},
 pyramid:m=>{m.p([-52,44,-8,-40,36,44],y);m.p([8,44,34,2,58,44],n);m.l([-28,16,16,16],B,.8);m.l([-38,30,24,30],B,.8);m.l([-18,2,6,2],B,.8);m.l([-8,-40,6,44],B,.8)},
 telescope:m=>{m.p([-40,4,-32,20,30,-14,20,-36],b);m.p([18,-40,32,-12,46,-20,32,-48],y);m.l([-6,4,-24,48],B,1.8);m.l([-6,4,14,48],B,1.8);m.e(-40,-36,4,4,y,o);m.e(-14,-48,3,3,y,o)},
 glove:m=>{m.p([-34,34,-40,-4,-30,-34,-18,-10,-14,-44,-2,-46,2,-12,10,-44,22,-40,20,-6,40,-20,46,-8,26,34],B);m.e(-4,8,14,14,w0);m.arc(-14,8,10,-1,1,r,.8);m.arc(6,8,10,2.1,4.2,r,.8)},
 camera:m=>{m.p([-44,-20,-16,-20,-10,-34,12,-34,18,-20,44,-20,44,32,-44,32],'#6b7683');m.e(0,6,21,21,w0);m.e(0,6,11,11,b);m.e(32,-10,5,4,y);m.l([34,-46,42,-56],y,1.4);m.l([44,-38,56,-42],y,1.4)},
 ring:m=>{m.e(0,18,27,26,null,'#e0a100');m.e(0,18,20,19,null,y);m.p([-16,-22,-8,-34,8,-34,16,-22,0,-4],s);m.l([-16,-22,16,-22],b,.8);for(const[a,c]of[[-34,-30],[34,-30],[0,-54]])m.l([a*.8,c*.9,a,c],y,1.5)},
 book:m=>{m.p([-46,-26,0,-18,46,-26,46,30,0,38,-46,30],w0);m.l([0,-18,0,38]);for(const Y of[-8,4,16]){m.l([-38,Y-2,-8,Y+2],b,.8);m.l([8,Y+2,38,Y-2],b,.8)}m.l([-48,34,0,43,48,34],r,2)},
 watch:m=>{m.p([-13,-26,13,-26,10,-56,-10,-56],b);m.p([-13,26,13,26,10,56,-10,56],b);m.e(0,0,29,29,w0);m.l([0,0,0,-19],K,1.3);m.l([0,0,13,6],r,1.3)},
 rocket:m=>{m.p([0,-58,18,-30,18,24,-18,24,-18,-30],w0);m.p([0,-58,16,-32,-16,-32],r);m.e(0,-10,9,9,s,b);m.p([-18,4,-36,32,-18,24],r);m.p([18,4,36,32,18,24],r);m.p([-12,28,12,28,6,48,0,60,-6,46],o,y);m.e(-42,-36,4,4,y,o);m.e(42,-14,4,4,y,o)},
 doctor:m=>{m.arc(-6,-16,24,.2,PI-.2,gy,1.8);m.l([-29,-12,-32,-42],gy,1.8);m.l([17,-12,20,-42],gy,1.8);m.l([-6,8,-4,30,16,38,30,24],gy,1.8);m.e(33,16,11,11,b);m.p([-52,16,-40,16,-40,28,-28,28,-28,40,-40,40,-40,52,-52,52,-52,40,-62,40,-62,28,-52,28],r,r)},
 bouquet:m=>{for(const[x,Y,c]of[[-22,-20,p],[0,-34,r],[22,-20,y],[-8,-10,v],[12,-8,o]]){m.l([x,Y,0,26],G);for(let i=0;i<5;i++){const a=i*PI*.4;m.e(x+Math.cos(a)*8,Y+Math.sin(a)*8,5.5,5.5,c,c)}m.e(x,Y,4,4,y,o)}m.p([-22,12,22,12,8,52,-8,52],s);m.l([-14,28,14,28],r,1.8)},
 dino:m=>{m.p([-58,34,-34,8,-14,-10,4,-36,16,-52,42,-48,48,-34,24,-28,18,-6,18,22,-14,28,-36,24],G);for(const[x,Y]of[[-30,4],[-16,-10],[-4,-26],[4,-42]])m.p([x-7,Y+4,x-9,Y-12,x+6,Y-3],o);m.e(30,-42,2.6,3,K);m.arc(34,-38,9,.3,1.7,K,.8);for(const d of[-12,8])m.p([d-7,22,d+7,22,d+7,46,d-7,46],G);m.l([18,-14,32,-8],G,1.8)},
 board:m=>{m.p([-52,-38,52,-38,52,24,-52,24],'#3f8f62',B);m.t('ABC',0,2,34,w0);m.l([-30,26,-40,50],B,1.8);m.l([30,26,40,50],B,1.8)},
 crayon:(m,t)=>{for(const[x,Y,q]of[[-30,8,-.2],[0,0,0],[30,8,.2]]){m.p([x-9+q*20,Y-26,x+9+q*20,Y-26,x+9,Y+34,x-9,Y+34],t);m.p([x-9+q*20,Y-28,x+9+q*20,Y-28,x+q*30,Y-48],t)}m.arc(0,50,46,-2.8,-.3,t,2,8)},
};
