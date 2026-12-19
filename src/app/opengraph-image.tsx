import { site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = `${site.siteName} — ${site.designation}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "// portfolio",
    title: site.siteName,
    subtitle: site.designation,
  });
}
