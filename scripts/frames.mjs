import { chromium } from "playwright";
import { tmpdir } from "node:os";
const b = await chromium.launch({ channel: "msedge" });
try {
  const p = await b.newPage({
    deviceScaleFactor: 0.6,
    baseURL: "http://127.0.0.1:4180",
  });
  p.on("pageerror", (e) => console.log(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  await p.goto("/");
  await p.mouse.move(0, 0);
  for (const w of [1440, 320, 390, 768, 1024]) {
    await p.setViewportSize({ width: w, height: 960 });
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(400);
    console.log(
      w,
      await p.evaluate(() => [
        document.documentElement.scrollWidth,
        ...[
          ...document.querySelectorAll(
            "h1,.hero p,.bento article,.film>div,.rider",
          ),
        ].map((el) => [el.offsetWidth, el.scrollWidth, el.offsetHeight]),
      ]),
    );
    await p.screenshot({ path: tmpdir() + "/swapH" + w + ".png" });
    await p.locator("#technology").evaluate((el) => el.scrollIntoView());
    await p.waitForTimeout(400);
    await p.screenshot({ path: tmpdir() + "/swapB" + w + ".png" });
  }
} finally {
  await b.close();
}
