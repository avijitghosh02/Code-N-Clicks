import { readFileSync, writeFileSync } from "node:fs";

const siteUrl = "https://codenclicksit.in";
const whitelist = readFileSync("40urls.txt", "utf8");
const urls = whitelist
  .split(/\r?\n/)
  .map((line) => line.replace(/^\s*\d+\.\s*/, "").trim())
  .filter((line) => /^https?:\/\//i.test(line))
  .map((line) => {
    const url = new URL(line);
    if (url.hostname !== "codenclicksit.in" || url.search || url.hash) {
      throw new Error(`Unsupported URL in 40urls.txt: ${line}`);
    }
    return `https://${url.host}${url.pathname}`;
  });

const paths = new Set(urls.map((url) => new URL(url).pathname));
if (urls.length !== 40 || paths.size !== 40) {
  throw new Error(`Expected 40 unique approved URLs; found ${urls.length} entries and ${paths.size} paths.`);
}

const entries = urls
  .map((url) => `  <url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>weekly</changefreq><priority>${url === `${siteUrl}/` ? "1.0" : "0.7"}</priority></url>`)
  .join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

writeFileSync("public/sitemap.xml", xml);
console.log(`Generated ${urls.length} approved sitemap URLs from 40urls.txt.`);
