"use client";

import { motion, useReducedMotion, HTMLMotionProps } from "framer-motion";
import { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "span" | "section" | "li" | "article" | "header";
  once?: boolean;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  duration = 0.8,
  as = "div",
  once = true,
}: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;

  if (reduce) {
    const Plain = as as ElementType;
    return <Plain className={className}>{children}</Plain>;
  }

  const props: HTMLMotionProps<"div"> = {
    className,
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once, margin: "-80px" },
    transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
  };

  return <Tag {...props}>{children}</Tag>;
}
