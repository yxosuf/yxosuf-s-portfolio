import { useEffect, useRef } from "react";
import * as THREE from "three";

// Stone canvases painted once per session; returning Home reuses them.
let stoneCache: [HTMLCanvasElement, HTMLCanvasElement][] | null = null;

export function BlockSculpture() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
const T=THREE as any;
// x, base height, z, width, height, depth
const dark=[[-1,1.6,-1,1.6,3.2,1.6],[1,.4,-1.4,1.8,3.6,1.6],[1.1,0,0,1.4,3.2,1],[-1.2,2.2,.3,1.4,.5,2],[-.4,1.3,.9,1.2,.8,2.6],[-1.4,.2,1.8,.7,2,.8],[1,.5,1.5,1.4,1.4,1.4],[1.1,0,1.6,2,.5,2],[2.2,0,1.2,.5,.25,1.2],[-1,0,3,1.2,.7,1.6],[-2.2,0,2.2,1,.7,2.4],[2.8,0,-1.5,1,.7,2.4],[2,0,-2.8,2.4,.7,.8]];
const light=[[-.4,1.2,-.6,1.5,3.4,1.5],[.6,2.6,-1.4,1.4,.8,2],[.9,1.7,-1.6,.8,.9,.8],[-.8,2.1,1.5,1.3,.7,2.2],[-1.7,2.1,.1,1.2,.7,1.2],[-1.2,.7,1.6,.9,1.4,.9],[0,.4,0,1.2,2,1.2],[1.6,1.2,-.2,1.5,.6,2.4],[1.3,0,1.3,1.7,.6,1.7],[-.9,0,2,2,.7,1.7],[-2,0,.5,1.2,.7,1.6],[2,0,-.9,1.7,.7,2.2],[1.8,.7,-1.2,.8,.5,.8]];
try{
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;
stage.appendChild(renderer.domElement);
const scene=new T.Scene(), cam=new T.OrthographicCamera(), group=new T.Group();
cam.position.set(12,10,12); cam.lookAt(0,0,0); scene.add(group);

const RUNES=['0,0 0,2|0,0 1,.5|0,.7 1,1.2','0,0 0,2|0,0 1,.5 0,1 1,2','0,2 0,0 1,.6 0,1.2','.5,0 .5,2|0,0 .5,.7 1,0','0,0 1,.7 0,1.3 1,2','.5,2 .5,0|0,.6 .5,0 1,.6','0,0 0,2|1,0 1,2|0,.6 1,1.4','.5,0 1,1 .5,2 0,1 .5,0'];
const R=Math.random;
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=x-i,v=y-j,w=z-k,s=t=>t*t*(3-2*t),m=(a,b,t)=>a+(b-a)*s(t);
const at=c=>m(m(hash(i,j,c),hash(i+1,j,c),u),m(hash(i,j+1,c),hash(i+1,j+1,c),u),v);return m(at(k),at(k+1),w)};
const fbm=(x,y,z)=>noise(x,y,z)*.57+noise(x*2.1,y*2.1,z*2.1)*.29+noise(x*4.3,y*4.3,z*4.3)*.14;
const canvas=()=>{const c=document.createElement('canvas');c.width=c.height=512;return [c,c.getContext('2d')]};
const tex=c=>{const x=new T.CanvasTexture(c);x.anisotropy=8;return x};
if(!stoneCache) stoneCache=[0,1,2,3,4,5,6,7].map((_,n)=>{
const [c,g]=canvas(), [e,q]=canvas();
g.fillStyle='#c8c8c8';g.fillRect(0,0,512,512);q.fillStyle='#000';q.fillRect(0,0,512,512);
const off=R()*99, im=g.createImageData(512,512);
for(let y=0;y<512;y++)for(let x=0;x<512;x++){
const big=fbm(x/110+off,y/110,0), fine=fbm(x/14,y/14+off,3), pit=fbm(x/5,y/5,off);
const v=190+big*45+fine*30-(pit<.3?18:0), k=(y*512+x)*4;
im.data.set([v,v*.98,v*.95,255],k);
}
g.putImageData(im,0,0);
g.strokeStyle='rgba(80,68,55,.3)';
for(let i=0;i<7;i++){let x=R()*512,y=R()*512;const p=new Path2D();p.moveTo(x,y);for(let j=0;j<22;j++){x+=(R()-.5)*30;y+=R()*16-3;p.lineTo(x,y)}
g.lineWidth=.6+R();g.stroke(p);q.shadowColor='#fff';q.shadowBlur=10}
const carve=(ctx,color,w,dx,x0,y0)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';
RUNES[x0.r].split('|').forEach(s=>{ctx.beginPath();s.split(' ').forEach((p,i)=>{const [x,y]=p.split(',').map(Number);ctx[i?'lineTo':'moveTo'](x0.x+x*40+dx,y0+y*40+dx)});ctx.stroke()})};
for(let i=0;i<(n>3?4:0);i++){const at={x:50+i*88,r:Math.floor(R()*8)}, y=216;
carve(g,'rgba(255,255,255,.8)',11,3,at,y);carve(g,'#3a342d',11,0,at,y);carve(q,'#fff',5,0,at,y)}
return [c,e];
});
const stones=stoneCache.map(([c,e])=>{
const map=tex(c);map.colorSpace=T.SRGBColorSpace;
return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:1,emissive:0xff6a14,emissiveMap:tex(e),roughness:.92});
});
const geo=new T.BoxGeometry(1,1,1,20,20,20), P=geo.attributes.position;
for(let i=0;i<P.count;i++){
const v=[P.getX(i),P.getY(i),P.getZ(i)];
const edge=v.map(Math.abs).sort((a,b)=>b-a)[1];
const n=fbm(v[0]*6+9,v[1]*6+9,v[2]*6+9);
const k=1-n*.025-Math.max(0,edge-.465)*(.2+fbm(v[0]*11,v[1]*11,v[2]*11)*.9);
P.setXYZ(i,v[0]*k,v[1]*k,v[2]*k);
}
geo.computeVertexNormals();
const blocks=dark.map((_,i)=>{const m=new T.Mesh(geo,[0,1,2,3,4,5].map(f=>stones[f===4&&[0,1,6,7,11].includes(i)?4+i%4:i%4]));m.castShadow=m.receiveShadow=true;group.add(m);return m});

