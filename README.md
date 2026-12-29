<p align="center"><a href="https://johnmorrisdotca.github.io/fuda-cards/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/thumbnail.png" alt="Fuda Cards: three collectible cards, classic gold, silver sport and cosmic violet, framing the same rocket picture." width="1200"></picture></a></p>

<h1 align="center">Fuda Cards <sub>札</sub> — collectible card frames for the web</h1>

<p align="center"><strong>Cards with a true thickness, a stack, a worn corner and a binder to put them in, as two web components.</strong><br>
`&lt;fuda-card&gt;` frames a picture or a live 3D viewer; `&lt;fuda-collection&gt;` shows a whole collection in ten displays. Plain HTML, React, Vue, Svelte and Angular. No framework and no 3D engine required.</p>

<p align="center"><strong>実物と同じ比率の厚み、カードの山、使い込んだ角、カードをしまうバインダーを、2つのWebコンポーネントで再現します。</strong><br>
<code>&lt;fuda-card&gt;</code>は画像やライブ3Dビューアーを枠に収め、<code>&lt;fuda-collection&gt;</code>はコレクション全体を10種類の表示で見せます。ふつうのHTML、React、Vue、Svelte、Angularで使えます。フレームワークも3Dエンジンも要りません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/fuda-cards/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/johnmorrisdotca/fuda-cards/actions/workflows/pages.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/fuda-cards"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/fuda-cards?color=8a5a14"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <img alt="One dependency" src="https://img.shields.io/badge/dependencies-1-8a5a14">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/fuda-cards/"><strong>Open the Card Studio →</strong></a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/getting-started.md">Getting started</a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/API.md">API reference</a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides">All guides</a></p>

<p align="center"><a href="https://johnmorrisdotca.github.io/fuda-cards/"><strong>カードスタジオを開く →</strong></a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/getting-started.md">はじめに</a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/API.md">APIリファレンス</a> · <a href="https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides">すべてのガイド</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/studio-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/studio-desk-light.webp" alt="The Card Studio on a desk: a gold Starship Block 3 card in a stage with the view controls under it and the card options on the right.">
</picture>
<br><em>The Card Studio on a desk.</em>
<br><em>デスクトップのカードスタジオです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/studio-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/studio-phone-light.webp" alt="The Card Studio on a phone: the card above its view controls.">
</picture>
<br><em>The same on a phone, in the device's light or dark.</em>
<br><em>スマートフォンでも同じ画面を使え、端末のライトまたはダークの設定に従います。</em>
</td>
</tr>
</table>

Fuda Cards is for a page that wants to show things people collect: trading cards, vintage cards, consoles, rockets. A card is a frame around a picture you supply, or around a live 3D viewer, drawn with a thickness to scale, an edge, a back, and wear if you want it. A collection is a shelf of them in a binder, a fan, a deck, a wall. The picture is always yours: Fuda stores nothing, hosts nothing and asks for no account.

Fuda Cardsは、トレーディングカード、ヴィンテージカード、ゲーム機、ロケットなど、集めたものを見せるページに使えます。カードは、用意した画像やライブ3Dビューアーを囲む枠です。実寸の比率に合わせた厚み、縁、裏面があり、必要なら傷みも描けます。コレクションはそのカードを並べる棚で、バインダー、扇、デッキ、壁の形で見せられます。画像は常に利用者のものです。Fudaは何も保存も配信もせず、アカウントも求めません。

This is an early package: classic, sport and cosmic are exploratory CSS designs, not yet historically researched recreations or photorealistic materials. The demos use a still from Uchusen Rockets; [assets/README.md](assets/README.md) has its model credit.

開発初期のパッケージです。classic、sport、cosmicはCSSで試作したデザインで、史料に基づく再現や、写真のようにリアルな素材の表現にはまだ至っていません。デモにはUchusen Rocketsの静止画を使っています。モデルのクレジットは[assets/README.md](assets/README.md)にあります。

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/fuda-cards
```

```html
<script type="module">
  import '@johnmorrisdotca/fuda-cards/element';
</script>
<fuda-card title="Explorer One" category="ROCKET" variant="cosmic" finish="foil" description="A new explorer.">
  <img src="rocket.jpg" alt="Explorer One rocket">
</fuda-card>
```

And the tables behind it, in script, with no page at all:

元になるデータ表は、ページを用意せずにスクリプトから使えます。

```ts
import { cardMaterial, DEFAULT_CARD_THICKNESS_MM, stackHeightMm, wearPresets } from '@johnmorrisdotca/fuda-cards';

