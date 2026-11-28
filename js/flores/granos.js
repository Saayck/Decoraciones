import * as THREE from 'three';
import { azar, color, ORO } from '../utilidades.js';

// Semillas, estambres y florecillas hechas con pequeñas esferas.
const bolita = new THREE.SphereGeometry(1, 10, 8);
export function granos(n, radio, alto, tam, c1, c2) {
  const m = new THREE.InstancedMesh(bolita, new THREE.MeshBasicMaterial(), n);
  const o = new THREE.Object3D(), tono = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const q = Math.sqrt((i + 0.5) / n), a = i * ORO;
    o.position.set(Math.cos(a) * q * radio, alto * (1 - q * q) + azar(-0.02, 0.03), Math.sin(a) * q * radio);
    o.scale.setScalar(tam * azar(0.75, 1.2));
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    tono.copy(color(c1)).lerp(color(c2), q).multiplyScalar(azar(0.8, 1.15));
    m.setColorAt(i, tono);
  }
  return m;
}
