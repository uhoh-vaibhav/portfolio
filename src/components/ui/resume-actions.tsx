import { buttonClasses, type ButtonSize } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { DownloadIcon } from "@/components/ui/icons";
import type { ResumeInfo } from "@/lib/resume";
import { cn } from "@/lib/utils";
import { ResumeDownloadLink } from "./resume-download-link";

type ResumeActionsProps = {
  resume: ResumeInfo | null;
  size?: ButtonSize;
  showUpdated?: boolean;
  className?: string;
};

/**
 * View and Download actions sourced from a single replaceable PDF path (FR-09, spec 12.3).
 * Renders nothing while the PDF file is absent ("absent data means absent UI").
 */
export function ResumeActions({
  resume,
  size = "lg",
  showUpdated = true,
  className,
}: ResumeActionsProps) {
  if (!resume) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <ResumeDownloadLink
        href={resume.href}
        downloadName={resume.downloadName}
        source="actions"
        className={buttonClasses({ variant: "primary", size })}
      >
        <DownloadIcon className="size-[1.1em]" />
        {resume.label}
      </ResumeDownloadLink>
      <ExternalLink
        href={resume.href}
        showIcon
        className={buttonClasses({ variant: "secondary", size })}
      >
        View Resume
      </ExternalLink>
      {showUpdated && resume.updatedLabel ? (
        <span className="font-mono text-label text-text-muted">
          Updated{" "}
          {resume.updatedAtIso ? (
            <time dateTime={resume.updatedAtIso}>{resume.updatedLabel}</time>
          ) : (
            resume.updatedLabel
          )}
        </span>
      ) : null}
    </div>
  );
}
