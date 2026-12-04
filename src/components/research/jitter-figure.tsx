"use client";

import { useEffect, useRef, useState } from "react";

// A schematic, not data: a top-down slice of a cluttered bin seen from three cameras.
// Every point carries a fixed random offset; the toggle shows the same points with and
// without ConceptGraphs' σ = 4 mm jitter, which at tabletop scale blurs object boundaries.

type Shape =
  | { kind: "circle"; cx: number; cy: number; r: number }
  | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number }
  | { kind: "box"; cx: number; cy: number; w: number; h: number; angle: number };

type SceneObject = { shape: Shape; target?: boolean };

type Point = { x: number; y: number; dx: number; dy: number; delay: number; target: boolean };

const BIN = { x: 52, y: 58, w: 376, h: 244 };

const objects: SceneObject[] = [
  { shape: { kind: "circle", cx: 132, cy: 132, r: 40 } },
  { shape: { kind: "box", cx: 252, cy: 116, w: 118, h: 60, angle: -10 } },
  { shape: { kind: "circle", cx: 356, cy: 152, r: 26 }, target: true },
  { shape: { kind: "box", cx: 152, cy: 236, w: 98, h: 56, angle: 8 } },
  { shape: { kind: "ellipse", cx: 280, cy: 232, rx: 54, ry: 31 } },
  { shape: { kind: "circle", cx: 386, cy: 254, r: 17 } },
];

const target = objects.find((object) => object.target)!.shape;

const cameras = [
  { x: 26, y: 26, label: "v1" },
  { x: 454, y: 26, label: "v2" },
  { x: 240, y: 340, label: "v3" },
];

// Deterministic randomness, so the server and the browser draw the same picture.
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

function contains(shape: Shape, x: number, y: number): boolean {
  if (shape.kind === "circle") return (x - shape.cx) ** 2 + (y - shape.cy) ** 2 <= shape.r ** 2;
  if (shape.kind === "ellipse")
    return ((x - shape.cx) / shape.rx) ** 2 + ((y - shape.cy) / shape.ry) ** 2 <= 1;
  const a = (-shape.angle * Math.PI) / 180;
  const lx = (x - shape.cx) * Math.cos(a) - (y - shape.cy) * Math.sin(a);
  const ly = (x - shape.cx) * Math.sin(a) + (y - shape.cy) * Math.cos(a);
  return Math.abs(lx) <= shape.w / 2 && Math.abs(ly) <= shape.h / 2;
}

function outline(shape: Shape, spacing: number): [number, number][] {
  if (shape.kind === "circle" || shape.kind === "ellipse") {
    const rx = shape.kind === "circle" ? shape.r : shape.rx;
    const ry = shape.kind === "circle" ? shape.r : shape.ry;
    const perimeter = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
    const count = Math.round(perimeter / spacing);
    return Array.from({ length: count }, (_, i) => {
      const t = (i / count) * Math.PI * 2;
      return [shape.cx + rx * Math.cos(t), shape.cy + ry * Math.sin(t)];
    });
  }
  const a = (shape.angle * Math.PI) / 180;
  const corners: [number, number][] = [
    [-shape.w / 2, -shape.h / 2],
    [shape.w / 2, -shape.h / 2],
    [shape.w / 2, shape.h / 2],
    [-shape.w / 2, shape.h / 2],
  ];
  const points: [number, number][] = [];
  corners.forEach(([x0, y0], i) => {
    const [x1, y1] = corners[(i + 1) % 4];
    const steps = Math.round(Math.hypot(x1 - x0, y1 - y0) / spacing);
    for (let s = 0; s < steps; s++) {
      const lx = x0 + ((x1 - x0) * s) / steps;
      const ly = y0 + ((y1 - y0) * s) / steps;
      points.push([
        shape.cx + lx * Math.cos(a) - ly * Math.sin(a),
        shape.cy + lx * Math.sin(a) + ly * Math.cos(a),
      ]);
    }
  });
  return points;
}

