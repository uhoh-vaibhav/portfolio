import { site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = `About ${site.siteName}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function AboutOpenGraphImage() {
  return renderOgImage({
    eyebrow: "// about · profile",
    title: `About ${site.siteName}`,
    subtitle: `${site.designation} — engineering focus, capability groups, and background.`,
  });
}
