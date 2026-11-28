export const vertexFondo = /* glsl */ `
varying vec2 p;
void main(){
  p = position.xy;
  gl_Position = vec4(position.xy, 0., 1.);
}
`;

export const fragmentFondo = /* glsl */ `
varying vec2 p; uniform float aspecto;
void main(){
  float h = p.y * .5 + .5;
  vec3 c = mix(vec3(.045,.075,.155), vec3(.095,.185,.31), smoothstep(0., .75, h));
  c = mix(c, vec3(.055,.095,.21), smoothstep(.6, 1., h));
  vec2 q = (p - vec2(0., .08)) * vec2(aspecto, 1.);
  c += vec3(.24,.15,.17) * exp(-dot(q,q) * 1.7);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233))) * 43758.5453) - .5) / 140.;
  gl_FragColor = vec4(c, 1.);
}
`;
