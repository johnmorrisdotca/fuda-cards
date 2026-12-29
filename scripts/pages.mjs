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
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeadHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";

import { WORDS } from "../demo/words.js";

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

const demos = [
  { href: "demo/collections-component.html", say: "toCollections" },
  { href: "demo/collections.html", say: "toViews" },
  { href: "demo/tcgdex.html", say: "toBinder" },
  { href: "demo/vintage.html", say: "toVintage" },
  { href: "demo/rolodex.html", say: "toRolodex" },
  { href: "demo/live-3d.html", say: "toLive" },
  { href: "demo/packs.html", say: "toPacks" },
  { href: "builder.html", say: "toBuilder" },
];
const docs = "docs/index.html";
const api = "api.html";

function links(page) {
  const prefix = page.here ? "" : "../";
  const links = [
    { href: docs, say: "pageDocs" },
    { href: api, say: "pageApi" },
  ];
  return links.map(({ href, say }) => ({ href: prefix + href, say }));
}

const rocket = {
  en: "The Falcon Heavy picture is based on a CC BY 4.0 model.",
  ja: "ファルコンヘビーの画像はCC BY 4.0のモデルをもとにしています。",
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
    descriptionJa: "カードの並べ方を10種類から選べます。JSONファイルも読み込めます。",
  },
  "collections-component": {
    what: "Collection viewer with profiles",
    ja: "プロフィール付きコレクションビューアー",
    description: "Browse sample collections, switch profiles, and save or load card lists.",
    descriptionJa: "見本のコレクションを見たり、カード一覧を保存したり読み込んだりできます。",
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
    description: "Browse and search the Pokémon Base Set cards in a binder.",
    descriptionJa: "ポケモンカード第1弾のカードを、バインダーで見たり探したりできます。",
    credits: {
      href: "https://tcgdex.dev/",
      en: "TCGdex supplies the card images and data.",
      ja: "カードの画像とデータはTCGdexが提供しています。",
    },
  },
  vintage: {
    what: "Vintage hockey and baseball cards",
    ja: "昔のホッケーと野球のカード",
    description: "Old hockey and baseball cards, free of copyright, from two public collections.",
    descriptionJa: "著作権の切れた、昔のホッケーと野球のカードを見られます。",
    credits: {
      en: "Public-domain card images from Wikimedia Commons and The Metropolitan Museum of Art.",
      ja: "カード画像はウィキメディア・コモンズとメトロポリタン美術館のパブリックドメイン資料です。",
    },
  },
  "live-3d": {
    dark: true,
    what: "Live 3D in cards",
    ja: "カードの中のライブ3D",
    description: "Focus a rocket card to see its model in live 3D. The others stay pictures.",
    descriptionJa: "選んだロケットのカードだけが3Dで動き、ほかは写真のままです。",
    credits: {
      en: "Rocket models and still images are from Uchusen Rockets.",
      ja: "ロケットの模型と静止画はUchusen Rocketsのものです。",
    },
  },
  packs: {
    what: "Card packs",
    ja: "カードのパック",
    description: "Choose a wrapper and watch the cards come out one by one. Pick a card to see it in 3D.",
    descriptionJa: "包みを選ぶと、カードが1枚ずつ出てきます。カードを選ぶと、3Dで見られます。",
    credits: {
      en: "The cards use rocket models and still images from Uchusen Rockets.",
      ja: "カードのロケットの模型と静止画はUchusen Rocketsのものです。",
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

const escapeHtml = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

export function renderPage(name, thumbnails = "") {
  const page = PAGES[name];
  if (page === undefined) throw new Error(`There is no page called ${name}`);
  const template = `demo/${page.template ?? name}.html`;
  const texts = {
    en: { name: "Fuda Cards", what: page.what, description: page.description },
    ja: { name: "Fuda Cards 札", what: page.ja, description: page.descriptionJa },
  };
  const theme = page.dark ? ' theme="dark"' : "";
  const credits = page.credits ?? rocket;
  const header = page.embed
    ? ""
    : familyHeader({ id: ID, links: links(page) }).replace(
        '<p data-say="pitch">',
        page.here === "toStudio"
          ? '<p data-say="pitch">'
          : `<p><a href="${page.here ? "" : "../"}index.html" data-say="toStudio"></a> · <span data-text-en="${escapeHtml(page.what)}" data-text-ja="${escapeHtml(page.ja)}">${escapeHtml(page.what)}</span></p><p data-say="pitch">`,
      );
  const footer = page.embed
    ? ""
    : familyFooter({
        id: ID,
        credits: credits.en,
        creditsJa: credits.ja,
        creditsHref: credits.href ?? NOTICE,
      });
  const words = {
    en: { ...WORDS.en, pitch: page.description },
    ja: { ...WORDS.ja, pitch: page.descriptionJa },
  };
  const frameLanguage =
    page.here || page.embed
      ? ""
      : `<script>${FAMILY_SCRIPT}</script><script>familyLanguage({id:${JSON.stringify(ID)},words:${JSON.stringify(words)}})</script>`;
  const head = (html) =>
    html.replace(
      "<title>",
      `<title data-text-en="${escapeHtml(pageTitle(texts.en))}" data-text-ja="${escapeHtml(pageTitle(texts.ja, "ja"))}">`,
    );
  const parts = {
    "family:head": head(familyHead({ id: ID, title: pageTitle(texts.en), description: page.description })),
    "family:icon": `<link rel="icon" href="${ICON}" />${thumbnails === "" ? "" : `\n    ${thumbnails}`}`,
    "family:importmap": `<script type="importmap">${IMPORT_MAP}</script>`,
    "family:header": header,
    "family:demos": demos
      .map(({ href, say }) => `<a class="fam-chip" href="${href}" data-say="${say}"></a>`)
      .join("\n"),
    "family:unreviewed": familyUnreviewed({ id: ID }),
    "family:footer": footer,
    "family:script": `<script>${FAMILY_SCRIPT}</script>`,
    "frame:head": page.embed
      ? pageHeadHtml(texts)
      : `${head(pageHeadHtml(texts))}<link rel="stylesheet" href="../family.css"><style>:root{--intro-room-wide:10.8rem}@media(max-width:699px){:root{--intro-room:10.7rem}header .intro .name,header .intro [data-say="pitch"]{display:none}}</style>`,
    "frame:header": header,
    "frame:credits": page.embed
      ? pageCreditsHtml(page.credits, { href: NOTICE, embed: true }).replace(
          "<kazoku-page-credits",
          `<kazoku-page-credits${theme}`,
        )
      : footer,
    "frame:script": `${frameLanguage}<script type="module" src="${page.here ? "./" : "../"}kazoku-parts.js"></script>`,
  };
  const html = readFileSync(join(root, template), "utf8").replace(
    /<!--\s*((?:family|frame):[A-Za-z]+)\s*-->/g,
    (_match, key) => {
      if (key === "family:tabs") return _match;
      if (!(key in parts)) throw new Error(`${template} asks for ${key}, which scripts/pages.mjs does not know`);
      return parts[key];
    },
  );
  if (page.embed) return html;
  const withDocs = html.replace(
    "</body>",
    `<script>
    const setDocsLanguage = () => {
      for (const link of document.querySelectorAll('header [data-say="pageDocs"]')) {
        link.href = "${page.here ? "" : "../"}docs/" + (document.documentElement.lang === "ja" ? "ja/" : "") + "index.html";
      }
    };
    setDocsLanguage();
    new MutationObserver(setDocsLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    </script></body>`,
  );
  return name === "index" ? withFamilyTabs(withDocs, { id: ID, docs, api }) : withDocs;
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
