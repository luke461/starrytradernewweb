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
 *
 * When `brandColor` is provided, the card carries partner-brand emphasis:
 * a brand-colored top stripe, document-icon badge, thicker brand-tinted
 * border, and brand-colored bullet dots. Drives the user's eye to the
 * offer rules without changing the surrounding StarryTrader palette.
 */

type AffiliateTermsAndConditionsProps = {
  terms: string[];
  fullTermsUrl?: string;
  defaultExpanded?: boolean;
  onLight: boolean;
  brandColor?: string;
};

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function parseInline(line: string, onLight: boolean, brandColor?: string): ReactNode[] {
  const linkClass = brandColor
    ? "font-medium underline underline-offset-2 hover:brightness-110"
    : onLight
      ? "font-medium text-starry-violet-deep underline underline-offset-2 hover:text-starry-violet"
      : "font-medium text-starry-blue-light underline underline-offset-2 hover:text-starry-blue-soft";
  const inlineLinkStyle = brandColor ? { color: brandColor } : undefined;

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
            style={inlineLinkStyle}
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
  brandColor,
}: AffiliateTermsAndConditionsProps) {
  const baseCardClass = onLight
    ? "border-starry-violet-soft/40 bg-white/70"
    : "border-white/[0.12] bg-starry-deep/40";
  const titleColor = onLight ? "text-ink-on-light" : "text-ink-primary";
  const bodyColor = onLight ? "text-ink-on-light-soft/90" : "text-ink-soft/85";
  const baseDotColor = onLight ? "bg-starry-violet/65" : "bg-starry-blue-light/65";
  const baseFooterLinkClass = onLight
    ? "text-starry-violet-deep hover:text-starry-violet"
    : "text-starry-blue-light hover:text-starry-blue-soft";

  const showFooterLink = Boolean(fullTermsUrl) && !terms.some(hasInlineLink);

  const cardBorderStyle = brandColor ? { borderColor: `${brandColor}55` } : undefined;
  const cardBorderClass = brandColor
    ? `border-2 ${onLight ? "bg-white/80" : "bg-starry-deep/40"}`
    : `border ${baseCardClass}`;
  const dotStyle = brandColor ? { backgroundColor: `${brandColor}B3` } : undefined;
  const dotClass = brandColor ? "" : baseDotColor;
  const footerLinkStyle = brandColor ? { color: brandColor } : undefined;
  const footerLinkClass = brandColor
    ? "hover:brightness-110"
    : baseFooterLinkClass;

  return (
    <details
      open={defaultExpanded}
      className={`group relative mt-8 overflow-hidden rounded-2xl ${cardBorderClass} p-6 md:p-7`}
      style={cardBorderStyle}
    >
      {brandColor && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{ backgroundColor: brandColor }}
        />
      )}

      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 marker:hidden [&::-webkit-details-marker]:hidden">
        <div className="flex items-center gap-2.5">
          {brandColor && (
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: brandColor }}
            >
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
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="9" y1="14" x2="15" y2="14" />
                <line x1="9" y1="18" x2="15" y2="18" />
              </svg>
            </span>
          )}
          <span className={`font-display text-[18px] font-semibold ${titleColor}`}>
            Terms and conditions
          </span>
        </div>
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
              className={`absolute left-0 top-[9px] h-1.5 w-1.5 rounded-full ${dotClass}`}
              style={dotStyle}
            />
            {parseInline(line, onLight, brandColor)}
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
            style={footerLinkStyle}
          >
            Full Terms and Conditions
            <span aria-hidden>→</span>
          </a>
        </p>
      )}
    </details>
  );
}
