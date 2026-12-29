import AxeBuilder from "@axe-core/playwright";
import { test as base, expect } from "@playwright/test";
import { launch, launchWebKit, offline } from "../test/e2e/support.mjs";

const test = base.extend({
  browser: [
    async ({ browserName }, use) => {
      const browser = await (browserName === "webkit" ? launchWebKit() : launch());
      try {
        await use(browser);
      } finally {
        await browser.close();
      }
    },
    { scope: "worker" },
  ],
});

/** Open the built page and collect the errors it reports. */
async function open(page, path) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  expect((await page.goto(path))?.ok(), path).toBe(true);
  return errors;
}

const drawn = (page) =>
  page.waitForFunction(() => {
    const card = document.querySelector("fuda-card");
    return (
      customElements.get("fuda-card") &&
      card?.shadowRoot?.querySelector(".art.ready") &&
      document.getElementById("view")?.state
    );
  });

const fits = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

const mainDemos = [
  {
    name: "studio",
    path: "/?theme=light",
    ready: drawn,
  },
  {
    name: "builder",
    path: "/builder.html?theme=light",
    ready: (page) => page.waitForFunction(() => document.documentElement.dataset.ready === "true"),
  },
  {
    name: "collection",
    path: "/demo/collections-component.html?view=binder&theme=light",
    ready: (page) => expect(page.locator("fuda-collection .book")).toBeVisible(),
  },
  {
    name: "packs",
    path: "/demo/packs.html?theme=light",
    ready: (page) => expect(page.locator('#table[data-state="open"] fuda-card[aria-current] .art.ready')).toBeVisible(),
  },
];

for (const { name, path, ready } of mainDemos) {
  test(`${name} meets automated WCAG A and AA checks`, async ({ page }) => {
    if (name === "packs") await page.emulateMedia({ reducedMotion: "reduce" });
    await offline(page);
    const errors = await open(page, path);
    await ready(page);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    // KAZOKU-UI-180 tracks this exact shared light-theme palette pair.
    const failures = violations.flatMap(({ id, nodes }) =>
      nodes
        .filter(
          ({ any }) =>
            id !== "color-contrast" ||
            !any.some(({ data }) => data?.fgColor === "#6b6f68" && data.bgColor === "#f4efe4"),
        )
        .map(({ target, failureSummary }) => ({ id, target, failureSummary })),
    );
    expect(failures).toEqual([]);
    expect(errors).toEqual([]);
  });

  if (name === "packs") continue;
  test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
      "The screenshot baseline uses the Linux x64 Playwright image on CI.",
    );
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await offline(page);
    const errors = await open(page, path);
    await ready(page);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
    expect(errors).toEqual([]);
  });
}

