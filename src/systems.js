import * as THREE from 'three';
export function createSystems(scene,world){
 const cores=[];for(let i=0;i<12;i++){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(3,3,3),new THREE.MeshStandardMaterial({color:0x63f5ff,emissive:0x147b91,emissiveIntensity:1.7}));g.add(m);g.position.set((Math.random()-.5)*500,(Math.random()-.5)*260,-280-Math.random()*1500);scene.add(g);cores.push(g)}
 const drones=[];for(let i=0;i<4;i++){const d=new THREE.Group();const core=new THREE.Mesh(new THREE.BoxGeometry(5,3,5),new THREE.MeshStandardMaterial({color:0x9d5bdb,emissive:0x351052}));d.add(core);d.position.set((Math.random()-.5)*360,Math.random()*120,-550-Math.random()*900);scene.add(d);drones.push(d)}
 return {cores,drones,update(dt,ship){for(const c of cores){c.rotation.x+=dt;c.rotation.y+=dt*1.5}for(let i=cores.length-1;i>=0;i--)if(cores[i].position.distanceTo(ship.position)<10){scene.remove(cores[i]);cores.splice(i,1)}for(let i=0;i<drones.length;i++){const d=drones[i];d.position.x+=Math.sin(performance.now()*.0005+i)*dt*7;d.position.y+=Math.cos(performance.now()*.0007+i)*dt*4;d.lookAt(ship.position)}}};
}
