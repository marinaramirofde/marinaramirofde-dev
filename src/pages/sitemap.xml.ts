import type { APIRoute } from "astro";
import { pageMetadata, pageUrl } from "../seo/metadata";
import { escapeXml } from "../seo/xml";
export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(pageMetadata).filter(([, page]) => !page.noindex).map(([route]) => `  <url><loc>${escapeXml(pageUrl(route))}</loc></url>`).join("\n")}\n</urlset>`,
  { headers: { "Content-Type": "application/xml; charset=utf-8" } }
);
