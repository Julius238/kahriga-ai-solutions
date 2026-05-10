"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ReactNode, useEffect } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroFloatingCards() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Three depth layers — different springs for depth illusion
  const sx1 = useSpring(mx, { stiffness: 50, damping: 18, mass: 1 });
  const sy1 = useSpring(my, { stiffness: 50, damping: 18, mass: 1 });
  const sx2 = useSpring(mx, { stiffness: 70, damping: 20, mass: 1 });
  const sy2 = useSpring(my, { stiffness: 70, damping: 20, mass: 1 });
  const sx3 = useSpring(mx, { stiffness: 90, damping: 22, mass: 1 });
  const sy3 = useSpring(my, { stiffness: 90, damping: 22, mass: 1 });

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 60);
      my.set((e.clientY / window.innerHeight - 0.5) * 50);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden lg:block"
    >
      {/* Card 1 — Chatbot, top-left */}
      <motion.div
        style={{ x: sx1, y: sy1 }}
        className="absolute left-[3%] top-[16%] w-[256px]"
      >
        <FloatingFrame delay={1.45} rotate={-6} duration={7} range={14}>
          <ChatbotCard />
        </FloatingFrame>
      </motion.div>

      {/* Card 2 — Dashboard, top-right */}
      <motion.div
        style={{ x: sx2, y: sy2 }}
        className="absolute right-[3%] top-[14%] w-[260px]"
      >
        <FloatingFrame delay={1.6} rotate={5} duration={9} range={16}>
          <DashboardCard />
        </FloatingFrame>
      </motion.div>

      {/* Card 3 — Workflow, bottom-right */}
      <motion.div
        style={{ x: sx3, y: sy3 }}
        className="absolute right-[6%] top-[58%] w-[260px]"
      >
        <FloatingFrame delay={1.75} rotate={4} duration={8} range={12}>
          <WorkflowCard />
        </FloatingFrame>
      </motion.div>

      {/* Card 4 — Code, bottom-left */}
      <motion.div
        style={{ x: sx2, y: sy2 }}
        className="absolute left-[5%] top-[60%] w-[240px]"
      >
        <FloatingFrame delay={1.9} rotate={-5} duration={10} range={14}>
          <CodeCard />
        </FloatingFrame>
      </motion.div>
    </div>
  );
}

function FloatingFrame({
  children,
  rotate,
  delay,
  duration,
  range,
}: {
  children: ReactNode;
  rotate: number;
  delay: number;
  duration: number;
  range: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: rotate * 1.4 }}
      animate={{
        opacity: 1,
        y: [0, -range, 0],
        rotate,
      }}
      transition={{
        opacity: { duration: 1, delay, ease },
        rotate: { duration: 1.2, delay, ease },
        y: {
          duration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
          delay: delay + 0.8,
        },
      }}
    >
      {children}
    </motion.div>
  );
}

function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-ink/[0.06] bg-white/85 shadow-elevated backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================== Card variants ============================ */

function ChatbotCard() {
  return (
    <GlassCard className="p-3.5">
      <div className="flex items-center gap-2 border-b border-ink/[0.06] pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-line text-[10px] font-bold text-white">
          K
        </span>
        <div className="flex-1">
          <div className="text-[12px] font-semibold leading-none text-ink">
            Kahriga Bot
          </div>
          <div className="mt-1 text-[10px] text-muted">Online · antwortet</div>
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      </div>
      <div className="mt-3 space-y-2">
        <div className="ml-6 rounded-2xl rounded-tr-sm bg-ink px-3 py-2 text-[12px] leading-snug text-white">
          Wann ist mein nächster Termin?
        </div>
        <div className="mr-6 rounded-2xl rounded-tl-sm bg-elevated px-3 py-2 text-[12px] leading-snug text-ink">
          Mittwoch, 14:30 Uhr — alles bestätigt.
        </div>
        <div className="mr-6 inline-flex items-center gap-1 rounded-2xl rounded-tl-sm bg-elevated px-3 py-2.5">
          <Dot delay={0} />
          <Dot delay={0.18} />
          <Dot delay={0.36} />
        </div>
      </div>
    </GlassCard>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      animate={{ opacity: [0.25, 1, 0.25] }}
      transition={{ duration: 1.1, repeat: Infinity, delay, ease: "easeInOut" }}
      className="h-1.5 w-1.5 rounded-full bg-faint"
    />
  );
}

