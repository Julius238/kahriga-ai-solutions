"use client";

import {
  FormEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Dispatch, SetStateAction } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import ChatMessage, { Message } from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import { useSessionId } from "./useSessionId";

type Props = {
  messages: Message[];
  onClose: () => void;
  setMessages: Dispatch<SetStateAction<Message[]>>;
};

const MAX_HISTORY_FOR_API = 10;

export const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey, schön dass du da bist. Geht es bei dir um eine Website, Software oder einen Prozess, der endlich weniger Handarbeit machen soll?",
};

const QUICK_REPLIES = [
  "Ich brauche eine Website",
  "Ich will Prozesse automatisieren",
  "Ich brauche einen Chatbot",
];

const NETWORK_ERROR =
  "Uff, da hat sich gerade ein Kabel verknotet. Versuch es bitte gleich nochmal.";

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function ChatPanel({ messages, onClose, setMessages }: Props) {
  const sessionId = useSessionId();
  const pathname = usePathname();

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll on new content
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    const ta = inputRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 128)}px`;
  }, [input]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;

      const userMsg: Message = {
        id: newId(),
        role: "user",
        content: trimmed,
      };

      const next = [...messages, userMsg];
      setMessages(next);
      setInput("");
      setSending(true);

      const payload = {
        message: trimmed,
        sessionId,
        currentPage: pathname || "/",
        timestamp: new Date().toISOString(),
        chatHistory: next.slice(-MAX_HISTORY_FOR_API).map((m) => ({
          role: m.role,
          content: m.content,
        })),
        visitorInfo: {
          source: "website-chatbot",
          language: "de",
        },
        leadData: {
          projectType: null,
          budget: null,
          timeline: null,
          email: null,
          phone: null,
        },
      };

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => null)) as {
          success?: boolean;
          reply?: string;
        } | null;

        const reply =
          data && typeof data.reply === "string" && data.reply.trim().length > 0
            ? data.reply
            : NETWORK_ERROR;

        setMessages((prev) => [
          ...prev,
          {
            id: newId(),
            role: "assistant",
            content: reply,
            isError: !data?.success,
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: newId(),
            role: "assistant",
            content: NETWORK_ERROR,
            isError: true,
          },
        ]);
      } finally {
        setSending(false);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    },
    [sending, messages, sessionId, pathname, setMessages]
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  // Show quick replies only on first open (just the welcome message present)
  const showQuickReplies = messages.length === 1 && !sending;
  const canSend = input.trim().length > 0 && !sending;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="Kahriga AI Assistant"
      aria-modal="false"
      className="fixed bottom-3 right-3 z-50 flex h-[min(700px,calc(100dvh-1.5rem))] w-[min(452px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[30px] backdrop-blur-2xl sm:bottom-6 sm:right-6 sm:h-[min(700px,calc(100dvh-3rem))] sm:w-[min(452px,calc(100vw-3rem))]"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(250,252,255,0.70) 48%, rgba(247,248,255,0.76) 100%) padding-box, linear-gradient(145deg, rgba(255,255,255,0.95), rgba(59,107,255,0.42) 28%, rgba(122,90,255,0.58) 62%, rgba(6,181,201,0.44)) border-box",
        border: "1px solid transparent",
        boxShadow:
          "inset 0 1px 0 0 rgba(255,255,255,0.92), inset 0 -1px 0 0 rgba(255,255,255,0.42), 0 34px 80px -26px rgba(59,107,255,0.42), 0 22px 52px -30px rgba(122,90,255,0.55), 0 10px 24px -12px rgba(15,23,42,0.18)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-accent-blue/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-12 h-64 w-64 rounded-full bg-accent-violet/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-20 left-10 h-44 w-44 rounded-full bg-accent-cyan/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0)),radial-gradient(80%_70%_at_50%_0%,rgba(122,162,255,0.24),transparent_72%)]"
      />

      {/* Header */}
      <header className="relative flex items-center gap-3.5 px-4 pb-3.5 pt-4 sm:px-5">
        <div className="relative shrink-0">
          <span
            aria-hidden
            className="absolute -inset-1.5 rounded-[17px] bg-accent-line opacity-35 blur-md"
          />
          <span
            aria-hidden
            className="relative flex h-11 w-11 items-center justify-center rounded-[15px] bg-accent-line text-[14px] font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.42),inset_0_-3px_8px_0_rgba(0,0,0,0.14),0_12px_26px_-8px_rgba(122,90,255,0.75)] ring-1 ring-white/70"
          >
            K
          </span>
          <motion.span
            aria-hidden
            animate={{ scale: [1, 1.5, 1.5], opacity: [0.45, 0, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-[12px] bg-accent-line"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold tracking-snug-tight text-ink">
            Kahriga AI Assistant
          </h2>
          <div className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-50/75 px-2.5 py-1 text-[11px] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate font-semibold text-emerald-700">
              Online · Antwortet meist sofort
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Chat schließen"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/70 text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-16px_rgba(15,23,42,0.45)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white hover:text-ink hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_28px_-16px_rgba(15,23,42,0.55)]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 6 12 12" />
            <path d="M18 6 6 18" />
          </svg>
        </button>
      </header>

      {/* Hairline divider */}
      <div
        aria-hidden
        className="mx-5 h-px bg-gradient-to-r from-transparent via-ink/[0.10] to-transparent"
      />

      {/* Messages */}
      <div
        ref={scrollRef}
        className="relative flex-1 space-y-4 overflow-y-auto bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02)),radial-gradient(ellipse_at_top,rgba(122,162,255,0.10),transparent_58%)] px-4 py-5 sm:px-5"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
        </AnimatePresence>

        {showQuickReplies && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end gap-2"
          >
            <div className="text-[10.5px] font-medium uppercase tracking-eyebrow text-muted">
              Schnellauswahl
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {QUICK_REPLIES.map((q, i) => (
                <motion.button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.4 + i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full border border-white/80 bg-white/70 px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.86),0_10px_22px_-18px_rgba(59,107,255,0.55)] backdrop-blur-md transition-all hover:border-accent/40 hover:bg-white hover:text-accent hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_26px_-18px_rgba(59,107,255,0.75)]"
                >
                  {q}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {sending && <TypingIndicator />}
      </div>

      {/* Input */}
      <form
        onSubmit={onSubmit}
        className="relative border-t border-white/70 bg-white/70 p-3 backdrop-blur-2xl sm:p-3.5"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={sending}
            rows={1}
            placeholder="Schreib mir, wobei ich helfen kann…"
            aria-label="Nachricht eingeben"
            className="max-h-32 flex-1 resize-none rounded-[20px] border border-white/80 bg-white/80 px-4 py-3 text-[14px] text-ink placeholder:text-faint shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-20px_rgba(15,23,42,0.35)] backdrop-blur-md transition-all focus:border-accent/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!canSend}
            aria-label="Nachricht senden"
            className={`group/send relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white transition-all active:scale-[0.95] ${
              canSend
                ? "bg-accent-line shadow-[0_0_0_1px_rgba(255,255,255,0.7),0_10px_26px_-7px_rgba(122,90,255,0.70),0_0_28px_-12px_rgba(6,181,201,0.95),inset_0_1px_0_0_rgba(255,255,255,0.34)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.78),0_15px_34px_-8px_rgba(122,90,255,0.84),0_0_34px_-10px_rgba(6,181,201,0.95),inset_0_1px_0_0_rgba(255,255,255,0.38)]"
                : "cursor-not-allowed bg-ink/15 text-faint shadow-none"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover/send:-translate-y-0.5"
            >
              <path d="m5 12 14-7-5 14-3-7-6-0z" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-[10.5px] text-faint">
          Enter zum Senden · Shift + Enter für Zeilenumbruch
        </p>
      </form>
    </motion.div>
  );
}
