import * as THREE from 'three';
import { calma } from './utilidades.js';
import { renderer, scene, camera, controls } from './escena/escena.js';
import { crearFondo } from './escena/fondo.js';
import { crearPolen } from './escena/polen.js';
import { tiempo } from './flores/corola.js';
import { crearRamo } from './ramo/ramo.js';
import { conectarControles } from './interfaz/controles.js';

// El ramo se crea antes que el polen: ambos usan el mismo azar con semilla.
const fondo = crearFondo();
const { grupo: ramo, flores, tintes } = crearRamo();
scene.add(fondo, ramo, crearPolen(tiempo));

const reloj = new THREE.Clock();
let inicio = 0;
let tocado = false;
controls.addEventListener('start', () => tocado = true);

conectarControles({ tintes, alFlorecer: () => inicio = reloj.getElapsedTime() });

renderer.setAnimationLoop(() => {
  const t = reloj.getElapsedTime();
  tiempo.value = calma ? 0 : t;
  for (const { flor, retraso } of flores) {
    flor.value = calma ? 1 : THREE.MathUtils.clamp((t - inicio - retraso) / 3.2, 0, 1);
  }
  // Vaivén suave hasta que la persona gira el ramo.
  ramo.rotation.y = calma || tocado ? ramo.rotation.y : Math.sin(t * .22) * .22;
  ramo.rotation.z = calma ? 0 : Math.sin(t * .55) * .008;
  fondo.material.uniforms.aspecto.value = camera.aspect;
  controls.update();
  renderer.render(scene, camera);
  window.listo = true;
});