function DashboardCard() {
  const bars = [38, 60, 32, 75, 50, 92, 68];
  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-eyebrow text-muted">
            Aktive Aufträge
          </div>
          <div className="mt-1 text-[20px] font-semibold tracking-snug-tight text-ink">
            142
          </div>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
          +12,4 %
        </span>
      </div>
      <div className="mt-4 flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, delay: 1.9 + i * 0.06, ease }}
            style={{ height: `${h}%`, transformOrigin: "bottom" }}
            className={`flex-1 rounded-[3px] ${
              i === 5
                ? "bg-gradient-to-t from-accent-blue to-accent-violet"
                : "bg-ink/[0.10]"
            }`}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-faint">
        <span>Mo</span>
        <span>Di</span>
        <span>Mi</span>
        <span>Do</span>
        <span>Fr</span>
        <span>Sa</span>
        <span>So</span>
      </div>
    </GlassCard>
  );
}

function WorkflowCard() {
  return (
    <GlassCard className="p-4">
      <div className="text-[10px] font-semibold uppercase tracking-eyebrow text-muted">
        Automation
      </div>
      <div className="mt-1 text-[12.5px] font-medium leading-snug text-ink">
        Anfrage → CRM → Slack-Alarm
      </div>
      <div className="mt-4">
        <FlowDiagram />
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-muted">
        <span>läuft seit 4 Tagen</span>
        <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-600">
          aktiv
        </span>
      </div>
    </GlassCard>
  );
}

function FlowDiagram() {
  return (
    <svg
      viewBox="0 0 220 56"
      className="w-full"
      role="img"
      aria-label="Automation flow"
    >
      <defs>
        <linearGradient id="flow-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B6BFF" />
          <stop offset="50%" stopColor="#7A5BFF" />
          <stop offset="100%" stopColor="#06B5C9" />
        </linearGradient>
      </defs>

      {/* Animated dashed connection */}
      <line
        x1="32"
        y1="28"
        x2="190"
        y2="28"
        stroke="url(#flow-grad)"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        strokeLinecap="round"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-20"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </line>

      {/* Node 1 — trigger */}
      <g>
        <circle cx="32" cy="28" r="11" fill="#fff" stroke="#3B6BFF" strokeWidth="1.5" />
        <path
          d="M28 28h8M32 24v8"
          stroke="#3B6BFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Node 2 — process */}
      <g>
        <circle cx="111" cy="28" r="11" fill="#fff" stroke="#7A5BFF" strokeWidth="1.5" />
        <circle cx="111" cy="28" r="3.5" fill="#7A5BFF" />
        <circle cx="111" cy="28" r="6" fill="none" stroke="#7A5BFF" strokeWidth="1" strokeDasharray="2 2" />
      </g>

      {/* Node 3 — done */}
      <g>
        <circle cx="190" cy="28" r="11" fill="#fff" stroke="#06B5C9" strokeWidth="1.5" />
        <path
          d="m186 28 3 3 6-6"
          stroke="#06B5C9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

function CodeCard() {
  return (
    <GlassCard className="p-3.5">
      <div className="flex items-center gap-1.5 border-b border-ink/[0.06] pb-2.5">
        <span className="h-2 w-2 rounded-full bg-red-300" />
        <span className="h-2 w-2 rounded-full bg-amber-300" />
        <span className="h-2 w-2 rounded-full bg-emerald-300" />
        <span className="ml-2 font-mono text-[10px] text-muted">
          api/contact.ts
        </span>
      </div>
      <pre className="mt-3 overflow-hidden font-mono text-[10.5px] leading-[1.6] text-ink">
        <span className="text-violet-600">export async function</span>{" "}
        <span className="text-blue-600">POST</span>(req) {"{"}
        {"\n  "}
        <span className="text-violet-600">const</span> data ={" "}
        <span className="text-violet-600">await</span> req.json();
        {"\n  "}
        <span className="text-muted">// honeypot ✓ · validated ✓</span>
        {"\n  "}
        <span className="text-violet-600">return</span>{" "}
        <span className="text-blue-600">json</span>({"{ ok: "}
        <span className="text-emerald-600">true</span>
        {" }"});
        {"\n}"}
      </pre>
    </GlassCard>
  );
}
