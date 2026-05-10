"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import {
  ReactNode,
  useEffect,
  useRef,
  useState,
  MouseEvent as RMouseEvent,
} from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees on each axis */
  max?: number;
};

export default function TiltCard({
  children,
  className = "",
  max = 8,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Cursor position 0–100 % within the card
  const cx = useMotionValue(50);
  const cy = useMotionValue(50);

  const springConf = { stiffness: 220, damping: 22, mass: 0.45 };
  const rotateX = useSpring(useTransform(cy, [0, 100], [max, -max]), springConf);
  const rotateY = useSpring(useTransform(cx, [0, 100], [-max, max]), springConf);

  const glowBg = useMotionTemplate`radial-gradient(480px circle at ${cx}% ${cy}%, rgba(122, 90, 255, 0.18), rgba(59, 107, 255, 0.10) 35%, transparent 60%)`;

  function onMove(e: RMouseEvent<HTMLDivElement>) {
    if (!enabled || reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    cx.set(((e.clientX - r.left) / r.width) * 100);
    cy.set(((e.clientY - r.top) / r.height) * 100);
  }
  function onLeave() {
    cx.set(50);
    cy.set(50);
  }

  const active = enabled && !reduce;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        active
          ? { rotateX, rotateY, transformPerspective: 1000 }
          : { transformPerspective: 1000 }
      }
      className={`group/tilt relative ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{ background: glowBg }}
      />
      <div
        className="relative h-full"
        style={active ? { transform: "translateZ(20px)" } : undefined}
      >
        {children}
      </div>
    </motion.div>
  );
}
