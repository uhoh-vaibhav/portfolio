import { track } from "@vercel/analytics";

/**
 * Emits a privacy-friendly custom event when Vercel Web Analytics is loaded (`window.va`).
 * Safe no-op when analytics is disabled (local dev, tests, CI, or unapproved consent).
 */
export function trackResumeDownload(source: "hero" | "navbar" | "mobile-menu" | "actions"): void {
  if (typeof window === "undefined" || typeof window.va !== "function") return;
  try {
    track("resume_downloaded", { source });
  } catch {
    // Analytics must never interrupt downloading or viewing the PDF.
  }
}
