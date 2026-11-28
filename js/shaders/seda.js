export const vertexSeda = /* glsl */ `
varying vec3 n, v;
void main(){
  vec4 m = modelMatrix * vec4(position,1.);
  n = normalize(mat3(modelMatrix) * normal);
  v = cameraPosition - m.xyz;
  gl_Position = projectionMatrix * viewMatrix * m;
}
`;

export const fragmentSeda = /* glsl */ `
varying vec3 n, v;
void main(){
  vec3 V = normalize(v), N = normalize(n);
  if (dot(N,V) < 0.) N = -N;
  vec3 L = normalize(vec3(-.55,.75,.6));
  float d = max(dot(N,L),0.);
  float s = pow(max(dot(N, normalize(L+V)),0.), 14.);
  gl_FragColor = vec4(vec3(.87,.69,.44) * (.45 + .6*d) + vec3(1.,.93,.78) * s * .45, 1.);
}
`;
