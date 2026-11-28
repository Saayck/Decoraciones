import * as THREE from 'three';

export const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Azar con semilla: el ramo es siempre el mismo.
let semilla = 7;
export const azar = (a = 0, b = 1) => {
  semilla = (semilla * 16807) % 2147483647;
  return a + (b - a) * (semilla / 2147483647);
};

// Los colores van tal cual a la pantalla (sin conversión a espacio lineal).
export const color = hex => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);

// Ángulo áureo: reparte pétalos y semillas como en la naturaleza.
export const ORO = 2.399963;
