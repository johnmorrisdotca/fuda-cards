import { createSharedRenderer } from "@johnmorrisdotca/kazoku-ui/renderer";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createLiveCards } from "../src/live-3d.ts";

vi.mock("@johnmorrisdotca/kazoku-ui/renderer", () => ({ createSharedRenderer: vi.fn() }));

const renderer = {
  view: vi.fn(() => {
    const view = {
      live: false,
      focus: vi.fn(async () => {
        view.live = true;
        return true;
      }),
      blur: vi.fn(() => {
        view.live = false;
      }),
      showStill: vi.fn(),
      dispose: vi.fn(),
    };
    return view;
  }),
  dispose: vi.fn(),
  stats: { draws: 0 },
};

const card = () => Object.assign(new EventTarget(), { style: {}, append: vi.fn(), matches: () => false });
const poster = (src = "still.jpg") => ({
  src,
  getAttribute() {
    return this.src || null;
  },
  style: { visibility: "hidden" },
});

beforeEach(() => {
  vi.clearAllMocks();
  createSharedRenderer.mockReturnValue(renderer);
  vi.stubGlobal(
    "document",
    Object.assign(new EventTarget(), { createElement: vi.fn(() => ({ style: {}, remove: vi.fn() })) }),
  );
  vi.stubGlobal("getComputedStyle", () => ({ position: "static" }));
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
});

afterEach(() => vi.unstubAllGlobals());

test("a card with a poster loads the renderer on focus and restores its poster on removal", async () => {
  const element = card();
  const still = poster();
  const live = createLiveCards({ load: vi.fn() });
  const remove = live.add(element, { key: "rocket", build: vi.fn() }, { still });
  expect(live.stats).toBeUndefined();
  expect(await live.focus(card())).toBe(false);
  expect(createSharedRenderer).not.toHaveBeenCalled();

  expect(await live.focus(element)).toBe(true);
  expect(live.focused).toBe(element);
  expect(live.stats).toBe(renderer.stats);
  const [host, , options] = renderer.view.mock.calls[0];
  expect(element.append).toHaveBeenCalledWith(host);
  expect(options.still).toBe(still);
  const view = renderer.view.mock.results[0].value;
  expect(await live.focus(element)).toBe(true);
  expect(view.focus).toHaveBeenCalledTimes(1);

  still.src = "";
  remove();
  remove();
  expect(still).toMatchObject({ src: "still.jpg", style: { visibility: "" } });
  expect(host.remove).toHaveBeenCalledTimes(1);
  expect(view.dispose).toHaveBeenCalledTimes(1);
  expect(live.focused).toBeUndefined();
  expect(await live.focus(element)).toBe(false);
  live.dispose();
  expect(renderer.dispose).toHaveBeenCalledTimes(1);
});

test("the last focus request wins while the renderer loads, and a press outside blurs it", async () => {
  const first = card();
  const second = card();
  const live = createLiveCards({ load: vi.fn() });
  live.add(first, { key: "first", build: vi.fn() }, { still: poster() });
  live.add(second, { key: "second", build: vi.fn() }, { still: poster() });

  const firstFocus = live.focus(first);
  const secondFocus = live.focus(second);
  expect(await Promise.all([firstFocus, secondFocus])).toEqual([false, true]);
  expect(createSharedRenderer).toHaveBeenCalledTimes(1);
  const [firstView, secondView] = renderer.view.mock.results.map(({ value }) => value);
  expect(firstView.focus).not.toHaveBeenCalled();
  expect(live.focused).toBe(second);
  document.dispatchEvent(new Event("pointerdown"));
  expect(secondView.blur).toHaveBeenCalledTimes(1);
  expect(live.focused).toBeUndefined();
  live.dispose();
  expect(firstView.dispose).toHaveBeenCalledTimes(1);
  expect(secondView.dispose).toHaveBeenCalledTimes(1);
});

test("reduced motion keeps poster-backed cards still when their owners ask to focus", async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const element = card();
  const live = createLiveCards({ load: vi.fn() });
  live.add(element, { key: "rocket", build: vi.fn() }, { still: poster() });
  expect(await live.focus(element)).toBe(false);
  expect(live.focused).toBeUndefined();
  expect(createSharedRenderer).not.toHaveBeenCalled();
  live.dispose();
});

test("a card without a poster prepares its still near the viewport and saves its turned angle", async () => {
  let observeCards;
  const unobserve = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback) {
        observeCards = callback;
      }
      observe = vi.fn();
      unobserve = unobserve;
      disconnect = disconnect;
    },
  );
  const element = card();
  const object = { rotation: { y: 0 } };
  const build = vi.fn(() => ({ object }));
  const live = createLiveCards({ load: vi.fn(), turnSeconds: 10 });
  live.add(element, { key: "rocket", build });
  observeCards([{ target: element, isIntersecting: false }]);
  expect(createSharedRenderer).not.toHaveBeenCalled();
  observeCards([{ target: element, isIntersecting: true }]);
  await vi.waitFor(() => expect(renderer.view.mock.results[0]?.value.showStill).toHaveBeenCalledTimes(1));
  expect(live.focused).toBeUndefined();

  const [, item] = renderer.view.mock.calls[0];
  const scene = await item.build({});
  expect(item.key).toBe("rocket@0");
  expect(scene.update(5, 5000)).toBe(true);
  expect(object.rotation.y).toBeCloseTo(Math.PI);
  expect(item.key).toBe("rocket@180");
  live.dispose();
  expect(unobserve).toHaveBeenCalledWith(element);
  expect(disconnect).toHaveBeenCalledTimes(1);
});
