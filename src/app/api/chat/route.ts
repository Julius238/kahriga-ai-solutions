import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ERROR_REPLY =
  "Uff, da hat sich gerade ein Kabel verknotet. Versuch es bitte gleich nochmal.";

const DEMO_REPLY =
  "Hey, ich bin aktuell im Demo-Modus. Sobald n8n verbunden ist, kann ich echte Anfragen beantworten — bis dahin tue ich so, als hätte ich schon Kaffee getrunken.";

const N8N_TIMEOUT_MS = 25_000;

/**
 * POST /api/chat
 *
 * Browser → /api/chat → n8n webhook (server-side only).
 *
 * Forwards the full payload to `process.env.N8N_CHAT_WEBHOOK_URL` and
 * normalises the n8n response into `{ success, reply }`.
 *
 * If the env var is not set, returns a demo reply so the chatbot can still
 * be tested locally without n8n.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, reply: ERROR_REPLY },
      { status: 400 }
    );
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return NextResponse.json(
      { success: false, reply: "Bitte gib eine Nachricht ein." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.N8N_CHAT_WEBHOOK_URL;

  // Demo mode — keeps the UI testable without an n8n webhook
  if (!webhookUrl) {
    return NextResponse.json({ success: true, reply: DEMO_REPLY });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), N8N_TIMEOUT_MS);

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!upstream.ok) {
      console.error("[chat] upstream returned status", upstream.status);
      return NextResponse.json(
        { success: false, reply: ERROR_REPLY },
        { status: 502 }
      );
    }

    const text = await upstream.text();
    const reply = parseReply(text);

    if (!reply) {
      console.error("[chat] could not parse upstream reply:", text.slice(0, 200));
      return NextResponse.json(
        { success: false, reply: ERROR_REPLY },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, reply });
  } catch (err) {
    clearTimeout(timeoutId);
    const aborted = err instanceof Error && err.name === "AbortError";
    console.error("[chat] forward failed:", aborted ? "timeout" : err);
    return NextResponse.json(
      { success: false, reply: ERROR_REPLY },
      { status: 502 }
    );
  }
}

/**
 * n8n responses come in many shapes — try to find the bot reply text in any
 * of the common ones.
 */
function parseReply(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // n8n sometimes returns plain text
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
    return trimmed;
  }

  let data: unknown;
  try {
    data = JSON.parse(trimmed);
  } catch {
    return trimmed; // not JSON, but non-empty text — use as-is
  }

  return extractFromNode(data);
}

function extractFromNode(node: unknown): string | null {
  if (typeof node === "string") {
    const t = node.trim();
    return t.length > 0 ? t : null;
  }

  if (Array.isArray(node)) {
    for (const item of node) {
      const found = extractFromNode(item);
      if (found) return found;
    }
    return null;
  }

  if (node && typeof node === "object") {
    const obj = node as Record<string, unknown>;

    // Direct fields, ordered by preference
    const candidates: Array<unknown> = [
      obj.reply,
      obj.message,
      obj.text,
      obj.output,
      obj.response,
      obj.answer,
      obj.content,
    ];
    for (const c of candidates) {
      if (typeof c === "string" && c.trim().length > 0) return c.trim();
    }

    // Nested chat envelope { chat: { botMessage: "..." } }
    if (obj.chat && typeof obj.chat === "object") {
      const chat = obj.chat as Record<string, unknown>;
      const nested =
        chat.botMessage ?? chat.reply ?? chat.message ?? chat.text;
      if (typeof nested === "string" && nested.trim().length > 0) {
        return nested.trim();
      }
    }

    // Some n8n nodes wrap output in `data` or `json`
    if (obj.data) {
      const found = extractFromNode(obj.data);
      if (found) return found;
    }
    if (obj.json) {
      const found = extractFromNode(obj.json);
      if (found) return found;
    }
  }

  return null;
}
