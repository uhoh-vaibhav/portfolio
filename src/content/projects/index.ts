import { projectSchema, type Project } from "../schemas";
import { z } from "zod";

/**
 * Development placeholders ONLY. They are flagged `placeholder: true`, so production builds never
 * include them (spec 8.7). Replace with real, verified projects (docs/project-readiness-checklist.md).
 */
export const projects: Project[] = z.array(projectSchema).parse([
  {
    slug: "placeholder-project-a",
    title: "Placeholder project A",
    summary: "Development placeholder. Replace with a real, verified project.",
    status: "in-progress",
    context: "personal",
    category: "backend",
    tags: ["Node.js", "TypeScript", "MongoDB"],
    year: 2026,
    featured: true,
    order: 1,
    problem: "Placeholder problem description for development layout verification.",
    solution: "Placeholder solution description for development layout verification.",
    contributions: [
      "Placeholder contribution: API design and request validation.",
      "Placeholder contribution: automated test coverage.",
    ],
    challenges: ["Placeholder challenge: keeping schema validation strict without boilerplate."],
    lessons: ["Placeholder lesson: separating domain contracts from transport adapters."],
    links: {},
    published: false,
    placeholder: true,
    readinessConfirmed: false,
  },
  {
    slug: "placeholder-project-b",
    title: "Placeholder project B",
    summary: "Development placeholder. Replace with a real, verified project.",
    status: "prototype",
    context: "academic",
    category: "full-stack",
    tags: ["React", "TypeScript", "REST APIs"],
    year: 2026,
    featured: true,
    order: 2,
    problem: "Placeholder problem description for alternating showcase verification.",
    solution: "Placeholder solution description for alternating showcase verification.",
    contributions: [
      "Placeholder contribution: server-rendered views paired with typed API handlers.",
    ],
    challenges: ["Placeholder challenge: responsive layout across mobile and desktop grids."],
    lessons: ["Placeholder lesson: reserving media aspect ratios avoids layout shift."],
    links: {},
    published: false,
    placeholder: true,
    readinessConfirmed: false,
  },
]);
