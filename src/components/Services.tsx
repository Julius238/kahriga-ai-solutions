import { ReactNode } from "react";
import Reveal from "./anim/Reveal";
import RevealText from "./anim/RevealText";
import TiltCard from "./anim/TiltCard";
import SectionAccent from "./anim/SectionAccent";
import AmbientGlow from "./anim/AmbientGlow";
import EdgeLine from "./anim/EdgeLine";
import FlowingLines from "./anim/FlowingLines";

/* ============================================================== Icons === */

const ICONS = {
  website: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" strokeLinecap="round" />
      <circle cx="6.5" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="9" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  webapp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="m8 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m16 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m14 4-4 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chatbot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="M21 12a9 9 0 0 1-13 8L3 21l1-5A9 9 0 1 1 21 12Z"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="12" r="0.8" fill="currentColor" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      <circle cx="15" cy="12" r="0.8" fill="currentColor" />
    </svg>
  ),
  automation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M21 12a9 9 0 1 1-3-6.7" strokeLinecap="round" />
      <path d="M21 4v5h-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 10h18" strokeLinecap="round" />
      <path d="M10 21V10" strokeLinecap="round" />
    </svg>
  ),
  internal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2-.5-.5-2 2.4-2.4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  ),
  custom: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"
        strokeLinejoin="round"
      />
      <path d="M19 14v4M17 16h4M5 16v3M3.5 17.5h3" strokeLinecap="round" />
    </svg>
  ),
};

const TONES = {
  blue:
    "from-blue-50 to-blue-100/60 text-accent-blue ring-1 ring-inset ring-blue-200/60",
  violet:
    "from-violet-50 to-violet-100/60 text-accent-violet ring-1 ring-inset ring-violet-200/60",
  cyan:
    "from-cyan-50 to-cyan-100/70 text-accent-cyan ring-1 ring-inset ring-cyan-200/60",
};

type Tone = keyof typeof TONES;

/* =========================================================== Standard === */

type StandardServiceProps = {
  title: string;
  description: string;
  bullets?: string[];
  tone: Tone;
  icon: ReactNode;
  className?: string;
  index: number;
};

