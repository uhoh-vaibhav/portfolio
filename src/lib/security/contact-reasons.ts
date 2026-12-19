export const CONTACT_REASON_IDS = [
  "general",
  "job-opportunity",
  "freelance",
  "collaboration",
] as const;

export type ContactReason = (typeof CONTACT_REASON_IDS)[number];

export const CONTACT_REASON_OPTIONS: ReadonlyArray<{
  value: ContactReason;
  label: string;
  tag: string | null;
}> = [
  { value: "general", label: "General inquiry", tag: null },
  { value: "job-opportunity", label: "Job opportunity", tag: "[Job opportunity]" },
  { value: "freelance", label: "Freelance", tag: "[Freelance]" },
  { value: "collaboration", label: "Collaboration", tag: "[Collaboration]" },
];

export function formatContactReasonLabel(reason: ContactReason | undefined): {
  label: string;
  tag: string | null;
} {
  const match = CONTACT_REASON_OPTIONS.find((item) => item.value === reason);
  return match ?? CONTACT_REASON_OPTIONS[0]!;
}