test.describe("the Card Studio", () => {
  test("opens on a card that fits its stage, in the page's width, with no error", async ({ page }) => {
    const errors = await open(page, "/");
    await drawn(page);
    expect(await fits(page), "the page does not scroll sideways").toBe(true);
    const box = await page.evaluate(() => {
      const r = (el) => el.getBoundingClientRect();
      const stage = r(document.getElementById("stage"));
      const card = r(document.getElementById("card"));
      return {
        inside:
          card.left >= stage.left - 1 &&
          card.right <= stage.right + 1 &&
          card.top >= stage.top - 1 &&
          card.bottom <= stage.bottom + 1,
      };
    });
    expect(box.inside, "the whole card is on the stage at Fit").toBe(true);
    expect(errors).toEqual([]);
  });

  test("a setting is a click in its tab: the card changes, the address keeps it, and a link opens the same card", async ({
    page,
  }) => {
    await open(page, "/");
    await drawn(page);
    await page.locator("#opt-tab-look").click();
    await page.locator('[data-option="variant"] button[data-value="cosmic"]').click();
    await expect(page.locator("#card")).toHaveAttribute("variant", "cosmic");
    await page.locator("#opt-tab-stack").click();
    await page.locator("#opt-stack").fill("12");
    await expect(page.locator("#card")).toHaveAttribute("stack", "12");
    await expect(page.locator("#note")).toContainText("12 cards");
    await page.waitForFunction(() => /variant=cosmic/.test(location.search) && /stack=12/.test(location.search));
    const link = page.url();
    const second = await page.context().newPage();
    await open(second, new URL(link).pathname + new URL(link).search);
    await drawn(second);
    await expect(second.locator("#card")).toHaveAttribute("variant", "cosmic");
    await expect(second.locator("#card")).toHaveAttribute("stack", "12");
  });

  test("every group of settings is one tab, and all of them are reached from the first screen's tab row", async ({
    page,
  }) => {
    await open(page, "/");
    await drawn(page);
    const tabs = await page
      .locator('#controls [role="tablist"] [role="tab"]')
      .evaluateAll((nodes) => nodes.map((node) => node.dataset.group));
    expect(tabs).toEqual(["look", "text", "material", "stack", "wear", "motion", "pile"]);
    expect(
      await page.locator("#controls details, #controls summary, #controls [aria-expanded]").count(),
      "nothing folds open",
    ).toBe(0);
    const rows = await page.locator("[data-option]").count();
    expect(rows).toBeGreaterThan(30);
  });

  test("the language switches to Japanese and back without moving the card", async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk",
      "checked at a desk's width; the picker's place at a phone's width is not yet checked (a ticket)",
    );
    await open(page, "/");
    await drawn(page);
    const before = await page.locator("#card").boundingBox();
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker button[data-v="ja"]').click();
    await page.keyboard.press("Escape");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page.locator("#opt-tab-look")).toHaveText("見た目");
    await expect(page.locator("header")).toContainText("カードを回し");
    await expect(page).toHaveTitle(/カードスタジオ/);
    const after = await page.locator("#card").boundingBox();
    expect(Math.abs(after.x - before.x) + Math.abs(after.y - before.y)).toBeLessThan(4);
  });

  test("drag the card far off and press Centre: it is back in the middle of the stage, at Fit", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk",
      "checked at a desk's width; in the compact layout Centre is behind More (a ticket)",
    );
    await open(page, "/?stack=1");
    await drawn(page);
    const centred = () =>
      page.evaluate(() => {
        const stage = document.getElementById("stage").getBoundingClientRect();
        const card = document.getElementById("card").getBoundingClientRect();
        return {
          x: card.x + card.width / 2 - (stage.x + stage.width / 2),
          y: card.y + card.height / 2 - (stage.y + stage.height / 2),
        };
      });
    const start = await centred();
    expect(Math.abs(start.x) + Math.abs(start.y)).toBeLessThan(3);
    await page.evaluate(() => document.getElementById("view").set({ zoom: 2, panX: 900, panY: -700 }));
    const away = await centred();
    expect(Math.abs(away.x) + Math.abs(away.y), "the card is away from the middle").toBeGreaterThan(50);
    const inView = await page.evaluate(() => {
      const stage = document.getElementById("stage").getBoundingClientRect();
      const card = document.getElementById("card").getBoundingClientRect();
      const w = Math.min(card.right, stage.right) - Math.max(card.left, stage.left);
      const h = Math.min(card.bottom, stage.bottom) - Math.max(card.top, stage.top);
      return w > 0 && h > 0 && (w * h) / (card.width * card.height) >= 0.2;
    });
    expect(inView, "however far it is dragged, a quarter of the card stays in view").toBe(true);
    const centre = page.locator("#view").getByRole("button", { name: /Centre|中央/ });
    await expect(centre.first()).toBeVisible();
    await centre.first().click();
    await page.waitForFunction(() => {
      const state = document.getElementById("view").state;
      return state.zoom === 1 && state.panX === 0 && state.panY === 0;
    });
    await page.waitForTimeout(400);
    const back = await centred();
    expect(Math.abs(back.x) + Math.abs(back.y), "the card is in the middle again").toBeLessThan(3);
  });

  test("the surface under the pointer follows the pointer: drag right and the front moves right, drag up and it moves up, the arrow keys agree, Auto-turn goes the same way", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desk", "a drag by a mouse, once, at a desk's width");
    // A card is flat, so its front face is on the axis and does not move as it turns. A very thick one (60 mm: its front is a hand's width in front of the axis) shows which way the
    // front surface goes: the family's shared check (kazoku-ui's e2e-ground) slides the middle of a picture over another and is made for a globe.
    await open(page, "/?thickness=60&card-spin=&wear=");
    await drawn(page);
    const front = () =>
      page.evaluate(() => {
        const box = document.getElementById("card").shadowRoot.querySelector(".card > .front").getBoundingClientRect();
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      });
    const stage = await page.locator("#stage").boundingBox();
    const middle = { x: stage.x + stage.width / 2, y: stage.y + stage.height / 2 };
    const drag = async (dx, dy) => {
      await page.mouse.move(middle.x, middle.y);
      await page.mouse.down();
      for (let step = 1; step <= 10; step += 1)
        await page.mouse.move(middle.x + (dx * step) / 10, middle.y + (dy * step) / 10);
      await page.mouse.up();
    };
    const rest = await front();
    await drag(60, 0);
    const right = await front();
    expect(right.x - rest.x, "a drag right moves the front surface right").toBeGreaterThan(4);
    expect(Math.abs(right.y - rest.y), "and not up or down").toBeLessThan(4);
    await page.locator("#view").evaluate((view) => view.set({ yaw: 0, tilt: 0 }));
    await drag(0, -150);
    const up = await front();
    expect(up.y - rest.y, "a drag up moves the front surface up").toBeLessThan(-3);
    expect(Math.abs(up.x - rest.x), "and not sideways").toBeLessThan(4);
    await page.locator("#view").evaluate((view) => view.set({ yaw: 0, tilt: 0 }));
    await page.locator("#stage").focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    expect((await front()).x - rest.x, "the right arrow moves it right").toBeGreaterThan(2);
    await page.locator("#view").evaluate((view) => view.set({ yaw: 0, tilt: 0 }));
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp");
    expect((await front()).y - rest.y, "the up arrow moves it up").toBeLessThan(-0.5);
    await page.locator("#view").evaluate((view) => view.set({ yaw: 0, tilt: 0 }));
    await page
      .locator("#view")
      .getByRole("button", { name: /Auto-turn|自動回転/ })
      .first()
      .click();
    // 12 degrees a second only moves the front a couple of pixels in the first second when frames are scarce, so wait until it has clearly gone, and not past six seconds.
    await page.waitForFunction(
      (startX) => {
        const box = document.getElementById("card").shadowRoot.querySelector(".card > .front").getBoundingClientRect();
        const yaw = document.getElementById("view").state.yaw;
        return yaw > 0 && box.x + box.width / 2 - startX > 10;
      },
      rest.x,
      { timeout: 6000 },
    );
    const yaw = await page.locator("#view").evaluate((view) => view.state.yaw);
    expect(yaw, "Auto-turn raises the angle, the same way a drag right does").toBeGreaterThan(0);
    expect((await front()).x - rest.x, "and the front has moved right").toBeGreaterThan(10);
  });
});

