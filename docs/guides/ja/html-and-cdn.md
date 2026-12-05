---
title: HTMLとCDN
section: how-to
order: 9
description: ビルドなしでカードをページに置く方法です。jsDelivrまたはunpkgから読み込みます。コレクションとライブ3Dにはインポートマップを使います。
---

カードに必要なのはscriptタグ1つだけです。`<fuda-card>`は自分の小さなモジュールしかインポートしないので、インポートマップはいりません。どちらのCDNもこのパッケージを配信します。`pnpm test:usage`は、下のページをそれぞれ開き、CDNの返事をnpmが作るとおりのパッケージで置き換えて確かめています。

## jsDelivrから

アドレスの終わりに`/+esm`を付けると、jsDelivrはパッケージのサブパスを、依存するものと一緒にまとめて返します。

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Fuda Cards from jsDelivr</title>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/fuda-cards/element/+esm"></script>
  </head>
  <body>
    <fuda-card title="Explorer One" category="ROCKET" variant="cosmic" finish="foil" stack="10" wear="near-mint">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='%23335'/%3E%3C/svg%3E" alt="Explorer One" />
    </fuda-card>
  </body>
</html>
```

## unpkgから

unpkgはパッケージのファイルをそのまま配信します。`?module`を付けると、ブラウザーがたどれるようにインポートを書き換えて返します。

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Fuda Cards from unpkg</title>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/fuda-cards/dist/element.js?module"></script>
  </head>
  <body>
    <fuda-card title="Explorer One" category="ROCKET" variant="sport" finish="matte" material="steel-0.5">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='%23335'/%3E%3C/svg%3E" alt="Explorer One" />
    </fuda-card>
  </body>
</html>
```

## CDNから使うコレクションとライブ3D

`<fuda-collection>`はズームバーにkazoku-uiを使います。jsDelivrのバンドルにはその依存パッケージが含まれます。

```html
<script type="importmap">
{ "imports": {
  "@johnmorrisdotca/fuda-cards/collection-element": "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/fuda-cards/collection-element/+esm"
} }
</script>
<fuda-collection view="binder"></fuda-collection>
<script type="module">
  import '@johnmorrisdotca/fuda-cards/collection-element';
  document.querySelector('fuda-collection').cards = [{ id: 'one', name: 'Example', image: 'one.jpg' }];
</script>
```

ライブ3Dを使うには、`@johnmorrisdotca/fuda-cards/live-3d`と、`createLiveCards`に渡す`three`モジュールのURLを指定します。[ライブ3D](live-3d.md)に設定方法があります。

## インストールしたモジュールを自分で配信する

インストール済みのパッケージを配信する場合は、コレクションをインポートする前に、両方のモジュールのURLをブラウザーに知らせます。相対インポートを解決できるように、各パッケージの`dist`ディレクトリ全体を配信してください。

```html
<script type="importmap">
{ "imports": {
  "@johnmorrisdotca/fuda-cards/collection-element": "/node_modules/@johnmorrisdotca/fuda-cards/dist/collection-element.js",
  "@johnmorrisdotca/kazoku-ui/view-controls/define": "/node_modules/@johnmorrisdotca/kazoku-ui/dist/view-controls/define.js"
} }
</script>
<script type="module">import '@johnmorrisdotca/fuda-cards/collection-element';</script>
<fuda-collection view="binder"></fuda-collection>
```

ライブ3Dを使う場合は、`@johnmorrisdotca/fuda-cards/live-3d`、`@johnmorrisdotca/kazoku-ui/renderer`、`three`のモジュールもインポートマップに追加します。[ライブ3D](live-3d.md) · [バンドラー](bundlers.md) · [フレームワーク](frameworks.md)
