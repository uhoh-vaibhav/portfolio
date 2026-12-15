import type { ComponentType } from "react";

const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "placeholder-project-a": () => import("./placeholder-project-a.mdx"),
  "placeholder-project-b": () => import("./placeholder-project-b.mdx"),
};

/** Loads optional MDX narrative for a project when a matching module is registered. */
export async function loadProjectMdx(slug: string): Promise<ComponentType | null> {
  const load = loaders[slug];
  if (!load) return null;
  const mod = await load();
  return mod.default;
}
