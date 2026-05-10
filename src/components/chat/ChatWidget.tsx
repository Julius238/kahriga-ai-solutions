"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import ChatLauncher from "./ChatLauncher";
import ChatPanel, { WELCOME } from "./ChatPanel";
import type { Message } from "./ChatMessage";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);

  // Escape closes the panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {!open && <ChatLauncher key="launcher" onClick={() => setOpen(true)} />}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <ChatPanel
            key="panel"
            messages={messages}
            onClose={() => setOpen(false)}
            setMessages={setMessages}
          />
        )}
      </AnimatePresence>
    </>
  );
}
