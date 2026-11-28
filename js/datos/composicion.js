import { V } from '../utilidades.js';

// Centro del ramo.
export const CENTRO = V(0, .7, 0);

// Posición alrededor del centro: ángulo en grados, distancia y profundidad.
const en = (grados, distancia, z) => {
  const a = grados * Math.PI / 180;
  return V(Math.cos(a) * distancia, CENTRO.y + Math.sin(a) * distancia, z);
};

// especie, posición de la cabeza, radio que ocupa, orden de apertura
// Las flores van juntas. Para que no se atraviesen, las vecinas que se solapan
// están a distinta profundidad (tercer valor de en()).
export const plano = [
  ['peonia', en(0, 0, 1.75),      1.65, 0],
  ['cosmos', en(90, 2.2, 0),      1.25, 4],
  ['dalia',  en(150, 2.2, .6),    1.2,  2],
  ['rosa',   en(210, 2.2, 0),     1.2,  5],
  ['rosa',   en(270, 2.15, .6),   1.1,  3],
  ['dalia',  en(330, 2.2, 0),     1.2,  6],
  ['cosmos', en(30, 2.2, .6),     1.2,  1],
  ['peonia', en(60, 3.15, -1.05),  .95, 7],
  ['rosa',   en(120, 3.15, -1.05), .95, 8],
  ['cosmos', en(180, 3.1, -1.05),  .9,  9],
  ['cosmos', en(0, 3.1, -1.05),    .9, 10]
];

// Punto donde se juntan los tallos y va el lazo.
export const NUDO = V(0, -3.35, -0.25);
