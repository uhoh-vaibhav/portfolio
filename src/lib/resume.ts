import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { SiteConfig } from "@/content/schemas";
import { publicFileExists } from "./public-files";

export { publicFileExists };

export type ResumeInfo = {
  href: string;
  downloadName: string;
  label: string;
  updatedAtIso?: string;
  updatedLabel?: string;
};

const UPDATED_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Formats a build-time PDF file modification date cleanly (`Dec 19, 2026`).
 */
export function formatResumeUpdatedDate(mtime: Date): string {
  return UPDATED_FORMATTER.format(mtime);
}

/**
 * Returns resume metadata only when the PDF actually exists in `/public` (spec 7.1, FR-09),
 * enriched with its build-time last-modified label (`ad.md` Wave 1.8).
 */
export function getResumeInfo(
  resume: SiteConfig["resume"],
  publicDir: string = path.join(/* turbopackIgnore: true */ process.cwd(), "public"),
): ResumeInfo | null {
  if (!publicFileExists(resume.path, publicDir)) return null;

  const relative = resume.path.replace(/^\/+/, "");
  const resolved = path.resolve(/* turbopackIgnore: true */ publicDir, relative);
  try {
    const stat = fs.statSync(/* turbopackIgnore: true */ resolved);
    return {
      href: resume.path,
      downloadName: resume.downloadName,
      label: resume.label,
      updatedAtIso: stat.mtime.toISOString(),
      updatedLabel: formatResumeUpdatedDate(stat.mtime),
    };
  } catch {
    return { href: resume.path, downloadName: resume.downloadName, label: resume.label };
  }
}
