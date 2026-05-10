import Section from "./Section";
import Reveal from "./anim/Reveal";
import SectionAccent from "./anim/SectionAccent";
import AmbientGlow from "./anim/AmbientGlow";
import EdgeLine from "./anim/EdgeLine";
import FlowingLines from "./anim/FlowingLines";

const values = [
  {
    title: "Pragmatisch",
    text: "Ich baue, was Sie wirklich brauchen — und nichts, was später jemand wieder ausbauen muss.",
    color: "from-accent-blue to-accent-violet",
  },
  {
    title: "Transparent",
    text: "Klare Preise. Ehrliche Einschätzungen. Updates, bevor Sie nachfragen müssen.",
    color: "from-accent-violet to-accent-cyan",
  },
  {
    title: "Nachhaltig",
    text: "Sauberer Code, dokumentierte Architektur. Damit Ihre Lösung auch funktioniert, wenn ich gerade Urlaub habe.",
    color: "from-accent-cyan to-accent-blue",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="Über Kahriga AI Solutions"
      accents={
        <>
          {/* Wide horizontal halo band — atmospheric, no dots */}
          <AmbientGlow
            duration={28}
            scaleAmplitude={0.06}
            driftX={20}
            driftY={-10}
            pulse
            className="pointer-events-none absolute left-1/2 top-[26%] h-[360px] w-[140%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(122,162,255,0.13),transparent_72%)]"
          />
          {/* Flowing curves on the left edge */}
          <FlowingLines
            preset="edge-left"
            tone="blue"
            flow
            opacity={0.85}
            className="absolute inset-y-0 -left-4 hidden w-[180px] md:block"
          />
          {/* Flowing curves on the right edge */}
          <FlowingLines
            preset="edge-right"
            tone="violet"
            opacity={0.6}
            className="absolute inset-y-0 -right-4 hidden w-[160px] md:block"
          />
          {/* Subtle edge threads */}
          <EdgeLine side="left" tone="blue" inset={20} offset={24} />
          <EdgeLine side="right" tone="violet" inset={20} offset={24} />
          <SectionAccent side="left" color="blue" size="lg" phase={0} />
          <SectionAccent side="right" color="violet" size="md" phase={3} />
        </>
      }
      title={
        <>
          Ein Entwickler.{" "}
          <span className="text-gradient-accent">Kein Vertrieb dazwischen.</span>
        </>
      }
      lead="Hinter Kahriga AI Solutions steckt eine Person: Julius Eggert. Ich entwickle Software, Webseiten und KI-Automatisierungen für Unternehmen, die digital weiterkommen wollen — und gebe Ihnen meistens noch in dieser Woche eine ehrliche Einschätzung."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal as="article" className="card-bordered">
          <h3 className="text-display-3 font-semibold text-ink">Was ich tue</h3>
          <p className="mt-4 text-[16px] leading-relaxed text-silver">
            Webseiten, die Eindruck machen. Webanwendungen, die täglich laufen.
            KI-Chatbots, die wirklich helfen. Und Automatisierungen, die ein
            paar Aufgaben aus Ihrem Alltag streichen — die guten zuerst.
          </p>
        </Reveal>

        <Reveal as="article" className="card-bordered" delay={0.1}>
          <h3 className="text-display-3 font-semibold text-ink">
            Wie ich arbeite
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-silver">
            Sie sprechen mit dem Entwickler, der Ihr Projekt baut. Kein
            Account-Manager, kein Sales-Layer, keine Folien-Decks im
            Wochentakt. Stattdessen: ehrliche Einschätzungen, schnelle
            Antworten und Code, den auch andere noch lesen können.
          </p>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} className="card" delay={0.05 + i * 0.07}>
            <div className="flex items-center gap-2.5">
              <span
                className={`h-2 w-2 rounded-full bg-gradient-to-br ${v.color}`}
              />
              <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-ink">
                {v.title}
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-silver">
              {v.text}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
