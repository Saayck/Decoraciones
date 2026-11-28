import { paletas } from '../datos/paletas.js';
import { pintar } from '../flores/corola.js';
import { guardarImagen } from './guardar.js';

// Conecta los botones.
export function conectarControles({ tintes, alFlorecer }) {
  let paleta = 0;

  document.getElementById('florecer').onclick = alFlorecer;

  document.getElementById('colores').onclick = () => {
    paleta = (paleta + 1) % paletas.length;
    for (const { mat, nombre } of tintes) pintar(mat, paletas[paleta][nombre]);
  };

  document.getElementById('guardar').onclick = () => guardarImagen();
}
