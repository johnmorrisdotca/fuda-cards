---
title: Collections
section: how-to
order: 6
description: Show a whole collection with fuda-collection, in ten displays, from a list of items you supply, with the input rules, kinds, metadata and the address.
---

`<fuda-collection>` shows a list of items in one of ten displays and gives the reader a zoom bar, a choice of display and, where it makes sense, the options of that display. You supply the list; Fuda stores nothing, asks for no account and fetches nothing except the image addresses you give it.

![The wall display: a row of cards hung side by side with the zoom bar under it](../images/wall-desk-light.webp)

## Give it cards

Import `@johnmorrisdotca/fuda-cards/collection-element` once, then set the `cards` **property** (an array cannot be an attribute):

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

Assign an array of `CollectionCardInput` records or an object with a `cards` array. Each item needs a `name` and an `image` URL. For a custom design, supply the whole picture, including its frame. Ids must be unique, non-blank strings. The parser uses the item's zero-based position when `id` is omitted. Reading the property returns normalised `CollectionCard` records with ids. The deck uses a navy back when `backImage` is omitted. The inspection dialog offers a back view for a card with a back image.

## Check a list first

`parseCollection` is the check the element runs, exported so you can run it on a file before you hand it over. It checks the syntax of relative and absolute image URLs and returns the normalised list or throws an `Error` that names the item. A failed assignment keeps the previous list.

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

`randomDrawIndex(cards, current, filter, random?)` picks a card whose name contains the filter, avoiding the current one when another matches, and gives `null` when none matches. `movePage(index, length, pageSize, delta)` returns the first index of the page `delta` pages away, wrapping round.

## Kinds

`kind` says what an item is: `"card"` (the default, so every collection written before the field existed is still cards) or `"object"`. A card is flat and thin with a back, so it turns in 3D, can be seen from behind and lands turned over when taken off a pile. An object is a picture of a thing that is not a card, such as a games console: it has no back and no thickness, so it never turns over and always lands facing up. A collection with no card in it offers no Angle, Tilt or Auto-turn, and drops an angle from the address. In a mixed collection the controls are there for the cards and each object stays square to the reader. Objects can still be fanned open and taken off a pile.

## Metadata

`metadata` is optional and has `set`, `number`, `edition`, `condition`, `grade` and `notes` (strings), and `year` and `quantity` (whole numbers, `year` at least 0 and `quantity` at least 1). Inspection shows the supplied details and skips blank fields.

## The ten displays

| `view` | Display | Kind of display |
|---|---|---|
| `deck` | Overlapping Deck | a pile, with a pile beside it |
| `rolodex` | Rolodex | a carousel |
| `binder` | Binder Pages | sheets of pockets |
| `case` | Convention Display Case | cards on stepped shelves |
| `random` | Random Draw | a pile; the draw button takes a name filter |
| `story` | Vertical Story Scroll | a column of captioned cards |
| `wall` | Sliding Gallery Wall | framed cards in a row |
| `spotlight` | Spotlight Carousel | a lit card on a round stage with up to four neighbours |
| `atlas` | Card Table | all the cards on a plane |
| `fan` | Fan of Cards | a hand |

Above 160 items, the Card Table draws pictures near the visible area. Fit shows the whole layout. Tap a position to inspect the item, or use Previous and Next to choose one and press Enter on the overview. Zoom in to see the pictures.

![The rolodex display on a phone: three cards leaning like a hand](../images/rolodex-phone-light.webp)

Choose a display with the buttons across the top. Use the arrow keys to move between them. Under **Deck layout**, choose Jukebox to bring a neighbour to the centre or Flip tower to turn one card at a time. The old `jukebox` and `tower` links open the deck's pile (`collectionViewAliases`).

The binder and case take `page-size` (1 to 100 cards) and `columns` (1 to 10). The case adds columns as needed to fit ten shelves. Choose rows and columns below the stage to set the capacity for this session. Adjust the tilt, spacing, row height, overlap, lid, frame, lighting and holders there too.

Use Up and Down in the story and tower. Use Left and Right on the wall and in the carousels. Select the centre card in a carousel to inspect it. Close the detail to resume browsing.

## The address and theme

Add the boolean `address` attribute to keep the display, view controls, fan, landing, Animate, Speed and binder options in the link. For example, `?view=binder&binder=zip&cover=navy&sheet=black&pockets=12` opens the same binder. `theme="light"` or `theme="dark"` sets the colours explicitly. By default they follow the reader's preference. `--fuda-stage-height` sets the view height, which defaults to the window height minus 440 px within a range of 300 to 620 px.

## Live 3D in a collection

`collection.live = { cards: live, item: (card) => itemFor(card) }` makes the card in focus turn in 3D on every display: see [Live 3D in a card](live-3d.md). For the piles and the binder in detail, see [Binders and piles](binder-and-piles.md).
