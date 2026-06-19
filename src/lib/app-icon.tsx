import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Read the brand mark once and inline it so the generated icon does not depend
// on a network fetch at render time.
const logoSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/starrytrader-logo-light.png"),
).toString("base64")}`;

/**
 * Renders the StarryTrader mark centered on the brand dark background.
 * Used by the app/icon and app/apple-icon file conventions.
 */
export function renderAppIcon(size: { width: number; height: number }) {
  const inner = Math.round(size.width * 0.74);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#131A35",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={inner} height={inner} style={{ objectFit: "contain" }} alt="" />
      </div>
    ),
    size,
  );
}
