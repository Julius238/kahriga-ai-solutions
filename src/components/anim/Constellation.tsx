"use client";

import { motion, useReducedMotion } from "framer-motion";

type Pattern = "scatter" | "arc" | "cluster";
type Tone = "blue" | "violet" | "cyan" | "mixed";

type Props = {
  className?: string;
  pattern?: Pattern;
  tone?: Tone;
  /** Overall opacity multiplier */
  opacity?: number;
};

type Node = { x: number; y: number; r: number; delay: number; tone?: Tone };

const PATTERNS: Record<Pattern, { nodes: Node[]; lines: [number, number][] }> = {
  scatter: {
    nodes: [
      { x: 8, y: 14, r: 1.2, delay: 0 },
      { x: 22, y: 28, r: 0.9, delay: 0.4 },
      { x: 14, y: 46, r: 1.1, delay: 1.1 },
      { x: 32, y: 18, r: 1.4, delay: 0.8 },
      { x: 36, y: 58, r: 0.85, delay: 1.5 },
      { x: 48, y: 38, r: 1.0, delay: 0.2 },
      { x: 56, y: 12, r: 0.9, delay: 1.7 },
      { x: 62, y: 64, r: 1.2, delay: 0.6 },
      { x: 72, y: 28, r: 1.3, delay: 1.0 },
      { x: 78, y: 50, r: 0.85, delay: 0.3 },
      { x: 84, y: 18, r: 0.9, delay: 1.4 },
      { x: 90, y: 38, r: 1.1, delay: 0.9 },
      { x: 86, y: 70, r: 1.2, delay: 1.8 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 5],
      [4, 5],
      [5, 6],
      [5, 8],
      [7, 9],
      [8, 10],
      [9, 10],
      [10, 11],
      [11, 12],
    ],
  },
  arc: {
    nodes: [
      { x: 6, y: 70, r: 1.2, delay: 0 },
      { x: 18, y: 50, r: 1.0, delay: 0.4 },
      { x: 32, y: 36, r: 1.1, delay: 0.8 },
      { x: 48, y: 28, r: 1.3, delay: 1.2 },
      { x: 64, y: 30, r: 1.0, delay: 1.6 },
      { x: 78, y: 38, r: 1.1, delay: 0.2 },
      { x: 90, y: 52, r: 1.2, delay: 0.6 },
      { x: 26, y: 16, r: 0.8, delay: 1.0 },
      { x: 70, y: 14, r: 0.85, delay: 1.4 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [2, 7],
      [4, 8],
    ],
  },
  cluster: {
    nodes: [
      { x: 38, y: 30, r: 1.0, delay: 0 },
      { x: 50, y: 22, r: 1.4, delay: 0.4 },
      { x: 62, y: 32, r: 1.1, delay: 0.8 },
      { x: 44, y: 46, r: 1.2, delay: 1.2 },
      { x: 58, y: 50, r: 0.95, delay: 0.6 },
      { x: 30, y: 40, r: 0.9, delay: 1.5 },
      { x: 70, y: 44, r: 1.0, delay: 1.0 },
      { x: 50, y: 62, r: 1.1, delay: 0.2 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
      [2, 4],
      [3, 5],
      [4, 6],
      [3, 7],
      [4, 7],
    ],
  },
};

const toneColors: Record<Tone, string> = {
  blue: "#3B6BFF",
  violet: "#7A5BFF",
  cyan: "#06B5C9",
  mixed: "#7A5BFF",
};

export default function Constellation({
  className = "",
  pattern = "scatter",
  tone = "violet",
  opacity = 0.55,
}: Props) {
  const reduce = useReducedMotion();
  const data = PATTERNS[pattern];
  const baseColor = toneColors[tone];
  const gradId = `c-${pattern}-${tone}`;

  // For "mixed" tone, give each node a slightly different colour
  const nodeColor = (i: number) => {
    if (tone !== "mixed") return baseColor;
    const palette = ["#3B6BFF", "#7A5BFF", "#06B5C9"];
    return palette[i % palette.length];
  };

  return (
    <svg
      aria-hidden
      className={`pointer-events-none ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id={gradId}>
          <stop offset="0%" stopColor={baseColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={baseColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Connection lines */}
      <g>
        {data.lines.map(([from, to], i) => {
          const a = data.nodes[from];
          const b = data.nodes[to];
          return (
            <line
              key={`l-${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={baseColor}
              strokeWidth="0.12"
              strokeOpacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>

      {/* Nodes — outer glow + inner dot */}
      <g>
        {data.nodes.map((n, i) => (
          <g key={`n-${i}`}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r * 2.4}
              fill={`url(#${gradId})`}
              animate={reduce ? undefined : { opacity: [0.25, 0.7, 0.25] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                delay: n.delay,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r * 0.55}
              fill={nodeColor(i)}
              animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                delay: n.delay,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
