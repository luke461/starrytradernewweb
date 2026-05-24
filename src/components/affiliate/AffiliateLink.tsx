"use client";

/**
 * AffiliateLink renders a styled <button> that intercepts the user with
 * <PromoCodeModal> before sending them to the partner's affiliate URL.
 *
 * Wrapper component (rather than a hook) so an existing <a> in the JSX can
 * be swapped out in place without restructuring the parent — pass through
 * the caller's className/style/children to reuse existing CTA styling.
 *
 * Do NOT wrap this component (or the modal it renders) in an ancestor that
 * applies CSS `transform`, `filter`, `perspective`, `will-change: transform`,
 * or `contain: paint`. Those properties create a containing block for fixed
 * descendants and will clip the modal overlay to that ancestor. The modal
 * is a sibling of the trigger button inside a fragment for exactly this
 * reason — no portal is needed today.
 */
import { type CSSProperties, type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";
import { PromoCodeModal } from "./PromoCodeModal";

type AffiliateLinkProps = {
  href: string;
  promoCode: string;
  partnerName: string;
  brandColor?: string;
  rewardCopy?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function AffiliateLink({
  href,
  promoCode,
  partnerName,
  brandColor,
  rewardCopy,
  className,
  style,
  children,
}: AffiliateLinkProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          // TODO(analytics): emit affiliate_link_click { partner: partnerName }
          setOpen(true);
        }}
        className={cn("cursor-pointer border-0", className)}
        style={style}
      >
        {children}
      </button>
      <PromoCodeModal
        open={open}
        onClose={() => setOpen(false)}
        affiliateUrl={href}
        promoCode={promoCode}
        partnerName={partnerName}
        brandColor={brandColor}
        rewardCopy={rewardCopy}
      />
    </>
  );
}
