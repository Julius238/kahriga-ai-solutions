"use client";

import { motion } from "framer-motion";

type Props = {
  onClick: () => void;
};

export default function ChatLauncher({ onClick }: Props) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Chat mit Kahriga AI Assistant öffnen"
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.92 }}
      transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-full bg-accent-line opacity-35 blur-2xl transition-all duration-500 group-hover:-inset-4 group-hover:opacity-60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1 rounded-full bg-white/70 opacity-80 blur-md"
      />

      <motion.span
        aria-hidden
        animate={{ scale: [1, 1.22, 1.22], opacity: [0.42, 0, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-full bg-accent-line"
      />

      <span className="relative inline-flex h-[54px] items-center gap-2.5 overflow-hidden rounded-full bg-[linear-gradient(135deg,#0A0E1A_0%,#1B2440_38%,#3B6BFF_100%)] pl-1.5 pr-5 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),inset_0_-10px_24px_-20px_rgba(0,0,0,0.9),0_18px_44px_-14px_rgba(59,107,255,0.68),0_8px_18px_-8px_rgba(15,23,42,0.52)] ring-1 ring-white/40 transition-all duration-300 group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),inset_0_-10px_24px_-20px_rgba(0,0,0,0.9),0_24px_54px_-14px_rgba(122,90,255,0.76),0_10px_24px_-10px_rgba(15,23,42,0.58)]">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-4 top-0 h-14 w-20 rounded-full bg-accent-cyan/40 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
        <span
          aria-hidden
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent-line text-[13px] font-bold shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),inset_0_-3px_8px_0_rgba(0,0,0,0.16),0_8px_18px_-8px_rgba(6,181,201,0.9)] ring-1 ring-white/50"
        >
          K
          <motion.span
            aria-hidden
            animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-accent-line"
          />
        </span>
        <span className="relative flex flex-col items-start leading-none">
          <span className="text-[13.5px] font-semibold tracking-snug-tight">
            Frag die KI
          </span>
          <span className="mt-1 text-[10.5px] font-medium text-white/70">
            Online · sofort bereit
          </span>
        </span>
        <svg
          aria-hidden
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="-ml-0.5 opacity-70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </motion.button>
  );
}
