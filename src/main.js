import * as THREE from 'three';
import {createWorld} from './world.js';
import {createShip} from './ship.js';
import {createControls} from './controls.js';
import {createSystems} from './systems.js';
const mount=document.querySelector('#game'),scene=new THREE.Scene();scene.background=new THREE.Color(0x050b12);scene.fog=new THREE.FogExp2(0x050b12,.0003);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,9000);
const renderer=new THREE.WebGLRenderer({antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;mount.append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xb7e9ff,0x26303b,1.5));const sun=new THREE.DirectionalLight(0xffe6c1,2.4);sun.position.set(400,500,200);scene.add(sun);
const world=createWorld(scene),ship=createShip(scene,camera),controls=createControls(renderer,ship),systems=createSystems(scene,world);
const hud={speed:document.querySelector('#speed'),cores:document.querySelector('#cores'),sector:document.querySelector('#sector'),shield:document.querySelector('#shield')};let shield=false,collected=0;
addEventListener('keydown',e=>{if(e.code==='KeyB'){shield=!shield;hud.shield.textContent=shield?'АКТИВЕН':'ВЫКЛ'}});
function nearestPlanet(){let best=null,dist=Infinity;for(const p of world.planets){const d=ship.position.distanceTo(p.group.position);if(d<dist){dist=d;best=p}}return best&&dist<best.r+65?best:null}
const timer=new THREE.Clock();function frame(){requestAnimationFrame(frame);const dt=Math.min(timer.getDelta(),.04);const state=controls.update(dt);systems.update(dt,ship);hud.speed.textContent=Math.round(state.speed);hud.cores.textContent=(12-systems.cores.length)+' / 12';const p=nearestPlanet();hud.sector.textContent=p?p.name:'ОРБИТА-01';if(state.speed>0){for(const planet of world.planets){const delta=planet.group.position.clone().sub(ship.position),d=delta.length();if(d>planet.r+3&&d<500)controls.velocity.addScaledVector(delta.normalize(),planet.r*planet.r*.9/(d*d)*dt)}}renderer.render(scene,camera)}
frame();addEventListener('resize',()=>{camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)});
