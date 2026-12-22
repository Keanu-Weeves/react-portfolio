/** Where the site lives, for the sitemap and share previews. Set SITE_URL once there's a custom domain. */
export const SITE_URL =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.NETLIFY && process.env.URL) ||
  "http://localhost:3000";
export const EMAIL = "edwards.cody51@yahoo.com";
export const GITHUB = "https://github.com/Keanu-Weeves";
export const LINKEDIN = "https://www.linkedin.com/in/cody-edwards-756769202";

/** `slug` is both the case study's address and the id of its section on the homepage. */
export const CASES = [
  { slug: "hearthos", name: "HearthOS" },
  { slug: "platform", name: "The operations platform" },
  { slug: "divburglar", name: "DivBurglar" },
] as const;

export type CaseSlug = (typeof CASES)[number]["slug"];

/** The case study after this one, going back to the first at the end. */
export function nextCase(slug: CaseSlug) {
  const i = CASES.findIndex((c) => c.slug === slug);
  return CASES[(i + 1) % CASES.length];
}
