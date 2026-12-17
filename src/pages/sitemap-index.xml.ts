import type { APIRoute } from "astro";
import { assetUrl } from "../seo/metadata";
import { escapeXml } from "../seo/xml";
export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${escapeXml(assetUrl("sitemap.xml"))}</loc></sitemap></sitemapindex>`,
  { headers: { "Content-Type": "application/xml; charset=utf-8" } }
);
