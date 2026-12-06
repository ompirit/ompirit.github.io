const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

const output = join(__dirname, "..", "output");
const origin = "https://www.ompirit.com";

function read(route) {
  const file = route.endsWith("/") ? `${route}index.html` : route;
  return readFileSync(join(output, file), "utf8");
}

test("the generated sitemap lists unique pages with working navigation and metadata", () => {
  const urls = Array.from(read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
  assert.equal(urls.length, new Set(urls).size);
  const routes = urls.map((url) => {
    const parsed = new URL(url);
    assert.equal(parsed.origin, origin);
    return parsed.pathname;
  });
  const articles = ["/blog/legacy-rails-upgrade-checklist/", "/blog/aws-cost-review-saas/"];
  for (const required of ["/", "/about/", "/services/", "/case-studies/", "/contact/", "/consultation/", "/pricing/", "/blog/", ...articles]) {
    assert.ok(routes.includes(required), required);
  }
  const blog = read("/blog/");
  for (const article of articles) assert.ok(blog.includes(`href="${article}"`), article);
  assert.equal(routes.filter((route) => /^\/services\/.+\/$/.test(route)).length, 6);
  assert.equal(routes.filter((route) => /^\/case-studies\/.+\/$/.test(route)).length, 3);

  const titles = new Set();
  const descriptions = new Set();
  for (const route of routes) {
    const html = read(route);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
    assert.ok(title && description, route);
    assert.ok(!titles.has(title) && !descriptions.has(description), route);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}${route}">`), route);
    assert.match(html, /property="og:image"/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.match(html, /data-track="consultation_click"/);
    const structuredData = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const types = structuredData["@graph"].map((node) => node["@type"]);
    assert.ok(types.includes("Organization") && types.includes("Person"), route);
    if (route === "/") assert.ok(types.includes("WebSite"), route);
    if (/^\/services\/.+\/$/.test(route)) assert.ok(types.includes("Service"), route);
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/_bridgetown\/static\/[^"]+)"/g)) {
      assert.ok(existsSync(join(output, asset)), asset);
    }
  }
});

test("homepage cards, proposed prices, enquiry options, and old links render", () => {
  const home = read("/");
  assert.equal([...home.matchAll(/class="card service-card"/g)].length, 6);
  assert.equal([...home.matchAll(/class="card case-card"/g)].length, 3);
  assert.equal([...home.matchAll(/class="card price-card"/g)].length, 6);
  const portrait = "/images/sarbada3.png";
  assert.ok(existsSync(join(output, portrait)));
  for (const html of [home, read("/about/")]) {
    assert.ok(html.includes(`<img class="founder-photo" src="${portrait}"`));
    assert.ok(html.includes(`"image": "${origin}${portrait}"`));
  }
  for (const fragment of ["top", "services", "case-study", "team", "process", "contact", "one", "two", "three", "four", "five"]) {
    assert.ok(home.includes(`id="${fragment}"`), fragment);
  }

  const pricing = read("/pricing/");
  assert.equal([...pricing.matchAll(/class="card price-card"/g)].length, 7);
  for (const amount of ["$199", "$150", "$299", "$499", "$1,500"]) assert.ok(pricing.includes(amount), amount);
  const contact = read("/contact/");
  for (const [, id] of pricing.matchAll(/\/contact\/\?service=([\w-]+)/g)) {
    assert.ok(contact.includes(`<option value="${id}">`), id);
  }
  assert.match(contact, /name="_gotcha"/);
  assert.match(contact, /href="mailto:ompirit\.sw@gmail\.com"/);

  for (const route of ["/posts/", "/updates/2023/07/14/welcome-to-bridgetown/"]) {
    assert.match(read(route), /http-equiv="refresh" content="0; url=\/blog\/"/);
  }
});

test("consultation links open the request form in the browser", () => {
  const home = read("/");
  const links = Array.from(home.matchAll(/<a [^>]*href="([^"]+)" data-track="consultation_click">([^<]+)/g));
  for (const label of ["Book a free 30-minute consultation", "Book a consultation"]) {
    assert.ok(links.some(([, href, text]) => href === "/consultation/" && text.trim() === label), label);
  }
  assert.ok(links.every(([, href]) => href === "/consultation/"));

  const consultation = read("/consultation/");
  assert.match(consultation, /<form [^>]*action="https:\/\/formspree\.io\/f\/[^"]+" method="post"/);
  assert.match(consultation, /data-contact-kind="consultation"/);
  assert.match(consultation, /data-contact-email="ompirit\.sw@gmail\.com"/);
  assert.match(consultation, /href="mailto:ompirit\.sw@gmail\.com\?subject=Free%2030-minute%20consultation%20request"/);
  assert.match(consultation, /name="service" type="hidden" value="consultation"/);
  for (const name of ["name", "email", "timezone", "availability", "message"]) {
    assert.match(consultation, new RegExp(`name="${name}"[^>]*\\brequired\\b`), name);
  }
});
