"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; depth: number };

function orbit(a: number, b: number): Point {
  const twist = b + a * 2;
  const radius = 1.32 + 0.22 * Math.sin(a * 3 + 0.6);
  const tube = 0.54 + 0.13 * Math.cos(a * 2 - 0.45);
  const x = (radius + tube * Math.cos(twist)) * Math.cos(a);
  const y = (radius + tube * Math.cos(twist)) * Math.sin(a);
  const z = tube * Math.sin(twist) + 0.37 * Math.sin(a * 2 + 0.5);
  const raised = y * 0.57 - z * 0.82;
  const depth = y * 0.82 + z * 0.57;
  const perspective = 4.8 / (4.8 - depth);
  return {
    x: (x * 0.83 - raised * 0.56) * perspective,
    y: (x * 0.56 + raised * 0.83) * perspective,
    depth,
  };
}

const colors = ["112, 89, 184", "169, 150, 231", "213, 206, 249", "229, 235, 255"];

function paint(canvas: HTMLCanvasElement) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(ratio, ratio);
  const scale = Math.min(width / 4.55, height / 3.5);
  const project = (p: Point) => [width * 0.51 + p.x * scale, height * 0.5 + p.y * scale] as const;
  const layers = Array.from({ length: 14 }, () => new Path2D());
  const turns = 210;

  for (let strand = 0; strand < 89; strand++) {
    const b = (strand / 89) * Math.PI * 2;
    for (let step = 0; step < turns; step++) {
      const p = orbit((step / turns) * Math.PI * 2, b);
      const q = orbit(((step + 1) / turns) * Math.PI * 2, b);
      const layer = Math.max(0, Math.min(13, Math.floor((p.depth + 2.2) * 3.1)));
      layers[layer].moveTo(...project(p));
      layers[layer].lineTo(...project(q));
    }
  }

  ctx.globalCompositeOperation = "screen";
  layers.forEach((path, index) => {
    const color = colors[Math.floor(index / 3.6)];
    ctx.lineWidth = index > 9 ? 1.1 : 0.75;
    ctx.strokeStyle = `rgba(${color}, ${0.09 + index * 0.034})`;
    ctx.stroke(path);
  });
}

export function Artwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => paint(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="art-canvas" />;
}
