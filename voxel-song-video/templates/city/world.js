// World: seeded helpers, instanced boxes, tree, village, sky.
const {THREE,PP,N8AOPostPass}=VOX;
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const R=mul(77),rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
const scene=new THREE.Scene(),O=new THREE.Object3D(),C=new THREE.Color(),unit=new THREE.BoxGeometry(1,1,1);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.95,...o});
class Batch{constructor(){this.a=[]}
 add(x,y,z,sx,sy,sz,c,j=.06,rx=0,ry=0,rz=0){this.a.push([x,y,z,sx,sy,sz,c,j,rx,ry,rz]);return this}
 build(m=mat('#fff'),cast=true){const M=new THREE.InstancedMesh(unit,m,this.a.length);this.a.forEach((b,i)=>{O.position.set(b[0],b[1],b[2]);O.rotation.set(b[8],b[9],b[10]);O.scale.set(b[3],b[4],b[5]);O.updateMatrix();M.setMatrixAt(i,O.matrix);C.set(b[6]).offsetHSL(rr(-.012,.012),0,rr(-b[7],b[7]));M.setColorAt(i,C)});M.castShadow=cast;M.receiveShadow=true;M.frustumCulled=false;scene.add(M);return M}}
const S=new Batch(),G=new Batch();
const SM={x:58,z:26,r:9.5}, ROAD=12,BEX=32.8;
const RF={x:-44,y:16,z:-10}; // rooftop for the night and sunrise
const lawn=(x,z)=>(x>-15&&x<27&&z>-13&&z<6.6)||Math.hypot(x-SM.x,z-SM.z)<12.4;
for(let i=-36;i<=46;i++)for(let k=-34;k<=30;k++){const x=i*2.4,z=k*2.4;if(z>7.3&&z<15.2&&Math.hypot(x-SM.x,z-SM.z)>13)continue;const g=lawn(x,z);G.add(x,-.5+(g?.06+R()*.06:0),z,2.4,1,2.4,g?pick(['#5fb84a','#6cc452','#56ab45','#79cc58']):pick(['#e6dcf0','#dcd2ea','#efe6f5','#d8d0ea']),.012)}
for(let x=-90;x<112;x+=4){G.add(x,-.55,11.2,4,1,7.6,'#5a5674',.008);G.add(x,-.035,11.2,1.9,.03,.16,'#fff4c8',0)}
for(const z of[7.3,15.1])for(let x=-90;x<112;x+=2)G.add(x,.02,z,1.96,.24,.4,'#fff',.02);
for(let i=0;i<9;i++)G.add(BEX-5+i*1.35,-.03,11.2,.75,.05,6.6,'#ffffff',0);
G.build(mat('#fff'),false);
{const p=new THREE.Mesh(new THREE.PlaneGeometry(900,900),mat('#cfc4e2'));p.rotation.x=-Math.PI/2;p.position.y=-.3;scene.add(p)}
// heart tree
const inHeart=(x,y)=>{const a=x*x+y*y-1;return a*a*a-x*x*y*y*y<0};
for(let i=0;i<13;i++){const y=i*.72;S.add(Math.sin(i*.6)*.12,y+.3,0,1.9-i*.07,.8,1.8-i*.07,'#94633f',.03,0,i*.16,0)}
[[-1.3,.2,.5],[1.3,.2,.4],[.2,.2,1.3],[-.4,.2,-1.2]].forEach(([x,y,z])=>S.add(x,y,z,1.1,.6,1,'#94633f',.03,0,x,0));
for(let i=0;i<9;i++){S.add(.6+i*.62,7.7+i*.1,i*.11,.8,.62-.03*i,.62-.03*i,'#94633f',.03,0,0,.15);S.add(-.5-i*.5,7.9+i*.32,0,.8,.55,.6,'#94633f',.03,0,0,-.5)}
for(let n=0;n<1500;){const x=rr(-1.2,1.2),y=rr(-1.1,1.3);if(!inHeart(x,y))continue;n++;const d=Math.sqrt(R())*2.5*(1-.45*Math.hypot(x,y-.1)),z=R()<.72?d:-d,s=rr(.75,1.35);
 S.add(x*7,13.6+y*6,z,s,s*rr(.7,1),s,pick(['#ea4f9d','#f06fb0','#e0408f','#f58cc0','#d93585','#5fae3c']),.03,rr(-.2,.2),rr(0,1.5),rr(-.2,.2))}
