import * as THREE from 'three';
import { azar } from '../utilidades.js';
import { vertexPolen, fragmentPolen } from '../shaders/polen.js';

// Motas de luz que suben lentamente.
export function crearPolen(tiempo) {
  const nPolen = 260;
  const posPolen = new Float32Array(nPolen * 3);
  for (let i = 0; i < nPolen; i++) posPolen.set([azar(-8, 8), azar(-5, 6), azar(-6, 4)], i * 3);
  const geoPolen = new THREE.BufferGeometry();
  geoPolen.setAttribute('position', new THREE.BufferAttribute(posPolen, 3));
  return new THREE.Points(geoPolen, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { t: tiempo, escala: { value: Math.min(devicePixelRatio, 2) } },
    vertexShader: vertexPolen,
    fragmentShader: fragmentPolen
  }));
}
