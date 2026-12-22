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

Fuda Cardsは、トレーディングカード、ヴィンテージカード、ゲーム機、ロケットなど、集めたものを見せるページに使えます。カードは、用意した画像やライブ3Dビューアーを囲む枠です。実寸の比率に合わせた厚み、縁、裏面があり、必要なら傷みも描けます。コレクションは、カードをバインダーに収めたり、扇状に広げたり、デッキや壁に並べたりして見せる棚です。画像は常に利用者のものです。Fudaは何も保存も配信もせず、アカウントも求めません。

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
  <br>**山。** 1〜1000枚を、枚数に1枚の厚みをかけた高さで重ねられます。乱れ方はシードで決まります。
- **Wear.** Six grading presets, a seed, and one dial for corners, edges, surface and creases.
  <br>**傷み。** 状態に応じた6つのプリセットとシードがあり、角、縁、表面、折れ筋を1つのつまみで調整できます。
- **Motion.** A pan over a tall picture, autoplay on the card in focus, a spin about the centre or a corner.
  <br>**動き。** 縦長の画像をパンしたり、フォーカスしたカードを自動再生したり、カードの中央や角を軸に回したりできます。
- **Piles.** Fan open, take a card off, land it face up or turned over.
  <br>**山の操作。** 扇状に開き、カードを取り出して、表向きか裏向きに置けます。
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

## Back face and thickness / 裏面と厚み

A card turned past 90° shows its back (the navy FUDA face), never the mirrored front, and the front's Animate button cannot be seen or clicked from behind. The back is the card's own face and is shown for `flipped` too.

カードを90°より先まで回すと、表面の鏡像ではなく、紺色のFUDAの裏面が見えます。裏からは表面のAnimateボタンが見えず、クリックもできません。裏面はカードそのものの面で、`flipped`を指定した場合も表示されます。

Set `thickness` in millimetres or pick a `material`. The default, `DEFAULT_CARD_THICKNESS_MM`, is 0.325 mm, based on 13 pt black-core playing-card stock. Use `thickness="0"` for a flat card. Thin planes between the two faces form the edge, which scales with the element’s width. At the default thickness, the edge of a 300 px card is about 1.5 px thick. Override the edge with the `--fuda-edge` CSS custom property, which accepts any CSS background. Apply any `filter` outside the card’s 3D scene to preserve the two faces.

`thickness`をミリメートルで指定するか、`material`を選びます。初期値の`DEFAULT_CARD_THICKNESS_MM`は、13 ptのトランプ用黒芯用紙をもとにした0.325 mmです。平らなカードにするには`thickness="0"`を指定します。表と裏の間の薄い面が縁を形作り、その厚みは要素の幅に合わせて変わります。初期値の厚みでは、幅300 pxのカードの縁は約1.5 pxです。CSSカスタムプロパティ`--fuda-edge`で縁を変えられ、どのCSS背景でも指定できます。表裏を保つために、`filter`はカードの3Dシーンの外側にかけてください。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Thick card" thickness="1.5" flipped></fuda-card>
```

![A card 4.5 mm thick turned to show its edge, on a phone](https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/thick-phone-light.webp)

## Materials and stacks / 素材と山

`material="<id>"` gives a card the thickness and edge colour of a material, each thickness read from a maker or a standard and cited: card stock at 11, 13 and 16 pt, plastic bank-size and PVC playing cards, thick trading cards from 35 to 180 pt, a 175 pt booklet card, and aluminium, stainless steel, brass, copper and titanium. `thickness` still overrides it. [docs/materials.md](docs/materials.md) lists every material, its thickness, its source and what the source says, and what was left out because it could not be sourced (a patch or relic card, for one).

`material="<id>"`を指定すると、素材に合わせた厚みと縁の色になります。厚みはメーカーや規格の資料をもとにしており、それぞれ出典があります。11、13、16 ptのカード用紙、銀行カードサイズのプラスチックとPVC製トランプ、35〜180 ptの厚手のトレーディングカード、175 ptの冊子型カード、アルミニウム、ステンレス鋼、真ちゅう、銅、チタンを選べます。`thickness`を併せて指定すると、そちらが優先されます。[docs/materials.md](docs/materials.md)には、各素材の厚みと、その出典に書かれていることをまとめています。パッチカードやレリックカードなど、出典が確認できず見送った素材も載せています。

`stack="52"` draws that many cards as a stack whose height is the count times a card's thickness (52 cards of the black-core playing-card stock are 16.9 mm). The count is free, 1 to 1000; the Card Studio has presets with a source (52 playing cards, 52 and two jokers, a 60-card Pokémon deck, a booster pack of 10). Turn the card to see the stack's edge, with a line for each card in the material's colour.

`stack="52"`は指定枚数のカードを、枚数に1枚の厚みをかけた高さの山として描きます（黒芯用紙のトランプ52枚なら16.9 mmです）。枚数は1〜1000枚から選べます。カードスタジオには、出典のあるプリセット（トランプ52枚、52枚にジョーカー2枚を加えたもの、ポケモンの60枚デッキ、10枚入りのブースターパック）があります。カードを回すと山の縁が見え、素材の色で1枚ずつ線が入っています。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Deck" material="paper-310-black-core" stack="52" stack-messiness="0.3" stack-seed="7"></fuda-card>
```

