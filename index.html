<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#050706">
<title>Aandhakkaram — 3D Horror</title>
<style>
  :root { --red:#a41420; --glass:rgba(8,10,12,.58); --line:rgba(235,235,235,.42); }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  html,body { margin:0; width:100%; height:100%; overflow:hidden; background:#020403; color:#fff; font-family:Arial, sans-serif; touch-action:none; }
  #game { position:fixed; inset:0; width:100%; height:100%; display:block; }
  #vignette { position:fixed; inset:0; pointer-events:none; background:radial-gradient(ellipse at center, transparent 35%,rgba(0,0,0,.42) 100%); }
  #top { position:fixed; left:3%; right:3%; top:2.5%; display:flex; justify-content:space-between; align-items:flex-start; pointer-events:none; }
  #logo { font-family:Georgia,serif; font-size:clamp(23px,4vw,44px); font-weight:bold; font-style:italic; letter-spacing:1px; color:#eee; text-shadow:2px 3px 0 #750b13,0 0 18px #9c111b; }
  #pause { pointer-events:auto; width:clamp(42px,6vw,62px); height:clamp(42px,6vw,62px); border:1px solid #9d3037; border-radius:50%; background:rgba(0,0,0,.62); color:#fff; font-size:22px; }
  #status { position:fixed; left:3%; bottom:4%; display:flex; align-items:center; gap:12px; pointer-events:none; }
  #heart { font-size:27px; color:#eee; text-shadow:0 0 10px #a41420; }
  #health { width:clamp(100px,24vw,310px); height:10px; border:1px solid #77212a; background:#18090b; transform:skewX(-18deg); overflow:hidden; }
  #healthFill { width:100%; height:100%; background:linear-gradient(90deg,#650812,#e01c2c); box-shadow:0 0 12px #c20e20; }
  #items { position:fixed; right:3%; bottom:4%; font-size:clamp(13px,2vw,19px); letter-spacing:2px; text-shadow:0 2px 6px #000; pointer-events:none; }
  .control { position:fixed; border:1.5px solid var(--line); border-radius:50%; background:radial-gradient(circle at 35% 28%,rgba(90,90,90,.34),rgba(0,0,0,.66) 68%); box-shadow:0 0 0 3px rgba(0,0,0,.2), inset 0 0 18px rgba(255,255,255,.06); touch-action:none; user-select:none; }
  .control.red { border-color:rgba(190,35,48,.9); box-shadow:0 0 14px rgba(156,13,27,.36), inset 0 0 16px rgba(255,255,255,.05); }
  #moveBase { width:clamp(118px,22vw,184px); height:clamp(118px,22vw,184px); left:5%; bottom:13%; }
  #lookBase { width:clamp(118px,22vw,184px); height:clamp(118px,22vw,184px); right:13%; bottom:13%; }
  .knob { position:absolute; width:42%; height:42%; left:29%; top:29%; border-radius:50%; border:1px solid rgba(255,255,255,.4); background:radial-gradient(circle at 35% 30%,#777, #242629 70%); box-shadow:0 2px 12px #000, inset 0 0 8px rgba(255,255,255,.18); }
  .arrow { position:absolute; color:#ddd; font-size:clamp(13px,2vw,20px); text-shadow:0 2px 4px #000; }
  .up{top:5%;left:47%}.down{bottom:5%;left:47%}.left{left:5%;top:44%}.right{right:5%;top:44%}
  .roundBtn { position:fixed; width:clamp(48px,7vw,68px); height:clamp(48px,7vw,68px); border-radius:50%; border:1.5px solid var(--line); background:rgba(0,0,0,.6); color:#fff; font-size:clamp(21px,3vw,29px); display:grid; place-items:center; box-shadow:0 0 12px rgba(0,0,0,.7); touch-action:none; }
  #sprint { left:5.7%; bottom:48%; }
  #vision { right:5.5%; bottom:48%; }
  #crouch { right:5.5%; bottom:28%; }
  #interact { right:5.5%; bottom:10%; }
  #hint { position:fixed; left:50%; bottom:5%; transform:translateX(-50%); padding:8px 13px; border:1px solid rgba(255,255,255,.2); border-radius:18px; background:rgba(0,0,0,.55); font-size:12px; color:#ddd; text-align:center; pointer-events:none; max-width:48%; }
  #startScreen,#pauseScreen { position:fixed; inset:0; z-index:10; display:flex; align-items:center; justify-content:center; background:radial-gradient(ellipse at center,rgba(22,22,20,.68),rgba(0,0,0,.96)); text-align:center; padding:24px; }
  .panel { width:min(540px,92vw); border:1px solid rgba(175,30,42,.55); background:rgba(4,6,5,.82); padding:28px 24px; box-shadow:0 0 45px rgba(120,0,10,.18); }
  .panel h1 { margin:0 0 8px; font:italic bold clamp(34px,7vw,60px) Georgia,serif; color:#eee; text-shadow:3px 3px #740b13; }
  .panel p { color:#c5c5c5; line-height:1.5; font-size:14px; }
  .mainBtn { margin-top:12px; border:1px solid #b52b38; color:#fff; background:linear-gradient(135deg,#650a13,#1a080b); padding:13px 30px; font-size:15px; letter-spacing:2px; }
  #pauseScreen { display:none; }
  #rotate { display:none; position:fixed; inset:0; z-index:20; background:#050706; color:#eee; align-items:center; justify-content:center; text-align:center; padding:30px; }
  @media (orientation:portrait) {
    #rotate { display:flex; }
    #startScreen,#pauseScreen { display:none !important; }
  }
</style>
</head>
<body>
<canvas id="game"></canvas><div id="vignette"></div>
<div id="top"><div id="logo">Aandhakkaram</div><button id="pause">Ⅱ</button></div>
<div id="status"><span id="heart">♥</span><div id="health"><div id="healthFill"></div></div></div>
<div id="items">▣ &nbsp;<span id="itemCount">0</span> / 5</div>
<div id="moveBase" class="control"><span class="arrow up">▲</span><span class="arrow down">▼</span><span class="arrow left">◀</span><span class="arrow right">▶</span><div class="knob" id="moveKnob"></div></div>
<div id="lookBase" class="control red"><span class="arrow up">▲</span><span class="arrow down">▼</span><span class="arrow left">◀</span><span class="arrow right">▶</span><div class="knob" id="lookKnob"></div></div>
<button id="sprint" class="roundBtn">➤</button>
<button id="vision" class="roundBtn">◉</button>
<button id="crouch" class="roundBtn">♟</button>
<button id="interact" class="roundBtn">✋</button>
<div id="hint">Explore the tharavadu. Find the 5 lost lamps.</div>

<div id="startScreen"><div class="panel"><h1>Aandhakkaram</h1><p>A Kerala tharavadu horror experience<br>Find five lost lamps and uncover the mystery.</p><p>Use the left joystick to move and the right joystick to look around.</p><button class="mainBtn" id="startBtn">ENTER THE THARAVADU</button></div></div>
<div id="pauseScreen"><div class="panel"><h1>Paused</h1><p>The night is waiting.</p><button class="mainBtn" id="resumeBtn">RESUME</button></div></div>
<div id="rotate">⟳<br><br>Please rotate your phone to landscape mode to play Aandhakkaram.</div>

<script type="module">
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas=document.querySelector('#game');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x030807);
scene.fog=new THREE.FogExp2(0x08100d,.027);
const camera=new THREE.PerspectiveCamera(67,innerWidth/innerHeight,.1,180);
camera.position.set(0,1.65,9);

const hemi=new THREE.HemisphereLight(0x70808a,0x15100a,1.0); scene.add(hemi);
const moon=new THREE.DirectionalLight(0x9ca9bd,1.2); moon.position.set(-8,14,5); moon.castShadow=true; moon.shadow.mapSize.set(1024,1024); scene.add(moon);
const warm=new THREE.PointLight(0xff9b42,35,17); warm.position.set(0,3.2,-8); scene.add(warm);
const redLight=new THREE.PointLight(0x9d0715,13,9); redLight.position.set(0,1.5,-13); scene.add(redLight);

const mat=(color,rough=.9,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const groundMat=mat(0x202522), laterite=mat(0x40372c), wood=mat(0x24160f), darkWood=mat(0x120d0a), roofMat=mat(0x29201a), plaster=mat(0x55483a), stone=mat(0x343a35), leaf=mat(0x12251a), gold=mat(0x9b642a,.5,.35);
function box(w,h,d,m,x,y,z,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o;}
function cylinder(rt,rb,h,m,x,y,z,seg=12){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
function roof(x,z,w,d,y){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(w,.22,d),roofMat);a.position.y=y;g.add(a);for(let i=-1;i<=1;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(w+.4,.12,.12),darkWood);r.position.set(0,y-.13,i*d/3);g.add(r);}g.position.set(x,0,z);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(g);return g;}

// Courtyard and stone path
box(100,.3,100,groundMat,0,-.25,0,false);
for(let i=0;i<9;i++) for(let j=0;j<7;j++){
 const tile=box(2.3,.035,2.3,mat(i%2?0x252b27:0x30332e),-9+i*2.3,-.07,-2-j*2.3,false);
}
for(let i=0;i<20;i++){const peb=cylinder(.08,.12,.05,stone,Math.random()*24-12,-.05,Math.random()*-25+2,6);peb.rotation.x=Math.PI/2;}

// Main Kerala tharavadu: raised plinth, walls, verandah, tiled roof
box(17,.9,10,laterite,0,.25,-13);
box(16,4.4,9,plaster,0,2.8,-13);
box(17,.35,10,darkWood,0,5.05,-13);
roof(0,-13,19,12,6.15);
box(18,.35,2,wood,0,1.25,-8.15);
for(let x=-7.5;x<=7.5;x+=2.5){
 cylinder(.16,.2,3.6,wood,x,3.05,-7.9,10);
}
for(let x of [-5.7,-2.8,2.8,5.7]){
 box(1.1,1.5,darkWood,x,2.7,-8.39);
 box(.72,1.15,0.08,mat(0x9b5827,.4),x,2.75,-8.43);
 const glow=new THREE.PointLight(0xffa34e,2.5,4);glow.position.set(x,2.8,-8.1);scene.add(glow);
}
box(2.1,2.7,darkWood,0,2.5,-8.42);
box(1.6,2.35,wood,0,2.45,-8.48);
box(.08,2.3,gold,.83,2.45,-8.55);
box(.08,2.3,gold,-.83,2.45,-8.55);
for(let i=0;i<5;i++) box(3.2,.22,1.2,stone,0,.2-i*.02,-6.2-i*.85);

// Verandah side wings and boundary wall
for(const s of [-1,1]){
 box(5,3.6,7,plaster,s*11,1.7,-13);
 roof(s*11,-13,6,8,3.65);
 box(.35,2.6,18,laterite,s*17,.8,-4);
}

// Well
cylinder(1.5,1.7,1.2,stone,-7,.55,1,24);
cylinder(1.12,1.3,.15,darkWood,-7,1.2,1,24);
cylinder(.88,.95,.08,mat(0x080e10,.2),-7,1.3,1,24);
const water=new THREE.Mesh(new THREE.CircleGeometry(.86,32),new THREE.MeshStandardMaterial({color:0x101f23,roughness:.15,metalness:.3}));water.rotation.x=-Math.PI/2;water.position.set(-7,1.32,1);scene.add(water);
box(.18,3, .18,wood,-8.7,2.1,1);
box(.18,3,.18,wood,-5.3,2.1,1);
box(3.8,.18,.18,wood,-7,3.55,1);
cylinder(.06,.06,2,wood,-7,2.7,1,8).rotation.z=Math.PI/2;

// Trees with trunks and leafy crowns
function tree(x,z,h){
 cylinder(.35,.55,h,wood,x,h/2-.1,z,9);
 for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35+Math.random()*.7,1),leaf);l.position.set(x+(Math.random()-.5)*2,h*.68+(Math.random()-.5)*1.8,z+(Math.random()-.5)*2);l.scale.set(1,1.15,1);l.castShadow=true;scene.add(l);}
}
tree(-13,-2,8);tree(14,-3,9);tree(-12,-18,10);tree(13,-20,11);tree(5,8,8);tree(-3,12,9);
for(let i=0;i<18;i++){const x=(Math.random()-.5)*35,z=(Math.random()-.5)*30; if(Math.abs(x)>9){const p=new THREE.Mesh(new THREE.ConeGeometry(.5,1.8,5),leaf);p.position.set(x,.8,z);p.castShadow=true;scene.add(p);}}

// Hanging oil lamps
function lamp(x,y,z){
 cylinder(.035,.035,.7,darkWood,x,y+.45,z,8);
 const bowl=new THREE.Mesh(new THREE.ConeGeometry(.35,.22,12),gold);bowl.position.set(x,y,z);bowl.rotation.x=Math.PI;scene.add(bowl);
 const flame=new THREE.Mesh(new THREE.SphereGeometry(.12,10,10),new THREE.MeshBasicMaterial({color:0xffa13b}));flame.scale.set(.7,1.7,.7);flame.position.set(x,y+.2,z);scene.add(flame);
 const light=new THREE.PointLight(0xff8a32,5,8);light.position.set(x,y+.4,z);scene.add(light);
}
lamp(-5,4.5,-7.5);lamp(7,4.2,-7.5);lamp(0,5.2,-3);

// Kolam pattern in the front courtyard
const kolamMat=new THREE.MeshBasicMaterial({color:0xb9b7aa});
for(let r=0;r<4;r++){
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.05+r*.28,1.08+r*.28,64),kolamMat);ring.rotation.x=-Math.PI/2;ring.position.set(1,.012+r*.0001,-.2);scene.add(ring);
}
for(let i=0;i<8;i++){const a=i*Math.PI/4;const dot=new THREE.Mesh(new THREE.CircleGeometry(.07,10),kolamMat);dot.rotation.x=-Math.PI/2;dot.position.set(1+Math.cos(a)*1.65,.02,-.2+Math.sin(a)*1.65);scene.add(dot);}

// Five collectible lamps
const collectibles=[];
for(let i=0;i<5;i++){
 const x=[-11,9,-4,5,0][i], z=[-2,-17,-22,3,-5][i];
 const group=new THREE.Group();group.position.set(x,.7,z);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.15,.25,.38,10),gold);group.add(body);
 const flame=new THREE.Mesh(new THREE.SphereGeometry(.11,10,10),new THREE.MeshBasicMaterial({color:0xffb34f}));flame.position.y=.28;group.add(flame);
 const glow=new THREE.PointLight(0xff9a36,1.8,4);glow.position.y=.4;group.add(glow);
 scene.add(group);collectibles.push(group);
}

