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
const bx=(p,x,y,z,sx,sy,sz,c,o)=>{const m=new THREE.Mesh(unit,typeof c==='string'?mat(c,o):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;p.add(m);return m};
