---
title: 裏面、素材、傷み、回転
section: how-to
order: 14
description: 裏面、厚み、素材、山、扇状に開く操作、傷み、カード全体の回転を説明します。
---

## 裏面と厚み

カードを90°より先まで回すと、表面の鏡像ではなく、紺色のFUDAの裏面が見えます。裏からは表面のAnimateボタンが見えず、クリックもできません。裏面はカードそのものの面で、`flipped`を指定した場合も表示されます。

`thickness`をミリメートルで指定するか、`material`を選びます。初期値の`DEFAULT_CARD_THICKNESS_MM`は、13 ptのトランプ用黒芯用紙をもとにした0.325 mmです。平らなカードにするには`thickness="0"`を指定します。表と裏の間の薄い面が縁を形作り、その厚みは要素の幅に合わせて変わります。初期値の厚みでは、幅300 pxのカードの縁は約1.5 pxです。CSSカスタムプロパティ`--fuda-edge`で縁を変えられ、どのCSS背景でも指定できます。表裏を保つために、`filter`はカードの3Dシーンの外側にかけてください。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Thick card" thickness="1.5" flipped></fuda-card>
```

![A card 4.5 mm thick turned to show its edge, on a phone](https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/thick-phone-light.webp)

## 素材と山

`material="<id>"`を指定すると、素材に合わせた厚みと縁の色になります。厚みはメーカーや規格の資料をもとにしており、それぞれ出典があります。11、13、16 ptのカード用紙、銀行カードサイズのプラスチックとPVC製トランプ、35〜180 ptの厚手のトレーディングカード、175 ptの冊子型カード、アルミニウム、ステンレス鋼、真ちゅう、銅、チタンを選べます。`thickness`を併せて指定すると、そちらが優先されます。[docs/materials.md](../../materials.md)には、各素材の厚みと、その出典に書かれていることをまとめています。パッチカードやレリックカードなど、出典が確認できず見送った素材も載せています。

`stack="52"`は指定枚数のカードを、枚数に1枚の厚みをかけた高さの山として描きます（黒芯用紙のトランプ52枚なら16.9 mmです）。枚数は1〜1000枚から選べます。カードスタジオには、出典のあるプリセット（トランプ52枚、52枚にジョーカー2枚を加えたもの、ポケモンの60枚デッキ、10枚入りのブースターパック）があります。カードを回すと山の縁が見え、素材の色で1枚ずつ線が入っています。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Deck" material="paper-310-black-core" stack="52" stack-messiness="0.3" stack-seed="7"></fuda-card>
```

