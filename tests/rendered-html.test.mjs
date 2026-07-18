import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Ruibotong homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /瑞博通贸易有限公司/);
  assert.match(html, /Reliable Connections/);
  assert.match(html, /RBT PRODUCT SYSTEM/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("server-renders the searchable product catalog and local assets", async () => {
  const response = await render("/products");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Products for/);
  assert.match(html, /THE COMPLETE CATALOG/);
  assert.match(html, /RBT-AP25/);
  assert.match(html, /Explore 162 products across 45 original product lines/);

  const catalogData = await readFile(new URL("../app/products/catalog-data.ts", import.meta.url), "utf8");
  assert.match(catalogData, /export const catalogProducts/);
  assert.match(catalogData, /"id": "p162"/);
  await access(new URL("../public/catalog/p001/1.jpg", import.meta.url));
});
