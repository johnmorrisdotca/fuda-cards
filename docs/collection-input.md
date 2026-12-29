# Collection input

The collection viewer accepts a JavaScript array or an object containing a `cards` array. To use a JSON file, parse it and pass its result to `parseCollection` or assign it to the element's `cards` property.

## Sources

- A JSON file, a JavaScript array or object supplied by the host, and data fetched from an API by the host.
- Adapters can map different external APIs and collection exports into Fuda's common card format. The host controls authentication, fetch, refresh and error handling; Fuda does not require a server or assume an external service.
- Supply a `name` and front `image` URL for each record. The browser requests the images, and the displays can show a fallback when a request fails. The reverse image, `backImage`, is optional.

## Card data

An example supported collection format:

```json
{
  "version": 1,
  "name": "Rocket collection",
  "cards": [
    {
      "id": "starship-v3",
      "name": "Starship Block 3",
      "image": "https://example.com/starship-front.jpg",
      "backImage": "https://example.com/starship-back.jpg",
      "kind": "card",
      "metadata": { "year": 2026, "number": "001" }
    }
  ]
}
```

- **What an item is.** `kind` is `"card"` (the default: a collection written without it is all cards, as before) or `"object"`. A card is flat and thin with a back, so it turns in 3D, can be seen from behind and lands turned over when taken off a pile. An object is a picture of a thing that is not a card (a games console, a trophy): it has no back and no thickness, so it never turns over, is never seen edge-on or from behind, and always lands facing up. No angle, tilt, Auto-turn or "turned over" landing is offered for a collection with no card in it, and an angle in the address is dropped. In a mixed collection the controls are there for the cards, and the objects stay square to the reader. Objects can still be fanned open (a flat layout) and taken off a pile (they fly across and land facing up). A real 3D object would be a third kind, once an item can carry one.
- Supply the finished front and back pictures for a custom design, including any frame. For interactive artwork, use the host's `collection.live` callback to choose the scene for each item.
- Keep collector details optional: set, year, card number, edition, condition, grade, quantity, notes, and other metadata. Do not assume every item has a market price or grade.
- Use unique, non-blank string ids. Without an id, the parser uses the item's zero-based position. `parseCollection` checks the whole input, including the syntax of relative and absolute image URLs. A failed assignment keeps the previous collection.
- Inspection shows the supplied collector details as text. A card can show its reverse image. An object always shows its front.
- Allow host-supplied visual content, including interactive 3D elements, in addition to serializable image references; JSON alone cannot contain a live 3D viewer.
- All ten displays consume the same normalised collection. The Random Draw view filters by name.

The collection demo imports and exports JSON and saves named collections in browser-local storage. Hosts provide their own accounts, storage and sync when needed.

