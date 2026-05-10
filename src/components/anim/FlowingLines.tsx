"use client";

import { useReducedMotion } from "framer-motion";

type Preset =
  | "edge-left"
  | "edge-right"
  | "arch-top"
  | "diagonal-down"
  | "diagonal-up"
  | "connecting"
  | "weave";

type Tone = "blue" | "violet" | "cyan" | "mixed";

type Props = {
  preset: Preset;
  tone?: Tone;
  className?: string;
  /** Add subtle dashed flow animation on accent path */
  flow?: boolean;
  /** Overall opacity multiplier */
  opacity?: number;
};

const TONE_MAP: Record<Tone, { primary: string; secondary: string; glow: string }> = {
  blue: { primary: "#3B6BFF", secondary: "#7A5BFF", glow: "rgba(59,107,255,0.45)" },
  violet: { primary: "#7A5BFF", secondary: "#06B5C9", glow: "rgba(122,90,255,0.45)" },
  cyan: { primary: "#06B5C9", secondary: "#3B6BFF", glow: "rgba(6,181,201,0.45)" },
  mixed: { primary: "#7A5BFF", secondary: "#06B5C9", glow: "rgba(122,90,255,0.4)" },
};

type PathConfig = {
  d: string;
  width: number;
  opacity: number;
  dash?: string;
  /** Use secondary color (for "mixed"/multi-tone variation) */
  altColor?: boolean;
  animate?: boolean;
  animDist?: number;
  animDur?: number;
};

type PresetConfig = {
  viewBox: string;
  preserveAspectRatio?: string;
  paths: PathConfig[];
};

