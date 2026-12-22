import type { MetadataRoute } from "next";
import { CASES, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...CASES.map((c) => `/work/${c.slug}/`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
