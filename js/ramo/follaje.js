import * as THREE from 'three';
import { V, azar } from '../utilidades.js';
import { verdes } from '../datos/paletas.js';
import { corola } from '../flores/corola.js';

export function follaje(grupo, origen, direccion, largo, ancho) {
  const flor = { value: 1 };
  const m = corola([{
    sitio: [0, 0, 0, 0],
    tam: [largo, ancho, .5, azar()],
    abre: [0, 0, .5, azar(-.35, -.05)]
  }], verdes[Math.floor(azar(0, 2.99))], { agudo: 1, rizo: .03, venas: .22, brillo: .08 }, flor);
  // El eje del pétalo (x) apunta en la dirección dada y la cara mira hacia el frente.
  const x = direccion.clone().normalize();
  const frente = V(0, .55, 1).normalize();
  const y = frente.addScaledVector(x, -frente.dot(x)).normalize();
  m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)));
  m.position.copy(origen);
  grupo.add(m);
}
