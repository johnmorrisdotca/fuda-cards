import { strict as assert } from "node:assert";
import { afterAll, beforeAll, test, vi } from "vitest";
import { caseLayout, casePageCount } from "../src/collection-case.ts";

let FudaCollection;
beforeAll(async () => {
  vi.stubGlobal(
    "HTMLElement",
    class {
      attributes = new Map();
      attachShadow() {
        return {};
      }
      getAttribute(name) {
        return this.attributes.get(name) ?? null;
      }
      setAttribute(name, value) {
        this.attributes.set(name, value);
        this.attributeChangedCallback(name);
      }
    },
  );
  vi.stubGlobal("customElements", { get: () => undefined, define: () => undefined });
  ({ FudaCollection } = await import("../src/collection-element.ts"));
});

afterAll(() => vi.unstubAllGlobals());

test("frameworks can set the view attribute and assign unnormalised collection records", () => {
  const element = new FudaCollection();
  assert.equal("view" in element, false, "frameworks must treat view as an attribute");
  element.setAttribute("view", "binder");
  assert.equal(element.currentView, "binder");
  element.cards = { cards: [{ name: "Card", image: "front.jpg" }] };
  assert.deepEqual(element.cards, [{ id: "0", name: "Card", image: "front.jpg" }]);
});

test("an invalid replacement leaves the current collection intact, and readers receive copies", () => {
  const element = new FudaCollection();
  const original = [{ id: "first", name: "First", image: "front.jpg", metadata: { notes: "keep" } }];
  element.cards = original;
  assert.throws(() => {
    element.cards = [...original, { id: "first", name: "Duplicate", image: "other.jpg" }];
  }, /Duplicate card id: first/);
  const read = element.cards;
  read[0].metadata.notes = "changed elsewhere";
  assert.deepEqual(element.cards, original);
});

test("a shorter replacement clamps the position and a display change returns to the beginning", () => {
  const element = new FudaCollection();
  const cards = ["First", "Second", "Third"].map((name) => ({ name, image: "front.jpg" }));
  element.cards = cards;
  element.move(-1);
  assert.equal(element.position, 2);
  element.cards = cards.slice(0, 2);
  assert.equal(element.position, 1);
  element.setAttribute("view", "fan");
  assert.equal(element.position, 0);
  element.cards = [];
  element.move(1);
  assert.equal(element.position, 0);
});

test("case pages use the chosen grid and keep partial pages when set by attribute", () => {
  const element = new FudaCollection();
  element.setAttribute("view", "case");
  element.setAttribute("page-size", "100");
  assert.deepEqual(caseLayout(element), { cols: 10, rows: 10, per: 100 });
  element.cards = Array.from({ length: 105 }, (_, index) => ({ name: `Card ${index + 1}`, image: "front.jpg" }));
  element.move(-1);
  assert.equal(element.position, 100);
  element.lang = "en";
  assert.equal(casePageCount(element, 100), "Page 2 / 2");
  element.lang = "ja";
  assert.equal(casePageCount(element, 100), "ページ 2 / 2");
  element.move(1);
  assert.equal(element.position, 0);
  element.caseGrid = { cols: 2, rows: 3 };
  element.move(1);
  assert.equal(element.position, 6);
  element.setAttribute("page-size", "7");
  element.setAttribute("columns", "3");
  assert.deepEqual(caseLayout(element), { cols: 3, rows: 3, per: 7 });
  element.move(1);
  assert.equal(element.position, 7);
});

test("the two deck layouts stay local and a display change restores the pile", () => {
  const element = new FudaCollection();
  let layout = "jukebox";
  element.layouts = {
    get: () => layout,
    set: (value) => {
      layout = value;
    },
  };
  element.cards = ["First", "Second", "Third"].map((name) => ({ name, image: "front.jpg" }));
  assert.equal(element.layout, "jukebox");
  assert.equal(element.piled, false);
  element.move(-1);
  assert.equal(element.position, 2);
  layout = "tower";
  assert.equal(element.layout, "tower");
  assert.equal(element.turnable, false);
  element.move(1);
  assert.equal(element.position, 0);
  element.setAttribute("view", "wall");
  assert.equal(element.layout, "wall");
  element.setAttribute("view", "jukebox");
  assert.equal(element.layout, "deck");
  assert.equal(element.piled, true);
});

test("binder navigation wraps to the first card on the last occupied sheet", () => {
  const element = new FudaCollection();
  element.setAttribute("view", "binder");
  element.setAttribute("pockets", "4");
  element.cards = Array.from({ length: 13 }, (_, index) => ({ name: `Card ${index + 1}`, image: "front.jpg" }));
  element.move(-1);
  assert.equal(element.position, 12);
  element.move(1);
  assert.equal(element.position, 0);
  element.move(1);
  assert.equal(element.position, 8);
});
