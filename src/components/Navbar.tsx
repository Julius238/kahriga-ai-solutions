"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./anim/MagneticButton";

const links = [
  { href: "/#about", label: "Über mich" },
  { href: "/#services", label: "Leistungen" },
  { href: "/#process", label: "Prozess" },
  { href: "/#why", label: "Warum mit mir" },
  { href: "/#contact", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/75 backdrop-blur-2xl"
            : "bg-transparent backdrop-blur-0"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-ink/[0.07] transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <nav className="container-page flex h-[68px] items-center justify-between">
          <a
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Kahriga AI Solutions — Startseite"
          >
            <span
              aria-hidden
              className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-[10px] bg-accent-line text-[12px] font-bold tracking-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.30),0_4px_12px_-4px_rgba(59,107,255,0.45)]"
            >
              K
            </span>
            <span className="text-[15px] font-semibold tracking-snug-tight text-ink">
              Kahriga
              <span className="font-medium text-silver"> AI Solutions</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative inline-block px-3.5 py-2 text-[13.5px] font-medium text-silver transition-colors hover:text-ink"
                >
                  <span className="relative z-10">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <MagneticButton
              href="/#contact"
              className="btn-primary !h-10 px-5 text-[13.5px]"
              strength={8}
            >
              Anfrage senden
            </MagneticButton>
          </div>

          <button
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn-icon md:hidden"
          >
            <span className="sr-only">Menü</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <path d="m6 6 12 12" />
                  <path d="M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 top-[68px] bg-white/70 backdrop-blur-xl transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`fixed inset-x-0 top-[68px] origin-top px-6 transition-all duration-300 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          <ul className="mt-3 flex flex-col gap-1 rounded-2xl border border-ink/[0.08] bg-white p-2 shadow-elevated">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-elevated"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="px-2 pb-2 pt-2">
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Anfrage senden
              </a>
            </li>
          </ul>
        </div>
      </div>
    </motion.header>
  );
}
