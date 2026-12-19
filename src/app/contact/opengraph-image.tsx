import { site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = `Contact ${site.siteName}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function ContactOpenGraphImage() {
  return renderOgImage({
    eyebrow: "// contact",
    title: `Contact ${site.siteName}`,
    subtitle: `Direct channels and message form for backend and full-stack opportunities.`,
  });
}
