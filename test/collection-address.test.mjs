import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { readAddress, writeAddress } from "../src/collection-address.ts";

function viewer(attributes) {
  const attrs = new Map(Object.entries(attributes));
  return {
    currentView: "deck",
    fanOpen: false,
    land: "face-up",
    getAttribute: (name) => attrs.get(name) ?? null,
    setAttribute: vi.fn((name, value) => attrs.set(name, value)),
    hasAttribute: (name) => attrs.has(name),
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("window", globalThis);
  vi.stubGlobal("history", { state: { checkout: true }, replaceState: vi.fn() });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test("a saved link restores binder settings and the old landing name without resetting other attributes", () => {
  vi.stubGlobal("location", new URL("https://example.test/?view=binder&cover=navy&land=face-down&unrelated=1"));
  const host = viewer({ view: "deck", cover: "navy", pockets: "4" });
  readAddress(host);
  expect(host.setAttribute.mock.calls).toEqual([
    ["view", "binder"],
    ["deck-land", "face-down"],
  ]);
  expect(host.getAttribute("pockets")).toBe("4");
});

test("only the last choice is saved, alongside query parameters and the hash owned by the host page", () => {
  const url = new URL("https://example.test/?from=guide&view=wall&land=face-down&sheet=black#examples");
  vi.stubGlobal("location", url);
  const host = viewer({ address: "", cover: "navy", speed: "slow", pockets: "12" });
  host.currentView = "fan";
  writeAddress(host);
  vi.advanceTimersByTime(200);
  host.currentView = "binder";
  writeAddress(host);
  vi.advanceTimersByTime(249);
  expect(history.replaceState).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(history.replaceState).toHaveBeenCalledExactlyOnceWith(
    history.state,
    "",
    new URL("https://example.test/?from=guide&view=binder&speed=slow&cover=navy&pockets=12#examples"),
  );
});

test("without address the collection leaves the host's location alone", () => {
  const host = viewer({ animate: "off" });
  writeAddress(host);
  vi.runAllTimers();
  expect(history.replaceState).not.toHaveBeenCalled();
});
