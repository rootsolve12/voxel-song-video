// Sky world: cloud sea, clouds, islands, moon, stars, birds. Scene n lives around x = n*150.
const S=new Batch(),NE=new Batch(),X=n=>n*150;
const CP=[['#ffffff','#fff0fa','#ffd9ef','#f3c4ec','#d9b4f5']],mix2=(a,b,k)=>'#'+C.set(a).lerp(new THREE.Color(b),cl(k)).getHexString();
const CL=new Batch();
function cloud(x,y,z,rx,ry,rz,n,top='#ffffff',bot='#e3b0f0'){for(let i=0;i<n;i++){const a=R()*6.283,q=Math.sqrt(R()),h=R()*(1-q*q*.8),s=rr(.5,1.15)*Math.min(1.5,.5+ry*.45);CL.add(x+Math.cos(a)*q*rx,y-ry*.5+h*ry*1.1,z+Math.sin(a)*q*rz,s*1.25,s*.85,s*1.1,mix2(bot,top,.2+h*1.1),.015)}}
// flat-topped cloud people can sit or stand on (top at y)
function pad(x,y,z,r,o='#ffffff'){for(let i=-Math.ceil(r);i<=r;i+=.8)for(let k=-Math.ceil(r);k<=r;k+=.8){const d=Math.hypot(i,k)/r;if(d>1)continue;const h=.7+(1-d)*r*.45;CL.add(x+i,y-h/2-(d>.72?rr(.05,.4):R()*.05),z+k,.84,h,.84,mix2('#ffd3ef',o,1-d*.7),.012);if(R()<.5)CL.add(x+i,y-h-rr(0,.5),z+k,rr(.5,.8),rr(.4,.9),rr(.5,.8),'#d8a8f2',.02)}for(let i=0;i<r*7;i++){const a=R()*6.283;CL.add(x+Math.cos(a)*r*rr(.85,1.12),y-rr(.25,1),z+Math.sin(a)*r*rr(.85,1.12),rr(.7,1.3),rr(.5,.9),rr(.7,1.3),pick(['#fff','#ffe4f5','#f7cdef']),.01)}}
const FC=['#ff8fcb','#ffb3dd','#ff6fb8','#ffd3ec','#e58cf0'];
function blossom(x,y,z,s,h=3){for(let i=0;i<h*2;i++)S.add(x+Math.sin(i*.7)*.12*s,y+i*.5*s,z,.5*s,.56*s,.5*s,'#a9749a',.03,0,i*.2,0);for(let i=0;i<80*s;i++){const a=R()*6.283,q=Math.sqrt(R())*1.9*s,k=rr(-.8,1.5)*(1-q/(3.4*s))*s;S.add(x+Math.cos(a)*q,y+h*s+k,z+Math.sin(a)*q,rr(.4,.8)*s,rr(.35,.7)*s,rr(.4,.8)*s,pick(FC),.02,0,R()*1.5,0)}}
function isle(x,y,z,r,tree=1){for(let j=0;j<7;j++){const q=r*(1-Math.pow(j/7,1.3));for(let i=-q;i<=q;i+=.9)for(let k=-q;k<=q;k+=.9)if(Math.hypot(i,k)<=q&&(j<1||Math.hypot(i,k)>q-1.4))S.add(x+i,y-.45-j*.85,z+k,.92,.9,.92,j?mix2('#d99af0','#8a63d2',j/6):pick(['#ffc4e6','#ffb0dc','#ffd6ef']),.02)}for(let i=0;i<r*7;i++){const a=R()*6.283,q=Math.sqrt(R())*r*.9;NE.add(x+Math.cos(a)*q,y+.18,z+Math.sin(a)*q,.15,.36,.15,pick(['#fff6c8','#ffb3e6','#c9e6ff']),0)}if(tree)blossom(x-r*.2,y,z-r*.2,r*.32);cloud(x,y-4.6,z,r*1.2,1.6,r*1.1,r*10)}
// ---- one set of props per scene
// 1 touch
pad(X(1)-1.9,0,0,3.1);cloud(X(1)+6,-2.4,-6,5,2,3,60);cloud(X(1)-8,1,-9,4,1.8,2.5,50);
// 2 drift: a river of light through clouds
for(let i=0;i<150;i++){const u=i/150,z=8-u*70,x=X(2)+Math.sin(u*7)*7*u+0;for(let k=-3;k<=3;k++)NE.add(x+k*.95,-.75+Math.sin(i*.5+k)*.12-u*1,z,.9,.3,.5,mix2(pick(['#ff9be0','#ffc4ee','#c9a4ff']),'#fff',Math.abs(k)===3?.6:R()*.25),.01);if(i%5===0){cloud(x-5.4,-.8,z,1.8,1.5,1.8,16);cloud(x+5.4,-.8,z,1.8,1.5,1.8,16)}}
// 3 heaven wide
isle(X(3)-13,-2,-16,5);isle(X(3)+14,5,-30,6);isle(X(3)-20,14,-46,6);isle(X(3)+9,-9,-6,4);
{const q=X(3)-1,c=(x,y,z,w,h,d,k)=>S.add(q+x,y,z,w,h,d,k,.012);for(const[x,h,w]of[[-9,12,4],[0,20,5.5],[9,14,4],[-4.6,9,4.4],[4.8,10,4.4]]){c(x,-4+h/2,-62,w,h,w,'#ffe9f8');for(let i=0;i<5;i++)c(x,-4+h+.6+i*1.1,-62,w*1.15-i*w*.22,1.15,w*1.15-i*w*.22,['#c58cf7','#b57af0'][i%2]);for(let j=2;j<h-1;j+=3)NE.add(q+x,-4+j,-62+w/2+.05,.9,1.4,.1,'#fff0b0',0)}cloud(q,-6,-60,20,6,7,260)}
for(let j=0;j<34;j++)for(let i=-1;i<=1;i++)NE.add(X(3)+14+i*.8,4-j*.9,-24.4,.7,.8,.3,mix2('#fff','#e79bff',j/34),.01);
// 4 star picking: cloud steps
for(let i=0;i<5;i++)pad(X(4)-2.6+i*1.15,-1.2+i*1.05,-i*.35,1.35);pad(X(4)-2.6,-1.2,1.2,2.6);cloud(X(4)+7,-3,-6,5,2,3,60);
// 5 crescent seat handled by moonSeat; 6 kneel
pad(X(6),0,0,4.6);cloud(X(6)-8,2,-9,4,2,3,50);cloud(X(6)+8,0,-8,4,2,3,50);
// 7 moon on a string
pad(X(7),0,0,7.5);blossom(X(7)+5.8,0,-3,1);
// 8 crazy close-up
cloud(X(8)-6,2,-7,4,2,2.4,60);cloud(X(8)+6,4,-8,4,2,2.4,60);pad(X(8),0,0,3);
// 9 questions and the flower door
pad(X(9),0,0,6);{const Q=['.###.','#...#','....#','...#.','..#..','.....','..#..'];[[3.4,4.9,-5,.26],[4.4,9.8,-9,.3],[3.9,3,-3.4,.24],[3.6,8.6,-7,.42],[-3.7,7,-9,.36]].forEach(([x,y,z,s])=>Q.forEach((r,j)=>[...r].forEach((h,i)=>{if(h==='#')CL.add(X(9)+x+(i-2)*s,y-j*s,z,s,s,s*1.2,pick(['#ffffff','#ffe3f6']),.01)})));
for(let i=0;i<44;i++){const a=i/43*Math.PI,x=Math.cos(a)*1.75,y=i&&i<43?2.7+Math.sin(a)*1.75:0;S.add(X(9)+x,y,-2.2,.5,.5,.5,pick(FC),.02,R(),R(),0)}for(const s of[-1,1])for(let j=0;j<9;j++)S.add(X(9)+s*1.75+rr(-.1,.1),j*.32,-2.2,.46,.46,.46,pick(FC),.02,R(),R(),0);for(let i=-1.5;i<=1.5;i+=.3)for(let j=.15;j<4.4;j+=.3)if(j<2.7||Math.hypot(i,j-2.7)<1.6)NE.add(X(9)+i,j,-2.7,.3,.3,.1,'#ffe9ff',0)}
// 10 dry island and the glowing sea
for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++)if(Math.hypot(i,k)<3.4)S.add(X(10)-1.6+i*.86,-.5-R()*.08,k*.86,.76,1,.76,pick(['#cdbfd6','#bfb0cc','#d8cce0']),.02);for(let j=1;j<4;j++)S.add(X(10)-1.6,-.6-j*.8,0,5.2-j*1.2,.9,5.2-j*1.2,'#a593b8',.02);
for(let i=-26;i<=26;i++)for(let k=-34;k<=9;k++){if(Math.hypot(i*1.5+1.6,k*1.5)<3.4)continue;NE.add(X(10)+i*1.5,-2.1+Math.sin(i*.7+k*.4)*.28+Math.sin(k*.9)*.18,k*1.5,1.5,.6,1.5,mix2('#ff86d2','#a77bff',.5+.5*Math.sin(i*.35-k*.22)),.025)}
// 11 pink road
for(let i=0;i<70;i++){const z=6-i*1.1,x=X(11)+Math.sin(i*.075)*i*.12,y=i*i*.0022;for(let k=-2;k<=2;k++)S.add(x+k*1.02,y-.2,z,.98,.4,1.06,pick(['#ff9bd0','#ff8bc7','#ffaeda']),.012);for(const s of[-1,1]){NE.add(x+s*2.75,y+.1,z,.3,.3,1,'#fff0c4',0);if(i%6===3)blossom(x+s*4.6,y-.3,z,1.05);if(i%2)cloud(x+s*4.6,y-1.1,z,2.2,1.4,1.4,14)}}
// 12 moon mirror
pad(X(12),0,0,5);cloud(X(12)-6,3,-8,4,2,3,50);
// 13 flight: clouds rushing below; 14 night moon; 15 letters; 16 bed; 17 tease; 18 heart
for(let i=0;i<9;i++)cloud(X(13)+rr(-22,22),rr(-9,-4),rr(-45,-6),rr(3,6),2,3,46);
pad(X(15),0,0,2.8);cloud(X(15)+7,-1,-8,4,2,3,40);
pad(X(16),0,0,4);for(let i=0;i<30;i++)CL.add(X(16)+rr(-2.9,-1.7),.12+R()*.35,rr(-1,1),.6,.5,.6,'#ffffff',.01);
pad(X(17)+1.2,0,0,3);cloud(X(17)-2.6,.6,1.4,1.7,2.1,.9,60);
for(let i=0;i<620;i++){const a=i/620*6.283,k=rr(.86,1.06),x=16*Math.pow(Math.sin(a),3)*k,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*k;NE.add(X(18)+x*.62,rr(-.7,.5),-y*.62,rr(.9,1.7),rr(.8,1.5),rr(.9,1.7),pick(['#ff5fb0','#ff86c6','#ff4aa2','#ffa6d6']),.012)}pad(X(18),0,0,2.5);
S.build();
const cloudM=mat('#fff',{emissive:'#ffc4ea',emissiveIntensity:.26}),clouds=CL.build(cloudM);
const neonM=NE.build(new THREE.MeshBasicMaterial({color:'#fff'}),false);
// cloud sea under everything, follows the camera in steps
const seaB=new Batch();for(let i=-34;i<=34;i++)for(let k=-34;k<=34;k++){const x=i*6,z=k*6,h=Math.sin(i*1.047)*Math.cos(k*.9)*1.6+rr(-1,1.4);seaB.add(x+rr(-1,1),-19+h,z+rr(-1,1),rr(6,9),rr(4,7),rr(6,9),mix2('#d79cf2','#fff0fa',.45+h*.2),.015)}
const seaM=mat('#fff',{emissive:'#ff9fdc',emissiveIntensity:.2}),sea=seaB.build(seaM,false);
// stars (cross shapes and dots) and constellation
const sb=new Batch();for(let i=0;i<950;i++){const a=R()*6.283,e=Math.asin(rr(-.02,1)),r=230,s=R()<.06?rr(1.6,2.4):rr(.35,1),x=Math.cos(a)*Math.cos(e)*r,y=Math.sin(e)*r,z=Math.sin(a)*Math.cos(e)*r;sb.add(x,y,z,s,s,s,pick(['#ffffff','#ffe9b8','#ffc9ee','#cfe0ff']),0);if(s>1.5){sb.add(x,y,z,s*4,s*.3,s*.3,'#fff',0,0,-a+1.57,0);sb.add(x,y,z,s*.3,s*4,s*.3,'#fff',0)}}
const starM=new THREE.MeshBasicMaterial({color:'#fff',transparent:true,fog:false}),stars=sb.build(starM,false);
const voxDisc=(n,s,cres,m)=>{const g=new THREE.Group();for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)<=n+.35&&!(cres&&Math.hypot(i+n*.5,j-n*.35)<n*.86)){const b=new THREE.Mesh(unit,m[Math.floor(R()*m.length)]);b.position.set(i*s,j*s,0);b.scale.set(s*1.01,s*1.01,s*1.2);g.add(b)}scene.add(g);return g};
const mm=k=>['#fff3e0','#ffeef6','#ffe3f2','#fff8ea'].map(c=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),fog:false}));
const moon=voxDisc(13,1,false,mm(1.12)),toyMoon=voxDisc(9,.36,false,mm(1.25)),mirror=voxDisc(8,.32,false,[new THREE.MeshBasicMaterial({color:'#e9dcff'}),new THREE.MeshBasicMaterial({color:'#f6eaff'})]);
// crescent the lovers sit on: opens up
const seat=new THREE.Group();scene.add(seat);{const m=mm(1.1).map(q=>{q.fog=true;return q}),s=.42;for(let i=-13;i<=13;i++)for(let j=-13;j<=3;j++)if(Math.hypot(i,j)<=13.3&&Math.hypot(i,j-4.6)>11.4)for(let k=-1;k<=1;k++){const b=new THREE.Mesh(unit,m[(i*7+j*3+k+99)%4]);b.position.set(i*s,(j+9)*s-1.05,k*s);b.scale.setScalar(s*1.01);seat.add(b)}}
const skyU={top:{value:new THREE.Color()},mid:{value:new THREE.Color()},hor:{value:new THREE.Color()}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(260,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform vec3 top,mid,hor;void main(){vec3 n=normalize(d);float h=clamp(n.y*1.5+.03,0.,1.);vec3 c=h<.35?mix(hor,mid,smoothstep(0.,.35,h)):mix(mid,top,smoothstep(.35,1.,h));float b=sin(n.x*5.+n.y*9.)*sin(n.y*7.-n.x*3.+1.);c+=vec3(.10,.03,.12)*max(b,0.)*h;gl_FragColor=vec4(c,1.);}'}));scene.add(sky);
scene.fog=new THREE.FogExp2('#ffd9f0',.009);
const hemi=new THREE.HemisphereLight('#fff','#fff',1.5),key=new THREE.DirectionalLight('#fff',3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;scene.add(hemi,key,key.target);
const lamp=new THREE.PointLight('#ffd98a',0,14,1.5);scene.add(lamp);
// moods: top, mid, horizon, sun, power, hemi sky, hemi ground, power, fog, stars
const MOOD={pink:['#8f7cf0','#f3a3e6','#ffe0d2','#fff0dc',2.5,'#ffe6fb','#f7b8ec',2.1,.0085,.35],rose:['#b684f2','#ff9fd6','#ffe9d8','#ffe9d0',2.6,'#ffeaf8','#ffbfe6',2.1,.009,.25],violet:['#2b1470','#8a48d0','#ff9ad8','#ffd3f0',1.9,'#d9b8ff','#c07ae8',1.75,.0075,.95],night:['#0f0a45','#3d2597','#b765d8','#d6c4ff',1.6,'#a99aff','#8a5fd6',1.5,.006,1],gold:['#8d6ce8','#ff94bd','#ffd79a','#ffd9a0',2.9,'#ffe0ee','#ffb0c8',2,.0075,.3]};
const sunDir=new THREE.Vector3(.45,.85,.8).normalize();
function setMood(m){const a=MOOD[m];skyU.top.value.set(a[0]);skyU.mid.value.set(a[1]);skyU.hor.value.set(a[2]);scene.fog.color.set(a[2]);key.color.set(a[3]);key.intensity=a[4];hemi.color.set(a[5]);hemi.groundColor.set(a[6]);hemi.intensity=a[7];scene.fog.density=a[8];starM.opacity=a[9];const n=m==='night'?.55:m==='violet'?.8:1;cloudM.color.setScalar(n);seaM.color.setScalar(n*.98)}
const SEA={x:0};
function skyFollow(){sky.position.copy(cam.position);stars.position.copy(cam.position);sea.position.x=SEA.x}
// birds, hearts, petals, sparkles, hero star, sheep, whale, letters, bubbles
const birds=Array.from({length:16},()=>{const g=new THREE.Group();scene.add(g);bx(g,0,0,0,.36,.3,.8,'#ffffff');bx(g,0,.06,.5,.28,.26,.26,'#ffffff');bx(g,0,.04,.68,.1,.1,.16,'#ffb347');g.w=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.16,.08,0);g.add(w);bx(w,s*.45,0,0,.9,.07,.42,'#fff');bx(w,s*1,0,-.05,.4,.06,.28,'#ffd3ec');return w});return g});
const shapeG=(rows,m,s)=>{const g=new THREE.Group();rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='#')bx(g,(i-r.length/2+.5)*s,(rows.length/2-j)*s,0,s*1.01,s*1.01,s*1.5,m)}));scene.add(g);return g};
const HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
const hearts=Array.from({length:20},(_,i)=>shapeG(HEART,new THREE.MeshBasicMaterial({color:new THREE.Color(['#ff4f9e','#ff7fc0','#ff3f7f','#d77bff'][i%4]).multiplyScalar(1.05)}),.09));
const spark=new THREE.InstancedMesh(unit,new THREE.MeshBasicMaterial({color:new THREE.Color(1.7,1.45,1.6)}),260);spark.frustumCulled=false;scene.add(spark);const spS=Array.from({length:260},()=>[rr(-1,1),rr(-1,1),rr(-1,1),R(),R()]);
const petal=new THREE.InstancedMesh(unit,mat('#fff',{emissive:'#ff8fcb',emissiveIntensity:.3}),130);petal.frustumCulled=false;for(let i=0;i<130;i++)petal.setColorAt(i,C.set(pick(FC)));scene.add(petal);
const star=new THREE.Group();scene.add(star);{const m=new THREE.MeshBasicMaterial({color:new THREE.Color(1.9,1.6,.9)}),w=new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.9,1.5)});['...#...','...#...','.#####.','#######'.replace(/^/,''),'.#####.','.##.##.','.#...#.'].forEach((r,j)=>[...r].forEach((h,i)=>{if(h==='#')bx(star,(i-3)*.1,(3-j)*.1,0,.101,.101,.16,Math.hypot(i-3,j-3)<1.5?w:m).castShadow=false}))}
const extraStars=Array.from({length:9},()=>{const g=star.clone();scene.add(g);return g});
const sheep=Array.from({length:4},()=>{const g=new THREE.Group();scene.add(g);for(let i=0;i<16;i++)bx(g,rr(-.5,.5),rr(.45,1),rr(-.3,.3),.45,.4,.45,'#ffffff',{emissive:'#ffc4ea',emissiveIntensity:.3});bx(g,.78,.95,0,.36,.36,.36,'#6b4a8a');[-1,1].forEach(s=>{bx(g,.97,1,s*.1,.02,.08,.08,'#fff');bx(g,.7,1.05,s*.26,.16,.1,.16,'#6b4a8a')});[[-.35,-.2],[.35,-.2],[-.35,.2],[.35,.2]].forEach(([x,z])=>bx(g,x,.18,z,.13,.4,.13,'#6b4a8a'));return g});
const whale=new THREE.Group();scene.add(whale);for(let i=0;i<13;i++){const u=i/12,w=2.6*Math.pow(Math.sin(Math.PI*(.12+u*.8)),.7);bx(whale,-4.2+i*.68,Math.pow(u-.4,2)*3.2,0,.72,w,w*.95,i<9?'#8f7cf5':'#7f6bea',{emissive:'#5b3fd0',emissiveIntensity:.35});bx(whale,-4.2+i*.68,Math.pow(u-.4,2)*3.2-w*.38,0,.73,w*.3,w*.8,'#ffd3f2')}[-1,1].forEach(s=>{bx(whale,4.6,1.7,s*.75,.9,.22,1.3,'#7f6bea');bx(whale,-1.6,-.7,s*1.5,1.3,.18,1.2,'#7f6bea').rotation.x=s*.5;bx(whale,-3.4,.55,s*1.05,.2,.24,.12,'#241640')});for(let i=0;i<22;i++)bx(whale,rr(-3.6,3),rr(.4,1.3),pick([-1,1])*rr(.6,1.15),.12,.12,.12,new THREE.MeshBasicMaterial({color:new THREE.Color(1.6,1.5,1.8)}));
const planes=Array.from({length:9},()=>{const g=new THREE.Group();scene.add(g);const m=mat('#ffffff',{emissive:'#ffc9ee',emissiveIntensity:.5});[-1,1].forEach(s=>{for(let i=0;i<5;i++)bx(g,s*(.06+i*.075),.02*i,-.1-i*.09,.08,.05,.95-i*.18,m)});bx(g,0,-.1,-.12,.05,.2,.8,m);return g});
const bubbles=Array.from({length:6},(_,i)=>{const g=new THREE.Group();scene.add(g);const m=new THREE.MeshBasicMaterial({color:i%2?'#ffffff':'#ffe3f6'});bx(g,0,0,0,1.5,.95,.16,m);bx(g,0,0,-.01,1.72,.7,.16,m);bx(g,-.35,-.58,0,.26,.26,.14,m);bx(g,-.47,-.74,0,.14,.14,.14,m);const h=[HEART,['.......','#.#.#..','.......'],['..#..','.###.','..#..'],HEART,['.#.#.','#####','.###.','..#..'],['.......','#.#.#..','.......']][i];h.forEach((r,j)=>[...r].forEach((q,k)=>{if(q==='#')bx(g,(k-r.length/2+.5)*.1,(h.length/2-j)*.1,.1,.1,.1,.05,new THREE.MeshBasicMaterial({color:i%2?'#ff4f9e':'#a35cf0'}))}));return g});
const rope=bx(scene,0,0,0,.05,1,.05,new THREE.MeshBasicMaterial({color:new THREE.Color(1.5,1.2,1.4)}));rope.castShadow=false;
const frame=new THREE.Group();scene.add(frame);for(let i=0;i<34;i++){const a=i/34*6.283;bx(frame,Math.cos(a)*2.85,Math.sin(a)*2.85,0,.5,.5,.4,pick(FC),{emissive:'#ff7cc4',emissiveIntensity:.15})}
