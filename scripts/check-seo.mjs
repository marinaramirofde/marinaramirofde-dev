import assert from "node:assert/strict";
import { readdir, readFile, access } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { siteConfig } from "../site.config.mjs";

const root = resolve("dist");
const paths = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".html")) paths.push(path);
  }
}
const decode = value => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'");
const attribute = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1] || "");
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(match => match[0]);
function meta(html, key) {
  const found = tags(html, "meta").filter(tag => attribute(tag, "name") === key || attribute(tag, "property") === key);
  assert.equal(found.length, 1, `Expected one ${key}`);
  return attribute(found[0], "content");
}
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
assert.equal(sitemapUrls.length, new Set(sitemapUrls).size, "Duplicate sitemap URLs");
const sitemapIndex = await readFile(join(root, "sitemap-index.xml"), "utf8");
assert.ok(sitemapIndex.includes(`${siteConfig.url}sitemap.xml`));
const robots = await readFile(join(root, "robots.txt"), "utf8");
assert.ok(robots.includes(`Sitemap: ${siteConfig.url}sitemap-index.xml`));
assert.ok(robots.includes("Allow: /"));
const titles = new Set();
const descriptions = new Set();
const identities = new Map();
const canonicals = new Set();
let images = 0;
let internalLinks = 0;
let schemaDocuments = 0;
await walk(root);
for (const path of paths) {
  const label = relative(root, path).replace(/\\/g, "/");
  const html = await readFile(path, "utf8");
  const titleMatches = [...html.matchAll(/<title\b[^>]*>(.*?)<\/title>/gs)];
  assert.equal(titleMatches.length, 1, `${label}: one title`);
  const title = decode(titleMatches[0][1]);
  assert.ok(title.includes("Marina Ramiro Fernández"), `${label}: identity in title`);
  assert.ok(!titles.has(title), `${label}: duplicate title`);
  titles.add(title);
  const description = meta(html, "description");
  assert.ok(description.length > 30 && description.length < 500, `${label}: description length`);
  assert.ok(!descriptions.has(description), `${label}: duplicate description`);
  descriptions.add(description);
  assert.equal(tags(html, "h1").length, 1, `${label}: one H1 in initial HTML`);
  assert.equal(tags(html, "main").length, 1, `${label}: main landmark`);
  const head = html.slice(0, html.indexOf("</head>"));
  assert.ok(!/data-i18n(?:-content)?="meta\./.test(head), `${label}: client script must not replace page metadata`);
  assert.ok(!/hreflang=/.test(head), "Do not advertise non-existent language URLs");
  assert.equal(attribute(tags(html, "html")[0], "lang"), "es");
  const canonicalTags = tags(html, "link").filter(tag => attribute(tag, "rel") === "canonical");
  assert.equal(canonicalTags.length, 1, `${label}: one canonical`);
  const canonical = attribute(canonicalTags[0], "href");
  const expected = new URL(label.replace(/index\.html$/, ""), siteConfig.url).href;
  assert.equal(canonical, expected, `${label}: canonical`);
  assert.ok(!canonicals.has(canonical));
  canonicals.add(canonical);
  const noindex = meta(html, "robots").includes("noindex");
  assert.equal(sitemapUrls.includes(canonical), !noindex, `${label}: sitemap/indexability agreement`);
  assert.equal(meta(html, "og:title"), title);
  assert.equal(meta(html, "twitter:title"), title);
  assert.equal(meta(html, "og:description"), description);
  assert.equal(meta(html, "twitter:description"), description);
  assert.equal(meta(html, "og:url"), canonical);
  assert.equal(meta(html, "og:locale"), "es_ES");
  assert.equal(meta(html, "twitter:card"), "summary_large_image");
  assert.equal(meta(html, "twitter:image"), meta(html, "og:image"));
  assert.ok(meta(html, "og:image:alt").length > 15);
  const imageURL = new URL(meta(html, "og:image"));
  assert.ok(imageURL.href.startsWith(siteConfig.url));
  await access(join(root, decodeURIComponent(imageURL.href.slice(siteConfig.url.length))));
  const ld = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.equal(ld.length, 1, `${label}: one JSON-LD graph`);
  const graph = JSON.parse(ld[0][1]);
  schemaDocuments++;
  assert.equal(graph["@context"], "https://schema.org");
  const nodes = graph["@graph"];
  assert.equal(nodes.length, new Set(nodes.map(node => node["@id"])).size, `${label}: unique entity IDs`);
  const person = nodes.filter(node => node["@type"] === "Person");
  assert.equal(person.length, 1);
  assert.equal(person[0].name, "Marina Ramiro Fernández");
  assert.ok(person[0].sameAs.includes("https://github.com/marinaramirofde"));
  assert.ok(person[0].sameAs.includes("https://www.instagram.com/marinaramirofde_dev/"));
  assert.ok(person[0].sameAs.every(url => /^https:\/\//.test(url) && !/amazon|ko-fi|mailto|whatsapp/.test(url)));
  assert.ok(!person[0].birthDate && !person[0].email && !person[0].telephone && !person[0].homeLocation);
  assert.ok(!person[0].knowsAbout.some(topic => /Gestión de proyectos|Transferencia tecnológica|Innovación abierta|Desarrollo de producto/.test(topic)));
  const page = nodes.find(node => node["@id"] === `${canonical}#webpage`);
  assert.ok(page, `${label}: WebPage entity`);
  assert.equal(page.name, title);
  if (["index.html", "sobre-mi/index.html", "formacion-experiencia/index.html"].includes(label)) {
    assert.equal(page["@type"], "ProfilePage");
    assert.equal(page.mainEntity["@id"], person[0]["@id"]);
  }
  for (const node of nodes) {
    const previous = identities.get(node["@id"]);
    if (previous) assert.deepEqual(node, previous, `Contradictory identity ${node["@id"]}`);
    identities.set(node["@id"], node);
  }
  for (const tag of tags(html, "img")) {
    assert.ok(/\balt="/.test(tag), `${label}: image missing alt`);
    images++;
  }
  const elementIDs = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(elementIDs.length, new Set(elementIDs).size, `${label}: duplicate HTML IDs`);
  for (const tag of tags(html, "a")) {
    const href = attribute(tag, "href");
    if (!href || /^(mailto:|tel:|javascript:)/.test(href)) continue;
    const link = new URL(href, canonical);
    if (!link.href.startsWith(siteConfig.url)) continue;
    const local = decodeURIComponent(link.href.slice(siteConfig.url.length).split(/[?#]/)[0]);
    const target = join(root, local.endsWith("/") || !local || !/\.[a-z0-9]+$/i.test(local) ? `${local}${local && !local.endsWith("/") ? "/" : ""}index.html` : local);
    await access(target).catch(() => { throw new Error(`${label}: broken internal link ${href}`); });
    if (link.hash) {
      const targetHtml = await readFile(target, "utf8");
      assert.ok(targetHtml.includes(`id="${decodeURIComponent(link.hash.slice(1))}"`), `${label}: missing anchor ${href}`);
    }
    internalLinks++;
  }
}
// Every internal graph reference must resolve to an entity in the built site.
function checkReferences(value) {
  if (!value || typeof value !== "object") return;
  if (value["@id"] && !value["@type"]) assert.ok(identities.has(value["@id"]), `Unresolved entity ${value["@id"]}`);
  Object.values(value).forEach(item => Array.isArray(item) ? item.forEach(checkReferences) : checkReferences(item));
}
for (const node of identities.values()) checkReferences(node);
assert.equal(sitemapUrls.length, paths.length - 1, "Only the internal component catalogue is noindex");
console.log(JSON.stringify({ pages: paths.length, sitemapUrls: sitemapUrls.length, jsonLdDocuments: schemaDocuments, uniqueEntities: identities.size, imagesWithAlt: images, internalLinks, result: "PASS" }, null, 2));
