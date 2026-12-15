import { experienceSchema, type Experience } from "../schemas";
import { z } from "zod";

/**
 * Verified experience case studies live under /experience/[slug] (decision 18).
 * The Jobiffi entry is populated here once you supply the role title, responsibilities,
 * challenges and learnings, and after every sentence passes docs/confidentiality-checklist.md.
 */
export const experiences: Experience[] = z.array(experienceSchema).parse([]);

/**
 * Development-only Jobiffi scaffold so /experience/jobiffi and the Experience cards can be
 * reviewed before verified copy arrives. Excluded from production builds (`placeholder: true`).
 */
export const devPlaceholderExperiences: Experience[] = z.array(experienceSchema).parse([
  {
    slug: "jobiffi",
    organization: "Jobiffi",
    roleTitle: "Role title pending (placeholder)",
    type: "internship",
    startDate: "2026-05",
    endDate: "2026-07",
    status: "completed",
    overview:
      "Development placeholder for the Jobiffi internship case study. Replace with verified contribution-level copy vetted against docs/confidentiality-checklist.md.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "REST APIs",
      "Authentication and authorization",
      "Google OAuth",
      "LinkedIn OpenID Connect",
      "Backend security improvements",
      "Rate limiting",
      "Error handling",
      "Frontend and backend integration",
    ],
    responsibilities: [
      "Placeholder: describe general responsibilities without internal URLs, schemas or metrics.",
    ],
    contributions: [
      "Placeholder: describe backend API and authentication contributions using contribution-level wording.",
      "Placeholder: summarize security improvements such as rate limiting and consistent error handling.",
      "Placeholder: describe frontend and backend integration work in general terms.",
    ],
    challenges: [
      "Placeholder: describe engineering challenges generically (problem category and approach).",
    ],
    learnings: ["Placeholder: summarize key engineering takeaways from the internship."],
    placeholder: true,
  },
]);
