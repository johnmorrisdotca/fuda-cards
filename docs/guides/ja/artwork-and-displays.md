---
title: 画像、コレクションビューアー、表示の種類
section: how-to
order: 15
description: 動く画像、ライブ3D、コレクションビューアー、表示の種類、バインダーのページ、ズームを説明します。
---

## 画像を動かす

スロットに`<img>`を入れたカードに`motion="pan"`を設定すると、縦長の画像でAnimateボタンが使えます。画像の隅に小さな再生または一時停止の印が付き、押せる範囲は48 px四方です。アクセシブルな名前は「Animate the picture」で、`aria-pressed`は画像が動いているかを示します。初期状態では、画像の一部を切り出した静止画が表示されます。動いた状態で始めるには真偽値の`playing`属性を付けます。カードを使う側で`playing`を付け外しして状態を制御できます。`--fuda-focus-x`と`--fuda-focus-y`（たとえば`50%`と`20%`）で画像の注目点を選びます。`pan-direction="up"`は下端から始まり、初期設定では下に向かいます。初期設定では画像が往復し、`pan-loop="restart"`を指定すると同じ方向に繰り返します。`--fuda-pan-duration`（たとえば`16s`）は片道の時間です。表示枠の幅いっぱいに画像を合わせたときに画像が枠より縦長にならなければ、上下に動ける距離がないこともあります。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Starship" motion="pan" pan-direction="down" style="--fuda-pan-duration: 16s">
  <img src="starship.jpg" alt="Starship">
</fuda-card>
```

**フォーカスしたときの自動再生。** `autoplay="focus"`を付けると、マウスが乗っているカード、キーボードでフォーカスしているカード、またはタッチ画面で最後にタップしたカードの画像が自動で動きます。フォーカスが移ると元のカードは静止画に戻るため、1列やグリッドに並べても動くのは一度に1枚だけです。`prefers-reduced-motion: reduce`では自動再生が始まりません。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Starship" motion="pan" autoplay="focus">
  <img src="starship.jpg" alt="Starship">
</fuda-card>
```

詳しくは[動きと回転](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/motion-and-spin.md)を参照してください。

## カード内のライブ3D

