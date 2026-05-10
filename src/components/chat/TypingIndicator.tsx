"use client";

import { motion } from "framer-motion";

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex items-end gap-2.5"
      role="status"
      aria-label="Assistant tippt"
    >
      <span aria-hidden className="relative mb-0.5 shrink-0">
        <span className="absolute -inset-1 rounded-[10px] bg-accent-line opacity-25 blur-md" />
        <span className="relative flex h-7 w-7 items-center justify-center rounded-[9px] bg-accent-line text-[10px] font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.34),0_6px_12px_-5px_rgba(122,90,255,0.68)] ring-1 ring-white/60">
          K
        </span>
      </span>
      <div className="flex items-center gap-1.5 rounded-[22px] rounded-tl-md border border-white/80 bg-white/75 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.86),0_12px_24px_-18px_rgba(59,107,255,0.42)] backdrop-blur-md">
        {[0, 0.18, 0.36].map((d) => (
          <motion.span
            key={d}
            animate={{
              opacity: [0.3, 1, 0.3],
              y: [0, -3, 0],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              delay: d,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-accent-violet shadow-[0_0_10px_rgba(122,90,255,0.45)]"
          />
        ))}
      </div>
    </motion.div>
  );
}
