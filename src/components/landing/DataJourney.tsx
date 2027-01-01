'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ShaderCanvas } from './ShaderCanvas';

// The same points take four shapes, one after the other: a messy cloud, a neat cube,
// a rising chart and a connected network. All movement is calculated on the graphics card.
const STEPS = ['Messy data', 'Organised', 'Clear insight', 'Ready for AI'];
const STEP_SECONDS = 4.2;
const MOVE_SECONDS = 1.7;
// People who turn off animation see the finished chart.
const STILL_AT = 2.5 * STEP_SECONDS * 1000;

const VERTEX = `
precision highp float;
attribute vec2 seed;
uniform float time;
uniform float ratio;
uniform float scale;
uniform vec2 tilt;
varying vec3 color;
varying float alpha;

const float TAU = 6.2831853;
const float NODES = 72.0;
const vec3 TEAL = vec3(0.16, 0.90, 0.84);
const vec3 BLUE = vec3(0.26, 0.52, 1.0);
const vec3 VIOLET = vec3(0.66, 0.44, 1.0);
const vec3 WARM = vec3(1.0, 0.68, 0.36);

float hash(float n) { return fract(sin(dot(seed, vec2(127.1, 311.7)) + n * 17.13) * 43758.5453); }

vec3 spin(vec3 p, float angle) {
  float c = cos(angle), s = sin(angle);
  return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
}

// Points spread evenly over a ball.
vec3 node(float i) {
  float y = 1.0 - 2.0 * (i + 0.5) / NODES;
  float angle = i * 2.3999632;
  return vec3(cos(angle), 0.0, sin(angle)) * sqrt(1.0 - y * y) + vec3(0.0, y, 0.0);
}

float barHeight(float i) {
  return 0.34 + 1.2 * pow(i / 6.0, 1.35) + (mod(i, 2.0) < 0.5 ? 0.0 : 0.1);
}

vec3 messy(out vec3 tint, out float size) {
  float angle = hash(1.0) * TAU;
  float y = hash(2.0) * 2.0 - 1.0;
  float radius = pow(hash(3.0), 0.55) * 1.12;
  vec3 p = vec3(cos(angle), 0.0, sin(angle)) * sqrt(1.0 - y * y) + vec3(0.0, y, 0.0);
  p = spin(p * radius, time * 0.16 * (1.6 - radius));
  p += 0.17 * sin(p.yzx * 4.1 + time * 0.7) + 0.10 * sin(p.zxy * 8.3 - time * 0.9);
  float kind = hash(4.0);
  tint = kind < 0.55 ? VIOLET : (kind < 0.78 ? WARM : BLUE);
  size = 1.3 + 2.6 * pow(hash(5.0), 6.0);
  alpha = 0.55;
  return p * vec3(1.05, 0.9, 1.05);
}

vec3 tidy(out vec3 tint, out float size) {
  const float SIDE = 5.0;
  vec3 cell = floor(vec3(hash(1.0), hash(2.0), hash(3.0)) * SIDE);
  vec3 p = (cell / (SIDE - 1.0) - 0.5) * 1.42;
  // Each small block is drawn as the edge of a tiny cube.
  vec3 corner = step(0.5, vec3(hash(4.0), hash(5.0), hash(6.0))) - 0.5;
  float side = hash(7.0);
  float along = hash(8.0) - 0.5;
  if (side < 0.333) corner.x = along; else if (side < 0.666) corner.y = along; else corner.z = along;
  float wave = 0.5 + 0.5 * sin((cell.x + cell.y + cell.z) * 0.55 - time * 2.4);
  tint = mix(BLUE, TEAL, cell.y / (SIDE - 1.0)) * (0.75 + 0.6 * wave);
  size = 1.25;
  alpha = 0.3 + 0.4 * wave;
  return p + corner * 0.2;
}

vec3 chart(out vec3 tint, out float size) {
  float part = hash(1.0);
  size = 1.35;
  if (part < 0.13) {
    // The rising line above the bars.
    float i = hash(2.0) * 6.0;
    float low = floor(i);
    float top = mix(barHeight(low), barHeight(min(low + 1.0, 6.0)), i - low);
    float beat = exp(-pow(fract(i / 6.0 - time * 0.3) - 0.5, 2.0) * 120.0);
    tint = mix(WARM, vec3(1.0), beat * 0.7);
    size = 1.7 + 1.5 * beat;
    alpha = 0.75;
    return vec3((i / 6.0 - 0.5) * 1.95, top - 0.68, 0.0) + (vec3(hash(3.0), hash(4.0), hash(5.0)) - 0.5) * 0.022;
  }
  if (part < 0.2) {
    // The floor.
    vec2 f = vec2(hash(2.0), hash(3.0));
    if (hash(4.0) < 0.5) f.x = floor(f.x * 14.0 + 0.5) / 14.0; else f.y = floor(f.y * 7.0 + 0.5) / 7.0;
    tint = BLUE;
    alpha = 0.34;
    return vec3((f.x - 0.5) * 2.5, -0.86, (f.y - 0.5) * 1.1);
  }
  float i = floor(hash(2.0) * 7.0);
  float height = barHeight(i) * (1.0 + 0.025 * sin(time * 1.6 + i));
  vec3 p = vec3(hash(3.0), hash(4.0), hash(5.0));
  float face = hash(6.0);
  bool edge = hash(7.0) < 0.42;
  if (edge) {
    vec3 corner = step(0.5, p);
    if (face < 0.5) corner.y = p.y; else if (face < 0.75) corner.x = p.x; else corner.z = p.z;
    p = corner;
  } else if (face < 0.45) p.z = step(0.5, p.z); else if (face < 0.8) p.x = step(0.5, p.x); else p.y = 1.0;
  tint = mix(BLUE, TEAL, clamp(p.y * height / 1.5, 0.0, 1.0));
  alpha = edge ? 0.8 : 0.32;
  return vec3((i / 6.0 - 0.5) * 1.95 + (p.x - 0.5) * 0.2, p.y * height - 0.86, (p.z - 0.5) * 0.2);
}

vec3 network(out vec3 tint, out float size) {
  float i = floor(hash(1.0) * NODES);
  vec3 from = node(i);
  float turn = time * 0.22;
  if (hash(2.0) < 0.2) {
    vec3 offset = vec3(hash(3.0), hash(4.0), hash(5.0)) - 0.5;
    tint = mix(VIOLET, vec3(1.0), 0.1);
    size = 1.4;
    alpha = 0.34;
    return spin(from + normalize(offset) * 0.03 * hash(6.0), turn);
  }
  float pick = hash(3.0);
  float other = i + (pick < 0.4 ? 8.0 : (pick < 0.8 ? 13.0 : 5.0));
  if (other >= NODES) other = i - 1.0;
  if (i < 5.0 && pick > 0.8) other = i + 2.0;
  float along = hash(4.0);
  vec3 p = mix(from, node(other), along);
  float beat = exp(-pow(fract(along - time * 0.45 + i * 0.37) - 0.5, 2.0) * 90.0);
  tint = mix(mix(VIOLET, TEAL, 0.5 + 0.5 * from.y), vec3(1.0), beat * 0.25);
  size = 1.15 + 0.6 * beat;
  alpha = 0.34 + 0.3 * beat;
  return spin(p, turn);
}

vec3 shape(float step, out vec3 tint, out float size) {
  if (step < 0.5) return messy(tint, size);
  if (step < 1.5) return tidy(tint, size);
  if (step < 2.5) return chart(tint, size);
  return network(tint, size);
}

void main() {
  float clock = (time - 20.0) / ${STEP_SECONDS.toFixed(1)};
  float now = mod(floor(clock), 4.0);
  // The move to each shape happens at the start of its step. Points leave at slightly different times.
  float moved = fract(clock) * ${STEP_SECONDS.toFixed(1)} / ${MOVE_SECONDS.toFixed(1)};
  float delay = hash(9.0) * 0.45;
  float t = clamp((moved - delay) / 0.55, 0.0, 1.0);
  t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);

  vec3 tint; float size;
  vec3 p = shape(now, tint, size);
  float visible = alpha;
  if (t < 1.0) {
    vec3 oldTint; float oldSize;
    vec3 old = shape(mod(now + 3.0, 4.0), oldTint, oldSize);
    float flight = sin(t * 3.14159);
    p = spin(mix(old, p, t), flight * (0.5 + 0.8 * hash(10.0))) * (1.0 + 0.16 * flight);
    tint = mix(oldTint, tint, t);
    size = mix(oldSize, size, t);
    visible = mix(alpha, visible, t);
  }

  p = spin(p, -0.42 + 0.22 * sin(time * 0.35) + tilt.x * 0.35);
  float lean = 0.24 - tilt.y * 0.18;
  p = vec3(p.x, cos(lean) * p.y - sin(lean) * p.z, sin(lean) * p.y + cos(lean) * p.z);

  float depth = 4.2 / (4.2 - p.z);
  vec2 position = p.xy * depth * 0.72;
  color = tint * (0.7 + 0.35 * depth * depth);
  alpha = visible * clamp(0.75 + 0.45 * p.z, 0.3, 1.1);
  gl_Position = vec4(position.x / max(ratio, 1.0), position.y * min(ratio, 1.0), 0.0, 1.0);
  gl_PointSize = scale * size * depth * 1.45;
}`;

