"use client";

import {
  motion,
  useMotionValue,
  useSpring,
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
  href?: string;
  className?: string;
  strength?: number;
  ariaLabel?: string;
};

export default function MagneticButton({
  children,
  href,
  className,
  strength = 12,
  ariaLabel,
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

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConf = { stiffness: 220, damping: 18, mass: 0.45 };
  const sx = useSpring(x, springConf);
  const sy = useSpring(y, springConf);

  function onMove(e: RMouseEvent<HTMLDivElement>) {
    if (!enabled || reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="inline-flex"
    >
      {href ? (
        <a href={href} className={className} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        children
      )}
    </motion.div>
  );
}
