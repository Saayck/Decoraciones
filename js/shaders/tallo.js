export const vertexTallo = /* glsl */ `
varying vec3 n;
varying float h;
void main(){
  n = normalize(mat3(modelMatrix) * normal);
  h = position.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}
`;

export const fragmentTallo = /* glsl */ `
uniform vec3 color;
varying vec3 n;
varying float h;
void main(){
  float l = max(dot(normalize(n), normalize(vec3(-.55,.75,.6))), 0.);
  gl_FragColor = vec4(color * (.45 + .75 * l) * mix(.65, 1., smoothstep(-5.5, 0., h)), 1.);
}
`;
