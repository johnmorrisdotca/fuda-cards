import { strict as assert } from "node:assert";
import { afterAll, beforeAll, test, vi } from "vitest";
import { caseControls, casePageCount, renderCase } from "../src/collection-case.ts";
import { playMove, snapshotRects } from "../src/collection-motion.ts";

const node = (extra = {}) => {
  const self = {
    children: [],
    classes: new Set(),
    attributes: new Map(),
    dataset: {},
    moves: [],
    removed: false,
    value: "",
    tabIndex: 0,
    offsetWidth: 100,
    style: { setProperty: (key, value) => self.attributes.set(key, value) },
    classList: {
      add: (...names) => {
        for (const name of names) self.classes.add(name);
      },
      contains: (name) => self.classes.has(name),
    },
    append: (...items) => self.children.push(...items),
    add: (option) => {
      self.children.push(option);
      self.value ||= option.value;
    },
    setAttribute: (key, value) => self.attributes.set(key, value),
    removeAttribute: (key) => self.attributes.delete(key),
    remove: () => {
      self.removed = true;
    },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 140 }),
    animate: (frames, options) => {
      self.moves.push({ frames, options });
      return { finished: Promise.resolve() };
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    ...extra,
  };
  return self;
};

const find = (root, name) => {
  if (root.className === name) return root;
  for (const child of root.children) {
    const found = find(child, name);
    if (found) return found;
  }
  return null;
};

beforeAll(() => {
  vi.stubGlobal("document", { documentElement: { lang: "en" }, createElement: () => node() });
  vi.stubGlobal(
    "Option",
    class {
      constructor(text, value) {
        this.text = text;
        this.value = value;
        this.children = [];
      }
    },
  );
});

afterAll(() => vi.unstubAllGlobals());

test("the case controls choose a grid and keep the first card of its page", () => {
  let renders = 0;
  const host = { lang: "en", index: 7, data: Array(30).fill({}), render: () => renders++ };
  const panel = caseControls(host);
  const cols = find(panel, "cols");
  const rows = find(panel, "rows");
  cols.value = "3";
  rows.value = "2";
  panel.onchange({ target: cols });
  assert.deepEqual(host.caseGrid, { cols: 3, rows: 2 });
  assert.equal(host.index, 6);
  panel.onchange({ target: find(panel, "lid") });
  assert.equal(renders, 2);
  assert.equal(casePageCount(host, 6), "Page 2 / 5");
  assert.equal(casePageCount({ ...host, lang: "ja" }, 6), "ページ 2 / 5");
});

test("the case draws one shelf a row and only the cards of the page", () => {
  const values = {
    gap: "18",
    rise: "180",
    overlap: "0",
    angle: "12",
    lid: "glass",
    frame: "wood",
    light: "warm",
    holder: "plain",
  };
  const host = {
    index: 4,
    data: Array(7).fill({}),
    q: (selector) => ({ value: values[selector.split(".").pop()] }),
    image: (_card, at) => node({ at }),
  };
  const view = node();
  renderCase(host, view, { cols: 2, rows: 2, per: 4 });
  const cabinet = view.children[0];
  const shelves = cabinet.children.filter((one) => one.className === "tier");
  assert.equal(shelves.length, 2);
  assert.deepEqual(
    shelves.flatMap((shelf) => shelf.children.flatMap((one) => (one.at === undefined ? [] : [one.at]))),
    [4, 5, 6],
  );
  assert.ok(view.classes.has("case"));
});

const card = (i, left) =>
  node({ dataset: { i }, getBoundingClientRect: () => ({ left, top: 0, width: 100, height: 140 }) });

test("a move glides what stays, brings in what comes and lets what goes leave", async () => {
  const stays = card("1", 0);
  const comes = card("2", 120);
  const goes = card("0", 0);
  const view = node({ querySelectorAll: () => [stays, comes] });
  const host = { index: 1, zoom: { turned: () => false } };
  const before = snapshotRects(node({ querySelectorAll: () => [card("1", 120)] }));
  playMove(host, { kind: "move", dir: 1 }, before, [goes, card("1", 120)], "fan", view, 300);
  assert.equal(stays.moves[0].frames[0].translate, "120px 0px");
  assert.equal(comes.moves.length, 1);
  assert.equal(view.children[0], goes);
  assert.equal(view.children.length, 1);
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(goes.removed, true);
});

test("a change of display or of page brings the new cards in", () => {
  for (const [kind, shown] of [
    ["view", "strip"],
    ["move", "binder"],
  ]) {
    const one = card("0", 0);
    playMove({ index: 0 }, { kind, dir: 1 }, new Map(), [], shown, node({ querySelectorAll: () => [one] }), 200);
    assert.equal(one.moves.length, 1);
  }
});

test("the tower turns the card that was in front away", async () => {
  const old = card("0", 0);
  const stand = node();
  const view = node({ querySelector: () => stand });
  playMove({ index: 1 }, { kind: "move", dir: 1 }, new Map(), [old], "tower", view, 200);
  assert.equal(stand.children[0], old);
  assert.equal(old.moves[0].frames[1].transform, "rotateX(90deg)");
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(old.removed, true);
});
