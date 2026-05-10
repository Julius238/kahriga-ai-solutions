"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";
import RevealText from "./anim/RevealText";
import MagneticButton from "./anim/MagneticButton";
import HeroFloatingCards from "./anim/HeroFloatingCards";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();

  // Mouse parallax for orbs (desktop only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18, mass: 1 });
  const smy = useSpring(my, { stiffness: 60, damping: 18, mass: 1 });

  // Scroll parallax for layers
  const { scrollY } = useScroll();
  const yMesh = useTransform(scrollY, [0, 800], [0, 140]);
  const yGrid = useTransform(scrollY, [0, 800], [0, -40]);
  const yContent = useTransform(scrollY, [0, 600], [0, -28]);

  const smx2 = useTransform(smx, (v) => v * -0.6);
  const smy2 = useTransform(smy, (v) => v * -0.6);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 70);
      my.set((e.clientY / window.innerHeight - 0.5) * 60);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-28 pt-32 sm:pb-32 sm:pt-40 lg:pb-40 lg:pt-48"
    >
      {/* === Background atmosphere — soft bottom mask blends into next section === */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)]"
      >
        {/* Static base mesh, vertical scroll parallax */}
        <motion.div
          style={{ y: yMesh }}
          className="absolute inset-x-0 top-0 h-[120%] bg-mesh-hero"
        />

        {/* Grid texture */}
        <motion.div
          style={{ y: yGrid }}
          className="absolute inset-0 bg-grid"
        />

        {/* Animated, breathing orbs (mouse parallax + continuous motion) */}
        <motion.div
          style={{ x: smx, y: smy }}
          className="absolute -left-40 top-[6%] h-[520px] w-[700px]"
        >
          <motion.div
            animate={{
              scale: [1, 1.18, 0.95, 1],
              x: [0, 60, -30, 0],
              y: [0, -40, 30, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-accent-blue/45 blur-[120px]"
          />
        </motion.div>

        <motion.div
          style={{ x: smx2, y: smy2 }}
          className="absolute -right-32 top-[10%] h-[420px] w-[500px]"
        >
          <motion.div
            animate={{
              scale: [1.05, 0.95, 1.15, 1.05],
              x: [0, -40, 30, 0],
              y: [0, 50, -20, 0],
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-accent-violet/40 blur-[110px]"
          />
        </motion.div>

        <motion.div
          style={{ x: smx, y: smy }}
          className="absolute left-[18%] top-[45%] h-[360px] w-[360px]"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 0.9, 1],
              x: [0, 30, -50, 0],
              y: [0, -30, 40, 0],
            }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-accent-cyan/35 blur-[110px]"
          />
        </motion.div>

        <motion.div
          style={{ x: smx2, y: smy2 }}
          className="absolute right-[22%] top-[52%] h-[300px] w-[300px]"
        >
          <motion.div
            animate={{
              scale: [0.95, 1.15, 1, 0.95],
              x: [0, -30, 40, 0],
              y: [0, 30, -40, 0],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-accent-pink/28 blur-[100px]"
          />
        </motion.div>

      </div>

      {/* === Floating UI cards (desktop only) ========================== */}
      <HeroFloatingCards />

      {/* === Content =================================================== */}
      <motion.div style={{ y: yContent }} className="container-page relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease }}
            className="badge"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Freelance Entwicklung & KI-Automation
          </motion.span>

          {/* H1 — word-stagger, two lines */}
          <h1
            id="hero-title"
            className="mt-7 text-display-1 font-semibold text-ink"
          >
            <RevealText immediate delay={0.55} className="block">
              Software, die wirkt.
            </RevealText>
            <RevealText
              immediate
              delay={0.78}
              className="block text-gradient-accent"
            >
              Automation, die bleibt.
            </RevealText>
          </h1>

          {/* Lead */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease }}
            className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-silver sm:text-xl"
          >
            Ich baue Webseiten, Software und KI-Automatisierungen — individuell
            entwickelt für alle, die digital einen Schritt vorausgehen wollen,
            ohne dabei durch sieben Folien-Decks zu müssen.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3, ease }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton href="#contact" className="btn-primary">
              Kostenloses Erstgespräch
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
            </MagneticButton>
            <MagneticButton href="#services" className="btn-ghost" strength={8}>
              Leistungen ansehen
            </MagneticButton>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            className="mt-7 text-[13px] text-muted"
          >
            Für Privatpersonen, Startups und Mittelstand · Antwort meist
            innerhalb von 24 Stunden
          </motion.p>
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.55, ease }}
          className="mx-auto mt-20 w-full max-w-4xl overflow-hidden rounded-2xl border border-ink/[0.06] bg-white shadow-elevated sm:mt-24"
        >
          <div className="grid grid-cols-2 gap-px bg-ink/[0.06] sm:grid-cols-4">
            {[
              { k: "Maßgeschneidert", v: "kein Baukasten" },
              { k: "< 48h", v: "Antwort, oft schneller" },
              { k: "Direkt", v: "kein Sales dazwischen" },
              { k: "DACH", v: "Region & Sprache" },
            ].map((s) => (
              <div key={s.v} className="bg-white px-5 py-6 text-left">
                <div className="text-[18px] font-semibold tracking-snug-tight text-ink">
                  {s.k}
                </div>
                <div className="mt-1.5 text-[11px] uppercase tracking-eyebrow text-muted">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.95 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto flex justify-center"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-ink/15 bg-white/60 p-1 backdrop-blur-md">
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: [0.42, 0, 0.58, 1],
            }}
            className="h-1.5 w-1 rounded-full bg-muted"
          />
        </div>
      </motion.div>
    </section>
  );
}
