"use client";

import { motion, useReducedMotion } from "framer-motion";

type Tone = "blue" | "violet" | "cyan";

type Props = {
  className?: string;
  tone?: Tone;
  /** Number of concentric rings */
  rings?: number;
  /** Whether to add small dots orbiting on the outermost ring */
  withNodes?: boolean;
};

const toneColors: Record<Tone, string> = {
  blue: "#3B6BFF",
  violet: "#7A5BFF",
  cyan: "#06B5C9",
};

export default function OrbitRings({
  className = "",
  tone = "violet",
  rings = 3,
  withNodes = true,
}: Props) {
  const reduce = useReducedMotion();
  const color = toneColors[tone];

  return (
    <div
      aria-hidden
      className={`pointer-events-none aspect-square ${className}`}
    >
      <motion.div
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="relative h-full w-full"
      >
        {Array.from({ length: rings }).map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full"
            style={{
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: color,
              opacity: 0.18 - i * 0.04,
              transform: `scale(${1 - i * 0.18})`,
            }}
          />
        ))}

        {/* Decorative orbit nodes on outer ring */}
        {withNodes && (
          <>
            <span
              className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: color, opacity: 0.55 }}
            />
            <span
              className="absolute left-full top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: color, opacity: 0.4 }}
            />
            <span
              className="absolute bottom-[8%] left-[12%] h-1 w-1 rounded-full"
              style={{ backgroundColor: color, opacity: 0.35 }}
            />
          </>
        )}
      </motion.div>

      {/* Counter-rotating inner ring with single accent node */}
      <motion.div
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[20%]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            borderWidth: 1,
            borderStyle: "dashed",
            borderColor: color,
            opacity: 0.15,
          }}
        />
        <span
          className="absolute right-0 top-1/2 h-1 w-1 -translate-y-1/2 translate-x-1/2 rounded-full"
          style={{ backgroundColor: color, opacity: 0.5 }}
        />
      </motion.div>
    </div>
  );
}