function buildPoints(): Point[] {
  const random = mulberry32(7);
  const gaussian = () => Math.sqrt(-2 * Math.log(random() + 1e-9)) * Math.cos(2 * Math.PI * random());
  const SIGMA = 5;
  const points: Point[] = [];

  const add = (x: number, y: number, isTarget: boolean) =>
    points.push({
      x: round(x),
      y: round(y),
      dx: round(gaussian() * SIGMA),
      dy: round(gaussian() * SIGMA),
      delay: Math.round(random() * 260),
      target: isTarget,
    });

  for (const object of objects) {
    for (const [x, y] of outline(object.shape, 5.5)) add(x, y, Boolean(object.target));
    // Sparse samples across each object's top surface.
    for (let y = BIN.y; y < BIN.y + BIN.h; y += 11) {
      for (let x = BIN.x; x < BIN.x + BIN.w; x += 11) {
        const jx = x + (random() - 0.5) * 4;
        const jy = y + (random() - 0.5) * 4;
        if (contains(object.shape, jx, jy) && random() > 0.35) add(jx, jy, Boolean(object.target));
      }
    }
  }
  return points;
}

const points = buildPoints();

export function JitterFigure() {
  const [jitter, setJitter] = useState(true);
  const touched = useRef(false);

  // Let the noise settle once on load, unless the visitor prefers less motion.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) setJitter(false);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(value: boolean) {
    touched.current = true;
    setJitter(value);
  }

  return (
    <figure className="w-full">
      <div className="border border-rule bg-raised/60 p-3 sm:p-4">
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-labelledby="jitter-figure-title jitter-figure-desc"
          className="h-auto w-full"
        >
          <title id="jitter-figure-title">Schematic of a cluttered bin seen from three cameras</title>
          <desc id="jitter-figure-desc">
            Points sampled on six objects in a bin, viewed from above. With jitter on, the object
            boundaries blur together; with it off, each object is sharp. One object, a small can, is
            highlighted with lines to the three cameras.
          </desc>

          <rect
            x={BIN.x}
            y={BIN.y}
            width={BIN.w}
            height={BIN.h}
            rx={10}
            fill="none"
            stroke="var(--rule-strong)"
            strokeWidth={1}
          />
          <rect
            x={BIN.x + 10}
            y={BIN.y + 10}
            width={BIN.w - 20}
            height={BIN.h - 20}
            rx={6}
            fill="none"
            stroke="var(--rule)"
            strokeWidth={1}
          />

          {cameras.map((camera) => (
            <g key={camera.label}>
              <line
                x1={camera.x}
                y1={camera.y}
                x2={target.cx}
                y2={target.cy}
                stroke="var(--accent)"
                strokeOpacity={0.45}
                strokeWidth={0.8}
                strokeDasharray="2 4"
              />
              <rect
                x={camera.x - 4}
                y={camera.y - 4}
                width={8}
                height={8}
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth={1}
              />
              <text
                x={camera.x + (camera.x > 240 ? -12 : 12)}
                y={camera.y + 3.5}
                textAnchor={camera.x > 240 ? "end" : "start"}
                className="fill-muted font-mono text-[10px]"
              >
                {camera.label}
              </text>
            </g>
          ))}

          <g data-jitter={jitter ? "on" : "off"}>
            {[false, true].map((isTarget) => (
              <g
                key={String(isTarget)}
                fill={isTarget ? "var(--accent)" : "var(--ink)"}
                fillOpacity={isTarget ? 1 : 0.5}
              >
                {points
                  .filter((point) => point.target === isTarget)
                  .map((point, index) => (
                    <circle
                      key={index}
                      cx={point.x}
                      cy={point.y}
                      r={isTarget ? 1.7 : 1.45}
                      className="motion-point"
                      style={
                        {
                          "--dx": `${point.dx}px`,
                          "--dy": `${point.dy}px`,
                          "--delay": `${point.delay}ms`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <figcaption className="max-w-sm text-[0.82rem] leading-relaxed text-muted">
          <span className="label mr-2 text-accent">Schematic</span>
          ConceptGraphs jitters every point by σ = 4 mm; at tabletop scale that is 80% of an evaluation
          voxel. Toggle to compare.
        </figcaption>
        <div role="group" aria-label="Point jitter" className="label flex shrink-0 border border-rule">
          {[
            { value: true, text: "σ = 4 mm" },
            { value: false, text: "σ = 0" },
          ].map((option) => (
            <button
              key={option.text}
              type="button"
              aria-pressed={jitter === option.value}
              onClick={() => choose(option.value)}
              className="px-3 py-1.5 normal-case tracking-normal text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
