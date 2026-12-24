// Build the demo pages at their public addresses, with the shared frame and their own page descriptions, credits and controls.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FAMILY_PARTS, familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml, pageHeadHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const ID = "fuda-cards";
const NOTICE = "https://github.com/johnmorrisdotca/fuda-cards/blob/main/NOTICE.md";

/** The mark in the tab: a card on a stack. */
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='24' y='16' width='56' height='72' rx='9' fill='%23ab742c'/%3E%3Crect x='18' y='10' width='56' height='72' rx='9' fill='%23fbdf87' stroke='%239c702d' stroke-width='4'/%3E%3Crect x='28' y='22' width='36' height='28' rx='3' fill='%23273c4c'/%3E%3C/svg%3E";

const KAZOKU = "./node_modules/@johnmorrisdotca/kazoku-ui/dist";
/** The kazoku-ui parts the pages use, found by the bare names the scripts import them by. */
const IMPORT_MAP = JSON.stringify({
  imports: {
    "@johnmorrisdotca/kazoku-ui/view-controls/define": `${KAZOKU}/view-controls/define.js`,
    "@johnmorrisdotca/kazoku-ui/embed-panel/define": `${KAZOKU}/embed-panel/define.js`,
  },
});

const links = (here) =>
  [
    { href: "./", say: "toStudio" },
    { href: "builder.html", say: "toBuilder" },
    { href: "demo/collections-component.html", say: "toCollections" },
    { href: "demo/tcgdex.html", say: "toBinder" },
    { href: "demo/vintage.html", say: "toVintage" },
    { href: "demo/live-3d.html", say: "toLive" },
    { href: "docs/index.html", say: "pageDocs" },
    { href: "api.html", say: "pageApi" },
  ].filter((link) => link.say !== here);

const rocket = {
  en: "The Starship picture is based on a CC BY 4.0 model.",
  ja: "スターシップの画像はCC BY 4.0のモデルをもとにしています。",
};
const PAGES = {
  index: {
    what: "Card Studio",
    ja: "カードスタジオ",
    description: "Turn, tip and zoom a collectible card, and change its artwork, material, finish, stack and wear.",
    descriptionJa: "コレクション用のカードを回転、傾斜、拡大し、絵柄、素材、仕上げ、枚数、傷みを変えられます。",
    credits: rocket,
    here: "toStudio",
  },
  builder: {
    what: "Builder",
    ja: "ビルダー",
    description: "Choose how a card or a collection looks, see it live, and copy the code for your page.",
    descriptionJa: "カードやコレクションの見た目を選び、プレビューを見ながら自分のページに貼るコードをコピーできます。",
    here: "toBuilder",
  },
  collections: {
    dark: true,
    what: "Collection views",
    ja: "コレクションの表示",
    description: "Try ten ways to display a card collection, or load cards from a JSON file.",
    descriptionJa: "カードコレクションの10種類の表示を試したり、JSONファイルからカードを読み込んだりできます。",
  },
  "collections-component": {
    what: "Collection viewer with profiles",
    ja: "プロフィール付きコレクションビューアー",
    description: "Browse sample collections, switch demo profiles, and import, save or export card lists.",
    descriptionJa:
      "見本のコレクションを見たり、デモのプロフィールを切り替えたり、カード一覧を読み込み、保存、書き出しできます。",
    credits: {
      en: "The collector profiles and their collections are examples.",
      ja: "コレクターのプロフィールとコレクションは見本です。",
    },
  },
  rolodex: {
    dark: true,
    what: "Rolodex card display",
    ja: "回転式カード表示",
    description: "Browse a rotating set of cards and bring the selected card to the front.",
    descriptionJa: "カードを回して、選んだカードを手前に表示できます。",
    credits: {
      en: "The Pokémon card images belong to their rights holders.",
      ja: "ポケモンカードの画像の権利はそれぞれの権利者に帰属します。",
    },
  },
  tcgdex: {
    dark: true,
    what: "Pokémon Base Set binder",
    ja: "ポケモンカード第1弾のバインダー",
    description: "Browse and search Pokémon Base Set cards in a binder, using images and data supplied by TCGdex.",
    descriptionJa: "TCGdexの画像とデータを使い、ポケモンカード第1弾のカードをバインダーで見たり検索したりできます。",
    credits: {
      en: [{ text: "TCGdex", href: "https://tcgdex.dev/" }, " supplies the card images and data."],
      ja: ["カードの画像とデータは", { text: "TCGdex", href: "https://tcgdex.dev/" }, "が提供しています。"],
    },
  },
  vintage: {
    what: "Vintage hockey and baseball cards",
    ja: "昔のホッケーと野球のカード",
    description:
      "View public-domain hockey and baseball cards from Wikimedia Commons and The Metropolitan Museum of Art.",
    descriptionJa:
      "ウィキメディア・コモンズとメトロポリタン美術館が公開するパブリックドメインのホッケーと野球のカードを見られます。",
    credits: {
      en: "Public-domain card images from Wikimedia Commons and The Metropolitan Museum of Art.",
      ja: "カード画像はウィキメディア・コモンズとメトロポリタン美術館のパブリックドメイン資料です。",
    },
  },
  "live-3d": {
    dark: true,
    what: "Live 3D in cards",
    ja: "カードの中のライブ3D",
    description: "Focus a rocket card to see its model in live 3D while the other cards show still images.",
    descriptionJa: "ロケットのカードにフォーカスすると、その模型を3Dで表示します。他のカードは静止画のままです。",
    credits: {
      en: "Rocket models and still images are from Uchusen Rockets.",
      ja: "ロケットの模型と静止画はUchusen Rocketsのものです。",
    },
  },
  embed: {
    embed: true,
    what: "Embedded card",
    ja: "埋め込みカード",
    description: "Show a single collectible card with the appearance and picture set in its address.",
    descriptionJa: "アドレスで指定した見た目と画像で、コレクション用のカードを1枚表示します。",
  },
  "embed-collection": {
    template: "collection-embed",
    embed: true,
    what: "Embedded collection",
    ja: "埋め込みコレクション",
    description: "Show a collection with sample cards or a JSON card list from its address.",
    descriptionJa: "見本のカード、またはアドレスで指定したJSONのカード一覧を表示します。",
  },
};

