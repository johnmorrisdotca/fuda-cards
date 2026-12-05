# Card materials and stacks

The table records nominal thicknesses from makers and published standards. Holder ratings are maximum capacities. The card sizes and material choices were first documented on 2026-11-02. The PVC and metal additions and updated sources were checked on 2026-12-06.

**Units.** Card stock uses `pt` for one thousandth of an inch, or 0.0254 mm. Convert point sizes by multiplying by 0.0254 mm per point. [NIST, SI Units — Length](https://www.nist.gov/pml/owm/si-units-length)

Use `material="<id>"` to set the thickness and the edge colour. `thickness` in millimetres overrides the material, and `--fuda-edge` overrides the colour. The default without a material or thickness is 0.325 mm, the listed black-core playing-card thickness.

| id | Material | Thickness (mm) | Source | What the source says |
|---|---|---|---|---|
| `paper-250` | Card stock, 250 gsm (11 pt) | 0.28 | [Qin Printing, Custom Playing Card Printing](https://www.qinprinting.com/poker-card-printing/) | Premium Cardstock, 250gsm, 0.28mm, 11pt |
| `paper-310-black-core` | Playing-card stock, black core, 310 gsm (13 pt) | 0.325 | [Qin Printing, Custom Playing Card Printing](https://www.qinprinting.com/poker-card-printing/) | Black Core Paper, 310gsm, 0.325mm, 13pt |
| `paper-350` | Heavy card stock, 350 gsm (16 pt) | 0.405 | [Qin Printing, Custom Playing Card Printing](https://www.qinprinting.com/poker-card-printing/) | Premium Cardstock, 350gsm, 0.405mm, 16pt |
| `plastic-id1` | Plastic bank-size card (ID-1, PVC) | 0.76 | [ISO/IEC 7810:2003, Identification cards](https://www.iso.org/standard/31432.html) | The published abstract gives a nominal thickness of 0.76 mm for ID-1. |
| `plastic-pvc-0.31` | Matte PVC playing-card stock | 0.31 | [Kuo Kau Paper Products, Custom Plastic Poker Cards](https://www.kkplayingcard.com/en/product-713063/Custom-Plastic-Playing-Cards-with-P107-Poker-Size-Plastic-Box-Chocolate-Brand-Promotional-Tool-CPA027P107-A-CPA031P107-A.html) | White matte PVC, 0.31 mm. |
| `card-35pt` | Thick trading card, 35 pt | 0.889 | [Ultra PRO, 35PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/35pt-uv-one-touch-magnetic-holders-5ct) | holds standard cards (2-1/2" x 3-1/2") up to 35pt in thickness |
| `card-55pt` | Thick trading card, 55 pt | 1.397 | [Ultra PRO, 55PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/55pt-uv-one-touch-magnetic-holder) | holds standard cards (2-1/2" x 3-1/2") up to 55pt in thickness |
| `card-75pt` | Thick trading card, 75 pt | 1.905 | [Ultra PRO, 75PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/75pt-uv-one-touch-magnetic-holder) | holds standard cards (2-1/2" x 3-1/2") up to 75pt in thickness |
| `card-100pt` | Thick trading card, 100 pt | 2.54 | [Ultra PRO, 100PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/100pt-uv-one-touch-magnetic-holder) | holds standard cards (2-1/2" x 3-1/2") up to 100pt in thickness |
| `card-130pt` | Thick trading card, 130 pt | 3.302 | [Ultra PRO, 130PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/130pt-uv-one-touch-magnetic-holder) | holds standard cards (2-1/2" x 3-1/2") up to 130pt in thickness |
| `card-180pt` | Thick trading card, 180 pt | 4.572 | [Ultra PRO, 180PT ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/180pt-uv-one-touch-magnetic-holder) | holds standard cards (2-1/2" x 3-1/2") up to 180pt in thickness |
| `booklet-175pt` | Booklet card, 175 pt | 4.445 | [Ultra PRO, 175PT Vertical Booklet Card ONE-TOUCH Magnetic Holder](https://ultrapro.com/products/175pt-vertical-booklet-card-uv-one-touch-magnetic-holder) | "Sized to fit Vertical Booklets up to 175pt thickness" |
| `aluminium-0.8` | Anodised aluminium card | 0.8 | [Live Free or Die Laser Engraving, Anodized Aluminum Business Cards](https://livefreelaser.com/products/custom-laser-engraved-aluminum-business-cards) | The heavy-duty option is 0.8 mm. |
| `steel-0.5` | Stainless steel card, 0.5 mm | 0.5 | [My Metal Business Card, Metal Business Card Thickness Guide](https://mymetalbusinesscard.com/blog/metal-business-card-thickness-guide/) | "our standard metal business card thickness is 0.5mm"; "A 0.5mm stainless steel business card" |
| `brass-0.5` | Brass card | 0.5 | [Pure Metal Cards, Standard Brass Cards](https://www.puremetalcards.com/order-cards/brass-gold-cards/standard-brass-gold-cards/) | The maker lists brass as the metal and offers a 0.5 mm thickness. |
| `copper-0.5` | Copper card | 0.5 | [Pure Metal Cards, Copper Brushed Cards](https://www.puremetalcards.com/order-cards/copper-cards/copper-brushed-cards/) | The maker offers brushed copper cards in 0.5 mm. |
| `titanium-0.8` | Titanium card | 0.8 | [Pure Metal Cards, Brushed Titanium Cards](https://www.puremetalcards.com/order-cards/titanium-cards/brushed-titanium-cards/) | The maker specifies 0.8 mm for brushed titanium cards. |

How to read the table:

- The three paper stocks are a card printer's published calipers for playing-card and card stock. A real deck varies by maker and finish.
- The thick trading cards by point size (`card-35pt` to `card-180pt`) take the largest thickness Ultra PRO says its holder for that size holds ("up to"). A card sold as a given point size is at most that thick. A holder's limit is the maker's own number for a card of that size; it is not a measurement of one particular card.
- `plastic-id1` uses the nominal 0.76 mm thickness in the public abstract of ISO/IEC 7810:2003. The PVC playing-card option has its own maker specification of 0.31 mm.
- The metal presets select one maker-listed thickness for each material. To use another thickness with the same edge colour, set `thickness` alongside `material`.

Patch or relic cards and graded-card slabs need a reliable measurement for the item itself before they can be added.

A 52-card stack of 250 gsm stock at 0.28 mm is about 14.6 mm high. The same stack in the default 0.325 mm black-core stock is 16.9 mm high.

## Stacks

`stack="N"` draws N cards, N from 1 to 1000. The height is N times a card's thickness, to scale: 52 cards of 0.325 mm are 16.9 mm. The count is free; these presets have a source:

| id | Preset | Cards | Source | What the source says |
|---|---|---|---|---|
| `deck-52` | Playing cards, 52 | 52 | [Bicycle Cards, Basics of Poker](https://bicyclecards.com/how-to-play/basics-of-poker) | Standard poker pack. |
| `deck-54` | Playing cards with two jokers, 54 | 54 | [Bicycle Cards, Basics of Poker](https://bicyclecards.com/how-to-play/basics-of-poker) | Standard 52-card pack with two additional jokers. |
| `pokemon-deck` | Pokémon TCG deck, 60 | 60 | [Pokémon Support, Trading Card Game products](https://support.pokemon.com/hc/en-us/articles/360001024394-What-types-of-Trading-Card-Game-products-are-available) | A preconstructed deck contains 60 cards. |
| `pokemon-booster` | Booster pack, about 10 | 10 | [Pokémon Support, Trading Card Game products](https://support.pokemon.com/hc/en-us/articles/360001024394-What-types-of-Trading-Card-Game-products-are-available) | The preset represents the 10 game cards. The pack also includes an Energy card and a code card. |

How a stack is drawn (one 3D context, no loop):

- The top card is the live `<fuda-card>`. Under it, the whole stack is one block whose edge is the material's colour with a fine line for each card.
- With messiness above 0, the `stack-depth` cards under the top one (10 unless said, at most 52) are drawn as flat stills: no art, no text, nudged and turned from a seed. Their places depend on their number from the bottom, so a card put on top moves none of those under it. A neat stack (`stack-messiness="0"`) draws no stills.
- Nothing animates: no timer, no animation frame, no CSS animation. A test checks that a 52-card stack at rest draws and requests no frames (`test/e2e/stack.e2e.mjs`).
- Attributes: `stack` (count), `stack-messiness` (0 to 1, default 0.3), `stack-seed` (a whole number, default 1), `stack-depth`. The element reads `stackCount` and `stackHeight` (millimetres). The package exports `cardMaterials`, `cardMaterial`, `stackPresets`, `stackHeightMm` and `stackLayout`.

The idea of a pile that goes from neat to messy from a seed, and its three parameters (messiness, seed, depth), come from [toranpu](https://github.com/johnmorrisdotca/toranpu) (`pileLayout` in `src/ui/layout.ts`, `<toranpu-pile>`, MIT). The code here is written again for a stack with a true thickness. Sharing the maths between the two packages is proposed to kazoku-ui.
