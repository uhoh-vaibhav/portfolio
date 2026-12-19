import { site } from "@/content";
import { buildSecurityTxt } from "@/lib/seo/security-txt";
import { resolveSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export function GET() {
  const body = buildSecurityTxt(resolveSiteUrl(), site.publicEmail);
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