カードには、フォーカスがある間だけ回るライブ3Dのモデルを入れられます。`createLiveCards({ load: () => import('three') })`のインスタンスを1つ作ると、ページで1つのWebGLコンテキストを共有できます。各カードに静止画を用意すると、3Dコードは最初にフォーカスされるまで待ちます。カード1枚には`live.add(card, item, { still })`を使い、コレクションでは`collection.live`に代入します。ガイドには、シーン全体と両方の組み込み方が載っています。[ライブ3Dのガイド](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/live-3d.md) · [ロケットのデモ](https://johnmorrisdotca.github.io/fuda-cards/demo/live-3d.html)

## コレクションビューアー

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

一覧を渡す前に`parseCollection`で確かめられます。要素も同じ検査を行います。

```ts
import { parseCollection } from '@johnmorrisdotca/fuda-cards/collection';

console.log(parseCollection([{ name: 'Alpha', image: '/a.jpg' }]).map((card) => card.id).join(' '));
// 0
```

コレクション、種類、メタデータは[コレクション](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/collections.md)に、入力について今後予定している機能は[docs/collection-input.md](../../collection-input.md)にまとめています。

## 表示の種類

`view`には`deck`、`rolodex`、`binder`、`case`、`random`、`story`、`wall`、`spotlight`、`atlas`、`fan`を指定できます（0.8.0で廃止された`jukebox`と`tower`は、今もデッキを開きます）。バインダーとケースでは、`page-size`で1ページの枚数（1〜100枚）、`columns`で列数（1〜10列）を指定します。ケースは画面に合わせて縮小され、スマートフォンでも最大10列を表示できます。ランダム表示ではカード名で引く対象を絞り込めます。一致するカードがなければ、引くボタンは無効になります。

**表示を選ぶ。** 10種類の表示は、上部に並ぶボタンで選びます。各ボタンは高さ48 px以上で、レイアウトを表す小さな絵と名前があり、選べるのは一度に1つです。スマートフォンでは1行に4個ずつ折り返し、デスクトップでは1行に6個並びます。ラジオグループなので、Tabキーで一度だけ止まり、矢印キーで選択を変えられます。ドロップダウンはありません。配色は見る人のライトまたはダークの設定に従います。配色を指定するには`theme="light"`または`theme="dark"`を使います。

**デッキとほかの山。** 2種類の表示ではカードの山を描き、3Dで回したり、扇状に開いて閉じたり、取り出したカードを脇の山に置いたりできます。重ねたデッキ（`view="deck"`）と「ランダムに引く」です。「カードの扇」は同じ山の扇だけを見せます。ロロデックスとスポットライト・カルーセルは、カードを積み重ねずに広げて並べるカルーセルです。`view="deck"`では最大10枚のデッキを、シードで決まる少し乱れた並び（`deck-messiness`は0〜1、初期値は0.3、シードは`deck-seed`）で描き、その脇に山を置きます。**Next**（次へ）を押すと、デッキの一番上のカードが持ち上がって飛び、反対側の山に着地します。**Previous**（前へ）で戻ります。着地は`deck-land="face-up"`（初期値）か、`face-down`（裏返し）を選べます。裏返しでは、ページをめくるように縦軸を中心に横向きに裏返り、脇の山にカードの`backImage`が見えます。画像がなければ、パッケージ自前の紺色の裏面が見えます。絵が上下逆になって着地することはありません。0.6.0の値`upside-down`も引き続き使え、`face-down`と同じ意味です。動きの軽減が有効なら、カードは飛ばずに移動します。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/deck-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/deck-desk-light.webp" alt="The deck display: a deck of cards with a pile beside it showing the backs of the cards taken off.">
</picture>
<br><em>重ねたデッキから取り出したカードが、裏返って脇の山に載っています。</em>

**扇。** どの山も、表示のすぐ下にある**Fan**ボタン（または`fan="open"`）で扇状に開いたり閉じたりできます。最大10枚がトランプの手札のように弧状に広がり、各カードの大部分が見えます。閉じると各カードが元の位置にぴったり戻ります。デッキの脇の山は場所を空けるように移動し、スマートフォンでも開いた扇全体が表示に収まります。`view="fan"`は同じ山の扇だけを見せます。現在のカードから`fan-size`枚（2〜10枚）を広げ、Nextを押すと、広げる範囲が先に進みます。扇の状態はアドレスに入ります（`?fan=open`）。

**アニメーション。** 扇の開閉、カードの取り出し、次のカードへの移動（ロロデックス、スポットライト、扇）、バインダーのページめくり、表示の切り替えには動きがあります。ウォール、ストーリー、アトラスでは、移動先のカードまで表示がパンします。`animate="off"`ですべての動きを止められます（どの操作も同じ位置にすぐ移ります）。`speed="slow"`または`"quick"`を指定すると、すべての動きの時間が長くなったり短くなったりします。属性を省くと`animate`は**オン**になります。0.6.0のようにすぐ切り替えるには`animate="off"`を指定してください。見る人の動きの軽減の設定が常に優先されます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wall-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wall-desk-light.webp" alt="The sliding gallery wall display: cards hung in a row with the zoom bar under them.">
</picture>
<br><em>スライドするギャラリーウォールです。</em>

## バインダーのページ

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
<br><em>バインダーの下に設定の選択肢が並びます。</em>

## ズーム、全体表示、移動

各表示の下に`@johnmorrisdotca/kazoku-ui`の表示操作が並びます。**−**、現在の倍率を示す数値（バーにある数値はこれ1つで、常に実際の倍率を示します。押すとFitに戻ります）、**+**、**Fit**です。**More**で表示を移動する4方向の矢印が出ます。CtrlかCommandを押しながらホイールを回すか、トラックパッドや画面で2本指のピンチをすると、ポインターを中心にズームできます。拡大中はドラッグやホイールで表示を移動でき、カードの上からドラッグを始めても動きます。表示にフォーカスしていれば`+`、`−`、`0`も使えます。**Fit**では、その表示が描くすべてのカードが収まります。ウォール、ストーリー、アトラスはカードを読めるように半分以上の大きさで開き、ほかの表示はFitで開きます。カードはタップやクリックで開けます。ズーム、移動、ページめくりは、どれを行ってもほかの操作の状態をリセットしません。真偽値の`address`属性を付けると、ズーム、表示、扇、着地、アニメーション、速度がページのアドレスに入り（`?view=fan&fan=open&land=face-down&zoom=2`）、リンクから同じ表示を開けます。操作が画面内に収まるよう、要素の`--fuda-stage-height`で表示の高さを変えられます（初期値はウィンドウの高さから440 pxを引いた値で、300〜620 pxの範囲です）。
