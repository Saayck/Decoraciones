import * as THREE from 'three';
import { color } from '../utilidades.js';
import { vertexTallo, fragmentTallo } from '../shaders/tallo.js';

export function tallo(grupo, puntos, grosor, tono) {
  const curva = new THREE.CatmullRomCurve3(puntos);
  const geo = new THREE.TubeGeometry(curva, 48, grosor, 8);
  const mat = new THREE.ShaderMaterial({
    uniforms: { color: { value: color(tono) } },
    vertexShader: vertexTallo,
    fragmentShader: fragmentTallo
  });
  grupo.add(new THREE.Mesh(geo, mat));
  return curva;
}
