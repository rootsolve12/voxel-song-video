// Film: scenes in song order. Everything is a function of time.
const PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const PZ={x:0,y:0,z:0,ry:0,rx:0,rz:0,tx:0,tz:0,hx:0,hy:0,hz:0,ar:0,arz:.1,al:0,alz:.1,fr:.15,fl:.15,frz:0,flz:0,lr:0,ll:0,kr:0,kl:0};
const SITC={y:-1.2,lr:-1.45,ll:-1.35,kr:.35,kl:.2},EDGE={lr:-1.5,ll:-1.5,kr:1.35,kl:1.45};
// [start, mood, cam pos, look, fov, girl pose|0, boy pose|0, girl face, boy face]
const SC=[0,
 {a:0,m:'violet',c:[.2,2.6,11.5],l:[0,3.1,0],f:36,g:{x:1.75,y:.75,ry:-1.05,tx:.22,ar:1.25,fr:.25,al:.5,fl:.6,hx:.2},b:{x:-2,...SITC,ry:.95,ar:1.95,fr:.2,al:.3,alz:.35,hx:-.25},gf:['open','s3',-2],bf:['wide','o',2]},
 {a:4.7,m:'pink',c:[1.2,8.2,10],l:[0,.9,-4],f:36,g:0,b:{x:1.75,y:.1,z:1.2,rx:-PI/2,rz:PI/2,ar:2.6,arz:.7,al:2.4,alz:.8,hz:-.12,lr:.1,ll:-.12},bf:['closed','s4']},
 {a:8.4,m:'rose',c:[0,6,34],l:[0,7.4,0],f:38,g:{x:.62,y:4.1,z:-2,ry:-.35,...EDGE,hz:.12},b:{x:-.62,y:4.1,z:-2,ry:.35,...EDGE,hz:-.12},gf:['happy','s4'],bf:['open','s4',2]},
 {a:12.5,m:'violet',c:[.6,3.4,13.5],l:[-.2,4.3,0],f:37,g:{x:-2.25,y:-1.05,z:1.3,ry:.75,ar:1.1,fr:1.2,frz:.6,al:1.1,fl:1.2,flz:.6,hx:-.45},b:{x:1.75,y:3,z:-1.2,ry:-.35,ar:2.95,arz:.05,al:.4,alz:.5,hx:-.45,kl:.5,ll:-.35},gf:['wide','s4',2],bf:['open','s5',0]},
 {a:16.2,m:'night',c:[0,2.9,16.5],l:[0,4.6,0],f:36,g:{x:.72,y:.12,z:.2,ry:-.4,...EDGE,hz:.22,ar:.5,fr:.8,al:.3,fl:.5},b:{x:-.72,y:.12,z:.2,ry:.35,...EDGE,hz:-.12,al:2.3,alz:.2,ar:.3,hx:-.2},gf:['happy','s4'],bf:['open','s4',2]},
 {a:22.3,m:'rose',c:[.2,2.8,11],l:[0,3.2,0],f:35,g:{x:1.55,y:.05,ry:-.95,ar:1.2,fr:2.1,frz:.45,al:1.2,fl:2.1,flz:.45,hx:.12},b:{x:-1.65,y:-.62,ry:.95,lr:-1.5,kr:1.5,ll:.1,kl:1.5,ar:1.5,fr:.45,frz:.25,al:1.5,fl:.45,flz:.25,hx:-.2},gf:['wide','s4',-2],bf:['open','s4',2]},
 {a:27.2,m:'pink',c:[0,3.4,19],l:[0,5.2,0],f:36,g:{x:2.2,y:.05,z:.5,ry:-.85,ar:2.3,arz:.6,al:2.3,alz:.6,hx:-.25},b:{x:-1.75,y:0,z:.6,ry:1,tx:.16,ar:1.2,fr:.7,al:2.7,fl:.5,lr:-.45,ll:.4,kl:.5},gf:['happy','laugh'],bf:['open','s5',2]},
 {a:31.8,m:'rose',c:[0,3.3,8.2],l:[0,3.7,0],f:36,g:0,b:{ar:1.3,fr:2,frz:.75,al:1.3,fl:2,flz:.75,hz:.14,hx:-.05},bf:['heart','laugh']},
 {a:35.6,m:'violet',c:[1.1,3.5,11.5],l:[-.3,3.6,-2],f:36,g:{x:.1,y:.1,z:-1.9,ar:.9,arz:.45,al:.9,alz:.45},b:{x:-1.5,y:0,z:2.7,ry:PI-.35,hx:-.1,al:.2,ar:.7,fr:.5},gf:['open','s4',-1],bf:['wide','o']},
 {a:39.4,m:'pink',c:[1.4,3.4,17],l:[.3,3.7,0],f:37,g:{x:1.9,y:1.2,z:.6,ry:-.9,tx:.12,ar:1.1,fr:.1,al:1.3,fl:.1,hx:.15},b:{x:-1.9,y:0,ry:.7,ar:1.1,arz:.7,al:1.1,alz:.7,hx:-.12},gf:['open','s4',-2],bf:['wide','s5',2]},
 {a:43.5,m:'rose',c:[0,3.2,18],l:[0,4.3,0],f:38,g:{x:1.0,y:.06,z:3.5,ry:-.3,ar:.35,arz:.25,al:.2,hy:-.2,hz:.08},b:{x:-1.0,y:0,z:3.5,ry:.3,ar:.2,al:.35,alz:.25,hy:.2,lr:-.35,ll:.3,kl:.3},gf:['happy','s4'],bf:['open','s4',2]},
 {a:47.4,m:'violet',c:[.5,3.2,9.8],l:[0,3.6,0],f:35,g:{x:1.2,y:.12,z:.2,ry:-.62,ar:2.35,fr:.55,frz:.35,al:.4,fl:.7,hz:.1},b:{x:-.75,y:0,z:.2,ry:.3,ar:2.35,arz:-.15,fr:1.25,frz:.35,al:.3,fl:.4,hx:-.05,hz:-.06},gf:['open','s4',-3],bf:['wink','s4']},
 {a:51.4,m:'gold',c:[0,2.6,14.5],l:[0,3.6,0],f:37,g:{x:1.55,y:3.1,rx:.95,rz:-.1,ar:.35,arz:1.35,al:.3,alz:1.2,hx:-.75,lr:.12,ll:.2},b:{x:-1.45,y:2.1,rx:.95,rz:.1,ar:.3,arz:1.35,al:.35,alz:1.25,hx:-.75,lr:.25,ll:.05,kr:.3},gf:['happy','laugh'],bf:['open','s5',2]},
 {a:56.8,m:'night',c:[0,3,15.5],l:[0,4.4,0],f:36,g:0,b:{x:-.5,y:.12,z:.2,ry:.25,...EDGE,ar:.75,fr:2.05,frz:.4,al:.5,fl:1.4,flz:.7,hx:.02,hz:.16},bf:['sleepy','flat']},
 {a:60.9,m:'night',c:[1,2.6,11],l:[.4,3.4,0],f:36,g:0,b:{x:-.9,...SITC,ry:.85,ar:1.7,fr:.3,al:.4,fl:1.2,flz:.6,hx:-.35},bf:['tear','frown',2]},
 {a:65,m:'violet',c:[.3,2.9,12],l:[0,3,0],f:36,g:0,b:{x:1.8,y:.42,z:0,rx:-PI/2+.12,rz:PI/2,ar:2.7,arz:.35,fr:1.3,frz:.5,al:2.7,alz:.35,fl:1.3,flz:.5},bf:['wide','flat',2]},
 {a:69.2,m:'rose',c:[0,2.9,9.4],l:[-.1,3.2,0],f:35,g:{x:-1.35,y:.1,z:.5,ry:.95,tx:.2,al:1.45,fl:.25,ar:.4,hz:-.1},b:{x:1.35,y:0,z:.1,ry:-.85,hx:-.1,ar:.2,al:.2},gf:['wink','tongue',2],bf:['cross','s2']},
 {a:70.9,m:'violet',c:[0,31,19],l:[0,0,-1.2],f:36,g:{x:.4,y:.1,ry:-1.3,ar:1.35,fr:.6,al:1.35,fl:.6,hx:.25,hz:.2},b:{x:-.4,y:0,ry:1.3,ar:1.2,fr:.8,al:1.2,fl:.8,hx:.2},gf:['closed','s4'],bf:['closed','s4']}];
