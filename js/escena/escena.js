import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
document.body.prepend(renderer.domElement);

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.1, 100);
export const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, -0.45, 0);
controls.enableDamping = true;
controls.enablePan = false;
controls.minPolarAngle = 0.5;
controls.maxPolarAngle = 1.95;

function encuadrar() {
  const aspecto = innerWidth / innerHeight;
  camera.aspect = aspecto;
  camera.updateProjectionMatrix();
  // En pantallas angostas la cámara se aleja para que el ramo quepa.
  const d = Math.max(20, 13.5 / aspecto + 2);
  const dir = camera.position.clone().sub(controls.target);
  if (dir.lengthSq() < 1) dir.set(0, 0.2, 1);
  camera.position.copy(controls.target).addScaledVector(dir.normalize(), d);
  controls.minDistance = d * 0.45;
  controls.maxDistance = d * 1.5;
  renderer.setSize(innerWidth, innerHeight);
}
encuadrar();
addEventListener('resize', encuadrar);
