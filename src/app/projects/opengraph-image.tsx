import { getProjects, site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = `Projects by ${site.siteName}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function ProjectsOpenGraphImage() {
  const titles = getProjects()
    .slice(0, 3)
    .map((project) => project.title);
  return renderOgImage({
    eyebrow: "// selected engineering work",
    title: "Projects",
    subtitle: `Independently built software systems and APIs by ${site.siteName}, labeled with honest statuses.`,
    tags: titles,
  });
}
