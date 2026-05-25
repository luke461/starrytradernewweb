"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import type { Partner } from "@/content/partners";
import { partnerAnchorId } from "@/content/partners";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";
import { AffiliateTermsAndConditions } from "@/components/affiliate/AffiliateTermsAndConditions";

type Props = {
  partner: Partner;
  index: number;
  surface: "dark" | "light";
};

const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.08 },
  }),
};

const headings = ["WHO THEY ARE", "WHAT THEY DO", "WHY WE PARTNER", "WHAT LEARNERS GET"] as const;

export function PartnerSection({ partner, index, surface }: Props) {
  const onLight = surface === "light";
  const eyebrowColor = onLight ? "text-starry-violet-deep" : "text-starry-blue-light";
  const titleColor = onLight ? "text-ink-on-light" : "text-ink-primary";
  const bodyColor = onLight ? "text-ink-on-light-soft" : "text-ink-soft";
  const cardBg = onLight ? "bg-white" : "bg-starry-mid";
  const cardBorder = onLight ? "border-starry-violet-soft/20" : "border-white/[0.08]";
  const captionColor = onLight ? "text-starry-violet-deep" : "text-starry-blue-light";
  const ctaColor = onLight ? "text-starry-violet-deep hover:text-starry-violet" : "text-starry-blue-light hover:text-starry-blue-soft";
  const chipBg = onLight ? "bg-starry-violet-soft/15 text-ink-on-light-soft" : "bg-starry-violet-soft/20 text-ink-soft";
  const answers = [partner.whoTheyAre, partner.whatTheyDo, partner.whyWePartner, partner.whatLearnersGet];

  return (
    <section
      id={partnerAnchorId(partner.name)}
      className={`relative scroll-mt-24 ${onLight ? "bg-light-pale" : "bg-starry-deep"} py-14 md:py-20`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionReveal}
        >
          <div className="flex flex-col items-start gap-6">
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 scale-[1.6] rounded-full opacity-50 blur-[80px]"
                style={{ background: "radial-gradient(circle, rgba(107,91,255,0.16), transparent 60%)" }}
              />
              <div className={`flex h-[88px] w-[260px] items-center justify-center rounded-xl px-5 md:h-[104px] md:w-[300px] md:px-6 ${onLight ? "bg-white ring-1 ring-starry-violet-soft/25 shadow-[0_12px_28px_-16px_rgba(31,39,71,0.22)]" : "bg-white shadow-[0_12px_28px_-16px_rgba(0,0,0,0.55)]"}`}>
                <Image
                  src={partner.logoPath}
                  alt={partner.name}
                  width={partner.logoWidth}
                  height={partner.logoHeight}
                  priority={index === 0}
                  sizes="(max-width: 768px) 240px, 280px"
                  className="h-auto w-auto max-h-[44px] max-w-[220px] object-contain md:max-h-[56px] md:max-w-[260px]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] ${chipBg}`}>
                {partner.region}
              </span>
              <span className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] ${chipBg}`}>
                {partner.type} partner
              </span>
            </div>

            <div>
              <p className={`font-mono text-[13px] uppercase tracking-[0.22em] ${eyebrowColor}`}>
                Partner {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className={`mt-3 font-display text-[40px] font-semibold leading-tight tracking-tight md:text-[48px] ${titleColor}`}>
                {partner.name}
              </h2>
            </div>
          </div>

          {partner.affiliate && (
            <AffiliateBlock
              affiliate={partner.affiliate}
              partnerName={partner.name}
              partnerLogoPath={partner.logoPath}
              partnerLogoWidth={partner.logoWidth}
              partnerLogoHeight={partner.logoHeight}
              onLight={onLight}
              cardBorder={cardBorder}
              bodyColor={bodyColor}
              titleColor={titleColor}
              captionColor={captionColor}
            />
          )}

          {partner.affiliate?.terms && partner.affiliate.terms.length > 0 && (
            <AffiliateTermsAndConditions
              terms={partner.affiliate.terms}
              fullTermsUrl={partner.affiliate.fullTermsUrl}
              brandColor={partner.affiliate.brandColor}
              onLight={onLight}
            />
          )}

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {answers.map((answer, i) => (
              <motion.div
                key={headings[i]}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardReveal}
                className={`group relative overflow-hidden rounded-[20px] border ${cardBorder} ${cardBg} p-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${onLight ? "hover:border-starry-violet/40 hover:shadow-[0_24px_48px_-24px_rgba(76,63,224,0.25)]" : "hover:border-white/20 hover:shadow-[0_24px_40px_-24px_rgba(11,16,36,0.9)]"}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle at top, rgba(107,91,255,0.12), transparent 60%)" }}
                />
                <p className={`font-mono text-[12px] uppercase tracking-[0.22em] ${captionColor}`}>
                  {headings[i]}
                </p>
                <p className={`mt-4 text-[16px] leading-relaxed ${bodyColor}`}>
                  {answer}
                </p>
              </motion.div>
            ))}
          </div>

          {partner.url && (
            <div className="mt-10">
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/cta inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${ctaColor}`}
              >
                Learn more about {partner.name}
                <span aria-hidden className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1">→</span>
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

type AffiliateBlockProps = {
  affiliate: NonNullable<Partner["affiliate"]>;
  partnerName: string;
  partnerLogoPath: string;
  partnerLogoWidth: number;
  partnerLogoHeight: number;
  onLight: boolean;
  cardBorder: string;
  bodyColor: string;
  titleColor: string;
  captionColor: string;
};

function AffiliateBlock({
  affiliate,
  partnerName,
  partnerLogoPath,
  partnerLogoWidth,
  partnerLogoHeight,
  onLight,
  cardBorder,
  bodyColor,
  titleColor,
  captionColor,
}: AffiliateBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!affiliate.promoCode) return;
    try {
      await navigator.clipboard.writeText(affiliate.promoCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable (insecure context or older browser) — silently ignore
    }
  };

  const surfaceBg = onLight
    ? "bg-gradient-to-br from-starry-violet-soft/20 via-white to-white"
    : "bg-gradient-to-br from-starry-violet/25 via-starry-mid to-starry-mid";
  const surfaceBorder = onLight ? "border-starry-violet-soft/45" : "border-starry-violet-soft/35";
  const surfaceShadow = onLight
    ? "shadow-[0_24px_60px_-32px_rgba(76,63,224,0.35)]"
    : "shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]";

  const codeCardBg = onLight
    ? "bg-white/80 border-starry-violet-soft/40 hover:border-starry-violet/50"
    : "bg-starry-deep/40 border-starry-violet-soft/35 hover:border-starry-blue-light/55";
  const codeLabelColor = onLight ? "text-starry-violet-deep" : "text-starry-blue-light";
  const codeValueColor = onLight ? "text-ink-on-light" : "text-ink-primary";

  const stepBubble = onLight
    ? "bg-starry-violet text-white shadow-[0_6px_14px_-6px_rgba(76,63,224,0.55)]"
    : "bg-starry-blue-light text-starry-deep shadow-[0_6px_14px_-6px_rgba(107,168,255,0.45)]";

  const primaryCta = onLight
    ? "bg-starry-violet text-white hover:bg-starry-violet-deep shadow-[0_10px_24px_-10px_rgba(76,63,224,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(76,63,224,0.75)]"
    : "bg-starry-blue-light text-starry-deep hover:bg-starry-blue-soft shadow-[0_10px_24px_-10px_rgba(107,168,255,0.5)] hover:shadow-[0_14px_28px_-10px_rgba(107,168,255,0.65)]";

  const brand = affiliate.brandColor;
  const brandSeparatorStyle = brand ? { color: brand } : undefined;
  const brandCtaStyle = brand
    ? {
        backgroundColor: brand,
        boxShadow: `0 18px 44px -14px ${brand}, 0 0 0 1px ${brand}55, 0 0 0 6px ${brand}1A`,
      }
    : undefined;
  const brandDotStyle = brand ? { backgroundColor: brand } : undefined;
  const brandLabelStyle = brand ? { color: brand } : undefined;

  return (
    <div
      className={`relative mt-12 overflow-hidden rounded-[24px] border ${surfaceBorder} ${surfaceBg} ${surfaceShadow} p-8 md:p-10`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-60 blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(107,91,255,0.35), transparent 60%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full opacity-40 blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(107,168,255,0.22), transparent 60%)" }}
      />

      <div className="relative">
        <p className={`flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.06em] ${captionColor}`}>
          <span aria-hidden className="text-[14px]">✦</span>
          Affiliate partnership
        </p>

        <h3 className={`mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-display text-[22px] font-semibold leading-tight tracking-tight md:text-[26px] ${titleColor}`}>
          <span>Official</span>
          <span className="inline-flex h-8 items-center rounded-md bg-white px-2.5 shadow-[0_6px_16px_-8px_rgba(31,39,71,0.35)] md:h-9 md:px-3">
            <Image
              src={partnerLogoPath}
              alt={partnerName}
              width={partnerLogoWidth}
              height={partnerLogoHeight}
              className="h-[14px] w-auto md:h-[16px]"
            />
          </span>
          <span
            aria-hidden
            className={`font-mono text-[18px] ${brand ? "opacity-80" : onLight ? "text-starry-violet/55" : "text-starry-blue-light/65"}`}
            style={brandSeparatorStyle}
          >
            ×
          </span>
          <span>StarryTrader affiliate</span>
        </h3>

        <p className={`mt-5 max-w-[62ch] text-[15px] leading-relaxed md:text-[16px] ${bodyColor}`}>
          {affiliate.intro}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col gap-6">
            {affiliate.promoCode && (
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy promo code ${affiliate.promoCode}`}
                className={`group/code flex w-full items-center justify-between gap-4 rounded-2xl border ${codeCardBg} px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 md:px-6`}
              >
                <div>
                  <p className={`font-display text-[12px] font-medium ${codeLabelColor}`}>
                    Use this code at signup
                  </p>
                  <p className={`mt-1.5 font-mono text-[22px] font-semibold tracking-[0.04em] md:text-[24px] ${codeValueColor}`}>
                    {affiliate.promoCode}
                  </p>
                </div>
                <span
                  aria-live="polite"
                  className={`shrink-0 font-display text-[12px] font-medium ${codeLabelColor}`}
                >
                  {copied ? "Copied ✓" : "Tap to copy"}
                </span>
              </button>
            )}

            <div>
              <p
                className="mb-3 flex w-fit items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em]"
                style={brand ? { color: brand } : undefined}
              >
                <span aria-hidden>✦</span>
                Get rewarded
              </p>
              {affiliate.promoCode ? (
                <AffiliateLink
                  href={affiliate.url}
                  promoCode={affiliate.promoCode}
                  partnerName={partnerName}
                  brandColor={brand}
                  rewardCopy={affiliate.rewardCopy}
                  style={brandCtaStyle}
                  className={`group/cta inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[17px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${brand ? "text-white hover:brightness-110" : primaryCta}`}
                >
                  Open a {partnerName} account
                  <span aria-hidden className="inline-block text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1">→</span>
                </AffiliateLink>
              ) : (
                <a
                  href={affiliate.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  style={brandCtaStyle}
                  className={`group/cta inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[17px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${brand ? "text-white hover:brightness-110" : primaryCta}`}
                >
                  Open a {partnerName} account
                  <span aria-hidden className="inline-block text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1">→</span>
                </a>
              )}
              <p
                className={`mt-3 text-[12px] ${onLight ? "text-ink-on-light-soft/75" : "text-ink-soft/70"}`}
              >
                Opens Moomoo in a new tab. Use code {affiliate.promoCode ?? "above"} at signup.
              </p>
            </div>
          </div>

          <div>
            <p className={`font-display text-[12px] font-semibold uppercase tracking-[0.06em] ${captionColor}`}>
              How to redeem
            </p>
            <ol className="relative mt-5 space-y-5">
              <span
                aria-hidden
                className={`pointer-events-none absolute left-[13px] top-3.5 bottom-3.5 w-px ${onLight ? "bg-gradient-to-b from-starry-violet/55 via-starry-violet/30 to-starry-violet/10" : "bg-gradient-to-b from-starry-blue-light/55 via-starry-violet-soft/30 to-starry-violet-soft/10"}`}
              />
              {affiliate.steps.map((step, i) => (
                <li key={i} className="relative flex gap-4">
                  <span
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-semibold ${stepBubble}`}
                  >
                    {i + 1}
                  </span>
                  <p className={`pt-0.5 text-[15px] leading-relaxed ${bodyColor}`}>
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div
          className={`mt-10 rounded-2xl border ${onLight ? "border-starry-violet-soft/40 bg-white/70" : "border-white/[0.12] bg-starry-deep/40"} p-6 md:p-7`}
        >
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-semibold ${brand ? "text-white" : onLight ? "bg-starry-violet text-white" : "bg-starry-blue-light text-starry-deep"}`}
              style={brand ? { backgroundColor: brand } : undefined}
            >
              !
            </span>
            <p
              className={`font-display text-[12px] font-semibold uppercase tracking-[0.06em] ${brand ? "" : captionColor}`}
              style={brand ? brandLabelStyle : undefined}
            >
              Important disclosures
            </p>
          </div>

          <ul
            className={`mt-5 space-y-3.5 text-[13px] leading-relaxed ${onLight ? "text-ink-on-light-soft/90" : "text-ink-soft/85"}`}
          >
            {affiliate.disclaimers.map((disclaimer, i) => {
              const colonIdx = disclaimer.indexOf(":");
              const hasLabel = colonIdx > 0 && colonIdx < 50;
              const label = hasLabel ? disclaimer.slice(0, colonIdx) : null;
              const body = hasLabel ? disclaimer.slice(colonIdx + 1).trim() : disclaimer;
              return (
                <li key={i} className="relative pl-5">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[8px] h-1.5 w-1.5 rounded-full ${brand ? "" : onLight ? "bg-starry-violet/65" : "bg-starry-blue-light/65"}`}
                    style={brandDotStyle}
                  />
                  {hasLabel && (
                    <>
                      <span className={`font-semibold ${onLight ? "text-ink-on-light" : "text-ink-primary"}`}>
                        {label}:
                      </span>{" "}
                    </>
                  )}
                  <span>{body}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