// A distant shadow apparition: stylized, non-graphic ghost silhouette
const ghost=new THREE.Group();
const ghostMat=new THREE.MeshStandardMaterial({color:0x070a09,roughness:1});
const robe=new THREE.Mesh(new THREE.ConeGeometry(.72,2.4,9),ghostMat);robe.position.y=1.2;ghost.add(robe);
const head=new THREE.Mesh(new THREE.SphereGeometry(.38,12,12),ghostMat);head.position.y=2.55;ghost.add(head);
const eyeMat=new THREE.MeshBasicMaterial({color:0x9f111b});
for(const x of [-.14,.14]){const e=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),eyeMat);e.position.set(x,2.58,.34);ghost.add(e);}
ghost.position.set(4,0,-19);scene.add(ghost);

// Rain-like atmosphere particles
const rainCount=500, rainGeo=new THREE.BufferGeometry(), rainPos=new Float32Array(rainCount*3);
for(let i=0;i<rainCount;i++){rainPos[i*3]=(Math.random()-.5)*45;rainPos[i*3+1]=Math.random()*18;rainPos[i*3+2]=(Math.random()-.5)*45;}
rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0x9aa6a3,size:.035,transparent:true,opacity:.32}));scene.add(rain);

// Player and controls
const player={x:0,z:8,yaw:0,pitch:0,speed:4.1,crouch:false,sprint:false,health:100};
let started=false,paused=false,items=0,flashlight=false,lastTime=0,ghostTimer=0;
const move={x:0,y:0},look={x:0,y:0};
function bindStick(baseId,knobId,state){
 const base=document.getElementById(baseId),knob=document.getElementById(knobId);let active=null,rect=null;
 function set(e){const dx=e.clientX-rect.left-rect.width/2,dy=e.clientY-rect.top-rect.height/2,max=rect.width*.34,len=Math.hypot(dx,dy),scale=Math.min(1,max/(len||1));state.x=dx*scale/max;state.y=dy*scale/max;knob.style.transform=`translate(${state.x*max}px,${state.y*max}px)`;}
 base.addEventListener('pointerdown',e=>{e.preventDefault();active=e.pointerId;rect=base.getBoundingClientRect();base.setPointerCapture(active);set(e);});
 base.addEventListener('pointermove',e=>{if(e.pointerId===active)set(e);});
 function end(e){if(e.pointerId!==active)return;active=null;state.x=state.y=0;knob.style.transform='translate(0,0)';}
 base.addEventListener('pointerup',end);base.addEventListener('pointercancel',end);
}
bindStick('moveBase','moveKnob',move);bindStick('lookBase','lookKnob',look);
document.querySelector('#sprint').addEventListener('pointerdown',e=>{e.preventDefault();player.sprint=true;});
['pointerup','pointercancel','pointerleave'].forEach(ev=>document.querySelector('#sprint').addEventListener(ev,()=>player.sprint=false));
document.querySelector('#crouch').addEventListener('pointerdown',()=>player.crouch=!player.crouch);
document.querySelector('#vision').addEventListener('pointerdown',()=>{flashlight=!flashlight;document.querySelector('#vision').style.borderColor=flashlight?'#e1b45b':'rgba(255,255,255,.42)';});
const torch=new THREE.SpotLight(0xd8e3d4,0,28,Math.PI/7,.45,1.3);scene.add(torch);scene.add(torch.target);
document.querySelector('#interact').addEventListener('pointerdown',()=>{
 let nearest=-1,dist=2.3;
 collectibles.forEach((o,i)=>{if(!o.visible)return;const d=Math.hypot(o.position.x-player.x,o.position.z-player.z);if(d<dist){dist=d;nearest=i;}});
 if(nearest>=0){collectibles[nearest].visible=false;items++;document.querySelector('#itemCount').textContent=items;document.querySelector('#hint').textContent=items===5?'All five lamps found. The tharavadu remembers.':'A lost lamp has been found.';}
 else document.querySelector('#hint').textContent='Nothing close enough to interact with.';
});
function pause(v){paused=v;document.querySelector('#pauseScreen').style.display=v?'flex':'none';}
document.querySelector('#pause').onclick=()=>pause(true);
document.querySelector('#resumeBtn').onclick=()=>pause(false);
document.querySelector('#startBtn').onclick=async()=>{
 try{if(screen.orientation?.lock)await screen.orientation.lock('landscape');}catch(e){}
 document.querySelector('#startScreen').style.display='none';started=true;
};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});

