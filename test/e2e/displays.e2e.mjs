import { strict as assert } from "node:assert";
import { test } from "@playwright/test";
import { elementPort, launch, offline, serve, sizes } from "./support.mjs";

test("case, carousels and scrolling displays keep the reader's place on a desk and a phone", async () => {
  const browser = await launch();
  const server = serve(elementPort);
  try {
    for (const [name, viewport] of sizes) {
      const context = await browser.newContext({ viewport, hasTouch: name === "mobile", reducedMotion: "reduce" });
      const p = await context.newPage();
      const problems = [];
      p.on("pageerror", (error) => problems.push(error.message));
      await offline(p);
      await p.goto(`http://127.0.0.1:${elementPort}/demo/collections-component.html?view=case`);
      const host = p.locator("fuda-collection");
      await host.locator(".card img").first().waitFor();
      const image = await host.evaluate((el) => el.cards[0].image);
      const setCards = (length) =>
        host.evaluate(
          (el, { length, image }) => {
            el.cards = Array.from({ length }, (_, i) => ({ name: `Card ${i + 1}`, image, backImage: image }));
          },
          { length, image },
        );
      const choose = (value) => host.locator(`.displays [data-value="${value}"]`).click();
      const current = host.locator(".card[aria-current]");
      const position = () => host.evaluate((el) => el.position);
      const dialog = host.locator("dialog");
      const view = host.locator(".v");
      const next = host.locator(".next");

      await setCards(101);
      for (const [key, value] of Object.entries({
        cols: "10",
        rows: "10",
        gap: "32",
        angle: "24",
        rise: "200",
        overlap: "30",
        lid: "acrylic",
        frame: "metal",
        light: "cool",
        holder: "slab",
      })) {
        await host.locator(`.case-options .${key}`).selectOption(value);
      }
      assert.equal(await host.locator(".cabinet.acrylic.metal.cool.slab .card").count(), 100);
      const geometry = await host.locator(".cabinet").evaluate((cabinet) => {
        const tiers = cabinet.querySelectorAll(".tier");
        const first = tiers[0];
        const card = first.querySelector(".card");
        const matrix = (el, pseudo) => new DOMMatrix(getComputedStyle(el, pseudo).transform);
        return {
          rows: tiers.length,
          depth: matrix(first).m43,
          step: tiers[1].offsetTop - first.offsetTop,
          gap: getComputedStyle(first).columnGap,
          tilt: Math.round((Math.asin(matrix(card).m23) * 180) / Math.PI),
          shelf: matrix(first.querySelector(".ledge"), "::before").m23,
          lid: getComputedStyle(cabinet.querySelector(".lid")).pointerEvents,
        };
      });
      assert.deepEqual(geometry, { rows: 10, depth: -576, step: 140, gap: "32px", tilt: 24, shelf: 1, lid: "none" });
      await next.click();
      assert.equal(await position(), 100);
      const last = host.locator(".cabinet .card");
      assert.equal(await last.count(), 1);
      const transform = await view.evaluate((v) => v.style.transform);
      if (name === "mobile") await last.tap();
      else await last.click();
      assert.equal(await dialog.locator("p").textContent(), "Card 101");
      await dialog.getByRole("button", { name: "Show back" }).click();
      assert.equal(await dialog.locator("img").getAttribute("alt"), "Card 101, back");
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.equal(await position(), 100);
      assert.equal(await view.evaluate((v) => v.style.transform), transform);
      for (const modifier of ["altKey", "ctrlKey", "metaKey"]) {
        const allowed = await last.evaluate(
          (card, held) =>
            card.dispatchEvent(
              new KeyboardEvent("keydown", { key: "ArrowLeft", [held]: true, bubbles: true, cancelable: true }),
            ),
          modifier,
        );
        assert.equal(allowed, true);
        assert.equal(await position(), 100);
      }
      await last.press("ArrowRight");
      assert.equal(await position(), 0);

      await choose("deck");
      await host.locator('[data-value="jukebox"]').click();
      assert.equal(await host.getAttribute("view"), "deck");
      assert.equal(await host.locator(".jukebox .card").count(), 3);
      await host.locator('.card[data-offset="-1"]').click();
      assert.equal(await position(), 100);
      assert.equal(await current.getAttribute("data-i"), "100");
      assert.equal(await dialog.isVisible(), false);
      await current.press("Enter");
      assert.equal(await dialog.locator("p").textContent(), "Card 101");
      await dialog.getByRole("button", { name: "Close" }).click();
      assert.equal(await position(), 100);

      await host.locator('[data-value="tower"]').click();
      assert.equal(await host.locator(".tower .card").count(), 1);
      await current.press("ArrowDown");
      assert.equal(await position(), 0);
      await current.press("ArrowUp");
      assert.equal(await position(), 100);
      assert.equal(await view.evaluate((v) => v.getAnimations({ subtree: true }).length), 0);
      await choose("spotlight");
      assert.equal(await host.locator(".spotlight .card").count(), 5);
      await host.locator('.card[data-offset="-2"]').click();
      assert.equal(await position(), 99);
      await setCards(2);
      assert.equal(await host.locator(".spotlight .card").count(), 2);
      await setCards(1);
      assert.equal(await current.getAttribute("data-i"), "0");
      await setCards(0);
      assert.equal(await next.isDisabled(), true);
      assert.equal(await host.locator(".card").count(), 0);

      await setCards(12);
      for (const [display, key, axis] of [
        ["story", "ArrowUp", "y"],
        ["wall", "ArrowLeft", "x"],
      ]) {
        await choose(display);
        const first = await current.elementHandle();
        await current.press(key);
        assert.equal(await position(), 11);
        assert.equal(await current.getAttribute("data-i"), "11");
        assert.equal(await first.evaluate((el) => el.isConnected), true);
        const distance = () =>
          current.evaluate((el, axis) => {
            const stage = el.closest(".stage").getBoundingClientRect();
            const card = el.getBoundingClientRect();
            const size = axis === "x" ? "width" : "height";
            return Math.abs(card[axis] + card[size] / 2 - stage[axis] - stage[size] / 2);
          }, axis);
        assert.ok((await distance()) < 2, `${name} ${display}: selected card is centred`);
        await host.evaluate((el) => {
          const cards = el.cards;
          el.cards = cards;
        });
        assert.equal(await current.getAttribute("data-i"), "11");
        assert.ok((await distance()) < 2, `${name} ${display}: redraw keeps the selected card centred`);
      }
      await choose("deck");
      assert.equal(await host.evaluate((el) => el.zoom.controls.controller.freePan), undefined);
      assert.deepEqual(problems, []);
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
});
