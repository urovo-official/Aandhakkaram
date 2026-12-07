<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>ANDHAKAARAM — Nalukettu</title>
<style>
  html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#050706;color:#eee;font-family:system-ui,Arial}
  #game{display:block;width:100%;height:100%;touch-action:none}
  #hud{position:fixed;inset:0;pointer-events:none}
  #title{position:absolute;top:12px;left:14px;font-size:13px;letter-spacing:3px;color:#d6c7a1;text-shadow:0 2px 8px #000}
  #hint{position:absolute;top:38px;left:14px;font-size:11px;color:#c3c0b5}
  #cross{position:absolute;left:50%;top:50%;width:5px;height:5px;border:1px solid #d8d2bd;border-radius:50%;transform:translate(-50%,-50%);opacity:.7}
  #joy{position:absolute;left:22px;bottom:26px;width:118px;height:118px;border:1px solid #b7aa83aa;border-radius:50%;background:#17181188;pointer-events:auto;touch-action:none}
  #nub{position:absolute;left:37px;top:37px;width:44px;height:44px;border-radius:50%;background:#b9a77b99;border:1px solid #e0d1a7}
  #look{position:absolute;right:0;bottom:0;width:54%;height:58%;pointer-events:auto;touch-action:none}
  .btn{position:absolute;right:22px;bottom:30px;width:66px;height:66px;border-radius:50%;border:1px solid #d6c7a1;background:#171811bb;color:#f5e8c7;pointer-events:auto;font-weight:700}
  #run{right:100px;bottom:43px;width:54px;height:54px;font-size:11px}
  #interact{right:24px;bottom:112px;width:58px;height:58px;font-size:10px}
  #msg{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);font-size:11px;color:#d9d1bd;text-align:center;text-shadow:0 2px 6px #000}
  #start{position:fixed;inset:0;background:linear-gradient(#050706dd,#050706f2);display:flex;align-items:center;justify-content:center;text-align:center;padding:24px}
  #panel{max-width:420px}
  h1{letter-spacing:7px;color:#e2d1a7;font-size:clamp(24px,7vw,38px);margin:0 0 8px}
  #panel p{color:#c8c2b2;font-size:13px;line-height:1.6}
  #play{border:1px solid #cbb887;background:#211f17;color:#f3e5c1;padding:13px 28px;letter-spacing:3px;margin-top:10px}
  @media (hover:hover) and (pointer:fine){#joy,#look,.btn{display:none} #hint:after{content:"  WASD move • Mouse look • Shift run"}}
</style>
</head>
<body>
<canvas id="game"></canvas>
<div id="hud">
  <div id="title">ANDHAKAARAM</div>
  <div id="hint">KERALA NALUKETTU • EXPLORATION BUILD</div>
  <div id="cross"></div>
  <div id="joy"><div id="nub"></div></div>
  <div id="look"></div>
  <button class="btn" id="run">RUN</button>
  <button class="btn" id="interact">LOOK</button>
  <div id="msg">Explore the old tharavadu. No monsters… yet.</div>
</div>
<div id="start"><div id="panel">
  <h1>ANDHAKAARAM</h1>
  <p>THE HAUNTED NALUKETTU<br>Walk through the old Kerala tharavadu and discover its courtyard and pond.</p>
  <p>Mobile: left joystick to move, drag the right side to look.<br>Desktop: WASD + mouse, Shift to run.</p>
  <button id="play">ENTER THARAVADU</button>
</div></div>
<script type="module">
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas=document.querySelector('#game');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x080d12);
scene.fog=new THREE.FogExp2(0x080d12,0.012);
const camera=new THREE.PerspectiveCamera(74,innerWidth/innerHeight,.1,220);
camera.position.set(0,1.65,2);
const hemi=new THREE.HemisphereLight(0x8290a5,0x21190f,1.1);scene.add(hemi);
const moon=new THREE.DirectionalLight(0x9aaccb,2.0);moon.position.set(-18,28,12);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);scene.add(moon);
const warm=new THREE.PointLight(0xffb65c,16,18);warm.position.set(0,3,0);scene.add(warm);

const mats={
 wall:new THREE.MeshStandardMaterial({color:0x554638,roughness:.95}),
 plaster:new THREE.MeshStandardMaterial({color:0x78664e,roughness:1}),
 wood:new THREE.MeshStandardMaterial({color:0x29180e,roughness:.72}),
 wood2:new THREE.MeshStandardMaterial({color:0x49301b,roughness:.8}),
 stone:new THREE.MeshStandardMaterial({color:0x393b36,roughness:1}),
 tile:new THREE.MeshStandardMaterial({color:0x38251d,roughness:.9}),
 water:new THREE.MeshStandardMaterial({color:0x071b20,roughness:.2,metalness:.25}),
 grass:new THREE.MeshStandardMaterial({color:0x17251a,roughness:1})
};
function box(name,x,y,z,sx,sy,sz,mat,shadow=true){
 const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);m.name=name;m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;scene.add(m);return m;
}
function roofSlab(x,y,z,sx,sz,rot){
 const m=box('Terracotta roof',x,y,z,sx,.32,sz,mats.tile);
 m.rotation.z=rot;return m;
}
// Ground and grounds
box('Ground',0,-.35,5,100,.5,110,mats.grass,false);
// House footprint: 24 x 20, courtyard open in centre
// Ground floor slab sections around open courtyard
box('North wing floor',0,0,7.5,24,.35,5,mats.stone);
box('South wing floor',0,0,-7.5,24,.35,5,mats.stone);
box('East wing floor',9,0,0,6,.35,10,mats.stone);
box('West wing floor',-9,0,0,6,.35,10,mats.stone);
// Upper floor gallery slabs
box('Upper north gallery',0,4.15,7.5,24,.3,5,mats.wood2);
box('Upper south gallery',0,4.15,-7.5,24,.3,5,mats.wood2);
box('Upper east gallery',9,4.15,0,6,.3,10,mats.wood2);
box('Upper west gallery',-9,4.15,0,6,.3,10,mats.wood2);
// outer walls split to leave door openings
function wallRun(x,z,len,axis,y=2.05,h=4.1){
 if(axis==='x')box('Laterite wall',x,y,z,len,h,.42,mats.wall);
 else box('Laterite wall',x,y,z,.42,h,len,mats.wall);
}
wallRun(0,10,24,'x');wallRun(0,-10,24,'x');
wallRun(-12,0,20,'z');wallRun(12,0,20,'z');
// Internal partitions form multiple rooms while preserving passages
[-4,4].forEach(z=>{box('Room partition',-9,2,z,6,.0+4,.3,mats.plaster);box('Room partition',9,2,z,6,4,.3,mats.plaster)});
[-4,4].forEach(x=>{box('Room partition',x,2,-7.5,.3,4,5,mats.plaster);box('Room partition',x,2,7.5,.3,4,5,mats.plaster)});
// upper storey outer and room walls
[10,-10].forEach(z=>box('Upper wall',0,6.2,z,24,4.1,.42,mats.wall));
[-12,12].forEach(x=>box('Upper wall',x,6.2,0,.42,4.1,20,mats.wall));
[-4,4].forEach(z=>{box('Upper room wall',-9,6.2,z,6,4,.3,mats.plaster);box('Upper room wall',9,6.2,z,6,4,.3,mats.plaster)});
[-4,4].forEach(x=>{box('Upper room wall',x,6.2,-7.5,.3,4,5,mats.plaster);box('Upper room wall',x,6.2,7.5,.3,4,5,mats.plaster)});
// Courtyard stone edging and central tulsi platform
box('Nadumuttam stone',0,.04,0,7.7,.12,7.7,mats.stone);
box('Tulsi platform',0,.38,0,1.1,.65,1.1,mats.stone);
// Pillars around courtyard and verandah
for(const y of [2.05,6.25]){
 for(const x of [-10,-6,6,10])for(const z of [-8,-4,4,8]){
  const p=box('Carved wooden pillar',x,y,z,.38,4.1,.38,mats.wood);
  // simple carved capital
  box('Pillar capital',x,y+1.85,z,.62,.22,.62,mats.wood2);
 }
}
// wooden beams
for(const y of [4.05,8.25]){
 box('North timber beam',0,y,8,24,.3,.35,mats.wood);
 box('South timber beam',0,y,-8,24,.3,.35,mats.wood);
 box('East timber beam',9,y,0,.35,.3,20,mats.wood);
 box('West timber beam',-9,y,0,.35,.3,20,mats.wood);
}
// Sloping tiled roof as four broad wings, pitched inward
roofSlab(0,9.3,8.7,25,5.5,-.22);
roofSlab(0,9.3,-8.7,25,5.5,.22);
roofSlab(10.7,9.3,0,5.5,19,.22);
roofSlab(-10.7,9.3,0,5.5,19,-.22);
box('Ridge beam',0,10.25,0,2, .35,20,mats.wood);
// stairs along west side
for(let i=0;i<13;i++)box('Wooden stair',-10+i*.48,.18+i*.31,-2+i*.45,1.5,.35,.85,mats.wood2);
// door frames and doors
function door(x,y,z,rot=0){
 const d=box('Old wooden door',x,y,z,1.35,2.6,.18,mats.wood);
 d.rotation.y=rot;
 box('Door lintel',x,y+1.38,z,1.6,.18,.3,mats.wood2);
}
door(-8,1.35,9.72);door(8,1.35,-9.72);door(11.72,1.35,0,Math.PI/2);
// windows with dark openings / wood bars
for(const x of [-8,0,8]){
 box('Window sill',x,2.2,9.72,2,.15,.35,mats.wood2);
 for(const dx of [-.7,0,.7])box('Window bar',x+dx,2.8,9.72,.09,1.2,.12,mats.wood);
}
// Haunted pond outside
box('Pond stone basin',0,-.08,27,20,.5,15,mats.stone);
box('Still dark water',0,.19,27,18,.12,13,mats.water,false);
for(let i=0;i<8;i++){
 const step=box('Stone bathing step',0,.02+i*.08,19.5+i*.65,17-i*.35,.22,.65,mats.stone);
}
// stone lamp
const lamp= new THREE.PointLight(0xffa84c,7,9);lamp.position.set(-8,1,20);scene.add(lamp);
box('Lamp base',-8,.45,20,.65,.9,.65,mats.stone);
const flame=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),new THREE.MeshBasicMaterial({color:0xffb54d}));flame.position.set(-8,1.05,20);scene.add(flame);
// trees as simple silhouettes
function tree(x,z){
 const trunk= new THREE.Mesh(new THREE.CylinderGeometry(.25,.42,6,7),mats.wood);trunk.position.set(x,3,z);trunk.castShadow=true;scene.add(trunk);
 for(let i=0;i<5;i++){
  const leaf=new THREE.Mesh(new THREE.SphereGeometry(2.1-i*.18,8,6),mats.grass);
  leaf.position.set(x+(Math.random()-.5)*2,6.2+i*.35,z+(Math.random()-.5)*2);leaf.scale.y=.55;scene.add(leaf);
 }
}
tree(-15,18);tree(16,22);tree(-18,-12);tree(19,-8);
// floating moon
const moonBall=new THREE.Mesh(new THREE.SphereGeometry(2,16,12),new THREE.MeshBasicMaterial({color:0xc4cbd5}));
moonBall.position.set(-35,32,-45);scene.add(moonBall);

