// Cast: two voxel people with jointed bodies and pixel faces, plus props.
const FW=48,FH=44,faceCache={};
function faceTex(who,e,m,dx){const id=who+e+m+dx;if(faceCache[id])return faceCache[id];
 const c=document.createElement('canvas');c.width=FW;c.height=FH;const g=c.getContext('2d'),girl=who==='g',sk=girl?'#f0b98f':'#dba37a',px=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),w,h)};
 px(0,0,FW,FH,sk);const D='#24161a',curve=(cx,cy,w,h,k,th=2)=>{for(let i=-w;i<=w;i++)px(cx+i,cy+h*(1-(i*i)/(w*w)),1,th,k)};
 [-1,1].forEach(s=>{const cx=24+s*11,y=22;
  if(e==='happy')curve(cx,y+4,6,-7,D,3);
  else if(e==='closed')curve(cx,y,6,4,D,2);
  else if(e==='squeeze'){for(let i=0;i<6;i++){px(cx+s*(5-i*1.6)-1,y-4+i*.9,3,2,D);px(cx+s*(5-i*1.6)-1,y+6-i*.9,3,2,D)}}
  else if(e==='wink'&&s>0)curve(cx,y+3,6,-5,D,3);
  else{const hh=e==='wide'?13:e==='narrow'?8:11,top=e==='narrow'?y-1:y-6;px(cx-5,top,11,hh,'#ffffff');let ox=dx;if(e==='cross')ox=-s*4;const iy=top+(e==='wide'?4:1);px(cx-3+ox,iy,7,Math.min(hh-1,10),D);px(cx-2+ox,iy+4,5,Math.min(hh-5,4),girl?'#8a5230':'#5a3420');px(cx+1+ox,iy+1,2,3,'#ffffff');px(cx-2+ox,iy+hh-5,1,1,'#fff');
   const sd=e==='sad'||e==='tear';for(let i=-6;i<=6;i++)px(cx+i,top-(girl?2:1)+(sd?Math.round(s*i*.3+.4):0),1,girl?2:1,D);if(girl){px(cx+s*7-1,top-1+(sd?2:0),2,2,D);px(cx+s*8-1,top-2+(sd?4:0),2,2,D)}
   if(e==='sad'||e==='tear'){px(cx-6,top+hh-2,12,2,'#8fd8ff');if(e==='tear'){px(cx-4,top+hh,3,3,'#8fd8ff');px(cx+2,top+hh,3,6,'#b9e8ff')}}}
  const by=e==='wide'?9:12;for(let i=-6;i<=6;i++){const sl=e==='sad'||e==='tear'?(s*i*.55-1.5):e==='narrow'?(s*i<0?2.5+s*i*-.2:1-s*i*.4):-(1-(i*i)/36)*2-(girl?1:0);px(cx+i,by+sl,1,2,girl?'#4a2a22':D)}
  if(!/pout|frown|flat/.test(m)||girl){g.globalAlpha=.55;px(cx+s*3-4,30,8,4,'#f0607a');g.globalAlpha=1}});
 px(23,27,3,3,girl?'#c98a63':'#b97f57');if(!girl){g.globalAlpha=.16;px(0,33,48,11,'#3a2018');px(0,26,5,8,'#3a2018');px(43,26,5,8,'#3a2018');g.globalAlpha=1}
 const L=girl?'#d81f4a':'#b04a4a',my=37;
 if(m==='flat'){px(20,my,9,2,L);if(girl){px(21,my-1,3,1,L);px(25,my-1,3,1,L);px(21,my+2,7,1,'#f05c7c')}}else if(m==='frown')curve(24,my+3,7,-5,L,2);
 else if(m==='pout'){px(21,my-1,7,2,L);px(20,my+1,9,3,'#e0607a');}
 else if(m==='o'){px(20,my-3,9,10,L);px(22,my-1,5,6,'#4a0f1c')}
 else if(m[0]==='s'&&m.length===2){const v=+m[1];curve(24,my-v*.6,5+v*1.3,1+v*1.15,L,2);if(v>3)curve(24,my-v*.6,4+v,v*.7,'#ffffff',2)}
 else{const w=m==='sing'?8:11;for(let j=0;j<9;j++){const q=Math.round(w*Math.sqrt(1-Math.pow(j/9.5,2)));px(24-q,my-5+j,q*2+1,1,j<3?'#ffffff':'#7a1022')}for(let j=5;j<9;j++){const q=Math.round(w*.55*Math.sqrt(1-Math.pow((j-3)/6,2)));px(24-q,my-5+j,q*2+1,1,'#ef6a7c')}
  px(24-w-1,my-6,w*2+3,1,L);if(m==='tongue'){px(20,my,9,7,'#ef6a7c');px(24,my,1,5,'#c9485c')}}
 const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;return faceCache[id]=t}
