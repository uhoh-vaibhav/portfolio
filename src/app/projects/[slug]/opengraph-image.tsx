import { getProject, getProjects, site } from "@/content";
import { OG_IMAGE_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const dynamicParams = false;
export const alt = `Project case study — ${site.siteName}`;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return renderOgImage({
      eyebrow: "// project",
      title: site.siteName,
      subtitle: site.designation,
    });
  }

  return renderOgImage({
    eyebrow: `// project · ${project.status} · ${project.year}`,
    title: project.title,
    subtitle: project.summary,
    tags: project.tags,
    footerLeft: `${site.siteName} · ${project.category}`,
  });
}
