/**
 * Brokerage / institutional partners. Drives the home page logo wall
 * (HomePartners.tsx) and the dedicated /partners page.
 *
 * Adding a new partner: append one entry below. The /partners page renders
 * sections automatically and alternates dark/light backgrounds.
 *
 * Adding an affiliate partner:
 *  - Populate the `affiliate` block on the partner entry.
 *  - Required: `url` (tracked link), `intro` (paragraph), `steps` (numbered
 *    redemption list), `disclaimers` (compliance / risk bullets shown
 *    inside the affiliate card; supports parsed "Label: body" prefixes).
 *  - Optional: `promoCode` (string; when present, the CTA on /partners is
 *    intercepted by <PromoCodeModal> instead of navigating directly),
 *    `brandColor` (hex; brands the CTA fill, modal primary button, accent
 *    dots, and × separator in the co-branded heading),
 *    `terms` (offer-mechanics bullets rendered in the collapsible T&C
 *    card below the affiliate block; supports inline **bold** and
 *    [label](url) markdown), `fullTermsUrl` (optional canonical link to
 *    the partner's complete T&Cs page; appended as a "Full Terms and
 *    Conditions →" link below the T&C list when no bullet already
 *    contains an inline link).
 *  - Consumers live in src/components/affiliate/: <AffiliateLink> (the
 *    intercepting CTA wrapper), <PromoCodeModal> (the reminder dialog),
 *    <AffiliateTermsAndConditions> (the collapsible T&C card).
 */
export type Partner = {
  name: string;
  logoPath: string;
  url?: string;
  isReal: boolean;
  type: "Brokerage" | "Grant" | "University" | "Foundation" | "Sponsor" | "Other";
  order: number;
  region: string;
  shortDescription?: string;
  whoTheyAre: string;
  whatTheyDo: string;
  whyWePartner: string;
  whatLearnersGet: string;
  /** Present only when StarryTrader has an affiliate / referral arrangement
   *  with this partner. Drives the affiliate block + disclaimer cluster
   *  inside PartnerSection and replaces the default CTA. */
  affiliate?: {
    url: string;
    promoCode?: string;
    /** Partner brand color (hex) used as an accent inside the affiliate
     *  block — primarily the CTA button fill. Optional; falls back to the
     *  StarryTrader violet/blue palette when absent. */
    brandColor?: string;
    intro: string;
    steps: string[];
    disclaimers: string[];
    /** Offer-mechanics bullets for the collapsible Terms-and-Conditions
     *  card rendered below the affiliate block. Supports inline **bold**
     *  and [label](url) markdown. Distinct from `disclaimers` (which
     *  carry compliance / risk language INSIDE the affiliate card). */
    terms?: string[];
    /** Optional canonical URL to the partner's full T&Cs page. */
    fullTermsUrl?: string;
    /** Optional secondary line shown inside the promo-code reminder modal,
     *  used to surface the user reward (e.g. "Up to S$100 in NVDA stock").
     *  Kept generic so we don't disclose internal CPS rates here. */
    rewardCopy?: string;
  };
  /** Intrinsic pixel dimensions of the logo file. Required so next/image
   *  preserves the correct aspect ratio (declaring wrong dims squashes
   *  the logo even with w-auto on the className). */
  logoWidth: number;
  logoHeight: number;
};