// simple trees
function tree(x,z,s){for(let i=0;i<4;i++)S.add(x,i*s*.6,z,.32*s,.7*s,.32*s,'#8a5a4a',.03);S.add(x,.15,z,1.5*s,.4,1.5*s,'#fff',.01);const pk=R()<.5;for(let i=0;i<30;i++){const a=R()*6.3,r=R()*1.2*s;S.add(x+Math.cos(a)*r,3*s+rr(-.6,1.5)*s,z+Math.sin(a)*r,rr(.6,1)*s,rr(.5,.9)*s,rr(.6,1)*s,pk?pick(['#f58cc0','#ea6fae','#ffb3d9']):pick(['#5cb85a','#4aa552','#7acb62']),.03,0,R()*1.5,0)}}
[[-9,-9],[15,-9],[21,-6],[22,3],[-12,3],[-14,-4],[27,5.6],[45,5.4],[30,-2]].forEach(([x,z])=>tree(x,z,rr(1,1.35)));
// towers: tiers, glowing windows in groups that can black out, neon edges
const WG=Array.from({length:12},()=>new Batch()),NE=new Batch(),winT=WG.map((_,i)=>16.7+i*.17);
const TW=['#ff9ecb','#8fb4ff','#b59cf7','#ffc08a','#7fdcd6','#f3ecff','#ff8fa6','#6f8df0','#c98af0'],WC=['#ffe3a6','#a8ecff','#ffbfe6','#d6c8ff','#fff6da'],NC=['#ff4fb0','#35d6ff','#a56bff','#ffb62e','#4fffc4'];
function tower(x,z,w,h,o={}){const c=o.c||pick(TW),d=w*rr(.8,1.05),tiers=h>16?3:h>9?2:1;let y=0,W=w,D=d;for(let k=0;k<tiers;k++){const hh=k===tiers-1?h-y:h*(k?.24:.6);S.add(x,y+hh/2,z,W,hh,D,c,.02);S.add(x,y+hh,z,W*1.05,.35,D*1.05,'#ffffff',.02);
  const st=o.far?2.2:1.35,nx=Math.max(2,Math.floor((W-.5)/st)),ny=Math.floor((hh-.9)/(st*1.12)),sw=(W-.4)/nx;
  for(let j=0;j<ny;j++){for(let i=0;i<nx;i++)if(R()<.9)pick(WG).add(x-W/2+.2+sw*(i+.5),y+.95+j*st*1.12,z+D/2+.03,sw*.6,st*.68,.1,pick(WC),.03);if(!o.far){const nz=Math.max(2,Math.floor((D-.5)/st)),sz=(D-.4)/nz;for(const q of[-1,1])for(let i=0;i<nz;i++)if(R()<.85)pick(WG).add(x+q*(W/2+.03),y+.95+j*st*1.12,z-D/2+.2+sz*(i+.5),.1,st*.68,sz*.6,pick(WC),.03)}}
  y+=hh;if(k<tiers-1){W*=.74;D*=.74}}
 const n=pick(NC);if(R()<.75){NE.add(x,h+.25,z+D/2,W*1.06,.2,.2,n,0);for(const q of[-1,1])NE.add(x+q*W*.53,h+.25,z,.2,.2,D*1.05,n,0)}if(h>18){S.add(x,h+2.4,z,.3,5,.3,'#fff',.01);NE.add(x,h+5,z,.55,.55,.55,'#ff4f6a',0)}
 if(!o.far&&R()<.6)NE.add(x+W*.42*(R()<.5?-1:1),h*.5,z+D/2+.35,.55,h*.3,.2,pick(NC),0)}
