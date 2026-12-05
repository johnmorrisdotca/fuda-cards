---
title: Materials and stacks
section: how-to
order: 3
description: Give a card the true thickness of real card stock, plastic or metal, and draw a whole deck as one stack, with a messiness and a seed you control.
---

A Fuda card has a thickness, and a stack of cards is as high as its count times that thickness. Both are drawn to scale at the 63 mm wide card size, so a deck of 52 looks as tall as a deck of 52 is.

![A card 4.5 mm thick, turned so its edge shows, on a phone](../images/thick-phone-light.webp)

## Thickness

`thickness` is in millimetres. The default is `0.325` (a playing card's black-core stock, 13 pt, exported as `DEFAULT_CARD_THICKNESS_MM`); `0` is a flat card. A `material` takes the thickness, and the edge colour, of a real stock, and `thickness` still overrides it.

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Thin" thickness="0.3"></fuda-card>
<fuda-card title="Trading card, 130 pt" material="card-130pt"></fuda-card>
<fuda-card title="Metal" material="steel-0.5"></fuda-card>
```

Fuda groups the materials into paper, plastic, thick trading-card stock and metal. The plastic choices include `plastic-pvc-0.31` for playing cards. The metal choices include `brass-0.5`, `copper-0.5` and `titanium-0.8`. The materials table lists each thickness and its source. [Sourced materials](../materials.md)

```ts
import { cardMaterials, mmPerPoint } from '@johnmorrisdotca/fuda-cards';

const thick = cardMaterials.filter((material) => material.group === 'thick-card');
console.log(thick.length, thick[0].id, thick[0].thicknessMm);
console.log(130 * mmPerPoint);
// 7 card-35pt 0.889
// 3.302
```

The edge colour is a look, not a measurement. Set `--fuda-edge` on the card to any CSS background to use your own.

### Show a card in a grading holder

You can frame a Fuda card with ordinary HTML and CSS. This label-free example shows the front and side of a holder together, using the 3.16 × 5.32 × 0.27 inch exterior that PSA lists for its 2023 thinner holder. The card inside uses the standard 2.5 × 3.5 inch proportions. [Source notes](../materials.md#relic-cards-and-grading-holders)

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<style>
  .holder {
    display: grid;
    grid-template-columns: minmax(0, 3.16fr) minmax(0, 0.27fr);
    gap: 0.5rem;
    width: min(100%, 16rem);
    margin: 0;
  }
  .holder-front, .holder-side {
    border-radius: 0.35rem;
    background: linear-gradient(135deg, #e3eef4, #a1bbc9);
    box-shadow: inset 0 0 0 1px #637f90;
  }
  .holder-front {
    aspect-ratio: 3.16 / 5.32;
    display: grid;
    align-content: end;
    justify-items: center;
  }
  .holder-front fuda-card { width: calc(100% * 2.5 / 3.16); margin-bottom: 8%; }
  .holder figcaption { grid-column: 1 / -1; }
</style>
<figure class="holder">
  <div class="holder-front">
    <fuda-card title="Ballpark" variant="sport" finish="matte"></fuda-card>
  </div>
  <div class="holder-side" aria-hidden="true"></div>
  <figcaption>Grading holder from the front and side, at the same scale.</figcaption>
</figure>
```

For a loose patch or relic card, measure the card itself and set `thickness` in millimetres. Relic thickness varies by product line. [Topps, Protecting Your Trading Card Collection](https://ripped.topps.com/protecting-trading-card-collection-guide/)

## Stacks

`stack="52"` draws 52 cards: the top card is the live card and the block under it is one piece with a fine line for each card. The count is free, 1 to 1000.

```html
<script type="module">import '@johnmorrisdotca/fuda-cards/element';</script>
<fuda-card title="Deck" material="paper-310-black-core" stack="52" stack-messiness="0.6" stack-seed="7" stack-depth="10"></fuda-card>
```

| Attribute | Range | Default | Meaning |
|---|---|---|---|
| `stack` | 1 to 1000 | 1 | How many cards. |
| `stack-messiness` | 0 to 1 | 0.3 | 0 squared up, 1 very messy. |
| `stack-seed` | whole number | 1 | The same seed lays the same stack the same way. |
| `stack-depth` | 0 to 52 | 10 | How many cards under the top one are laid out nudged and turned. |

A card put on top of the stack moves none of those under it, because each card's place depends on its number from the bottom. The cards under the top one are flat stills with no text, and a stack of 52 draws no more than one of 11. A stack draws nothing while it is at rest, and a test checks that a 52-card stack requests no frames.

`stackPresets` are four counts with a source: two decks of playing cards (52 and 54), a Pokémon deck of 60 and a booster pack of 10. Work out the height of any pile in code without a card on the page:

```ts
import { cardMaterial, DEFAULT_CARD_THICKNESS_MM, stackHeightMm, stackLayout, stackPresets } from '@johnmorrisdotca/fuda-cards';

const stock = cardMaterial('paper-310-black-core');
console.log(stackHeightMm(52, stock?.thicknessMm ?? DEFAULT_CARD_THICKNESS_MM));
console.log(stackPresets.map((preset) => preset.count).join(' '));
console.log(stackLayout(5, { messiness: 0, seed: 1 }).length);
// 16.9
// 52 54 60 10
// 4
```

![The Card Studio showing a deck of 52 cards, messiness slightly up](../images/stack-desk-light.webp)

## Reading a stack from script

`card.stackCount` and `card.stackHeight` (in millimetres) are read-only. To spread a stack open or take a card off it, see [Binders and piles](binder-and-piles.md). The idea of a pile from neat to messy comes from [toranpu](https://github.com/johnmorrisdotca/toranpu).