The top card is the live card. The block under it is one piece, and with `stack-messiness` above 0 (0 neat to 1 very messy, default 0.3) the `stack-depth` cards under the top one (default 10, at most 52) are drawn as flat stills, nudged and turned from `stack-seed`: the same seed gives the same stack, and a card put on top moves none of those under it. A stack is one 3D scene whatever its count, and it draws nothing while it is at rest: a test checks that a 52-card stack requests no frames at rest. The idea of a pile from neat to messy and its parameters come from [toranpu](https://github.com/johnmorrisdotca/toranpu)'s `<toranpu-pile>`. In script, `card.stackCount` and `card.stackHeight` (mm) are read-only, and the package exports `cardMaterials`, `stackPresets`, `stackHeightMm` and `stackLayout`.

一番上は実際に動くカードです。その下のかたまりは1つのブロックです。`stack-messiness`が0より大きい場合（0で整った状態、1で大きく乱れた状態、初期値は0.3）、一番上のカードの下にある`stack-depth`枚（初期値は10、最大52）を平らな静止画として描き、`stack-seed`をもとに少しずつずらしたり回したりします。同じシードなら同じ山になり、上にカードを重ねても下のカードは動きません。枚数にかかわらず、山は1つの3Dシーンです。静止中は何も描かず、52枚の山が静止中にフレームを要求しないことをテストで確かめています。整った山から乱れた山までを表す考え方とその設定は、[toranpu](https://github.com/johnmorrisdotca/toranpu)の`<toranpu-pile>`に由来します。スクリプトでは、`card.stackCount`と`card.stackHeight`（mm）は読み取り専用です。パッケージは`cardMaterials`、`stackPresets`、`stackHeightMm`、`stackLayout`を公開しています。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/stack-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/stack-desk-light.webp" alt="A stack of 52 cards seen at an angle with a fine line along the edge for each card.">
</picture>
<br><em>A stack of 52 cards, slightly messy.</em>
<br><em>少し乱れた52枚のカードの山です。</em>

More in [Materials and stacks](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/materials-and-stacks.md).

詳しくは[素材と山](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/materials-and-stacks.md)を参照してください。

## Fan a stack, take a card off it / 山を扇状に開く、1枚取り出す

A stack of more than one card is a pile like the collection's deck, with the same fan and the same landing. `fan="open"` spreads up to ten cards in an arc (every card drawn with its face and the picture) and closes back exactly where they began. `taken-off="3"` puts the top three cards on a pile at the stack's side, as thick as the cards in it: `card.takeOff()` flies the top card across and `card.putBack()` brings it back, and `deck-land="face-up"` (the default) or `"face-down"` (turned over sideways, showing the back) says how it lands. `pile-controls` draws three buttons (Fan, Take a card off, Put it back; each at least 48 px) under the card; leave about 70 px of room below it. `animate="off"` and `speed="slow|quick"` are the same as in the collection. The card turns with the pile (the angle, tilt and Auto-turn work as before) and an open fan or a pile at the side is part of what turns: `card.pileBounds` says how far they reach beyond the card, in card widths, and `fuda-pile` is sent when it changes, so a page can fit its view.

2枚以上のカードの山は、コレクションのデッキと同じように扇状に開き、取り出したカードも同じように着地します。`fan="open"`は最大10枚を弧状に広げ（どのカードも表面と画像を描きます）、閉じると元の位置にぴったり戻ります。`taken-off="3"`は上の3枚を脇の山に置き、その枚数分の厚みで描きます。`card.takeOff()`で一番上のカードを飛ばし、`card.putBack()`で戻します。着地は`deck-land="face-up"`（初期値）で表向き、`"face-down"`で横に裏返って裏面が見える向きになります。`pile-controls`はカードの下に3つのボタン（Fan、Take a card off、Put it back。各48 px以上）を描きます。下に約70 pxの余白を空けてください。`animate="off"`と`speed="slow|quick"`はコレクションと同じです。カードは山と一緒に回り（角度、傾き、自動回転はこれまでどおりです）、開いた扇や脇の山も一緒に回ります。`card.pileBounds`はそれらがカードの外へ広がる距離をカード幅で示します。距離が変わると`fuda-pile`が送られるので、ページ側で表示範囲を合わせられます。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Deck" stack="52" pile-controls></fuda-card>
```

The pile code is a separate module (`dist/pile-card.js`) that `<fuda-card>` loads only when a stack asks for `fan`, `taken-off` or `pile-controls`; a card without them is drawn exactly as before and never requests it. See [Binders and piles](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/binder-and-piles.md).

山のコードは別モジュール（`dist/pile-card.js`）です。山に`fan`、`taken-off`、`pile-controls`のどれかを指定したときだけ、`<fuda-card>`が読み込みます。どれも指定していないカードはこれまでどおりに描かれ、このモジュールを要求しません。[バインダーと山](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/binder-and-piles.md)を参照してください。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/fan-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/fan-desk-light.webp" alt="An open fan of ten cards.">
</picture>
<br><em>A stack fanned open.</em>
<br><em>カードの山を扇状に開いたところです。</em>

## Wear: cards that are not perfect / 傷みのあるカード

`wear="lightly-played"` draws the card after use: corners that are soft, rounded, chipped or folded (a dog-ear), whitening on the edges, creases, scratches, specks, staining, yellowing and a print that sits off centre. The presets are the plain grading terms: `mint`, `near-mint`, `lightly-played`, `moderately-played`, `heavily-played` and `damaged`; `perfect`, no attribute at all, or an unknown name draws nothing. `wear-seed` fixes where the marks lie, so a card looks the same every time it is drawn. `wear-corners`, `wear-edges`, `wear-surface` and `wear-creases` (0 to 1) change one kind on its own, and `wear="0.5"` sets them all at once.

`wear="lightly-played"`は使い込んだカードを描きます。角のへたり、丸み、欠け、折れ（角折れ）、縁の白化、折れ筋、引っかき傷、小さな斑点、しみ、黄ばみ、中央からずれた印刷を表現します。プリセットにはカードの状態を表す一般的な用語、`mint`、`near-mint`、`lightly-played`、`moderately-played`、`heavily-played`、`damaged`を使います。`perfect`、属性なし、または未定義の名前では、傷みを描きません。`wear-seed`で傷みの位置が決まり、描き直しても同じ見た目になります。`wear-corners`、`wear-edges`、`wear-surface`、`wear-creases`（0〜1）はそれぞれの傷みだけを変え、`wear="0.5"`はすべてを一度に設定します。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Rookie" wear="moderately-played" wear-seed="7"></fuda-card>
```

A perfect card is byte for byte what it was: the wear code is a separate module that `<fuda-card>` loads only when a card asks for wear. [docs/wear.md](docs/wear.md) has the sources for the grading words, the presets with their levels, how each mark is drawn and what is not drawn. The package exports `wearPresets`, `wearPreset`, `wearLayout`, `wearLevels`, `wearOutline` and `wearOverlaySvg` as plain data. See [Wear](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/wear.md).

傷みのないカードの出力は、傷みの機能がないときと1バイトも変わりません。傷みのコードは別モジュールで、傷みを指定したときだけ`<fuda-card>`が読み込みます。[docs/wear.md](docs/wear.md)には、状態を表す用語の出典、プリセットとその強さ、各部の傷みの描き方と描かれないものをまとめています。パッケージは`wearPresets`、`wearPreset`、`wearLayout`、`wearLevels`、`wearOutline`、`wearOverlaySvg`をデータとして公開しています。[傷み](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/wear.md)も参照してください。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wear-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wear-desk-light.webp" alt="A heavily played card with a folded corner, chipped edges, scratches and a crease.">
</picture>
<br><em>A heavily played card.</em>
<br><em>かなり使い込んだカードです。</em>

## Whole-card rotation / カード全体の回転

Set `card-spin="center"` for a slow 3D turn around the card's vertical center, or `card-spin="corner"` for a 3D spin like an ice skater: the card keeps its full size and turns a full 360° around the vertical axis through its bottom-left corner, which stays still at the middle of the element, and shows its back half way round. The card sweeps out to both sides of that point, so give it room (a stage about three times its width and twice its height). The default is one turn every 180 seconds; set `--fuda-card-spin-duration` to a positive CSS duration such as `30s`. `card-spin-direction="reverse"` reverses the rotation, `card-spin-paused` pauses at the current angle, and removing `card-spin` stops and resets it. These attributes are independent of the artwork `motion` and `playing` attributes and the card's `flipped` state. Reduced-motion preferences disable the rotation and the flip transition.

`card-spin="center"`で中央の縦軸を中心にゆっくり3D回転し、`card-spin="corner"`でスケート選手のように回転します。後者では、左下の角が要素の中央に固定され、その角を通る縦軸を中心に、カードが大きさを保ったまま360°回転し、半回転したところで裏面が見えます。その点を中心に左右に大きく動くので、カードの約3倍の幅と約2倍の高さのステージを用意してください。初期値では180秒で1回転します。`--fuda-card-spin-duration`には`30s`など、正のCSS時間を指定します。`card-spin-direction="reverse"`で逆回転、`card-spin-paused`で現在の角度のまま一時停止し、`card-spin`を外すと回転が止まって元の角度に戻ります。これらの属性は画像の`motion`や`playing`、カードの`flipped`とは独立しています。動きの軽減が有効なときは、回転も裏返すときのアニメーションも止まります。

To drive the turn from your own controls instead of the built-in animation, add the boolean `card-view` attribute and set the CSS custom properties `--fuda-yaw` and `--fuda-tilt` (angles, for example `40deg`); the pivot is the one chosen by `card-spin`. The Card Studio does this with [`@johnmorrisdotca/kazoku-ui`](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui) view controls (angle, tilt, Auto-turn, Front, zoom out, 2x, zoom in, Fit, pan, drag and pinch, kept in the address). `--fuda-perspective` (default `1000px`) sets the card's perspective.

組み込みのアニメーションの代わりに自分で回転を操作するには、真偽値の`card-view`属性を付け、CSSカスタムプロパティ`--fuda-yaw`と`--fuda-tilt`に角度（たとえば`40deg`）を指定します。回転軸は`card-spin`で選んだ位置です。カードスタジオでは[`@johnmorrisdotca/kazoku-ui`](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui)の表示操作（角度、傾き、自動回転、正面、縮小、2倍、拡大、Fitでの全体表示、パン、ドラッグ、ピンチ。表示の状態はアドレスに保持）を使っています。`--fuda-perspective`（初期値は`1000px`）はカードの遠近感を設定します。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Explorer" card-spin="center" style="--fuda-card-spin-duration: 30s">
  <img src="rocket.jpg" alt="Explorer rocket">
</fuda-card>
```

## Moving artwork / 画像を動かす

Set `motion="pan"` on a card containing a slotted `<img>` to enable the Animate button on a tall image. The button is a small play or pause mark in the corner of the art; its hit target is 48 px square, its accessible name is "Animate the picture" and `aria-pressed` says whether the art is moving. By default the card starts on a still, cropped view; add the boolean `playing` attribute to start with motion. A host can add or remove `playing` to control the state. Set `--fuda-focus-x` and `--fuda-focus-y` (for example `50%` and `20%`) to choose the focal point. `pan-direction="up"` starts at the bottom; the default is down. The image travels back and forth by default; set `pan-loop="restart"` to repeat in one direction. `--fuda-pan-duration` (for example, `16s`) sets each pass. If the image is not taller than the window after filling its width, there may be no vertical distance to pan.

スロットに`<img>`を入れたカードに`motion="pan"`を設定すると、縦長の画像でAnimateボタンが使えます。画像の隅に小さな再生または一時停止の印が付き、押せる範囲は48 px四方です。アクセシブルな名前は「Animate the picture」で、`aria-pressed`は画像が動いているかを示します。初期状態では、画像の一部を切り出した静止画が表示されます。動いた状態で始めるには真偽値の`playing`属性を付けます。カードを使う側で`playing`を付け外しして状態を制御できます。`--fuda-focus-x`と`--fuda-focus-y`（たとえば`50%`と`20%`）で画像の注目点を選びます。`pan-direction="up"`は下端から始まり、初期設定では下に向かいます。初期設定では画像が往復し、`pan-loop="restart"`を指定すると同じ方向に繰り返します。`--fuda-pan-duration`（たとえば`16s`）は片道の時間です。表示枠の幅いっぱいに画像を合わせたときに画像が枠より縦長にならなければ、上下に動ける距離がないこともあります。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Starship" motion="pan" pan-direction="down" style="--fuda-pan-duration: 16s">
  <img src="starship.jpg" alt="Starship">
</fuda-card>
```

**Autoplay when the card is in focus.** Add `autoplay="focus"` and the card moves its art by itself while it is the card in focus: the card under the mouse, the card that holds keyboard focus, or, on a touch screen, the card you last tapped. When focus moves, the first card returns to its still, so in a row or a grid only one card ever moves. It never starts with `prefers-reduced-motion: reduce`.

**フォーカスしたときの自動再生。** `autoplay="focus"`を付けると、マウスが乗っているカード、キーボードでフォーカスしているカード、またはタッチ画面で最後にタップしたカードの画像が自動で動きます。フォーカスが移ると元のカードは静止画に戻るため、1列やグリッドに並べても動くのは一度に1枚だけです。`prefers-reduced-motion: reduce`では自動再生が始まりません。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Starship" motion="pan" autoplay="focus">
  <img src="starship.jpg" alt="Starship">
</fuda-card>
```

All of it is in [Motion and rotation](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/motion-and-spin.md).

詳しくは[動きと回転](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/motion-and-spin.md)を参照してください。

## Live 3D in a card / カード内のライブ3D

A card can hold a live 3D item that turns while it has focus. One `createLiveCards({ load: () => import('three') })` instance gives the page a shared WebGL context. With a still image supplied for each card, the 3D code waits for the first focus. Use `live.add(card, item, { still })` for a single card or assign `collection.live` for a collection. The guide has a complete scene and both integrations. [Live 3D guide](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/live-3d.md) · [Rocket demo](https://johnmorrisdotca.github.io/fuda-cards/demo/live-3d.html)

カードには、フォーカスがある間だけ回るライブ3Dのモデルを入れられます。`createLiveCards({ load: () => import('three') })`のインスタンスを1つ作ると、ページで1つのWebGLコンテキストを共有できます。各カードに静止画を用意すると、3Dコードは最初にフォーカスされるまで待ちます。カード1枚には`live.add(card, item, { still })`を使い、コレクションでは`collection.live`に代入します。ガイドには、シーン全体と両方の組み込み方が載っています。[ライブ3Dのガイド](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/live-3d.md) · [ロケットのデモ](https://johnmorrisdotca.github.io/fuda-cards/demo/live-3d.html)

## The collection viewer / コレクションビューアー

Import `@johnmorrisdotca/fuda-cards/collection-element` to register the element. Set its `cards` property to an array or an object with a `cards` array. Each record needs a `name` and `image`. Optional fields include `backImage`, `metadata` and `kind`. Use `kind: 'object'` for a picture of a console or trophy that should stay face up. Ids must be unique, and the element uses the zero-based position when an id is omitted.

要素を登録するには`@johnmorrisdotca/fuda-cards/collection-element`をインポートします。`cards`プロパティには、配列または`cards`配列を持つオブジェクトを設定します。各項目には`name`と`image`が必要です。`backImage`、`metadata`、`kind`などは任意です。ゲーム機やトロフィーなど、表向きのままにする画像には`kind: 'object'`を指定します。IDは重複できません。省略すると、要素は0から数えた位置を使います。

```html
<fuda-collection view="deck"></fuda-collection>
<script type="module">
  import '@johnmorrisdotca/fuda-cards/collection-element';
  document.querySelector('fuda-collection').cards = [
    { id: 'one', name: 'My card', image: '/cards/front.jpg', backImage: '/cards/back.jpg' }
  ];
</script>
```

Check a list before handing it over: `parseCollection` is the same check the element runs.

一覧を渡す前に`parseCollection`で確かめられます。要素も同じ検査を行います。

```ts
import { parseCollection } from '@johnmorrisdotca/fuda-cards/collection';

console.log(parseCollection([{ name: 'Alpha', image: '/a.jpg' }]).map((card) => card.id).join(' '));
// 0
```

Collections, kinds and metadata are in [Collections](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/collections.md); the planned input features are in [docs/collection-input.md](docs/collection-input.md).

コレクション、種類、メタデータは[コレクション](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/collections.md)に、入力について今後予定している機能は[docs/collection-input.md](docs/collection-input.md)にまとめています。

## Displays / 表示の種類

Set `view` to `deck`, `rolodex`, `binder`, `case`, `random`, `story`, `wall`, `spotlight`, `atlas` or `fan` (`jukebox` and `tower`, dropped in 0.8.0, still open the deck). Set `page-size` for the binder and case (1–100 cards) and `columns` (1–10) for their grid; small screens use at most two columns. In random view, filter card names to limit the draw; the draw button is disabled when no cards match.

`view`には`deck`、`rolodex`、`binder`、`case`、`random`、`story`、`wall`、`spotlight`、`atlas`、`fan`を指定できます（0.8.0で廃止された`jukebox`と`tower`は、今もデッキを開きます）。バインダーとケースでは、`page-size`で1ページの枚数（1〜100枚）、`columns`で列数（1〜10列）を指定します。小さい画面では最大2列です。ランダム表示ではカード名で引く対象を絞り込めます。一致するカードがなければ、引くボタンは無効になります。

**Choosing a display.** The ten displays are a row of buttons across the top, each with a small picture of its layout and its name, at least 48 px high, one chosen, wrapping on a phone (4 to a row, 6 on a desk). It is a radio group: one tab stop, the arrow keys move the choice. There is no drop-down. The colours follow the reader's light or dark setting; set `theme="light"` or `theme="dark"` to choose for them.

**表示を選ぶ。** 10種類の表示は、上部に並ぶボタンで選びます。各ボタンは高さ48 px以上で、レイアウトを表す小さな絵と名前があり、選べるのは一度に1つです。スマートフォンでは1行に4個ずつ折り返し、デスクトップでは1行に6個並びます。ラジオグループなので、Tabキーで一度だけ止まり、矢印キーで選択を変えられます。ドロップダウンはありません。配色は見る人のライトまたはダークの設定に従います。配色を指定するには`theme="light"`または`theme="dark"`を使います。

**The deck, and the other piles.** Two displays draw a pile of cards, and each does everything a pile does: it turns in 3D, it fans open and closed, and a card comes off it onto a pile at its side. They are the Overlapping Deck (`view="deck"`) and Random Draw; the Fan of Cards is the same pile with only its fan. Rolodex and Spotlight Carousel spread their cards out instead of piling them, so they are carousels. `view="deck"` draws a deck of up to ten cards (with a seeded, slightly messy lie: `deck-messiness` 0 to 1, default 0.3, and `deck-seed`) and, beside it, a pile. **Next** flips the top card off the deck: it lifts, flies across and lands on the pile at the deck's other side; **Previous** brings it back. Where it lands is a choice: `deck-land="face-up"` (the default) or `face-down` ("Turned over": it turns over sideways about its vertical axis, like turning a page, so the pile shows the card's `backImage`, or the package's own navy back when it has none). A card never lands with its picture on its head. The 0.6.0 value `upside-down` is still accepted and means `face-down`. With reduced motion a card moves without flying.

**デッキとほかの山。** 2種類の表示ではカードの山を描き、3Dで回したり、扇状に開いて閉じたり、取り出したカードを脇の山に置いたりできます。重ねたデッキ（`view="deck"`）と「ランダムに引く」です。「カードの扇」は同じ山の扇だけを見せます。ロロデックスとスポットライト・カルーセルは、カードを積み重ねずに広げて並べるカルーセルです。`view="deck"`では最大10枚のデッキを、シードで決まる少し乱れた並び（`deck-messiness`は0〜1、初期値は0.3、シードは`deck-seed`）で描き、その脇に山を置きます。**Next**（次へ）を押すと、デッキの一番上のカードが持ち上がって飛び、反対側の山に着地します。**Previous**（前へ）で戻ります。着地は`deck-land="face-up"`（初期値）か、`face-down`（裏返し）を選べます。裏返しでは、ページをめくるように縦軸を中心に横向きに裏返り、脇の山にカードの`backImage`が見えます。画像がなければ、パッケージ自前の紺色の裏面が見えます。絵が上下逆になって着地することはありません。0.6.0の値`upside-down`も引き続き使え、`face-down`と同じ意味です。動きの軽減が有効なら、カードは飛ばずに移動します。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/deck-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/deck-desk-light.webp" alt="The deck display: a deck of cards with a pile beside it showing the backs of the cards taken off.">
</picture>
<br><em>The Overlapping Deck with a card turned over onto the pile.</em>
<br><em>重ねたデッキから取り出したカードが、裏返って脇の山に載っています。</em>

**The fan.** Every pile fans open and closes with the **Fan** buttons right under the view (or `fan="open"`): up to ten cards spread in an arc like a hand of playing cards so that most of each card shows, and closing puts each card back exactly where it started. The pile beside the deck moves out of the way and the view fits the open fan (a phone included). `view="fan"` is the same pile with only its fan: `fan-size` (2 to 10) cards from the current one, Next moves the window on. The fan is in the address (`?fan=open`).

**扇。** どの山も、表示のすぐ下にある**Fan**ボタン（または`fan="open"`）で扇状に開いたり閉じたりできます。最大10枚がトランプの手札のように弧状に広がり、各カードの大部分が見えます。閉じると各カードが元の位置にぴったり戻ります。デッキの脇の山は場所を空けるように移動し、スマートフォンでも開いた扇全体が表示に収まります。`view="fan"`は同じ山の扇だけを見せます。現在のカードから`fan-size`枚（2〜10枚）を広げ、Nextを押すと、広げる範囲が先に進みます。扇の状態はアドレスに入ります（`?fan=open`）。

**Animate.** Opening and closing the fan, taking a card off, moving to the next card (Rolodex, Spotlight, the fan), changing a binder page and switching display all move; the wall, story and atlas pan to the card you move to. `animate="off"` turns all of it off (every move then ends at once, in exactly the same place), and `speed="slow"` or `"quick"` makes every move longer or shorter. `animate` is **on** when the attribute is missing; set `animate="off"` for the jump you had in 0.6.0. The reader's reduced-motion setting always wins.

**アニメーション。** 扇の開閉、カードの取り出し、次のカードへの移動（ロロデックス、スポットライト、扇）、バインダーのページめくり、表示の切り替えには動きがあります。ウォール、ストーリー、アトラスでは、移動先のカードまで表示がパンします。`animate="off"`ですべての動きを止められます（どの操作も同じ位置にすぐ移ります）。`speed="slow"`または`"quick"`を指定すると、すべての動きの時間が長くなったり短くなったりします。属性を省くと`animate`は**オン**になります。0.6.0のようにすぐ切り替えるには`animate="off"`を指定してください。見る人の動きの軽減の設定が常に優先されます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wall-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wall-desk-light.webp" alt="The sliding gallery wall display: cards hung in a row with the zoom bar under them.">
</picture>
<br><em>The Sliding Gallery Wall.</em>
<br><em>スライドするギャラリーウォールです。</em>

## Binder pages / バインダーのページ

`view="binder"` is a binder open on two facing sheets, as one is kept: each sheet is a page of clear plastic pockets (nine, three by three) with a slight sheen, one card sitting inside each pocket, on a clear or a black sheet, with a strip of punched holes down the edge that lies against the rings. Next and Previous turn the page: a leaf swings about the spine, bends as it goes and shows the pockets on its back, forwards and backwards. Options, each a row of buttons under the view and in the address: `binder="ring|zip"` (a ring binder, or a zip binder with its zipper and pull), `cover="green|black|teal|navy|red"` (a plain cover), `sheet="clear|black"` and `pockets="4|9|12"` (two by two, three by three, four across by three down). The older `page-size` and `columns` still work and set the pockets of a sheet. Clicking a card opens it.

`view="binder"`では、実物のように2枚のシートが向かい合って開いたバインダーを表示します。シートは透明か黒で、1枚に少し光沢のある透明プラスチックのポケットが9つ（3×3）あり、それぞれにカードが1枚入ります。リング側の縁には穴が一列に開いています。Next（次へ）とPrevious（前へ）でページがめくれます。シートが綴じ目を軸に曲がりながら動き、行きも戻りも裏側のポケットが見えます。各設定は表示の下にボタンの列として並び、アドレスにも入ります。`binder="ring|zip"`はリング式かファスナーとつまみ付き、`cover="green|black|teal|navy|red"`は無地の表紙、`sheet="clear|black"`はシート、`pockets="4|9|12"`はポケットの数（2×2、3×3、横4×縦3）です。以前からの`page-size`と`columns`も使え、シート1枚のポケットを設定できます。カードをクリックすると開きます。

```html
<fuda-collection view="binder" binder="zip" cover="navy" sheet="black" pockets="12"></fuda-collection>
<script type="module">
  import '@johnmorrisdotca/fuda-cards/collection-element';
  document.querySelector('fuda-collection').cards = Array.from({ length: 30 }, (_, i) => ({ name: `Card ${i + 1}`, image: `/cards/${i + 1}.jpg` }));
</script>
```

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/binder-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/binder-desk-light.webp" alt="A ring binder open on two sheets of nine pockets each, with the binder, cover, sheet and pocket choices under it.">
</picture>
<br><em>The binder, with the choices under it.</em>
<br><em>バインダーの下に設定の選択肢が並びます。</em>

## Zoom, Fit and move / ズーム、全体表示、移動

Under each view sit the `@johnmorrisdotca/kazoku-ui` view controls: **−**, the zoom as a number (the one number on the bar, always the true one; a press goes back to Fit), **+** and **Fit**; **More** adds four arrows to move the view. Ctrl or Command with the wheel (or a trackpad pinch) and a two-finger pinch zoom about the pointer; zoomed in, a drag or the wheel moves the view, even when the drag starts on a card; the keys `+`, `−` and `0` work with the view focused. **Fit** shows every card the view draws. The wall, story and atlas open at half size or larger so a card can be read, and the others open at Fit. A tap or click on a card still opens it, and zooming, moving or paging never resets the other. Add the boolean `address` attribute to keep the zoom, the display, the fan, the landing, Animate and Speed in the page address (`?view=fan&fan=open&land=face-down&zoom=2`); a link to it opens the same view. Set `--fuda-stage-height` on the element to change the height of the view (default: the window height less 440 px, between 300 and 620 px) so the controls stay on screen.

各表示の下に`@johnmorrisdotca/kazoku-ui`の表示操作が並びます。**−**、現在の倍率を示す数値（バーにある数値はこれ1つで、常に実際の倍率を示します。押すとFitに戻ります）、**+**、**Fit**です。**More**で表示を移動する4方向の矢印が出ます。CtrlかCommandを押しながらホイールを回すか、トラックパッドや画面で2本指のピンチをすると、ポインターを中心にズームできます。拡大中はドラッグやホイールで表示を移動でき、カードの上からドラッグを始めても動きます。表示にフォーカスしていれば`+`、`−`、`0`も使えます。**Fit**では、その表示が描くすべてのカードが収まります。ウォール、ストーリー、アトラスはカードを読めるように半分以上の大きさで開き、ほかの表示はFitで開きます。カードはタップやクリックで開けます。ズーム、移動、ページめくりは、どれを行ってもほかの操作の状態をリセットしません。真偽値の`address`属性を付けると、ズーム、表示、扇、着地、アニメーション、速度がページのアドレスに入り（`?view=fan&fan=open&land=face-down&zoom=2`）、リンクから同じ表示を開けます。操作が画面内に収まるよう、要素の`--fuda-stage-height`で表示の高さを変えられます（初期値はウィンドウの高さから440 pxを引いた値で、300〜620 pxの範囲です）。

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

- **Early prototype.** Classic, sport and cosmic are exploratory CSS designs, not historically researched recreations or photorealistic materials. The case and rotating displays use CSS perspective rather than fully modelled 3D devices; the atlas is a zoomable, movable plane rather than an unbounded or virtualised canvas.
  <br>**開発初期の試作品。** Classic、sport、cosmicはCSSで試作したデザインで、史料に基づく再現や、写真のようにリアルな素材の表現には至っていません。ケースと回転する表示では、機器全体を3Dでモデリングする代わりにCSSで遠近感を出しています。アトラスは拡大や移動ができる平面で、範囲が無限に広がったり、表示を仮想化したりするキャンバスではありません。
- **Tested in headless Chromium only,** drawing in software, at a desk and a phone size. A real phone, Safari and Firefox are not tested, and nothing measures a real GPU.
  <br>**テストはヘッドレスChromiumのみです。** デスクトップとスマートフォンの画面サイズで、ソフトウェア描画を使って確認しています。実機のスマートフォン、Safari、Firefoxではテストしておらず、実際のGPUでの計測も行っていません。
- **Wear** is not drawn on the images of a collection or on the cards under a stack's top card.
  <br>**傷み**は、コレクション内の画像や、山の一番上より下にあるカードには描きません。
- **Images are yours.** Fuda hosts none; a missing image or failed request is reported in the demo's page.
  <br>**画像は利用者のものです。** Fudaは画像を配信しません。画像が見つからない場合や取得に失敗した場合は、デモのページに表示します。
- Scanned-card import, collection-wide filters, editing, large-collection virtualisation and assistive-technology testing are on the roadmap. [Feature roadmap](docs/feature-roadmap.md)
  <br>スキャンしたカードの取り込み、コレクション全体の絞り込み、編集、大きなコレクションの仮想化、支援技術でのテストを予定しています。[機能ロードマップ](docs/feature-roadmap.md)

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

Open work includes API and scanned-card importers, collection filters, live Hako devices, researched period designs, configurable case geometry, large-collection virtualisation and testing in more browsers and on real phones. The live 3D demo already shows Uchusen Rockets in framed cards and in a binder. [Feature roadmap](docs/feature-roadmap.md)

APIやスキャンしたカードの取り込み、コレクションの絞り込み、Hako Devicesのライブ表示、資料を調べて当時のデザインを再現すること、展示ケースの形を設定できるようにすること、大きなコレクションの仮想化、より多くのブラウザーや実機のスマートフォンでのテストなどが残っています。ライブ3Dのデモでは、すでにUchusen Rocketsをカード枠に収めて表示し、バインダーにも並べています。[機能ロードマップ](docs/feature-roadmap.md)

## Architecture / アーキテクチャ

`element.js` is the card and loads the wear and pile code when a card asks for them; `collection-element.js` draws the ten displays; `live-3d.js` is the focus policy for one WebGL context. A page pays only for what it uses. The files and their sizes are in the [architecture guide](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/architecture.md).

`element.js`はカードを描き、カードが必要とする場合に傷みや山のコードを読み込みます。`collection-element.js`は10種類の表示を描きます。`live-3d.js`は、1つのWebGLコンテキストをどのカードが使うか、フォーカスに応じて決めます。ページにかかる負荷は、使う機能の分だけです。ファイルとサイズは[アーキテクチャのガイド](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/architecture.md)にあります。

## Documentation / ドキュメント

| Guide / ガイド | What it covers / 内容 |
|---|---|
| [Getting started](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/getting-started.md) | A first card, a stack, a worn card and a collection<br>最初のカード、カードの山、使い込んだカード、コレクション |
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

ここでの作業の進め方は[AGENTS.md](AGENTS.md)を参照してください。変更ごとのボードのチケット、Git worktree、Conventional Commits、プッシュのたびに上記のチェックが必要です。テストでは`test/e2e/support.mjs`の`launch()`からだけブラウザーを起動し、ヘッドレスモードとソフトウェア描画で動かします。ドキュメントは、それに対応するコードと一緒に変更します。属性を変えたら、そのガイド、日本語版、変更履歴も同じ変更に含めます。

## Changes / 変更履歴

Every release, dated, is in [CHANGELOG.md](CHANGELOG.md).

すべてのリリースは、日付とともに[CHANGELOG.md](CHANGELOG.md)に記載しています。

## The family / パッケージファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Fuda Cards is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Fuda Cards.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## Licence / ライセンス

MIT, Copyright (c) 2026 John Morris: see [LICENSE](LICENSE). The pictures the demos show belong to their owners and are credited in [NOTICE.md](NOTICE.md): the Starship still is CC BY 4.0 (Clarence365's model, see [assets/README.md](assets/README.md)), the hockey and baseball pictures are public domain from Wikimedia Commons and The Met, and the Pokémon card images come from TCGdex when the demo opens and are not licensed by this project.

MITライセンスです（Copyright (c) 2026 John Morris）。[LICENSE](LICENSE)を参照してください。デモの画像はそれぞれの権利者に帰属し、クレジットは[NOTICE.md](NOTICE.md)にあります。Starshipの静止画はCC BY 4.0です（モデルはClarence365氏の作品です。[assets/README.md](assets/README.md)を参照してください）。ホッケーと野球の画像はWikimedia CommonsとThe Metから取得したパブリックドメインの画像です。ポケモンのカード画像はデモを開くとTCGdexから取得し、このプロジェクトのライセンスの対象外です。
