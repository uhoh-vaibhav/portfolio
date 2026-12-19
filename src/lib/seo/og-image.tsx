import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content";
import { resolveSiteUrl } from "@/lib/site-url";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const sansSemiBoldPromise = readFile(
  join(
    /* turbopackIgnore: true */ process.cwd(),
    "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf",
  ),
);
const sansRegularPromise = readFile(
  join(
    /* turbopackIgnore: true */ process.cwd(),
    "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf",
  ),
);
const monoMediumPromise = readFile(
  join(
    /* turbopackIgnore: true */ process.cwd(),
    "node_modules/geist/dist/fonts/geist-mono/GeistMono-Medium.ttf",
  ),
);

export type OgImageInput = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tags?: string[];
  footerLeft?: string;
  footerRight?: string;
};

/**
 * Shared 1200x630 Satori Open Graph PNG builder (spec 18, ad.md Wave 1.6).
 * Satori requires explicit inline values and `display: flex` on multi-child containers.
 */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  tags = [],
  footerLeft = site.availabilityText,
  footerRight = "APIs · Systems · Security",
}: OgImageInput): Promise<ImageResponse> {
  const [sansSemiBold, sansRegular, monoMedium] = await Promise.all([
    sansSemiBoldPromise,
    sansRegularPromise,
    monoMediumPromise,
  ]);
  const host = resolveSiteUrl().host;
  const visibleTags = tags.slice(0, 5);
  const titleFontSize = title.length > 34 ? 54 : title.length > 22 ? 62 : 72;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        backgroundColor: "#07090b",
        backgroundImage:
          "radial-gradient(circle at 86% 12%, rgba(16, 185, 129, 0.14), transparent 52%), linear-gradient(180deg, #0c1316 0%, #07090b 65%)",
        color: "#ecf1f0",
        fontFamily: "Geist",
        border: "1px solid #1e272d",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "Geist Mono",
          fontSize: 20,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#10b981",
        }}
      >
        <span>{eyebrow}</span>
        <span style={{ color: "#7b8889" }}>{host}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: titleFontSize,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#ecf1f0",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            lineHeight: 1.35,
            color: "#a3b0b0",
            maxWidth: "960px",
          }}
        >
          {subtitle}
        </div>
        {visibleTags.length > 0 ? (
          <div style={{ display: "flex", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
            {visibleTags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: 16,
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  backgroundColor: "#12181c",
                  border: "1px solid #1e272d",
                  color: "#ecf1f0",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #1e272d",
          paddingTop: "24px",
          fontSize: 21,
          color: "#a3b0b0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span>{footerLeft}</span>
        </div>
        <span style={{ fontFamily: "Geist Mono", fontSize: 18, color: "#7b8889" }}>
          {footerRight}
        </span>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
      fonts: [
        { name: "Geist", data: sansRegular, style: "normal", weight: 400 },
        { name: "Geist", data: sansSemiBold, style: "normal", weight: 600 },
        { name: "Geist Mono", data: monoMedium, style: "normal", weight: 500 },
      ],
    },
  );
}
