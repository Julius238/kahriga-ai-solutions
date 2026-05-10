import { owner, siteName } from "@/lib/site";

const navLinks = [
  { href: "/#about", label: "Über mich" },
  { href: "/#services", label: "Leistungen" },
  { href: "/#process", label: "Prozess" },
  { href: "/#why", label: "Warum mit mir" },
  { href: "/#contact", label: "Kontakt" },
];

const legalLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* Soft top fade — eases the transition out of the Contact glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-[#F4F7FE]"
      />
      <div className="section-divider mx-auto max-w-[1200px]" />
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="/"
              aria-label={`${siteName} — Startseite`}
              className="inline-flex items-center gap-2.5"
            >
              <span
                aria-hidden
                className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-accent-line text-[12px] font-bold tracking-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
              >
                K
              </span>
              <span className="text-[15px] font-medium tracking-snug-tight text-ink">
                Kahriga
                <span className="text-silver"> AI Solutions</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-silver">
              Freelance Software, Webseiten und KI-Automation. Mit Hand und
              Verstand gebaut — von einer Person, nicht von einem Großbüro.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer-Navigation" className="md:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-eyebrow text-silver">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-[14.5px]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-silver transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + Legal */}
          <div className="md:col-span-4">
            <h2 className="text-[11px] font-medium uppercase tracking-eyebrow text-silver">
              Kontakt
            </h2>
            <address className="mt-5 space-y-1.5 text-[14.5px] not-italic text-silver">
              <div>
                <a
                  href={`mailto:${owner.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {owner.email}
                </a>
              </div>
              <div>
                <a
                  href={`tel:${owner.phone}`}
                  className="transition-colors hover:text-ink"
                >
                  {owner.phoneDisplay}
                </a>
              </div>
            </address>

            <h2 className="mt-8 text-[11px] font-medium uppercase tracking-eyebrow text-silver">
              Rechtliches
            </h2>
            <ul className="mt-5 space-y-3 text-[14.5px]">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-silver transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-8 text-[12.5px] text-muted sm:flex-row sm:items-center">
          <div>
            © {year} {siteName}. Alle Rechte vorbehalten.
          </div>
          <div>{owner.name} · {owner.street}</div>
        </div>
      </div>
    </footer>
  );
}
