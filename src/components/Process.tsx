"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./anim/Reveal";
import EdgeLine from "./anim/EdgeLine";
import FlowingLines from "./anim/FlowingLines";

const steps = [
  {
    n: "01",
    title: "Verstehen",
    text: "30 Minuten, in denen wir herausfinden, ob Ihr Vorhaben Sinn ergibt. Wenn nicht, sage ich es Ihnen — auch wenn das heißt, dass ich gerade keinen Auftrag bekomme.",
  },
  {
    n: "02",
    title: "Planen",
    text: "Architektur, Aufwand, Zeitplan — schwarz auf weiß. Sie bekommen ein konkretes Angebot mit Festpreis oder klarem Stundensatz. Kein Kleingedrucktes, keine Überraschungen am Monatsende.",
  },
  {
    n: "03",
    title: "Umsetzen",
    text: "Kurze Iterationen, regelmäßige Updates, früh sichtbare Ergebnisse. Sie sehen das Projekt wachsen — und können jederzeit eingreifen, bevor wir in die falsche Richtung laufen.",
  },
  {
    n: "04",
    title: "Ausliefern",
    text: "Saubere Übergabe mit Dokumentation und Onboarding. Auf Wunsch bleibe ich für Wartung und Weiterentwicklung an Bord — sonst kann auch jeder andere Entwickler nahtlos übernehmen, weil der Code lesbar ist.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 80%"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      className="relative isolate overflow-hidden py-28 sm:py-36 lg:py-44"
    >
      {/* All accents grouped + edge-faded so the section dissolves into siblings */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 fade-edges-y"
      >
        {/* Soft mesh that breathes — slow ambient pulse */}
        <motion.div
          animate={{ scale: [1, 1.04, 1], opacity: [0.5, 0.62, 0.5] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-mesh-soft"
        />

        {/* Vertical accent strip on far left suggesting flow direction */}
        <div className="pointer-events-none absolute left-[3%] top-[14%] hidden h-[72%] w-px lg:block">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-violet/35 to-transparent" />
        </div>

        {/* Flowing curves on the left edge — companions to the S-curves on the right */}
        <FlowingLines
          preset="edge-left"
          tone="violet"
          flow
          opacity={0.75}
          className="absolute inset-y-0 -left-4 hidden w-[200px] md:block"
        />

        {/* Fine edge thread on the left */}
        <EdgeLine side="left" tone="violet" inset={16} offset={42} />
        <EdgeLine side="right" tone="cyan" inset={16} offset={42} />

        {/* Decorative S-curve flow paths on the right edge */}
        <motion.svg
          viewBox="0 0 400 800"
          preserveAspectRatio="xMidYMid slice"
          animate={{ opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[420px] lg:block"
        >
          <defs>
            <linearGradient id="process-flow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B6BFF" stopOpacity="0" />
              <stop offset="30%" stopColor="#3B6BFF" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#7A5BFF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#06B5C9" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Solid base curve */}
          <path
            d="M 280 -40 C 360 180, 120 320, 220 480 S 360 620, 240 840"
            stroke="url(#process-flow)"
            strokeWidth="1.2"
            fill="none"
          />
          {/* Dashed companion curve — dashes flow along the path */}
          <path
            d="M 320 -40 C 400 200, 160 360, 260 520 S 400 660, 280 840"
            stroke="url(#process-flow)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            fill="none"
            opacity="0.7"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-28"
              dur="6s"
              repeatCount="indefinite"
            />
          </path>
        </motion.svg>
      </div>

      <div className="container-page">
        <div
          ref={ref}
          className="grid gap-14 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-20"
        >
          {/* Sticky header column */}
          <aside className="lg:sticky lg:top-32 lg:self-start lg:py-6">
            <Reveal as="span" className="block" y={12}>
              <span className="eyebrow">Prozess</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title">
                So arbeiten wir zusammen.{" "}
                <span className="text-gradient-accent">
                  Ohne Überraschungen.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="section-lead">
                Vier Schritte vom ersten Hallo bis zum fertigen Projekt.
                Schlank, ehrlich, ohne Wasserfall-Bürokratie.
              </p>
            </Reveal>

            {/* Progress indicator */}
            <Reveal delay={0.2}>
              <div className="mt-10 hidden items-center gap-4 lg:flex">
                <span className="font-mono text-[12px] text-faint">
                  Fortschritt
                </span>
                <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/[0.06]">
                  <motion.div
                    style={{ width: progress }}
                    className="absolute inset-y-0 left-0 rounded-full bg-accent-line"
                  />
                </div>
              </div>
            </Reveal>
          </aside>

          {/* Steps column */}
          <ol className="relative space-y-5 lg:space-y-6">
            {/* Animated vertical connector */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-[-22px] top-12 hidden h-[calc(100%-3rem)] w-px lg:block"
            >
              <div className="absolute inset-0 bg-ink/[0.06]" />
              <motion.div
                style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
                className="absolute inset-0 bg-accent-line"
              />
            </div>

            {steps.map((s, i) => (
              <StepCard key={s.n} step={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: { n: string; title: string; text: string };
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="card-bordered relative overflow-hidden lg:p-10"
    >
      {/* Decorative gradient ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent-violet/10 blur-3xl"
      />

      <div className="flex items-baseline justify-between gap-6">
        <span className="inline-flex h-8 items-center rounded-full bg-accent/10 px-3 font-mono text-[12px] font-semibold tracking-snug-tight text-accent">
          {step.n}
        </span>
        <div className="hairline flex-1" />
        <span className="font-mono text-[11px] uppercase tracking-eyebrow text-faint">
          Schritt {index + 1} / 4
        </span>
      </div>

      <h3 className="mt-10 text-display-3 font-semibold tracking-snug-tight text-ink">
        {step.title}
      </h3>
      <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-silver">
        {step.text}
      </p>
    </motion.li>
  );
}
