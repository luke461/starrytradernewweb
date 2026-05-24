"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type PromoCodeModalProps = {
  open: boolean;
  onClose: () => void;
  promoCode: string;
  affiliateUrl: string;
  partnerName: string;
  rewardCopy?: string;
  brandColor?: string;
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const openOutboundTab = (url: string) => {
  window.open(url, "_blank", "noopener,noreferrer");
};

export function PromoCodeModal({
  open,
  onClose,
  promoCode,
  affiliateUrl,
  partnerName,
  rewardCopy,
  brandColor,
}: PromoCodeModalProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [inlineCopied, setInlineCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    // TODO(analytics): emit promo_modal_open here
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.clearTimeout(focusTimer);
      // Restore focus on next frame so AnimatePresence exit doesn't race.
      const target = previouslyFocusedRef.current;
      if (target) {
        requestAnimationFrame(() => target.focus());
      }
    };
  }, [open, onClose]);

  // Reset transient label state when the modal re-opens.
  useEffect(() => {
    if (open) {
      setCopied(false);
      setInlineCopied(false);
    }
  }, [open]);

  const onCardKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const root = cardRef.current;
    if (!root) return;
    const focusables = Array.from(
      root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => !el.hasAttribute("aria-hidden") && el.offsetParent !== null);
    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      return true;
    } catch {
      // Clipboard unavailable (insecure context or older browser) — continue without copying.
      return false;
    }
  }, [promoCode]);

  const handleManual = useCallback(() => {
    // TODO(analytics): emit promo_modal_cta_click { variant: "manual" }
    onClose();
    openOutboundTab(affiliateUrl);
  }, [affiliateUrl, onClose]);

  const handleCopyAndContinue = useCallback(async () => {
    // TODO(analytics): emit promo_modal_cta_click { variant: "copy_and_continue" }
    await copyToClipboard();
    setCopied(true);
    await new Promise((r) => window.setTimeout(r, 700));
    openOutboundTab(affiliateUrl);
    onClose();
  }, [affiliateUrl, copyToClipboard, onClose]);

  const handleInlineCopy = useCallback(async () => {
    const ok = await copyToClipboard();
    if (ok) {
      setInlineCopied(true);
      window.setTimeout(() => setInlineCopied(false), 1500);
    }
  }, [copyToClipboard]);

  const primaryStyle = brandColor
    ? { backgroundColor: brandColor, boxShadow: `0 10px 24px -10px ${brandColor}99` }
    : undefined;
  const codeColorStyle = brandColor ? { color: brandColor } : undefined;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-starry-deep/80 backdrop-blur-md" />
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-modal-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onCardKeyDown}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-[20px] border border-white/10 bg-starry-mid shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-start justify-between gap-3 px-6 pt-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-starry-blue-light">
                  {partnerName} signup
                </p>
                <h2
                  id="promo-modal-title"
                  className="mt-1 font-display text-[22px] font-semibold leading-tight text-ink-primary"
                >
                  Don&apos;t miss out on your reward!
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                type="button"
                aria-label="Close"
                className="-mr-1 rounded-full p-2 text-ink-muted transition-colors hover:bg-white/5 hover:text-ink-primary"
              >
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
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-6 pb-6 pt-4">
              <p className="text-[15px] leading-relaxed text-ink-soft">
                To be eligible for your sign-up reward, please copy the promo code below and paste it
                when submitting your application.
              </p>

              {rewardCopy && (
                <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">{rewardCopy}</p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-starry-deep/40 px-4 py-3">
                <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-ink-muted">
                  Promo Code:
                </span>
                <span
                  className="font-mono text-[16px] font-semibold tracking-[0.14em] text-ink-primary"
                  style={codeColorStyle}
                >
                  {promoCode}
                </span>
                <button
                  type="button"
                  onClick={handleInlineCopy}
                  aria-label={`Copy promo code ${promoCode}`}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-starry-blue-light transition-colors hover:bg-white/5"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  {inlineCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="border-t border-white/5 bg-starry-deep/40 px-6 py-5">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleManual}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/15 px-5 text-[15px] font-medium text-ink-primary transition-colors hover:border-white/35 hover:bg-white/5 sm:w-auto"
                >
                  I&apos;ll enter it manually
                </button>
                <button
                  type="button"
                  onClick={handleCopyAndContinue}
                  style={primaryStyle}
                  className={
                    "group/cta inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium transition-all duration-200 hover:-translate-y-[1px] sm:w-auto " +
                    (brandColor
                      ? "text-white hover:brightness-110"
                      : "bg-starry-violet-deep text-white shadow-[0_8px_24px_-8px_rgba(76,63,224,0.55)] hover:bg-starry-violet hover:shadow-[0_12px_30px_-10px_rgba(107,91,255,0.65)]")
                  }
                >
                  {copied ? "Copied!" : "Copy Code & Continue"}
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
