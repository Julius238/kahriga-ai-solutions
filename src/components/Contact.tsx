"use client";

import { FormEvent, ReactNode, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./anim/Reveal";
import MagneticButton from "./anim/MagneticButton";
import AmbientGlow from "./anim/AmbientGlow";
import EdgeLine from "./anim/EdgeLine";
import FlowingLines from "./anim/FlowingLines";
import {
  PROJECT_TYPES,
  ContactErrors,
  ContactInput,
  validateContact,
} from "@/lib/contact-form";

type Status = "idle" | "sending" | "success" | "error";

const initialValues: ContactInput = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
  privacy: false,
  website: "",
};

export default function Contact() {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  function setField<K extends keyof ContactInput>(
    key: K,
    value: ContactInput[K]
  ) {
    setValues((v) => ({ ...v, [key]: value }));
    // live-clear errors when user fixes a field
    if (errors[key]) {
      const next = { ...errors };
      delete next[key];
      setErrors(next);
    }
  }

  function onBlur(key: keyof ContactInput) {
    setTouched((t) => ({ ...t, [key]: true }));
    const partial = validateContact(values);
    if (partial[key]) {
      setErrors((e) => ({ ...e, [key]: partial[key] }));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const validation = validateContact(values);
    setErrors(validation);
    setTouched(
      Object.fromEntries(Object.keys(values).map((k) => [k, true]))
    );

    if (Object.keys(validation).length > 0) {
      // focus first invalid field
      const first = Object.keys(validation)[0];
      const el = document.getElementById(first);
      el?.focus();
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.message || "Senden fehlgeschlagen.");
      }
      setStatus("success");
      setValues(initialValues);
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Unbekannter Fehler."
      );
    }
  }

  function reset() {
    setStatus("idle");
    setServerError(null);
  }

  return (
    <div className="relative isolate overflow-hidden">
      {/* All decoration grouped under an edge-fade so it dissolves softly */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 fade-edges-y"
      >
        {/* Big soft mesh top — frames the whole closing section */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] bg-mesh-soft opacity-70" />
        {/* Strong central glow that frames the form — slow ambient pulse */}
        <AmbientGlow
          duration={22}
          scaleAmplitude={0.07}
          driftX={0}
          driftY={-6}
          pulse
          className="pointer-events-none absolute left-1/2 top-1/2 h-[820px] w-[1100px] -translate-x-1/2 -translate-y-[40%] rounded-full bg-[radial-gradient(circle,rgba(122,90,255,0.16),rgba(59,107,255,0.10)_38%,transparent_72%)] blur-2xl"
        />
        {/* Side accent lights — drift gently in opposite directions */}
        <AmbientGlow
          duration={28}
          delay={2}
          scaleAmplitude={0.08}
          driftX={20}
          driftY={-12}
          pulse
          className="pointer-events-none absolute -left-28 top-[18%] h-[360px] w-[360px] rounded-full bg-accent-cyan/[0.15] blur-[100px]"
        />
        <AmbientGlow
          duration={30}
          delay={4}
          scaleAmplitude={0.08}
          driftX={-18}
          driftY={14}
          pulse
          className="pointer-events-none absolute -right-28 bottom-[12%] h-[360px] w-[360px] rounded-full bg-accent-pink/[0.13] blur-[100px]"
        />

        {/* Wide arch flowing in from the top */}
        <FlowingLines
          preset="arch-top"
          tone="violet"
          flow
          opacity={0.7}
          className="absolute inset-x-0 top-0 hidden h-[320px] md:block"
        />
        {/* Connecting weave behind the contact aside cards */}
        <FlowingLines
          preset="connecting"
          tone="cyan"
          opacity={0.5}
          className="absolute inset-x-0 bottom-0 hidden h-[420px] md:block"
        />

        {/* Side edge threads */}
        <EdgeLine side="left" tone="cyan" inset={16} offset={36} />
        <EdgeLine side="right" tone="violet" inset={16} offset={36} />
      </div>
      <Section
      id="contact"
      eyebrow="Kontakt"
      title={
        <>
          Klingt nach Ihrem Projekt?{" "}
          <span className="text-gradient-accent">Reden wir.</span>
        </>
      }
      lead="Ein paar Sätze zu Ihrem Vorhaben reichen. Innerhalb von 48 Stunden bekommen Sie eine ehrliche Einschätzung und einen klaren Vorschlag für die nächsten Schritte. Auch wenn der nächste Schritt heißt: lieber doch nicht."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        {/* Direct contact info */}
        <aside className="flex flex-col gap-5">
          <Reveal>
            <ContactCard
              label="E-Mail"
              value="placeholder@example.com"
              href="mailto:placeholder@example.com"
            />
          </Reveal>
          <Reveal delay={0.07}>
            <ContactCard
              label="Telefon"
              value="0176 30722678"
              href="tel:+4917630722678"
            />
          </Reveal>
          <Reveal delay={0.14} className="card">
            <div className="text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
              Erstgespräch
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-silver">
              Werktags antworte ich innerhalb von 48 Stunden — meistens
              deutlich schneller. Das Erstgespräch ist unverbindlich,
              kostenfrei und endet nicht mit einer Verkaufspräsentation.
            </p>
          </Reveal>
        </aside>

        {/* Form / Success card */}
        <Reveal delay={0.1}>
          <div className="card-bordered relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <SuccessPanel key="success" onReset={reset} />
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  aria-busy={status === "sending"}
                >
                  {/* Honeypot — hidden from real users */}
                  <div
                    aria-hidden
                    className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="website">Website (leer lassen)</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => setField("website", e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Name"
                      name="name"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={(v) => setField("name", v)}
                      onBlur={() => onBlur("name")}
                      error={touched.name ? errors.name : undefined}
                    />
                    <Field
                      label="E-Mail"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={values.email}
                      onChange={(v) => setField("email", v)}
                      onBlur={() => onBlur("email")}
                      error={touched.email ? errors.email : undefined}
                    />
                    <Field
                      label="Telefon"
                      hint="optional"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(v) => setField("phone", v)}
                      onBlur={() => onBlur("phone")}
                      error={touched.phone ? errors.phone : undefined}
                      className="sm:col-span-2"
                    />

                    <SelectField
                      label="Art des Projekts"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(v) => setField("projectType", v)}
                      onBlur={() => onBlur("projectType")}
                      error={
                        touched.projectType ? errors.projectType : undefined
                      }
                      className="sm:col-span-2"
                      options={PROJECT_TYPES}
                    />
                  </div>

                  <TextareaField
                    label="Nachricht"
                    name="message"
                    required
                    rows={5}
                    placeholder="Ein paar Sätze reichen. Hauptsache verständlich — Buzzwords kann ich auch selbst."
                    value={values.message}
                    onChange={(v) => setField("message", v)}
                    onBlur={() => onBlur("message")}
                    error={touched.message ? errors.message : undefined}
                    className="mt-5"
                    maxLength={4000}
                    counter
                  />

                  <CheckboxField
                    name="privacy"
                    checked={values.privacy}
                    onChange={(v) => setField("privacy", v)}
                    onBlur={() => onBlur("privacy")}
                    error={touched.privacy ? errors.privacy : undefined}
                    className="mt-7"
                  >
                    Ich bin einverstanden, dass meine Angaben zur Bearbeitung
                    der Anfrage gespeichert werden. Versprochen: keine
                    Newsletter, kein Re-Marketing. Details im{" "}
                    <a
                      href="/datenschutz"
                      className="font-medium text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent"
                    >
                      Datenschutz
                    </a>
                    .
                  </CheckboxField>

                  <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12.5px] leading-relaxed text-muted sm:max-w-xs">
                      Ihre Angaben werden ausschließlich für die Bearbeitung
                      Ihrer Anfrage genutzt.
                    </p>
                    <MagneticButton strength={10}>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {status === "sending" ? (
                          <>
                            <Spinner /> Wird gesendet…
                          </>
                        ) : (
                          <>
                            Anfrage senden
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>

                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700"
                    >
                      {serverError ||
                        "Beim Senden ist etwas schiefgelaufen. Bitte erneut versuchen."}
                    </motion.p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
    </div>
  );
}