/** URL paths for the built site and the test server. Keep the existing collection embed URL. */
export const PAGE_ADDRESSES = Object.fromEntries(
  Object.entries(PAGES).map(([name, page]) => [`/${page.here ? "" : "demo/"}${name}.html`, name]),
);

/** The header's own height until its script defines it, so the page below does not move when it arrives. */
const FRAME_HEADER_ROOM =
  "<style>kazoku-page-header:where(:not(:defined)){display:flex;flex-wrap:wrap;align-items:center;gap:2px 16px;min-height:48px;overflow:hidden}kazoku-page-header:where(:not(:defined)) p{margin:0}kazoku-page-header:where(:not(:defined)) p:first-child{flex:1 1 20rem}@media (max-width:640px){kazoku-page-header:where(:not(:defined)){min-height:72px}kazoku-page-header:where(:not(:defined)) p:first-child{flex-basis:100%}}</style>";

export function renderPage(name, thumbnails = "") {
  const page = PAGES[name];
  if (page === undefined) throw new Error(`There is no page called ${name}`);
  const template = `demo/${page.template ?? name}.html`;
  const texts = {
    en: { name: "Fuda Cards", what: page.what, description: page.description },
    ja: { name: "Fuda Cards 札", what: page.ja, description: page.descriptionJa },
  };
  const home = page.here ? "./" : "../index.html";
  const theme = page.dark ? ' theme="dark"' : "";
  const frameLanguage = page.here
    ? ""
    : `<script>
      const frameLanguage = new URLSearchParams(location.search).get("lang");
      if (frameLanguage === "ja" || frameLanguage === "en") {
        for (const part of document.querySelectorAll("kazoku-page-header, kazoku-page-credits")) part.lang = frameLanguage;
      }
    </script>`;
  const parts = {
    "family:head": familyHead({ id: ID, title: pageTitle(texts.en), description: page.description }),
    "family:icon": `<link rel="icon" href="${ICON}" />${thumbnails === "" ? "" : `\n    ${thumbnails}`}`,
    "family:importmap": `<script type="importmap">${IMPORT_MAP}</script>`,
    "family:header": familyHeader({ id: ID, links: links(page.here) }),
    "family:unreviewed": familyUnreviewed({ id: ID }),
    "family:footer": familyFooter({ id: ID }),
    "family:script": `<script>${FAMILY_SCRIPT}</script>`,
    "frame:head": pageHeadHtml(texts),
    "frame:header":
      FRAME_HEADER_ROOM +
      pageHeaderHtml(texts, { home, meta: true }).replace("<kazoku-page-header", `<kazoku-page-header${theme}`),
    "frame:credits": pageCreditsHtml(page.credits, { href: NOTICE, embed: page.embed }).replace(
      "<kazoku-page-credits",
      `<kazoku-page-credits${theme}`,
    ),
    "frame:script": `${frameLanguage}<script type="module" src="${page.here ? "./" : "../"}kazoku-parts.js"></script>`,
  };
  return readFileSync(join(root, template), "utf8").replace(
    /<!--\s*((?:family|frame):[A-Za-z]+)\s*-->/g,
    (_match, key) => {
      if (!(key in parts)) throw new Error(`${template} asks for ${key}, which scripts/pages.mjs does not know`);
      return parts[key];
    },
  );
}

/** The family's embed builder, which the template keeps as a function, written as a module a page can import (demo/family-embed-builder.js). */
export function embedBuilderModule() {
  return `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`;
}

/** The files the site has that are not in the repository as they are: the address and what is sent. */
export const MADE_FILES = {
  "/demo/family-embed-builder.js": embedBuilderModule,
  "/family.css": () => readFileSync(familyCssPath()),
  "/kazoku-parts.js": () => FAMILY_PARTS.map((part) => `import "${KAZOKU}/${part}/define.js";`).join("\n"),
};
