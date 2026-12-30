import { browser, open, origin, close, errors } from "./production.mjs";
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const results = [];
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    for (let trial = 1; trial <= 3; trial++) {
      const p = await open(width, height, "no-preference");
      const items = [];
      p.on("response", (response) => {
        const url = new URL(response.url());
        items.push(
          response
            .body()
            .then((body) => ({
              path: url.pathname + url.search,
              type: response.request().resourceType(),
              bytes: body.length,
              gzip:
                response.request().resourceType() === "script"
                  ? gzipSync(body).length
                  : undefined,
            }))
            .catch(() => null),
        );
      });
      await p.addInitScript(() => {
        window.observed = { shifts: 0, longTasks: [] };
        for (const type of [
          "largest-contentful-paint",
          "layout-shift",
          "longtask",
        ]) {
          new PerformanceObserver((e) => {
            for (const r of e.getEntries()) {
              if (type === "largest-contentful-paint") {
                observed.lcp = r.startTime;
                observed.element = r.element?.tagName;
                observed.image = r.url;
              }
              if (type === "layout-shift" && !r.hadRecentInput)
                observed.shifts += r.value;
              if (type === "longtask") observed.longTasks.push(r.duration);
            }
          }).observe({ type, buffered: true });
        }
      });
      await p.goto(origin);
      await p.waitForTimeout(2100);
      const metrics = await p.evaluate(() => ({
        ...window.observed,
        hero: document.querySelector(".sky img").currentSrc,
        resources: performance
          .getEntriesByType("resource")
          .map((e) => [
            e.name.replace(location.origin, ""),
            Math.round(e.startTime),
            Math.round(e.duration),
          ]),
      }));
      const resources = (await Promise.all(items)).filter(Boolean);
      const row = {
        width,
        trial,
        lcp: metrics.lcp,
        shifts: metrics.shifts,
        hero: metrics.hero,
        totalBodies: resources.reduce((n, r) => n + r.bytes, 0),
        scriptGzipEstimate: resources.reduce((n, r) => n + (r.gzip || 0), 0),
      };
      console.log(row);
      results.push({ ...row, metrics, resources });
      await p.close();
    }
  }
} finally {
  writeFileSync(
    "qa/performance.json",
    JSON.stringify(
      {
        time: new Date(),
        version: browser.version(),
        mode: "Next production handler via Playwright in memory. Fresh Chrome contexts, warm server and image cache possible. No TCP or real transfer.",
        results,
        errors,
      },
      null,
      2,
    ),
  );
  await close();
  if (errors.length) {
    console.log(errors);
    process.exitCode = 1;
  }
}