/* ----------------------------- Field shells ----------------------------- */

function FieldShell({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="field-label !mb-0">
          {label}
          {required && <span className="ml-1 text-accent-violet">*</span>}
        </label>
        {hint && !error && (
          <span className="text-[10.5px] uppercase tracking-eyebrow text-faint">
            {hint}
          </span>
        )}
      </div>
      {children}
      <FieldError id={`${htmlFor}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1.5 text-[12.5px] leading-snug text-red-300"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------- Inputs --------------------------------- */

function Field({
  label,
  name,
  type = "text",
  required,
  hint,
  placeholder,
  autoComplete,
  inputMode,
  value,
  onChange,
  onBlur,
  error,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?:
    | "none"
    | "text"
    | "tel"
    | "url"
    | "email"
    | "numeric"
    | "decimal"
    | "search";
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  className?: string;
}) {
  return (
    <FieldShell
      label={label}
      htmlFor={name}
      required={required}
      hint={hint}
      error={error}
      className={className}
    >
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`field ${error ? "field-error" : ""}`}
      />
    </FieldShell>
  );
}

function TextareaField({
  label,
  name,
  required,
  hint,
  placeholder,
  rows = 5,
  value,
  onChange,
  onBlur,
  error,
  className,
  maxLength,
  counter,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  rows?: number;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  className?: string;
  maxLength?: number;
  counter?: boolean;
}) {
  return (
    <FieldShell
      label={label}
      htmlFor={name}
      required={required}
      hint={hint}
      error={error}
      className={className}
    >
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`field resize-none ${error ? "field-error" : ""}`}
      />
      {counter && maxLength && (
        <div className="mt-1.5 flex justify-end text-[11px] text-faint">
          {value.length} / {maxLength}
        </div>
      )}
    </FieldShell>
  );
}

function SelectField({
  label,
  name,
  required,
  value,
  onChange,
  onBlur,
  error,
  className,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  className?: string;
  options: ReadonlyArray<{ value: string; label: string }>;
}) {
  const empty = !value;
  return (
    <FieldShell
      label={label}
      htmlFor={name}
      required={required}
      error={error}
      className={className}
    >
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`field-select ${error ? "field-error" : ""} ${
            empty ? "text-faint" : "text-ink"
          }`}
        >
          <option value="" disabled hidden>
            Bitte auswählen
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-elevated text-ink">
              {o.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-silver"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
    </FieldShell>
  );
}

function CheckboxField({
  name,
  checked,
  onChange,
  onBlur,
  error,
  children,
  className,
}: {
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  onBlur: () => void;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="group flex cursor-pointer items-start gap-3"
      >
        <span
          className={`relative mt-[2px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border bg-white shadow-card transition-colors ${
            error
              ? "border-red-300"
              : "border-ink/15 group-hover:border-ink/25"
          }`}
        >
          <input
            id={name}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            onBlur={onBlur}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          <motion.span
            initial={false}
            animate={{
              scale: checked ? 1 : 0.4,
              opacity: checked ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 520, damping: 26 }}
            className="absolute inset-0 flex items-center justify-center rounded-[5px] bg-accent-line"
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M5 12.5 10 17 20 7" />
            </svg>
          </motion.span>
        </span>
        <span className="text-[13px] leading-relaxed text-silver">
          {children}
        </span>
      </label>
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

/* ------------------------------- Helpers -------------------------------- */

function Spinner() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="animate-spin"
      aria-hidden
    >
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}

function SuccessPanel({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-start py-6 sm:py-10"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
        <motion.svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="m5 12.5 5 4.5 9-10"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          />
        </motion.svg>
      </span>

      <h3 className="mt-6 text-display-3 font-semibold text-ink">
        Angekommen. Danke!
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-silver">
        Ich melde mich werktags innerhalb von 48 Stunden persönlich bei Ihnen
        — meistens deutlich früher. Vielleicht schon, bevor Ihr Kaffee kalt
        wird.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="btn-ghost mt-7"
      >
        Noch eine Anfrage senden
      </button>
    </motion.div>
  );
}

function ContactCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a href={href} className="card group flex flex-col">
      <div className="text-[11px] font-medium uppercase tracking-eyebrow text-silver">
        {label}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[18px] font-medium tracking-snug-tight text-ink">
          {value}
        </span>
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-violet-50 text-accent ring-1 ring-inset ring-blue-200/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:ring-accent/40"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </div>
    </a>
  );
}
