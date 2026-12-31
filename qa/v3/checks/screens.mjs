import { browser, open, origin, close, errors } from "../../production.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";
import assert from "node:assert/strict";
const original = JSON.parse(readFileSync("qa/original.json"));
const pages = [
  "index",
  "stays",
  "experiences",
  "dining",
  "journal",
  "gallery",
  "book",
];
const urls = pages.map((name) => original.pages[name + ".html"].target);
const results = [];
const headings = new Set();
const anchors = new Map();
const links = new Set();
try {
  for (const { name, sha256 } of original.files) {
    if (name.startsWith("assets/"))
      assert.equal(
        createHash("sha256")
          .update(readFileSync("public/" + name))
          .digest("hex"),
        sha256,
      );
  }
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 640],
    [768, 1024],
    [1024, 768],
    [1920, 1080],
  ]) {
    const p = await open(width, height);
    const shots = width === 1440 || width === 390;
    let sheets = [],
      x = 0,
      y = 0,
      maxY = 0;
    for (const name of pages) {
      const route = original.pages[name + ".html"].target;
      const response = await p.goto(origin + route);
      assert.equal(response.status(), 200);
      const source = await response.text();
      assert.ok(
        source.includes("<h1") &&
          source.includes('name="description"') &&
          source.includes("og:image"),
      );
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      const info = await p.evaluate(() => {
        const overlap = [
          ...document.querySelectorAll(
            ".bar,.heroFoot,.actions,.filters,.tabs,.heroCopy",
          ),
        ].some((el) =>
          [...el.children].some((a, i, s) =>
            s.slice(i + 1).some((b) => {
              let r = a.getBoundingClientRect(),
                t = b.getBoundingClientRect();
              return (
                r.width * t.width &&
                r.left < t.right - 1 &&
                t.left < r.right - 1 &&
                r.top < t.bottom - 1 &&
                t.top < r.bottom - 1
              );
            }),
          ),
        );
        return {
          title: document.title,
          h1: document.querySelectorAll("h1").length,
          desc: document.querySelector("meta[name=description]").content,
          canonical: document.querySelector("link[rel=canonical]")?.href,
          overflow: document.documentElement.scrollWidth - innerWidth,
          images: document.images.length,
          badImages: [...document.images].filter((el) => !el.naturalWidth)
            .length,
          overlap,
          links: [...document.links].map((el) => el.href),
          ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
          hydrated: !!window.next,
          fonts: [...document.fonts].filter((f) => f.status === "loaded")
            .length,
        };
      });
      if (
        info.overflow ||
        info.badImages ||
        info.overlap ||
        info.h1 !== 1 ||
        !info.desc ||
        info.canonical
      )
        errors.push([
          width,
          name,
          info.overflow,
          info.badImages,
          info.overlap,
          info.canonical,
        ]);
      headings.add(info.title);
      anchors.set(route, info.ids);
      info.links.forEach((url) => links.add(url));
      delete info.links;
      delete info.ids;
      const base = "qa/v3/checks/after/" + name + "-" + width;
      if (shots || name === "index")
        await p.screenshot({ path: base + "-fold.jpg", quality: 90 });
      if (shots) {
        const pic = await p.screenshot({
          path: base + ".jpg",
          quality: 87,
          fullPage: true,
        });
        const w = width === 1440 ? 318 : 152;
        const { data, info: meta } = await sharp(pic)
          .resize(w)
          .jpeg()
          .toBuffer({ resolveWithObject: true });
        if (x + w > 1310) {
          y = maxY + 8;
          x = 0;
        }
        sheets.push({ input: data, top: y, left: x });
        maxY = Math.max(maxY, y + meta.height);
        x += w + 8;
        await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
        info.axe = await p.evaluate(async () =>
          (
            await axe.run({
              runOnly: {
                type: "tag",
                values: [
                  "wcag2a",
                  "wcag2aa",
                  "wcag21a",
                  "wcag21aa",
                  "wcag22aa",
                ],
              },
            })
          ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        );
        if (info.axe.length) errors.push([width, name, info.axe]);
      }
      if (width === 1440) {
        info.textResizeOverflow = await p.evaluate(() => {
          document.documentElement.style.fontSize = "200%";
          return document.documentElement.scrollWidth - innerWidth;
        });
        if (info.textResizeOverflow)
          errors.push([name, "text resize", info.textResizeOverflow]);
      }
      results.push({ name, width, height, ...info });
    }
    if (shots)
      await sharp({
        create: {
          width: width === 1440 ? 1310 : 1120,
          height: maxY,
          channels: 3,
          background: "#9ba49e",
        },
      })
        .composite(sheets)
        .jpeg({ quality: 89 })
        .toFile("qa/v3/checks/overview-" + width + ".jpg");
    console.log(width, "checked", errors.slice(-3));
    await p.close();
  }
  assert.equal(headings.size, 7);
  for (const link of links) {
    const url = new URL(link);
    if (
      !urls.includes(url.pathname) ||
      (url.hash && !anchors.get(url.pathname)?.includes(url.hash.slice(1)))
    )
      errors.push("broken " + link);
  }
  console.log("Links:", links.size, "Errors:", errors.length);
} catch (e) {
  console.error(e);
  errors.push(String(e));
} finally {
  writeFileSync(
    "qa/v3/checks/layouts.json",
    JSON.stringify(
      {
        time: new Date(),
        version: browser.version(),
        results,
        links: [...links],
        errors,
      },
      null,
      2,
    ),
  );
  await close();
  if (errors.length) {
    console.log(errors.slice(0, 5));
    process.exitCode = 1;
  }
}
