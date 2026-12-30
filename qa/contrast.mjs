import { browser, open, origin, close, errors } from "./production.mjs";
import sharp from "sharp";
import { writeFileSync } from "node:fs";
const samples = [];
function light(rgb) {
  const [r, g, b] = rgb
    .map((v) => v / 255)
    .map((v) => (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const token = (hex) => light(hex.match(/../g).map((s) => parseInt(s, 16)));
const palette = Object.fromEntries(
  ["172a27", "4e5e56", "8a4828", "747e75", "982b19"].map((hex) => [
    hex,
    (token("f6f3eb") + 0.05) / (token(hex) + 0.05),
  ]),
);
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 640],
    [768, 1024],
    [1024, 768],
    [1920, 1080],
  ]) {
    const p = await open(width, height);
    await p.goto(origin);
    await p.waitForLoadState("networkidle");
    await p.evaluate(() => document.fonts.ready);
    for (let slide = 1; slide <= 3; slide++) {
      if (slide > 1) await p.click(".next");
      await p.evaluate(() => document.querySelector(".active img").decode());
      const raw = async () =>
        sharp(await p.screenshot())
          .removeAlpha()
          .raw()
          .toBuffer();
      const before = await raw();
      const rects = await p.evaluate(() =>
        [
          ".brand",
          ".bar nav",
          ".reserve",
          "#menu",
          ".heroCopy .label",
          ".hero h1",
          ".discover",
          ".place",
          ".slides",
        ].map((s) => {
          const el = document.querySelector(s);
          const { left, right, top, bottom } = el.getBoundingClientRect();
          el.style.visibility = "hidden";
          return { s, left, right, top, bottom };
        }),
      );
      const after = await raw();
      const data = {};
      for (const { s, left, right, top, bottom } of rects) {
        if (!right) continue;
        let max = 0,
          count = 0;
        for (let y = Math.floor(top); y < Math.min(height, bottom); y++)
          for (let x = Math.floor(left); x < Math.min(width, right); x++) {
            const i = (y * width + x) * 3;
            if (before[i] > 244 && before[i] - after[i] > 5) {
              max = Math.max(max, light([...after.subarray(i, i + 3)]));
              count++;
            }
          }
        if (count) data[s] = +(1.05 / (max + 0.05)).toFixed(2);
      }
      await p.evaluate(() =>
        document
          .querySelectorAll('[style*="visibility"]')
          .forEach((el) => el.style.removeProperty("visibility")),
      );
      samples.push({ width, slide, data });
      console.log(
        width,
        slide,
        Object.entries(data).filter(
          ([k, v]) => v < ([".brand", ".hero h1"].includes(k) ? 3 : 4.5),
        ),
      );
    }
    await p.close();
  }

  writeFileSync(
    "qa/contrast.json",
    JSON.stringify(
      {
        time: new Date(),
        version: browser.version(),
        palette,
        samples,
        errors,
      },
      null,
      2,
    ),
  );
} finally {
  await close();
}
