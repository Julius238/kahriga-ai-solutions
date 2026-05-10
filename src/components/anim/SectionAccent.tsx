"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

type Props = {
  side?: "left" | "right";
  color?: "blue" | "violet" | "cyan" | "pink";
  size?: "sm" | "md" | "lg";
  /** Phase offset for breathing animation (seconds). */
  phase?: number;
};

const colorMap: Record<string, string> = {
  blue: "bg-accent-blue/[0.18]",
  violet: "bg-accent-violet/[0.18]",
  cyan: "bg-accent-cyan/[0.16]",
  pink: "bg-accent-pink/[0.14]",
};

const sizeMap: Record<string, string> = {
  sm: "h-[280px] w-[280px] blur-[60px] md:blur-[80px]",
  md: "h-[420px] w-[420px] blur-[80px] md:blur-[110px]",
  lg: "h-[560px] w-[560px] blur-[100px] md:blur-[140px]",
};

const breathDuration: Record<string, number> = {
  sm: 22,
  md: 26,
  lg: 30,
};

export default function SectionAccent({
  side = "left",
  color = "blue",
  size = "md",
  phase = 0,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const animationProps = reduce
    ? {}
    : {
        animate: {
          scale: [1, 1.05, 1],
          x: [0, side === "left" ? 14 : -14, 0],
          y: [0, -10, 0],
        },
        transition: {
          duration: breathDuration[size],
          repeat: Infinity,
          ease: "easeInOut" as const,
          delay: phase,
        },
      };

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        {...animationProps}
        className={`absolute top-1/2 ${
          side === "left" ? "-left-32" : "-right-32"
        } -translate-y-1/2 rounded-full ${colorMap[color]} ${sizeMap[size]}`}
      />
    </div>
  );
}
