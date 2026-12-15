import { skillsSchema } from "./schemas";

/**
 * Skills are categories with technology labels, never ratings (decision 22/23, CR-08).
 * TODO(content): confirm the lists below before launch. Groups with no items are not rendered.
 */
export const skillGroups = skillsSchema.parse([
  { name: "Backend", items: [] },
  { name: "Frontend", items: [] },
  { name: "Databases", items: [] },
  { name: "Programming languages", items: [] },
  { name: "Cloud and DevOps", items: [] },
  { name: "Tools and frameworks", items: [] },
]);
