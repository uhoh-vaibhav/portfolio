/**
 * RFC 9116 security disclosure metadata (`/.well-known/security.txt`, ad.md Wave 1.7).
 * Update `SECURITY_TXT_EXPIRES` annually before expiry. Never embeds phone numbers (NFR-05).
 */
export const SECURITY_TXT_EXPIRES = "2027-12-19T00:00:00.000Z";

export function buildSecurityTxt(siteUrl: URL, contactEmail: string): string {
  const canonical = new URL("/.well-known/security.txt", siteUrl).toString();
  return [
    `Contact: mailto:${contactEmail}`,
    `Expires: ${SECURITY_TXT_EXPIRES}`,
    "Preferred-Languages: en",
    `Canonical: ${canonical}`,
    "",
  ].join("\n");
}
