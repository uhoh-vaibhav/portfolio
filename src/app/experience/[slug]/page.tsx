import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienceCaseStudyTemplate } from "@/components/templates/experience-case-study-template";
import { getExperience, getExperiences } from "@/content";
import { loadExperienceMdx } from "@/content/experience/mdx";

export const dynamicParams = false;

export function generateStaticParams() {
  return getExperiences().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getExperience(slug);
  if (!entry) return { title: "Experience not found" };
  return {
    title: `${entry.organization} — Experience`,
    description: `Contribution-level internship case study at ${entry.organization}.`,
  };
}

export default async function ExperienceCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getExperience(slug);
  if (!entry) notFound();

  const MdxBody = await loadExperienceMdx(entry.slug);

  return <ExperienceCaseStudyTemplate entry={entry} MdxBody={MdxBody} />;
}