function StandardCard({
  title,
  description,
  bullets,
  tone,
  icon,
  className = "",
  index,
}: StandardServiceProps) {
  return (
    <Reveal className={className} delay={(index % 3) * 0.07}>
      <TiltCard className="card group flex h-full flex-col" max={6}>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${TONES[tone]}`}
          >
            <span className="block h-5 w-5">{icon}</span>
          </div>
          <h3 className="text-[18px] font-semibold tracking-snug-tight text-ink">
            {title}
          </h3>
        </div>

        <p className="mt-5 text-[14.5px] leading-relaxed text-silver">
          {description}
        </p>

        {bullets && bullets.length > 0 ? (
          <>
            <div className="mt-5 hairline" />
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-ink/[0.08] bg-white px-2.5 py-1 text-[11.5px] font-medium text-ink2 shadow-card"
                >
                  {b}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </TiltCard>
    </Reveal>
  );
}

/* =========================================================== Featured === */

function FeaturedCard() {
  return (
    <Reveal className="lg:col-span-7 lg:row-span-2" delay={0.05}>
      <TiltCard className="group relative h-full overflow-hidden rounded-[26px]" max={5}>
        {/* Premium gradient border + soft tinted bg */}
        <div
          className="relative h-full rounded-[26px] p-7 sm:p-9 lg:p-10"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #FAFBFE 60%, #F4F2FE 100%) padding-box, linear-gradient(135deg, rgba(59,107,255,0.40), rgba(122,90,255,0.30) 50%, rgba(6,181,201,0.30)) border-box",
            border: "1px solid transparent",
            boxShadow:
              "0 1px 2px 0 rgba(15,23,42,0.04), 0 24px 60px -24px rgba(122,90,255,0.30)",
          }}
        >
          {/* Decorative inner glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-violet/15 blur-[80px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent-blue/12 blur-[80px]"
          />

          {/* Tag */}
          <div className="relative flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/[0.08] bg-white/85 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-eyebrow text-accent shadow-card backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Highlight
            </span>
            <span className="text-[10.5px] font-medium uppercase tracking-eyebrow text-faint">
              Flagship-Disziplin
            </span>
          </div>

          {/* Headline */}
          <h3 className="relative mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.15] tracking-tightest text-ink">
            KI-Automatisierungen
          </h3>

          {/* Lead */}
          <p className="relative mt-4 max-w-xl text-[15.5px] leading-relaxed text-silver">
            Automation für Aufgaben, die niemand vermissen wird. Weniger Klicks,
            weniger Excel-Pingpong, weniger Tippfehler um 22 Uhr — mehr Zeit für
            das, wofür dein Team eigentlich da ist.
          </p>

          {/* Mini workflow visualization */}
          <div className="relative mt-7">
            <FlowDiagram />
          </div>

          {/* Capability tags */}
          <div className="relative mt-6 flex flex-wrap gap-1.5">
            {[
              "Workflow-Automation",
              "System-Integrationen",
              "LLM-gestützte Logik",
              "Reporting & Alerts",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink/[0.08] bg-white px-2.5 py-1 text-[11.5px] font-medium text-ink2 shadow-card"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

function FlowDiagram() {
  const nodes = [
    {
      label: "Trigger",
      sub: "Webhook · E-Mail · Form",
      color: "#3B6BFF",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
        </svg>
      ),
    },
    {
      label: "KI-Logik",
      sub: "Klassifizieren · Extrahieren",
      color: "#7A5BFF",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
        </svg>
      ),
    },
    {
      label: "Aktion",
      sub: "CRM · Slack · Mail",
      color: "#06B5C9",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12.5 5 4.5 9-10" />
        </svg>
      ),
    },
  ];

  return (
    <div className="rounded-2xl border border-ink/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-md">
      <div className="grid grid-cols-3 items-stretch gap-3">
        {nodes.map((n, i) => (
          <div key={n.label} className="relative">
            <div className="flex flex-col items-center text-center">
              {/* Node */}
              <span
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset"
                style={{
                  backgroundColor: `${n.color}10`,
                  color: n.color,
                  borderColor: `${n.color}30`,
                  // @ts-expect-error - Tailwind ring color
                  "--tw-ring-color": `${n.color}25`,
                }}
              >
                {n.icon}
              </span>
              <div className="mt-3 text-[12.5px] font-semibold tracking-snug-tight text-ink">
                {n.label}
              </div>
              <div className="mt-0.5 text-[10.5px] leading-snug text-muted">
                {n.sub}
              </div>
            </div>

            {/* Connector — between this and the next node */}
            {i < nodes.length - 1 ? (
              <svg
                aria-hidden
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-[calc(50%+24px)] top-6 hidden h-3 w-[calc(100%-24px)] sm:block"
              >
                <defs>
                  <linearGradient id={`grad-${i}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={nodes[i].color} stopOpacity="0.6" />
                    <stop offset="100%" stopColor={nodes[i + 1].color} stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="6"
                  x2="100"
                  y2="6"
                  stroke={`url(#grad-${i})`}
                  strokeWidth="1.2"
                  strokeDasharray="4 5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-18"
                    dur="1s"
                    repeatCount="indefinite"
                  />
                </line>
              </svg>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================== Section === */

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden py-28 sm:py-36 lg:py-44"
    >
      {/* === Decoration ============================================== */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 fade-edges-y"
      >
        {/* Soft tech grid pattern with center fade */}
        <div className="bg-grid-soft mask-radial-soft pointer-events-none absolute inset-0 opacity-50" />

        {/* Top accent strip */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />

        {/* Lower-third soft glow that drifts subtly behind the card grid */}
        <AmbientGlow
          duration={32}
          scaleAmplitude={0.08}
          driftX={-22}
          driftY={14}
          pulse
          className="pointer-events-none absolute left-1/2 top-[55%] h-[420px] w-[80%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(96,211,224,0.10),transparent_70%)]"
        />

        {/* Wide top halo behind the headline */}
        <AmbientGlow
          duration={26}
          delay={1.5}
          scaleAmplitude={0.05}
          driftX={16}
          driftY={-8}
          pulse
          className="pointer-events-none absolute left-1/2 top-[12%] h-[300px] w-[110%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(122,90,255,0.10),transparent_72%)]"
        />

        {/* Wide connecting flow that passes behind the bento grid */}
        <FlowingLines
          preset="connecting"
          tone="mixed"
          flow
          opacity={0.65}
          className="absolute inset-x-0 top-[30%] hidden h-[60%] md:block"
        />
        {/* Subtle weave below the cards */}
        <FlowingLines
          preset="weave"
          tone="cyan"
          opacity={0.45}
          className="absolute inset-x-0 bottom-0 hidden h-[40%] md:block"
        />

        {/* Edge threads on both sides */}
        <EdgeLine side="left" tone="cyan" inset={22} offset={32} />
        <EdgeLine side="right" tone="violet" inset={22} offset={32} />

        <SectionAccent side="right" color="cyan" size="lg" phase={1} />
        <SectionAccent side="left" color="pink" size="md" phase={4} />
      </div>

      <div className="container-page relative">
        {/* === Header — centered, hero-grade impact ===================== */}
        <header className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="block" y={12}>
            <span className="badge">
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Was ich für dich baue
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04] tracking-tightest text-ink">
              Was ich für dich baue —{" "}
              <span className="text-gradient-accent">
                und warum es dir Arbeit abnimmt.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-silver sm:text-lg">
              Software, die nicht nur hübsch aussieht, sondern jeden Werktag
              liefert. Ich entwickle Lösungen, die nicht nur sauber aussehen,
              sondern Prozesse vereinfachen, Zeit sparen und im Alltag wirklich
              nützlich sind.
            </p>
          </Reveal>
        </header>

        {/* === Bento grid ============================================== */}
        <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:auto-rows-[minmax(220px,auto)]">
          {/* Featured — KI-Automation, takes 2 rows */}
          <FeaturedCard />

          {/* Top right pair */}
          <StandardCard
            index={0}
            tone="blue"
            icon={ICONS.website}
            title="Moderne Webseiten"
            description="Webseiten, die nicht nur hübsch aussehen, sondern Vertrauen schaffen. Schnell, suchmaschinenfreundlich, auf jedem Gerät."
            bullets={["Marketing-Sites", "Landing Pages"]}
            className="lg:col-span-5"
          />
          <StandardCard
            index={1}
            tone="cyan"
            icon={ICONS.chatbot}
            title="KI-Chatbots"
            description="Chatbots, die mehr können als freundlich blinken. Trainiert auf deinen Daten — antworten 24/7 da, wo es spürbar entlastet."
            bullets={["Support", "Lead-Qualifizierung", "Wissensdatenbank"]}
            className="lg:col-span-5"
          />

          {/* Mid row — three equal cards */}
          <StandardCard
            index={2}
            tone="violet"
            icon={ICONS.webapp}
            title="Webanwendungen"
            description="Software für echte Workflows. Sauber gebaut, jeden Tag im Einsatz, so individuell wie deine Prozesse."
            bullets={["Web-Apps", "Kundenportale"]}
            className="lg:col-span-4"
          />
          <StandardCard
            index={0}
            tone="blue"
            icon={ICONS.dashboard}
            title="Dashboards"
            description="Damit Zahlen nicht in Excel-Tabellen verschwinden. Klar, schnell, alltagstauglich — direkt einsatzbereit."
            bullets={["Reporting", "Live-Charts"]}
            className="lg:col-span-4"
          />
          <StandardCard
            index={1}
            tone="cyan"
            icon={ICONS.data}
            title="Datenverarbeitung"
            description="Pipelines und Schnittstellen, die nachts genauso brav laufen wie tagsüber. Saubere Daten als Basis für alles weitere."
            bullets={["ETL", "APIs", "Migration"]}
            className="lg:col-span-4"
          />

          {/* Bottom row — two wider cards */}
          <StandardCard
            index={2}
            tone="violet"
            icon={ICONS.internal}
            title="Interne Tools"
            description="Tools, die dein Team tatsächlich gerne benutzt. Maßgeschneidert für eure Prozesse — nicht für eine Demo-Präsentation."
            bullets={["Admin-Panels", "Custom-Workflows", "Auswertungen"]}
            className="lg:col-span-6"
          />
          <StandardCard
            index={0}
            tone="blue"
            icon={ICONS.custom}
            title="Individuelle Softwarelösungen"
            description="Wenn nichts von der Stange passt, baue ich passgenau. Vom ersten Konzept bis zum produktiven Betrieb — und gerne darüber hinaus."
            bullets={["Auf Anfrage", "End-to-End", "Wartung optional"]}
            className="lg:col-span-6"
          />
        </div>

        {/* === Closing line ============================================ */}
        <Reveal delay={0.1}>
          <p className="mt-14 text-center text-[14.5px] text-silver">
            Etwas vermisst? Ich baue auch das, was hier nicht steht — solange es
            technisch sinnvoll ist.{" "}
            <a
              href="#contact"
              className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Reden wir kurz darüber.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
