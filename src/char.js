import {hat} from './decor.js';
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const VMAT=new T.MeshLambertMaterial({vertexColors:true});
const c=new T.Color();
export function paint(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
  if(g.index)g=g.toNonIndexed();
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));
  c.set(col);const n=g.attributes.position.count,a=new Float32Array(n*3);
  for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
  g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');return g;
}
export const merge=l=>mergeGeometries(l,false);
const sph=(r,w=16,h=12)=>new T.SphereGeometry(r,w,h);
export const rbox=(w,h,d,r=.03)=>new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01));
const cap=(r,l)=>new T.CapsuleGeometry(r,l,4,10);

// ---- faces: one small canvas texture per expression, shared by everybody ----
const faceMats={};
function drawFace(kind){
  const W=256,H=224,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const ink='#2b1d1f';g.lineCap='round';g.lineJoin='round';
  const L=76,R=180,Y=98;
  const eye=(x,o={})=>{const w=o.w||15,h=o.h||22;g.fillStyle=ink;g.beginPath();g.ellipse(x+(o.dx||0),Y+(o.dy||0),w,h,0,0,7);g.fill();
    g.fillStyle='#fff';g.beginPath();g.ellipse(x+(o.dx||0)+5,Y+(o.dy||0)-8,5.5,7,0,0,7);g.fill();g.beginPath();g.arc(x+(o.dx||0)-5,Y+(o.dy||0)+9,3,0,7);g.fill()};
  const arc=(x,y,r,a,b,w=8)=>{g.strokeStyle=ink;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
  const brow=(x,y,t)=>{g.strokeStyle='rgba(43,29,31,.75)';g.lineWidth=7;g.beginPath();g.moveTo(x-15,y+t);g.lineTo(x+15,y-t);g.stroke()};
  const blush=a=>{g.fillStyle=`rgba(255,105,110,${a})`;for(const x of[44,212]){g.beginPath();g.ellipse(x,136,20,12,0,0,7);g.fill()}};
  const smile=(w,open)=>{if(open){g.fillStyle='#7c1f2c';g.beginPath();g.moveTo(128-w,142);g.quadraticCurveTo(128,150,128+w,142);g.quadraticCurveTo(128+w*.8,142+w*1.25,128,142+w*1.3);g.quadraticCurveTo(128-w*.8,142+w*1.25,128-w,142);g.fill();
      g.save();g.clip();g.fillStyle='#ff7f8c';g.beginPath();g.ellipse(128,142+w*1.25,w*.7,w*.5,0,0,7);g.fill();g.restore()}else arc(128,132,w,.35,Math.PI-.35,7)};
  if(kind==='normal'){eye(L);eye(R);brow(L,58,1);brow(R,58,-1);blush(.28);smile(24)}
  if(kind==='blink'){arc(L,Y-2,15,.2,Math.PI-.2);arc(R,Y-2,15,.2,Math.PI-.2);brow(L,60,1);brow(R,60,-1);blush(.28);smile(24)}
  if(kind==='happy'){arc(L,Y+10,18,Math.PI+.15,-.15,9);arc(R,Y+10,18,Math.PI+.15,-.15,9);brow(L,54,3);brow(R,54,-3);blush(.5);smile(30,1)}
  if(kind==='talk'){eye(L);eye(R);brow(L,54,2);brow(R,54,-2);blush(.32);smile(20,1)}
  if(kind==='sad'){eye(L,{dy:4,h:19});eye(R,{dy:4,h:19});brow(L,62,8);brow(R,62,-8);arc(128,168,20,Math.PI+.4,-.4,7)}
  if(kind==='confused'){eye(L,{h:20});eye(R,{h:15,w:13,dy:3});brow(L,52,-2);brow(R,66,-9);g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.moveTo(104,154);g.quadraticCurveTo(116,142,128,154);g.quadraticCurveTo(140,166,152,152);g.stroke()}
  if(kind==='surprised'){for(const x of[L,R]){g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=6;g.beginPath();g.arc(x,Y,23,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,Y,9,0,7);g.fill()}brow(L,48,3);brow(R,48,-3);g.fillStyle='#7c1f2c';g.beginPath();g.ellipse(128,160,14,18,0,0,7);g.fill()}
  if(kind==='think'){eye(L,{dx:4,dy:-6});eye(R,{dx:4,dy:-6});brow(L,54,-2);brow(R,50,-4);blush(.2);g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.moveTo(118,152);g.lineTo(142,149);g.stroke()}
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
}
export const faceMat=k=>faceMats[k]||(faceMats[k]=drawFace(k));
export const faceGeo=(()=>{const g=new T.SphereGeometry(.303,18,14,Math.PI/2-.95,1.9,Math.PI/2-.72,1.62);g.scale(1,.95,.96);return g})();

// Where each hat's edge sits on the head: height, then how far it tips back. Hair above that line is pressed flat under the hat.
const FIT={red:[.02,.45],white:[.02,.45],cat:null,santa:[.1,.18],chef:[.16,.1],happi:[.07,.12],wizard:[.13,.12],witch:[.13,.12],dragon:[.02,.45],space:[.04,.4],crown:[.2,.12],ghost:[-.02,.5],pumpkin:[.13,0],deer:[.075,.2],bunny:[.075,.2],chick:[.02,.45],flower:[.12,.05],party:[.2,.1],frog:[.02,.45]};
function tuck(geo,id){const f=FIT[id];if(!f)return geo;const p=geo.attributes.position,c=Math.cos(f[1]),q=Math.sin(f[1]);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y*c-z*q>f[0]){const d=Math.hypot(x,y,z);if(d>.312)p.setXYZ(i,x*.312/d,y*.312/d,z*.312/d)}}p.needsUpdate=true;return geo}
function hairGeo(s,low){
  const h=s.hair,o=[];const shell=(len,tilt,r=.326,sy=1)=>o.push(paint(new T.SphereGeometry(r,22,12,0,Math.PI*2,0,len),h,0,.015,-.012,-tilt,0,0,1,sy,1));
  const bang=(n,w,y,drop,len=.12)=>{for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*w;o.push(paint(sph(.075,8,7),h,Math.sin(a)*.275,y-Math.abs(a)*drop,Math.cos(a)*.262,-.35,a,0,1.05,len/.075,.62))}};
  switch(s.style){
   case'short':shell(1.5,.55);if(!s.capc)for(let i=0;i<6;i++){const a=(i/5-.42)*1.5;o.push(paint(sph(.085,8,7),h,Math.sin(a)*.235,.225-Math.abs(a+.25)*.02,Math.cos(a)*.225,-.7,a,-.5,1.25,.8,.75))}break;
   case'bowl':shell(1.66,.36,.336);bang(7,1.9,.205,.0,.085);break;
   case'spiky':shell(1.5,.52);for(let i=0;i<5;i++){const a=(i/4-.5)*1.5;o.push(paint(new T.ConeGeometry(.07,.17,6),h,Math.sin(a)*.25,.19,Math.cos(a)*.25,Math.PI-.35,0,a*.5))}for(let i=0;i<13;i++){const a=i*2.4,r=.06+.17*Math.sqrt(i/13);o.push(paint(new T.ConeGeometry(.075,.2,6),h,Math.cos(a)*r,.3-r*.35,Math.sin(a)*r-.05,Math.sin(a)*r*3.2,0,-Math.cos(a)*r*3.2))}break;
   case'bob':shell(1.66,.4,.338);bang(6,1.7,.21,.01,.085);for(const x of[-1,1])o.push(paint(sph(.12,10,8),h,x*.27,-.09,-.03,0,0,x*.12,.75,1.6,1.35));o.push(paint(sph(.26,14,10),h,0,-.08,-.14,0,0,0,1.1,1.0,.8));break;
   case'long':shell(1.66,.4,.336);bang(6,1.7,.21,.01,.085);for(const x of[-1,1])o.push(paint(cap(.075,.34),h,x*.27,-.2,-.0,0,0,x*.05,1,1,1.2));o.push(paint(rbox(.5,.62,.2,.1),h,0,-.22,-.2));o.push(paint(rbox(.15,.07,.05,.02),s.acc,low?.3:.23,low?.0:.22,.12,0,.9,-.5));break;
   case'pony':shell(1.55,.48);for(const d of[-1,1])o.push(paint(sph(.15,10,8),h,d*.13,.215,.17,-.5,d*.5,d*-.55,1.15,.5,.75));o.push(paint(new T.TorusGeometry(.06,.025,6,10),s.acc,0,low?-.08:.2,low?-.31:-.29,.7,0,0));o.push(paint(sph(.13,12,10),h,0,low?-.22:.07,-.42,.5,0,0,.85,1.75,.85));break;
   case'twin':shell(1.55,.46);bang(4,1.0,.205,.0,.085);for(const x of[-1,1]){o.push(paint(new T.TorusGeometry(.05,.024,6,10),s.acc,x*.3,low?-.02:.1,-.08,0,Math.PI/2,0));o.push(paint(sph(.11,12,10),h,x*.4,low?-.16:-.04,-.08,0,0,x*.4,.85,1.7,.85))}break;
   case'bun':shell(1.66,.38);bang(5,1.6,.205,.01,.08);for(const x of[-1,1]){o.push(paint(sph(.12,12,10),h,x*(low?.27:.2),low?-.12:.29,low?-.17:-.06));o.push(paint(new T.TorusGeometry(.075,.02,6,12),s.acc,x*(low?.25:.165),low?-.09:.24,low?-.14:-.05,1.2,x*.7,0))}break;
   case'curly':for(let i=0;i<34;i++){const y=1-(i/33)*1.05,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.45&&y<.52)continue;o.push(paint(sph(.105,8,7),h,x*.28,y*.28+.03,z*.27-.02))}shell(1.6,.42,.31);break;
  }
  if(s.capc){o.push(paint(new T.SphereGeometry(.345,20,10,0,Math.PI*2,0,1.35),s.capc,0,.05,-.01,-.2,0,0));o.push(paint(new T.CylinderGeometry(.21,.21,.03,18),s.capc,0,.17,.27,.12,0,0,1,1,.85));o.push(paint(sph(.035,8,6),'#ffffff',0,.39,-.07))}
  return o;
}
export function makeChar(s){
  const g=new T.Group(),A=s.adult?1:0,parts=[];
  // body: hips at y=0 of `body`
  const body=new T.Group();g.add(body);
  const th=A?.6:.42,bw=A?.21:.18;
  parts.push(paint(new T.CylinderGeometry(bw*.78,bw*1.08,th,16),s.top,0,th/2,0,0,0,0,1,1,.78));
  parts.push(paint(sph(bw*.8,16,10),s.top,0,th,0,0,0,0,1,.45,.78));
  parts.push(paint(new T.CylinderGeometry(.075,.085,.12,10),s.skin,0,th+.06,0));
  parts.push(paint(new T.TorusGeometry(.085,.022,6,14),s.tie||'#ffffff',0,th+.055,0,Math.PI/2,0,0,1,.9,1));
  if(s.tie)parts.push(paint(rbox(.06,.26,.02,.01),s.tie,0,th-.1,bw*.66,-.09,0,0));
  if(A){parts.push(paint(rbox(.13,.17,.015,.008),'#ffffff',.09,th-.22,bw*.74,-.08,0,0));parts.push(paint(rbox(.13,.05,.02,.008),'#e4573d',.09,th-.155,bw*.74+.002,-.08,0,0))}
  const torso=new T.Mesh(merge(parts),VMAT);torso.castShadow=true;body.add(torso);
  const leg=s.leg||'#3f5fa8',mk=l=>{const m=new T.Mesh(merge(l),VMAT);m.castShadow=true;return m};
  const LL=A?.62:.34;
  const stand=mk([-1,1].flatMap(x=>[paint(cap(A?.085:.075,LL-.08),leg,x*.09,-LL/2,0),paint(rbox(.13,.09,.22,.04),'#ffffff',x*.09,-LL-.03,.04),paint(rbox(.135,.035,.225,.015),s.top,x*.09,-LL-.07,.04)]));
  const sit=mk([-1,1].flatMap(x=>[paint(cap(.075,.2),leg,x*.09,-.02,.14,Math.PI/2,0,0),paint(cap(.06,.2),leg,x*.09,-.2,.27),paint(rbox(.13,.09,.2,.04),'#ffffff',x*.09,-.36,.3)]));
  body.add(stand,sit);
  const arm=x=>{const p=new T.Group();p.position.set(x*(bw+.01),th-.04,0);const al=A?.32:.2;
    const m=mk([paint(cap(.052,.09),s.top,0,-.05,0),paint(cap(.042,al),A?s.top:s.skin,0,-.07-al/2,0),paint(sph(.06,10,8),s.skin,0,-.12-al,0)]);p.add(m);body.add(p);return p};
  const aL=arm(1),aR=arm(-1);
  const head=new T.Group();head.position.set(0,th+.36,0);body.add(head);
  const headGeo=id=>{const skin=[paint(sph(.3,26,20),s.skin,0,0,0,0,0,0,1,.95,.96),paint(sph(.022,8,6),s.skin,0,-.045,.298)];for(const x of[-1,1])skin.push(paint(sph(.06,10,8),s.skin,x*.295,-.03,0,0,0,0,.6,1,.9));
    const hp=[...skin,...hairGeo(id?{...s,capc:null}:s,id&&FIT[id]).map(g=>id?tuck(g,id):g)];
    if(s.glasses)for(const x of[-1,1]){hp.push(paint(new T.TorusGeometry(.083,.013,6,20),s.glasses,x*.112,-.005,.292,0,x*.36,0));hp.push(paint(cap(.01,.16),s.glasses,x*.262,.01,.13,Math.PI/2,0,0))}
    if(s.glasses)hp.push(paint(cap(.01,.04),s.glasses,0,0,.312,0,0,Math.PI/2));
    if(id){const l=[];hat(id,(g,c,...a)=>l.push(paint(g,c,...a)));const m=new T.Matrix4().makeScale(1.05,1.05,1.05);l.forEach(g=>hp.push(g.applyMatrix4(m)))}
    return merge(hp)};
  const hm=new T.Mesh(headGeo(s.hat),VMAT);hm.castShadow=true;head.add(hm);let plain=null;
  const face=new T.Mesh(faceGeo,faceMat('normal'));face.renderOrder=2;head.add(face);
  // the newest sticker, worn on the shirt
  let bm=null;function badge(em,col){const cv=document.createElement('canvas');cv.width=cv.height=96;const x=cv.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(48,48,46,0,7);x.fill();x.lineWidth=6;x.strokeStyle=col;x.beginPath();x.arc(48,48,39,0,7);x.stroke();x.font='50px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(em,48,52);
    const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;if(!bm){bm=new T.Mesh(new T.PlaneGeometry(.15,.15),new T.MeshLambertMaterial({transparent:true}));bm.position.set(.05,th-.075,bw*.8);bm.rotation.set(-.12,.3,0);body.add(bm)}bm.material.map?.dispose();bm.material.map=t;bm.material.needsUpdate=true}
  const st={g,body,head,aL,aR,s,mood:'normal',pose:'sit',ph:Math.random()*9,blink:Math.random()*4,hop:0,shake:0,badge,hat:null,
    wear(id){if(st.hat===id)return;st.hat=id;if(!plain)plain=hm.geometry;if(hm.geometry!==plain)hm.geometry.dispose();hm.geometry=id?headGeo(id):plain},
    face(k){st.mood=k;face.material=faceMat(k)},
    setPose(p){st.pose=p;sit.visible=p==='sit'||p==='raise'||p==='write';stand.visible=!sit.visible;body.position.y=sit.visible?.46:LL+.09},
    update(t,dt){
      const e=1-Math.exp(-dt*9),L=(o,k,v)=>{o.rotation[k]+=(v-o.rotation[k])*e},s1=Math.sin(t*2+st.ph),f=st.pose;
      body.scale.y=1+s1*.008;let lx=-1.15,lz=.12,rx=-1.15,rz=-.12,hx=s1*.02,hz=Math.sin(t*.9+st.ph)*.03,hy=Math.sin(t*.6+st.ph)*.1;
      if(f==='raise'){rx=-3.0+Math.sin(t*7+st.ph)*.07;rz=-.3+Math.sin(t*7+st.ph)*.1;hx-=.08;hz+=.1}
      if(f==='write'){rx=-1.25+Math.sin(t*11)*.05;hx=.34;hy=0}
      if(f==='stand'){lx=.05;lz=.16+s1*.02;rx=.05;rz=-.16-s1*.02}
      if(f==='cheer'){lx=-2.85+Math.sin(t*9)*.15;rx=-2.85-Math.sin(t*9)*.15;lz=.35;rz=-.35;hz=Math.sin(t*9)*.07}
      if(f==='wave'){lx=.05;lz=.16;rx=-2.75;rz=-.45+Math.sin(t*9)*.3}
      if(f==='run'){lx=Math.sin(t*16)*1.1;rx=-lx;lz=.2;rz=-.2;hx=.06}
      if(f==='think'){lx=.05;lz=.16;rx=-2.25;rz=.5;hz=.12}
      if(f==='offer'){lx=-1.35;rx=-1.35;lz=-.12;rz=.12}
      const up=(o,r)=>{o.scale.y+=((r<-2.6?1.75:1)-o.scale.y)*e};up(aL,lx);up(aR,rx);L(aL,'x',lx);L(aL,'z',lz);L(aR,'x',rx);L(aR,'z',rz);
      if(st.mood==='confused')hz+=.16;if(st.mood==='sad')hx+=.16;
      if(st.shake>0){st.shake-=dt;hy+=Math.sin(t*22)*.28}
      head.rotation.x+=(hx-head.rotation.x)*e;head.rotation.y+=(hy-head.rotation.y)*Math.min(1,e*2);head.rotation.z+=(hz-head.rotation.z)*e;
      if(st.hop>0){st.hop=Math.max(0,st.hop-dt*2.2);}g.position.y=Math.sin(Math.min(1,st.hop%1)*Math.PI)*.14;
      st.blink-=dt;if(st.mood==='normal'){if(st.blink<0){face.material=faceMat('blink');if(st.blink<-.13){st.blink=2+Math.random()*4;face.material=faceMat('normal')}}}
    }};
  st.setPose(A?'stand':'sit');return st;
}
