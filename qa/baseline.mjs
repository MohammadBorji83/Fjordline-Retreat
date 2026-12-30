import fs from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const root = resolve(process.argv[2] || "../../Fjordline/site");
const { launch } = await import(
  pathToFileURL(resolve(root, "../qa/browser.js"))
);
const browser = await launch();
const files = fs
  .readdirSync(root, { recursive: true })
  .map((s) => s.replaceAll("\\", "/"))
  .filter((s) => fs.statSync(resolve(root, s)).isFile());
const map = {
  browser: browser.version(),
  captured: new Date(),
  files: files.map((name) => ({
    name,
    sha256: createHash("sha256")
      .update(fs.readFileSync(resolve(root, name)))
      .digest("hex"),
  })),
  pages: {},
};
fs.mkdirSync("qa/before", { recursive: true });
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const p = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  for (const filename of files.filter((s) => s.endsWith(".html"))) {
    const name = filename.split(".")[0];
    await p.goto(pathToFileURL(resolve(root, filename)).href);
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    const base = "qa/before/" + name + "-" + width;
    await p.screenshot({ path: base + ".jpg", quality: 87, fullPage: true });
    await p.screenshot({ path: base + "-fold.jpg", quality: 90 });
    const page = await p.evaluate(() => ({
      title: document.title,
      headings: [...document.querySelectorAll("h1,h2,h3,summary")].map(
        (e) => e.innerText,
      ),
      ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
      links: [...document.links].map((el) => el.getAttribute("href")),
      controls: [
        ...document.querySelectorAll("button,input,textarea,select"),
      ].map((e) => e.getAttribute("aria-label") || e.name || e.innerText),
      assets: [...document.images].map((e) => e.getAttribute("src")),
    }));
    console.log(filename, width, page.headings.slice(0, 4));
    map.pages[filename] = {
      target: name === "index" ? "/" : "/" + name,
      ...page,
    };
  }
  await p.close();
}
await browser.close();
fs.writeFileSync("qa/original.json", JSON.stringify(map, null, 2));
