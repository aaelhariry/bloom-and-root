const assert = require("node:assert/strict");
const site = process.env.SITE || "http://127.0.0.1:3030";
const seen = new Set([
  "/",
  "/shop",
  "/quiz",
  "/checkout",
  "/confirmation",
  "/search",
  "/registration",
  "/login",
]);
(async () => {
  for (const path of seen) {
    const response = await fetch(site + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert(!html.includes("NEXT_HTTP_ERROR_FALLBACK;404"), path);
    for (const [, url] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g))
      seen.add(url);
  }
  assert.equal([...seen].filter((p) => p.startsWith("/product/")).length, 48);
  assert(
    (await (await fetch(site + "/missing-page")).text()).includes(
      "Off the garden path",
    ),
  );
  console.log(
    seen.size,
    "routes, including all products, plus custom 404 passed",
  );
})();