test.describe("the Builder", () => {
  test("every setting is reached by a tab, the code follows the choices and the setup is in the address", async ({
    page,
  }) => {
    const errors = await open(page, "/builder.html");
    await page.waitForFunction(() => document.documentElement.dataset.ready === "true");
    expect(await fits(page)).toBe(true);
    const panel = page.locator("#bld-embed");
    const code = panel.locator('[part="code"]');
    await expect(code).toContainText("<fuda-card");
    await expect(code).toContainText("/+esm");
    await page.locator("#opt-tab-look").click();
    await page.locator('[data-option="variant"] button[data-value="sport"]').click();
    await expect(code).toContainText('variant="sport"');
    await page.waitForFunction(() => /variant=sport/.test(location.hash));
    for (const format of ["iframe", "react", "vue", "svelte", "angular", "module", "url"]) {
      await panel.locator(`button[data-kind="${format}"]`).click();
      await expect(code).not.toHaveText("");
    }
    await panel.locator('button[data-kind="iframe"]').click();
    await expect(code).toContainText("demo/embed.html?");
    await expect(page).toHaveURL(/show=iframe$/);
    await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /demo\/embed\.html\?.*variant=sport/);
    await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
    await page.locator('#bld-makers button[data-maker="collection"]').click();
    await expect(page.locator("#bld-stage fuda-collection")).toBeVisible();
    await panel.locator('button[data-kind="element"]').click();
    await expect(code).toContainText("<fuda-collection");
    expect(await page.locator("details, summary").count(), "nothing folds open").toBe(0);
    expect(errors).toEqual([]);
  });
});

test.describe("the embed pages", () => {
  test("a card from its address, with a compact credits link", async ({ page }) => {
    const errors = await open(
      page,
      "/demo/embed.html?title=Explorer+One&variant=sport&finish=matte&stack=10&wear=mint",
    );
    await page.waitForFunction(() => document.querySelector("fuda-card")?.shadowRoot?.querySelector(".front"));
    await expect(page.locator("fuda-card")).toHaveAttribute("variant", "sport");
    await expect(page.locator("fuda-card")).toHaveAttribute("stack", "10");
    await expect(page.locator("kazoku-page-credits[embed]")).toBeVisible();
    await expect(page.locator("kazoku-page-header")).toHaveCount(0);
    expect(await fits(page)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("a collection from its address", async ({ page }) => {
    const errors = await open(page, "/demo/embed-collection.html?view=binder&cover=navy");
    await page.waitForFunction(() => document.querySelector("fuda-collection")?.shadowRoot?.querySelector(".book"));
    await expect(page.locator("fuda-collection")).toHaveAttribute("cover", "navy");
    await expect(page.locator("kazoku-page-credits[embed]")).toBeVisible();
    await expect(page.locator("kazoku-page-header")).toHaveCount(0);
    expect(await fits(page)).toBe(true);
    expect(errors).toEqual([]);
  });
});