const J=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const LEG=.72;
function person(who){const girl=who==='g',root=new THREE.Group();scene.add(root);const sk=girl?'#f0b98f':'#dba37a',hr=girl?'#4a2618':'#231a1c',hi=girl?'#8a4a26':'#3a2a2a',J1=girl?'#ff8a3c':'#a3162c',GOLD='#f7c95a';
 const hips=J(root,0,LEG*2,0),torso=J(hips,0,0,0);
 if(girl){bx(torso,0,.14,0,.8,.34,.5,'#1f5fd0');bx(torso,0,.45,0,.6,.36,.4,'#1f5fd0');bx(torso,0,.8,.01,.76,.42,.46,'#1f5fd0');bx(torso,0,1.06,0,.8,.14,.4,sk);bx(torso,-.26,1.04,.02,.12,.2,.44,'#1f5fd0');bx(torso,.26,1.04,.02,.12,.2,.44,'#1f5fd0');bx(torso,0,.42,0,.64,.1,.44,GOLD);bx(torso,0,1.0,.22,.05,.05,.03,GOLD);
  [-1,1].forEach(s=>bx(torso,s*.42,.82,-.02,.16,.62,.52,J1));bx(torso,0,.82,-.26,.84,.62,.08,J1)}
 else{bx(torso,0,.2,0,.8,.42,.46,'#ffffff');bx(torso,0,.78,0,1.02,.78,.52,'#ffffff');[-1,1].forEach(s=>{bx(torso,s*.38,.6,.03,.34,1.12,.56,J1);bx(torso,s*.24,1.06,.28,.16,.3,.08,'#7d1022').rotation.z=s*.3});bx(torso,0,.6,-.25,1.08,1.12,.12,J1);bx(torso,0,.02,0,.84,.1,.5,'#2a2226');bx(torso,0,.02,.26,.14,.1,.03,GOLD)}
 bx(torso,0,1.2,0,.28,.22,.28,sk);
 const head=J(torso,0,1.27,0);head.scale.setScalar(.86);bx(head,0,.55,0,1.1,1.08,.98,sk);
 const fm=mat('#fff'),fp=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.08),fm);fp.position.set(0,.55,.495);fp.receiveShadow=true;head.add(fp);
 bx(head,0,1.13,-.03,1.2,.24,1.08,hr);bx(head,0,.6,-.5,1.2,1.1,.24,hr);
 if(girl){bx(head,-.3,1.03,.47,.62,.2,.14,hr).rotation.z=.16;bx(head,.34,1.06,.47,.5,.16,.14,hr).rotation.z=-.2;bx(head,.1,1.29,-.05,.9,.14,.8,hr);bx(head,-.38,1.27,.05,.2,.08,.8,hi);
  [-1,1].forEach(s=>{for(let i=0;i<7;i++){const wv=Math.sin(i*1.25+(s>0?.6:0))*.07;bx(head,s*(.62+wv),.86-i*.3,-.02-.02*i,.24,.32,.5-.02*i,i%3===1?hi:hr);if(i>1)bx(head,s*(.5+wv),.86-i*.3,.26,.2,.31,.18,i%2?hr:hi)}bx(head,s*.6,.22,.34,.05,.26,.16,GOLD);bx(head,s*.6,.1,.34,.06,.06,.2,GOLD)});for(let i=0;i<7;i++)bx(head,Math.sin(i*1.1)*.05,.5-i*.3,-.54,1.12-i*.04,.32,.26,i%3===2?hi:hr)}
 else{[[-.42,1.3,.36],[-.14,1.4,.4],[.16,1.46,.38],[.42,1.4,.3],[-.2,1.32,0],[.22,1.36,0],[0,1.28,-.34]].forEach(([x,y,z],i)=>bx(head,x,y,z,.36,.34,.46,i%3===2?hi:hr).rotation.set(-.25,0,-.18));bx(head,0,1.03,.46,1.14,.12,.12,hr);[-1,1].forEach(s=>{bx(head,s*.58,.82,-.12,.07,.46,.72,'#2e2224');bx(head,s*.59,.5,.05,.1,.22,.18,sk)})}
 const arm=s=>{const a=J(torso,s*(girl?.55:.68),1.04,0);bx(a,0,-.27,0,girl?.25:.33,.62,girl?.28:.36,J1);const f=J(a,0,-.55,0);bx(f,0,-.24,0,girl?.22:.29,.52,girl?.24:.31,girl?sk:J1);bx(f,0,-.56,0,girl?.21:.26,.2,girl?.22:.28,sk);if(girl){bx(f,0,-.04,0,.29,.12,.32,'#ffb27a');bx(f,0,-.42,0,.25,.05,.27,GOLD);bx(f,0,-.34,0,.25,.04,.27,GOLD)}else{bx(f,0,-.44,0,.31,.07,.33,'#fff');if(s>0)bx(f,.02,-.52,0,.3,.09,.32,'#2a2226')}return[a,f]};
 const leg=s=>{const a=J(hips,s*(girl?.2:.24),0,0);if(girl){bx(a,0,-.16,0,.44,.44,.52,'#1f5fd0');bx(a,0,-.37,0,.46,.07,.54,'#4f8bff');bx(a,0,-.52,0,.29,.5,.32,sk)}else bx(a,0,-.36,0,.38,.8,.44,'#2f4a86');const f=J(a,0,-LEG,0);if(girl){bx(f,0,-.28,0,.25,.62,.27,sk);bx(f,0,-.62,.08,.27,.16,.5,'#ea3f93');bx(f,0,-.67,.1,.29,.07,.54,'#fff')}else{bx(f,0,-.27,0,.33,.64,.38,'#2f4a86');bx(f,0,-.6,.09,.34,.18,.56,'#fff');bx(f,0,-.68,.09,.36,.06,.6,'#e23b5a')}return[a,f]};
 const[aR,fR]=arm(-1),[aL,fL]=arm(1),[lR,kR]=leg(-1),[lL,kL]=leg(1);
 return{who,root,hips,torso,head,fm,aR,fR,aL,fL,lR,kR,lL,kL}}