function shop(x,z,w){const c=pick(TW);S.add(x,2.6,z,w,5.2,5,c,.015);S.add(x,5.3,z,w*1.03,.35,5.2,'#fff',.01);pick(WG).add(x,1.6,z+2.53,w*.82,2.1,.1,pick(WC),0);for(let i=0;i<8;i++)S.add(x-w*.44+i*w*.126,3.05,z+3,w*.126,.18,1.2,i%2?'#fff':pick(['#ff5f9e','#e23b5a']),0,.35);NE.add(x,4.2,z+2.6,w*.55,.55,.14,pick(NC),0)}
for(let x=-62;x<105;x+=rr(7.5,9.5))tower(x,-29+rr(-2,2),rr(5.6,7.4),x<-26?rr(6,9):rr(11,24));
for(let x=-66;x<112;x+=rr(8.5,11))tower(x,-46+rr(-3,3),rr(6.5,9),x<-26?rr(9,17):rr(20,34));
for(let x=-150;x<175;x+=rr(9,13))tower(x,-78+rr(-6,6),rr(8,12),rr(20,46)*(Math.abs(x+44)<13?.45:1),{far:1});
for(let x=-170;x<190;x+=rr(11,16))tower(x,-106+rr(-6,6),rr(10,15),rr(30,64)*(Math.abs(x+44)<13?.4:1),{far:1});
[[31,-9,7],[39,-9.5,6.5],[47,-9,7],[55,-9.5,7]].forEach(a=>shop(...a));[[34.5,-17,8,15],[44,-18,8,19],[53,-17,8,13],[63,-13,8,17],[73,-8,7,20],[-24,-14,7,11],[-24,1,7,14]].forEach(a=>tower(...a));
[[47,44,8,10],[57.5,45,8,14],[68.5,44,8,11],[76,34,7,14],[78,20,7,17]].forEach(a=>tower(...a));
// rooftop terrace
S.add(RF.x,RF.y/2-.1,RF.z+2,15,RF.y,13,'#b59cf7',.01);for(let i=0;i<8;i++)for(let k=0;k<7;k++)S.add(RF.x-6.6+i*1.88,RF.y-.02,RF.z-3.6+k*1.88,1.84,.1,1.84,(i+k)%2?'#f3ecff':'#e3d6f7',.01);
S.add(RF.x,RF.y+.36,RF.z-4.4,15,.7,.5,'#fff',.01);NE.add(RF.x,RF.y+.76,RF.z-4.4,15,.1,.2,'#ff4fb0',0);S.add(RF.x,RF.y+.45,RF.z,5.4,.3,1.1,'#ffffff',.01);for(const q of[-2.3,2.3])S.add(RF.x+q,RF.y+.2,RF.z,.3,.4,.9,'#c98af0',.01);
for(let i=0;i<19;i++){const u=i/18*2-1;NE.add(RF.x+u*6.4,RF.y+4.7+u*u*1.5,RF.z-4.2,.24,.28,.24,pick(['#ffd36b','#ff8fcf','#8fe9ff']),0)}for(const q of[-6.5,6.5])S.add(RF.x+q,RF.y+3,RF.z-4.2,.16,6.4,.16,'#fff',0);
// metro line, lamps, billboards
for(let x=-120;x<140;x+=9){S.add(x,3.4,-19,1.1,6.8,1.3,'#f3ecff',.01);S.add(x+4.5,6.9,-19,9,.7,4,'#dccff2',.01);S.add(x+4.5,7.6,-17.1,9,.7,.25,'#fff',.01)}
for(let x=-22;x<74;x+=9.5){if(Math.abs(x-BEX)<4||(x>0&&x<13))continue;S.add(x,2.3,6.7,.16,4.6,.16,'#4b4a6e',0);S.add(x,4.6,7.2,.16,.14,1.2,'#4b4a6e',0);NE.add(x,4.45,7.7,.42,.22,.42,'#ffe6a8',0)}
const px=(rows,x,y,z,s,cs)=>rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.')NE.add(x+(i-r.length/2)*s,y-j*s,z,s*.96,s*.96,.3,cs[ch],0)}));
S.add(-8,17.5,-25,9.4,8.4,.5,'#2a2350',0);px(['.##.##.','#######','#######','.#####.','..###..','...#...'],-7.5,20.2,-24.6,1.05,{'#':'#ff4f9e'});S.add(-8,10,-25,.7,9,.6,'#4b4a6e',0);
S.add(22,14.5,-24.6,8.8,7.6,.5,'#2a2350',0);px(['.#####.','#..#..#','#######','#.###.#','##...##','.#####.'],22.5,17,-24.2,.98,{'#':'#ffd23f'});S.add(22,8,-24.6,.7,8,.6,'#4b4a6e',0);
const winM=WG.map(b=>b.build(new THREE.MeshBasicMaterial({color:'#fff'}),false)),neonM=NE.build(new THREE.MeshBasicMaterial({color:'#fff'}),false);
const train=new THREE.Group();scene.add(train);
// flowers & grass
const fl=(x,z,c,s=1)=>{const h=rr(.3,.55)*s;S.add(x,h/2,z,.09,h,.09,'#4f9a35',.03);S.add(x,h+.08,z,.3*s,.24*s,.3*s,c,.03,0,R(),0)};
for(let n=0,g=0;n<900&&g<9000;g++){const x=rr(-14,26),z=rr(-12,6.2);if(Math.hypot(x,z)<1.9||Math.hypot(x-4,z-2.6)<1.3)continue;n++;if(R()<.5)S.add(x,.2,z,.1,rr(.3,.6),.1,'#5fae3a',.05);else fl(x,z,pick(['#ffffff','#f58cc0','#ffd34f','#f0604f','#f7a6cf']))}
// speaker he stands on, puddle
S.add(8.6,.4,4,1.8,.8,1.6,'#2f2a4a',.01);S.add(8.2,.4,4.82,.6,.6,.06,'#ff4fb0',0);S.add(9,.4,4.82,.6,.6,.06,'#35d6ff',0);
[[1.7,1],[1.3,1.5]].forEach(([a,b])=>S.add(4,.12,2.7,a,.04,b,'#4fb4e0',.01));
// smiley field
for(let i=0;i<5200;i++){const a=R()*6.2832,q=Math.sqrt(R())*SM.r,x=Math.cos(a)*q,z=Math.sin(a)*q;if(Math.abs(x)<2&&z>-1.1&&z<2.9)continue;
 const eye=Math.pow((Math.abs(x)-3.5)/1.05,2)+Math.pow((z+3.6)/1.7,2)<1,m=Math.hypot(x,z-.2),mo=m>5.2&&m<6.9&&z>2.2,ck=Math.hypot(Math.abs(x)-6.4,z-.6)<1.15;
 const s=rr(.8,1.15);S.add(SM.x+x,.3*s,SM.z+z,.42*s,.6*s,.42*s,eye||mo?'#a01535':ck?'#f58cc0':'#ffcf33',.035,0,R(),0)}
