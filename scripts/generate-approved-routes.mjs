import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const whitelistPath = resolve("40urls.txt");
const outputPath = resolve("src/lib/approved-routes.generated.ts");
const whitelist = readFileSync(whitelistPath, "utf8");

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

const paths = [...new Set(urls.map((url) => new URL(url).pathname))];
if (urls.length !== 40 || paths.length !== 40) {
  throw new Error(`Expected 40 unique approved URLs; found ${urls.length} entries and ${paths.length} paths.`);
}

const output = `// Generated from 40urls.txt by scripts/generate-approved-routes.mjs. Do not edit by hand.\n` +
  `export const approvedPaths = new Set<string>(${JSON.stringify(paths, null, 2)});\n\n` +
  `export const approvedSitemapUrls = ${JSON.stringify(urls, null, 2)};\n`;

writeFileSync(outputPath, output);
console.log(`Generated allowlist for ${paths.length} approved URLs from 40urls.txt.`);
