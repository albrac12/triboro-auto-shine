import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
const read = (f) => readFileSync("dist/" + f, "utf8");
const sitemap = read("sitemap.xml"),
  titles = new Set();
for (const file of readdirSync("dist").filter((f) => f.endsWith(".html"))) {
  const html = read(file);
  assert.equal(html.match(/src="\/tri-boro.png"/g)?.length, 2);
  const path = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  const url = "https://triboroautobody.com" + path;
  assert.equal(html.match(/<h1>/g)?.length, 1);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title));
  titles.add(title);
  assert(html.includes('rel="canonical" href="' + url + '"'));
  assert(!html.includes("triboro-auto-shine.lovable.app"));
  assert.equal(sitemap.includes("<loc>" + url + "</loc>"), !html.includes('content="noindex"'));
  JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1]);
  for (const [, href] of html.matchAll(
    /(?:href|src|content)="(?:https:\/\/triboroautobody.com)?(\/[^"]*|#[a-z-]+)"/g,
  )) {
    const [route, id] = href.split("#");
    const dest =
      route === "/"
        ? "index.html"
        : route
          ? route.slice(1) + (route.includes(".") ? "" : ".html")
          : file;
    assert(existsSync("dist/" + dest), file + " " + href);
    if (id) assert(read(dest).includes('id="' + id + '"'), href);
  }
}
console.log(
  "Verified",
  titles.size,
  "pages, local links, canonical URLs, sitemap and structured data",
);
