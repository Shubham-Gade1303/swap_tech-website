import { chromium } from "playwright";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { readdirSync } from "node:fs";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
const baseURL = "http://127.0.0.1:4180";
const p = await browser.newPage({
  baseURL,
  viewport: { width: 1440, height: 960 },
});
const errors = [];
const btn = (name) => p.getByRole("button", { name, exact: true }).first();
const loc = (sel) => p.locator(sel).first();
const wait = (n) => p.waitForTimeout(n);
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text().slice(0, 180));
});
p.setDefaultTimeout(9000);
async function go(path) {
  assert.equal((await p.goto(path)).status(), 200);
  await p.evaluate(() => document.fonts.ready);
}
const shot = (name) =>
  p.screenshot({ path: tmpdir() + "/swap" + name + ".png" });
async function frame() {
  return p.evaluate(() => {
    const at = (sel) => document.querySelector(sel);
    const center = (el) => {
      const r = el.getBoundingClientRect();
      return [r.x + r.width / 2, r.y + r.height / 2];
    };
    const hub = center(at(".hub"));
    const planets = Array.from(document.querySelectorAll(".planet"), (el) => {
      const [x, y] = center(el);
      const angle = Math.atan2(y - hub[1], x - hub[0]);
      const m = new DOMMatrix(
        getComputedStyle(el.parentElement).transform,
      ).multiply(new DOMMatrix(getComputedStyle(el).transform));
      return [
        angle,
        Math.abs(m.b) + Math.abs(m.a - 1),
        Math.hypot(x - hub[0], y - hub[1]) / at(".orbit").offsetWidth,
      ];
    });
    const g = at(".wave .rider:last-child"),
      path = at(".wave path");
    const a = g.getCTM(),
      matrix = path.getCTM().inverse().multiply(a);
    const point = path.getPointAtLength(
      (parseFloat(getComputedStyle(g).offsetDistance) * path.getTotalLength()) /
        100,
    );
    const wave = [
      matrix.e,
      matrix.f,
      Math.hypot(matrix.e - point.x, matrix.f - point.y),
      matrix.b,
    ];
    return {
      hub,
      planets,
      wave,
      head: at(".hero").offsetHeight,
      words: [...document.querySelectorAll(".words span")].map(
        (el) => getComputedStyle(el).opacity,
      ),
      x: [".technologies", ".row0", ".row1"].map(
        (sel) => center(at(sel + ">div"))[0],
      ),
      deck: [...document.querySelectorAll(".slip")].map(
        (el) => getComputedStyle(el).zIndex,
      ),
      beam: at(".beam").getCTM().e,
      profile: at(".browser svg").getBoundingClientRect().x,
    };
  });
}
const delta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
try {
  await go("/");
  await p.mouse.move(0, 0);
  await wait(700);
  await shot("home1");
  const h = await frame();
  await wait(2000);
  const k = await frame();
  await shot("home2");
  console.log("hero", h.head, k.head, h.x, k.x);
  assert.equal(h.head, k.head);
  assert(k.x[0] < h.x[0] && k.x[1] < h.x[1] && k.x[2] > h.x[2]);
  await wait(1600);
  assert.notDeepEqual(h.words, (await frame()).words);
  await loc("#technology").evaluate((el) => el.scrollIntoView());
  await wait(650);
  await shot("orbit1");
  const a = await frame();
  await wait(2000);
  const b = await frame();
  await shot("orbit2");
  console.log(
    "orbit",
    a.hub,
    b.hub,
    a.planets.map((v, i) => delta(v[0], b.planets[i][0]).toFixed(3)),
    "wave",
    a.wave,
    b.wave,
  );
  assert.deepEqual(a.hub, b.hub);
  b.planets.forEach(([angle, error, r], i) => {
    assert(error < 0.005);
    assert(Math.abs(r - (i < 14 ? 0.41 : 0.25)) < 0.01);
    assert(
      Math.abs(delta(a.planets[i][0], angle) - (i < 14 ? 0.449 : -0.698)) < 0.13,
    );
  });
  assert(
    a.wave[2] < 1 &&
      b.wave[2] < 1 &&
      Math.abs(b.wave[0] - a.wave[0]) > 10 &&
      Math.abs(b.wave[3]) < 0.01,
  );
  assert.notEqual(a.beam, b.beam);
  await wait(1500);
  const c = await frame();
  assert.notDeepEqual(a.deck, c.deck);
  assert.notEqual(a.profile, c.profile);
  await btn("React").focus();
  await wait(150);
  const f = await frame();
  await wait(400);
  assert.deepEqual(f.planets, (await frame()).planets);
  assert.equal(await p.locator("header .motionTool").count(), 0);
  await btn("React").blur();
  await wait(400);
  assert.notEqual(f.planets[0][0], (await frame()).planets[0][0]);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.reload();
  await wait(450);
  const still = await frame();
  await wait(500);
  assert.deepEqual(still, await frame());
  assert.equal(still.words[0], "1");
  console.log("Motion passed");
  const urls = new Set();
  const paths = [
    "/",
    "/services/",
    "/work/",
    "/about/",
    "/contact/",
    "/404.html",
    ...readdirSync("out/work", { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
      .map((d) => "/work/" + d.name + "/"),
  ];
  for (const path of paths) {
    await go(path);
    if (path.startsWith("/work/") && path !== "/work/") await p.reload();
    for (const href of await p
      .locator("a")
      .evaluateAll((nodes) => nodes.map((a) => a.href)))
      if (href.startsWith(baseURL)) urls.add(href);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await p.setViewportSize({ width, height: 900 });
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert.equal(overflow, 0, path + " " + width);
      if (path === "/")
        assert(
          await p.locator(".planet").evaluateAll((nodes) =>
            nodes.every((el) => {
              const r = el.getBoundingClientRect(),
                card = el.closest("article").getBoundingClientRect();
              return (
                r.left >= card.left &&
                r.right <= card.right &&
                r.top >= card.top &&
                r.bottom <= card.bottom
              );
            }),
          ),
        );
    }
  }
  for (const url of urls) {
    const r = await p.request.get(url);
    assert.equal(r.status(), 200, url);
    const hash = new URL(url).hash;
    if (hash)
      assert((await r.text()).includes('id="' + hash.slice(1) + '"'), url);
  }
  console.log(paths.length, "pages", urls.size, "links");
  await go("/");
  await p.keyboard.press("Tab");
  assert.equal(
    await p.evaluate(() => document.activeElement.textContent),
    "Skip to content",
  );
  await btn("Services").click();
  await p.getByText("All services", { exact: true }).click();
  await p.waitForURL("**/services/");
  await btn("Toggle dark mode").click();
  await p.reload();
  assert(await p.locator("html.dark").count());
  await shot("dark");
  await btn("Search").focus();
  await p.keyboard.press("Enter");
  await p.getByLabel("Search site").fill("Flow ERP");
  await p.getByRole("dialog").getByText("Flow ERP").click();
  await p.waitForURL("**/work/flow/");
  await p.getByText("Request a similar project").click();
  await p.waitForURL("**/contact/**");
  assert.equal(await loc("select").inputValue(), "erp");
  assert((await loc("textarea").inputValue()).includes("Flow ERP"));
  await loc("#name").fill("Test & Example");
  const draft = loc('a[href^="https://wa.me/"]');
  const url = new URL(await draft.getAttribute("href"));
  assert.equal(url.searchParams.get("text"), await loc("output").textContent());
  assert.equal(url.pathname, "/917447366962");
  assert.equal(
    await loc('a[href^="tel:"]').getAttribute("href"),
    "tel:+917447366962",
  );
  await p.setViewportSize({ width: 320, height: 780 });
  await btn("Open navigation").click();
  await p.getByRole("dialog").getByText("Our Work").click();
  await p.waitForURL("**/work/");
  await btn("Billing Software").click();
  assert.equal(await p.locator(".preview").count(), 3);
  await go("/#faq");
  await loc("#question0 button").focus();
  await p.keyboard.press("Enter");
  await p.getByText(/We build websites, ERP/).waitFor();
  assert.deepEqual(errors, []);
  console.log("Passed");
} finally {
  console.log(errors.slice(0, 3));
  await browser.close();
}
