"use client";

import { useEffect, useState } from "react";

const KEY = "kahriga-chat-session-id";

function generate(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Stable per-tab session id, persisted in sessionStorage.
 */
export function useSessionId(): string {
  const [id, setId] = useState<string>("");

  useEffect(() => {
    try {
      let existing = sessionStorage.getItem(KEY);
      if (!existing) {
        existing = generate();
        sessionStorage.setItem(KEY, existing);
      }
      setId(existing);
    } catch {
      // Private mode or storage disabled — fall back to in-memory id
      setId(generate());
    }
  }, []);

  return id;
}
