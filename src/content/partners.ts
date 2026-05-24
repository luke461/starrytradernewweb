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
      intro:
        "StarryTrader is an official affiliate partner of Moomoo. To have a new account credited to the StarryTrader channel and qualify for the additional partner rewards, users must enter the designated deposit code STARRYTRADER1 during the account-opening flow, before making their first deposit.",
      steps: [
        "Open a Moomoo account using the StarryTrader affiliate link below. Enter the promo code first, then make your deposit.",
        'Inside the Moomoo app, search for "Special Deposit" and tap Go.',
        "Enter the promo code STARRYTRADER1.",
        "Make a qualifying deposit after the promo code has been entered.",
      ],
      disclaimers: [
        "Affiliate disclosure: StarryTrader receives compensation from Moomoo when users open and fund an account through this link. This does not change the terms or pricing offered to you, and it helps keep StarryTrader's education free.",
        "Education only, not financial advice: StarryTrader is an education platform and is not a registered investment advisor. Nothing here is investment, tax, or legal advice.",
        "Promo terms: Eligibility, qualifying-deposit thresholds, and reward amounts are set by Moomoo and may change at any time. Refer to Moomoo's current terms before opening an account.",
        "Risk warning: All investing carries risk of loss, including loss of principal. Past performance does not indicate future results.",
        "Regional availability: Moomoo's brokerage services and this promotion may not be available in every country or region. Check Moomoo's site for availability where you live.",
      ],
      // TODO(verify): the bullets below are best-effort placeholders modelled on the SingSaver
      // offer pattern. Confirm exact dates, eligibility, stackability rules, and the canonical
      // T&Cs URL against the Moomoo affiliate agreement before this section ships to production.
      terms: [
        "Offer valid for new Moomoo account holders who open and fund an account during the campaign window. Promotion availability is set by Moomoo.",
        "Eligibility is limited to residents of regions where Moomoo is licensed to operate. Existing Moomoo customers do not qualify.",
        "Promo code **STARRYTRADER1** must be entered in the Special Deposit screen before the first qualifying deposit is made. Codes entered after the first deposit cannot be applied retroactively.",
        "This offer is not stackable with other Moomoo new-account promotions running concurrently.",
        "Full [Terms and Conditions](https://www.moomoo.com/sg) apply. Moomoo reserves the right to amend or withdraw the offer at any time.",
      ],
      fullTermsUrl: "https://www.moomoo.com/sg",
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
    logoWidth: 309,
    logoHeight: 55,
  },
];

/** Returns a slug fragment usable for in-page anchors (#partner-moomoo). */
export function partnerAnchorId(name: string): string {
  return `partner-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
