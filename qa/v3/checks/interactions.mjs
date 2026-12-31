import { browser, open, origin, close, errors } from "../../production.mjs";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const result = [];
function ok(text) {
  result.push(text);
  console.log("PASS", text);
}
try {
  const p = await open(1440, 900, "no-preference");
  await p.goto(origin + "/dining");
  await p.waitForLoadState("networkidle");
  await p.click('a[href="/journal#berries"]');
  await p.waitForURL(origin + "/journal#berries");
  await p.waitForTimeout(1000);
  assert.ok(
    await p.evaluate(() => {
      const r = document.getElementById("berries").getBoundingClientRect();
      return r.top >= -1 && r.top < innerHeight;
    }),
  );
  ok("Next Link enters the selected journal article");
  await p.goBack();
  await p.waitForSelector('a[href="/experiences#sauna"]');
  await p.click('a[href="/experiences#sauna"]');
  await p.waitForURL(origin + "/experiences#sauna");
  await p.waitForTimeout(1000);
  assert.ok(
    await p.evaluate(
      () =>
        document.getElementById("sauna").getBoundingClientRect().top <
        innerHeight,
    ),
  );
  ok("Back navigation and sauna anchor");
  await p.goto(origin + "/gallery");
  await p.waitForLoadState("networkidle");
  for (const [category, count] of [
    ["Landscape", 3],
    ["Stays", 4],
    ["Outdoors", 2],
    ["Rituals", 4],
    ["All", 13],
  ]) {
    await p.click("[data-filter=" + category + "]");
    assert.equal(await p.locator(".photos button").count(), count);
  }
  await p.click("[data-photo=suite]");
  await p.waitForSelector(".viewer[open] img");
  await p.evaluate(() => document.querySelector(".viewer[open] img").decode());
  await p.waitForTimeout(450);
  await p.screenshot({ path: "qa/v3/checks/after/lightbox.jpg", quality: 90 });
  await p.click(".viewer .next");
  await p.waitForSelector('.large img[alt*="pines"]');
  await p.click(".viewer .prev");
  await p.click(".viewer .close");
  await p.waitForSelector(".viewer", { state: "hidden" });
  assert.equal(
    await p.evaluate(() => document.activeElement.dataset.photo),
    "suite",
  );
  await p.click("#contact summary");
  assert.equal(await p.locator("#contact details[open]").count(), 1);
  await p.fill("#message input", "invalid");
  await p.click("#message button");
  assert.equal(await p.locator("#message :invalid").count(), 2);
  ok(
    "All categories, photo controls, animated exit, focus return, FAQ and contact validation",
  );
  await p.goto(origin + "/book?stay=suite&guests=1");
  await p.waitForLoadState("networkidle");
  await p.focus("[name=arrival]");
  const key = (k) => p.keyboard.press(k);
  await key("ArrowUp");
  const changed = await p.inputValue("[name=arrival]");
  await p.fill("[name=arrival]", "2032-05-01");
  await p.fill("[name=departure]", "2032-05-03");
  await p.locator("#booking .button").press("Enter");
  assert.equal(await p.inputValue("[name=party]"), "1");
  await p.locator("#booking .button").press("Enter");
  assert.equal(await p.locator("[name=room]:checked").inputValue(), "suite");
  await p.locator("#booking .button").press("Enter");
  assert.match(await p.innerText(".total"), /7,600/);
  await p.locator('[data-step="0"]').press("Enter");
  assert.equal(await p.inputValue("[name=arrival]"), "2032-05-01");
  await p.fill("[name=departure]", "2032-05-05");
  for (let i = 0; i < 3; i++)
    await p.locator("#booking .button").press("Enter");
  assert.match(await p.innerText(".total"), /15,200/);
  await p.getByRole("button", { name: "Edit stay" }).press("Enter");
  await p.locator("[value=summit]").press("Space");
  for (let i = 0; i < 2; i++)
    await p.locator("#booking .button").press("Enter");
  assert.match(await p.innerText("#booking"), /30,400/);
  await p.waitForTimeout(350);
  assert.equal(await p.evaluate(() => document.activeElement.tagName), "H2");
  ok(
    "Guest query, native date input, edit dates and room, confirmation focus with motion on",
  );
  await p.close();
  const phone = await open(390, 844, "no-preference");
  let release;
  const hold = new Promise((r) => (release = r));
  await phone.route("**/assets/fjord-phone.webp", async (route) => {
    await hold;
    await route.fallback();
  });
  await phone.goto(origin, { waitUntil: "domcontentloaded" });
  assert.ok(
    (await phone.isVisible("h1")) && (await phone.isVisible(".hero .button")),
  );
  assert.equal(
    await phone.evaluate(() => document.querySelector(".sky img").naturalWidth),
    0,
  );
  await phone.screenshot({ path: "qa/v3/checks/after/slow-hero.jpg", quality: 88 });
  release();
  await phone.evaluate(() => document.querySelector(".sky img").decode());
  await phone.tap("#menu");
  await phone.waitForTimeout(350);
  await phone.screenshot({ path: "qa/v3/checks/after/menu.jpg", quality: 88 });
  await phone.tap('#drawer a[href="/gallery#contact"]');
  await phone.waitForURL(origin + "/gallery#contact");
  await phone.waitForTimeout(950);
  assert.ok(
    await phone.evaluate(
      () =>
        document.getElementById("contact").getBoundingClientRect().top <
        innerHeight,
    ),
  );
  ok("Delayed phone hero, mobile menu and Contact anchor");
  await phone.close();
  assert.deepEqual(errors, []);
} catch (e) {
  console.error(e, errors.slice(0, 5));
  errors.push(String(e));
  process.exitCode = 1;
} finally {
  writeFileSync(
    "qa/v3/checks/interactions.json",
    JSON.stringify(
      { time: new Date(), version: browser.version(), result, errors },
      null,
      2,
    ),
  );
  await close();
}
