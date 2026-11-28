export const vertexPetalo = /* glsl */ `
attribute vec4 aSitio;   // ángulo, radio base, altura base, capa (0 fuera, 1 centro)
attribute vec4 aTam;     // largo, ancho, copa, semilla
attribute vec4 aAbre;    // elevación cerrada, elevación abierta, curva cerrada, curva abierta
uniform float uFlor, uTiempo, uCorte, uForma, uAgudo, uRizo;
varying vec3 vN, vVista;
varying vec2 vUv;
varying float vCapa, vSemilla;

vec3 petalo(float u, float v){
  // Las capas de fuera se abren antes que las del centro.
  float t = clamp((uFlor - aSitio.w * .45) / .55, 0., 1.);
  t = t * t * (3. - 2. * t);
  float escala = mix(.45, 1., t);
  float L = aTam.x * escala, W = aTam.y * escala, s = aTam.w;
  float a0 = mix(aAbre.x, aAbre.y, t);
  float k = mix(aAbre.z, aAbre.w, t) + sin(uTiempo * .8 + aSitio.w * 5.) * .012;
  if (abs(k) < .001) k = .001;
  float largoV = v * (1. - uCorte * pow(abs(u), uForma));
  float th = a0 + k * largoV;
  float r = L * (sin(th) - sin(a0)) / k;
  float y = L * (cos(a0) - cos(th)) / k;

  float perfil = mix(1., max(1. - pow(v, 2.2), 0.), uAgudo);
  float ancho = W * (.1 + .9 * pow(sin(min(v * 1.25, 1.) * 1.5708), 1.1)) * perfil;

  float lado = u * ancho;
  float alza = aTam.z * u * u * ancho;
  alza += uRizo * W * pow(v, 3.) * (sin(u * 7. + s * 20.) * .6 + sin(u * 15. + s * 9.) * .4);
  alza += W * .13 * u * smoothstep(0., .35, v);
  alza -= W * .07 * exp(-u * u * 40.) * sin(v * 3.14159);

  r += -sin(th) * alza + aSitio.y;
  y +=  cos(th) * alza + aSitio.z;
  float f = aSitio.x;
  return vec3(cos(f) * r - sin(f) * lado, y, sin(f) * r + cos(f) * lado);
}

void main(){
  float u = position.x, v = position.y;
  vec3 P = petalo(u, v);
  float va = clamp(v, .002, .985);
  vec3 du = petalo(u + .01, va) - petalo(u - .01, va);
  vec3 dv = petalo(u, va + .01) - petalo(u, va - .001);
  vN = normalize(mat3(modelMatrix) * cross(du, dv));
  vec4 mundo = modelMatrix * vec4(P, 1.);
  vVista = cameraPosition - mundo.xyz;
  vUv = vec2(u, v);
  vCapa = aSitio.w;
  vSemilla = aTam.w;
  gl_Position = projectionMatrix * viewMatrix * mundo;
}
`;

export const fragmentPetalo = /* glsl */ `
uniform vec3 cBase, cMedio, cPunta;
uniform float uVenas, uBrillo;
varying vec3 vN, vVista;
varying vec2 vUv;
varying float vCapa, vSemilla;

void main(){
  float u = vUv.x, v = vUv.y;
  vec3 V = normalize(vVista);
  vec3 N = normalize(vN);
  if (dot(N, V) < 0.) N = -N;

  vec3 col = mix(cBase, cMedio, smoothstep(.02, .5, v));
  col = mix(col, cPunta, smoothstep(.6, 1.08, v + u * u * .12));
  col *= .93 + .14 * fract(vSemilla * 7.31);

  float abanico = u / (.35 + v * .65);
  float venas = sin(abanico * 34. + sin(v * 9. + vSemilla * 30.) * 1.4) * .5 + .5;
  col *= 1. - uVenas * pow(venas, 4.) * (1. - v * .55);

  vec3 L1 = normalize(vec3(-.55, .75, .6));
  vec3 L2 = normalize(vec3(.8, .15, -.55));
  float luz = clamp(dot(N, L1) * .62 + .38, 0., 1.);
  vec3 cielo = mix(vec3(.30,.27,.38), vec3(.55,.58,.72), N.y * .5 + .5);
  vec3 c = col * (cielo + vec3(1.05,.93,.84) * luz * .78);
  c += col * col * max(dot(-N, L1), 0.) * .35;                        // luz que atraviesa
  c += col * vec3(1.,.55,.5) * pow(max(dot(N, L2), 0.), 1.5) * .45;   // contraluz rosado

  // Sombra donde los pétalos se amontonan.
  float sombra = mix(.5, 1., smoothstep(0., .6, v));
  c *= sombra * (1. - vCapa * .1);

  float borde = smoothstep(.82, 1., v) + smoothstep(.86, 1., abs(u)) * .7;
  c += cPunta * borde * .1;
  c += vec3(.75,.8,1.) * pow(1. - max(dot(N, V), 0.), 4.) * .16;
  c += vec3(1.) * pow(max(dot(N, normalize(L1 + V)), 0.), 40.) * uBrillo;
  c = mix(c, 1. - exp(-c * 1.9), smoothstep(.75, 1.2, max(c.r, max(c.g, c.b))));
  gl_FragColor = vec4(c, 1.);
}
`;
