import * as THREE from 'three';
import {mat} from './voxel-textures.js';
export function createShip(scene,camera){
 const ship=new THREE.Group();scene.add(ship);const block=new THREE.BoxGeometry(1,1,1);
 function part(x,y,z,sx,sy,sz,material){const m=new THREE.Mesh(block,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);ship.add(m);return m}
 const hull=mat('metal'),dark=mat('dark'),glow=mat('ice',{emissive:0x12617c});
 part(0,0,0,2.1,1.1,5.4,hull);part(0,.15,-1.7,1.4,.85,2.5,glow);
 part(-2.2,-.12,.6,3.3,.25,1.7,dark);part(2.2,-.12,.6,3.3,.25,1.7,dark);
 part(-.7,-.5,2.7,.45,.45,.7,glow);part(.7,-.5,2.7,.45,.45,.7,glow);
 for(const s of [-1,1]){part(s*1.7,.25,-.4,.3,.3,.3,glow)}
 ship.add(camera);camera.position.set(0,4.2,11);camera.lookAt(0,0,-12);
 return ship;
}
