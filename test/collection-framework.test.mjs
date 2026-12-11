import { strict as assert } from "node:assert";
import { test } from "vitest";

test("frameworks can set the view attribute and assign unnormalised collection records", async () => {
  const previous = { HTMLElement: globalThis.HTMLElement, customElements: globalThis.customElements };
  try {
    globalThis.HTMLElement = class {
      attachShadow() {
        return {};
      }
    };
    globalThis.customElements = {
      get() {
        return undefined;
      },
      define: () => undefined,
    };
    const { FudaCollection } = await import("../src/collection-element.ts");
    const element = new FudaCollection();
    assert.equal("view" in element, false, "frameworks must treat view as an attribute");
    element.cards = { cards: [{ name: "Card", image: "front.jpg" }] };
    assert.deepEqual(element.cards, [{ id: "0", name: "Card", image: "front.jpg" }]);
  } finally {
    globalThis.HTMLElement = previous.HTMLElement;
    globalThis.customElements = previous.customElements;
  }
});
