import * as THREE from 'three';
export function createControls(renderer,ship){
 const keys=new Set();let yaw=0,pitch=0,locked=false,velocity=new THREE.Vector3();const forward=new THREE.Vector3(),right=new THREE.Vector3();
 addEventListener('keydown',e=>keys.add(e.code));addEventListener('keyup',e=>keys.delete(e.code));
 renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock());
 document.addEventListener('pointerlockchange',()=>locked=document.pointerLockElement===renderer.domElement);
 document.addEventListener('mousemove',e=>{if(locked){yaw-=e.movementX*.002;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0017,-1.2,1.2)}});
 return {update(dt,boost=false){ship.rotation.order='YXZ';ship.rotation.y=yaw;ship.rotation.x=pitch;forward.set(0,0,-1).applyEuler(ship.rotation);right.set(1,0,0).applyEuler(ship.rotation);const a=new THREE.Vector3();if(keys.has('KeyW'))a.add(forward);if(keys.has('KeyS'))a.sub(forward);if(keys.has('KeyA'))a.sub(right);if(keys.has('KeyD'))a.add(right);if(keys.has('Space'))a.y+=1;if(keys.has('ControlLeft')||keys.has('ControlRight'))a.y-=1;const fast=keys.has('ShiftLeft')||keys.has('ShiftRight');if(a.lengthSq())velocity.addScaledVector(a.normalize(),(fast?90:42)*dt);else velocity.multiplyScalar(Math.pow(.985,dt*60));const max=fast?145:72;if(velocity.length()>max)velocity.setLength(max);ship.position.addScaledVector(velocity,dt);return {speed:velocity.length(),boost:fast,forward:forward.clone()};},keys,velocity};
}