const at=t=>{let i=1;while(i<SC.length-1&&SC[i+1].a<=t)i++;return i};
const ZF=[1,1.42,1.1,.82,1.3,1.2,1.35,1,1.25,1.25,1.1,1,1.2,1.25,1.2,1.3,1.3,1.4,1];
let OZ=0;
const TR=(i,u)=>i===2?-1.5*u:i===11?-3.4+1.15*u:i===13?-3*u:0;
const WD=[0,1,-1,1,1,0,-1,1,1,-1,1,-1,0,0,1,1,-1,1,1];
// per-scene camera: [zoom start, zoom end, orbit start, orbit end]
const CM=[0,[1.22,.97,-.1,.04],[1.05,.98,.05,-.03],[.5,1.02,.12,0],[1.08,.98,-.06,.05],[1.14,.96,.1,-.04],[1.1,.93,-.1,.05],[1.06,.98,.06,-.05],[1.12,.9,-.08,.08],[1.12,.92,.05,-.05],[1.08,.96,-.09,.05],[1.06,.97,.05,-.05],[1.1,.95,-.05,.04],[1.1,.94,-.1,.1],[1.12,.95,-.06,.05],[1.1,.94,.08,-.05],[1.08,.94,-.06,.06],[1.08,.95,0,0],[1,1,0,0]];
function camAt(t){const i=at(t),s=SC[i],e=(SC[i+1]||{a:74.4}).a,u=t-s.a,n=cl(u/(e-s.a)),q=CM[i],k=i===3?io(cl(n*1.15)):1-Math.pow(1-n,1.7),z=lerp(q[0],q[1],k)*ZF[i],o=lerp(q[2],q[3],k),oz=TR(i,u);
 let l=[X(i)+s.l[0],s.l[1],s.l[2]+oz],dx=(s.c[0]-s.l[0])*z,dy=(s.c[1]-s.l[1])*z,dz=(s.c[2]-s.l[2])*z;
 if(i===18){const m=io(cl((u-.35)/1.7)),a=lerp(.06,1.0,m),d=lerp(15,36.6,m);dx=0;dy=Math.sin(a)*d;dz=Math.cos(a)*d;l=[X(i),lerp(2.6,0,m),lerp(0,-1.2,m)]}
 const c=Math.cos(o),w=Math.sin(o),p=[l[0]+dx*c+dz*w,l[1]+dy,l[2]+dz*c-dx*w];
 let W=0,A=0;if(i>1&&u<.42){W=-Math.pow(1-u/.42,3);A=WD[i]}if(i<18&&e-t<.24){W=Math.pow(1-(e-t)/.24,2.6);A=WD[i+1]}
 if(W){const v=W*9;if(A){p[0]+=v*A;l[0]+=v*A}else{p[1]+=v;l[1]+=v}}
 return[p,l,s.f]}
