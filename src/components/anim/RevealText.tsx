"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** play immediately on mount instead of on scroll */
  immediate?: boolean;
};

const word = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RevealText({
  children,
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: Props) {
  const reduce = useReducedMotion();
  const text = children;

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const baseProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-80px" },
      };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      {...baseProps}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em]">
          <motion.span className="inline-block" variants={word}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
