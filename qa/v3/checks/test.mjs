import { browser, open, origin, close, errors, serve } from "../../production.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const passes = [];
const ok = (text) => {
  passes.push(text);
  console.log("PASS", text);
};
const page = (name) => origin + (name === "index" ? "/" : "/" + name);
const visit = async (p, name) => {
  await p.goto(page(name));
  await p.waitForLoadState("networkidle");
};
const capture = (p, name) =>
  p.screenshot({ path: "qa/v3/checks/after/" + name + ".jpg", quality: 90 });
try {
  for (const width of [1440, 390, 320]) {
    const p = await open(width, width === 1440 ? 900 : 844);
    const click = (sel) =>
      width === 1440 ? p.locator(sel).press("Enter") : p.locator(sel).tap();
    const key = (k) => p.keyboard.press(k);
    const check = async (sel, s) =>
      assert.ok(
        (await p.innerText(sel)).includes(s),
        sel + " expected " + s + " got " + (await p.innerText(sel)),
      );
    const fit = async () =>
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    await visit(p, "index");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    for (const [dir, scene] of [
      ["prev", "aurora"],
      ["prev", "summit"],
      ["next", "aurora"],
      ["next", "fjord"],
    ]) {
      await click("." + dir);
      assert.equal(await p.getAttribute(".active", "data-id"), scene);
    }
    if (width < 500) {
      await click("#menu");
      assert.ok(await p.isVisible("#drawer"));
      await key("Escape");
      await p.waitForSelector("#drawer", { state: "hidden" });
      assert.ok(await p.evaluate(() => document.activeElement.id === "menu"));
      await click("#menu");
      await click('#drawer a[href="/stays"]');
    } else await click(".hero .button");
    await p.waitForURL(page("stays"));
    await p.selectOption("#capacity", { label: "6 guests" });
    await p.selectOption("#feature", "Kitchenette");
    await check(".status", "No stays");
    await click("#reset");
    await check(".status", "3 stays");
    await click("#forest summary");
    await click("#forest .roomShots button:first-child");
    await key("ArrowRight");
    await check(".viewer[open]", "Beside the fire");
    await key("Escape");
    await click("#forest .button");
    await p.waitForSelector("#booking h2");
    await check("#booking", "Forest Cabin");
    ok(
      width +
        " navigation, reduced motion, carousel wrap, empty filter, reset, details, gallery, preselection",
    );
    const go = () => click("#booking .button");
    const dates = async (start, end) => {
      await p.fill("[name=arrival]", start);
      await p.fill("[name=departure]", end);
      await go();
    };
    await go();
    await check("#error", "arrival");
    const year = new Date().getFullYear() + 1;
    const d = (n) => year + "-03-" + String(n).padStart(2, "0");
    await dates("2020-03-01", d(2));
    await check("#error", "arrival");
    await dates(d(9), d(8));
    await check("#error", "after arrival");
    await dates(d(1), d(20));
    await check("#error", "14 nights");
    await dates(d(14), d(16));
    await go();
    await check("#booking", "No availability");
    await click('#booking [data-step="0"]');
    assert.equal(await p.inputValue("[name=arrival]"), d(14));
    await dates(d(1), d(4));
    await p.selectOption("[name=party]", "5");
    await go();
    assert.equal(await p.locator(".choice").count(), 1);
    await go();
    await check("#error", "Choose a stay");
    await p.locator("[name=room]").press("Space");
    await go();
    await check(".total", "22,800");
    await click('[data-step="1"]');
    await p.selectOption("[name=party]", "3");
    await go();
    assert.equal(await p.locator(".choice").count(), 2);
    await p.locator("[value=forest]").press("Space");
    await go();
    await check(".total", "14,700");
    await fit();
    await capture(p, "review-" + width);
    await go();
    await check("#booking", "Demo complete");
    await check("#booking", "14,700");
    await check("#booking", "3 guests");
    await fit();
    await capture(p, "confirmed-" + width);
    await click('[data-step="0"]');
    assert.equal(await p.inputValue("[name=arrival]"), "");
    ok(
      width +
        " invalid dates, closure, preservation, guest limits, missing stay, review, edit, totals, demo completion, restart",
    );
    await visit(p, "experiences");
    await click("[data-filter=Winter]");
    assert.equal(await p.locator("[data-item]:visible").count(), 2);
    await click("#aurora summary");
    await check("#aurora", "never appear");
    await visit(p, "gallery");
    await click("[data-filter=Outdoors]");
    await p.locator("[data-photo=kayak]").press("Enter");
    await key("ArrowLeft");
    await check(".viewer[open]", "The high path");
    await key("ArrowRight");
    await check(".viewer[open]", "On the water");
    await key("Escape");
    assert.equal(
      await p.evaluate(() => document.activeElement.dataset.photo),
      "kayak",
    );
    await p.fill("#message input", "sample@example.com");
    await p.fill("#message textarea", "Is breakfast included?");
    await click("#message button");
    await check("#message [role=status]", "Nothing sent");
    await fit();
    ok(
      width +
        " season filter, conditions, filtered lightbox arrows and focus return, local contact preview",
    );
    await p.close();
  }

  const plain = await open(390, 844, "reduce", { javaScriptEnabled: false });
  await plain.goto(origin);
  assert.ok(
    (await plain.isVisible("h1")) && (await plain.isVisible(".hero .button")),
  );
  await plain.close();
  ok("Server-rendered headline and CTA with JavaScript disabled");
  for (const [file, row] of Object.entries(
    JSON.parse(readFileSync("qa/original.json")).pages,
  )) {
    const r = await serve("/" + file);
    assert.equal(r.status, 308);
    assert.equal(r.headers.location, row.target);
  }
  assert.equal((await serve("/does-not-exist")).status, 404);
  assert.equal((await serve("/sitemap.xml")).status, 404);
  assert.equal((await serve("/robots.txt")).status, 200);
  ok("Legacy redirects, 404, local sitemap and robots");
  assert.deepEqual(errors, []);
  writeFileSync(
    "qa/v3/checks/flows.json",
    JSON.stringify(
      { time: new Date(), version: browser.version(), passes, errors },
      null,
      2,
    ),
  );
} catch (e) {
  console.error(e, errors.slice(0, 5));
  process.exitCode = 1;
} finally {
  await close();
}