const PRESETS: Record<Preset, PresetConfig> = {
  /* === Edge curves on the left ============================================ */
  "edge-left": {
    viewBox: "0 0 200 1000",
    preserveAspectRatio: "xMinYMid slice",
    paths: [
      // wide soft outer glow
      {
        d: "M 30 100 C 80 350 0 600 40 800 S 80 1000 30 1000",
        width: 6,
        opacity: 0.06,
      },
      // primary curve
      {
        d: "M 60 0 C 110 200 30 400 60 600 S 110 1000 60 1000",
        width: 1.4,
        opacity: 0.45,
      },
      // animated dashed accent
      {
        d: "M 90 -20 C 140 280 50 480 90 700 S 140 1020 90 1020",
        width: 0.8,
        opacity: 0.65,
        dash: "4 8",
        animate: true,
        animDist: 36,
        animDur: 5,
      },
      // thin inner accent
      {
        d: "M 130 60 C 170 300 110 500 145 700",
        width: 0.5,
        opacity: 0.4,
        altColor: true,
      },
    ],
  },

  /* === Edge curves on the right =========================================== */
  "edge-right": {
    viewBox: "0 0 200 1000",
    preserveAspectRatio: "xMaxYMid slice",
    paths: [
      {
        d: "M 170 100 C 120 350 200 600 160 800 S 120 1000 170 1000",
        width: 6,
        opacity: 0.06,
      },
      {
        d: "M 140 0 C 90 200 170 400 140 600 S 90 1000 140 1000",
        width: 1.4,
        opacity: 0.45,
      },
      {
        d: "M 110 -20 C 60 280 150 480 110 700 S 60 1020 110 1020",
        width: 0.8,
        opacity: 0.65,
        dash: "4 8",
        animate: true,
        animDist: -36,
        animDur: 5,
      },
      {
        d: "M 70 60 C 30 300 90 500 55 700",
        width: 0.5,
        opacity: 0.4,
        altColor: true,
      },
    ],
  },

  /* === Wide arch from the top ============================================= */
  "arch-top": {
    viewBox: "0 0 1400 400",
    preserveAspectRatio: "xMidYMin slice",
    paths: [
      // wide blurred outer
      {
        d: "M -50 360 C 350 -100 1050 -100 1450 360",
        width: 8,
        opacity: 0.05,
      },
      // primary
      {
        d: "M -50 380 C 350 -80 1050 -80 1450 380",
        width: 1.4,
        opacity: 0.5,
      },
      // animated dashed
      {
        d: "M -50 360 C 350 -50 1050 -50 1450 360",
        width: 0.8,
        opacity: 0.6,
        dash: "5 10",
        animate: true,
        animDist: 45,
        animDur: 7,
      },
      // outer companion
      {
        d: "M -50 420 C 350 -10 1050 -10 1450 420",
        width: 0.5,
        opacity: 0.3,
        altColor: true,
      },
      {
        d: "M -50 320 C 350 -180 1050 -180 1450 320",
        width: 0.6,
        opacity: 0.25,
      },
    ],
  },

  /* === Diagonal flow descending =========================================== */
  "diagonal-down": {
    viewBox: "0 0 1400 800",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      {
        d: "M -50 180 C 300 80 600 480 900 280 S 1300 200 1450 500",
        width: 8,
        opacity: 0.04,
      },
      {
        d: "M -50 200 C 300 100 600 500 900 300 S 1300 220 1450 520",
        width: 1.2,
        opacity: 0.42,
      },
      {
        d: "M -50 240 C 300 140 600 540 900 340 S 1300 260 1450 560",
        width: 0.7,
        opacity: 0.55,
        dash: "5 10",
        animate: true,
        animDist: 45,
        animDur: 6,
      },
      {
        d: "M -50 160 C 300 60 600 460 900 260",
        width: 1.6,
        opacity: 0.2,
      },
    ],
  },

  /* === Diagonal flow ascending ============================================ */
  "diagonal-up": {
    viewBox: "0 0 1400 800",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      {
        d: "M -50 600 C 300 700 600 320 900 520 S 1300 600 1450 300",
        width: 8,
        opacity: 0.04,
      },
      {
        d: "M -50 580 C 300 680 600 300 900 500 S 1300 580 1450 280",
        width: 1.2,
        opacity: 0.42,
      },
      {
        d: "M -50 540 C 300 640 600 260 900 460 S 1300 540 1450 240",
        width: 0.7,
        opacity: 0.55,
        dash: "5 10",
        animate: true,
        animDist: 45,
        animDur: 7,
      },
      {
        d: "M -50 620 C 300 720 600 340 900 540",
        width: 1.6,
        opacity: 0.2,
        altColor: true,
      },
    ],
  },

  /* === Connecting curves (pass behind grids/cards) ======================== */
  connecting: {
    viewBox: "0 0 1400 600",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      {
        d: "M -50 80 C 250 30 380 320 580 180 S 880 30 1080 230 1300 320 1450 200",
        width: 1,
        opacity: 0.4,
      },
      {
        d: "M -50 80 C 250 30 380 320 580 180 S 880 30 1080 230 1300 320 1450 200",
        width: 0.7,
        opacity: 0.65,
        dash: "5 11",
        animate: true,
        animDist: 48,
        animDur: 6,
      },
      {
        d: "M -50 380 C 250 230 480 500 680 330 S 980 180 1180 430 1450 480",
        width: 0.7,
        opacity: 0.4,
        altColor: true,
      },
      {
        d: "M 200 50 C 350 200 500 0 700 150",
        width: 0.5,
        opacity: 0.28,
      },
      {
        d: "M 700 470 C 850 320 1000 560 1200 400",
        width: 0.5,
        opacity: 0.28,
      },
    ],
  },

  /* === Horizontal weave for ambient bands ================================= */
  weave: {
    viewBox: "0 0 1400 600",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      {
        d: "M -50 150 C 250 220 500 80 750 200 S 1200 220 1450 100",
        width: 1.2,
        opacity: 0.4,
      },
      {
        d: "M -50 320 C 250 400 500 280 750 380 S 1200 360 1450 280",
        width: 1,
        opacity: 0.45,
        dash: "5 10",
        animate: true,
        animDist: 45,
        animDur: 6,
      },
      {
        d: "M -50 480 C 250 540 500 420 750 520 S 1200 480 1450 440",
        width: 0.7,
        opacity: 0.35,
        altColor: true,
      },
    ],
  },
};

export default function FlowingLines({
  preset,
  tone = "violet",
  className = "",
  flow = false,
  opacity = 1,
}: Props) {
  const reduce = useReducedMotion();
  const colors = TONE_MAP[tone];
  const config = PRESETS[preset];

  return (
    <div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <svg
        viewBox={config.viewBox}
        preserveAspectRatio={config.preserveAspectRatio ?? "xMidYMid slice"}
        className="h-full w-full"
        style={{
          filter: `drop-shadow(0 0 5px ${colors.glow})`,
        }}
      >
        {config.paths.map((p, i) => {
          const stroke = p.altColor ? colors.secondary : colors.primary;
          const shouldAnimate = flow && p.animate && !reduce;

          return (
            <path
              key={i}
              d={p.d}
              stroke={stroke}
              strokeWidth={p.width}
              strokeOpacity={p.opacity}
              strokeLinecap="round"
              strokeDasharray={p.dash}
              fill="none"
              vectorEffect="non-scaling-stroke"
            >
              {shouldAnimate && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to={String(-(p.animDist ?? 30))}
                  dur={`${p.animDur ?? 5}s`}
                  repeatCount="indefinite"
                />
              )}
            </path>
          );
        })}
      </svg>
    </div>
  );
}
