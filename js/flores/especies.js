import { corola, anillos } from './corola.js';
import { granos } from './granos.js';

// Cada anillo: [pétalos, radio base, elevación, curva, largo, ancho]
function centro(g, n, radio, alto, tam, c1, c2, altura) {
  const m = granos(n, radio, alto, tam, c1, c2);
  m.position.y = altura;
  g.add(m);
}

// La forma de cada especie de flor.
export const especies = {
  peonia(g, tinte, flor) {
    const lista = anillos([
      [9, .24, .20, .55, 1.40, .58],
      [9, .21, .44, .55, 1.25, .50],
      [8, .17, .68, .55, 1.09, .45],
      [7, .13, .90, .60, .92, .39],
      [6, .09, 1.10, .65, .74, .32],
      [5, .05, 1.28, .70, .56, .25]
    ], .3);
    g.add(corola(lista, tinte, { corte: .2, curva: 2.4, rizo: .035, venas: .07 }, flor));
    centro(g, 40, .17, .14, .035, '#b96a12', '#ffd966', .34);
  },
  rosa(g, tinte, flor) {
    const lista = anillos([
      [6, .24, .24, -.30, 1.25, .76],
      [5, .20, .55, -.15, 1.14, .70],
      [5, .16, .82, .05, 1.04, .58],
      [4, .12, 1.04, .22, .94, .50],
      [4, .08, 1.22, .38, .82, .38],
      [3, .04, 1.36, .55, .68, .28]
    ], .46);
    g.add(corola(lista, tinte, { corte: .22, curva: 2.2, rizo: .008, venas: .05, brillo: .06 }, flor));
  },
  dalia(g, tinte, flor) {
    const lista = anillos([
      [18, .32, .08, .32, 1.40, .23],
      [17, .28, .30, .34, 1.22, .21],
      [15, .23, .52, .36, 1.04, .19],
      [13, .18, .74, .40, .86, .17],
      [11, .13, .96, .44, .68, .145],
      [9, .08, 1.16, .48, .52, .12],
      [6, .04, 1.34, .52, .38, .10]
    ], .85);
    g.add(corola(lista, tinte, { corte: .3, curva: 1.4, agudo: .8, venas: .06 }, flor));
  },
  cosmos(g, tinte, flor) {
    const lista = anillos([
      [8, .24, .20, -.10, 1.34, .52],
      [8, .20, .46, -.08, 1.08, .40]
    ], .22);
    g.add(corola(lista, tinte, { corte: .2, curva: 3, rizo: .015, venas: .17 }, flor));
    centro(g, 150, .33, .2, .043, '#7a3d0c', '#ffd447', .14);
  }
};
