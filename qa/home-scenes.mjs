import { open, browser, origin, close, errors } from "./production.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const dir = "qa/v3/scene";
mkdirSync(dir, { recursive: true });
const results = { version: browser.version(), errors, shots: [] };
const snap = (p, file) =>
  p.screenshot({ path: dir + "/" + file + ".jpg", quality: 89 });
const ready = (p) =>
  p.waitForFunction(
    () => performance.getEntriesByName("fjordline:ready").length,
  );
const go = async (p, y) => {
  await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
  await p.waitForTimeout(170);
};
const visible = async (p) =>
  p.evaluate(() => {
    const cta = document.querySelector(".hero .button");
    const r = cta.getBoundingClientRect();
    return (
      !!document.querySelector("h1").offsetWidth &&
      cta.contains(document.elementFromPoint(r.x + 5, r.y + 5))
    );
  });
try {
  const p = await open(1440, 900, "no-preference");
  p.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) console.log(m.text());
  });
  await p.goto(origin);
  await ready(p);
  await p.waitForSelector(".threshold[data-ready]");
  await p.waitForTimeout(210);
  await snap(p, "light");
  await p.waitForTimeout(1200);
  console.log(
    await p.evaluate(() =>
      performance.getEntriesByType("mark").map((e) => [e.name, e.detail]),
    ),
  );
  const shots = [];
  for (const n of [0, 25, 50, 75, 100, 75, 50, 25, 0]) {
    await go(p, Math.round(n * 5.22));
    const state = await p.evaluate(() => {
      const inside = document.querySelector(".inside");
      return {
        y: scrollY,
        opacity: getComputedStyle(inside).opacity,
        clip: getComputedStyle(document.querySelector(".iris")).clipPath,
        roof: document.querySelector(".roof").getAttribute("points"),
        depth: getComputedStyle(document.querySelector(".landscape")).transform,
      };
    });
    console.log(n, state.opacity, state.roof);
    if (shots.length < 5) await snap(p, n);
    shots.push(state);
    assert.ok(await visible(p));
  }
  results.shots = shots;
  assert.deepEqual(shots.slice(0, 4), shots.slice(5).reverse());
  await go(p, 261);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(390);
  results.reduced = await p.evaluate(() => ({
    sticky: getComputedStyle(document.querySelector(".hero")).position,
    transforms: [...document.querySelectorAll("main [style]")]
      .filter((e) => e.style.transform || e.style.clipPath)
      .map((e) => e.className),
    ready: !!document.querySelector("[data-ready]"),
  }));
  console.log(results.reduced);
  assert.deepEqual(results.reduced, {
    sticky: "relative",
    transforms: [],
    ready: false,
  });
  await go(p, 0);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.waitForSelector(".threshold[data-ready]");
  await p.locator(".next").press("Enter");
  await p.locator(".prev").press("Enter");
  assert.equal(await p.getAttribute(".active", "data-id"), "fjord");
  await p.reload();
  await ready(p);
  await p.waitForTimeout(450);
  results.repeat = await p.evaluate(
    () => performance.getEntriesByName("fjordline:arrival").length,
  );
  assert.equal(results.repeat, 0);
  await p.close();
} finally {
  console.log(errors);
  writeFileSync(dir + "/result.json", JSON.stringify(results, null, 2));
  await close();
}