const stock = cardMaterial('paper-310-black-core');
console.log(stock?.name, stock?.thicknessMm);
console.log(stackHeightMm(52, stock?.thicknessMm ?? DEFAULT_CARD_THICKNESS_MM));
console.log(wearPresets.map((preset) => preset.id).join(' '));
// Playing-card stock, black core, 310 gsm (13 pt) 0.325
// 16.9
// perfect mint near-mint lightly-played moderately-played heavily-played damaged
```

## Who it is for / こんな方に

- A site that sells, catalogues or shows off cards, and wants a card that looks like one: thickness, edge, back, wear.
  <br>カードを販売したり、一覧にまとめたり、展示したりするサイトで、厚み、縁、裏面、傷みのある、実物らしいカードを見せたい方に向いています。
- A project with a 3D viewer (a rocket, a device) that wants it to sit in a card, turning only when the card is in focus.
  <br>ロケットや機器の3Dビューアーをカードに収め、フォーカスされたカードだけを回したいプロジェクトで使えます。
- A collector who wants a binder, a deck on a table or a fan of cards for their own pictures.
  <br>自分の画像をバインダーに並べたり、テーブルにデッキとして置いたり、カードを扇状に広げたりしたいコレクターに向いています。
- Anyone who needs it in a framework: it is a standard custom element, so React, Vue, Svelte, Angular and plain HTML all work.
  <br>フレームワークで使いたい方にも向いています。標準のカスタム要素なので、React、Vue、Svelte、Angularでも、ふつうのHTMLでも動きます。

## Features / 主な機能

- **A true-scale card.** Thickness in millimetres at the 63 mm card size, a drawn edge, a back, a foil or matte finish, three frame variants.
  <br>**実寸の比率で描くカード。** 幅63 mmのカードを基準に厚みをミリメートルで指定できます。縁と裏面があり、箔かマットの仕上げと、3種類の枠から選べます。
- **Sourced materials.** Seventeen materials with cited thicknesses, including paper stocks, plastics and metals.
  <br>**出典のある素材。** カード用紙、プラスチック、金属など、厚みの出典を示した17種類の素材があります。
- **Stacks.** One card to a thousand, as high as the count times the thickness, a seeded messiness.
  <br>**カードの山。** 1〜1000枚を、枚数に1枚の厚みをかけた高さで重ねられます。乱れ方はシードで決まります。
- **Wear.** Six grading presets, a seed, and one dial for corners, edges, surface and creases.
  <br>**傷み。** 状態に応じた6つのプリセットとシードがあり、角、縁、表面、折れ筋を1つのつまみで調整できます。
- **Motion.** A pan over a tall picture, autoplay on the card in focus, a spin about the centre or a corner.
  <br>**動き。** 縦長の画像をパンしたり、フォーカスしたカードを自動再生したり、カードの中央や角を軸に回したりできます。
- **Piles.** Fan open, take a card off, land it face up or turned over.
  <br>**カードの山の操作。** 扇状に開き、カードを取り出して、表向きか裏向きに置けます。
- **Ten displays** for a collection, a ring or zip binder that turns real pages among them.
  <br>コレクションには**10種類の表示**があり、実物のようにページをめくれるリング式やファスナー付きのバインダーもあります。
- **Live 3D on one WebGL context.** One card at a time turns; the rest are pictures.
  <br>**1つのWebGLコンテキストでライブ3D。** 一度に1枚だけが回り、ほかのカードは静止画になります。
- **Zoom, Fit and move** in every display, with the address kept in the link.
  <br>どの表示でも**ズーム、全体表示、移動**が使え、表示の状態はリンクのアドレスに残ります。
- **Light and dark,** keyboard, touch and reduced motion built in.
  <br>**ライトとダーク**、キーボード、タッチ、動きの軽減に対応しています。

## Install / インストール

```sh
npm install @johnmorrisdotca/fuda-cards
```

Requires Node 22 or later for the tooling; the elements run in any current browser. `@johnmorrisdotca/kazoku-ui` comes with it (it draws the zoom bar). `three` is an optional peer dependency, needed only for live 3D. The package is ES modules with TypeScript declarations in `dist/`.

開発用のコマンドにはNode 22以降が必要です。要素は現在のどのブラウザーでも動きます。ズームバーを描く`@johnmorrisdotca/kazoku-ui`も一緒に入ります。`three`は任意のピア依存で、ライブ3Dにだけ必要です。パッケージはESモジュールで、`dist/`にTypeScriptの型宣言が入っています。

## Use it in your project / プロジェクトで使う

In a bundler, import the element once before rendering it. Anywhere that runs in the browser will do.

バンドラーを使うときは、要素を表示する前に一度インポートします。ブラウザーで実行される場所ならどこでも構いません。

```ts no-run
import '@johnmorrisdotca/fuda-cards/element';
import '@johnmorrisdotca/fuda-cards/collection-element';
import type { CardOptions } from '@johnmorrisdotca/fuda-cards';

