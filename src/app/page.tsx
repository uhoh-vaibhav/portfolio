import { ContactBand } from "@/components/sections/contact-band";
import { ExperienceHighlight } from "@/components/sections/experience-highlight";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GithubPanel } from "@/components/sections/github-panel";
import { Hero } from "@/components/sections/hero";
import { ProofStrip, type ProofFact } from "@/components/sections/proof-strip";
import { ResearchHighlight } from "@/components/sections/research-highlight";
import { SkillsSection } from "@/components/sections/skill-group";
import {
  getExperiences,
  getFeaturedProjects,
  getProjects,
  getSocialLinks,
  research,
  site,
  skillGroups,
} from "@/content";
import { loadGithubSnapshot } from "@/lib/github/loader";

export default function HomePage() {
  const isDev = process.env.NODE_ENV !== "production";
  const visibleProjects = getProjects();
  const visibleExperiences = getExperiences();
  const githubSnapshot = loadGithubSnapshot();

  const proofFacts: ProofFact[] = [];
  if (research) {
    proofFacts.push({
      label: "Publication",
      value: `${research.conference} (IEEE Xplore)`,
      href: "/research",
    });
  }
  const jobiffi = visibleExperiences.find((e) => e.slug === "jobiffi");
  if (jobiffi) {
    proofFacts.push({
      label: "Internship",
      value: `${jobiffi.organization} (May–Jul 2026)`,
      href: `/experience/${jobiffi.slug}`,
      placeholder: jobiffi.placeholder,
    });
  }
  if (githubSnapshot) {
    proofFacts.push({
      label: "GitHub",
      value: `${githubSnapshot.profile.publicRepos} public repositories`,
      href: "#github",
    });
  }
  const realProjects = visibleProjects.filter((p) => !p.placeholder);
  if (realProjects.length > 0) {
    proofFacts.push({
      label: "Projects",
      value: `${realProjects.length} public ${realProjects.length === 1 ? "project" : "projects"}`,
      href: "/projects",
    });
  } else if (isDev && visibleProjects.length > 0) {
    proofFacts.push({
      label: "Projects",
      value: `${visibleProjects.length} scaffold entries`,
      href: "/projects",
      placeholder: true,
    });
  }

  return (
    <>
      <Hero />
      <ProofStrip facts={proofFacts} />
      <FeaturedProjects projects={getFeaturedProjects(3)} />
      <SkillsSection groups={skillGroups} showDevPlaceholder={isDev} />
      <ExperienceHighlight experiences={visibleExperiences} />
      <ResearchHighlight research={research} />
      <GithubPanel snapshot={githubSnapshot} />
      <ContactBand
        email={site.publicEmail}
        availabilityText={site.availabilityText}
        socials={getSocialLinks("home")}
      />
    </>
  );
}
