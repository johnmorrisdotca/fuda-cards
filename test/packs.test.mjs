import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "vitest";
import { packLayout, packs, stock } from "../demo/pack-data.js";
import { stackHeightMm, stackPresets } from "../dist/index.js";

test("each wrapper has a dated example and a source for the number of cards inside", async () => {
  const notice = await readFile(new URL("../NOTICE.md", import.meta.url), "utf8");
  assert.deepEqual(
    packs.map(({ id, count }) => [id, count]),
    [
      ["wax", 17],
      ["film", 15],
      ["foil", 11],
    ],
  );
  for (const pack of packs) {
    assert.match(pack.en, /\d{4}/);
    assert.match(pack.ja, /\d{4}年/);
    assert.match(pack.source, /^https:\/\//);
  }
  for (const pack of packs.slice(0, 2)) assert.ok(notice.includes(pack.source));
  const booster = stackPresets.find(({ id }) => id === "pokemon-booster");
  assert.equal(packs[2].source, booster.source.url);
  assert.equal(packs[2].count, booster.count + 1);
});

test("one card lands square and centred in either layout", () => {
  for (const layout of ["stack", "fan"]) {
    const [card] = packLayout(1, layout);
    assert.equal(card.x, 0);
    assert.equal(card.y, 0);
    assert.equal(card.rotate, 0);
  }
});

test("a fan spreads every card and a stack has a level top at the height of the cards underneath", () => {
  for (const { count } of packs) {
    const fan = packLayout(count, "fan");
    assert.equal(fan.length, count);
    assert.ok(fan.every((place, i) => i === 0 || place.x > fan[i - 1].x));
    assert.equal(fan[0].rotate, -fan.at(-1).rotate);
    assert.equal(fan[0].y, fan.at(-1).y);
    const stack = packLayout(count, "stack");
    assert.equal(stack.length, count);
    assert.equal(stack.at(-1).rotate, 0);
    assert.equal(stack.at(-1).y, -stackHeightMm(count - 1, stock.thicknessMm) / 63);
    assert.deepEqual(stack, packLayout(count, "stack"));
  }
});
