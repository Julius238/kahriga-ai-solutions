import Section from "./Section";
import Reveal from "./anim/Reveal";
import TiltCard from "./anim/TiltCard";
import SectionAccent from "./anim/SectionAccent";
import AmbientGlow from "./anim/AmbientGlow";
import EdgeLine from "./anim/EdgeLine";
import FlowingLines from "./anim/FlowingLines";

const reasons = [
  {
    title: "Direkter Ansprechpartner",
    text: `Sie sprechen mit dem Entwickler, der Ihr Projekt baut. Kein Sales, kein Account-Manager, kein „ich frage mal in meinem Team nach" — direkter geht's nicht.`,
  },
  {
    title: "Technische Tiefe",
    text: "Moderne Webframeworks, aktuelle KI-Modelle, solide Backends — und genug Erfahrung, um zu wissen, wann welches Tool passt und wann nicht.",
  },
  {
    title: "Fokus auf Ergebnis",
    text: "Demos sind einfach. Software, die jeden Werktag um 9 Uhr funktioniert, ist die eigentliche Aufgabe — und genau dafür baue ich.",
  },
  {
    title: "Faire, transparente Preise",
    text: `Festpreis oder klarer Stundensatz, schriftlich, vor Projektstart. Keine „Aufwandsschätzung", die sich später um den Faktor drei vergrößert.`,
  },
  {
    title: "Sauberer Code",
    text: "Code, den auch andere Entwickler später lesen können. Kein Lock-in, keine technischen Altlasten — falls wir uns mal nicht mehr sehen.",
  },
  {
    title: "Verlässliche Kommunikation",
    text: `Status-Updates, bevor Sie fragen müssen. Schnelle Antworten. Und ein ehrliches „das wird länger dauern", wenn etwas länger dauert — statt Schweigen.`,
  },
];

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5 10 17 20 7" />
    </svg>
  );
}

export default function WhyMe() {
  return (
    <Section
      id="why"
      eyebrow="Warum mit mir"
      accents={
        <>
          {/* Two diagonal corner light pockets — slow opposite drift */}
          <AmbientGlow
            duration={28}
            scaleAmplitude={0.07}
            driftX={18}
            driftY={-12}
            pulse
            className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-accent-violet/[0.18] blur-[100px]"
          />
          <AmbientGlow
            duration={32}
            delay={3}
            scaleAmplitude={0.07}
            driftX={-16}
            driftY={14}
            pulse
            className="pointer-events-none absolute -bottom-24 -right-32 h-[420px] w-[420px] rounded-full bg-accent-blue/[0.18] blur-[100px]"
          />
          {/* Soft horizontal trust band — gentle scale breath */}
          <AmbientGlow
            duration={26}
            delay={1.5}
            scaleAmplitude={0.05}
            driftX={12}
            driftY={0}
            className="pointer-events-none absolute left-1/2 top-[20%] h-[320px] w-[110%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(122,90,255,0.10),transparent_72%)]"
          />
          {/* Diagonal flow descending across the section */}
          <FlowingLines
            preset="diagonal-down"
            tone="violet"
            flow
            opacity={0.6}
            className="absolute inset-0 hidden md:block"
          />
          {/* Counter-flow ascending for crossing depth */}
          <FlowingLines
            preset="diagonal-up"
            tone="blue"
            opacity={0.45}
            className="absolute inset-0 hidden lg:block"
          />
          {/* Subtle edge threads */}
          <EdgeLine side="left" tone="violet" inset={20} offset={32} />
          <EdgeLine side="right" tone="blue" inset={20} offset={32} />
          <SectionAccent side="left" color="violet" size="md" phase={2} />
          <SectionAccent side="right" color="blue" size="sm" phase={5} />
        </>
      }
      title={
        <>
          Sechs Punkte, die Sie{" "}
          <span className="text-gradient-accent">im Projekt wirklich spüren.</span>
        </>
      }
      lead="Es gibt viele, die so etwas anbieten. Das hier macht den Unterschied — vom ersten Termin bis zum laufenden Betrieb."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal key={r.title} delay={(i % 3) * 0.07}>
            <TiltCard className="card group h-full" max={6}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-violet-50 text-accent ring-1 ring-inset ring-blue-200/60">
                  <CheckIcon />
                </span>
                <h3 className="text-[16px] font-semibold tracking-snug-tight text-ink">
                  {r.title}
                </h3>
              </div>
              <p className="mt-5 text-[14.5px] leading-relaxed text-silver">
                {r.text}
              </p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
