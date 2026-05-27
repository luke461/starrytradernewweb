/**
 * /privacy page content. Layered notice (UK ICO / IAPP standard):
 *   Layer 1: at-a-glance card grid.
 *   Layer 2: full notice, sections A through H.
 *   Layer 3: definitions and details, collapsed by default.
 *
 * isDraft controls the banner at the top of the page. Flip to false
 * after qualified counsel has reviewed the wording.
 */

export type PrivacyBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: { strong?: string; text: string }[] }
  | { type: "ol"; items: { strong?: string; text: string }[] }
  | { type: "callout"; text: string };

export type PrivacySection = {
  id: string;
  letter: string;
  title: string;
  blocks: PrivacyBlock[];
};

export type AtAGlanceIcon =
  | "Eye"
  | "Target"
  | "Ban"
  | "Share2"
  | "Clock"
  | "Globe"
  | "User"
  | "Mail";

export const privacyContent = {
  isDraft: false,
  lastUpdated: "2026-05-27",

  hero: {
    label: "PRIVACY NOTICE",
    headline: "Your data, in plain English.",
    sub: "We collect as little as we can, use it for the things you signed up for, and never sell it. This page explains what that actually means.",
  },

  draftBanner: {
    text: "This privacy notice is a working draft, pending review by qualified counsel. The substance below describes our intent and best current practice. Final wording will be confirmed before launch.",
  },

  atAGlance: {
    heading: "At a glance.",
    lead: "The short version, with links to the full text below.",
    cards: [
      { icon: "Eye" as AtAGlanceIcon, title: "What we collect", answer: "Account info you give us, what you do in the app, and basic device data.", anchor: "what-we-collect" },
      { icon: "Target" as AtAGlanceIcon, title: "What we do with it", answer: "Run the service, personalise your experience, contact you, and protect our infrastructure.", anchor: "what-we-do-with-it" },
      { icon: "Share2" as AtAGlanceIcon, title: "Who we share with", answer: "Analytics providers we depend on, and partners only with your permission.", anchor: "who-we-share-with" },
      { icon: "User" as AtAGlanceIcon, title: "Your control", answer: "Your personal information belongs to you. Consent can be withdrawn at any time.", anchor: "consent-and-control" },
      { icon: "Globe" as AtAGlanceIcon, title: "When it applies", answer: "Once you register to access the Apps, Newsletters, and Services.", anchor: "when-policy-applies" },
      { icon: "Mail" as AtAGlanceIcon, title: "Talk to us", answer: "Questions, requests, or to withdraw consent — email team@starrytrader.com.", anchor: "contact-us" },
    ],
    fullNoticeCta: "Read the full notice below",
  },

  fullNotice: {
    heading: "The full notice.",
    sections: [
      {
        id: "consent-and-control",
        letter: "A",
        title: "Consent and your control",
        blocks: [
          { type: "p", text: "By registering to use our Services, you consent to us processing your personal information in accordance with this Privacy and Cookie Policy (the “Policy”). This is the legal basis upon which we process your personal information, alongside what is necessary for the performance of our obligations. You may withdraw such consent at any time by writing to team@starrytrader.com." },
          { type: "p", text: "We want you to enjoy personalised experiences anytime, anywhere, on any device. That requires us to collect personal information from you. We want you to be in control of that information and to know at all times where and how it is being used. This is of paramount importance to us." },
          { type: "h3", text: "The basics" },
          { type: "p", text: "This Policy explains:" },
          {
            type: "ul",
            items: [
              { text: "what information we may collect about you;" },
              { text: "what we may do with the information we collect about you;" },
              { text: "whether we share your information with anyone else;" },
              { text: "where we store your information;" },
              { text: "how we keep your information secure; and" },
              { text: "your rights in relation to your information." },
            ],
          },
          { type: "p", text: "At StarryTrader we take your privacy seriously. We operate on the principle that your personal information belongs to you and only you decide who you want to share it with and why. This is fundamental to the way we work, and we are committed to providing a secure environment for you to store your personal information and share it with others when you choose to." },
        ],
      },
      {
        id: "when-policy-applies",
        letter: "B",
        title: "When this policy applies",
        blocks: [
          { type: "p", text: "This Policy and the Terms of Use apply to your use of the Website and to your use of the Apps, Newsletters, and the Services once you register to access the Apps and use the Services." },
        ],
      },
      {
        id: "what-we-collect",
        letter: "C",
        title: "What information we may collect",
        blocks: [
          { type: "h3", text: "Information you voluntarily provide" },
          { type: "p", text: "If you contact us (by email, through the Website, or through the Apps), we may keep a record of that correspondence for two years in case we need to contact you about the issue, for operational performance improvement, and/or for nuisance-caller management. We will not use it for marketing purposes." },
          { type: "p", text: "If you report a problem with the Website, the Apps, Newsletters, and/or the Services, we may keep that information for two years in case we need to contact you about the issue, for operational performance improvement, and/or for nuisance-caller management. We will not use it for marketing purposes." },
          { type: "p", text: "The information you give us may include your name, address, telephone number, and email address." },
          { type: "h3", text: "Information we collect about you and your device" },
          { type: "p", text: "When you use the Website, the Apps, Newsletters and interact with our Services, we may use technology such as that provided by Google Analytics, Sailthru, Impact, and/or Mixpanel to collect information about your visit to our Website and your use of the Apps and/or Newsletters. These tools enable us to analyse how you and others interact with our Website, Apps, and Newsletters. The information we collect may include:" },
          {
            type: "ul",
            items: [
              { text: "your IP address;" },
              { text: "the type of browser you use (for example, Chrome or Safari);" },
              { text: "the number of sessions per browser on each device;" },
              { text: "the type of device (for example, Samsung) and operating system (for example, Android) you are using;" },
              { text: "referrer information;" },
              { text: "time zone;" },
              { text: "whether you opened our newsletters;" },
              { text: "user preferences; and" },
              { text: "which pages you visited." },
            ],
          },
        ],
      },
      {
        id: "what-we-do-with-it",
        letter: "D",
        title: "What we do with your information",
        blocks: [
          { type: "p", text: "We use the information you provide to:" },
          {
            type: "ul",
            items: [
              { text: "enable us to provide the Services;" },
              { text: "provide you with the app's core features and payments;" },
              { text: "contact and communicate with you about your account, or in response to any requests, questions, comments, or feedback about our products;" },
              { text: "ensure that content from our Website, Apps, and Newsletters is presented in the most effective manner for you and your device, to achieve the most user-friendly navigation experience;" },
              { text: "provide you with marketing information about us and our services;" },
              { text: "notify you about changes to the Website, Apps, Newsletters, and the Services;" },
              { text: "carry out our obligations arising out of the Terms of Use; and/or" },
              { text: "defend our servers against malicious attacks;" },
              { text: "for internal record-keeping and administrative purposes;" },
              { text: "to administer and protect our website (including troubleshooting, data analysis, testing, system maintenance, support, reporting, and hosting of data)." },
            ],
          },
          { type: "p", text: "Where we propose using your personal information for any other purposes, we will notify you first. You will be given the opportunity to withhold or withdraw your consent for the use of your personal information for purposes other than those listed above." },
        ],
      },
      {
        id: "apple-sign-in",
        letter: "E",
        title: "Apple Sign In and advertising",
        blocks: [
          { type: "p", text: "We have a Sign In with Apple option across our iOS and Android mobile apps, and on our website. By using this service, you give your consent to link this account to any identifying data used in the StarryTrader app, including:" },
          {
            type: "ul",
            items: [
              { text: "Your phone number if you sign up to the StarryTrader messaging group" },
              { text: "IDFA advertising tracker on iOS or GPS ADID on Android" },
            ],
          },
        ],
      },
      {
        id: "aggregated-and-anonymised",
        letter: "F",
        title: "Aggregated and anonymised data",
        blocks: [
          { type: "p", text: "We may share anonymised usage data which does not identify you specifically with third parties. We may combine your data with that of other users of our Website, Apps, and Newsletters and share this information in aggregated and anonymised form with third parties to help us improve the design and delivery of our software tools, to increase effectiveness for all users, and to allow us to monetise our Website, Apps, and Newsletters, which enables us to provide our Services to you." },
        ],
      },
      {
        id: "who-we-share-with",
        letter: "G",
        title: "Who we share your information with",
        blocks: [
          { type: "p", text: "We will only share your non-anonymised information with other organisations where we have your permission to do so in accordance with this Policy, or where we believe it is necessary for a legitimate reason connected with the Website, the Apps, the Newsletters, and/or our Services." },
          { type: "p", text: "We work with analytics providers and we may receive information about you from them. Below is a non-exhaustive list of third parties we work with. We may work with third parties not listed below or stop working with the third parties listed below." },
          {
            type: "ul",
            items: [
              { text: "Google" },
              { text: "Apple" },
            ],
          },
        ],
      },
      {
        id: "contact-us",
        letter: "H",
        title: "Contact us",
        blocks: [
          { type: "p", text: "For more information, please contact Andre Liu at team@starrytrader.com." },
        ],
      },
    ] as PrivacySection[],
  },

  definitions: {
    title: "Definitions and technical details",
    placeholder:
      "Further detail on our sub-processors, retention periods per data category, and the cookies we set will be added here as our practices evolve. Last reviewed: 2026-05-27.",
  },

  closer: {
    heading: "Have a privacy question?",
    sub: "Privacy is a real conversation, not a one-way disclosure. If something is unclear, if you want to exercise a right, or if you spot something we should improve, write to us.",
    primaryCta: { label: "Email the team", mailto: "mailto:team@starrytrader.com" },
    secondaryCta: { label: "Read about how we are funded", href: "/funding" },
  },
} as const;
