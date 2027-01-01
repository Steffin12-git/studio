'use client';

import { ShaderCanvas } from './ShaderCanvas';

// Calm, ordered rows of points behind the contact section.
// All movement is calculated on the graphics card.
const VERTEX = `
attribute vec2 seed;
uniform float time;
uniform float ratio;
uniform float scale;
uniform vec2 pointer;
varying vec3 color;
varying float alpha;

void main() {
  float lanes = 30.0;
  float lane = floor(seed.y * lanes) / lanes;
  float slot = floor(seed.x * 150.0) / 150.0;
  float x = mix(-1.3, 1.3, fract(slot + time * 0.022));
  float rowY = mix(-0.62, 0.72, pow(lane, 0.8))
    + 0.11 * (1.0 - lane * 0.5) * sin(x * 4.2 + lane * 5.0 - time * 0.55);

  vec2 position = vec2(x, rowY);

  vec2 away = position - pointer;
  away.x *= ratio;
  float push = exp(-dot(away, away) * 14.0);
  position += normalize(away + 0.0001) * push * 0.14;

  vec3 clean = mix(vec3(0.16, 0.86, 0.82), vec3(0.28, 0.55, 1.0), lane);
  color = clean + push * 0.35;
  alpha = smoothstep(1.3, 1.0, abs(x)) * (0.95 - 0.4 * lane);

  gl_Position = vec4(position, 0.0, 1.0);
  gl_PointSize = scale * (5.6 - 2.6 * lane);
}`;

const FRAGMENT = `
precision mediump float;
varying vec3 color;
varying float alpha;
void main() {
  float distance = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(color, alpha * (0.3 * smoothstep(0.5, 0.0, distance) + smoothstep(0.26, 0.12, distance)));
}`;

const makePoints = (small: boolean) => Float32Array.from({ length: small ? 14000 : 36000 }, Math.random);

export function DataField({ className }: { className?: string }) {
  return <ShaderCanvas vertex={VERTEX} fragment={FRAGMENT} shape="POINTS" makeSeeds={makePoints} className={className} />;
}
