"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CSSProperties } from "react";

type Props = {
  className?: string;
  style?: CSSProperties;
  /** Loop duration in seconds. Long values feel ambient. */
  duration?: number;
  /** Phase offset so sibling glows don't breathe in sync. */
  delay?: number;
  /** Scale range — keep small for subtlety. */
  scaleAmplitude?: number;
  /** Drift in pixels along x and y. */
  driftX?: number;
  driftY?: number;
  /** Also pulse opacity (e.g. for soft glow flares). */
  pulse?: boolean;
};

/**
 * A purely decorative div that gently breathes — slow scale + tiny drift.
 * Used to bring static halos, orbs and glow patches to life.
 *
 * Respects prefers-reduced-motion (renders a static div if motion is reduced).
 */
export default function AmbientGlow({
  className,
  style,
  duration = 24,
  delay = 0,
  scaleAmplitude = 0.06,
  driftX = 12,
  driftY = -8,
  pulse = false,
}: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div aria-hidden className={className} style={style} />;
  }

  const animate: Record<string, number[]> = {
    scale: [1, 1 + scaleAmplitude, 1],
    x: [0, driftX, 0],
    y: [0, driftY, 0],
  };
  if (pulse) animate.opacity = [0.85, 1, 0.85];

  return (
    <motion.div
      aria-hidden
      className={className}
      style={style}
      animate={animate}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}
