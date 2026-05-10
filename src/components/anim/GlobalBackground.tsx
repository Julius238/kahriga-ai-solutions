"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Site-wide atmospheric background.
 *
 * Renders as a `position: fixed` layer behind all content (z = -10).
 * Composes:
 *   1) a soft cool-tinted gradient base
 *   2) four large pastel orbs that drift on scroll + breathe continuously
 *   3) a very subtle film grain on top
 *
 * The hero section overlays its own (much more vibrant) mesh on top of this,
 * so the global layer reads as the "atmosphere" the rest of the page lives in.
 */
export default function GlobalBackground() {
  const { scrollYProgress } = useScroll();

  // Each orb drifts a different distance through the page → parallax depth
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 320]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Cool tinted base — slightly cooler than #FAFBFD for more depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7FE] via-[#EFF2FB] to-[#F5F8FE]" />

      {/* Orb 1 — blue, top-left */}
      <motion.div
        style={{ y: y1 }}
        animate={{ scale: [1, 1.1, 1], x: [0, 40, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-[15%] top-[2%] h-[55vh] w-[60vw] rounded-full bg-accent-blue/[0.20] blur-[70px] md:blur-[110px]"
      />

      {/* Orb 2 — violet, mid-right */}
      <motion.div
        style={{ y: y2 }}
        animate={{ scale: [1.05, 0.95, 1.05], x: [0, -35, 0] }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -right-[12%] top-[28%] h-[52vh] w-[58vw] rounded-full bg-accent-violet/[0.18] blur-[70px] md:blur-[110px]"
      />

      {/* Orb 3 — cyan, mid-left lower */}
      <motion.div
        style={{ y: y3 }}
        animate={{ scale: [1, 1.12, 1], x: [0, 30, 0] }}
        transition={{
          duration: 34,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute -left-[10%] top-[58%] h-[48vh] w-[52vw] rounded-full bg-accent-cyan/[0.16] blur-[70px] md:blur-[110px]"
      />

      {/* Orb 4 — pink, bottom-right */}
      <motion.div
        style={{ y: y4 }}
        animate={{ scale: [1.08, 1, 1.08], x: [0, -28, 0] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -right-[8%] top-[82%] h-[45vh] w-[50vw] rounded-full bg-accent-pink/[0.14] blur-[70px] md:blur-[110px]"
      />

      {/* Subtle horizontal accent band mid-page — drifts very slowly */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 6,
        }}
        className="absolute left-0 right-0 top-[45%] h-[30vh] bg-[radial-gradient(ellipse_at_center,rgba(122,90,255,0.06),transparent_70%)]"
      />

      {/* Film grain — last so it sits over the colour wash */}
      <div className="noise absolute inset-0 opacity-[0.6]" />
    </div>
  );
}