const options: CardOptions = { title: 'Thick card', thickness: 1.5, wear: 'near-mint' };
const card = document.createElement('fuda-card');
card.setAttribute('title', options.title ?? '');
card.setAttribute('thickness', String(options.thickness));
document.body.append(card);
```

The main entry, `@johnmorrisdotca/fuda-cards`, exports only the options types and the tables (variants, finishes, materials, stack presets, wear presets and their maths) and registers nothing, so it is safe on a server. Frameworks may need a custom-element setting (Angular's `CUSTOM_ELEMENTS_SCHEMA`, Vue's `isCustomElement`): see [Frameworks](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/frameworks.md).

`@johnmorrisdotca/fuda-cards`のメインエントリーは、設定の型と、枠の種類、仕上げ、素材、山と傷みのプリセットの表や計算処理だけを公開します。要素を登録しないので、サーバーでも使えます。フレームワークによっては、Angularの`CUSTOM_ELEMENTS_SCHEMA`やVueの`isCustomElement`など、カスタム要素の設定が必要です。[フレームワーク](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/frameworks.md)を参照してください。

## Use it anywhere / バンドラーなしで使う

With no bundler, serve the package's `dist` folder and point a module script at it:

バンドラーがなければ、パッケージの`dist`フォルダーを配信し、モジュールスクリプトから読み込みます。

```html
<script type="importmap">
{ "imports": { "@johnmorrisdotca/fuda-cards/element": "/node_modules/@johnmorrisdotca/fuda-cards/dist/element.js" } }
</script>
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Anywhere"></fuda-card>
```

`<fuda-collection>` imports kazoku-ui's zoom bar, so it also needs `@johnmorrisdotca/kazoku-ui/view-controls/define` in the import map; the [HTML and CDN guide](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/html-and-cdn.md) has the whole map.

`<fuda-collection>`はkazoku-uiのズームバーをインポートするので、インポートマップに`@johnmorrisdotca/kazoku-ui/view-controls/define`も必要です。マップの全体は[HTMLとCDNのガイド](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/html-and-cdn.md)にあります。

## Examples / 使用例

A card with a back and a thick edge, a deck, a worn card, a collection. Each of these is run in a browser by `pnpm test:readme`.

裏面と厚い縁のあるカード、デッキ、使い込んだカード、コレクションの例です。`pnpm test:readme`で、これらをそれぞれブラウザーで実行します。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Thick card" thickness="1.5"></fuda-card>
<fuda-card title="Deck" material="paper-310-black-core" stack="52" stack-messiness="0.3" stack-seed="7"></fuda-card>
<fuda-card title="Rookie" wear="moderately-played" wear-seed="7"></fuda-card>
```

```html
<fuda-collection view="deck"></fuda-collection>
<script type="module">
  import '@johnmorrisdotca/fuda-cards/collection-element';
  document.querySelector('fuda-collection').cards = [
    { id: 'one', name: 'My card', image: '/cards/front.jpg', backImage: '/cards/back.jpg' }
  ];
</script>
```

## The card / カード

`<fuda-card>` has the attributes `title`, `category`, `subtitle`, `description`, `number`, `rarity`, `variant` (`classic`, `sport`, `cosmic`), `finish` (`foil`, `matte`), `thickness` (millimetres, default `0.325`), `material`, `stack`, `wear` and `flipped` (boolean). Set the element's width to scale it; it keeps the 2.5 by 3.5 proportion of a real card. The default slot accepts HTML, including an existing interactive 3D viewer: its owner handles rotation, zoom and model loading, and the card has no drag-to-flip handler. Control the reverse by adding or removing `flipped`.

`<fuda-card>`には、`title`、`category`、`subtitle`、`description`、`number`、`rarity`、`variant`（`classic`、`sport`、`cosmic`）、`finish`（`foil`、`matte`）、`thickness`（ミリメートル、初期値は`0.325`）、`material`、`stack`、`wear`、`flipped`（真偽値）の属性があります。要素の幅を変えると、実物のカードと同じ2.5対3.5の比率のまま拡大・縮小します。デフォルトのスロットにはHTMLを入れられ、既存の操作可能な3Dビューアーも使えます。回転やズーム、モデルの読み込みはビューアー側が担い、カードにはドラッグで裏返す処理がありません。裏面を見せるには`flipped`を付け、表面に戻すには外します。

```ts
import { cardFinishes, cardVariants } from '@johnmorrisdotca/fuda-cards';

console.log(cardVariants.join(' '), cardFinishes.join(' '));
// classic sport cosmic foil matte
```

Every attribute, property and CSS variable is in [The card element](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/card-element.md).

すべての属性、プロパティ、CSS変数は[カード要素](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/card-element.md)にあります。

## No flash before the card is ready / カードが現れる前のちらつきを防ぐ

A card never shows the art it is about to frame. Until the script has defined `<fuda-card>`, a browser draws your `<img>` at its natural size, so the whole picture flashes before it moves into the frame. Put this one line in the `<head>`, before the script and your own styles, and the card stays invisible while its box is already reserved at the card's size (nothing moves when it appears):

