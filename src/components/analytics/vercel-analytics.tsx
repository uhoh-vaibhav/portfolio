"use client";

import { Analytics } from "@vercel/analytics/next";

export function VercelAnalytics({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return <Analytics />;
}
