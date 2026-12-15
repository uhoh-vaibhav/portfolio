import { aboutSchema, type AboutContent } from "./schemas";

/**
 * About page content (spec 9.2, FR-03).
 * Confirmed items: interests (spec 2.4 / 9.2) and the Jobiffi internship dates (decision 3).
 * Education, final bio copy, certifications and achievements remain omitted/placeholder until
 * verified details are supplied (CR-01, CR-06).
 */
export const about: AboutContent = aboutSchema.parse({
  summary:
    "About introduction copy pending. Update `about.summary` in src/content/about.ts and set `summaryPlaceholder: false` before launch.",
  summaryPlaceholder: true,
  interests: [
    "Backend development",
    "Full-stack development",
    "REST APIs",
    "Node.js and Express",
    "React and TypeScript",
    "MongoDB",
    "Python",
    "Machine learning fundamentals",
    "Cloud and DevOps",
    "Application security",
  ],
  timeline: [
    {
      id: "education-placeholder",
      period: "Education (dates pending)",
      title: "Education details pending",
      context: "Development placeholder",
      description:
        "Supply your degree, institution and dates in src/content/about.ts with `placeholder: false`.",
      kind: "education",
      placeholder: true,
    },
    {
      id: "jobiffi-internship",
      period: "May 2026 – July 2026",
      title: "Internship at Jobiffi",
      context: "Completed",
      description:
        "Contributed to backend REST APIs, authentication flows, security hardening, and frontend/backend integration at a general contribution level.",
      kind: "internship",
      href: "/experience/jobiffi",
      placeholder: true,
    },
  ],
  certifications: [],
  achievements: [],
});
