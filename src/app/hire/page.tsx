import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmail } from "@/components/contact/copy-email";
import { SocialLinks } from "@/components/layout/social-links";
import { ExperienceCard } from "@/components/sections/experience-card";
import { ResearchCard } from "@/components/sections/research-card";
import { SkillsSection } from "@/components/sections/skill-group";
import { JsonLd } from "@/components/seo/json-ld";
import { AvailabilityPill } from "@/components/ui/availability-pill";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink } from "@/components/ui/external-link";
import { Heading } from "@/components/ui/heading";
import { ArrowRightIcon, GitHubIcon } from "@/components/ui/icons";
import { ResumeActions } from "@/components/ui/resume-actions";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import {
  about,
  getExperiences,
  getFeaturedProjects,
  getSocialLinks,
  research,
  site,
  skillGroups,
  socialLinks,
} from "@/content";
import { getResumeInfo } from "@/lib/resume";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildPersonJsonLd } from "@/lib/seo/structured-data";
import { resolveSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = buildPageMetadata({
  title: "Hiring Snapshot",
  path: "/hire",
  canonicalPath: "/",
  imagePath: "/hire/opengraph-image",
  imageAlt: `${site.siteName} — Hiring Snapshot`,
  description: `One-page recruiter snapshot for ${site.siteName}: availability, target backend and full-stack roles, projects, stack, resume and contact.`,
});

/**
 * Shareable one-minute recruiter snapshot (`/hire`, ad.md Wave 1.2).
 * Reuses existing verified content cleanly and sets canonical URL to `/`.
 */
export default function HirePage() {
  const resume = getResumeInfo(site.resume);
  const featured = getFeaturedProjects(3);
  const visibleExperiences = getExperiences();
  const contactSocials = getSocialLinks("contact");

  return (
    <>
      <JsonLd data={buildPersonJsonLd({ siteUrl: resolveSiteUrl(), site, socials: socialLinks })} />

      <Section aria-labelledby="hire-heading" className="pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div className="max-w-3xl">
          <p className="font-mono text-label uppercase text-accent">{"// hiring snapshot"}</p>
          <div className="mt-4">
            <AvailabilityPill text={site.availabilityText} />
          </div>
          <Heading level={1} id="hire-heading" className="mt-5">
            {site.siteName}
          </Heading>
          <p className="mt-2 text-h3 text-text-secondary">{site.designation}</p>
          <p className="mt-4 max-w-[64ch] text-body-lg text-text-secondary">
            {about.summaryPlaceholder ? site.intro.text : about.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ResumeActions resume={resume} size="md" />
            <ButtonLink href="/contact" size="md" variant={resume ? "secondary" : "primary"}>
              Contact me
              <ArrowRightIcon className="size-[1.1em]" />
            </ButtonLink>
            <ButtonLink href="/projects" size="md" variant="outline">
              All projects
            </ButtonLink>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-5">
            <CopyEmail email={site.publicEmail} />
            <SocialLinks links={contactSocials} aria-label="Profile links" />
          </div>
        </div>
      </Section>

      <Section aria-labelledby="snapshot-fit-heading" className="section-band py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="font-mono text-label uppercase text-accent">{"// role fit"}</p>
            <Heading level={2} id="snapshot-fit-heading" visual="h4" className="mt-3">
              Target engineering roles
            </Heading>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-small text-text-secondary">
              <li>Backend Developer &amp; Full-Stack Developer (Full-Time or Internships)</li>
              <li>
                Core focus: REST APIs, Node.js/Express, TypeScript, Python/FastAPI, PostgreSQL
              </li>
              <li>AI/ML data pipelines paired with schema validation and containerized CI/CD</li>
            </ul>
          </Card>

          <Card>
            <p className="font-mono text-label uppercase text-accent">{"// security & quality"}</p>
            <Heading level={2} visual="h4" className="mt-3">
              Engineering defaults verified in this site
            </Heading>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-small text-text-secondary">
              <li>Enforced Content Security Policy, HSTS, strict origin &amp; Turnstile checks</li>
              <li>
                Standard{" "}
                <a
                  href="/.well-known/security.txt"
                  className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent-hover hover:decoration-accent-hover"
                >
                  /.well-known/security.txt
                </a>{" "}
                disclosure endpoint
              </li>
              <li>WCAG 2.2 AA accessibility, zero phone leaks in HTML, and Lighthouse budgets</li>
            </ul>
          </Card>
        </div>
      </Section>

      {featured.length > 0 ? (
        <Section aria-labelledby="hire-projects-heading" className="border-t border-border-subtle">
          <SectionHeader
            id="hire-projects-heading"
            eyebrow="01 // selected projects"
            title="Flagship work"
            description="Public repositories with honest build statuses, code, and case studies."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {featured.map((project) => (
              <Card key={project.slug} interactive className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge kind={project.status} />
                    <span className="font-mono text-label uppercase text-text-muted">
                      {project.year}
                    </span>
                  </div>
                  <Heading level={3} visual="h4" className="mt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent-hover"
                    >
                      {project.title}
                    </Link>
                  </Heading>
                  <p className="mt-2 text-small text-text-secondary">{project.summary}</p>
                  <ul aria-label={`${project.title} stack`} className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 5).map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-small font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline"
                  >
                    Case study
                    <ArrowRightIcon className="size-4" />
                  </Link>
                  {project.links.github ? (
                    <ExternalLink
                      href={project.links.github}
                      showIcon
                      className={buttonClasses({ variant: "ghost", size: "sm" })}
                    >
                      <GitHubIcon className="size-4" />
                      GitHub
                    </ExternalLink>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}

      <SkillsSection
        groups={skillGroups}
        eyebrow="02 // stack"
        title="Capabilities and stack"
        description="Core backend, full-stack, data and infrastructure areas organized by domain, with no ratings."
      />

      {visibleExperiences.length > 0 ? (
        <Section aria-labelledby="hire-exp-heading" className="section-band">
          <SectionHeader
            id="hire-exp-heading"
            eyebrow="03 // experience"
            title="Internship experience"
          />
          <div className="space-y-6">
            {visibleExperiences.map((entry) => (
              <ExperienceCard key={entry.slug} experience={entry} />
            ))}
          </div>
        </Section>
      ) : null}

      {research ? (
        <Section aria-labelledby="hire-research-heading" className="section-band">
          <SectionHeader
            id="hire-research-heading"
            eyebrow="04 // research"
            title="Published paper"
          />
          <ResearchCard research={research} />
        </Section>
      ) : null}
    </>
  );
}
