"use client";

import type { ReactNode } from "react";
import { trackResumeDownload } from "@/lib/analytics";

type ResumeDownloadLinkProps = {
  href: string;
  downloadName: string;
  source: "hero" | "navbar" | "mobile-menu" | "actions";
  onClick?: () => void;
  className?: string;
  children: ReactNode;
};

/**
 * Resume download anchor that records a custom Vercel Analytics event on click when enabled.
 */
export function ResumeDownloadLink({
  href,
  downloadName,
  source,
  onClick,
  className,
  children,
}: ResumeDownloadLinkProps) {
  return (
    <a
      href={href}
      download={downloadName}
      onClick={() => {
        trackResumeDownload(source);
        onClick?.();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
