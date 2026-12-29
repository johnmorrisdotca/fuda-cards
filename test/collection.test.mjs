import assert from "node:assert/strict";
import { test } from "vitest";
import {
  collectionViewAliases,
  collectionViews,
  movePage,
  parseCollection,
  randomDrawIndex,
} from "../src/collection.ts";
import { carouselCards } from "../src/collection-views.ts";

test("the carousel wraps around its centre without duplicating short collections", () => {
  assert.deepEqual(carouselCards(0, 0, 2), []);
  assert.deepEqual(carouselCards(0, 1, 2), [{ offset: 0, at: 0 }]);
  assert.deepEqual(carouselCards(1, 2, 1), [
    { offset: 0, at: 1 },
    { offset: 1, at: 0 },
  ]);
  assert.deepEqual(carouselCards(0, 6, 2), [
    { offset: -2, at: 4 },
    { offset: -1, at: 5 },
    { offset: 0, at: 0 },
    { offset: 1, at: 1 },
    { offset: 2, at: 2 },
  ]);
  assert.deepEqual(
    carouselCards(5, 6, 1).map(({ at }) => at),
    [4, 5, 0],
  );
  assert.deepEqual(carouselCards(5, 6, 0), [{ offset: 0, at: 5 }]);
});

test("each display has a distinct stable id, and the two dropped names still open a display", () => {
  assert.equal(collectionViews.length, 10);
  assert.equal(new Set(collectionViews.map((v) => v.id)).size, 10);
  assert.deepEqual(collectionViewAliases, { jukebox: "deck", tower: "deck" });
  assert.ok(Object.values(collectionViewAliases).every((id) => collectionViews.some((v) => v.id === id)));
});
test("normalizes card input and retains optional back", () => {
  assert.deepEqual(parseCollection([{ name: "Card", image: "front.jpg", backImage: "back.jpg" }]), [
    { id: "0", name: "Card", image: "front.jpg", backImage: "back.jpg" },
  ]);
});
test("rejects malformed cards and duplicate ids", () => {
  assert.throws(() => parseCollection({}), /array/);
  assert.throws(() => parseCollection([{ name: "Card" }]), /image/);
  const sparse = [{ name: "Card", image: "front.jpg" }];
  sparse.length = 2;
  assert.throws(() => parseCollection({ cards: sparse }), /Card 2 must be an object/);
  assert.throws(
    () =>
      parseCollection([
        { id: "x", name: "A", image: "a" },
        { id: "x", name: "B", image: "b" },
      ]),
    /Duplicate/,
  );
});
test("checks each supplied id, image and collector field before accepting a list", () => {
  const card = { name: "Hand drawn", image: "./art/blue sky.png" };
  for (const id of [null, 7, "", "  "])
    assert.throws(() => parseCollection([card, { ...card, id }]), /Card 2 id/);
  assert.throws(() => parseCollection([{ ...card, id: "1" }, card]), /Duplicate card id: 1.*card 2/);
  assert.throws(() => parseCollection([Object.assign([], card)]), /Card 1 must be an object/);
  for (const key of ["image", "backImage"])
    for (const url of ["https://[", "https:", " HTTP: "])
      assert.throws(() => parseCollection([card, { ...card, [key]: url }]), new RegExp(`Card 2 ${key}`));
  assert.deepEqual(parseCollection([{ ...card, backImage: "" }]), [{ ...card, id: "0" }]);
  assert.throws(() => parseCollection([{ ...card, backImage: " " }]), /backImage/);
  for (const metadata of [null, [], new Date(), { year: -1 }, { quantity: Infinity }, { notes: false }])
    assert.throws(() => parseCollection([card, { ...card, metadata }]), /Card 2 metadata/);
});

test("keeps custom pictures and collector details in the usual card format", () => {
  const card = {
    id: "print",
    name: "Print",
    image: "data:image/png;base64,AA==",
    backImage: "blob:https://example.org/back",
    metadata: {
      set: "Spring",
      year: 0,
      number: "001",
      edition: "First",
      condition: "Good",
      grade: "A",
      quantity: 1,
      notes: "Gift",
    },
  };
  const object = { id: "pin", name: "Pin", kind: "object", image: "../pin.png" };
  assert.deepEqual(parseCollection({ cards: [card, object] }), [card, object]);
});

test("imports collection objects and preserves collector metadata", () => {
  const [card] = parseCollection({
    name: "My cards",
    cards: [
      {
        id: "x",
        name: "A",
        image: "a",
        metadata: { set: "Base", year: 1999, number: "4", condition: "Good", quantity: 2 },
      },
    ],
  });
  assert.deepEqual(card.metadata, { set: "Base", number: "4", condition: "Good", year: 1999, quantity: 2 });
  assert.throws(() => parseCollection([{ name: "A", image: "a", metadata: { quantity: 0 } }]), /quantity/);
  assert.throws(() => parseCollection([{ name: "A", image: "a", metadata: "invalid" }]), /metadata/);
});

test("page navigation wraps and handles partial and empty pages", () => {
  assert.equal(movePage(0, 0, 3, 1), 0);
  assert.equal(movePage(0, 7, 3, -1), 6);
  assert.equal(movePage(6, 7, 3, 1), 0);
  assert.equal(movePage(3, 7, 3, 1), 6);
  assert.equal(movePage(0, 2, 3, 1), 0);
});

