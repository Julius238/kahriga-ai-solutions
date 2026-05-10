"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
};

const URL_RE = /(https?:\/\/[^\s<>()]+)/g;
const PHONE_RE = /(\+?\d[\d\s().\-/]{7,})/g;

function renderContent(content: string): ReactNode[] {
  type Part = string | { type: "url" | "phone"; value: string };

  const afterUrls: Part[] = [];
  let lastIdx = 0;
  for (const m of content.matchAll(URL_RE)) {
    const idx = m.index ?? 0;
    if (idx > lastIdx) afterUrls.push(content.slice(lastIdx, idx));
    afterUrls.push({ type: "url", value: m[0] });
    lastIdx = idx + m[0].length;
  }
  if (lastIdx < content.length) afterUrls.push(content.slice(lastIdx));

  const final: Part[] = [];
  for (const part of afterUrls) {
    if (typeof part !== "string") {
      final.push(part);
      continue;
    }
    let last = 0;
    for (const m of part.matchAll(PHONE_RE)) {
      const idx = m.index ?? 0;
      if (idx > last) final.push(part.slice(last, idx));
      final.push({ type: "phone", value: m[0] });
      last = idx + m[0].length;
    }
    if (last < part.length) final.push(part.slice(last));
  }

  return final.map((part, i) => {
    if (typeof part === "string") return <span key={i}>{part}</span>;
    if (part.type === "url") {
      return (
        <a
          key={i}
          href={part.value}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline decoration-current/40 underline-offset-2 hover:decoration-current"
        >
          {part.value}
        </a>
      );
    }
    return (
      <a
        key={i}
        href={`tel:${part.value.replace(/[^+\d]/g, "")}`}
        className="font-medium underline decoration-current/40 underline-offset-2 hover:decoration-current"
      >
        {part.value}
      </a>
    );
  });
}

export default function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${isUser ? "justify-end" : "items-end gap-2.5"}`}
    >
      {!isUser && (
        <span aria-hidden className="relative mb-0.5 shrink-0">
          <span className="absolute -inset-1 rounded-[10px] bg-accent-line opacity-25 blur-md" />
          <span className="relative flex h-7 w-7 items-center justify-center rounded-[9px] bg-accent-line text-[10px] font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.34),0_6px_12px_-5px_rgba(122,90,255,0.68)] ring-1 ring-white/60">
            K
          </span>
        </span>
      )}
      <div
        className={`max-w-[84%] whitespace-pre-wrap break-words rounded-[22px] px-4 py-3 text-[14px] leading-relaxed shadow-sm backdrop-blur-md ${
          isUser
            ? "rounded-tr-md bg-[linear-gradient(135deg,#0A0E1A_0%,#1E2536_48%,#3B6BFF_135%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_26px_-16px_rgba(15,23,42,0.72)]"
            : message.isError
            ? "rounded-tl-md border border-red-200/90 bg-red-50/90 text-red-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.78),0_10px_22px_-18px_rgba(185,28,28,0.35)]"
            : "rounded-tl-md border border-white/80 bg-white/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.86),0_12px_24px_-18px_rgba(59,107,255,0.42)]"
        }`}
      >
        {renderContent(message.content)}
      </div>
    </motion.div>
  );
}