const FRAGMENT = `
precision mediump float;
varying vec3 color;
varying float alpha;
void main() {
  float distance = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(color, alpha * smoothstep(0.5, 0.1, distance));
}`;

const makePoints = (small: boolean) => Float32Array.from({ length: small ? 36000 : 90000 }, Math.random);

const stepAt = (milliseconds: number) => Math.floor(milliseconds / 1000 / STEP_SECONDS) % STEPS.length;

export function DataJourney() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(stepAt(STILL_AT));
      return;
    }
    // The drawing uses the same clock, so the words always match the shape.
    const timer = setInterval(() => setActive(stepAt(performance.now() - 500)), 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      role="img"
      aria-label="Scattered points become an organised cube, then a rising chart, then a connected AI network."
      className="pointer-events-none"
    >
      <div className="relative aspect-square">
        <ShaderCanvas vertex={VERTEX} fragment={FRAGMENT} shape="POINTS" makeSeeds={makePoints} stillAt={STILL_AT} />
      </div>
      <ol className="mx-auto grid max-w-xl grid-cols-4 gap-2 sm:gap-3">
        {STEPS.map((step, index) => (
          <li
            key={step}
            className={cn(
              'border-t-2 pt-2 text-xs font-semibold leading-tight transition-colors duration-500 sm:text-sm',
              index === active ? 'border-primary text-primary' : 'border-foreground/20 text-muted-foreground',
            )}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