const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;
 if(started&&!paused){
   player.yaw-=look.x*dt*2.3;
   player.pitch=THREE.MathUtils.clamp(player.pitch+look.y*dt*1.6,-.45,.45);
   const forward=move.y,side=move.x;
   const speed=player.crouch?1.8:(player.sprint?6.4:player.speed);
   player.x+=(-Math.sin(player.yaw)*forward+Math.cos(player.yaw)*side)*speed*dt;
   player.z+=(-Math.cos(player.yaw)*forward-Math.sin(player.yaw)*side)*speed*dt;
   player.x=THREE.MathUtils.clamp(player.x,-15.5,15.5);player.z=THREE.MathUtils.clamp(player.z,-24,15);
   camera.position.set(player.x,player.crouch?1.05:1.65,player.z);
   camera.rotation.order='YXZ';camera.rotation.y=player.yaw;camera.rotation.x=player.pitch;
   torch.position.copy(camera.position);torch.position.y-=.12;
   const dir=new THREE.Vector3(0,0,-1).applyEuler(camera.rotation);
   torch.target.position.copy(camera.position).add(dir.multiplyScalar(8));torch.intensity=flashlight?3.2:0;
   collectibles.forEach((o,i)=>{if(o.visible){o.position.y=.7+Math.sin(t*2+i)*.12;o.rotation.y=t*.55;}});
   ghostTimer+=dt;
   const d=Math.hypot(ghost.position.x-player.x,ghost.position.z-player.z);
   if(d<15){const dx=player.x-ghost.position.x,dz=player.z-ghost.position.z;ghost.position.x+=dx*.018;ghost.position.z+=dz*.018;ghost.lookAt(player.x,1,player.z);}
   else {ghost.position.x=4+Math.sin(t*.22)*2;ghost.position.z=-19+Math.cos(t*.2)*1.5;}
   ghost.position.y=.05+Math.sin(t*1.3)*.12;
   // Ambient lamp flicker
   warm.intensity=32+Math.sin(t*7)*2+Math.sin(t*13)*1.2;
   const pos=rain.geometry.attributes.position;
   for(let i=0;i<rainCount;i++){pos.array[i*3+1]-=dt*9;if(pos.array[i*3+1]<0)pos.array[i*3+1]=18;}
   pos.needsUpdate=true;
 }
 renderer.render(scene,camera);
}
animate();
</script>
</body>
</html>
