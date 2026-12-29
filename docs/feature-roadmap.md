# Fuda feature roadmap

Status key: [x] implemented at prototype level; [~] partial, requires further work or verification; [ ] not implemented. Do not interpret a checked item as production-ready without browser verification. See `docs/work-log.md` for changes and handoff.

## Core cards and embedding
- [~] Framework-independent TypeScript web components, with plain HTML, React, Angular, Vue and Svelte examples. The package checks build and exercise the examples in CI.
- [~] Custom frame with title, category, description, number, rarity and artwork slot; responsive sizing and accessibility.
- [~] Card front/back and a dedicated flip control. The Card Studio has centre rotation and a full-size corner spin with zoom, Fit and pan. Broader keyboard and focus behavior still needs verification on real devices.
- [~] Materials and stacks (0.4.0): 17 sourced materials and four sourced stack counts (`docs/materials.md`). The references identify the stock, holder capacity or product behind each number. With `stack="N"`, the stack is N times the thickness high, the top card live and the cards under it flat stills from a seed. No frames at rest. Headless Chromium coverage only. The edge colours are illustrative. A live 3D item as the top card waits for the shared renderer (MODULES-55, KAZOKU-UI-9).
- [~] Wear (0.5.0): `wear` presets from mint to damaged and a seed draw soft, rounded, chipped and folded corners, edge whitening, creases, scratches, specks, staining, toning and off-centre print on a card; a perfect card is unchanged and loads no wear code. Headless Chromium only; the visible wear references are documented in docs/wear.md. Not on `<fuda-collection>` images or on the cards under a stack's top card.
- [~] Card back and thickness. A turned card shows its back with a true-scale edge. The default is 0.325 mm. The deck can land cards face down, and inspection can show a supplied reverse image. Browser verification so far covers software Chromium.
- [~] No flash before the card is ready: an undefined `<fuda-card>` and its picture stay hidden with the card's box reserved (one CSS line in the head, README); once defined, the art fades in only after the card is laid out and its images have loaded (0.2.1; headless Chromium desk and phone, e2e `no-reveal`; WebKit cannot draw the front yet).
- [~] Full-card images supplied by collection owner or provider, plus optional reverse.
- [~] Focused image preview, configurable pan direction, duration, looping, auto-start, tap-to-animate and `autoplay="focus"` (the card in focus only; icon-only 48 px button; 0.3.0), reduced motion. Verify browser behavior and handle non-image content.
- [~] Live 3D in cards, one card at a time on one context (MODULES-55): `live-3d` module, budgets enforced, `demo/live-3d.html` (headless Chromium in software only; no real GPU, phone or Safari yet).
- [~] The live 3D demo puts Uchusen Rockets in framed cards and a binder. The Hako Devices demo entries still use still drawings. Interactive device integration and real-device testing remain open.
- [~] Card packs (MODULES-54). The demo opens three generic wrappers and deals sample cards into a stack or fan. One card can show live 3D. Reduced motion shows the full pack at once. Browser checks and confirmation of the two baseball references are pending.
- [~] Period designs. The card element guide shows original narrow faces sized from two documented baseball cards. More periods, dedicated backs, metadata layouts and finishes remain open.
- [ ] Configurable visual presentation, card dimensions, colour and finishes; keyboard, touch and reduced-motion support.

