import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
const baseURL = "http://127.0.0.1:4180";
try {
  const p = await browser.newPage({
    baseURL,
    viewport: { width: 1440, height: 900 },
  });
  await p.goto("/");
  await p.waitForTimeout(500);
  await p.locator(".row0").evaluate((el) => el.scrollIntoView());
  await p.mouse.move(500, 200);
  await p.waitForTimeout(350);
  const state = () =>
    p.evaluate(() =>
      [".row0>div", ".row1>div"].map(
        (s) => document.querySelector(s).getBoundingClientRect().left,
      ),
    );
  const before = await state();
  await p.waitForTimeout(450);
  const after = await state();
  assert.equal(before[0], after[0]);
  assert(after[1] > before[1]);
  await p.mouse.click(500, 200);
  await p.waitForURL("**/work/*/");
  await p.goto("/#technology");
  await p.waitForTimeout(600);
  const hub = await p.locator(".hub").boundingBox();
  await p.mouse.move(hub.x + 5, hub.y + 5);
  await p.waitForTimeout(200);
  await p.getByRole("button", { name: "React", exact: true }).hover();
  assert(
    await p
      .locator(".orbitName")
      .first()
      .evaluate((el) => el.textContent === "React"),
  );
  for (const s of [".outer", ".inner"])
    assert.equal(
      await p
        .locator(s)
        .evaluate((el) => getComputedStyle(el).animationPlayState),
      "paused",
    );
  const mobile = await browser.newPage({
    baseURL,
    viewport: { width: 320, height: 770 },
    hasTouch: true,
    isMobile: true,
  });
  await mobile.goto("/#technology");
  await mobile.waitForTimeout(700);
  const pos = await mobile.locator(".planet").first().boundingBox();
  await mobile.touchscreen.tap(pos.x + pos.width / 2, pos.y + pos.height / 2);
  await mobile.waitForTimeout(200);
  assert(
    await mobile
      .locator(".orbitName")
      .first()
      .evaluate((el) => el.textContent === "React"),
  );
  await mobile.touchscreen.tap(10, 200);
  await mobile.waitForTimeout(400);
  assert.equal(
    await mobile
      .locator(".outer")
      .evaluate((el) => getComputedStyle(el).animationPlayState),
    "running",
  );
  assert.equal(
    await mobile.evaluate(() => document.documentElement.scrollWidth),
    320,
  );
  const missing = await p.request.get("/no-such-route/");
  assert.equal(missing.status(), 404);
  assert((await missing.text()).includes("Page not found"));
  console.log(
    "Independent row pause, preview navigation, hover, touch, resume and 404 passed",
  );
} finally {
  await browser.close();
}
