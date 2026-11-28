import * as THREE from 'three';
import { vertexFondo, fragmentFondo } from '../shaders/fondo.js';

// Cielo de atardecer dibujado detrás de todo.
export function crearFondo() {
  const fondo = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      depthWrite: false, depthTest: false,
      uniforms: { aspecto: { value: 1 } },
      vertexShader: vertexFondo,
      fragmentShader: fragmentFondo
    })
  );
  fondo.frustumCulled = false;
  fondo.renderOrder = -1;
  return fondo;
}
