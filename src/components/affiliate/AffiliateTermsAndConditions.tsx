import { Fragment, type ReactNode } from "react";

/**
 * Collapsible Terms-and-Conditions card for the offer-mechanics block on a
 * partner section. Uses the native <details>/<summary> pattern (zero JS,
 * server-renderable, accessible by default — no aria-expanded required).
 *
 * Bullet copy supports a tiny inline subset of markdown:
 *   **bold text**        → <strong>
 *   [link text](url)     → external <a>
 * Authored content only — no escaping; unmatched markers pass through.
 */

type AffiliateTermsAndConditionsProps = {
  terms: string[];
  fullTermsUrl?: string;
  defaultExpanded?: boolean;
  onLight: boolean;
};

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function parseInline(line: string, onLight: boolean): ReactNode[] {
  const linkClass = onLight
    ? "font-medium text-starry-violet-deep underline underline-offset-2 hover:text-starry-violet"
    : "font-medium text-starry-blue-light underline underline-offset-2 hover:text-starry-blue-soft";

  return line
    .split(TOKEN)
    .filter((tok) => tok.length > 0)
    .map((tok, i) => {
      if (tok.startsWith("**") && tok.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      const linkMatch = LINK_RE.exec(tok);
      if (linkMatch) {
        return (
          <a
            key={i}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {linkMatch[1]}
          </a>
        );
      }
      return <Fragment key={i}>{tok}</Fragment>;
    });
}

const hasInlineLink = (line: string) => /\[[^\]]+\]\([^)]+\)/.test(line);

export function AffiliateTermsAndConditions({
  terms,
  fullTermsUrl,
  defaultExpanded = true,
  onLight,
}: AffiliateTermsAndConditionsProps) {
  const cardClass = onLight
    ? "border-starry-violet-soft/40 bg-white/70"
    : "border-white/[0.12] bg-starry-deep/40";
  const titleColor = onLight ? "text-ink-on-light" : "text-ink-primary";
  const bodyColor = onLight ? "text-ink-on-light-soft/90" : "text-ink-soft/85";
  const dotColor = onLight ? "bg-starry-violet/65" : "bg-starry-blue-light/65";
  const footerLinkClass = onLight
    ? "text-starry-violet-deep hover:text-starry-violet"
    : "text-starry-blue-light hover:text-starry-blue-soft";

  const showFooterLink = Boolean(fullTermsUrl) && !terms.some(hasInlineLink);

  return (
    <details
      open={defaultExpanded}
      className={`group mt-8 rounded-2xl border ${cardClass} p-6 md:p-7`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 marker:hidden [&::-webkit-details-marker]:hidden">
        <span className={`font-mono text-[12px] font-semibold uppercase tracking-[0.22em] ${titleColor}`}>
          Terms and conditions
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={`shrink-0 transition-transform duration-200 group-open:rotate-180 ${onLight ? "text-ink-on-light-soft" : "text-ink-soft"}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>

      <ul className={`mt-5 space-y-3 text-[14px] leading-relaxed ${bodyColor}`}>
        {terms.map((line, i) => (
          <li key={i} className="relative pl-5">
            <span
              aria-hidden
              className={`absolute left-0 top-[9px] h-1.5 w-1.5 rounded-full ${dotColor}`}
            />
            {parseInline(line, onLight)}
          </li>
        ))}
      </ul>

      {showFooterLink && fullTermsUrl && (
        <p className="mt-5 text-[13px]">
          <a
            href={fullTermsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 font-medium ${footerLinkClass}`}
          >
            Full Terms and Conditions
            <span aria-hidden>→</span>
          </a>
        </p>
      )}
    </details>
  );
}
