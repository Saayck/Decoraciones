import * as THREE from 'three';
import { azar, color, ORO } from '../utilidades.js';
import { vertexPetalo, fragmentPetalo } from '../shaders/petalo.js';

// Reloj compartido para el vaivén de los pétalos.
export const tiempo = { value: 0 };

// Malla base que se deforma para formar cada pétalo.
const hoja = new THREE.PlaneGeometry(2, 1, 32, 36).translate(0, 0.5, 0);

// Crea un conjunto de pétalos que se dibujan en una sola llamada.
export function corola(lista, colores, forma, flor) {
  const n = lista.length;
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = hoja.index;
  geo.setAttribute('position', hoja.attributes.position);
  geo.instanceCount = n;
  for (const [nombre, clave] of [['aSitio', 'sitio'], ['aTam', 'tam'], ['aAbre', 'abre']]) {
    geo.setAttribute(nombre, new THREE.InstancedBufferAttribute(new Float32Array(lista.flatMap(p => p[clave])), 4));
  }
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertexPetalo, fragmentShader: fragmentPetalo, side: THREE.DoubleSide,
    uniforms: {
      uTiempo: tiempo, uFlor: flor,
      uCorte: { value: forma.corte ?? 0 }, uForma: { value: forma.curva ?? 2 }, uAgudo: { value: forma.agudo ?? 0 },
      uRizo: { value: forma.rizo ?? 0 }, uVenas: { value: forma.venas ?? 0.08 },
      uBrillo: { value: forma.brillo ?? 0.04 },
      cBase: { value: new THREE.Color() }, cMedio: { value: new THREE.Color() }, cPunta: { value: new THREE.Color() }
    }
  });
  pintar(mat, colores);
  const malla = new THREE.Mesh(geo, mat);
  // Alcance horizontal de la flor abierta: sirve para darle el tamaño justo.
  malla.userData.radio = Math.max(...lista.map(({ sitio, tam, abre }) => {
    const [, a, , k] = abre;
    const curva = Math.abs(k) < .001 ? .001 : k;
    return sitio[1] + tam[0] * (Math.sin(a + curva) - Math.sin(a)) / curva;
  }));
  malla.frustumCulled = false;
  return malla;
}

export function pintar(mat, [a, b, c]) {
  for (const [k, hex] of [['cBase', a], ['cMedio', b], ['cPunta', c]]) {
    mat.uniforms[k].value.copy(color(hex));
  }
}

// Pétalos ordenados en anillos, de fuera hacia dentro. Cada anillo queda más
// levantado que el anterior, así ninguna capa atraviesa a otra.
export function anillos(capas, copa) {
  return capas.flatMap(([n, base, abierta, curva, largo, ancho], j) => {
    const c = j / (capas.length - 1);
    return Array.from({ length: n }, (_, i) => ({
      sitio: [i / n * Math.PI * 2 + j * ORO, base, c * .24, c],
      tam: [largo * azar(.985, 1.015), ancho, copa, azar()],
      abre: [1.32 + .2 * c, abierta, .55, curva]
    }));
  });
}

// Genera una lista de pétalos libre (se usa en los sépalos).
export const petalos = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / (n - 1), i, azar()));