import { deckLandings, fanLayout, normalizeLanding } from "../src/collection.ts";

test("the fan is one of the displays, two landings and a layout that closes to a deck and opens to a hand", () => {
  assert.ok(collectionViews.some((v) => v.id === "fan"));
  assert.deepEqual(
    deckLandings.map((l) => l.id),
    ["face-up", "face-down"],
    "two landings: still facing up, turned over",
  );
  assert.deepEqual(
    ["face-up", "face-down", "upside-down", "turned-over", "x", null].map(normalizeLanding),
    ["face-up", "face-down", "face-down", "face-down", "face-up", "face-up"],
    "the 0.6.0 value upside-down means turned over",
  );
  const open = fanLayout(10, 1);
  assert.equal(open.length, 10);
  assert.deepEqual(fanLayout(10, 1), open, "the same seed lays the same fan");
  assert.notDeepEqual(fanLayout(10, 2), open);
  assert.ok(
    open[0].angle < 0 && open[9].angle > 0 && Math.abs(open[0].angle + open[9].angle) < 0.01,
    "the hand is centred",
  );
  assert.ok(
    open.every((p, i) => i === 0 || (p.angle > open[i - 1].angle && p.x > open[i - 1].x)),
    "first card on the left, the rest in order",
  );
  assert.ok(Math.abs(open[9].angle - open[0].angle) <= 110, "a hand, not a circle");
  assert.equal(open[0].closedX, 0, "the top card of the closed deck lies square");
  assert.ok(
    open.every((p) => Math.abs(p.closedAngle) < 5 && Math.abs(p.closedX) < 0.1),
    "closed, the cards are nearly one deck",
  );
  assert.deepEqual(fanLayout(0), []);
  assert.equal(fanLayout(1)[0].angle, 0);
});

import { collectionKinds, isCard } from "../src/collection.ts";

test("an item says what it is: a card (the default) or an object, and an old collection that does not say stays cards", () => {
  assert.deepEqual(collectionKinds, ["card", "object"]);
  const [none, card, thing] = parseCollection([
    { name: "A", image: "a" },
    { name: "B", image: "b", kind: "card" },
    { name: "C", image: "c", kind: "object" },
  ]);
  assert.equal(none.kind, undefined, "data that does not say keeps no kind");
  assert.deepEqual([isCard(none), isCard(card), isCard(thing)], [true, true, false]);
  assert.equal(thing.kind, "object");
  assert.throws(() => parseCollection([{ name: "A", image: "a", kind: "console" }]), /kind/);
});

test("random draw picks a card whose name matches, and never the same card twice in a row when there is another", () => {
  const cards = ["Alpha", "Beta", "Alphabet", "Gamma"].map((name, i) => ({ id: String(i), name, image: `${i}.jpg` }));
  const first = () => 0;
  const last = () => 0.999999;
  assert.equal(randomDrawIndex(cards, 0, "", first), 1, "the current card is left out");
  assert.equal(randomDrawIndex(cards, 0, "", last), 3);
  assert.equal(randomDrawIndex(cards, 3, "alpha", last), 2, "the filter ignores case and the current card");
  assert.equal(randomDrawIndex(cards, 0, "  GAMMA ", first), 3, "and the spaces round it");
  assert.equal(randomDrawIndex(cards, 1, "beta", first), 1, "the only match is drawn even when it is the current card");
  assert.equal(randomDrawIndex(cards, 0, "nothing like it", first), null);
  assert.equal(randomDrawIndex([], 0, "", first), null);
});

test("an object is not a card: only a card turns, has a back and lands turned over", () => {
  assert.equal(isCard({}), true, "the default, so older collections are all cards");
  assert.equal(isCard({ kind: "card" }), true);
  assert.equal(isCard({ kind: "object" }), false);
  assert.deepEqual(collectionKinds, ["card", "object"]);
  const [thing] = parseCollection([{ name: "Console", image: "c.jpg", kind: "object" }]);
  assert.equal(thing.kind, "object");
  const [plain] = parseCollection([{ name: "Card", image: "c.jpg", kind: "card" }]);
  assert.equal("kind" in plain, false, "a card says nothing: it is the default");
  assert.throws(() => parseCollection([{ name: "A", image: "a", kind: "gadget" }]), /kind/);
});

test("a card without an id is numbered by its place, text ids are kept, and what is read is a copy", () => {
  const input = [
    { name: "A", image: "a" },
    { id: "x", name: "B", image: "b", metadata: { notes: "n" } },
  ];
  const cards = parseCollection(input);
  assert.deepEqual(
    cards.map((c) => c.id),
    ["0", "x"],
  );
  cards[1].metadata.notes = "changed";
  assert.equal(input[1].metadata.notes, "n", "the caller's data is never changed");
  assert.throws(() => parseCollection([{ name: "A", image: "a", backImage: 3 }]), /backImage/);
  assert.throws(() => parseCollection([null]), /Card 1/);
  assert.throws(() => parseCollection([{ name: " ", image: "a" }]), /name and image/);
  assert.throws(() => parseCollection([{ name: "A", image: "a", metadata: { year: 1.5 } }]), /year/);
  assert.throws(() => parseCollection([{ name: "A", image: "a", metadata: { set: 4 } }]), /set/);
  assert.deepEqual(parseCollection({ cards: [] }), []);
});