カードは、枠に収める前の画像を表示しません。スクリプトが`<fuda-card>`を定義するまで、ブラウザーは`<img>`を元の大きさで描くため、画像全体が枠に入る前に一瞬見えます。次の1行を`<head>`に置き、スクリプトや自分のスタイルより先に読み込ませてください。カードを隠したままカードの大きさの表示領域を確保するので、表示されたときにレイアウトが動きません。

```html no-check
<style>fuda-card:where(:not(:defined)){display:inline-block;width:300px;aspect-ratio:2.5/3.5;overflow:hidden;visibility:hidden}fuda-collection:where(:not(:defined)){display:block;min-height:calc(var(--fuda-stage-height,clamp(300px,calc(100svh - 440px),620px)) + 380px)}</style>
```

It keeps `<fuda-card>` (300 px wide, 2.5:3.5, or whatever width your own rule gives it) and `<fuda-collection>` (the height of its view, `--fuda-stage-height`) in place. Once defined, the card also keeps the art invisible until the card has a size on screen and every slotted image has loaded, then fades it in (no fade with `prefers-reduced-motion`). Without the line the card still reveals the art only inside its frame after it is defined, but the browser may show the raw picture until your script runs. If scripts never run, the card stays blank; add `<noscript><style>fuda-card:not(:defined){visibility:visible}</style></noscript>` if you want the plain picture then.

この1行は、`<fuda-card>`（幅300 pxで比率は2.5対3.5、または自分のスタイルで指定した幅）と`<fuda-collection>`（表示の高さ`--fuda-stage-height`）の場所を確保します。定義された後も、カードが画面上で大きさを持ち、スロット内の画像がすべて読み込まれるまで画像を隠してから、徐々に表示します（`prefers-reduced-motion`ではすぐに表示します）。この1行がなくても、定義された後は画像が枠の中だけに現れます。ただし、スクリプトが動くまではブラウザーが元の画像を表示することがあります。スクリプトが動かなければカードは空白のままです。その場合も画像だけを表示したいときは、`<noscript><style>fuda-card:not(:defined){visibility:visible}</style></noscript>`を追加してください。

## Frameworks / フレームワーク

Set `cards` as a property in every framework, import the registration module only in the browser, and give your compiler the tag. React:

どのフレームワークでも、`cards`はプロパティとして設定し、登録用モジュールはブラウザーでだけインポートし、コンパイラーがタグを認識できるようにします。次はReactの例です。

```jsx
import { useEffect, useRef } from 'react';
import '@johnmorrisdotca/fuda-cards/collection-element';

export function Cards({ cards }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.cards = cards; }, [cards]);
  return <fuda-collection ref={ref} view="binder" />;
}
```

The framework guide covers Vue's `:cards.prop`, Svelte and Angular's `CUSTOM_ELEMENTS_SCHEMA`. The TypeScript guide covers server rendering. [Frameworks](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/frameworks.md) · [TypeScript and Node](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/typescript-and-node.md)

フレームワークのガイドは、Vueの`:cards.prop`、Svelte、Angularの`CUSTOM_ELEMENTS_SCHEMA`を扱います。TypeScriptのガイドではサーバーでのレンダリングを扱います。[フレームワーク](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/frameworks.md) · [TypeScriptとNode](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/typescript-and-node.md)

## Demos / デモ

