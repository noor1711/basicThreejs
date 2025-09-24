import * as THREE from "three";
import { OrbitControls } from "jsm/controls/OrbitControls.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const fov = 75; // 75 degrees field of view, 1 deg nothing would show, 90 -- too broad of a field of view
const aspect = window.innerWidth / window.innerHeight; // aspect ratio
const near = 0.1; // near clipping plane
const far = 1000; // far clipping plane

const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

camera.position.z = 2;

const scene = new THREE.Scene();
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

const geo = new THREE.IcosahedronGeometry(1.0, 2);
const mat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  flatShading: true,
});

const mesh = new THREE.Mesh(geo, mat);

const wireMat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
});
const wire = new THREE.Mesh(geo, wireMat);
mesh.add(wire);

mesh.scale.setScalar(1.001);

scene.add(mesh);

const hemiLight = new THREE.HemisphereLight(0xcc2255, 0x22cc55, 1);
scene.add(hemiLight);

function animate(t = 0) {
  requestAnimationFrame(animate);
  //   mesh.rotation.y = t * 0.0001;
  renderer.render(scene, camera);
  controls.update();
}

animate();
