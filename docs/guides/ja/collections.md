---
title: コレクション
section: how-to
order: 6
description: fuda-collectionでコレクション全体を10種類の表示で見せます。渡す一覧の入力規則、種類、メタデータ、URLの扱いを説明します。
---

`<fuda-collection>`は、渡した一覧を10種類の表示のどれかで見せ、閲覧者にズームバー、表示の選択、そして表示ごとの設定を用意します。一覧を用意するのは利用側で、Fudaは何も保存せず、アカウントも求めず、指定された画像のURL以外は何も取得しません。

![ウォール表示。カードが横一列に並び、下にズームバーがある](../../images/wall-desk-light.webp)

## カードを渡す

`@johnmorrisdotca/fuda-cards/collection-element`を1回インポートし、`cards`**プロパティ**を設定します（配列は属性にできません）。

```html
<fuda-collection view="wall" theme="light"></fuda-collection>
<script type="module">
  import '@johnmorrisdotca/fuda-cards/collection-element';
  document.querySelector('fuda-collection').cards = [
    { id: 'a', name: 'Alpha', image: '/cards/alpha.jpg', backImage: '/cards/alpha-back.jpg' },
    { id: 'b', name: 'Bravo', image: '/cards/bravo.jpg', metadata: { set: 'Base', year: 1999, number: '2' } },
    { id: 'c', name: 'Console', image: '/cards/console.jpg', kind: 'object' },
  ];
</script>
```

`CollectionCardInput`の配列、または`cards`配列を持つオブジェクトを代入します。各項目には`name`と、画像のURL（`image`）が必要です。独自のデザインには、枠を含む画像全体を指定します。IDには空白だけの文字列や重複する文字列は使えません。`id`を省略すると0から数えた位置が使われます。プロパティを読み取ると、IDが付いた正規化済みの`CollectionCard`の配列が返ります。`backImage`を省略すると、デッキでは紺色の裏面を使います。カードに裏面画像を指定すると、詳細画面で裏面を表示できます。

## 先に一覧を検査する

`parseCollection`は、要素が実行する検査と同じもので、ファイルを渡す前に自分で実行できるように公開されています。画像の相対URLと絶対URLの書式を調べ、正規化した一覧を返すか、問題の項目を示す`Error`を投げます。代入に失敗した場合は、元の一覧が残ります。

```ts
import { collectionKinds, collectionViews, isCard, parseCollection, randomDrawIndex } from '@johnmorrisdotca/fuda-cards/collection';

const cards = parseCollection({ cards: [
  { name: 'Alpha', image: '/a.jpg' },
  { id: 'console', name: 'Console', image: '/c.jpg', kind: 'object' },
] });
console.log(cards.map((card) => `${card.id}:${isCard(card)}`).join(' '));
console.log(collectionKinds.join(' '), collectionViews.length);
console.log(randomDrawIndex(cards, 0, 'cons', () => 0));
try { parseCollection([{ name: 'No picture' }]); } catch (error) { console.log((error as Error).message); }
// 0:true console:false
// card object 10
// 1
// Card 1 needs a name and image URL.
```

`randomDrawIndex(cards, current, filter, random?)`は、名前にフィルターの文字を含むカードから1枚を選び、ほかに一致があるときは現在のカードを避けます。一致がなければ`null`です。`movePage(index, length, pageSize, delta)`は、`delta`ページ先のページの最初の位置を返し、端では回り込みます。

## 種類

`kind`は項目が何かを表し、`"card"`（初期値。この項目ができる前に書かれたコレクションも、すべてカードとして扱われます）か`"object"`です。カードは平らで薄く裏があるので、3Dで回り、後ろから見え、山から取り出すと裏返しで着地します。オブジェクトは、ゲーム機のようなカードではないものの画像で、裏も厚みもないので、裏返ることはなく、いつも表向きに着地します。カードを1枚も含まないコレクションでは、角度、傾き、自動回転は出ず、URLにも角度が含まれません。混在するコレクションでは、操作はカードのためにあり、オブジェクトは閲覧者に正対したままです。オブジェクトも、扇状に開くことや山から取り出すことはできます。

## メタデータ

`metadata`は任意で、`set`、`number`、`edition`、`condition`、`grade`、`notes`（文字列）と、`year`、`quantity`（整数。`year`は0以上、`quantity`は1以上）を持てます。詳細画面には、入力した項目のうち空欄を除いた情報が表示されます。

## 10種類の表示

| `view` | 表示 | 表示の種類 |
|---|---|---|
| `deck` | 重ねたデッキ | 山と、その脇にもう1つの山 |
| `rolodex` | ロロデックス | カルーセル |
| `binder` | バインダーのページ | ポケット付きのシート |
| `case` | 展示ケース | ひな壇に並べたカード |
| `random` | ランダムに引く | 山。引くボタンは名前で絞り込める |
| `story` | 縦スクロール | カード名付きの縦一列 |
| `wall` | スライドするギャラリーウォール | 額に入れたカードが横一列 |
| `spotlight` | スポットライト・カルーセル | 円形の台に照らされた1枚と最大4枚のカード |
| `atlas` | カードテーブル | すべてのカードを1つの平面に並べる |
| `fan` | カードの扇 | 手札 |

161枚以上の場合、カードテーブルは表示範囲とその周りの画像だけを描きます。全体表示では、すべての位置が見えます。位置をタップすると、その項目の詳細が開きます。「Previous」「Next」で項目を選び、全体表示にフォーカスしてEnterキーを押しても開けます。画像を見るには拡大してください。

![スマートフォンのロロデックス表示。3枚のカードが手札のように傾いている](../../images/rolodex-phone-light.webp)

上のボタンで表示を選びます。矢印キーでボタンを移動できます。**デッキの表示**でジュークボックスを選ぶと、隣のカードを中央に移せます。カードめくりでは1枚ずつめくれます。以前の`jukebox`と`tower`のリンクはデッキの山を開きます（`collectionViewAliases`）。

バインダーとケースでは`page-size`（1〜100枚）と`columns`（1〜10列）を指定できます。ケースは10段に収まるように列を増やします。画面の下で段数と列数を選ぶと、閲覧中の1ページの枚数を変えられます。傾き、すき間、段の高さ、重なり、ふた、枠、照明、カードケースも選べます。

縦スクロールとカードめくりは上下キーで、ギャラリーとカルーセルは左右キーで移動します。カルーセルの中央のカードを選ぶと詳細が開きます。閉じると元の位置に戻ります。

## URLとテーマ

真偽値の`address`属性を付けると、表示の種類、表示操作の設定、扇、着地、アニメーションのオン・オフと速度、バインダーの設定がURLに保存されます。たとえば、`?view=binder&binder=zip&cover=navy&sheet=black&pockets=12`を開くと、同じ設定のバインダーが表示されます。`theme="light"`か`theme="dark"`で配色を指定できます。初期設定では閲覧者の設定に従います。`--fuda-stage-height`で表示の高さを指定できます。初期値はウィンドウの高さから440 pxを引いた値で、300〜620 pxの範囲に収まります。

## コレクションでのライブ3D

`collection.live = { cards: live, item: (card) => itemFor(card) }`と設定すると、どの表示でも、フォーカスされたカードが3Dで回ります。[カード内のライブ3D](live-3d.md)を参照してください。山とバインダーの詳細は[バインダーと山](binder-and-piles.md)にあります。
