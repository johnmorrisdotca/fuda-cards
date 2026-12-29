import "../dist/element.js";
import { packLayout, packs, stock } from "./pack-data.js";
import { live, models, picture, rocket } from "./rockets.js";

const table = document.querySelector("#table");
const wrapper = document.querySelector("#wrapper");
const picker = document.querySelector("#pack");
const layouts = document.querySelector("#layouts");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const reveal = document.querySelector("#reveal");
const status = document.querySelector("#status");
const source = document.querySelector("#source");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const url = new URL(location.href);
const theme = url.searchParams.get("theme");
if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
const text = (en, ja) => (document.documentElement.lang === "ja" ? ja : en);
let pack = packs.find(({ id }) => id === url.searchParams.get("pack")) ?? packs[0];
let layout = url.searchParams.get("layout") === "stack" ? "stack" : "fan";
let cards = [];
let selected = -1;
let removeLive;

for (const { id } of packs) picker.add(new Option("", id));
picker.value = pack.id;

function showStatus() {
  const opening = selected < 0;
  reveal.textContent = opening ? text("Skip", "スキップ") : text("Open again", "もう一度開く");
  status.textContent = opening
    ? text(`Opening ${pack.count} cards`, `パックを開いています（${pack.count}枚）`)
    : `${selected + 1} / ${cards.length} · ${cards[selected].title}`;
}

function describe() {
  picker.setAttribute("aria-label", text("Wrapper", "包み"));
  layouts.setAttribute("aria-label", text("Card layout", "カードの並べ方"));
  for (const [i, item] of packs.entries()) {
    picker.options[i].text = text(`${item.en} · ${item.count} cards`, `${item.ja} · ${item.count}枚`);
  }
  for (const [i, card] of cards.entries()) {
    const [en, , ja] = models[i % models.length];
    card.title = text(en, ja);
    card.querySelector("img").alt = card.title;
    card.setAttribute("category", text("Space", "宇宙"));
    card.setAttribute("subtitle", text("Rocket", "ロケット"));
    card.setAttribute("description", text("Flight series", "飛行シリーズ"));
  }
  showStatus();
}

function arrange() {
  table.dataset.layout = layout;
  for (const button of layouts.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.layout === layout));
  }
  for (const [i, place] of packLayout(cards.length, layout).entries()) {
    const style = cards[i].style;
    style.setProperty("--x", `${place.x * 100}%`);
    // A vertical percentage uses the card's height, but both offsets are in card widths.
    style.setProperty("--y", `calc(${place.y} * var(--card))`);
    style.setProperty("--angle", `${place.rotate}deg`);
  }
}

function selectCard(index) {
  if (index === selected) return;
  removeLive?.();
  if (selected >= 0) {
    cards[selected].removeAttribute("aria-current");
    cards[selected].tabIndex = -1;
  }
  selected = index;
  const card = cards[selected];
  card.setAttribute("aria-current", "true");
  card.tabIndex = 0;
  removeLive = live.add(card, rocket(models[index % models.length][1]), { still: card.querySelector("img") });
  previous.disabled = index === 0;
  next.disabled = index === cards.length - 1;
  showStatus();
}

function focusCard(index) {
  if (selected < 0 || index < 0 || index >= cards.length) return;
  selectCard(index);
  const card = cards[index];
  card.focus({ preventScroll: true });
  // A pointer press can focus the card before the live view is attached.
  if (live.focused !== card) void live.focus(card);
}

function finish() {
  if (selected >= 0) return;
  table.dataset.state = "open";
  table.setAttribute("aria-busy", "false");
  for (const card of cards) card.removeAttribute("aria-hidden");
  selectCard(cards.length - 1);
}

function openPack() {
  removeLive?.();
  removeLive = undefined;
  selected = -1;
  previous.disabled = true;
  next.disabled = true;
  source.href = pack.source;
  table.dataset.wrapper = pack.id;
  table.dataset.state = "opening";
  table.setAttribute("aria-busy", "true");
  cards = Array.from({ length: pack.count }, (_, i) => {
    const [, file] = models[i % models.length];
    const card = document.createElement("fuda-card");
    card.setAttribute("number", String(i + 1).padStart(2, "0"));
    card.setAttribute("material", stock.id);
    card.setAttribute("variant", pack.id === "foil" ? "cosmic" : "sport");
    card.setAttribute("finish", pack.id === "wax" ? "matte" : "foil");
    card.setAttribute("aria-hidden", "true");
    card.tabIndex = -1;
    card.style.setProperty("--order", i);
    const img = document.createElement("img");
    img.src = picture(file);
    card.append(img);
    return card;
  });
  arrange();
  describe();
  table.replaceChildren(wrapper.cloneNode(true), ...cards);
  if (motion.matches) finish();
}

function remember() {
  url.searchParams.set("pack", pack.id);
  url.searchParams.set("layout", layout);
  history.replaceState(history.state, "", url);
}

picker.addEventListener("change", () => {
  pack = packs.find(({ id }) => id === picker.value);
  remember();
  openPack();
});
layouts.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  layout = button.dataset.layout;
  remember();
  arrange();
});
reveal.addEventListener("click", () => {
  if (selected < 0) finish();
  else openPack();
});
table.addEventListener("animationend", (event) => {
  if (event.animationName === "deal" && event.target === cards.at(-1)) finish();
});
motion.addEventListener("change", () => {
  if (!motion.matches) return;
  live.blur();
  finish();
});
table.addEventListener("click", (event) => focusCard(cards.indexOf(event.target.closest("fuda-card"))));
previous.addEventListener("click", () => focusCard(selected - 1));
next.addEventListener("click", () => focusCard(selected + 1));
table.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  focusCard(selected + (event.key === "ArrowRight" ? 1 : -1));
});
new MutationObserver(describe).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
openPack();
