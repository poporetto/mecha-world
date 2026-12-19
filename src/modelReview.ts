import * as THREE from 'three';
import { installHdrMaterials } from './render/hdr';
import { MechaModel } from './entities/mecha';
import * as Monsters from './entities/monsters';
import { Revenant } from './entities/revenant';
import { Tank } from './entities/tank';
import { Ally } from './entities/ally';
import { Digger } from './entities/digger';
import { DroneManager } from './entities/drones';
import { PlaneManager } from './entities/planes';
import { DefenseWing } from './entities/defensePlanes';

const params = new URLSearchParams(location.search);
installHdrMaterials();
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x17283f);
scene.fog = new THREE.Fog(0x17283f, 26, 69);
// ?boss=Kaiju (any class exported from monsters.ts) reviews a boss instead
const bossName = params.get('boss');
const model = new MechaModel();
let target: THREE.Object3D = model.group;
let frameR = 23, frameY = 5.3;
const frameSize = new THREE.Vector3();
const frameCenter = new THREE.Vector3();
const unit = params.get('unit');
if (unit) {
  switch (unit) {
    case 'Tank': target = new Tank().group; break;
    case 'Ally': target = new Ally().group; break;
    case 'Digger': target = new Digger().group; break;
    case 'Fighter': target = new DefenseWing().group.children[0]; break;
    case 'Plane': target = new PlaneManager().planes[0].group; break;
    case 'Drone': {
      const drones = new DroneManager();
      drones.spawnAt(0,0,0);
      target = drones.group.children[0];
      break;
    }
  }
  target.visible = true;
  target.position.set(0,0,0);
  target.rotation.set(0,0,0);
  const bounds = new THREE.Box3().setFromObject(target);
  target.position.y = -bounds.min.y;
  bounds.translate(target.position);
  bounds.getSize(frameSize);
  bounds.getCenter(frameCenter);
  frameR = 0;
  frameY = frameCenter.y;
} else if (bossName) {
  const B = ({ ...Monsters, Revenant } as unknown as Record<string, new (x: number, z: number) => Monsters.Monster>)[bossName];
  const boss = new B(0, 0);
  boss.group.position.set(0, 0, 0);
  target = boss.group;
  const box = new THREE.Box3().setFromObject(boss.group);
  // parts that live beside the group in the scene (the serpent's body)
  // are laid out along a straight trail behind it, as the head leaves them
  let prev = new THREE.Vector3();
  boss.roots().slice(1).forEach((r, i) => {
    r.scale.setScalar(Monsters.MONSTER_SCALE);
    r.position.set(Math.sin((i + 1) * 0.55) * 4, 0, -(i + 1) * 4.05);
    r.lookAt(prev);
    prev = r.position.clone();
    scene.add(r);
    box.expandByObject(r);
  });
  box.getSize(frameSize);
  box.getCenter(frameCenter);
  frameR = 0; // fitted to the panel in render()
  frameY = frameCenter.y;
}
if (target === model.group) {
  if (params.has('upgrades')) {
    model.setAegisArmor(true);
    model.setCrimsonEdge(true);
  }
  // Settle into the actual gameplay stance for a title-art comparison.
  if (params.has('pose')) {
    for (let i = 0; i < 60; ++i) model.animate(i/60,0,true,1/60);
    model.saberBlade.visible = true;
  }
} else {
  const range = Math.max(frameSize.length(), 10);
  scene.fog = new THREE.Fog(0x17283f, range*3, range*6);
}
scene.add(target);
scene.add(new THREE.HemisphereLight(0xd9e8ff, 0x8791ab, 1.45));
const key = new THREE.DirectionalLight(0xfff0e0, 2.15); key.position.set(30, 54, 36); key.shadow.camera.left=-60; key.shadow.camera.right=60; key.shadow.camera.top=60; key.shadow.camera.bottom=-60; key.shadow.camera.far=200; key.shadow.mapSize.set(2048,2048); key.shadow.normalBias=0.06; key.shadow.bias=-0.0004; key.castShadow = !params.has('noshadow'); scene.add(key);
const rim = new THREE.DirectionalLight(0x86c8ff, 2.7);
rim.position.set(-16, 19, -22);
scene.add(rim);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshStandardMaterial({color:0x34435b,roughness:.8}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const camera = new THREE.PerspectiveCamera(31, 1, .1, 600);
const allViews = [0, Math.PI/4, Math.PI/2, Math.PI, Math.PI*1.25, -Math.PI/2];
// ?view=1 shows one of the six angles full-frame, ?zoom=2 moves in on it
const one = params.get('view');
if (one !== null) document.querySelector('.labels')?.remove();
const zoom = Number(params.get('zoom')) || 1;
// ?elev=0.6 raises the camera to look down on the model
const elev = Number(params.get('elev')) || 0.05;
const views = one === null ? allViews : [params.has('yaw')
  ? THREE.MathUtils.degToRad(Number(params.get('yaw')))
  : allViews[Number(one)] ?? 0];
if (!bossName) frameR /= zoom;
// ?at=0,26,10 looks at a world point (e.g. a boss's head) instead of the middle
const at = params.get('at')?.split(',').map(Number);
const look = new THREE.Vector3(frameCenter.x, frameY, frameCenter.z);
if (at && at.length === 3) look.set(at[0], at[1], at[2]);
function render(){
  const w=innerWidth,h=innerHeight;renderer.setSize(w,h,true);renderer.setScissorTest(true);
  const cw=views.length>1?w/3:w,ch=views.length>1?h/2:h;
  // a boss is framed so its whole bounds fit the panel from every angle
  let r=frameR;
  if(!r){const t=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),wide=Math.max(frameSize.x,frameSize.z);r=(Math.max(frameSize.y/2/t,wide/2/(t*cw/ch))*1.12+wide/2)/zoom;}
  views.forEach((a,i)=>{const frameR=r;const col=i%3,row=Math.floor(i/3);const x=col*cw,y=h-(row+1)*ch;renderer.setViewport(x,y,cw,ch);renderer.setScissor(x,y,cw,ch);camera.aspect=cw/ch;camera.updateProjectionMatrix();camera.position.set(look.x+Math.sin(a)*frameR,look.y+frameR*elev,look.z+Math.cos(a)*frameR);camera.lookAt(look);renderer.render(scene,camera);});
}addEventListener('resize',render);
if (params.has('saber')) {
  let last=performance.now(), t=0, restart=0, combo=0;
  const forcedStyle=Number(params.get('style'));
  if(Number.isFinite(forcedStyle)) combo=Math.max(0,Math.min(2,forcedStyle));
  const loop=(now:number)=>{const dt=Math.min(.04,(now-last)/1000);last=now;t+=dt;restart-=dt;if(restart<=0){model.startSwing(combo,combo>0);combo=(combo+1)%3;restart=.72;}model.animate(t,0,true,dt);render();requestAnimationFrame(loop);};
  requestAnimationFrame(loop);
} else render();
