import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth,window.innerHeight);

document.body.appendChild(renderer.domElement);

const controls = new PointerLockControls(camera,document.body);

document.body.onclick=()=>{
controls.lock();
};

scene.add(controls.getObject());

const light=new THREE.DirectionalLight(0xffffff,2);

light.position.set(30,50,20);

scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff,.5));

const blockGeo=new THREE.BoxGeometry(1,1,1);

const grassMat=new THREE.MeshLambertMaterial({
color:0x44aa44
});

for(let x=-20;x<20;x++){

for(let z=-20;z<20;z++){

const h=Math.floor(
Math.sin(x*.3)*2+
Math.cos(z*.3)*2+5
);

for(let y=0;y<h;y++){

const cube=new THREE.Mesh(blockGeo,grassMat);

cube.position.set(x,y,z);

scene.add(cube);

}

}

}

camera.position.set(0,12,10);

const keys={};

document.addEventListener("keydown",e=>{
keys[e.code]=true;
});

document.addEventListener("keyup",e=>{
keys[e.code]=false;
});

function animate(){

requestAnimationFrame(animate);

const speed=.15;

if(keys["KeyW"])
controls.moveForward(speed);

if(keys["KeyS"])
controls.moveForward(-speed);

if(keys["KeyA"])
controls.moveRight(-speed);

if(keys["KeyD"])
controls.moveRight(speed);

renderer.render(scene,camera);

}

animate();