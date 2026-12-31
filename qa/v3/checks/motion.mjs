import { browser, open, origin, close, errors } from "../../production.mjs";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const samples = [],
  transitions = [],
  events = [];
try {
  const p = await open(1440, 900, "no-preference");
  await p.addInitScript(() => {
    window.routeMarks = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (entry.name.startsWith("fjordline:"))
          window.routeMarks.push({ name: entry.name, detail: entry.detail });
    }).observe({ type: "mark", buffered: true });
  });
  await p.goto(origin);
  await p.waitForFunction(
    () => document.querySelector(".inside")?.style.transform,
  );
  await p.waitForTimeout(1700);
  const capture = async (name) =>
    p.screenshot({ path: "qa/v3/checks/after/" + name + ".jpg", quality: 90 });
  const scroll = async (top) => {
    await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top);
    await p.waitForTimeout(230);
    const result = await p.evaluate(() => {
      const css = (s) => getComputedStyle(document.querySelector(s));
      return {
        y: scrollY,
        top: document.querySelector(".hero").getBoundingClientRect().top,
        position: css(".hero").position,
        opacity: Number(css(".inside").opacity),
        water: css(".water").transform,
        landscape: css(".landscape").transform,
        width: innerWidth,
      };
    });
    samples.push(result);
    console.log(top, result.top, result.opacity, result.landscape);
    return result;
  };
  assert.equal((await scroll(0)).opacity, 0);
  await capture("panorama");
  await p.mouse.wheel(0, 320);
  await p.waitForTimeout(350);
  assert.ok(await p.evaluate(() => scrollY > 250 && scrollY < 400));
  const half = await scroll(320);
  assert.ok(half.opacity > 0 && half.opacity < 1);
  await capture("crossing");
  assert.equal((await scroll(522)).opacity, 1);
  await capture("interior");
  await scroll(2350);
  const back = await scroll(320);
  assert.ok(Math.abs(half.opacity - back.opacity) < 0.01);
  assert.equal((await scroll(0)).opacity, 0);
  await p.click(".discover");
  await p.waitForTimeout(1050);
  assert.ok(
    await p.evaluate(
      () =>
        document.querySelector("#retreat").getBoundingClientRect().top < 100,
    ),
  );
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(350);
  const still = await scroll(300);
  assert.equal(still.landscape, "none");
  assert.equal(still.position, "relative");
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(500);
  const small = await scroll(270);
  assert.equal(small.position, "relative");
  assert.equal(small.opacity, 0);
  assert.notEqual(small.landscape, "none");
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.waitForTimeout(500);
  await scroll(0);
  for (const route of [
    "/experiences",
    "/gallery",
    "/stays",
    "/dining",
    "/journal",
    "/book",
    "/",
    "/stays",
    "/",
  ]) {
    await p.evaluate(() => {
      window.lastRoute = document.querySelector("main");
      window.lastFrames = [
        ...document.querySelectorAll(
          "main .frame,main .landscape,main .inside,main .prose",
        ),
      ];
    });
    await p.click('header a[href="' + route + '"]');
    await p.waitForURL(origin + route);
    await p.waitForTimeout(640);
    if (route === "/experiences" || route === "/gallery") {
      await p.click(
        "[data-filter=" + (route === "/gallery" ? "Stays" : "Winter") + "]",
      );
      await p.waitForTimeout(180);
      await p.click("[data-filter=All]");
      await p.waitForTimeout(220);
    }
    await p.evaluate(() => scrollTo({ top: 630, behavior: "instant" }));
    await p.waitForTimeout(200);
    const state = await p.evaluate(() => ({
      previousDetached: !!window.lastRoute && !window.lastRoute.isConnected,
      oldAnimationStyles: window.lastFrames
        ?.filter((el) => el.style.transform || el.style.clipPath)
        .map((el) => el.style.cssText),
      frameEffects: document.querySelectorAll('main .frame[style*="clip-path"]')
        .length,
      width: document.documentElement.scrollWidth,
      motion: document.querySelector(".inside")?.style.opacity,
    }));
    transitions.push({ route, ...state });
    console.log(route, JSON.stringify(state).slice(0, 380));
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await p.waitForTimeout(160);
  }
  await p.waitForTimeout(140);
  events.push(...(await p.evaluate(() => window.routeMarks)));
  const releases = events.filter(
    (event) => event.name === "fjordline:released",
  );
  console.log("Releases", releases.length);
  assert.ok(releases.length >= 9);
  assert.ok(
    releases.every(
      (event) => event.detail.owned === 0 && event.detail.detached === 0,
    ),
  );
  assert.ok(
    transitions.every(
      (t) =>
        t.previousDetached && !t.oldAnimationStyles?.length && t.width === 1440,
    ),
  );
  assert.ok(
    transitions.filter((t) => t.route === "/").every((t) => +t.motion === 1),
  );
  assert.ok(
    transitions
      .filter((t) => !["/", "/book"].includes(t.route))
      .every((t) => t.frameEffects > 0),
  );
  await p.close();
  assert.deepEqual(errors, []);
} catch (e) {
  console.error(e, errors.slice(0, 5));
  errors.push(String(e));
  process.exitCode = 1;
} finally {
  writeFileSync(
    "qa/v3/checks/motion.json",
    JSON.stringify(
      {
        time: new Date(),
        version: browser.version(),
        samples,
        transitions,
        events,
        errors,
      },
      null,
      2,
    ),
  );
  await close();
}
