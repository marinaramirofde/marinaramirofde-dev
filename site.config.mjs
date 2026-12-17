// One public origin/base for Astro, canonicals, entity IDs, sitemap and robots.
// For a verified custom domain set SITE_URL and BASE_PATH=/ together.
const origin = new URL(process.env.SITE_URL || "https://marinaramirofde.github.io");
if (origin.protocol !== "https:" || origin.pathname !== "/" || origin.search || origin.hash) {
  throw new Error("SITE_URL must be an HTTPS origin without a path, query or fragment.");
}
const base = `/${(process.env.BASE_PATH ?? "/marinaramirofde-dev").replace(/^\/+|\/+$/g, "")}`;
export const siteConfig = {
  origin: origin.origin,
  base,
  url: new URL(`${base.replace(/\/$/, "")}/`, origin).href
};