## Collection display modes
Each needs genuine distinct presentation, responsive layout, selection and keyboard/touch support, empty and large-collection behavior, and browser tests.
- [~] Overlapping deck (0.6.0): a deck of up to ten cards beside a pile; Next flips the top card off onto the pile at the other side, still facing up or turned over (`deck-land`; `upside-down` is an alias of `face-down`), Previous brings it back; the whole deck turns in 3D with the angle, tilt and Auto-turn controls. Headless Chromium only.
- [~] Overlapping Deck, Random Draw and `<fuda-card stack>` turn, fan and transfer a card to a side pile. The Fan of Cards uses the same pile with only the fan. Browser verification so far covers software Chromium.
- [~] Animate (0.7.0): `animate="off"` and `speed` for the fan, a card taken off, Next in carousels, a switch of display, a pan to the card; on by default; reduced motion wins. Headless Chromium only.
- [~] Ten display tiles support arrow keys, light and dark themes, and address persistence. The Jukebox and Flip Tower names remain accepted as deck aliases.
- [~] Binder. Ring and zip covers, clear or black pocket sheets, page sizes and animated page turns are implemented. The binder has software Chromium end-to-end coverage. Real devices and additional browsers remain to be checked.
- [~] Rolodex: rotating file of index cards.
- [~] Convention case: stepped shelves, up to 10 × 10 cards, adjustable tilt, spacing, overlap, height, frame, lid, lighting and holders. Inspection uses the selected card's live model when supplied.
- [~] Jukebox: choose it in the deck and select a neighbour to move it to the centre. Select the centre card to inspect it.
- [~] Random draw: filter by name and sample matching cards; empty and single-match logic tested. Browser interaction verification remains.
- [~] Vertical story scroll: captioned cards with up and down navigation.
- [~] Sliding gallery wall: framed cards with left and right navigation.
- [~] Flip tower: choose it in the deck to turn one card at a time around its top edge.
- [~] Spotlight carousel: a lit round stage with up to two neighbours on each side.
- [~] Browser checks are pending for the new layouts, case inspection, keyboard shortcuts, scrolling after a redraw and the tower turn.
- [~] Card Table (`view="atlas"`) pans and zooms over a finite plane of cards. Large-collection virtualisation remains open.
- [~] Zoom, Fit and pan are available across the ten collection displays, the standalone Rolodex and the Pokémon binder. Pile displays also rotate when they contain cards. Software Chromium coverage includes desktop and phone-sized viewports.
- [ ] Preserve position and independent controls across selection, flipping, and 3D interaction.

## Collection data and users
- [~] JSON imports and host-supplied card records, with optional ids and reverse images. The typed collection element accepts either an array or an object with a `cards` array. Validation rejects incomplete records and missing array entries.
- [~] Three fictional demo users: two Pokémon collectors and a retro gaming Hako collector; five published Hako SVG URLs returned successful image responses.
- [~] Named collections saved per demo profile locally, with delete, JSON import/export, legacy import, and storage errors reported; core flows exercised in Chromium. Cross-device sync requires a chosen backend and is not implemented.
- [~] Pokémon TCGdex set example using API-provided full-card images; verify live API behavior, missing images, source usage rules and back images.
- [~] Hockey and baseball card pictures (0.6.0): researched (docs/card-images.md): no free card API with showable pictures; public-domain 1909 to 1911 cards from Wikimedia Commons and The Met are in `demo/vintage.html`. Provider adapters for other APIs are not built.
- [~] Random Draw filters by name. The standalone Pokémon binder filters by name or card number. General collection search, sorting and editing remain open. The input model already accepts quantity, condition, grade and notes.
- [~] Collection records accept complete card images and flat object images. The host can supply a live scene for an item through `collection.live`. Custom-framed collection records remain planned.

## Delivery and quality
- [~] The demos use the shared page frame and the Builder uses the shared embed panel. Static checks cover the generated pages. Browser review of the new layout and controls remains open.
- [~] The local check covers Biome, strict types, build, size, Vitest coverage and packed entry points. Playwright covers element behaviour and checks the Studio, Builder and collection viewer with screenshots and axe. The shared light-theme contrast is tracked in KAZOKU-UI-180. Real-device and assistive-technology testing remain open.
- [~] Static demo site built and GitHub Pages workflow deployed successfully; public URL accessibility remains unverified from this cloud environment.
- [ ] Large-collection performance, lazy loading, network errors, security, image and model attribution.
- [ ] Reconcile local/cloud Git history and push work to the shared GitHub repository without overwriting changes. Log each substantial change and verification in `docs/work-log.md`.
