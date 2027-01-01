'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type ShaderCanvasProps = {
  vertex: string;
  fragment: string;
  shape: 'POINTS' | 'LINES' | 'TRIANGLES';
  /** Two numbers for each vertex. Return fewer on a small screen. Define it outside the component. */
  makeSeeds: (small: boolean) => Float32Array;
  /** The moment to show, in milliseconds, when the visitor has turned off animation. */
  stillAt?: number;
  className?: string;
};

// Runs one moving drawing on the graphics card. The shaders can read these values:
// time, ratio, scale, pixel (size of one pixel), pointer (far away until the mouse moves) and tilt (from the middle of the window).
export function ShaderCanvas({ vertex, fragment, shape, makeSeeds, stillAt = 0, className }: ShaderCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: shape === 'LINES' });
    if (!canvas || !gl) return; // The page still works without the animation.

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const seeds = makeSeeds(window.innerWidth < 768);
    const count = seeds.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const seed = gl.getAttribLocation(program, 'seed');
    gl.enableVertexAttribArray(seed);
    gl.vertexAttribPointer(seed, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const time = uniform('time');
    const ratio = uniform('ratio');
    const scale = uniform('scale');
    const pixel = uniform('pixel');
    const pointer = uniform('pointer');
    const tilt = uniform('tilt');

    const target = { x: 9, y: 9 };
    const current = { x: 9, y: 9 };
    const lean = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const draw = (now: number) => {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      lean.x += (lean.targetX - lean.x) * 0.04;
      lean.y += (lean.targetY - lean.y) * 0.04;
      gl.uniform2f(tilt, lean.x, lean.y);
      gl.uniform1f(time, 20 + now / 1000);
      gl.uniform2f(pointer, current.x, current.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl[shape], 0, count);
    };
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const density = Math.min(window.devicePixelRatio, shape === 'TRIANGLES' ? 1.25 : 1.75);
      canvas.width = canvas.clientWidth * density;
      canvas.height = canvas.clientHeight * density;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(ratio, canvas.width / canvas.height);
      gl.uniform1f(scale, density);
      gl.uniform1f(pixel, 2 / Math.min(canvas.width, canvas.height));
      draw(still ? stillAt : performance.now());
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = 1 - ((event.clientY - box.top) / box.height) * 2;
      if (target.x === 9) Object.assign(current, { x, y });
      Object.assign(target, { x, y });
      lean.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      lean.targetY = 1 - (event.clientY / window.innerHeight) * 2;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    // Stop drawing while the canvas is off screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);
    if (!still) window.addEventListener('pointermove', move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [vertex, fragment, shape, makeSeeds, stillAt]);

  return <canvas ref={ref} aria-hidden="true" className={cn('absolute inset-0 h-full w-full', className)} />;
}
