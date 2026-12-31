import { open, browser, origin, close, errors } from "./production.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const dir = "qa/v3/scene";
mkdirSync(dir, { recursive: true });
const results = { version: browser.version(), errors };
const snap = (p, file) =>
  p.screenshot({ path: dir + "/" + file + ".jpg", quality: 89 });
const ready = (p) =>
  p.waitForFunction(
    () => performance.getEntriesByName("fjordline:ready").length,
  );
const check = async (p) =>
  p.evaluate(() => {
    const cta = document.querySelector(".hero .button");
    const r = cta.getBoundingClientRect();
    return {
      h1: !!document.querySelector("h1").offsetWidth,
      hit: cta.contains(document.elementFromPoint(r.x + 8, r.y + 8)),
      image: document.querySelector(".sky img").naturalWidth,
      arrival: performance.getEntriesByName("fjordline:arrival").length,
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
try {
  for (const mode of ["held", "failure", "interrupt"]) {
    const p = await open(390, 844, "no-preference");
    let release;
    const hold = new Promise((r) => (release = r));
    await p.route("**/assets/fjord-phone.webp", async (route) => {
      if (mode === "failure")
        return route.fulfill({
          contentType: "image/webp",
          body: Buffer.from("invalid image"),
        });
      await hold;
      await route.fallback();
    });
    await p.goto(origin, { waitUntil: "domcontentloaded" });
    await ready(p);
    await p.waitForTimeout(500);
    results[mode] = await check(p);
    await snap(p, mode);
    console.log(mode, results[mode]);
    assert.deepEqual(results[mode], {
      h1: true,
      hit: true,
      image: mode === "failure" ? 480 : 0,
      arrival: 0,
      overflow: 0,
    });
    if (mode === "interrupt") await p.locator(".hero .button").focus();
    release();
    if (mode !== "failure") {
      await p.evaluate(() => document.querySelector(".sky img").decode());
      await p.waitForTimeout(240);
      results[mode + "Ready"] = await check(p);
      assert.equal(results[mode + "Ready"].arrival, mode === "held" ? 1 : 0);
    }
    if (mode === "failure") {
      await p.tap(".hero .button");
      await p.waitForURL(origin + "/stays");
    }
    await p.close();
  }
  const p = await open(1440, 900, "no-preference");
  await p.addInitScript(() => {
    window.releases = [];
    new PerformanceObserver((l) =>
      l.getEntries().forEach((e) => {
        if (e.name === "fjordline:released") releases.push(e.detail);
      }),
    ).observe({ type: "mark", buffered: true });
  });
  await p.goto(origin);
  await ready(p);
  for (let i = 0; i < 10; i++) {
    await p.locator(".hero .button").press("Enter");
    await p.waitForURL(origin + "/stays");
    await p.waitForTimeout(250);
    await p.goBack();
    await p.waitForSelector(".threshold[data-ready]");
  }
  results.releases = await p.evaluate(() => window.releases);
  assert.equal(results.releases.length, 20);
  assert.ok(results.releases.every((x) => !x.detached && !x.owned));
  for (const w of [1024, 768, 390, 320, 1440]) {
    await p.setViewportSize({
      width: w,
      height: w === 1440 ? 900 : w === 768 ? 1024 : 768,
    });
    await p.waitForTimeout(310);
    await p.evaluate(() =>
      scrollTo({ top: innerHeight * 0.58, behavior: "instant" }),
    );
    await p.waitForTimeout(200);
    if (w === 1024) await snap(p, "tablet-hearth");
    let state = await p.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      sticky: getComputedStyle(document.querySelector(".hero")).position,
    }));
    assert.deepEqual(state, {
      overflow: 0,
      sticky: w >= 900 ? "sticky" : "relative",
    });
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  }
  await p.close();
  assert.deepEqual(errors, []);
  console.log("Passed media, input cancellation, ten round trips, live resize");
} catch (e) {
  process.exitCode = 1;
  results.failureMessage = String(e);
  console.error(e);
} finally {
  console.log(errors);
  writeFileSync(dir + "/fallbacks.json", JSON.stringify(results, null, 2));
  await close();
}
