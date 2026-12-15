import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailTemplate } from "@/components/templates/project-detail-template";
import { getAdjacentProjects, getProject, getProjects } from "@/content";
import { loadProjectMdx } from "@/content/projects/mdx";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const MdxBody = await loadProjectMdx(project.slug);
  const { prev, next } = getAdjacentProjects(project.slug);

  return <ProjectDetailTemplate project={project} prev={prev} next={next} MdxBody={MdxBody} />;
}
