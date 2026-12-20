import * as THREE from 'three';
import {mat} from './voxel-textures.js';
export function createWorld(scene){
 const group=new THREE.Group();scene.add(group);
 const stars=new THREE.BufferGeometry(),p=new Float32Array(4200*3);for(let i=0;i<4200;i++){p[i*3]=(Math.random()-.5)*7000;p[i*3+1]=(Math.random()-.5)*3500;p[i*3+2]=(Math.random()-.5)*7000}stars.setAttribute('position',new THREE.BufferAttribute(p,3));scene.add(new THREE.Points(stars,new THREE.PointsMaterial({color:0xc9eaff,size:2})));
 const station=new THREE.Group();station.position.set(-95,25,-210);group.add(station);
 const block=new THREE.BoxGeometry(1,1,1);function cube(parent,x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(block,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o}
 for(let i=0;i<24;i++){const a=i*Math.PI/12;const x=Math.cos(a)*25,z=Math.sin(a)*25;cube(station,x,0,z,5,3,5,mat(i%3?'metal':'dark'));cube(station,x*1.12,3,z*1.12,1,1,1,mat('ice',{emissive:0x15536a}))}
 cube(station,0,0,0,13,9,13,mat('metal'));cube(station,0,6,0,5,3,5,mat('ice',{emissive:0x16465b}));
 const planets=[
  makePlanet(scene,'ЭОС',new THREE.Vector3(0,-95,-510),72,'grass'),
  makePlanet(scene,'КРИО',new THREE.Vector3(370,65,-1050),105,'ice'),
  makePlanet(scene,'АРИДА',new THREE.Vector3(-560,-130,-1850),145,'sand')
 ];
 return {station,planets};
}
function makePlanet(scene,name,pos,r,type){
 const g=new THREE.Group();g.position.copy(pos);scene.add(g);const geometry=new THREE.SphereGeometry(r,28,20);const mesh=new THREE.Mesh(geometry,mat(type));g.add(mesh);
 const vox=new THREE.Group();const count=type==='grass'?75:100;for(let i=0;i<count;i++){const y=1-2*(i+.5)/count,a=Math.PI*(1+Math.sqrt(5))*i,rr=Math.sqrt(1-y*y),v=new THREE.Vector3(Math.cos(a)*rr,y,Math.sin(a)*rr);const b=new THREE.Mesh(new THREE.BoxGeometry(3.2,3.2,3.2),mat(type));b.position.copy(v.multiplyScalar(r*.99));vox.add(b)}g.add(vox);
 const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(r*1.035,24,16),new THREE.MeshBasicMaterial({color:type==='ice'?0x62cfff:type==='sand'?0xffbd76:0x52e6a1,transparent:true,opacity:.08,side:THREE.BackSide}));g.add(atmosphere);
 return {name,group:g,r,type};
}