一番上は実際に動くカードです。その下のかたまりは1つのブロックです。`stack-messiness`が0より大きい場合（0で整った状態、1で大きく乱れた状態、初期値は0.3）、一番上のカードの下にある`stack-depth`枚（初期値は10、最大52）を平らな静止画として描き、`stack-seed`をもとに少しずつずらしたり回したりします。同じシードなら同じ山になり、上にカードを重ねても下のカードは動きません。枚数にかかわらず、山は1つの3Dシーンです。静止中は何も描かず、52枚の山が静止中にフレームを要求しないことをテストで確かめています。整った山から乱れた山までを表す考え方とその設定は、[toranpu](https://github.com/johnmorrisdotca/toranpu)の`<toranpu-pile>`に由来します。スクリプトでは、`card.stackCount`と`card.stackHeight`（mm）は読み取り専用です。パッケージは`cardMaterials`、`stackPresets`、`stackHeightMm`、`stackLayout`を公開しています。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/stack-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/stack-desk-light.webp" alt="A stack of 52 cards seen at an angle with a fine line along the edge for each card.">
</picture>
<br><em>少し乱れた52枚のカードの山です。</em>

詳しくは[素材と山](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/materials-and-stacks.md)を参照してください。

## 山を扇状に開く、1枚取り出す

2枚以上のカードの山は、コレクションのデッキと同じように扇状に開き、取り出したカードも同じように着地します。`fan="open"`は最大10枚を弧状に広げ（どのカードも表面と画像を描きます）、閉じると元の位置にぴったり戻ります。`taken-off="3"`は上の3枚を脇の山に置き、その枚数分の厚みで描きます。`card.takeOff()`で一番上のカードを飛ばし、`card.putBack()`で戻します。着地は`deck-land="face-up"`（初期値）で表向き、`"face-down"`で横に裏返って裏面が見える向きになります。`pile-controls`はカードの下に3つのボタン（Fan、Take a card off、Put it back。各48 px以上）を描きます。下に約70 pxの余白を空けてください。`animate="off"`と`speed="slow|quick"`はコレクションと同じです。カードは山と一緒に回り（角度、傾き、自動回転はこれまでどおりです）、開いた扇や脇の山も一緒に回ります。`card.pileBounds`はそれらがカードの外へ広がる距離をカード幅で示します。距離が変わると`fuda-pile`が送られるので、ページ側で表示範囲を合わせられます。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Deck" stack="52" pile-controls></fuda-card>
```

山のコードは別モジュール（`dist/pile-card.js`）です。山に`fan`、`taken-off`、`pile-controls`のどれかを指定したときだけ、`<fuda-card>`が読み込みます。どれも指定していないカードはこれまでどおりに描かれ、このモジュールを要求しません。[バインダーと山](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/binder-and-piles.md)を参照してください。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/fan-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/fan-desk-light.webp" alt="An open fan of ten cards.">
</picture>
<br><em>カードの山を扇状に開いたところです。</em>

## 傷みのあるカード

`wear="lightly-played"`は使い込んだカードを描きます。角のへたり、丸み、欠け、折れ（角折れ）、縁の白化、折れ筋、引っかき傷、小さな斑点、しみ、黄ばみ、中央からずれた印刷を表現します。プリセットにはカードの状態を表す一般的な用語、`mint`、`near-mint`、`lightly-played`、`moderately-played`、`heavily-played`、`damaged`を使います。`perfect`、属性なし、または未定義の名前では、傷みを描きません。`wear-seed`で傷みの位置が決まり、描き直しても同じ見た目になります。`wear-corners`、`wear-edges`、`wear-surface`、`wear-creases`（0〜1）はそれぞれの傷みだけを変え、`wear="0.5"`はすべてを一度に設定します。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Rookie" wear="moderately-played" wear-seed="7"></fuda-card>
```

傷みのないカードの出力は、傷みの機能がないときと1バイトも変わりません。傷みのコードは別モジュールで、傷みを指定したときだけ`<fuda-card>`が読み込みます。[docs/wear.md](../../wear.md)には、状態を表す用語の出典、プリセットとその強さ、各部の傷みの描き方と描かれないものをまとめています。パッケージは`wearPresets`、`wearPreset`、`wearLayout`、`wearLevels`、`wearOutline`、`wearOverlaySvg`をデータとして公開しています。[傷み](https://github.com/johnmorrisdotca/fuda-cards/blob/main/docs/guides/wear.md)も参照してください。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wear-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/fuda-cards/main/docs/images/wear-desk-light.webp" alt="A heavily played card with a folded corner, chipped edges, scratches and a crease.">
</picture>
<br><em>かなり使い込んだカードです。</em>

## カード全体の回転

`card-spin="center"`で中央の縦軸を中心にゆっくり3D回転し、`card-spin="corner"`でスケート選手のように回転します。後者では、左下の角が要素の中央に固定され、その角を通る縦軸を中心に、カードが大きさを保ったまま360°回転し、半回転したところで裏面が見えます。その点を中心に左右に大きく動くので、カードの約3倍の幅と約2倍の高さのステージを用意してください。初期値では180秒で1回転します。`--fuda-card-spin-duration`には`30s`など、正のCSS時間を指定します。`card-spin-direction="reverse"`で逆回転、`card-spin-paused`で現在の角度のまま一時停止し、`card-spin`を外すと回転が止まって元の角度に戻ります。これらの属性は画像の`motion`や`playing`、カードの`flipped`とは独立しています。動きの軽減が有効なときは、回転も裏返すときのアニメーションも止まります。

組み込みのアニメーションの代わりに自分で回転を操作するには、真偽値の`card-view`属性を付け、CSSカスタムプロパティ`--fuda-yaw`と`--fuda-tilt`に角度（たとえば`40deg`）を指定します。回転軸は`card-spin`で選んだ位置です。カードスタジオでは[`@johnmorrisdotca/kazoku-ui`](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui)の表示操作（角度、傾き、自動回転、正面、縮小、2倍、拡大、Fitでの全体表示、パン、ドラッグ、ピンチ。表示の状態はアドレスに保持）を使っています。`--fuda-perspective`（初期値は`1000px`）はカードの遠近感を設定します。

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Explorer" card-spin="center" style="--fuda-card-spin-duration: 30s">
  <img src="rocket.jpg" alt="Explorer rocket">
</fuda-card>
```
