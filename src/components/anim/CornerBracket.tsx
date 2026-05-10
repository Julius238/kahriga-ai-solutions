"use client";

type Corner = "tl" | "tr" | "bl" | "br";
type Tone = "blue" | "violet" | "cyan";

type Props = {
  corner: Corner;
  tone?: Tone;
  size?: number;
  className?: string;
};

const toneColors: Record<Tone, string> = {
  blue: "#3B6BFF",
  violet: "#7A5BFF",
  cyan: "#06B5C9",
};

const cornerTransform: Record<Corner, string> = {
  tl: "rotate(0deg)",
  tr: "rotate(90deg)",
  br: "rotate(180deg)",
  bl: "rotate(270deg)",
};

const cornerPosition: Record<Corner, string> = {
  tl: "top-0 left-0",
  tr: "top-0 right-0",
  bl: "bottom-0 left-0",
  br: "bottom-0 right-0",
};

export default function CornerBracket({
  corner,
  tone = "violet",
  size = 96,
  className = "",
}: Props) {
  const color = toneColors[tone];

  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ transform: cornerTransform[corner] }}
      className={`pointer-events-none absolute ${cornerPosition[corner]} ${className}`}
    >
      <defs>
        <linearGradient id={`bracket-grad-${corner}-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.55" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Outer L shape */}
      <path
        d="M 0 50 L 0 0 L 50 0"
        stroke={`url(#bracket-grad-${corner}-${tone})`}
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Inner offset L */}
      <path
        d="M 12 38 L 12 12 L 38 12"
        stroke={color}
        strokeOpacity="0.20"
        strokeWidth="0.8"
        fill="none"
        strokeLinecap="round"
      />
      {/* Anchor dot */}
      <circle cx="0" cy="0" r="2" fill={color} fillOpacity="0.6" />
      <circle cx="0" cy="0" r="5" fill={color} fillOpacity="0.12" />
    </svg>
  );
}
