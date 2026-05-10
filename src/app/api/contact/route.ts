import { NextResponse } from "next/server";
import {
  ContactInput,
  projectTypeLabel,
  validateContact,
} from "@/lib/contact-form";

export const runtime = "nodejs";

/**
 * POST /api/contact
 *
 * Receives a contact form submission, validates it against the shared schema
 * (see `src/lib/contact-form.ts`) and currently just logs it server-side.
 *
 * To enable real e-mail delivery, replace the `await deliver(...)` call below
 * with a provider integration. See the notes near the bottom of this file
 * for ready-to-use snippets (Resend, Nodemailer, Postmark).
 */
export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Ungültige Anfrage." },
      { status: 400 }
    );
  }

  const input = normalize(raw);

  // Honeypot: legit users never fill the hidden `website` field.
  if (input.website && input.website.trim().length > 0) {
    // Pretend success to not give bots a useful signal.
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Bitte überprüfen Sie Ihre Angaben.",
        errors,
      },
      { status: 422 }
    );
  }

  try {
    await deliver(input);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Der Versand ist aktuell gestört. Bitte versuchen Sie es später erneut oder schreiben Sie direkt an placeholder@example.com.",
      },
      { status: 502 }
    );
  }
}

/* ----------------------------- Normalization ---------------------------- */

function normalize(raw: unknown): ContactInput {
  const r = (raw ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const bool = (v: unknown) => v === true || v === "true" || v === "on";
  return {
    name: str(r.name).trim(),
    email: str(r.email).trim(),
    phone: str(r.phone).trim(),
    projectType: str(r.projectType).trim(),
    message: str(r.message).trim(),
    privacy: bool(r.privacy),
    website: str(r.website),
  };
}

/* ------------------------------- Delivery ------------------------------- */

/**
 * Replace this stub with a real e-mail provider call once you're ready.
 *
 * The function receives an already-validated `ContactInput`. It must throw
 * on failure so the route returns a 502 to the client.
 *
 * --- Option A: Resend (recommended, simple) ---------------------------------
 *
 *   npm install resend
 *
 *   // .env.local
 *   RESEND_API_KEY=...
 *   CONTACT_TO=placeholder@example.com
 *   CONTACT_FROM="Kahriga AI Solutions <noreply@your-domain.com>"
 *
 *   import { Resend } from "resend";
 *   import { renderContactEmail } from "@/lib/contact-form";
 *   const resend = new Resend(process.env.RESEND_API_KEY!);
 *   await resend.emails.send({
 *     from: process.env.CONTACT_FROM!,
 *     to: process.env.CONTACT_TO!,
 *     replyTo: input.email,
 *     subject: `Neue Anfrage: ${projectTypeLabel(input.projectType)} — ${input.name}`,
 *     text: renderContactEmail(input),
 *   });
 *
 * --- Option B: Nodemailer (any SMTP) ---------------------------------------
 *
 *   npm install nodemailer
 *   npm install -D @types/nodemailer
 *
 *   // .env.local
 *   SMTP_HOST=...
 *   SMTP_PORT=465
 *   SMTP_USER=...
 *   SMTP_PASS=...
 *   CONTACT_TO=placeholder@example.com
 *
 *   import nodemailer from "nodemailer";
 *   import { renderContactEmail } from "@/lib/contact-form";
 *   const transporter = nodemailer.createTransport({
 *     host: process.env.SMTP_HOST,
 *     port: Number(process.env.SMTP_PORT),
 *     secure: true,
 *     auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
 *   });
 *   await transporter.sendMail({
 *     from: `"Kahriga AI Solutions" <${process.env.SMTP_USER}>`,
 *     to: process.env.CONTACT_TO,
 *     replyTo: input.email,
 *     subject: `Neue Anfrage: ${projectTypeLabel(input.projectType)} — ${input.name}`,
 *     text: renderContactEmail(input),
 *   });
 *
 * --- Option C: Postmark, SendGrid, etc. -------------------------------------
 *  Same shape — call their SDK with `from`, `to`, `replyTo`, `subject`, `text`.
 */
async function deliver(input: ContactInput): Promise<void> {
  // === Until a provider is wired up, log to the server console. =============
  console.log("[contact] new inquiry", {
    receivedAt: new Date().toISOString(),
    projectType: projectTypeLabel(input.projectType),
    name: input.name,
    email: input.email,
    phone: input.phone || "—",
    message: input.message,
  });
  // ==========================================================================
}

// `renderContactEmail()` lives in `src/lib/contact-form.ts` — import it from
// there inside `deliver()` once you wire up a real provider:
//
//   import { renderContactEmail } from "@/lib/contact-form";
//   await resend.emails.send({ ..., text: renderContactEmail(input) });
