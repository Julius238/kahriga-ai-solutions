/**
 * Schema and validation for the contact form.
 * Used by both the client (`Contact.tsx`) and the server (`api/contact/route.ts`)
 * so the rules stay in sync.
 */

export const PROJECT_TYPES = [
  { value: "website", label: "Webseite" },
  { value: "webapp", label: "Webanwendung" },
  { value: "ai-automation", label: "KI-Automatisierung" },
  { value: "chatbot", label: "Chatbot" },
  { value: "dashboard", label: "Dashboard" },
  { value: "internal-tool", label: "Internes Tool" },
  { value: "other", label: "Sonstiges" },
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]["value"];

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  privacy: boolean;
  /** Honeypot — must stay empty. Real users never fill this. */
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()/.-]{5,}$/;

const VALID_TYPES = new Set<string>(PROJECT_TYPES.map((p) => p.value));

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  const name = input.name?.trim() ?? "";
  if (!name) {
    errors.name = "Bitte geben Sie Ihren Namen an.";
  } else if (name.length < 2) {
    errors.name = "Der Name ist zu kurz.";
  } else if (name.length > 80) {
    errors.name = "Der Name ist zu lang.";
  }

  const email = input.email?.trim() ?? "";
  if (!email) {
    errors.email = "Bitte geben Sie Ihre E-Mail-Adresse an.";
  } else if (!EMAIL_RE.test(email) || email.length > 120) {
    errors.email = "Bitte eine gültige E-Mail-Adresse angeben.";
  }

  const phone = input.phone?.trim() ?? "";
  if (phone && !PHONE_RE.test(phone)) {
    errors.phone = "Bitte eine gültige Telefonnummer angeben.";
  }

  if (!input.projectType) {
    errors.projectType = "Bitte wählen Sie eine Projektart.";
  } else if (!VALID_TYPES.has(input.projectType)) {
    errors.projectType = "Ungültige Projektart.";
  }

  const message = input.message?.trim() ?? "";
  if (!message) {
    errors.message = "Bitte beschreiben Sie kurz Ihr Anliegen.";
  } else if (message.length < 10) {
    errors.message = "Bitte etwas ausführlicher (mind. 10 Zeichen).";
  } else if (message.length > 4000) {
    errors.message = "Bitte kürzen Sie die Nachricht (max. 4000 Zeichen).";
  }

  if (!input.privacy) {
    errors.privacy = "Bitte stimmen Sie der Datenverarbeitung zu.";
  }

  return errors;
}

export function projectTypeLabel(value: string): string {
  return PROJECT_TYPES.find((p) => p.value === value)?.label ?? value;
}

/** Plain-text e-mail body — used by any provider integration. */
export function renderContactEmail(input: ContactInput): string {
  return [
    `Neue Anfrage über kahriga-ai-solutions`,
    ``,
    `Name:         ${input.name}`,
    `E-Mail:       ${input.email}`,
    `Telefon:      ${input.phone || "—"}`,
    `Projektart:   ${projectTypeLabel(input.projectType)}`,
    ``,
    `Nachricht:`,
    input.message,
    ``,
    `—`,
    `Eingegangen am ${new Date().toLocaleString("de-DE")}`,
  ].join("\n");
}
