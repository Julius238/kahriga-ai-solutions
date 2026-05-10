import { ReactNode } from "react";
import Reveal from "./anim/Reveal";

type Props = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Decorative accents rendered behind content. Auto-faded at top/bottom edges. */
  accents?: ReactNode;
  /** Use a stronger edge fade for sections with very prominent accents. */
  fadeStrength?: "soft" | "strong";
};

export default function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  align = "left",
  className = "",
  accents,
  fadeStrength = "soft",
}: Props) {
  const headerAlign =
    align === "center" ? "max-w-3xl mx-auto text-center" : "max-w-3xl";

  const fadeClass =
    fadeStrength === "strong" ? "fade-edges-y-strong" : "fade-edges-y";

  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden py-28 sm:py-36 lg:py-44 ${className}`}
    >
      {accents ? (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 -z-10 ${fadeClass}`}
        >
          {accents}
        </div>
      ) : null}

      <div className="container-page relative">
        <header className={headerAlign}>
          {eyebrow ? (
            <Reveal as="span" className="block" y={12}>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          ) : null}

          <Reveal delay={0.05}>
            <h2 className="section-title">{title}</h2>
          </Reveal>

          {lead ? (
            <Reveal delay={0.12}>
              <p className="section-lead">{lead}</p>
            </Reveal>
          ) : null}
        </header>

        <div className="mt-14 sm:mt-20 lg:mt-24">{children}</div>
      </div>
    </section>
  );
}
