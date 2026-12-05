# Demo personas and collections

These are fictional product personas for design and testing, not real accounts or claims about real collectors. The implemented source of card IDs and image URLs is `demo/users.js`. The stories below are proposed context for agents; update both this file and the demo data when changing a collection.

## Alex — Pokémon nostalgia

Alex enjoys the original Pokémon era and wants to browse familiar favourites in a binder or overlapping deck. Alex's **First partners** collection holds Base Set cards #1 through #25, including Charizard, Blastoise, Venusaur and Clefairy. The demo uses TCGdex image URLs.

Alex's useful scenarios: open the collection on a phone, swipe between cards, tap to inspect an image, and browse in a binder. Alex's preferences and history are fictional design assumptions; the application does not yet maintain an account or ownership history.

## Sam — Pokémon favourites

Sam likes collecting striking Pokémon and wants a quick way to display favourites and find a card by name. Sam's **A fresh pack of 10** collection includes Mewtwo, Gyarados, Machamp and Nidoking among its ten Base Set cards. The demo uses TCGdex image URLs.

Sam's useful scenarios include switching layouts, filtering Random Draw by name and opening a card for detail. The separate Pokémon binder supports search by name or number.

## Riley — Retro gaming and Hako Devices

Riley enjoys old video game consoles and gaming. He wants to celebrate the hardware in his collection as collectible cards and explore the devices. His **Retro gaming consoles** collection currently references Hako Devices drawings of Game Boy (DMG-01), Game Boy Advance (AGB-001), Nintendo 64, PlayStation 2 (fat), and Nintendo DS (NTR-001).

Riley's useful scenarios: browse a stacked deck, inspect hardware, place an interactive Hako device inside a Fuda card, and rotate it. The current demo uses remote drawing URLs; the published package SVG URLs returned successful image responses; live 3D integration is not yet implemented.

## Data and boundaries

- All three are demo profiles, not authentication or saved user accounts.
- The demo's saved collections are browser-local and do not sync across devices.
- Pokémon images are referenced from TCGdex and Hako drawings from the versioned Hako Devices npm package via jsDelivr; verify availability and applicable source terms when deploying.
- Check `docs/task-board.md` before working on users or persistence, and record meaningful changes in `docs/work-log.md`.
