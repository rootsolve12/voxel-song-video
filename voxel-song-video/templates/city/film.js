// Film: camera, acting and words, all a pure function of the song's time.
const V=(x,y,z)=>new THREE.Vector3(x,y,z),BX=t=>12+(cl(t,24.4,30.2)-25)*4, BE=BX(99); // bike x
// ---- camera: shots hold a slow drift; the gap between two shots is a whip
const drift=(a,b,p1,p2,l1,l2,f1=35,f2=f1)=>({a,b,f:t=>{const k=cl((t-a)/(b-a),-.3,1.3);return[p1.map((v,i)=>lerp(v,p2[i],k)),l1.map((v,i)=>lerp(v,l2[i],k)),lerp(f1,f2,k)]}});
const SHOTS=[
 drift(0,2.2,[4.5,3.5,7.4],[4.4,3.6,6.7],[4,4.35,1],[4,4.35,1]),
 drift(2.8,4.95,[7,5,39],[4,6,36],[1,10.2,0],[1,10,0]),
 drift(5.45,7.12,[-7.2,2.7,8.6],[-6.6,2.6,8],[-3.4,2.7,1.4],[-3.4,2.7,1.4]),
 drift(7.42,8.7,[4.2,3.7,6.3],[4.1,3.7,5.7],[4,4.3,1],[4,4.2,1]),
 drift(9.25,10.1,[4.9,1.5,8],[4.8,1.4,7.6],[4.1,.95,2.6],[4.1,.95,2.6]),
 drift(10.55,12.45,[9.9,3.1,13.4],[9.6,2.9,12.8],[8.6,4.3,4],[8.6,4.3,4]),
 drift(12.95,14.6,[7.4,4.4,24.5],[7,4.2,23.3],[6.3,5.2,2.5],[6.3,5.2,2.5]),
 drift(15.05,16.8,[6.8,3.7,14.4],[6.6,3.6,13.8],[5.5,4.7,1.3],[5.5,4.7,1.3]),
 drift(17.7,19.6,[10,30,60],[8,31,63],[2,9,-10],[2,10,-10]),
 drift(20.3,22.5,[RF.x-.2,RF.y+4.1,RF.z+11.6],[RF.x-.1,RF.y+4,RF.z+12.2],[RF.x,RF.y+5.7,RF.z-4],[RF.x,RF.y+5.9,RF.z-4],37),
 drift(22.9,24.45,[RF.x,RF.y+4,RF.z+12.6],[RF.x,RF.y+4.2,RF.z+13.8],[RF.x,RF.y+6,RF.z-4],[RF.x,RF.y+6.2,RF.z-4],38),
 {a:25,b:26.9,f:t=>[[BX(t)+2.8,2.7,28.4],[BX(t)-.1,4.1,12],35]},
 {a:27.4,b:30.1,f:t=>[[BX(t)+8.6-(t-27.4)*.6,3,24.5],[BX(t)-.2,4,12],35]},
 drift(30.6,32.85,[BE+.5,3.3,23.6],[BE+.3,3.3,22.8],[BE+.1,4.1,12],[BE+.1,4.2,12]),
 drift(33.4,34.85,[BE+1.8,4.2,24],[BE+2.2,4.6,27],[BE+1.2,5,12],[BE+1.2,5.2,12]),
 drift(35.4,36.4,[BE-1,3.1,18.3],[BE-1,3.1,17.9],[BE-1,3.7,12.4],[BE-1,3.7,12.4]),
 drift(36.62,37.3,[BE-.9,3,19],[BE-.8,3,18.6],[BE-.75,4,12.4],[BE-.75,4,12.4]),
 drift(37.52,37.86,[BE+1.4,3,17.2],[BE+1.35,3,17],[BE+1.2,3.7,12.4],[BE+1.2,3.7,12.4]),
 drift(38.04,38.4,[BE-1,3,17.8],[BE-1,3,17.4],[BE-1,3.4,12.4],[BE-1,3.4,12.4]),
 drift(38.6,39,[BE+1.2,3,16.9],[BE+1.2,3,16.6],[BE+1.2,3.75,12.4],[BE+1.2,3.75,12.4]),
 drift(39.2,39.65,[BE+.1,3.1,23.4],[BE+.1,3.1,22.9],[BE+.1,3.95,12.4],[BE+.1,3.95,12.4]),
 drift(40.2,43.95,[SM.x+.62,7.6,SM.z+.6],[SM.x+.72,7,SM.z+.7],[SM.x+.62,.6,SM.z-.75],[SM.x+.72,.6,SM.z-.65]),
 drift(45.3,47.1,[SM.x,64,SM.z+3],[SM.x,69,SM.z+3],[SM.x,0,SM.z-3],[SM.x,0,SM.z-3]),
];
function camAt(t){let i=0;while(i<SHOTS.length-1&&SHOTS[i+1].a<=t)i++;const s=SHOTS[i],n=SHOTS[i+1];if(!n||t<=s.b)return s.f(t);const k=io(cl((t-s.b)/(n.a-s.b))),A=s.f(t),B=n.f(t);return[A[0].map((v,j)=>lerp(v,B[0][j],k)),A[1].map((v,j)=>lerp(v,B[1][j],k)),lerp(A[2],B[2],k)]}
const cam=new THREE.PerspectiveCamera(35,1080/1920,.3,600);
function setCam(c,t){const[p,l,f]=camAt(t);c.position.set(...p);c.fov=f;c.updateProjectionMatrix();c.lookAt(...l);c.updateMatrixWorld(true);return c.position.distanceTo(V(...l))}
// ---- words: phrases of rows; each row is set as one line and fills w of the frame
const WH='#ffffff',RD='#d4213d',BL='#1f5fd0',PK='#ea3f93',CR='#ffe39a',GD='#ffc21f',DK='#c5ceff',VI='#6b3fc4',NV='#17357f',OR='#f0701a',MR='#8e1230',SK='#35b4ee';
// [frame time, out, depth, follow, rows:[y, w, [word, in, colour, own out?]...]]
const PH=[
 [1.5,2.4,.95,0,[[.58,.6,['आपकी',.95,RD],['लाइन',1.38,RD]],[.36,.6,['यहाँ',1.74,BL]]]],
 [4.3,4.95,.6,0,[[.52,.52,['लिखो',2.35,WH],['आपकी',2.8,WH]],[.3,.74,['लाइन',3.2,WH]],[.05,.54,['यहाँ',3.8,CR]]]],
 [6.3,7.15,.95,0,[[.6,.6,['लिखो',5.15,RD]],[.39,.66,['आपकी',6.35,NV],['लाइन',6.74,NV]]]],
 [8.2,8.95,.95,0,[[.62,.72,['यहाँ',7.2,BL],['लिखो',7.62,BL]]]],
 [9.6,10.25,.8,0,[[.56,.52,['आपकी',8.3,SK]],[.32,.46,['लाइन',8.95,BL]]]],
 [11.6,12.5,.95,0,[[.62,.6,['यहाँ',10.3,PK],['लिखो',11.18,PK]],[.43,.74,['आपकी',11.5,NV],['लाइन',11.88,NV]]]],
 [13.8,14.65,.9,0,[[.62,.74,['यहाँ',12.52,OR],['लिखो',12.92,OR]],[.42,.7,['आपकी',13.54,RD],['लाइन',13.88,RD]]]],
 [16.1,17,.95,0,[[.63,.7,['यहाँ',14.8,NV],['लिखो',15.2,PK]],[.44,.36,['आपकी',15.7,NV]],[.28,.52,['लाइन',16.22,OR]]]],
 [18.9,19.75,.5,0,[[.64,.74,['यहाँ',17.05,WH],['लिखो',17.48,WH]],[.42,.66,['आपकी',18.18,DK]],[.2,.4,['लाइन',18.92,DK]]]],
 [21.4,22.5,.9,0,[[.64,.74,['यहाँ',19.88,WH],['लिखो',20.82,DK]],[.44,.56,['आपकी',21.66,WH],['लाइन',22.3,WH]]]],
 [23.8,24.7,.9,0,[[.6,.72,['यहाँ',22.98,GD]],[.36,.42,['लिखो',23.96,MR]]]],
 [25.9,26.62,1.1,.8,[[.62,.6,['आपकी',24.9,RD]],[.44,.44,['लाइन',26.0,PK]]]],
 [27.5,28.3,1.1,.85,[[.62,.58,['यहाँ',26.78,OR]],[.44,.34,['लिखो',27.64,NV]]]],
 [29.3,30.3,1.1,.92,[[.64,.7,['आपकी',28.4,NV],['लाइन',28.6,RD]],[.44,.44,['यहाँ',29.05,NV]]]],
 [31.4,32,.95,0,[[.62,.56,['लिखो',30.35,RD]],[.42,.42,['आपकी',31.18,PK]]]],
 [32.6,33.1,.95,0,[[.62,.72,['लाइन',31.98,BL],['यहाँ',32.12,BL]]]],
 [34.2,34.9,.95,0,[[.64,.34,['लिखो',33.0,VI]],[.44,.62,['आपकी',33.42,VI]],[.22,.42,['लाइन',34.1,VI]]]],
 [35.9,36.5,.95,0,[[.7,.7,['यहाँ',34.98,NV],['लिखो',35.42,PK]],[.45,.44,['आपकी',35.95,RD]]]],
 [37,37.4,.95,0,[[.6,.54,['लाइन',36.6,OR]]]],[37.7,37.93,.95,0,[[.6,.54,['यहाँ',37.44,RD]]]],[38.2,38.47,.78,0,[[.62,.54,['लिखो',37.98,WH]]]],[38.8,39.08,.95,0,[[.6,.6,['आपकी',38.52,PK]]]],
 [39.4,39.75,.95,0,[[.6,.54,['लाइन',39.12,RD]]]],
 [40.6,41.03,.8,0,[[.62,.66,['यहाँ',39.82,NV],['लिखो',40.66,MR]]]],
 [42.6,44.02,.8,0,[[.68,.72,['आपकी',41.06,NV],['लाइन',41.56,BL],['यहाँ',42.0,VI]],[.53,.72,['लिखो',42.52,'#c2188a'],['आपकी',43.05,MR],['लाइन',43.54,RD]]]],
 [46,47.5,.55,0,[[.64,.74,['यहाँ',44.16,RD]]]],
];
let wordObjs=[];const tc=new THREE.PerspectiveCamera(35,1080/1920,.3,600);
function buildWords(){const k=document.createElement('canvas');k.width=300;k.height=100;const x=k.getContext('2d',{willReadFrequently:true});let wi=0;
 const scan=txt=>{x.clearRect(0,0,300,100);x.font='800 32px MuktaV';x.fillStyle='#000';x.fillText(txt,20,60);const d=x.getImageData(0,0,300,100).data,v=[];let x0=999,x1=0,y0=99,y1=0;for(let j=0;j<100;j++)for(let i=0;i<300;i++)if(d[(j*300+i)*4+3]>128){v.push([i,j]);y0=Math.min(y0,j);y1=Math.max(y1,j);x0=Math.min(x0,i);x1=Math.max(x1,i)}return{v,x0,x1,y0,y1,w:x1-x0+1}};
 for(const[T,out,df,follow,rows]of PH){const dist=setCam(tc,T)*df,hw=Math.tan(tc.fov*Math.PI/360)*dist*tc.aspect;
  let yy=null;for(const[y,wf,...ws]of rows){const sc=ws.map(w=>scan(w[0])),tot=sc.reduce((n,c)=>n+c.w,0)+9*(ws.length-1),s=wf*2*hw/tot;let cx=-.06*hw-tot*s/2;const up=(47-Math.min(...sc.map(c=>c.y0)))*s,dn=(Math.max(...sc.map(c=>c.y1))-47)*s;const Y=yy===null?y*hw/tc.aspect:yy-up-.028*hw/tc.aspect;yy=Y-dn;
   ws.forEach(([txt,a,col],n)=>{const{v,x0,x1,w}=sc[n];const g=new THREE.Group();g.position.set(cx+w*s/2,Y,-dist).applyMatrix4(tc.matrixWorld);cx+=(w+9)*s;g.quaternion.copy(tc.quaternion);
    const m=new THREE.InstancedMesh(unit,mat('#fff',{emissive:col,emissiveIntensity:T>16.5&&T<22.5?.75:.34}),v.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const r=mul(++wi+5);
    const vx=v.map(([i,j],q)=>{m.setColorAt(q,C.set(col).offsetHSL(0,0,(r()-.5)*.05));return{x:(i-(x0+x1)/2)*s,y:(47-j)*s,u:(i-x0)/w,r:[r()-.5,r()-.5,r()-.5],d:r()}});g.add(m);scene.add(g);
    wordObjs.push({g,m,vx,s,a:a-.06,b:out,follow,base:g.position.clone(),cx:camAt(T)[1],last:null})})}}}
function updWords(t){for(const w of wordObjs){const on=t>=w.a&&t<w.b+.3;w.g.visible=on;if(!on)continue;
 if(w.follow){const c=camAt(t)[1];w.g.position.x=w.base.x+(c[0]-w.cx[0])*w.follow}
 const st=t<w.a+.62?t:t>w.b?t:'hold';if(st===w.last)continue;w.last=st;const s=w.s;
 w.vx.forEach((q,n)=>{const e=cl((t-w.a-q.u*.26-q.d*.08)/.24),o=t>w.b?cl((t-w.b-q.d*.1)/.2):0,k=1-Math.pow(1-e,3),z=Math.max(.0001,k*(1-o)),f=1-k;
  O.position.set(q.x+q.r[0]*s*14*f+q.r[0]*o*s*26,q.y+(q.r[1]*12+6)*s*f+o*s*(14+q.r[1]*22),(q.r[2]*20+8)*s*f+q.r[2]*o*s*30);O.rotation.set(q.r[0]*6*(f+o),q.r[1]*6*(f+o),0);O.scale.set(s*z*.985,s*z*.985,s*4*z);O.updateMatrix();w.m.setMatrixAt(n,O.matrix)});w.m.instanceMatrix.needsUpdate=true}}
// ---- acting
const PI=Math.PI,TH={ar:.55,fr:2.15,frz:.35,al:.35,fl:1.5,flz:1.1};                        // chin on hand
const SW={x:4,y:.51,z:1,...SIT},CROSS={ar:.75,fr:1.5,frz:1.15,al:.65,fl:1.5,flz:1.15},LOG={x:RF.x-.68,y:RF.y-.55,z:RF.z,ry:PI,...SIT};
const SUL={x:-3.6,y:-1.18,z:1.6,ry:-1.05,...FLOOR,lr:-1.9,kr:1.2,ll:-1.8,kl:1,...CROSS},GU={x:8.6,y:.84,z:4,ry:.15,ar:.5,fr:1.5,frz:.7,al:.9,alz:.45,fl:1.5,flz:-.2};
const KN={x:6.6,y:-.62,z:2,ry:-1.15,lr:-1.5,kr:1.5,ll:.1,kl:1.5,ar:1.0,fr:.5,al:.6,fl:.8},STG={x:BE+1.2,y:0,z:12.4,ry:0},STB={x:BE-1,y:0,z:12.4,ry:0};
const LG={x:SM.x+.85,y:.42,z:SM.z+2.2,rx:-PI/2},LB={x:SM.x-.95,y:.42,z:SM.z+2.45,rx:-PI/2};
const GK=[[0,{...SW,...TH,hx:-.12,hy:-.25,hz:.14}],[1.7,{...SW,...TH,hx:-.3,hy:.3,hz:-.1},.5],[3.2,{...SW,al:1.5,alz:.4,ar:1.5,arz:.4,hx:-.2}],[7.1,{...SW,ar:.6,fr:.9,frz:.5,al:.6,fl:.9,flz:.5,hx:.16,hy:0},0],[8.2,{...SW,ar:.6,fr:.9,frz:.5,al:.6,fl:.9,flz:.5,hx:.34,hz:.08},.6],
 [10.3,{...SW,ar:.4,fr:.6,al:.4,fl:.6,hy:.85,hx:-.05},0],[13.4,{...SW,ar:1.2,fr:2.1,frz:-.35,al:1.2,fl:2.1,flz:-.35,hy:.7,hz:.1}],[14.7,{...SW,ar:.5,fr:.8,al:.5,fl:.8,hy:.55,hx:.05},.4],[16.2,{...SW,ar:.5,fr:.8,al:.5,fl:.8,hy:.2,hx:-.4},.5],
 [19.6,{...LOG,ar:.4,fr:.7,al:.4,fl:.7,hx:.25},0],[21.8,{...LOG,ar:.4,fr:.7,al:.4,fl:.7,hx:-.2,hy:.25},.6],[23.1,{...LOG,ar:2.7,arz:.5,al:2.7,alz:.5,hx:-.35},.35],
 [24.6,{lr:-1.5,ll:-1.5,kr:1.1,kl:1.3,ry:PI/2,ar:.9,fr:.4,al:.9,fl:.4},0],[30.45,{...STG,ry:-1.1,ar:1.1,fr:.3,al:.9,fl:.4},0],[32.45,{...STG,ry:-1.1,ar:1.7,al:1.75,hx:-.3},.3],[33.6,{...STG,ry:-.5,ar:.1,al:.1,hx:.3,tx:.12},.6],
 [35,{...STG,...CROSS,hx:.12,hy:-.2},0],[37.4,{...STG,...CROSS,hx:.1,hy:-.15,hz:.06},0],[38.5,{...STG,ar:.9,fr:1.7,frz:.7,al:.9,fl:1.7,flz:.7,hx:-.3,hz:-.1},.12],[39.12,{...STG,ar:.7,fr:1.6,frz:.7,al:.3,fl:.3,hx:-.18,hz:.16,ry:-.25},.2],
 [39.8,{...LG,ar:.25,fr:.4,al:.3,fl:.5,hz:0},0],[43.95,{...LG,ar:.25,fr:.4,al:2.7,alz:.5,fl:.3,hz:.14},.3]];
const GF=[[0,'open','flat',-3],[.75,'open','flat',3],[1.35,'open','pout',0],[2.2,'wide','s2',0],[3.2,'happy','laugh'],[5,'open','flat',0],[6.9,'sad','frown',0],[8.25,'tear','frown',0],[10.3,'open','flat',4],[11.9,'narrow','flat',4],[12.9,'wide','o',4],[13.4,'squeeze','frown'],[14.6,'open','flat',3],[16,'open','s1',2],[16.6,'wide','o',0],[19.6,'sad','flat',0],[24.6,'happy','s4'],[27.2,'open','s4',2],[28.4,'happy','laugh'],[30.4,'open','s4',-3],[31.4,'happy','s4'],[32.15,'wide','o',-3],[33.5,'tear','frown',0],[34.98,'narrow','pout',-3],[37.3,'narrow','pout',-3],[37.68,'squeeze','pout'],[38.48,'happy','laugh'],
 [39.75,'narrow','frown',0],[41.06,'narrow','flat',-3],[41.56,'open','s1',-3],[42,'open','s2',0],[42.52,'wink','s3',0],[43.05,'open','s4',0],[43.54,'open','s5',0],[44.1,'happy','laugh']];
const BK=[[0,{...SUL,y:-60}],[4.9,{...SUL,hx:.05},0],[6,{...SUL,hx:-.22,hy:-.5},.3],[6.6,{...SUL,hy:.75,hx:.02},.3],[10.2,GU,0],[12.8,{...GU,tx:-.15,hx:-.35},.3],[14.7,KN,0],[16.2,{...KN,hx:-.4},.5],[19.6,{...LOG,x:RF.x+.68,ar:.4,fr:.7,al:.4,fl:.7,hx:.05},0],[21.8,{...LOG,x:RF.x+.68,ar:1.65,arz:.1,al:.4,fl:.7,hx:-.2},.5],[23.1,{...LOG,x:RF.x+.68,ar:2.7,arz:.5,al:2.7,alz:.5,hx:-.35},.35],
 [24.6,{ry:PI/2,tx:.08,ar:.95,fr:.35,al:.95,fl:.35},0],[30.45,{...STB,ry:1.1,ar:.9,fr:.4,al:1.1,fl:.3},0],[34.95,{...STB,y:-3.6},0],[35.3,{...STB,ar:2.2,arz:.9,fr:.9,frz:-.6,al:2.2,alz:.9,fl:.9,flz:-.6,hz:.12},.28],[36.55,{...STB,ar:1.5,fr:2.1,frz:-.5,al:1.5,fl:2.1,flz:-.5,hz:-.4,tz:-.12},.12],[37.93,{...STB,y:6.5,rz:PI,ar:2.9,arz:.3,al:2.9,alz:.3},0],[38.5,{...STB,x:BE-1.1,ry:.25,ar:.7,fr:1.6,frz:.7,al:1.5,fl:.2,hx:-.2,hz:-.1},0],
 [39.8,{...LB,ar:2.4,fr:1.2,frz:1,al:.25,fl:.4,hy:0},0],[43.95,{...LB,ar:2.4,fr:1.2,frz:1,al:.25,fl:.4,hz:-.16},.3]];
const BF=[[0,'narrow','pout',0],[6,'narrow','pout',-4],[6.65,'narrow','pout',4],[10.2,'happy','sing'],[11.3,'open','sing',-3],[11.95,'open','flat',-3],[12.5,'happy','sing'],[14.7,'open','s2',-3],[15.6,'open','sing',-3],[16.4,'wide','o',0],[19.6,'open','s1',0],[24.6,'happy','laugh'],[27,'open','s4',0],[28,'happy','sing'],[30.4,'open','s4',3],[34.9,'open','tongue',0],[35.95,'wink','tongue',0],[36.55,'cross','tongue'],[37.93,'squeeze','tongue'],[38.45,'happy','laugh'],[39.7,'open','s3',4],[43.9,'happy','laugh']];
const bump=(t,a,d)=>{const k=(t-a)/d;return k>0&&k<1?Math.sin(k*PI):0};
function act(t){
 const sa=t<14.7?.05*Math.sin(t*2.1)*(1+1.4*ss(2,3,t)*(1-ss(4.95,5.4,t))):.02*Math.sin(t*2);swing.rotation.x=sa;
 let g=track(GK,t),b=track(BK,t);const onSwing=t<19.6,beat=Math.abs(Math.sin((t-.14)*PI/.63));
 if(onSwing){g.z-=6.25*Math.sin(sa);g.y+=6.25*(1-Math.cos(sa));g.kr+=Math.sin(t*2.1)*.18;g.kl+=Math.sin(t*2.1+.6)*.18}
 g.hz+=Math.sin(t*1.7)*.03;b.hz+=Math.sin(t*1.9+1)*.03;g.tx+=Math.sin(t*2.4)*.012;
 if(t>10.2&&t<14.7){b.ar+=Math.sin(t*20)*.16;b.hz+=Math.sin(t*5)*.16;b.y+=t>12.8?beat*.35:0;b.lr=t>12.8?-.5*beat:0;b.kr=t>12.8?.9*beat:0}
 if(t>24.6&&t<30.45){const x=BX(t),bob=Math.sin(t*9)*.025;b.x=x-.3;b.y=.46+bob;b.z=ROAD;g.x=x-1.5;g.y=.5+bob;g.z=ROAD;b.lr=b.ll=-1.32;b.kr=b.kl=1.2;if(t>28.3){g.ar=lerp(.9,2.6,ss(28.3,28.6,t));g.arz=.5;g.al=lerp(.9,2.6,ss(28.3,28.6,t));g.alz=.5}}
 bike.visible=t>24.4&&t<34.9;bike.position.set(t<30.4?BX(t):BE-4.2,0,ROAD-(t<30.4?0:1.2));wheels.forEach(w=>w.rotation.z=-BX(t)/.48);cars.forEach((g,i)=>{const p=((i*23-t*9)%115+115)%115-55;g.position.set(p,0,9.1);g.visible=!(t>30&&Math.abs(p-BE)<11)&&t<44});
 if(t>38.45&&t<39.8){g.y+=Math.abs(Math.sin(t*13))*.1;g.tx+=Math.sin(t*26)*.05;b.y+=Math.abs(Math.sin(t*12+1))*.1;b.tx=Math.sin(t*24)*.05}
 if(t>37.4&&t<37.95){g.x+=Math.sin(t*70)*.025;g.hz+=Math.sin(t*55)*.03}
 if(t>35.9&&t<37.4){b.hz+=Math.sin(t*16)*.12}
 if(t>43.95){g.hz+=Math.sin(t*13)*.05;b.hz-=Math.sin(t*12)*.05}
 apply(girl,g);apply(boy,b);face(girl,GF,t);face(boy,BF,t);
 boy.root.visible=t>=4.9&&!(t>32.12&&t<34.95);guitar.visible=t>10.2&&t<14.8;
 // boy comes apart into blocks
 dust.visible=t>=32.12&&t<34.95;if(dust.visible){const y=1.1,cs=Math.cos(y),sn=Math.sin(y);dustSeed.forEach((d,i)=>{const k=Math.max(0,t-32.12-d.d*(1-d.y/5)*1.2-(3.7-d.y)*.1),e=k*k/(k+.35);O.position.set(STB.x+d.x*cs+d.z*sn-d.v[0]*e*1.5,d.y+d.v[1]*e*1.3,STB.z-d.x*sn+d.z*cs+d.v[2]*e);O.rotation.set(d.r*e,d.r*e*.7,0);O.scale.setScalar(d.s*1.5*cl(1.25-k*.45));O.updateMatrix();dust.setMatrixAt(i,O.matrix)});dust.instanceMatrix.needsUpdate=true}
 // tears: from each eye, then one big drop into the puddle
 tears.forEach((m,i)=>{const p=(t-8.35)*1.15-i*.13,on=t>8.35&&t<9.95&&p>0&&i<12;m.visible=on;if(!on)return;const k=p%.95;m.position.set(4+(i%2?.25:-.25),3.55-6*k*k,1.6+k*1.15);m.scale.set(.12,.22,.12);if(m.position.y<.1)m.visible=false});
 {const m=tears[13],k=t-9.0;m.visible=k>0&&k<.75;m.position.set(4,Math.max(.1,3.4-6*k*k),2.7);m.scale.set(.26,.42,.26)}
 splash.forEach((m,i)=>{const k=t-9.74,a=i/18*6.283;m.visible=k>0&&k<.7;m.position.set(4+Math.cos(a)*k*(1.3+i%3*.4),.1+Math.max(0,k*(3.4+i%4*.6)-k*k*8),2.7+Math.sin(a)*k*1.4);m.scale.setScalar(.14*(1-k*.8))});
 // notes and hearts
 notes.forEach((m,i)=>{const k=(t-10.35-i*.33);m.visible=k>0&&k<1.9&&t<14.9;if(!m.visible)return;const s=i%2?1:-1;m.position.set(8.6+s*(1.1+k*1.1)+Math.sin(k*5+i)*.2,3.4+k*1.5,4.8-k*.4);m.rotation.set(0,Math.sin(k*3)*.4,Math.sin(k*6+i)*.35);m.scale.setScalar(back(cl(k/.25))*cl((1.9-k)/.3))});
 hearts.forEach((m,i)=>{const a=t<5?.15+i*.16:t<33?28.4+i*.13:t<40?38.5+i*.08:44.1+i*.06,k=t-a,life=t<5?2.1:1.5;m.visible=k>0&&k<life&&(t<5||t>28)&&t<44.9;if(!m.visible)return;let x,y,z;if(t<5){x=4+(i%2?1:-1)*(.75+(i%5)*.16);y=4.2+k*1.5;z=1.1+(i%3)*.2}else if(t<33){x=BX(t)-1+Math.sin(i*2.4)*1.3-k*1.2;y=4+k*1.6;z=12+(i%3)*.4}else if(t<40){x=BE+(i%2?1:-1)*(1.7+(i%4)*.3);y=2.2+k*1.1;z=13.2}else{x=SM.x+Math.cos(i*1.35)*(1+k*3);y=1.4+k*2;z=SM.z+Math.sin(i*1.35)*(1+k*3)}
  m.position.set(x,y,z);m.rotation.set(t>44?-PI/2:0,Math.sin(k*4+i)*.5,Math.sin(k*3+i)*.2);m.scale.setScalar((t<5?.8:1.1)*Math.max(.001,back(cl(k/.25))*cl((life-k)/.35)))});
 // hens run from the singing; one rides on his head later
 hens.forEach((h,i)=>{if(t>10&&t<15){const s=t<12.6+i*.12?0:t-12.6-i*.12;h.visible=true;h.position.set(7.6+i*1.15-s*(6.5+i*.5)*(i<2?1:-1),Math.abs(Math.sin(t*(s?20:7)+i))*(s?.4:.06),6.3+(i%2)*.7);h.rotation.y=i<2?PI:0;h.w.forEach((w,j)=>w.rotation.x=(j?1:-1)*(s?Math.sin(t*40)*.9-.8:0))}
  else if(i===0&&t>36.5&&t<37.5){h.visible=true;h.position.set(boy.root.position.x+.42,3.78,12.4);h.rotation.y=-.9;h.w.forEach((w,j)=>w.rotation.x=(j?1:-1)*(Math.sin(t*36)*.6-.5))}
  else{h.visible=t>25&&t<30.3;if(h.visible){h.position.set(18+i*5.2,.1+Math.abs(Math.sin(t*9+i*2))*.2,6.9-(i%2)*.4);h.rotation.y=i%2?PI:0}}});
 birds.forEach((q,i)=>{const dawn=t>22.9&&t<25.2,day=t>25.2&&t<31,end=t>45;q.visible=dawn||day||end;if(!q.visible)return;if(dawn){const k=t-22.9;q.position.set(-22+k*5.5+(i%3)*1.7+i*.5,6+k*2+(i%4)*.9,-26+i*.8);q.rotation.y=PI/2}else if(day){q.position.set(BX(t)-5+i*1.4+Math.sin(t+i)*.5,7.2+(i%3)*.8+Math.sin(t*2+i)*.2,5-(i%4));q.rotation.y=PI/2}else{q.position.set(SM.x-15+(t-45)*9+(i%5)*2,30+i%3,SM.z+14-Math.abs(i-4)*1.6);q.rotation.y=PI/2}
  q.w.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*17+i)*.75)});
 const lit=t>17.2&&t<23.4;lantern.visible=t>14.8&&t<24.7;if(t<19.6)lantern.position.set(5.2,0,3.4);else lantern.position.set(RF.x,RF.y+.6,RF.z-1.2);lamp.position.copy(lantern.position).add(V(0,1.1,t<19.6?.4:.6));lamp.intensity=(t>16.6?ss(16.6,17.4,t)*(1-ss(23,24,t)):0)*(t<19.6?26:9)*(1+Math.sin(t*23)*.05);gl.visible=lit||t>16.6;
}
// ---- renderer: many jittered sub-frames per frame = motion blur, soft shadow, lens blur, clean edges
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(1080,1920,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const acc=new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,depthBuffer:false});
class Acc extends PP.Pass{constructor(){super('Acc');this.needsSwap=false;this.w=1;this.fullscreenMaterial=new THREE.ShaderMaterial({uniforms:{m:{value:null},w:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(m,v).rgb,vec3(6.))*w,w);}',blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,depthTest:false,depthWrite:false,transparent:true})}
 render(r,i){this.fullscreenMaterial.uniforms.m.value=i.texture;this.fullscreenMaterial.uniforms.w.value=this.w;r.setRenderTarget(acc);const c=r.autoClear;r.autoClear=false;r.render(this.scene,this.camera);r.autoClear=c}}
class Src extends PP.Pass{constructor(){super('Src');this.needsSwap=true;this.fullscreenMaterial=new THREE.ShaderMaterial({uniforms:{m:{value:acc.texture}},vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;void main(){gl_FragColor=vec4(texture2D(m,v).rgb,1.);}',depthTest:false,depthWrite:false})}render(r,i,o){r.setRenderTarget(o);r.render(this.scene,this.camera)}}
const comp=new PP.EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});comp.addPass(new PP.RenderPass(scene,cam));
const ao=new N8AOPostPass(scene,cam,1080,1920);Object.assign(ao.configuration,{aoRadius:1.4,distanceFalloff:1,intensity:1.5,halfRes:true,aoSamples:8,denoiseSamples:4,gammaCorrection:false});ao.configuration.color=new THREE.Color('#4a3550');comp.addPass(ao);const ap=new Acc();comp.addPass(ap);
const fin=new PP.EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});fin.addPass(new Src());fin.addPass(new PP.EffectPass(cam,new PP.BloomEffect({luminanceThreshold:.98,luminanceSmoothing:.35,intensity:1.15,mipmapBlur:true,radius:.82}),new PP.ToneMappingEffect({mode:PP.ToneMappingMode.NEUTRAL}),new PP.HueSaturationEffect({saturation:.02}),new PP.VignetteEffect({offset:.28,darkness:.18})));
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const NS=+(new URLSearchParams(location.search).get('n')||10);let ready=false;
function draw(T){if(!ready)return;renderer.setRenderTarget(acc);renderer.setClearColor(0,0);renderer.clear();
 for(let i=0;i<NS;i++){const t=cl(T+((i+.5)/NS-.5)*.55/30,0,47);setTime(t);act(t);const fd=setCam(cam,t);updWords(t);
  const l=V(...camAt(t)[1]);sky.position.copy(cam.position);stars.position.copy(cam.position);
  const ext=cl(fd*.75,9,58),sj=.022,a1=(hal(i+1,3)-.5)*2*sj,a2=(hal(i+1,5)-.5)*2*sj;key.target.position.copy(l).setY(Math.max(0,l.y*.4));key.position.copy(key.target.position).addScaledVector(V(sunDir.x+a1,sunDir.y,sunDir.z+a2).normalize(),110);const sc=key.shadow.camera;if(Math.abs(sc.right-ext)>.01){Object.assign(sc,{left:-ext,right:ext,top:ext,bottom:-ext,near:10,far:230});sc.updateProjectionMatrix()}
  const ar=Math.sqrt(hal(i+1,2))*Math.min(.045,fd*.004),aa=hal(i+1,3)*6.283;cam.translateX(Math.cos(aa)*ar);cam.translateY(Math.sin(aa)*ar);cam.lookAt(l);cam.setViewOffset(1080,1920,hal(i+1,2)-.5,hal(i+1,3)-.5,1080,1920);cam.updateMatrixWorld(true);
  ap.w=1/NS;comp.render(1/30)}
 cam.clearViewOffset();fin.render(1/30)}
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};
window.__hf.buildReady.film=document.fonts.load('800 34px MuktaV','लाइन').then(()=>{buildWords();ready=true;draw(window.__T||0)});
window.addEventListener('hf-seek',e=>{window.__T=e.detail.time;draw(e.detail.time)});