export const partners: Partner[] = [
  {
    name: "Moomoo",
    logoPath: "/images/partners/moomoo-trimmed.webp",
    url: "https://www.moomoo.com",
    isReal: true,
    type: "Brokerage",
    order: 1,
    region: "Asia-Pacific",
    shortDescription: "Brokerage partner for paper-trading infrastructure and US market data.",
    whoTheyAre:
      "Moomoo is a digital brokerage operating across the United States, Singapore, Australia, Japan, Malaysia, and Canada. They focus on commission-free trading and structured market data.",
    whatTheyDo:
      "Moomoo provides paper-trading infrastructure and access to real-time US market data. StarryTrader integrates this so learners can practice without funding a real account.",
    whyWePartner:
      "Moomoo's structured market data and paper-trading capability let StarryTrader teach without exposing learners to real-money risk. Their educational tooling matches the level of plain-English clarity we ask of every partner.",
    whatLearnersGet:
      "Access to a paper-trading environment that uses real US market data. The ability to test investment strategies before they ever fund a real brokerage account. A clear bridge from the StarryTrader curriculum to live markets when learners are ready.",
    affiliate: {
      url: "https://start.moomoo.com/0BmKSq",
      promoCode: "STARRYTRADER1",
      brandColor: "#FF7400",
      rewardCopy:
        "Qualifying signups receive up to S$100 in NVDA stock from Moomoo.",
      intro:
        "StarryTrader is an official affiliate partner of Moomoo Singapore. Qualifying users who sign up with promo code STARRYTRADER1 and complete a first deposit of at least S$2,000 between 18 May and 18 August 2026 receive up to S$100 in NVDA stock from Moomoo.",
      steps: [
        "Open a Moomoo Singapore account using the StarryTrader affiliate link below. Enter the promo code first, then make your deposit.",
        'Inside the Moomoo app, search for "Special Deposit" and tap Go.',
        "Enter the promo code STARRYTRADER1.",
        "Make a first deposit of at least S$2,000 after the promo code has been entered.",
      ],
      // Compliance / risk posture for StarryTrader as a platform — independent of any specific
      // offer. Offer mechanics (eligibility, validity, regional availability, change-of-terms)
      // live in `terms[]` below to avoid duplication. Language tracks the General Disclaimers
      // section of brokerage-partner-promotions-tcs.pdf.
      disclaimers: [
        "Affiliate disclosure: StarryTrader receives a standard commercial referral fee from Moomoo SG when a user opens or funds an account through the StarryTrader channel. This does not change the terms or pricing offered to you, and it helps keep StarryTrader's education free.",
        "Education only, not financial advice: StarryTrader is not licensed under the Financial Advisers Act 2001 (Singapore) or the Securities and Futures Act 2001 (Singapore). Nothing on this page is investment advice, a recommendation, or a solicitation to transact in any product.",
        "Risk warning: All investing carries risk of loss, including loss of principal. Past performance does not guarantee future results.",
        "MAS notice: This advertisement has not been reviewed by the Monetary Authority of Singapore.",
      ],
      // Bullets summarise the StarryTrader x Moomoo SG Partner Promotion T&Cs
      // (brokerage-partner-promotions-tcs.pdf, section 2). Keep these in sync with the PDF;
      // the PDF is the binding document, not this copy.
      terms: [
        "Promotion runs from **18 May 2026** to **18 August 2026**, both days inclusive. StarryTrader and Moomoo SG each reserve the right to extend, shorten, suspend, or terminate the period without prior notice.",
        "Eligibility: open to **Residents of Singapore** (including Singaporeans, PRs, and EP / S Pass / work permit holders) who are New Moomoo SG Customers — either a first Moomoo SG account, or an existing Moomoo SG customer who has never made a prior deposit.",
        "Qualifying action: open a Moomoo SG Universal Account through the StarryTrader channel, enter promo code **STARRYTRADER1** during the account opening process, and fund the account with a single deposit of at least **S$2,000** within the Promotion Period.",
        "Reward: up to **S$100 in NVIDIA Corporation (NVDA) shares**, offered and fulfilled solely by Moomoo SG. The reward is non-transferable, non-refundable, and may be substituted with an equivalent at Moomoo SG's discretion. One reward per Eligible Customer.",
        "Failure to enter the correct promo code at registration will result in ineligibility, even if all other conditions are met. Sign-ups via any other link or referral code will not be attributed to the StarryTrader channel.",
        "Full [Terms and Conditions](/legal/brokerage-partner-promotions-tcs.pdf) apply. In the event of any inconsistency between this summary and the full T&Cs, the full T&Cs prevail.",
      ],
      fullTermsUrl: "/legal/brokerage-partner-promotions-tcs.pdf",
    },
    logoWidth: 436,
    logoHeight: 84,
  },
  {
    name: "uSMART",
    logoPath: "/images/partners/usmart-trimmed.webp",
    url: "https://www.usmart.com",
    isReal: true,
    type: "Brokerage",
    order: 2,
    region: "Hong Kong, Singapore",
    shortDescription: "Brokerage partner for regional market access and educational integration.",
    whoTheyAre:
      "uSMART is a regulated brokerage based in Hong Kong and Singapore. They serve retail investors with multi-market access including Hong Kong, US, Singapore, and China A-share markets.",
    whatTheyDo:
      "uSMART provides regional market access and educational integration capabilities that StarryTrader uses to extend learning paths beyond US markets.",
    whyWePartner:
      "Most retail-investing education content is US-centric. uSMART's regional reach lets StarryTrader teach learners in Asia-Pacific markets in their own market context, not in translation.",
    whatLearnersGet:
      "Education that includes the markets they actually invest in. Stock examples and market cycle modules that draw from Hong Kong, Singapore, and US data. A pathway to act on what they learn through a regulated regional broker when they choose to.",
    affiliate: {
      url: "https://m.usmartsg.com/promo/overseas/sg-register.html?langType=3&HCode=nyegxx#/marketing-register",
      promoCode: "nyegxx",
      // No `brandColor` for now — CTA + accents fall back to the StarryTrader
      // violet/blue palette until uSMART's official brand hex is supplied.
      // No `rewardCopy` — uSMART has no user-facing promotional reward; this
      // is a standing referral relationship, not a time-bound offer.
      intro:
        "StarryTrader is an affiliate partner of uSMART. We educate users on investing fundamentals and refer them to uSMART when they're ready to open a brokerage account. New users who sign up through the link below, or enter promo code nyegxx during registration, are tracked as a StarryTrader referral.",
      steps: [
        "Open a uSMART account using the StarryTrader affiliate link below, or enter promo code nyegxx during the registration flow.",
        "Complete the standard uSMART identity verification and account opening process.",
        "Once approved, you can begin investing across uSMART's available markets including Hong Kong, US, Singapore, and China A-shares.",
      ],
      // Same compliance posture as Moomoo, retargeted to uSMART. The internal
      // 30% net-profit referral economics from the signed agreement are not
      // surfaced here — only the generic "standard commercial referral fee"
      // language, matching how Moomoo's disclosure is worded.
      disclaimers: [
        "Affiliate disclosure: StarryTrader receives a standard commercial referral fee from uSMART when a user opens or funds an account through the StarryTrader channel. This does not change the terms or pricing offered to you, and it helps keep StarryTrader's education free.",
        "Education only, not financial advice: StarryTrader is not licensed under the Financial Advisers Act 2001 (Singapore) or the Securities and Futures Act 2001 (Singapore). Nothing on this page is investment advice, a recommendation, or a solicitation to transact in any product.",
        "Risk warning: All investing carries risk of loss, including loss of principal. Past performance does not guarantee future results.",
        "MAS notice: This advertisement has not been reviewed by the Monetary Authority of Singapore.",
      ],
      // No `terms` / `fullTermsUrl` — there is no user-facing offer with
      // mechanics to publish. AffiliateTermsAndConditions is gated on this
      // field so the collapsible card simply won't render.
    },
    logoWidth: 309,
    logoHeight: 55,
  },
];

/** Returns a slug fragment usable for in-page anchors (#partner-moomoo). */
export function partnerAnchorId(name: string): string {
  return `partner-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
