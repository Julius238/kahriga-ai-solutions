import { ReactNode } from "react";

type Props = {
  title: string;
  intro?: string;
  notice?: ReactNode;
  children: ReactNode;
};

export default function LegalPage({ title, intro, notice, children }: Props) {
  return (
    <main id="main-content" className="relative pb-24 pt-32 sm:pt-40">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-[13px] text-silver transition-colors hover:text-ink"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Zurück zur Startseite
          </a>

          <h1 className="mt-10 text-display-2 font-semibold tracking-tightest text-ink">
            {title}
          </h1>
          {intro ? (
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-silver sm:text-lg">
              {intro}
            </p>
          ) : null}

          {notice ? (
            <div
              role="note"
              className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-[13.5px] leading-relaxed text-amber-900"
            >
              {notice}
            </div>
          ) : null}

          <article className="legal-prose mt-12">{children}</article>
        </div>
      </div>
    </main>
  );
}
