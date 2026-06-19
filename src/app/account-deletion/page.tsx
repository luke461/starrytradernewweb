import type { Metadata } from "next";
import { Reveal } from "@/components/decoration/Reveal";
import { Sparkle } from "@/components/decoration/Sparkle";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "How to request deletion of your StarryTrader account, what data we delete, what we keep, and for how long.",
};

const steps = [
  {
    strong: "Delete it inside the app.",
    text: "Open the StarryTrader app and go to Settings. Choose Delete account, then follow the prompts to confirm your request.",
  },
  {
    strong: "Or email us.",
    text: "Write to team@starrytrader.com from the email address on your account, with the subject \"Delete my account\". We action the request and reply when it is complete.",
  },
];

const dataRows = [
  {
    type: "Account profile data you gave us (such as your name and email address)",
    happens: "Deleted",
    retention: "Within 90 days of your request",
  },
  {
    type: "App activity and usage data linked to your account",
    happens: "Deleted",
    retention: "Within 90 days of your request",
  },
  {
    type: "Device and analytics data linked to your account (such as device type and app usage)",
    happens: "Deleted",
    retention: "Within 90 days of your request",
  },
  {
    type: "Support and correspondence records",
    happens: "Kept",
    retention: "Two years",
  },
  {
    type: "Records we must keep for legal, tax, or compliance reasons",
    happens: "Kept",
    retention: "Up to 7 years",
  },
  {
    type: "Aggregated and anonymised usage data that does not identify you",
    happens: "Kept",
    retention: "Retained indefinitely",
  },
];

export default function AccountDeletionPage() {
  return (
    <div className="relative">
      {/* Hero (dark) */}
      <section className="relative overflow-hidden bg-starry-deep pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="absolute inset-0 bg-hero-cosmic opacity-90" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <Reveal>
            <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-starry-blue-light">
              ACCOUNT DELETION
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance font-display text-[40px] font-semibold leading-[1.1] tracking-tight text-ink-primary md:text-[56px]">
              Delete your StarryTrader account.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[600px] text-[18px] leading-relaxed text-ink-soft">
              You own your account, and you can delete it whenever you want. This page shows you how to request
              deletion and exactly what happens to your data.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Body (light) */}
      <section className="relative bg-light-pale py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          {/* App and developer */}
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-starry-violet-deep">
              The app
            </p>
            <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight tracking-tight text-ink-on-light md:text-[30px]">
              App and developer
            </h2>
            <p className="mt-6 text-[16px] leading-[1.7] text-ink-on-light md:text-[17px]">
              This page covers the <strong className="font-semibold">StarryTrader</strong> app, published on
              Google Play by <strong className="font-semibold">Emmanuel Carter</strong>. It applies to
              the account you create to use the app and the Services.
            </p>
          </Reveal>

          {/* How to request deletion */}
          <Reveal>
            <div className="mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-starry-violet-deep">
                The steps
              </p>
              <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight tracking-tight text-ink-on-light md:text-[30px]">
                How to request account deletion
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-ink-on-light md:text-[17px]">
                You can delete your account in two ways. Choose whichever is easier for you.
              </p>
              <ol className="mt-6 list-decimal space-y-3 pl-5 text-[16px] leading-[1.7] text-ink-on-light marker:font-semibold marker:text-starry-violet-deep md:text-[17px]">
                {steps.map((s) => (
                  <li key={s.strong}>
                    <strong className="font-semibold text-ink-on-light">{s.strong}</strong>{" "}
                    {s.text}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* What happens to your data */}
          <Reveal>
            <div className="mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-starry-violet-deep">
                Your data
              </p>
              <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight tracking-tight text-ink-on-light md:text-[30px]">
                What happens to your data
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-ink-on-light md:text-[17px]">
                When we complete your request, we delete the data below and keep only what we are required to.
              </p>

              <div className="mt-8 overflow-x-auto rounded-2xl border border-starry-violet-soft/25 bg-white">
                <table className="w-full border-collapse text-left text-[15px] md:text-[16px]">
                  <thead>
                    <tr className="border-b border-starry-violet-soft/25">
                      <th className="px-5 py-4 font-display font-semibold text-ink-on-light">Data type</th>
                      <th className="px-5 py-4 font-display font-semibold text-ink-on-light">What happens</th>
                      <th className="px-5 py-4 font-display font-semibold text-ink-on-light">Retention</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataRows.map((row) => (
                      <tr key={row.type} className="border-b border-starry-violet-soft/15 last:border-0 align-top">
                        <td className="px-5 py-4 leading-[1.6] text-ink-on-light">{row.type}</td>
                        <td className="px-5 py-4 leading-[1.6]">
                          <span
                            className={
                              row.happens === "Deleted"
                                ? "font-semibold text-starry-violet-deep"
                                : "font-semibold text-ink-on-light-soft"
                            }
                          >
                            {row.happens}
                          </span>
                        </td>
                        <td className="px-5 py-4 leading-[1.6] text-ink-on-light-soft">{row.retention}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closer (dark) */}
      <section className="relative overflow-hidden bg-starry-deep py-24 md:py-32">
        <div className="absolute inset-0 bg-hero-cosmic opacity-80" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
          <Sparkle tone="violet" size={26} className="mx-auto mb-5" />
          <Reveal>
            <h2 className="text-balance font-display text-[32px] font-semibold leading-tight tracking-tight text-ink-primary md:text-[40px]">
              Need a hand with deletion?
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              Email the team and we will walk you through it and confirm when your account is gone.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-8 flex justify-center">
              <a
                href="mailto:team@starrytrader.com?subject=Delete%20my%20account"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-starry-violet-deep px-6 py-3 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(76,63,224,0.55)] transition-all duration-200 hover:-translate-y-[1px] hover:bg-starry-violet"
              >
                Email the team
                <span aria-hidden className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="h-16" aria-hidden />
    </div>
  );
}
