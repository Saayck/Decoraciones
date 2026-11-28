import * as THREE from 'three';
import { V, azar } from '../utilidades.js';
import { paletas, verdes } from '../datos/paletas.js';
import { plano, NUDO, CENTRO } from '../datos/composicion.js';
import { corola, petalos } from '../flores/corola.js';
import { granos } from '../flores/granos.js';
import { especies } from '../flores/especies.js';
import { tallo } from './tallo.js';
import { follaje } from './follaje.js';
import { crearLazo } from './lazo.js';

export function crearRamo() {
  const grupo = new THREE.Group();
  const flores = [];   // controla cuándo abre cada flor
  const tintes = [];   // materiales cuyo color cambia con la paleta

  crearCabezas(grupo, flores, tintes);
  crearCorona(grupo);
  crearRamitas(grupo);
  crearLazo(grupo);

  return { grupo, flores, tintes };
}

// Flores principales con sus sépalos y tallo.
function crearCabezas(grupo, flores, tintes) {
  for (const [nombre, pos, radio, orden] of plano) {
    // Cada flor mira un poco hacia fuera, como en una cúpula.
    const mira = V(pos.x * .09, .12 + (pos.y - CENTRO.y) * .08, 1).normalize();
    const flor = { value: 0 };
    flores.push({ flor, retraso: orden * .22 });

    const cabeza = new THREE.Group();
    cabeza.position.copy(pos);
    cabeza.quaternion.setFromUnitVectors(V(0, 1, 0), mira);
    cabeza.rotateY(azar(0, 6.28));
    especies[nombre](cabeza, paletas[0][nombre], flor);

    let medido = 0;
    for (const m of cabeza.children) {
      if (m.material.uniforms) tintes.push({ mat: m.material, nombre });
      medido = Math.max(medido, m.userData.radio ?? 0);
    }
    const escala = radio / medido;
    cabeza.scale.setScalar(escala);

    // Sépalos verdes bajo la flor.
    cabeza.add(corola(petalos(7, (c, i, s) => ({
      sitio: [i / 7 * 6.283, .08, -.16, 0],
      tam: [medido * azar(.68, .78), .18, .5, s],
      abre: [1.3, -.12 + azar(-.06, .06), .4, -.35]
    })), verdes[0], { agudo: 1, venas: .15 }, flor));
    grupo.add(cabeza);

    // El tallo baja por detrás de las demás flores.
    const cuello = pos.clone().addScaledVector(mira, -.22 * escala);
    const codo = V(pos.x * .45, (pos.y + NUDO.y) * .5, -1.6);
    const nudo = NUDO.clone().add(V(azar(-.17, .17), 0, azar(-.15, .15)));
    const pie = V(-pos.x * .22 + azar(-.15, .15), NUDO.y - 2.35 + azar(-.3, .3), -.3 + azar(-.2, .2));
    tallo(grupo, [cuello, codo, nudo, pie], .05 * escala + .025, '#3d6b3c');
  }
}

// Hojas largas, siempre por detrás de las flores.
function crearCorona(grupo) {
  for (let i = 0; i < 34; i++) {
    const a = i / 34 * Math.PI * 2 + azar(-.08, .08);
    // Se deja libre la parte baja, donde van el lazo y los tallos.
    if (Math.sin(a) < -.88) continue;
    const origen = V(Math.cos(a) * 1.2, CENTRO.y + Math.sin(a) * 1.1, azar(-2.5, -2));
    follaje(grupo, origen, V(Math.cos(a), Math.sin(a), azar(-.12, .04)), azar(2.8, 3.7), azar(.45, .72));
  }
}

// Ramitas con florecillas blancas, por fuera del ramo.
function crearRamitas(grupo) {
  for (let i = 0; i < 18; i++) {
    const a = -.2 + i / 17 * (Math.PI + .4) + azar(-.05, .05), d = azar(3.7, 4.4);
    const fin = V(Math.cos(a) * d, CENTRO.y + Math.sin(a) * d * .98, azar(-1.8, -1.4));
    const medio = NUDO.clone().lerp(fin, .62).add(V(azar(-.2, .2), azar(.1, .4), -.6));
    tallo(grupo, [NUDO, medio, fin], .012, '#5d8250');
    for (let j = 0; j < 5; j++) {
      const nube = granos(9, .09, .07, .034, '#fff3c9', '#fdf8ff');
      nube.position.copy(fin).add(V(azar(-.26, .26), azar(-.24, .24), azar(-.15, .15)));
      nube.rotation.x = 1.1;
      if (j) tallo(grupo, [medio.clone().lerp(fin, .65), nube.position.clone()], .006, '#5d8250');
      grupo.add(nube);
    }
  }
}
