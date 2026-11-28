import * as THREE from 'three';
import { V } from '../utilidades.js';
import { NUDO } from '../datos/composicion.js';
import { vertexSeda, fragmentSeda } from '../shaders/seda.js';

const seda = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  vertexShader: vertexSeda,
  fragmentShader: fragmentSeda
});

// Banda plana que sigue una curva.
function cinta(grupo, puntos, ancho, eje) {
  const curva = new THREE.CatmullRomCurve3(puntos);
  const geo = new THREE.PlaneGeometry(1, 1, 80, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getX(i) + .5, lado = p.getY(i);
    const q = curva.getPoint(t), tan = curva.getTangent(t);
    const w = eje ? eje.clone() : V(0, 0, 1).cross(tan).normalize();
    q.addScaledVector(w, lado * ancho);
    p.setXYZ(i, q.x, q.y, q.z);
  }
  geo.computeVertexNormals();
  grupo.add(new THREE.Mesh(geo, seda));
}

export function crearLazo(grupo) {
  const banda = new THREE.Mesh(new THREE.CylinderGeometry(.4, .37, .55, 48, 1, true), seda);
  banda.position.copy(NUDO);
  grupo.add(banda);
  const n = (x, y, z) => NUDO.clone().add(V(x, y, z));
  for (const l of [-1, 1]) {
    cinta(grupo, [n(0, 0, .43), n(l * .6, .5, .65), n(l * 1.25, .3, .55), n(l * .85, -.2, .6), n(0, -.04, .45)], .36);
    cinta(grupo, [n(0, -.05, .45), n(l * .4, -.65, .75), n(l * .5, -1.4, .55), n(l * 1.05, -2.25, .7)], .3);
  }
  const moño = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 16), seda);
  moño.position.copy(n(0, 0, .48));
  moño.scale.set(1.25, 1.1, .5);
  grupo.add(moño);
}
