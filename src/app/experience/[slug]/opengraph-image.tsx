import { getExperience, getExperiences, site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const dynamicParams = false;
export const alt = `Experience case study — ${site.siteName}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getExperiences().map((entry) => ({ slug: entry.slug }));
}

export default async function ExperienceOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getExperience(slug);
  if (!entry) {
    return renderOgImage({
      eyebrow: "// experience",
      title: site.siteName,
      subtitle: site.designation,
    });
  }

  return renderOgImage({
    eyebrow: "// internship contribution",
    title: entry.organization,
    subtitle: entry.overview,
    tags: entry.technologies.slice(0, 5),
    footerLeft: `${site.siteName} · ${entry.roleTitle ?? "Experience"}`,
  });
}