for(let i=0;i<420;i++){const a=R()*6.2832,q=SM.r+.5+R()*2.4;fl(SM.x+Math.cos(a)*q,SM.z+Math.sin(a)*q,pick(['#ffffff','#f58cc0','#f7a6cf','#e0408f']),1.2)}
S.build();
// swing
const swing=new THREE.Group();swing.position.set(4,8.2,1);scene.add(swing);
const bx=(p,x,y,z,sx,sy,sz,c,o)=>{const m=new THREE.Mesh(unit,typeof c==='string'?mat(c,o):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;p.add(m);return m};
[-1,1].forEach(k=>bx(swing,k*.95,-3.3,0,.08,6.7,.08,'#e8c98f'));bx(swing,0,-6.68,0,2.3,.16,.9,'#ffffff');
{const gm=new THREE.MeshBasicMaterial({color:new THREE.Color(1.3,1.15,.8)});for(let c=0;c<5;c++){const g=new THREE.Group();g.position.x=-c*9.4;train.add(g);bx(g,0,1.5,0,9,2.8,2.9,'#ffffff');bx(g,0,.75,0,9.04,.5,2.96,'#ea3f93');bx(g,0,2.75,0,9.04,.25,2.96,'#1f5fd0');for(let i=0;i<6;i++)bx(g,-3.6+i*1.44,1.75,1.47,1,.95,.05,gm)}}
// clouds, stars, sun, moon
const cb=new Batch();for(let i=0;i<26;i++){const x=rr(-120,130),y=rr(26,52),z=rr(-120,-55);for(let k=0;k<7;k++)cb.add(x+rr(-7,7),y+rr(-1,1.4),z+rr(-2,2),rr(4,9),rr(1.4,2.6),rr(3,5),pick(['#ffffff','#ffffff','#ffeaf6']),.01)}
const cloudM=mat('#fff',{fog:false,emissive:'#ffffff',emissiveIntensity:.45}),clouds=cb.build(cloudM,false);clouds.receiveShadow=false;
const sb=new Batch();for(let i=0;i<700;i++){const a=R()*6.283,e=Math.asin(rr(.02,1)),r=230,s=rr(.4,1.1);sb.add(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r,s,s,s,'#ffffff',0)}
const starM=new THREE.MeshBasicMaterial({color:'#fff',transparent:true,fog:false}),stars=sb.build(starM,false);
const disc=(c,n,s,cres)=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:c,fog:false});for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)<=n+.3&&!(cres&&Math.hypot(i-0,j-n*.62)<n*.95)){const b=new THREE.Mesh(unit,m);b.position.set(i*s,j*s,0);b.scale.set(s*1.01,s*1.01,s);g.add(b)}scene.add(g);return g};
const sun=disc(new THREE.Color(2.2,1.75,.8),6,1.5),moon=disc(new THREE.Color(1.35,1.3,1.05),7,.95,true);
const skyU={top:{value:new THREE.Color()},hor:{value:new THREE.Color()}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(260,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform vec3 top,hor;void main(){float h=clamp(normalize(d).y*1.9+.02,0.,1.);gl_FragColor=vec4(mix(hor,top,pow(h,.75)),1.);}'}));scene.add(sky);
scene.fog=new THREE.FogExp2('#dfeaf2',.0085);
const hemi=new THREE.HemisphereLight('#dcebff','#dcc8e0',1.5),key=new THREE.DirectionalLight('#ffe9c4',3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;scene.add(hemi,key,key.target);
const lamp=new THREE.PointLight('#ffb45a',0,16,1.6);scene.add(lamp);
// time of day: t, top, horizon, sun colour, sun power, hemi colour, hemi power, fog, stars, sun dir
const DAY=['#6d9cf0','#ffdcec','#ffe9d2',2.6,'#f3ecff',2.45,.0075,0,[.5,.85,.75]],NIGHT=['#0a0a35','#6a3a9c','#a9b8ff',1.15,'#7f8fe0',1.5,.0055,1,[-.4,.9,.6]],DAWN=['#6f78dc','#ffb09c','#ffbf80',2.4,'#ffdccf',2.1,.0075,0,[.15,.35,-.6]],DREAM=['#b99be8','#fdeef8','#ffe4f6',1.7,'#f6e4ff',2.6,.04,0,[.2,1,.6]];
const TOD=[[0,DAY],[16.1,DAY],[18.3,NIGHT],[21.7,NIGHT],[23.2,DAWN],[24.4,DAWN],[25.1,DAY],[32.1,DAY],[33.2,DREAM],[34.9,DREAM],[35.3,DAY],[99,DAY]].map(([t,k])=>[t,k.map(v=>typeof v==='string'?new THREE.Color(v):v)]);
const sunDir=new THREE.Vector3();
function setTime(t){let i=0;while(TOD[i+1][0]<=t)i++;const a=TOD[i][1],b=TOD[i+1][1],k=ss(TOD[i][0],TOD[i+1][0],t);
 skyU.top.value.lerpColors(a[0],b[0],k);skyU.hor.value.lerpColors(a[1],b[1],k);scene.fog.color.copy(skyU.hor.value);key.color.lerpColors(a[2],b[2],k);key.intensity=lerp(a[3],b[3],k);hemi.color.lerpColors(a[4],b[4],k);hemi.intensity=lerp(a[5],b[5],k);scene.fog.density=lerp(a[6],b[6],k)*(1-.8*ss(44,45.3,t));
 const st=lerp(a[7],b[7],k);starM.opacity=st;stars.visible=st>.01;moon.visible=t>16.8&&t<23;moon.position.set(t<19.65?-22:RF.x-9,lerp(24,31,ss(18,19.5,t))+(t<19.65?0:13)-ss(21.6,23,t)*50,-95);moon.scale.setScalar(1);
 sun.visible=t>21.5&&t<25;sun.position.set(RF.x,lerp(2,36,1-Math.pow(1-cl((t-21.9)/2.2),3)),-100);
 cloudM.emissive.copy(cloudM.color);cloudM.emissiveIntensity=.45*(1-st*.7);cloudM.color.set('#ffffff').lerp(skyU.top.value,st*.8);clouds.position.x=t*.35;
 sunDir.set(...a[8].map((v,j)=>lerp(v,b[8][j],k))).normalize();
 const nt=Math.max(ss(16.2,17.4,t)*(1-ss(23.4,24.8,t)),0);winM.forEach((m,j)=>{const off=ss(winT[j],winT[j]+.12,t)*(1-ss(19.9+j*.11,20.1+j*.11,t));m.material.color.setScalar(lerp(1,1.9,nt)*(1-off*.95))});neonM.material.color.setScalar(lerp(1.25,2.5,nt)*(1-.93*ss(18.05,18.15,t)*(1-ss(19.9,20.1,t))));
 train.position.set(((t*17+62)%190)-70,7.3,-19)}