const floor=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.25}));
floor.rotation.x=-Math.PI/2; floor.position.y=-1.82; floor.receiveShadow=true; group.add(floor);
const hemi=new T.HemisphereLight(0xffffff,0x444444), sun=new T.DirectionalLight(0xffffff);
sun.position.set(-4,10,6); sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});
scene.add(hemi,sun);
renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.25;
const rimLight=new T.DirectionalLight(0xffa766,.35); rimLight.position.set(5,3,-8); scene.add(rimLight);
const glows=[[-.2,.3,2.1],[2,.3,.6],[-1.8,.3,1.2],[2.2,.3,-1.8]].map(p=>{const l=new T.PointLight(0xff8a22,0,5);l.position.set(p[0],p[1]-1.8,p[2]);group.add(l);return l});

let isDark=document.documentElement.classList.contains('dark'), mix=isDark?1:0, mx=0, my=0, burst=0;
const dc=document.createElement('canvas'); dc.width=dc.height=64;
const d=dc.getContext('2d'), rg=d.createRadialGradient(32,32,0,32,32,32);
rg.addColorStop(0,'rgba(255,255,255,1)'); rg.addColorStop(.35,'rgba(255,255,255,.5)'); rg.addColorStop(1,'rgba(255,255,255,0)');
d.fillStyle=rg; d.fillRect(0,0,64,64);
const dot=new T.CanvasTexture(dc);
const soft={map:dot,transparent:true,depthWrite:false,opacity:0};
const vs='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const fs=`uniform float t,a,seed;varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p*=2.03;k*=.5;}return s;}
void main(){
float q=fbm(vec2(v.x*3.+seed,v.y*2.-t*1.6));
float m=fbm(vec2(v.x*5.+q*1.5,v.y*4.-t*3.2+seed));
float x=(v.x-.5)*2.+(q-.5)*v.y*1.2;
float f=clamp((1.-abs(x)/(1.-v.y*.8))+(m-.5)*1.8-v.y*.55,0.,1.)*smoothstep(0.,.18,v.y);
vec3 c=mix(vec3(.6,.04,0.),vec3(1.,.42,0.),smoothstep(.1,.45,f));
c=mix(c,vec3(1.,.85,.25),smoothstep(.45,.75,f));
c=mix(c,vec3(1.,.98,.85),smoothstep(.78,1.,f));
gl_FragColor=vec4(c,smoothstep(.02,.45,f)*a);}`;
const fg=new T.PlaneGeometry(1,1).translate(0,.5,0);
const flames=[...glows,glows[0]].map((l,i)=>{const f=new T.Mesh(fg,new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{t:{value:0},a:{value:0},seed:{value:i*7.3}},transparent:true,depthWrite:false}));f.position.copy(l.position);f.position.y-=.3;f.rotation.y=Math.PI/4;group.add(f);return f});
const N=150, pos=new Float32Array(N*6), col=new Float32Array(N*6), heads=new Float32Array(N*3);
for(let i=0;i<N;i++)col.set([1,.85,.45,.9,.22,0],i*6);
const pg=new T.BufferGeometry(), hg=new T.BufferGeometry();
pg.setAttribute('position',new T.BufferAttribute(pos,3));
pg.setAttribute('color',new T.BufferAttribute(col,3));
hg.setAttribute('position',new T.BufferAttribute(heads,3));
const embers=new T.LineSegments(pg,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:0}));
const tips=new T.Points(hg,new T.PointsMaterial({...soft,color:0xffb347,size:5*renderer.getPixelRatio()}));
embers.frustumCulled=tips.frustumCulled=false; group.add(embers,tips);
const rnd=n=>{const x=Math.sin(n*91.7)*43758.5;return x-Math.floor(x)};
const spark=(i,a)=>{const g0=glows[i%4].position, life=.7+rnd(i+1)*1.3, s=a*life;
return [g0.x+(rnd(i+2)-.5)*(.8+s*1.8)+Math.sin(s*7+i)*.12*s,
g0.y+(2+rnd(i+3)*2.5)*s-.7*s*s,
g0.z+(rnd(i+4)-.5)*(.8+s*1.8)+Math.cos(s*9+i)*.12*s]};
const ray=new T.Raycaster(), ptr=new T.Vector2(9,9), el=renderer.domElement;
const aim=e=>{const r=el.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)};
const away=()=>ptr.set(9,9);
el.addEventListener('pointermove',aim); el.addEventListener('pointerdown',aim);
el.addEventListener('pointerleave',away); el.addEventListener('pointercancel',away);
const colDark=new T.Color(0x505359), colLight=new T.Color(0xe9e2d5);
const mo=new MutationObserver(()=>{isDark=document.documentElement.classList.contains('dark')});mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
const onWinMove=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};window.addEventListener('pointermove',onWinMove,{passive:true});
const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight,a=w/h,s=Math.max(4.4,5/a);
renderer.setSize(w,h);Object.assign(cam,{left:-s*a,right:s*a,top:s,bottom:-s});cam.updateProjectionMatrix()};resize();const ro=new ResizeObserver(resize);ro.observe(stage);
let visible=true;const io=new IntersectionObserver(en=>{visible=en[0].isIntersecting});io.observe(stage);

let lastBlend=null;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=T.MathUtils.lerp;
renderer.setAnimationLoop(time=>{
if(!visible||document.hidden)return;
const t=time/1000, goal=isDark?1:0;
mix=still?goal:mix+(goal-mix)*.045;
blocks.forEach((m,i)=>{
const k=T.MathUtils.smoothstep(mix*1.5-i/26,0,1);
const v=dark[i].map((n,j)=>lerp(n,light[i][j],k));
const float=still?0:Math.sin(t*1.2+i*1.7)*.05;
m.scale.set(v[3],v[4],v[5]);
m.position.set(v[0],v[1]+v[4]/2-1.8+float+Math.sin(k*Math.PI)*(.3+i%4*.2),v[2]);
});
stones.forEach((s,i)=>{s.color.lerpColors(colDark,colLight,mix);s.emissiveIntensity=.35+(still?0:.1*Math.sin(t*1.5+i*2))+burst*1.4});
hemi.intensity=lerp(.8,1.9,mix);
sun.intensity=lerp(2,1.7,mix);
let hit=null;
if(ptr.x>=-1&&ptr.x<=1&&ptr.y>=-1&&ptr.y<=1){ray.setFromCamera(ptr,cam);hit=ray.intersectObjects(blocks,false)[0]}
burst+=((hit?1:0)-burst)*.08;

const fire=still?1:1+.25*Math.sin(t*17)*Math.sin(t*7);
const inner=[[.4,.7,.9],[1.3,.6,.3],[-.8,.7,1],[1.3,1.8,-.7]], outer=[[-.2,.3,2.1],[2,.3,.6],[-1.8,.3,1.2],[2.2,.3,-1.8]];
glows.forEach((l,i)=>{
const [x,y,z]=outer[i].map((n,j)=>lerp(n,inner[i][j],mix));
l.position.set(x,y-1.8,z); flames[i].position.set(x,y-2.1,z);
l.intensity=lerp(9,1.5,mix)*(still?1:1+.15*Math.sin(t*2+i))*(1+burst*3*fire);
l.distance=5+burst*3;
});
const fireOn=burst>.01&&!still;
flames.forEach((f,i)=>{f.visible=fireOn&&i<4;if(!f.visible)return;const u=f.material.uniforms;u.t.value=t;u.a.value=burst*.8;f.scale.set(1.5,2.4*(.4+.6*burst),1)});
embers.visible=tips.visible=fireOn;
if(fireOn)for(let i=0;i<N;i++){
const a=(t/(.7+rnd(i+1)*1.3)+rnd(i))%1;
const on=Math.sin(t*23+i*5)>-.75;
const h=spark(i,a), tail=spark(i,Math.max(0,a-.05*(1-a*.6)));
pos.set([...h,...(on?tail:h)],i*6);
heads.set(on&&a<.8?h:[0,-50,0],i*3);
}
if(fireOn)pg.attributes.position.needsUpdate=hg.attributes.position.needsUpdate=true;
embers.material.opacity=tips.material.opacity=still?0:burst;
const blend=mix<.5?T.AdditiveBlending:T.NormalBlending;if(blend!==lastBlend){lastBlend=blend;[embers,tips,...flames].forEach(o=>o.material.blending=blend)}
if(!still){group.rotation.y+=(mx*.35-group.rotation.y)*.05;group.rotation.x+=(my*.08-group.rotation.x)*.05}
renderer.render(scene,cam);
});
return () => {
renderer.setAnimationLoop(null);
io.disconnect();ro.disconnect();mo.disconnect();
window.removeEventListener('pointermove',onWinMove);
el.removeEventListener('pointermove',aim);el.removeEventListener('pointerdown',aim);
el.removeEventListener('pointerleave',away);el.removeEventListener('pointercancel',away);
scene.traverse(o=>{o.geometry?.dispose?.();const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];ms.forEach(m=>{Object.values(m).forEach(v=>v?.isTexture&&v.dispose());m.dispose()})});
renderer.dispose();renderer.forceContextLoss?.();
stage.innerHTML="";
};
}catch(e){console.error('BLOCK3D',e)}
  }, []);
  return <div ref={ref} role="img" aria-label="Animated stone block sculpture" className="hero-3d" />;
}