const girl=person('g'),boy=person('b');
// pose: x,y,z,ry,rx,rz | tx torso lean, tz | hx,hy,hz head | aR/aL [swing,out] fR/fL elbow | lR,lL,kR,kL
const P0={x:0,y:0,z:0,ry:0,rx:0,rz:0,tx:0,tz:0,hx:0,hy:0,hz:0,ar:0,arz:.1,al:0,alz:.1,fr:.15,fl:.15,frz:0,flz:0,lr:0,ll:0,kr:0,kl:0};
const SIT={lr:-1.5,ll:-1.5,kr:1.45,kl:1.45},FLOOR={lr:-1.45,ll:-1.35,kr:.25,kl:.1};
function apply(p,q){p.root.position.set(q.x,q.y,q.z);p.root.rotation.set(q.rx,q.ry,q.rz);p.torso.rotation.set(q.tx,0,q.tz);p.head.rotation.set(q.hx,q.hy,q.hz);
 p.aR.rotation.set(-q.ar,0,-q.arz);p.aL.rotation.set(-q.al,0,q.alz);p.fR.rotation.set(-q.fr,0,q.frz);p.fL.rotation.set(-q.fl,0,-q.flz);p.lR.rotation.x=q.lr;p.lL.rotation.x=q.ll;p.kR.rotation.x=q.kr;p.kL.rotation.x=q.kl}