const cam=new THREE.PerspectiveCamera(36,1080/1920,.3,700);
function setCam(c,t){const[p,l,f]=camAt(t);c.position.set(...p);c.fov=f;c.updateProjectionMatrix();c.lookAt(...l);c.updateMatrixWorld(true);return c.position.distanceTo(V(...l))}
const W='#ffffff',PU='#6a22c4',HP='#ff3f9b',MG='#d8198a',YE='#ffe27a',LP='#ffc2ea',DP='#4b1a9c';
const PH=[
 [3,4.65,.9,0,[[.62,.62,['Aapki',1.0,W],['line',1.9,LP]]]],
 [6.6,7.95,.9,'c',[[.62,.72,['yahan',5.0,MG],['likho',5.5,DP]]]],
 [15,16.15,.9,0,[[.8,.8,['Aapki',12.6,W],['line',13.66,LP]],[.62,.66,['yahan',14.62,W],['likho',15.68,YE]]]],
 [20.5,22.2,.9,0,[[.58,.44,['Aapki',16.28,HP],['line',16.8,W]],[.44,.44,['yahan',19.06,HP],['likho',20.7,W]]]],
 [24.2,27,.9,0,[[.62,.6,['Aapki',22.75,MG]]]],
 [30.8,31.75,.9,0,[[.68,.8,['line',27.9,DP]],[.45,.6,['yahan',30.3,MG]]]],
 [34.8,35.5,.9,0,[[.68,.8,['likho',31.92,DP]],[.45,.66,['Aapki',33.8,MG]]]],
 [38.9,39.35,.9,0,[[.68,.8,['line',35.72,LP],['yahan',36.44,W]],[.45,.5,['likho',38.42,YE]]]],
 [42.7,43.4,.9,0,[[.68,.8,['Aapki',39.54,DP]],[.46,.74,['line',41.34,MG]]]],
 [46.7,46.95,.85,'c',[[.68,.8,['yahan',43.6,DP]],[.48,.54,['likho',45.86,MG]]]],
 [50.5,51.3,.9,0,[[.76,.8,['Aapki',47.54,W]],[.6,.8,['line',49.16,YE]]]],
 [60.3,60.8,.9,0,[[.68,.8,['yahan',57,W]],[.48,.5,['likho',59.54,LP]]]],
 [64.4,64.95,.9,0,[[.68,.8,['Aapki',61,W]],[.48,.5,['line',63.48,'#8fdcff']]]],
 [68.6,69.15,.9,0,[[.68,.8,['yahan',65.1,W]],[.48,.8,['likho',67.34,LP]]]],
 [70.2,70.85,.9,0,[[.64,.62,['Aapki',69.34,MG]]]],
 [73.2,74.5,.8,'c',[[.7,.7,['line',70.96,DP],['yahan',71.62,MG]]]],
];
let wordObjs=[];const tc=new THREE.PerspectiveCamera(35,1080/1920,.3,600);
function buildWords(){const k=document.createElement('canvas');k.width=600;k.height=100;const x=k.getContext('2d',{willReadFrequently:true});let wi=0;
 const scan=txt=>{x.clearRect(0,0,600,100);x.font='800 32px MuktaV';x.fillStyle='#000';x.fillText(txt,20,60);const d=x.getImageData(0,0,600,100).data,v=[];let x0=999,x1=0,y0=99,y1=0;for(let j=0;j<100;j++)for(let i=0;i<600;i++)if(d[(j*600+i)*4+3]>128){v.push([i,j]);y0=Math.min(y0,j);y1=Math.max(y1,j);x0=Math.min(x0,i);x1=Math.max(x1,i)}return{v,x0,x1,y0,y1,w:x1-x0+1}};
 for(const[T,out,df,follow,rows]of PH){const dist=setCam(tc,T)*df,hw=Math.tan(tc.fov*Math.PI/360)*dist*tc.aspect;
  let yy=null;for(const[y,wf,...ws]of rows){const sc=ws.map(w=>scan(w[0])),tot=sc.reduce((n,c)=>n+c.w,0)+9*(ws.length-1),s=wf*2*hw/tot;let cx=-.06*hw-tot*s/2;const up=(47-Math.min(...sc.map(c=>c.y0)))*s,dn=(Math.max(...sc.map(c=>c.y1))-47)*s;const Y=yy===null?y*hw/tc.aspect:yy-up-.028*hw/tc.aspect;yy=Y-dn;
   ws.forEach(([txt,a,col],n)=>{const{v,x0,x1,w}=sc[n];const g=new THREE.Group();g.position.set(cx+w*s/2,Y,-dist).applyMatrix4(tc.matrixWorld);cx+=(w+9)*s;g.quaternion.copy(tc.quaternion);
    const m=new THREE.InstancedMesh(unit,mat('#fff',{emissive:col,emissiveIntensity:.55}),v.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const r=mul(++wi+5);
    const vx=v.map(([i,j],q)=>{m.setColorAt(q,C.set(col).offsetHSL(0,0,(r()-.5)*.05));return{x:(i-(x0+x1)/2)*s,y:(47-j)*s,u:(i-x0)/w,r:[r()-.5,r()-.5,r()-.5],d:r()}});g.add(m);scene.add(g);
    g.updateMatrixWorld(true);wordObjs.push({loc:follow==='c'&&g.matrixWorld.clone().premultiply(tc.matrixWorld.clone().invert()),g,m,vx,s,a:a-.06,b:out,follow,base:g.position.clone(),cx:camAt(T)[1],last:null})})}}}
function updWords(t){for(const w of wordObjs){const on=t>=w.a&&t<w.b+.3;w.g.visible=on;if(!on)continue;
 if(w.loc){w.g.matrix.multiplyMatrices(cam.matrixWorld,w.loc).decompose(w.g.position,w.g.quaternion,w.g.scale)}
 const st=t<w.a+.62?t:t>w.b?t:'hold';if(st===w.last)continue;w.last=st;const s=w.s;
 w.vx.forEach((q,n)=>{const e=cl((t-w.a-q.u*.26-q.d*.08)/.24),o=t>w.b?cl((t-w.b-q.d*.1)/.2):0,k=1-Math.pow(1-e,3),z=Math.max(.0001,k*(1-o)),f=1-k;
  O.position.set(q.x+q.r[0]*s*14*f+q.r[0]*o*s*26,q.y+(q.r[1]*12+6)*s*f+o*s*(14+q.r[1]*22),(q.r[2]*20+8)*s*f+q.r[2]*o*s*30);O.rotation.set(q.r[0]*6*(f+o),q.r[1]*6*(f+o),0);O.scale.set(s*z*.985,s*z*.985,s*4*z);O.updateMatrix();w.m.setMatrixAt(n,O.matrix)});w.m.instanceMatrix.needsUpdate=true}}
// ---- acting
const wv=(t,f,a=1,p=0)=>Math.sin(t*f+p)*a;
const walk=(p,c,a=.55)=>{const k=Math.sin(c);p.lr=-k*a;p.ll=k*a;p.kr=Math.max(0,Math.cos(c))*a*1.1;p.kl=Math.max(0,-Math.cos(c))*a*1.1;p.y+=Math.abs(k)*.1};
// blink: closed for 4 frames now and then
const bl=(t,p,e)=>/open|wide/.test(e)&&((t+p)%2.6)<.13?'closed':e;
// each returns faces [girl,boy] or nothing (keeps the scene's own); st = shared numbers for the props
const AC={
1:(u,g,b,E,st,t)=>{const k=E(.45,1);g.y+=(1-E(0,1.1))*2.4;g.ar=lerp(.35,1.25,k)+wv(t,2,.03);g.hx+=wv(t,1.4,.05);st.star=back(E(.9,1.35));b.hx=lerp(.35,-.25,E(.9,1.3));b.ar=lerp(.5,1.95,E(1.2,1.7));b.tx=-.06*E(.95,1.2)+wv(t,2,.02);
  return[['open',u<1.1?'s2':'s4',-2],u<.95?['closed','flat']:u<3?['wide','o',2]:['open','s5',2]]},
2:(u,g,b,E,st,t)=>{b.y+=wv(t,1.7,.13);b.x+=wv(t,.9,.22);b.rx+=wv(t,1.3,.05);b.ar+=wv(t,1.2,.1);b.lr+=wv(t,2,.08);b.ll-=wv(t,2,.08);return[0,u<1.9?['happy','s4']:['closed','s5']]},
3:(u,g,b,E,st,t)=>{for(const p of[g,b]){p.y+=wv(t,1.8,.1);p.kr+=wv(t,3,.22);p.kl-=wv(t,3,.22)}g.hz+=.12*E(1.2,2);b.hz-=.1*E(1.4,2.2);st.sw=wv(t,1.8,.1)},
4:(u,g,b,E,st,t)=>{const c=cl(u/2.1)*2,h=c%1,w=c>=2?2:Math.floor(c)+ss(.1,.9,h),j=c<2?Math.sin(cl((h-.1)/.8)*PI)*.55:0;b.x=lerp(-.35,1.95,w/2);b.z=lerp(-.7,-1.4,w/2);b.y=lerp(.9,3,w/2)+j;if(c<2){b.lr=-.7*Math.sin(h*PI);b.kr=.9*Math.sin(h*PI);b.ar=.9*Math.sin(h*PI);b.ry=.9}else b.ry=lerp(.9,-.35,E(2.1,2.5));
  if(c>=2){b.ar=lerp(.2,2.95,E(2.3,2.85));b.y+=E(2.7,2.95)*.35*Math.sin(cl((u-2.7)/.5)*PI)}b.hx=lerp(-.1,-.45,E(1.8,2.4));st.got=E(2.8,3);g.hx+=wv(t,2,.05);return[u<2.9?['wide','o',2]:['happy','laugh'],u<2.9?['open','s3',2]:['happy','laugh']]},
5:(u,g,b,E,st,t)=>{for(const p of[g,b]){p.kr+=wv(t,3.2,.28);p.kl-=wv(t,3.2,.28)}st.line=u;g.hz=lerp(-.05,.24,E(2.6,3.4));b.hz=lerp(.05,-.14,E(3,3.8));b.al=.4;b.alz=.25;b.arz=.35;b.ar=lerp(.3,2.5,E(.3,.9))*(1-.8*E(3.4,4));return[u<2.6?['wide','o',-1]:u<3?['open','s4']:['happy','s4'],u<3.6?['open','s4',2]:['happy','s4']]},
6:(u,g,b,E,st,t)=>{const k=E(.1,.65);b.y=lerp(0,-.62,k);b.lr=-1.5*k;b.kr=1.5*k;b.ll=.1*k;b.kl=1.5*k;b.ar=b.al=lerp(.1,1.5,E(.55,1.05));st.star=back(E(.55,.95));const c=E(1.2,1.6);g.ar=lerp(.2,1.2,c);g.al=lerp(.2,1.2,c);g.fr=lerp(.2,2.1,c);g.fl=lerp(.2,2.1,c);g.tz=wv(t,3,.05)*E(2.4,3);g.y+=E(2.8,3)*Math.abs(wv(t,5,.1));g.hx+=.08*E(2.6,3);
  return[u<1.2?['open','s2',-2]:u<2.9?['wide','o',-2]:['happy','s5'],['open',u<1.2?'s2':'s5',2]]},
7:(u,g,b,E,st,t)=>{const k=E(0,2.7),d=(1-k)*1.3;b.x-=d;st.pull=d;if(k<.995)walk(b,b.x*3.6);b.tx=.16*(1-E(2.5,2.9));g.ar+=wv(t,8,.18);g.al-=wv(t,8,.18);g.y+=Math.abs(wv(t,5.5,.14));st.bob=wv(t,2,.16);return[['happy','laugh'],u<2.8?['open','s5',2]:['happy','laugh']]},
8:(u,g,b,E,st,t)=>{const h=E(1.9,2.1);b.hz=wv(t,3.4,.17);b.tz=wv(t,3.4,.05);b.y+=Math.abs(wv(t,5.7,.07));b.ar=b.al=lerp(.3,1.3,E(.3,.8));b.fr=b.fl=lerp(.3,2,E(.3,.8));st.grow=lerp(.35,1,back(h));return[0,u<1?['wide','o']:u<1.95?['open','s5']:['heart','laugh']]},
9:(u,g,b,E,st,t)=>{const k=E(.7,2.3);g.z=lerp(-3.6,-1.9,k);g.y+=wv(t,2,.06);g.ar=g.al=lerp(.1,1,E(2.5,3));g.arz=g.alz=lerp(.1,.55,E(2.5,3));b.ar=lerp(.1,.9,E(1.4,2.2));b.hx=lerp(-.35,-.05,E(.5,1.2));b.hz+=wv(t,1.6,.05);st.star=back(E(.4,.8));return[u<2.5?['closed','s3']:['open','s5',-1],['wide','o']]},
10:(u,g,b,E,st,t)=>{const k=E(.6,1.9);g.x+=(1-k)*3.4;g.y+=(1-k)*3.6+wv(t,2.4,.12);g.rz=.25*(1-k);g.ar+=wv(t,4,.12);g.al-=wv(t,4,.12);const s=1-E(1,1.6);b.hx=lerp(-.12,.42,s);b.ar=b.al=lerp(1.1,.1,s);b.arz=b.alz=lerp(.7,.1,s);b.tx=.12*s;return[['open',u<2.4?'s4':'s5',-2],u<1.2?['sad','flat']:u<2?['wide','o',2]:['happy','laugh']]},
11:(u,g,b,E,st,t)=>{walk(b,t*5.2,.5);g.y+=wv(t,5.2,.07);g.tz=wv(t,2.6,.04);b.ar=wv(t,5.2,.3)+.1;b.al=.35+wv(t,2.6,.12);g.ar=.35+wv(t,2.6,.12);g.hy=-.2-.3*E(1.8,2.3);b.hy=.2+.35*E(1.2,1.7);return[u<2?['open','s4',-1]:['happy','laugh'],u<2.3?['open','s4',2]:['happy','s4']]},
12:(u,g,b,E,st,t)=>{b.ar=2.35+wv(t,7,.14)*(1-E(2.3,2.6));b.fr=1.25+wv(t,7,.22)*(1-E(2.3,2.6));b.hz+=.12*E(2.5,2.8);b.hy=lerp(-.1,.2,E(2.3,2.7));g.ar+=wv(t,4,.08);g.hz+=wv(t,2.4,.05);g.y+=E(2.8,3)*Math.abs(wv(t,6,.08));return[u<2.7?['open','s4',-3]:['happy','laugh'],u<2.5?['open','s3']:['wink','s5']]},
13:(u,g,b,E,st,t)=>{b.y+=wv(t,1.9,.28);g.y+=wv(t,1.9,.28,1.1);b.rz=.1+wv(t,1.5,.16);g.rz=-.1+wv(t,1.5,.16,.8);b.lr+=wv(t,3,.14);b.ll-=wv(t,3,.14);b.x+=E(2.6,3.6)*.25;g.x-=E(2.6,3.6)*.2;b.al+=wv(t,2,.12);return[['happy',u<3?'laugh':'s5'],u<2.6?['open','laugh',2]:['happy','laugh']]},
14:(u,g,b,E,st,t)=>{const nod=E(1.5,2.3)*(1-E(2.45,2.6));b.hx=.02+.5*nod;b.hy=wv(t,1.1,.12)*(1-nod);b.kr+=wv(t,2,.18);b.kl-=wv(t,2,.18);b.y+=E(2.5,2.6)*Math.max(0,1-(u-2.55)*4)*.2;return[0,u<1.5?['open','flat',Math.sin(t*2)>0?2:-2]:u<2.5?['sleepy','flat']:u<3.1?['wide','o']:['sleepy','frown']]},
15:(u,g,b,E,st,t)=>{const k=E(2.2,2.6);b.hx=lerp(-.4,-.08,k);b.tx=wv(t,11,.025)*k+.05*k;b.ar=lerp(2.1,1.7,k);b.al=lerp(.4,1.5,k);st.tear=k;return[0,u<2.4?['sad','o',2]:['tear','frown',2]]},
16:(u,g,b,E,st,t)=>{st.pop=u;b.hz+=wv(t,1.4,.12);b.lr=.05*Math.sin(t*3);b.kr=.7*E(2,2.4);b.lr-=.6*E(2,2.4);b.ar+=wv(t,2,.12);return[0,u<2.2?['wide','flat',Math.sin(t*2.6)>0?2:-2]:['narrow','pout',2]]},
17:(u,g,b,E,st,t)=>{g.y+=(1-back(E(.12,.5)))*-3;g.hz+=wv(t,9,.08);g.al+=wv(t,9,.12);b.ry=lerp(-.85,.1,E(.75,1.05));b.hx=lerp(0,-.12,E(.75,1));return[['wink','tongue',2],u<.35?['open','flat',-2]:u<.8?['wide','o',-2]:['narrow','pout',2]]},
18:(u,g,b,E,st,t)=>{const d=1-E(0,.75);g.x+=d*2;b.x-=d*2;walk(b,u*11*(d>0?1:0),.6*Math.min(1,d*3));const k=E(.5,.95);b.ar=b.al=1.2*k+.3;g.ar=g.al=1.35*k+.4;g.hz=.2*k;return[u<.6?['happy','laugh']:['closed','s4'],u<.6?['happy','laugh']:['closed','s4']]}};
function apply(p,q,ox){p.root.position.set(ox+q.x,q.y,q.z+OZ);p.root.rotation.set(q.rx,q.ry,q.rz);p.torso.rotation.set(q.tx,0,q.tz);p.head.rotation.set(q.hx,q.hy,q.hz);
 p.aR.rotation.set(-q.ar,0,-q.arz);p.aL.rotation.set(-q.al,0,q.alz);p.fR.rotation.set(-q.fr,0,q.frz);p.fL.rotation.set(-q.fl,0,-q.flz);p.lR.rotation.x=q.lr;p.lL.rotation.x=q.ll;p.kR.rotation.x=q.kr;p.kL.rotation.x=q.kl}
const put=(o,x,y,z,s=1,ry=0,rz=0,rx=0)=>{o.visible=true;o.position.set(x,y,z+OZ);o.rotation.set(rx,ry,rz);o.scale.setScalar(s)};
const link=(o,a,b)=>{o.visible=true;o.position.copy(a).add(b).multiplyScalar(.5);o.position.z+=OZ;o.scale.y=a.distanceTo(b);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())};
const HC=(a,s)=>[s*16*Math.pow(Math.sin(a),3),s*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];
const lines=Array.from({length:12},()=>{const m=bx(scene,0,0,0,.05,1,.05,new THREE.MeshBasicMaterial({color:new THREE.Color(1.2,.95,1.4),fog:false}));m.castShadow=false;return m});
const tears=Array.from({length:8},()=>bx(scene,0,0,0,.12,.2,.12,new THREE.MeshBasicMaterial({color:new THREE.Color(.8,1.4,2)})));
function act(t){const i=at(t),s=SC[i],o=X(i),u=t-s.a,E=(a,b)=>ss(a,b,u),st={star:1,got:0,line:9,pull:0,bob:0,grow:1,tear:0,pop:9,sw:0};OZ=TR(i,u);SEA.x=o;setMood(s.m);const G={...PZ,...s.g},B={...PZ,...s.b},F=AC[i](u,G,B,E,st,t)||[s.gf,s.bf];
 for(const q of[seat,moon,toyMoon,mirror,frame,rope,whale,star,...extraStars,...birds,...hearts,...sheep,...planes,...bubbles,...lines,...tears])q.visible=false;
 girl.root.visible=!!s.g;boy.root.visible=!!s.b;const fl=Math.sin(t*2)*.05;
 if(s.g){G.y+=[1,10,13].includes(i)?fl:0;G.hz+=Math.sin(t*1.6)*.03;apply(girl,G,o);const f=F[0]||s.gf;face(girl,bl(t,.7,f[0]),f[1],f[2]);girl.gown.visible=!(s.g.kr>1);girl.wings.forEach((w,k)=>w.rotation.y=(k?1:-1)*(.38+Math.sin(t*(i===10||i===13||i===1?11:6))*.2))}
 if(s.b){B.hz+=Math.sin(t*1.8+1)*.03;apply(boy,B,o);const f=F[1]||s.bf;face(boy,bl(t,0,f[0]),f[1],f[2])}
 let lp=null,li=0;const hero=(x,y,z,k=1)=>{put(star,o+x,y,z,k,Math.sin(t*1.5)*.4);lp=[o+x,y,z+.7];li=9};
 const sparks=(x,y,z,r,rz=r)=>{for(let n=0;n<260;n++){const q=spS[n],k=(t*.12*(1+q[3])+q[4])%1;O.position.set(o+x+q[0]*r,y+q[1]*r*1.5+k*2,z+q[2]*rz+OZ);O.rotation.set(0,0,.78);O.scale.setScalar(.052*Math.sin(k*PI)*(1+q[3]*1.3)+.0001);O.updateMatrix();spark.setMatrixAt(n,O.matrix)}spark.instanceMatrix.needsUpdate=true};
 const petals=on=>{petal.visible=on;if(on){for(let n=0;n<130;n++){const q=spS[n],k=(t*.07+q[4])%1;O.position.set(o+q[0]*8+Math.sin(t+n)*.5,9-k*10,q[2]*5-3.5+OZ);O.rotation.set(t+n,n,t*.7);O.scale.set(.2,.05,.16);O.updateMatrix();petal.setMatrixAt(n,O.matrix)}petal.instanceMatrix.needsUpdate=true}};
 const flock=(x,y,z,k=1,d=1)=>birds.forEach((q,n)=>{const m=Math.ceil(n/2),e=n%2?1:-1;put(q,o+x+e*m*1.5*k+Math.sin(t+n)*.2,y+m*.55*k+Math.sin(t*2+n)*.2,z-m*.9*k,k,d);q.w.forEach((w,j)=>w.rotation.z=(j?1:-1)*(Math.sin(t*9+n)*.6+.1))});
 const float=(n0,r,y,z,k=1)=>hearts.forEach((h,n)=>{if(n>=n0)return;const a=n*2.4+t*.25;put(h,o+Math.cos(a)*(r+(n%3)*.5),y+((n*.73+t*.6)%3),z+Math.sin(a)*1.2,k*(.7+(n%3)*.25),Math.sin(t+n)*.4,Math.sin(t*1.3+n)*.2)});
 sparks(0,4,-1,5.5,3);petals([3,7,8,11,13].includes(i));const bigMoon=(x,y,z,k)=>put(moon,o+x,y,z,k);
 if(i===1){bigMoon(0,5,-46,.6);hero(-.12,2.55,.75,1.15*st.star+.0001);li=9*st.star;lines.forEach((m,n)=>{if(n>9||st.star<.3)return;const a=n/10*6.283+t*.3;put(m,o-.12+Math.cos(a)*.85,2.55+Math.sin(a)*.85*1,.7,1,0,a-PI/2);m.scale.set(.05,.32*st.star*(.8+.2*Math.sin(t*6)),.05)})}
 if(i===2){bigMoon(0,20,-80,1.5);hero(-2.1+wv(t,1.3,.15),1.9+wv(t,1.9,.12),-1.2,1.1);extraStars.forEach((q,n)=>put(q,o+Math.sin(n*1.4)*2.4,.3+n*.18,-3-n*2.4,.7-.03*n,n));birds.slice(0,5).forEach((q,n)=>{put(q,o-3+n*1.7,5+n%2,-14-n,.8,PI);q.w.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*9+n)*.6)})}
 if(i===3){bigMoon(9,30,-90,.8);put(seat,o,5.2+st.sw,-2,.56);flock(-5,17,-22,.9,.6);hearts.slice(0,5).forEach((h,n)=>put(h,o+(n-2)*.7,8.2+n%2*.6+(t%1)*.3,-2,.8))}
 if(i===4){hero(lerp(1.5,B.x-.5,st.got),st.got?B.y+4.0:7.05+wv(t,2,.05),-.75,1.25+.3*st.got*Math.max(0,1-(u-2.9)*2)*(u>2.8?1:0));li=6+10*st.got;extraStars.forEach((q,n)=>n<4?put(q,o-2.05+(n%2)*.35,1.3+Math.floor(n/2)*.35,2.2,.6,n):put(q,o-4+((n*37)%80)/10,5.6+((n*23)%35)/14,-7,1,n*.7));bigMoon(-8,13,-80,.45)}
 if(i===5){put(seat,o,1.2,0,.62);const N=10,pt=n=>{const[a,b]=HC(n/N*6.283,.235);return V(o+a,10.3+b*.98,-7)};lines.forEach((m,n)=>{const k=cl((st.line-.5-n*.22)/.22);if(n<N&&k>0)link(m,pt(n),pt(n).lerp(pt(n+1),k))});extraStars.concat(star).forEach((q,n)=>{const p=pt(n);put(q,p.x,p.y,p.z,1.15*back(cl((st.line-.1-n*.12)/.3))*(1+.08*Math.sin(t*4+n))+.0001,0)});lp=[o,3.5,3];li=9}
 if(i===6){bigMoon(0,7,-60,.55);hero(-.12,2.45,.35,1.35*st.star+.0001);li=9*st.star;if(u>2.6)float(8,2.6,2.4,-1.6,.9)}
 if(i===7){put(toyMoon,o-2.3-st.pull*1.1,6.3+st.bob,-1,.55,0,wv(t,1.6,.05));link(rope,V(o-1.6-st.pull,3.75,.7),V(o-2.2-st.pull*1.1,4.6+st.bob,-.9));put(star,o+3.35,3.7,2.1,.01);float(7,3.6,3.4,-1,.9);flock(6,12,-24,.8,-.6)}
 if(i===8){float(20,2,1.2,-1.9,st.grow);birds.slice(0,5).forEach((q,n)=>{const a=n/5*6.283+t*1.6;put(q,o+Math.cos(a)*1.5,4.75+Math.sin(a*2)*.12,Math.sin(a)*1.3,.42,-a);q.w.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*14+n)*.7)})}
 if(i===9){hero(.1,4.75,-1.7,st.star+.0001);lp=[o,2.6,-.3];li=11}
 if(i===10){bigMoon(-2,10,-70,.55);lp=[o+.6,3.8,3.2];li=9;put(whale,o+.6-u*.8,6.3+Math.sin(u*.8)*.9,-14,.58,.3,-.3+u*.12);for(let n=0;n<9;n++){const k=(t*.45+n/9)%1;put(extraStars[n],o+1.1-k*1.2+Math.sin(n*2)*.45,3-k*4.6,1+Math.cos(n*2)*.4,(u>1.7?.42:.0001),n+t)}}
 if(i===11){bigMoon(0,10,-85,.65);flock(-3,12,-26,.8,.4);hero(0,2.1,4.2,.55)}
 if(i===12){put(mirror,o,3.1,-1.7,.8);put(frame,o,3.1,-1.55,.8);hero(.02,4.55,.85,.6)}
 if(i===13){bigMoon(0,8,-80,1);flock(0,6.4+wv(t,1,.3),-7+u*.5,.95,PI);hero(.05,4.2,1.1,.8)}
 if(i===14){put(seat,o,1.2,0,.62);sheep.forEach((g,n)=>{const u=((t*.16+n*.25)%1);put(g,o-6+u*12,4.9+Math.sin(u*PI)*1.2,-2.5,.8,0,(.5-u)*.6)});extraStars.forEach((q,n)=>put(q,o-4+n,12.6+Math.sin(n*2)*.6,-8,.9));lp=[o,3.6,3];li=9}
 if(i===15){bigMoon(8,10,-75,.45);planes.forEach((g,n)=>{const u=(t*.06+n/9)%1;put(g,o+.6+u*3.2+Math.sin(n)*.4,2.6+u*4.4,1-u*9,1-u*.45,2.6,.2,.55)});tears.forEach((m,n)=>{const u=(t*.5+n/8)%1;m.visible=st.tear>.3;m.position.set(o-.55+(n%2)*.45+u*.35,2.05-u*2.4,1+u*.3);m.scale.set(.11,.19,.11)});put(star,o+5.1,9.4,-8,1.8);lp=[o+.8,3.4,2.5];li=9}
 if(i===16){bubbles.forEach((g,n)=>{const a=n/6*6.283+t*.4;put(g,o+Math.cos(a)*1.95,3.1+Math.sin(a)*.95,Math.sin(a)*.8-.6,.62*back(cl((st.pop-.3-n*.32)/.3))+.0001,0,Math.sin(t+n)*.08)});bigMoon(6,8,-60,.4);lp=[o-1,3,2];li=10}
 if(i===17){hero(.1,3.35,.95,.5);float(8,2.8,3,-1.3,.9)}
 if(i===18){hero(0,3.9,.4,.8*E(.6,.9)+.0001);float(10,3.4,1,0,1);li=9}
 if(lp){lamp.position.set(lp[0],lp[1],lp[2]+OZ);lamp.intensity=li}else lamp.intensity=0;
}
const setTime=()=>{};
// ---- renderer: many jittered sub-frames per frame = motion blur, soft shadow, lens blur, clean edges
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(1080,1920,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const acc=new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,depthBuffer:false});
class Acc extends PP.Pass{constructor(){super('Acc');this.needsSwap=false;this.w=1;this.fullscreenMaterial=new THREE.ShaderMaterial({uniforms:{m:{value:null},w:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(m,v).rgb,vec3(6.))*w,w);}',blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,depthTest:false,depthWrite:false,transparent:true})}
 render(r,i){this.fullscreenMaterial.uniforms.m.value=i.texture;this.fullscreenMaterial.uniforms.w.value=this.w;r.setRenderTarget(acc);const c=r.autoClear;r.autoClear=false;r.render(this.scene,this.camera);r.autoClear=c}}
class Src extends PP.Pass{constructor(){super('Src');this.needsSwap=true;this.fullscreenMaterial=new THREE.ShaderMaterial({uniforms:{m:{value:acc.texture}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;void main(){gl_FragColor=vec4(texture2D(m,v).rgb,1.);}',depthTest:false,depthWrite:false})}render(r,i,o){r.setRenderTarget(o);r.render(this.scene,this.camera)}}
const comp=new PP.EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});comp.addPass(new PP.RenderPass(scene,cam));
const ao=new N8AOPostPass(scene,cam,1080,1920);Object.assign(ao.configuration,{aoRadius:1.4,distanceFalloff:1,intensity:1.5,halfRes:true,aoSamples:8,denoiseSamples:4,gammaCorrection:false});ao.configuration.color=new THREE.Color('#4a3550');comp.addPass(ao);const ap=new Acc();comp.addPass(ap);
const fin=new PP.EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});fin.addPass(new Src());fin.addPass(new PP.EffectPass(cam,new PP.BloomEffect({luminanceThreshold:.9,luminanceSmoothing:.35,intensity:1.5,mipmapBlur:true,radius:.82}),new PP.ToneMappingEffect({mode:PP.ToneMappingMode.NEUTRAL}),new PP.HueSaturationEffect({saturation:.02}),new PP.VignetteEffect({offset:.28,darkness:.18})));
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const NS=+(new URLSearchParams(location.search).get('n')||10);let ready=false;
function draw(T){if(!ready)return;renderer.setRenderTarget(acc);renderer.setClearColor(0,0);renderer.clear();
 for(let i=0;i<NS;i++){const t=cl(T+((i+.5)/NS-.5)*.55/30,0,74.4);setTime(t);act(t);const fd=setCam(cam,t);updWords(t);
  const l=V(...camAt(t)[1]);skyFollow();
  const ext=cl(fd*.75,9,58),sj=.022,a1=(hal(i+1,3)-.5)*2*sj,a2=(hal(i+1,5)-.5)*2*sj;key.target.position.copy(l).setY(Math.max(0,l.y*.4));key.position.copy(key.target.position).addScaledVector(V(sunDir.x+a1,sunDir.y,sunDir.z+a2).normalize(),110);const sc=key.shadow.camera;if(Math.abs(sc.right-ext)>.01){Object.assign(sc,{left:-ext,right:ext,top:ext,bottom:-ext,near:10,far:230});sc.updateProjectionMatrix()}
  const ar=Math.sqrt(hal(i+1,2))*Math.min(.045,fd*.004),aa=hal(i+1,3)*6.283;cam.translateX(Math.cos(aa)*ar);cam.translateY(Math.sin(aa)*ar);cam.lookAt(l);cam.setViewOffset(1080,1920,hal(i+1,2)-.5,hal(i+1,3)-.5,1080,1920);cam.updateMatrixWorld(true);
  ap.w=1/NS;comp.render(1/30)}
 cam.clearViewOffset();fin.render(1/30)}
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};
window.__hf.buildReady.film=document.fonts.load('800 34px MuktaV','Line').then(()=>{buildWords();ready=true;draw(window.__T||0)});
window.addEventListener('hf-seek',e=>{window.__T=e.detail.time;draw(e.detail.time)});
