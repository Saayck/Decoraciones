export const vertexPolen = /* glsl */ `
uniform float t, escala;
varying float a;
void main(){
  vec3 p = position;
  float f = p.x * 3.1 + p.z * 1.7;
  p.y = mod(p.y + t * .12 + 5., 11.) - 5.;
  p.x += sin(t * .25 + f) * .35;
  vec4 m = modelViewMatrix * vec4(p,1.);
  a = .25 + .55 * pow(.5 + .5 * sin(t * .9 + f * 4.), 2.);
  gl_PointSize = escala * (30. + 25. * fract(f)) / -m.z;
  gl_Position = projectionMatrix * m;
}
`;

export const fragmentPolen = /* glsl */ `
varying float a;
void main(){
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(1., .82, .52, a * smoothstep(1., 0., d));
}
`;
