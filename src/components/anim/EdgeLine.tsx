"use client";

type Side = "left" | "right" | "top" | "bottom";
type Tone = "blue" | "violet" | "cyan" | "pink";

type Props = {
  side: Side;
  tone?: Tone;
  /** Inset from each edge end as a percentage (e.g. 12 → 12% gap top and bottom) */
  inset?: number;
  /** Distance from the section edge in pixels */
  offset?: number;
  className?: string;
};

const toneClasses: Record<Tone, string> = {
  blue: "via-accent-blue/55",
  violet: "via-accent-violet/55",
  cyan: "via-accent-cyan/55",
  pink: "via-accent-pink/55",
};

export default function EdgeLine({
  side,
  tone = "violet",
  inset = 18,
  offset = 0,
  className = "",
}: Props) {
  const isVertical = side === "left" || side === "right";
  const sideOffset = `${offset}px`;

  const direction = isVertical
    ? "bg-gradient-to-b"
    : "bg-gradient-to-r";

  const insetStyle = isVertical
    ? { top: `${inset}%`, bottom: `${inset}%` }
    : { left: `${inset}%`, right: `${inset}%` };

  const positionClass = {
    left: "left-0",
    right: "right-0",
    top: "top-0",
    bottom: "bottom-0",
  }[side];

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${positionClass} ${
        isVertical ? "w-px" : "h-px"
      } ${direction} from-transparent ${toneClasses[tone]} to-transparent ${className}`}
      style={{
        ...insetStyle,
        ...(side === "left" && { left: sideOffset }),
        ...(side === "right" && { right: sideOffset }),
        ...(side === "top" && { top: sideOffset }),
        ...(side === "bottom" && { bottom: sideOffset }),
      }}
    />
  );
}
