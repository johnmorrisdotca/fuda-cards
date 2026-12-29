import { strict as assert } from "node:assert";
import { resolve } from "node:path";
import { test } from "@playwright/test";
import { elementPort, launch, root, serve, sizes } from "./support.mjs";

const url = `http://127.0.0.1:${elementPort}/demo/packs.html`;
const shots = process.env.FUDA_SHOTS;
let browser;
let server;

test.beforeAll(async () => {
  browser = await launch();
  server = serve(elementPort, resolve(root, "site"));
});

test.afterAll(async () => {
  await browser?.close();
  server?.close();
});

test("the pack opens by itself and each card leaves after the one before it", async () => {
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => {
      window.dealt = { animationstart: [], animationend: [], times: [] };
      for (const name of ["animationstart", "animationend"]) {
        document.addEventListener(name, (event) => {
          if (event.animationName !== "deal") return;
          window.dealt[name].push(event.target.getAttribute("number"));
          if (name === "animationstart") {
            const deal = event.target.getAnimations().find((animation) => animation.animationName === "deal");
            const { delay, duration } = deal.effect.getTiming();
            window.dealt.times.push({ delay, end: delay + duration });
          }
        });
      }
    });
    await page.goto(`${url}?pack=foil&layout=fan`);
    await page.waitForSelector('#table[data-state="open"]');
    const order = await page.evaluate(() => window.dealt);
    const numbers = Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(2, "0"));
    assert.deepEqual(order.animationstart, numbers);
    assert.deepEqual(order.animationend, numbers);
    assert.ok(order.times.every(({ delay }, i) => i === 0 || delay > order.times[i - 1].end - 0.001));
    assert.equal(await page.locator("fuda-card canvas").count(), 0);
    assert.equal(await page.locator("fuda-card .fuda-live").count(), 1);
    assert.equal(await page.locator("fuda-card[aria-current]").getAttribute("number"), "11");
    assert.equal(await page.locator("#table").evaluate((el) => el.getAnimations({ subtree: true }).length), 0);
  } finally {
    await page.close();
  }
});

test("replacing a pack, skipping, replaying and changing the motion setting leave only the new cards", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(url);
    await page.waitForSelector('#table[data-state="opening"]');
    await page.selectOption("#pack", "film");
    await page.click("#reveal");
    assert.equal(await page.locator("fuda-card").count(), 15);
    assert.equal(await page.locator("#table").getAttribute("data-state"), "open");
    await page.click("#reveal");
    await page.waitForSelector('#table[data-state="opening"]');
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector('#table[data-state="open"]');
    assert.equal(await page.locator("fuda-card[aria-current]").getAttribute("number"), "15");
    await page.click('[data-layout="stack"]');
    assert.equal(await page.locator("#table").getAttribute("data-layout"), "stack");
    await page.reload();
    await page.waitForSelector('#table[data-state="open"]');
    assert.equal(await page.locator("#table").getAttribute("data-layout"), "stack");
    assert.equal(await page.locator("#pack").inputValue(), "film");
  } finally {
    await page.close();
  }
});

test("reduced motion shows the whole pack at once and keeps the cards still, even on focus", async () => {
  for (const [name, viewport] of sizes) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    try {
      const requests = [];
      page.on("request", (request) => requests.push(request.url()));
      await page.goto(`${url}?lang=ja`);
      await page.waitForSelector('#table[data-state="open"]');
      assert.equal(await page.locator("#reveal").textContent(), "もう一度開く");
      assert.match(await page.locator("#status").textContent(), /スターシップ/);
      for (const [id, count] of [
        ["wax", 17],
        ["film", 15],
        ["foil", 11],
      ]) {
        await page.selectOption("#pack", id);
        assert.equal(await page.locator("#table").getAttribute("data-wrapper"), id);
        assert.equal(await page.locator("#table").getAttribute("aria-busy"), "false");
        assert.equal(await page.locator("fuda-card").count(), count);
        assert.equal(await page.locator("fuda-card img").count(), count);
        assert.equal(await page.locator("#table").evaluate((el) => el.getAnimations({ subtree: true }).length), 0);
        await page.click("#previous");
        assert.equal(await page.locator("fuda-card:focus").getAttribute("number"), String(count - 1));
        assert.equal(await page.locator("canvas").count(), 0);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.ok(
          await page.locator("#table").evaluate((table) => {
            const bounds = table.getBoundingClientRect();
            return [...table.children].every((item) => {
              const box = item.getBoundingClientRect();
              return (
                box.left >= bounds.left &&
                box.right <= bounds.right &&
                box.top >= bounds.top &&
                box.bottom <= bounds.bottom
              );
            });
          }),
        );
        if (shots) await page.screenshot({ path: `${shots}/pack-${id}-${name}.png` });
      }
      assert.ok(!requests.some((url) => url.endsWith(".glb") || url.includes("/three/")));
    } finally {
      await page.close();
    }
  }
});

test("the top card rises by the thickness of the cards underneath at the rendered width", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  try {
    await page.goto(`${url}?pack=wax&layout=stack`);
    await page.waitForSelector('#table[data-state="open"]');
    const { rise, expected } = await page.locator("#table").evaluate((table) => {
      const cards = table.querySelectorAll("fuda-card");
      const card = cards.item(cards.length - 1);
      const box = card.getBoundingClientRect();
      const centre = box.top - table.getBoundingClientRect().top + box.height / 2;
      return {
        rise: card.offsetTop - centre,
        expected: ((cards.length - 1) * card.cardThicknessMm * box.width) / 63,
      };
    });
    assert.ok(Math.abs(rise - expected) < 0.6, `The top card rose ${rise}px instead of ${expected}px`);
  } finally {
    await page.close();
  }
});

test("keyboard and pointer focus move the single live view and replay releases it", async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${url}?pack=foil&layout=stack`);
    await page.waitForSelector('#table[data-state="opening"]');
    await page.click("#reveal");
    const active = page.locator("fuda-card[aria-current]");
    await active.focus();
    await active.locator("canvas").waitFor({ timeout: 20000 });
    await page.keyboard.press("ArrowLeft");
    assert.equal(await active.getAttribute("number"), "10");
    await active.locator("canvas").waitFor({ timeout: 20000 });
    assert.equal(await page.locator("fuda-card canvas").count(), 1);
    assert.equal(await page.locator('fuda-card[number="11"] img').count(), 1);
    assert.equal(await page.locator('fuda-card[number="11"] .fuda-live').count(), 0);
    await page.click('[data-layout="fan"]');
    const first = page.locator('fuda-card[number="01"]');
    const box = await first.boundingBox();
    // Only the left edge of the first card shows in a fan: the others lie over the rest.
    await first.click({ position: { x: box.width * 0.14, y: box.height / 2 } });
    assert.equal(await active.getAttribute("number"), "01");
    await active.locator("canvas").waitFor({ timeout: 20000 });
    assert.equal(await page.locator("fuda-card canvas").count(), 1);
    await page.click("#reveal");
    assert.equal(await page.locator("fuda-card canvas").count(), 0);
    assert.equal(await page.locator("fuda-card .fuda-live").count(), 0);
  } finally {
    await page.close();
  }
});
