import { open, browser, origin, close, errors } from "./production.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const stage = process.argv[2] || "after";
const dir = "qa/v3/" + stage;
mkdirSync(dir, { recursive: true });
const results = { version: browser.version(), errors, pages: [], runs: [] };
const wait = async (p) =>
  p.waitForFunction(
    () => performance.getEntriesByName("fjordline:ready").length,
  );
const go = async (p, y) => {
  await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
  await p.waitForTimeout(140);
};
const snap = (p, file, fullPage = false) =>
  p.screenshot({ path: dir + "/" + file + ".jpg", quality: 88, fullPage });
try {
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
    [320, 640],
    [768, 1024],
    [1024, 768],
  ]) {
    const p = await open(w, h, "no-preference");
    await p.goto(origin);
    await wait(p);
    await p.waitForTimeout(1800);
    await snap(p, w);
    const limit = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < limit; y += h * 0.8) await go(p, y);
    await p.evaluate(async () =>
      Promise.all(
        Array.from(document.images, (i) => i.decode().catch(() => {})),
      ),
    );
    await go(p, 0);
    await snap(p, w + "-full", true);
    const page = await p.evaluate(() => ({
      w: innerWidth,
      overflow: document.documentElement.scrollWidth - innerWidth,
      broken: Array.from(document.images)
        .filter((i) => !i.naturalWidth && i.currentSrc)
        .map((i) => i.currentSrc),
      title: document.title,
      description: document.querySelector("meta[name=description]").content,
      links: Array.from(document.links, (a) => a.getAttribute("href")),
      hero: document.querySelector(".sky img").currentSrc,
      fonts: Array.from(document.fonts)
        .filter((f) => f.status === "loaded")
        .map((f) => f.family),
    }));
    results.pages.push(page);
    console.log(w, page.overflow, page.broken);
    await p.close();
  }
  for (const mode of ["no-preference", "reduce"]) {
    for (let i = 0; i < 3; i++) {
      const p = await open(1440, 900, mode);
      await p.addInitScript(() => {
        window.stats = { cls: 0, long: [] };
        new PerformanceObserver((l) =>
          l.getEntries().forEach((e) => {
            if (!e.hadRecentInput) stats.cls += e.value;
          }),
        ).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((l) =>
          l.getEntries().forEach((e) => stats.long.push(e.duration)),
        ).observe({ type: "longtask", buffered: true });
      });
      await p.goto(origin);
      if (mode === "no-preference") await wait(p);
      await p.waitForTimeout(1800);
      const sample = await p.evaluate(async () => {
        const gaps = [];
        let last;
        for (let n = 0; n <= 90; n++) {
          const t = await new Promise(requestAnimationFrame);
          if (last) gaps.push(t - last);
          last = t;
          scrollTo(0, (45 - Math.abs(45 - n)) * 12);
        }
        gaps.sort((a, b) => a - b);
        return {
          ...stats,
          median: gaps[45],
          p95: gaps[85],
          fcp: performance.getEntriesByName("first-contentful-paint")[0]
            ?.startTime,
        };
      });
      results.runs.push({ mode, ...sample });
      await p.close();
    }
  }
} finally {
  await close();
  writeFileSync(dir + "/results.json", JSON.stringify(results, null, 2));
  console.log(results.runs, errors);
}
assert.deepEqual(errors, []);
for (const page of results.pages) {
  assert.equal(page.overflow, 0);
  assert.deepEqual(page.broken, []);
}