// keyed track: [t, pose, blendSeconds]; blend 0 = jump (hidden by a whip)
function track(keys,t){let i=0;while(i<keys.length-1&&keys[i+1][0]<=t)i++;const b={...P0,...keys[i][1]};if(!i)return b;const d=keys[i][2]??.35;if(!d)return b;const k=cl((t-keys[i][0])/d);if(k>=1)return b;const a={...P0,...keys[i-1][1]},e=back(k),o={};for(const n in P0)o[n]=lerp(a[n],b[n],/^[xyz]$/.test(n)?ss(0,1,k):e);return o}
function face(p,keys,t){let i=0;while(i<keys.length-1&&keys[i+1][0]<=t)i++;let[,e,m,dx=0]=keys[i];const bl=(t+(p.who==='g'?.7:0))%2.7;if(bl<.11&&/open|sad|wide/.test(e))e='closed';if(m==='sing')m=Math.floor(t*6)%3?'sing':'o';p.fm.map=faceTex(p.who,e,m,dx);if(!p.fm._ok){p.fm.needsUpdate=true;p.fm._ok=1}}
// guitar
const guitar=J(boy.torso,.05,.35,.42);guitar.rotation.z=1.15;bx(guitar,0,-.35,0,.78,.62,.2,'#d98a3a');bx(guitar,0,.12,0,.6,.45,.2,'#d98a3a');bx(guitar,0,-.12,.11,.24,.24,.02,'#3b1d12');bx(guitar,0,.85,.03,.15,1.2,.12,'#6b3b22');bx(guitar,0,1.5,.03,.24,.26,.12,'#3b1d12');
// lantern
const lantern=new THREE.Group();scene.add(lantern);bx(lantern,0,.05,0,.5,.08,.5,'#f2c25a');bx(lantern,0,.72,0,.5,.08,.5,'#f2c25a');[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>bx(lantern,a*.2,.38,b*.2,.05,.64,.05,'#f2c25a'));const gl=bx(lantern,0,.36,0,.22,.36,.22,new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.1,1)}));gl.castShadow=false;
// scooter (faces +x)
const bike=new THREE.Group();scene.add(bike);const wheels=[-1.3,1.45].map(x=>{const w=J(bike,x,.48,0);for(let i=0;i<14;i++){const a=i/14*6.283;bx(w,Math.cos(a)*.38,Math.sin(a)*.38,0,.22,.2,.3,'#2a2440').rotation.z=a}bx(w,0,0,0,.44,.44,.26,'#ffffff').rotation.z=.6;return w});
const M1='#ff6fae',M2='#fff3fa';bx(bike,.2,.55,0,1.9,.2,.8,M2);bx(bike,-1.05,1.02,0,1.7,.8,.86,M1);bx(bike,-1.5,.98,0,1.2,.6,.96,M1);bx(bike,-1.05,.7,0,1.75,.14,.9,M2);bx(bike,-.95,1.5,0,2.1,.22,.72,'#6b2f4a');
bx(bike,1.12,1.2,0,.2,1.5,.9,M1).rotation.z=.2;bx(bike,1.24,1.25,0,.06,1.1,.4,M2).rotation.z=.2;bx(bike,1.42,.86,0,.62,.2,.46,M1);bx(bike,.95,2.05,0,.22,.26,.34,M1);bx(bike,.86,2.16,0,.12,.1,1.3,'#2a2440');const hl=bx(bike,1.1,2.08,0,.16,.26,.28,new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.7,1)}));[-1,1].forEach(s=>{bx(bike,.95,2.45,s*.5,.05,.24,.3,'#c9d6ff');bx(bike,.92,2.25,s*.5,.04,.24,.04,'#fff')});bx(bike,-2.14,1.05,0,.06,.18,.4,new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,.3,.4)}));
// passing cars on the far lane
const cars=[0,1,2,3,4].map(i=>{const g=new THREE.Group();scene.add(g);const k=['#ffd23f','#6fd3ff','#b59cf7','#ff7f8f','#5fe0b8'][i];bx(g,0,.75,0,3.6,.7,1.6,k);bx(g,-.1,1.35,0,2,.62,1.45,k);[-1,1].forEach(s=>bx(g,-.1,1.35,s*.74,1.7,.42,.04,'#dff3ff'));[-1.1,1.1].forEach(x=>bx(g,x,.4,0,.62,.62,1.7,'#2a2440'));bx(g,-1.82,.8,0,.05,.18,1.2,new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.6,1.1)}));return g});
// hens
const hens=[0,1,2,3].map(i=>{const g=new THREE.Group();scene.add(g);bx(g,0,.4,0,.72,.42,.42,'#b9b4d6');bx(g,-.46,.46,0,.34,.16,.3,'#7f79a8');bx(g,.32,.68,0,.26,.36,.27,'#5fc4b4');bx(g,.36,.95,0,.3,.28,.28,'#8f88bd');bx(g,.57,.93,0,.16,.09,.1,'#ffb02e');[-1,1].forEach(s=>{bx(g,.4,.98,s*.145,.09,.09,.02,'#ff6a2e');bx(g,0,.1,s*.1,.06,.22,.06,'#ff7f8f')});g.w=[-1,1].map(s=>bx(g,-.04,.46,s*.26,.52,.28,.1,'#a39dc8'));return g});
// birds
const birds=Array.from({length:9},(_,i)=>{const g=new THREE.Group();scene.add(g);bx(g,0,0,0,.45,.35,.9,'#2f7fe0');bx(g,0,.05,.55,.36,.32,.3,'#1f5fd0');bx(g,0,-.1,.2,.38,.2,.5,'#ff8a3c');g.w=[-1,1].map(s=>{const w=J(g,s*.2,.1,0);bx(w,s*.5,0,0,1,.08,.5,'#1f5fd0');return w});return g});
// tears, notes, hearts, boy dust
const TM=mat('#8fdcff',{emissive:'#3f9fd0',emissiveIntensity:.5,roughness:.2}),tears=Array.from({length:14},()=>bx(scene,0,0,0,.13,.2,.13,TM));
const splash=Array.from({length:18},()=>bx(scene,0,0,0,.12,.12,.12,TM));
const shape=(rows,c,s=.13)=>{const g=new THREE.Group(),m=mat(c);rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='#')bx(g,(i-r.length/2+.5)*s,(rows.length/2-j)*s,0,s,s,s*1.6,m)}));scene.add(g);return g};
const HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'],NOTE1=['..###','..#.#','..#..','..#..','###..','###..'],NOTE2=['..#####','..#...#','..#...#','###.###','###.###'];
const hearts=Array.from({length:14},(_,i)=>shape(HEART,['#e0244f','#f0608f','#d81f35'][i%3],.09)),notes=Array.from({length:12},(_,i)=>shape(i%2?NOTE1:NOTE2,['#d81f35','#1f5fd0','#ffb02e','#e0408f'][i%4],.13));
const DN=900,dustSeed=Array.from({length:DN},()=>{const u=R();let x,y,z,c;if(u<.3){x=rr(-.6,.6);y=rr(2.75,3.8);z=rr(-.5,.5);c=y>3.5||z<-.35?'#231a1c':'#dba37a'}else if(u<.62){x=rr(-.5,.5);y=rr(1.45,2.6);z=rr(-.27,.27);c=Math.abs(x)<.2?'#ffffff':'#a3162c'}else if(u<.82){x=(R()<.5?-1:1)*rr(.5,.8);y=rr(1.4,2.5);z=rr(-.15,.15);c='#a3162c'}else{x=(R()<.5?-1:1)*rr(.08,.46);y=rr(0,1.45);z=rr(-.2,.2);c=y<.2?'#ffffff':'#2f4a86'}return{x,y,z,c,v:[rr(.4,3.2),rr(.6,3.4),rr(-1.6,1.6)],d:rr(0,.5),s:rr(.12,.24),r:rr(-4,4)}});
const dust=new THREE.InstancedMesh(unit,mat('#fff'),DN);dustSeed.forEach((d,i)=>dust.setColorAt(i,C.set(d.c)));dust.castShadow=true;dust.frustumCulled=false;scene.add(dust);
