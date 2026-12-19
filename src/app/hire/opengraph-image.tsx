import { getFeaturedProjects, site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = `${site.siteName} — Hiring Snapshot`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function HireOpenGraphImage() {
  const featured = getFeaturedProjects(3).map((project) => project.title);
  return renderOgImage({
    eyebrow: "// hiring snapshot",
    title: site.siteName,
    subtitle: `${site.designation} — target roles, verified stack, and flagship projects.`,
    tags: featured,
  });
}