// player + collision approximation
const player={x:0,z:2,yaw:0,pitch:0};
camera.position.set(player.x,1.65,player.z);
const keys={};
addEventListener('keydown',e=>keys[e.code]=true);
addEventListener('keyup',e=>keys[e.code]=false);
let joyX=0,joyY=0,running=false;
const joy=document.querySelector('#joy'),nub=document.querySelector('#nub');
let joyActive=false;
joy.addEventListener('pointerdown',e=>{joyActive=true;joy.setPointerCapture(e.pointerId);moveJoy(e)});
joy.addEventListener('pointermove',e=>{if(joyActive)moveJoy(e)});
function moveJoy(e){
 const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let dx=e.clientX-cx,dy=e.clientY-cy,L=Math.hypot(dx,dy),max=39;
 if(L>max){dx=dx/L*max;dy=dy/L*max}
 joyX=dx/max;joyY=dy/max;nub.style.transform=`translate(${dx}px,${dy}px)`;
}
function releaseJoy(){joyActive=false;joyX=joyY=0;nub.style.transform=''}
joy.addEventListener('pointerup',releaseJoy);joy.addEventListener('pointercancel',releaseJoy);
let lookActive=false,lastX=0,lastY=0;
const look=document.querySelector('#look');
look.addEventListener('pointerdown',e=>{lookActive=true;lastX=e.clientX;lastY=e.clientY;look.setPointerCapture(e.pointerId)});
look.addEventListener('pointermove',e=>{
 if(!lookActive)return;
 const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;
 player.yaw-=dx*.004;player.pitch=Math.max(-1.15,Math.min(1.15,player.pitch-dy*.003));
});
look.addEventListener('pointerup',()=>lookActive=false);
look.addEventListener('pointercancel',()=>lookActive=false);
document.querySelector('#run').addEventListener('pointerdown',()=>running=true);
['pointerup','pointercancel','pointerleave'].forEach(ev=>document.querySelector('#run').addEventListener(ev,()=>running=false));
document.querySelector('#interact').addEventListener('click',()=>{
 document.querySelector('#msg').textContent='The old tharavadu is silent. Explore the rooms and pond.';
});
document.querySelector('#play').addEventListener('click',()=>{
 document.querySelector('#start').style.display='none';
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)canvas.requestPointerLock?.();
});
addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas){
  player.yaw-=e.movementX*.0025;
  player.pitch=Math.max(-1.15,Math.min(1.15,player.pitch-e.movementY*.002));
 }
});
function blocked(x,z){
 // outer footprint walls
 if(x>11.35||x< -11.35||z>9.35||z< -9.35)return true;
 // courtyard edges open; keep player inside house footprint
 return false;
}
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04);
 let f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-joyY;
 let s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joyX;
 const mag=Math.hypot(f,s);if(mag>1){f/=mag;s/=mag}
 const speed=(running||keys.ShiftLeft?5.2:2.8)*dt;
 const dx=(Math.sin(player.yaw)*f+Math.cos(player.yaw)*s)*speed;
 const dz=(Math.cos(player.yaw)*f-Math.sin(player.yaw)*s)*speed;
 const nx=player.x+dx,nz=player.z+dz;
 if(!blocked(nx,player.z))player.x=nx;
 if(!blocked(player.x,nz))player.z=nz;
 camera.position.set(player.x,1.65,player.z);
 camera.rotation.order='YXZ';camera.rotation.y=player.yaw;camera.rotation.x=player.pitch;
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);
});
</script>
</body>
  </html>