[Open the Fuda Cards demos](https://johnmorrisdotca.github.io/fuda-cards/). The Card Studio, the collection views, the Pokémon binder, the vintage cards and the live 3D page are built together for GitHub Pages. Run `pnpm site` to build the static site in `site/`; serve that directory to review it. The Pages workflow runs the checks and deploys the site on pushes to `main`.

[Fuda Cardsのデモを開く](https://johnmorrisdotca.github.io/fuda-cards/)。カードスタジオ、コレクションの表示、ポケモンのバインダー、ヴィンテージカード、ライブ3Dのページは、GitHub Pages向けにまとめてビルドします。`pnpm site`を実行すると静的サイトが`site/`にできます。そのフォルダーを配信すると確認できます。`main`にプッシュすると、Pagesのワークフローがチェックを実行してサイトを公開します。

**Builder.** Choose a card or collection, preview it and copy HTML, iframe, ES module, React, Vue, Angular or Svelte code. The link preserves the settings. [Open the Builder](https://johnmorrisdotca.github.io/fuda-cards/builder.html)

**ビルダー。** カードかコレクションを選んでプレビューし、HTML、iframe、ESモジュール、React、Vue、Angular、Svelteのコードをコピーできます。リンクには設定が残ります。[ビルダーを開く](https://johnmorrisdotca.github.io/fuda-cards/builder.html)

**Pokémon binder.** `demo/tcgdex.html` browses the Pokémon Base Set as full-card images supplied by [TCGdex](https://tcgdex.dev/). Search by name or number, change pages and select a card to enlarge it. This standalone demo fetches public set data and remote images in the browser, so it needs an internet connection. No API key, personal collection storage, or image hosting by Fuda is involved. Card images and metadata are provided by TCGdex; consult provider terms before deploying a public demo.

**ポケモンのバインダー。** `demo/tcgdex.html`では、[TCGdex](https://tcgdex.dev/)が提供するカード全体の画像で、ポケモンのBase Setを見られます。名前や番号で探したり、ページをめくったり、カードを選んで拡大したりできます。このデモは単独で動き、ブラウザーで公開セットデータと外部の画像を取得するため、インターネット接続が必要です。APIキーは不要で、Fudaは個人のコレクションを保存せず、画像も配信しません。カードの画像とメタデータはTCGdexが提供しています。公開デモを配信する前に、提供元の利用条件を確認してください。

**Card packs.** Choose wax paper, silver film or foil. The pack opens on its own and deals the cards into a stack or fan. Skip the deal or play it again. Select a card or use the left and right arrow keys to move the live 3D view. The other cards show still pictures. [Open a pack](https://johnmorrisdotca.github.io/fuda-cards/demo/packs.html)

**カードのパック。** ろう紙、銀色のフィルム、アルミ箔から包みを選べます。パックが自動で開き、カードが1枚ずつ配られて、山や扇の形に並びます。途中でスキップしたり、もう一度開いたりできます。カードを選ぶか左右の矢印キーを押すと、3Dで表示するカードが変わります。ほかのカードは静止画です。[パックを開く](https://johnmorrisdotca.github.io/fuda-cards/demo/packs.html)

**Vintage cards.** `demo/vintage.html` shows real 1909 to 1911 hockey and baseball cards whose pictures are in the public domain (Wikimedia Commons and The Met's Open Access, each card's rights checked one by one), loaded from their sources and never shipped; [docs/card-images.md](docs/card-images.md) says what card-picture sources exist, their terms and what was not used.

**ヴィンテージカード。** `demo/vintage.html`では、1909〜1911年の実物のホッケーと野球のカードを見られます。画像はパブリックドメイン（Wikimedia CommonsとThe MetのOpen Accessで、各カードの権利を個別に確認済み）で、提供元から読み込みます。パッケージには同梱しません。[docs/card-images.md](docs/card-images.md)には、カード画像の入手先と利用条件、使わなかったものをまとめています。

**Demo collectors.** Alex has 25 Base Set cards, Sam has 10 and Riley has 5 consoles. The demo can import and export JSON and save or load named collections in the current browser's localStorage for each fictional profile. [Open the collection demo](https://johnmorrisdotca.github.io/fuda-cards/demo/collections-component.html)

**デモのコレクター。** 架空のコレクターとして、Base Setのカードを25枚持つAlex、10枚持つSam、ゲーム機を5台持つRileyがいます。デモはJSONを読み込んだり書き出したりできます。架空のプロフィールごとに、名前を付けたコレクションを現在のブラウザーのlocalStorageに保存し、読み込むこともできます。[コレクションのデモを開く](https://johnmorrisdotca.github.io/fuda-cards/demo/collections-component.html)

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/vintage-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/vintage-desk-light.webp" alt="The vintage cards demo showing real 1910 hockey cards in the display case.">
</picture>
<br><em>The vintage cards demo.</em>
<br><em>ヴィンテージカードのデモです。</em>

## Theming / テーマ

A collection follows the reader's light or dark setting; `theme="light"` or `theme="dark"` chooses for them. The card is sized by its width and styled through custom properties (`--fuda-edge`, `--fuda-perspective`, `--fuda-pan-duration`, `--fuda-card-spin-duration`, `--fuda-yaw`, `--fuda-tilt`, `--fuda-focus-x`, `--fuda-focus-y`) and a collection's view height by `--fuda-stage-height`. The frame's look is `variant` and `finish`.

コレクションは見る人のライトまたはダークの設定に従います。配色を指定するには`theme="light"`か`theme="dark"`を使います。カードの大きさは幅で、見た目はカスタムプロパティ（`--fuda-edge`、`--fuda-perspective`、`--fuda-pan-duration`、`--fuda-card-spin-duration`、`--fuda-yaw`、`--fuda-tilt`、`--fuda-focus-x`、`--fuda-focus-y`）で設定します。コレクションの表示の高さは`--fuda-stage-height`で設定します。枠の見た目は`variant`と`finish`で決まります。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<style>fuda-card.brass { width: 220px; --fuda-edge: linear-gradient(90deg, #d9b45a, #8a6a22 50%, #d9b45a); --fuda-perspective: 1600px; }</style>
<fuda-card class="brass" title="Brass edge" thickness="2"></fuda-card>
```

The list, with the default of each, is in [Accessibility and theming](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/accessibility-and-theming.md).

一覧と各設定の初期値は[アクセシビリティとテーマ](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/accessibility-and-theming.md)にあります。

## Accessibility / アクセシビリティ

The display choices are a radio group with arrow keys; a card in a display is a button named "Inspect" and its name, opened with Enter or Space; every control is at least 48 px; the zoom keys are `+`, `-` and `0`; and with reduced motion the rotation, flip transition, pan, autoplay and live 3D are off while every move still ends in the same place. You supply the `alt` of your pictures. Tested in headless Chromium at a desk and a phone size; see the limits below.

表示の選択はラジオグループになっており、矢印キーで切り替えられます。表示の中のカードは、「Inspect」とカード名を組み合わせた名前のボタンで、EnterかSpaceで開きます。各操作ボタンは48 px以上で、ズームのキーは`+`、`-`、`0`です。動きの軽減が有効なときは、回転、裏返すときのアニメーション、パン、自動再生、ライブ3Dがオフになりますが、どの操作も同じ位置で終わります。画像の`alt`は利用する側で用意してください。デスクトップとスマートフォンの大きさで、ヘッドレスChromiumで確認しました。下の制限も参照してください。

## Limits / 制限

- **Early prototype.** Classic, sport and cosmic are exploratory CSS designs, not historically researched recreations or photorealistic materials. The case and rotating displays use CSS perspective rather than fully modelled 3D devices. The Card Table draws up to 160 pictures at a time. Fit shows the positions of all items in a larger collection.
  <br>**開発初期の試作品。** Classic、sport、cosmicはCSSで試作したデザインで、史料に基づく再現や、写真のようにリアルな素材の表現には至っていません。ケースと回転する表示では、機器全体を3Dでモデリングする代わりにCSSで遠近感を出しています。カードテーブルで一度に表示する画像は最大160枚です。これを超えるときは、全体表示で全項目の位置が見えます。
- **Tested in headless Chromium only,** drawing in software, at a desk and a phone size. A real phone, Safari and Firefox are not tested, and nothing measures a real GPU.
  <br>**テストはヘッドレスChromiumのみです。** デスクトップとスマートフォンの画面サイズで、ソフトウェア描画を使って確認しています。実機のスマートフォン、Safari、Firefoxではテストしておらず、実際のGPUでの計測も行っていません。
- **Wear** is not drawn on the images of a collection or on the cards under a stack's top card.
  <br>**傷み**は、コレクション内の画像や、山の一番上より下にあるカードには描きません。
- **Images are yours.** Fuda hosts none; a missing image or failed request is reported in the demo's page.
  <br>**画像は利用者のものです。** Fudaは画像を配信しません。画像が見つからない場合や取得に失敗した場合は、デモのページに表示します。
- Scanned-card import, collection-wide filters, editing, large-collection support in the wall and story views and assistive-technology testing are on the roadmap. [Feature roadmap](docs/feature-roadmap.md)
  <br>スキャンしたカードの取り込み、コレクション全体の絞り込み、編集、壁とストーリー表示での大きなコレクションへの対応、支援技術でのテストを予定しています。[機能ロードマップ](docs/feature-roadmap.md)

## Browser and runtime support / 対応ブラウザーと実行環境

Current Chromium-based browsers are what is tested. The elements use custom elements, shadow DOM, CSS 3D transforms, container queries (`cqw`) and `:where`, which every current browser supports; Firefox and Safari are expected to work and are not tested. Node 22 or later is needed only to build and test, never to use the package. WebGL is needed only for live 3D, and the cards stay pictures without it. To load the elements only where custom elements exist:

現在のChromium系ブラウザーで確認しています。要素は、カスタム要素、シャドウDOM、CSSの3D変形、コンテナークエリー（`cqw`）、`:where`を使います。これらは現在のどのブラウザーもサポートしています。FirefoxとSafariでも動く見込みですが、まだ試していません。Node 22以降が必要なのはビルドとテストのときだけで、パッケージの利用時には不要です。WebGLはライブ3Dにだけ必要で、使えなければカードは静止画のままです。カスタム要素が使える環境でだけ要素を読み込むには、次のようにします。

```ts no-run
if ('customElements' in window) {
  await import('@johnmorrisdotca/fuda-cards/element');
}
```

## Languages / 言語

The elements' own words (button names, labels) are English today. The documentation is in English and Japanese: every guide in [docs/guides](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides) has a Japanese twin in [docs/guides/ja](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/ja). Text on a card (title, subtitle, description) is whatever you give it in any language, and the page's language does not change it.

要素が表示するボタン名やラベルは、現在は英語です。ドキュメントは英語と日本語に対応しており、[docs/guides](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides)にある各ガイドの日本語版が[docs/guides/ja](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/ja)にあります。カードに載せるタイトル、副題、説明は、どの言語で渡してもそのまま表示され、ページの言語では変わりません。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="エクスプローラー・ワン" category="ロケット" subtitle="新しい探査機" description="高さ124.4 m、直径9 m。"></fuda-card>
```

## Roadmap / ロードマップ

Open work includes API and scanned-card importers, collection filters, live Hako devices, researched period designs, configurable case geometry, large-collection support in the wall and story views and testing in more browsers and on real phones. The live 3D demo already shows Uchusen Rockets in framed cards and in a binder. [Feature roadmap](docs/feature-roadmap.md)

APIやスキャンしたカードの取り込み、コレクションの絞り込み、Hako Devicesのライブ表示、資料を調べて当時のデザインを再現すること、展示ケースの形を設定できるようにすること、壁とストーリー表示での大きなコレクションへの対応、より多くのブラウザーや実機のスマートフォンでのテストなどが残っています。ライブ3Dのデモでは、すでにUchusen Rocketsをカード枠に収めて表示し、バインダーにも並べています。[機能ロードマップ](docs/feature-roadmap.md)

## Architecture / アーキテクチャ

`element.js` is the card and loads the wear and pile code when a card asks for them; `collection-element.js` draws the ten displays; `live-3d.js` is the focus policy for one WebGL context. A page pays only for what it uses. The files and their sizes are in the [architecture guide](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/architecture.md).

`element.js`はカードを描き、カードが必要とする場合に傷みや山のコードを読み込みます。`collection-element.js`は10種類の表示を描きます。`live-3d.js`は、1つのWebGLコンテキストをどのカードが使うか、フォーカスに応じて決めます。ページが読み込むのは、使う機能の分だけです。ファイルとサイズは[アーキテクチャのガイド](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/architecture.md)にあります。

## Documentation / ドキュメント

| Guide / ガイド | What it covers / 内容 |
|---|---|
| [Getting started](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/getting-started.md) | A first card, a stack, a worn card and a collection<br>最初のカード、カードの山、使い込んだカード、コレクション |
| [Backs, materials, wear and turning](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/card-surfaces-and-motion.md) | Back faces, thickness, materials, stacks, fanning, wear and whole-card rotation.<br>裏面、厚み、素材、山、扇状に開く操作、傷み、カード全体の回転を説明します。 |
| [Artwork, the collection viewer and displays](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/artwork-and-displays.md) | Moving artwork, live 3D, the collection viewer, its displays, binder pages and zoom.<br>動く画像、ライブ3D、コレクションビューアー、表示の種類、バインダーのページ、ズームを説明します。 |
| [The card element](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/card-element.md) | Attributes, properties, CSS variables and narrow vintage formats<br>属性、プロパティ、CSS変数、昔の細長いカード |
| [Materials and stacks](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/materials-and-stacks.md) | Thickness, seventeen sourced materials, stacks<br>厚み、出典のある17種類の素材、山 |
| [Wear](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/wear.md) | Presets, the seed, wear as data<br>プリセット、シード、傷みのデータ |
| [Motion and rotation](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/motion-and-spin.md) | Pan, autoplay, spin, driving the turn<br>パン、自動再生、回転、自分で回転を操作する方法 |
| [Collections](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/collections.md) | The element, the input, kinds, ten displays<br>要素、渡すデータ、種類、10種類の表示 |
| [Binders and piles](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/binder-and-piles.md) | Binder pages, fan, take a card off, animate<br>バインダーのページ、扇状に開く操作、カードの取り出し、アニメーション |
| [Live 3D in a card](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/live-3d.md) | One card live on one context<br>1つのコンテキストでカード1枚をライブ表示 |
| [HTML and CDN](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/html-and-cdn.md) | A script tag from jsDelivr or unpkg, an import map<br>jsDelivrまたはunpkgから読み込むscriptタグ、インポートマップ |
| [Bundlers](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/bundlers.md) | Vite and webpack |
| [Frameworks](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/frameworks.md) | React, Vue, Svelte, Angular |
| [Embed in an iframe](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/embed-in-an-iframe.md) | The embed page and its address<br>埋め込みページとそのアドレス |
| [TypeScript and Node](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/typescript-and-node.md) | The types, and the tables on a server<br>型と、サーバーで使うデータ表 |
| [Accessibility and theming](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/accessibility-and-theming.md) | What is built in, every custom property<br>組み込まれている機能、すべてのカスタムプロパティ |
| [Architecture](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/architecture.md) | The modules and why<br>モジュールの構成とその理由 |
| [Troubleshooting and FAQ](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/troubleshooting.md) | A blank card, a flash, a missing bar<br>空白のカード、画像のちらつき、表示されないズームバー |
| [Upgrading](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/upgrading.md) | What each version asks of you<br>各バージョンへの更新に必要な作業 |

Every guide has a Japanese twin (日本語) in [docs/guides/ja](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/ja). The reference for every export is [docs/API.md](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/API.md), written from the built declarations. Design notes: [feature roadmap](docs/feature-roadmap.md) · [work log](docs/work-log.md).

すべてのガイドの日本語版は[docs/guides/ja](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/ja)にあります。すべてのエクスポートのリファレンスは[docs/API.md](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/API.md)で、ビルド済みの型宣言から作られています。設計の記録は[機能ロードマップ](docs/feature-roadmap.md)と[作業ログ](docs/work-log.md)を参照してください。

## Development / 開発

Use Node 24 and pnpm 10.34.10 for development. Run `pnpm install`, `pnpm check`, then `pnpm dev` and open http://localhost:8050. `pnpm build` emits JavaScript and TypeScript declarations to `dist/`.

開発にはNode 24とpnpm 10.34.10を使います。`pnpm install`、`pnpm check`、`pnpm dev`の順に実行し、http://localhost:8050 を開きます。`pnpm build`は`dist/`にJavaScriptとTypeScriptの型宣言を出力します。

```sh
pnpm lint             # Biome lint and format checks
pnpm format           # apply Biome formatting and safe fixes
pnpm test             # Vitest unit tests
pnpm test:coverage    # Vitest with the V8 coverage floor for src/
pnpm check            # lint, types, build, size, coverage and packed-package imports
pnpm test:demo        # Playwright demos, screenshot baselines and axe checks
pnpm test:e2e         # Playwright element tests in headless software Chromium
pnpm test:readme      # every README and guide example, run (Node and a browser)
pnpm docs:api         # rewrite docs/API.md from the built declarations
pnpm docs:check       # the reference is current, the Japanese twins and links hold
pnpm screenshots:readme  # retake docs/images, the thumbnail, dark thumbnail and icon too
```

The demo tests use port 8051 and the element tests use 8054. Set `FUDA_DEMO_PORT` or `FUDA_E2E_PORT` to use another free port in 8050–8074. CI compares the Studio, Builder and collection screenshots in its pinned Linux x64 Playwright image. On that image, run `pnpm test:demo --project=chromium-desk --update-snapshots` to update the baselines.

デモのテストはポート8051、要素のテストは8054を使います。8050〜8074の別の空きポートを使うには`FUDA_DEMO_PORT`か`FUDA_E2E_PORT`を設定してください。CIは、バージョンを固定したLinux x64用のPlaywrightイメージで、スタジオ、ビルダー、コレクションのスクリーンショットを比較します。比較用の画像を更新するには、そのイメージで`pnpm test:demo --project=chromium-desk --update-snapshots`を実行します。

## Contributing / 開発への参加

Read [AGENTS.md](AGENTS.md) for how work is done here: a board ticket for each change, a worktree, Conventional Commits, and the checks above before every push. Browsers in the tests are started only through `launch()` in `test/e2e/support.mjs`, headless and in software. Documentation changes go with the code that makes them true: a changed attribute changes its guide, its Japanese twin and the changelog in the same change.

ここでの作業の進め方は[AGENTS.md](AGENTS.md)を参照してください。変更ごとにボードのチケットを用意し、Git worktreeで作業して、Conventional Commitsの形式でコミットします。プッシュの前には毎回、上記のチェックを実行します。テストでは`test/e2e/support.mjs`の`launch()`からだけブラウザーを起動し、ヘッドレスモードとソフトウェア描画で動かします。ドキュメントは、それに対応するコードと一緒に変更します。属性を変えたら、そのガイド、日本語版、変更履歴も同じ変更に含めます。

## Changes / 変更履歴

Every release, dated, is in [CHANGELOG.md](CHANGELOG.md).

すべてのリリースは、日付とともに[CHANGELOG.md](CHANGELOG.md)に記載しています。

## The family / パッケージファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Fuda Cards is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Fuda Cards は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Fuda Cards.** All the demos share one header and footer and link to each other.

**このパッケージは Fuda Cards です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Licence / ライセンス

MIT, Copyright (c) 2026 John Morris: see [LICENSE](LICENSE). The pictures the demos show belong to their owners and are credited in [NOTICE.md](NOTICE.md): the Starship still is CC BY 4.0 (Clarence365's model, see [assets/README.md](assets/README.md)), the hockey and baseball pictures are public domain from Wikimedia Commons and The Met, and the Pokémon card images come from TCGdex when the demo opens and are not licensed by this project.

MITライセンスです（Copyright (c) 2026 John Morris）。[LICENSE](LICENSE)を参照してください。デモの画像はそれぞれの権利者に帰属し、クレジットは[NOTICE.md](NOTICE.md)にあります。Starshipの静止画はCC BY 4.0です（モデルはClarence365氏の作品です。[assets/README.md](assets/README.md)を参照してください）。ホッケーと野球の画像はWikimedia CommonsとThe Metから取得したパブリックドメインの画像です。ポケモンのカード画像はデモを開くとTCGdexから取得し、このプロジェクトのライセンスの対象外です。
