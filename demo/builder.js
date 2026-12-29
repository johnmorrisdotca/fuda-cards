// The Builder: choose how a card or a collection looks, see it live, and copy the code for a page. The settings are the ones in options.js; the code comes from the family's
// embed builder (formats, defaults left out, the address of a setup), and the controls are the Studio's own tabs. The setup is in the address after the #, so a link opens the same one.
import "../dist/element-define.js";
import { VERSION } from "../dist/index.js";
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { mountControls } from "./controls.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";
import { GROUPS, LEFT_OUT, OPTIONS } from "./options.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const FORMATS = ["element", "iframe", "module", "react", "vue", "svelte", "angular", "url"];

const api = familyEmbedBuilder({
  id: "fuda-cards",
  packageName: "@johnmorrisdotca/fuda-cards",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/fuda-cards/",
  title: "Fuda Cards",
  titleJa: "札のカード",
  options: OPTIONS,
  groups: GROUPS,
  leftOut: LEFT_OUT,
  component: "FudaCard",
  selector: "app-fuda-card",
  code: ({ format, cdn, tagOf, spec, attrs }) => {
    if (format === "element") return `<script type="module" src="${cdn}/+esm"></script>\n${tagOf(spec, attrs)}`;
  },
  makers: {
    card: {
      names: "card",
      element: "card",
      tag: "fuda-card",
      embed: "demo/embed.html",
      prefix: "fuda-",
      description: "makerCardSays",
      formats: FORMATS,
      width: 340,
      height: 480,
    },
    collection: {
      names: "collection",
      element: "collection",
      tag: "fuda-collection",
      embed: "demo/embed-collection.html",
      prefix: "fuda-",
      description: "makerCollectionSays",
      formats: FORMATS,
      width: 640,
      height: 760,
    },
  },
});

/** What a card starts with, so that the first code and preview are a card and not an empty frame. */
const INITIAL = {
  card: {
    title: "Falcon Heavy",
    category: "ROCKET",
    subtitle: "Centre core + 2 side boosters",
    description: "Height: 70 m · Width: 12.2 m · 27 Merlin 1D engines on three cores.",
    motion: "pan",
  },
  collection: { view: "deck" },
};

const hues = [0, 35, 60, 120, 170, 200, 240, 280, 320, 15, 90, 260];
const picture = (n) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 245 337" width="245" height="337"><rect width="245" height="337" rx="12" fill="hsl(${hues[n % 12]} 60% 30%)"/><rect x="12" y="12" width="221" height="313" rx="8" fill="none" stroke="hsl(${hues[n % 12]} 60% 70%)" stroke-width="3"/><text x="122" y="190" font-family="Georgia,serif" font-size="64" text-anchor="middle" fill="white">${n + 1}</text></svg>`)}`;
const SAMPLE = Array.from({ length: 18 }, (_, i) => ({ id: `c${i + 1}`, name: `Card ${i + 1}`, image: picture(i) }));

const state = api.restoreState(location.hash, INITIAL);
let { maker } = state;
const { settings } = state;
const requestedFormat = new URLSearchParams(location.hash.slice(1)).get("show");
const panel = $("bld-embed");
panel.kinds = FORMATS;
panel.kind = FORMATS.includes(requestedFormat) ? requestedFormat : FORMATS[0];

const page = globalThis.familyLanguage({ id: "fuda-cards", words: WORDS, onChange: () => draw() });
const say = (key, values = {}) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    WORDS[page.lang][key] ?? FAMILY_EMBED_BUILDER_WORDS[page.lang][key] ?? key,
  );

let preview = null;
let previewKey = "";
function drawPreview() {
  const live = api.liveFor(maker, OPTIONS, settings);
  const key = JSON.stringify([maker, live.attrs]);
  if (key === previewKey) return;
  previewKey = key;
  preview?.remove();
  const stage = $("bld-stage");
  const element = document.createElement(maker === "card" ? "fuda-card" : "fuda-collection");
  for (const [name, value] of live.attrs) element.setAttribute(name, value);
  if (maker === "card") {
    const art = document.createElement("img");
    art.alt = "";
    art.src = "assets/falcon-heavy-preview.jpg";
    element.append(art);
  } else element.cards = SAMPLE;
  stage.replaceChildren(element);
  preview = element;
}

panel.generate = ({ kind }) => api.codeFor(maker, kind, OPTIONS, settings) ?? "";
panel.note = () => say("codeText");
panel.credits = () => [
  say("previewCredits"),
  { text: say("creditsLink"), href: "https://github.com/johnmorrisdotca/fuda-cards/blob/main/NOTICE.md" },
];
panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "kind") keepAddress();
});

function drawCode() {
  if (panel.lang !== page.lang) {
    panel.lang = page.lang;
    panel.labels = Object.fromEntries(FORMATS.map((format) => [format, api.formats[format].label[page.lang]]));
    panel.docsHref = page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html";
  }
  panel.openHref = api.embedAddress(OPTIONS, settings, maker);
  panel.update();
}

function keepAddress() {
  history.replaceState(null, "", `#${api.toAddress(maker, OPTIONS, settings)}&show=${panel.kind}`);
}

let typing = 0;
function changed() {
  clearTimeout(typing);
  typing = 0;
  drawPreview();
  drawCode();
  keepAddress();
}

panel.addEventListener(
  "click",
  () => {
    if (typing) changed();
  },
  true,
);

const controls = mountControls({
  into: $("controls"),
  maker: () => maker,
  settings,
  lang: () => page.lang,
  say,
  onChange: () => {
    clearTimeout(typing);
    typing = setTimeout(changed, 120);
  },
});

function draw() {
  for (const button of $("bld-makers").children)
    button.setAttribute("aria-pressed", String(button.dataset.maker === maker));
  $("bld-maker-says").textContent = say(api.makers[maker].description);
  controls.draw();
  previewKey = "";
  changed();
}

for (const button of $("bld-makers").children) {
  button.addEventListener("click", () => {
    maker = button.dataset.maker;
    for (const id of Object.keys(settings)) delete settings[id];
    Object.assign(settings, INITIAL[maker]);
    draw();
  });
}
$("bld-reset").addEventListener("click", () => {
  for (const id of Object.keys(settings)) delete settings[id];
  Object.assign(settings, INITIAL[maker]);
  draw();
});

const copy = async (text, into, word) => {
  try {
    await navigator.clipboard.writeText(text);
    into.textContent = say(word);
  } catch {
    into.textContent = "";
  }
};
$("bld-link").addEventListener("click", () => {
  keepAddress();
  void copy(location.href, $("bld-copied"), "linkCopied");
});

// Every attribute the elements watch has a setting here or a reason it has none.
api.validateCoverage({
  card: customElements.get("fuda-card").observedAttributes,
  collection: customElements.get("fuda-collection").observedAttributes,
});
draw();
document.documentElement.dataset.ready = "true";
