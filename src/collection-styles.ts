import { BINDER_CSS } from "./binder.js";
import { CHOICE_CSS, CHOICE_VARS } from "./choice.js";

// The collection's stylesheet, one rule to a line (or one declaration to a line), in the order it cascades: the shell and its
// buttons, the row of display choices, the stage and the flat displays, the deck's piles and fan, then the dialog and the small screens.

/** The shell, the navigation row, the option rows and the buttons, in both colour themes. */
const SHELL_CSS = `
:host {
  display: block;
  ${CHOICE_VARS.dark};
  color: var(--fc-text);
  font: 16px system-ui;
}
@media (prefers-color-scheme:light) {
  :host(:not([theme="dark"])) { ${CHOICE_VARS.light}; }
}
:host([theme="light"]) { ${CHOICE_VARS.light}; }
:host([theme="dark"]) { ${CHOICE_VARS.dark}; }
* { box-sizing: border-box; }
.shell {
  background: var(--fc-surface);
  padding: 1rem;
  border-radius: 1rem;
  display: grid;
  gap: .9rem;
}
.nav {
  display: flex;
  gap: .6rem;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}
.opts {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(min(100%,13.5rem),1fr));
  gap: .9rem;
}
.opts:not(:has(.choice:not([hidden]))) { display: none; }
.opts .choice { --choice-min: 4.6rem; }
button, input {
  font: inherit;
  color: inherit;
}
.nav button, dialog button {
  min-height: 48px;
  min-width: 48px;
  background: var(--fc-btn);
  border: 2px solid var(--fc-btn-border);
  border-radius: .7rem;
  padding: .5rem 1rem;
  cursor: pointer;
}
.nav button:disabled {
  opacity: .45;
  cursor: default;
}
.nav input {
  min-height: 48px;
  background: var(--fc-btn);
  border: 2px solid var(--fc-btn-border);
  border-radius: .7rem;
  padding: .5rem .8rem;
}
button:focus-visible, input:focus-visible, .card:focus-visible {
  outline: 3px solid var(--fc-focus);
  outline-offset: 3px;
}
`;
/** The row of display tiles: three across on a phone, four from 340 px, six from 800 px. */
const PICKER_CSS = `
.displays .choice-list { grid-template-columns: repeat(3,minmax(0,1fr)); }
@media (min-width:340px) {
  .displays .choice-list { grid-template-columns: repeat(4,minmax(0,1fr)); }
  .displays .choice-list button {
    min-height: 50px;
    padding: .3rem .25rem;
    font-size: .7rem;
  }
  .displays .choice-list svg {
    width: 28px;
    height: 18px;
  }
}
@media (min-width:800px) {
  .displays .choice-list { grid-template-columns: repeat(6,minmax(0,1fr)); }
  .displays .choice-list button {
    min-height: 56px;
    padding: .45rem .7rem;
    font-size: .8rem;
  }
  .displays .choice-list svg {
    width: 34px;
    height: 22px;
  }
}
`;
/** The stage, the case, the wall, the story, the atlas and the carousels. */
const DISPLAYS_CSS = `
.stage {
  position: relative;
  height: var(--fuda-stage-height,clamp(300px,calc(100svh - 440px),620px));
  overflow: hidden;
  border-radius: 1rem;
  background: radial-gradient(ellipse,var(--fc-stage-1),var(--fc-stage-2) 68%);
}
.stage:focus-visible {
  outline: 3px solid var(--fc-focus);
  outline-offset: 2px;
}
.v {
  position: absolute;
  inset: 0;
}
kazoku-view-controls { display: block; }
.card {
  padding: 0;
  border: 0;
  background: transparent;
  line-height: 0;
}
.card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 5%;
  box-shadow: 0 6px 16px #0009;
}
.stack .card {
  position: absolute;
  width: min(64vw,300px);
  height: 86%;
  top: 7%;
  left: 50%;
  transition: transform .25s;
}
.case-options {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(min(100%,8rem),1fr));
  gap: .75rem;
}
.case-options[hidden] { display: none; }
.case-options label { display: grid; gap: .3rem; font-size: .85rem; min-width: 0; }
.case-options select {
  width: 100%;
  min-height: 48px;
  background: var(--fc-btn);
  color: var(--fc-text);
  border: 2px solid var(--fc-btn-border);
  border-radius: .7rem;
  padding: .5rem;
  font: inherit;
}
.v.case, .v.spotlight, .v.jukebox, .v.tower { display: grid; place-content: center; }
.cabinet {
  position: relative;
  perspective: 3200px;
  perspective-origin: 50% 0;
  border-radius: 12px;
  background: radial-gradient(ellipse at top,#806344,#221c19 80%);
  box-shadow: 0 12px 18px #0007, inset 0 0 24px #000a;
  --rail: linear-gradient(#bc9465,#70482b 65%,#3b2417);
}
.cabinet.cool { background: radial-gradient(ellipse at top,#697d89,#18252c 80%); }
.cabinet.metal { --rail: linear-gradient(#d0d4d6,#6a7276 65%,#292f34); }
.tier {
  position: absolute;
  left: 24px;
  right: 24px;
  height: var(--height);
  display: flex;
  justify-content: center;
  gap: var(--gap);
  transform-style: preserve-3d;
}
.tier .card {
  flex: 0 0 120px;
  height: calc(var(--height) - 12px);
  transform-origin: bottom;
  transform: rotateX(var(--tilt));
  cursor: pointer;
}
.tier .card.flat { transform: none; }
.tier .card img { box-shadow: 0 4px 10px #0009; }
.slab .card {
  padding: 16px 5px 5px;
  border: 2px solid #dbfaffad;
  border-radius: 6px;
  background: linear-gradient(#f0f4ef 0 11px,#cee8f340 11px);
  box-shadow: inset 0 0 0 2px #fff3;
}
.ledge {
  position: absolute;
  inset: auto 0 0;
  height: 12px;
  background: var(--rail);
  transform: translateZ(8px);
  transform-style: preserve-3d;
}
.ledge::before {
  content: "";
  position: absolute;
  inset: auto 0 100%;
  height: 64px;
  background: var(--rail);
  transform-origin: bottom;
  transform: rotateX(90deg);
}
.cabinet .lid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border: 12px solid #765234;
  border-color: #ba956c #835936 #4a2c1b;
  border-radius: inherit;
  background: linear-gradient(115deg,#fff2,transparent 24%,#ffffff0d 51%,transparent 75%,#fff2);
  box-shadow: inset 0 0 0 2px #cbf9ff66, inset 0 0 18px #0005;
}
.cabinet .lid::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 3px;
  box-shadow: inset 0 0 0 2px #dbfaff66;
}
.cabinet.acrylic .lid::before { box-shadow: inset 0 0 0 4px #ffffff88; }
.metal .lid { border-color: #cbd2d6 #8e999f #555e63; }
.stage.wall { background: linear-gradient(#c9c2b4,#f5f1e9 85%,#b5a892 85% 88%,#75604f 88%); }
.v.wall {
  display: flex;
  gap: 2rem;
  align-items: center;
  padding: 0 1rem;
}
.wall .card {
  height: 75%;
  margin-bottom: 1rem;
  flex: 0 0 clamp(120px,24vw,210px);
  padding: 9px;
  border: 5px solid #493528;
  background: #fffaf0;
  box-shadow: 0 6px 12px #2316096b, inset 0 0 4px #0004;
  border-radius: 3px;
  cursor: pointer;
}
.wall .card img { box-shadow: none; }
.stage.story { background: linear-gradient(120deg,#172234,#35485a); }
.v.story {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 0 1rem;
}
.story .card {
  width: min(100%,340px);
  flex: 0 0 88%;
  min-height: 0;
  border-radius: 12px;
  padding: 8px;
  display: grid;
  grid-template-rows: minmax(0,1fr) auto;
  gap: 6px;
  background: linear-gradient(145deg,#ffffff1d,#ffffff08);
  cursor: pointer;
}
.story .card img { box-shadow: none; min-height: 0; }
.story .caption {
  color: #fff;
  font: 600 15px/1.3 system-ui;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.story .card[aria-current], .wall .card[aria-current] { box-shadow: 0 0 0 3px #e5a955,0 7px 14px #0005; }
.plane {
  position: absolute;
  left: 0;
  top: 0;
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(var(--atlas-cols,5),140px);
  padding: 30px;
}
.plane .card { height: 195px; }
.plane.windowed {
  display: block;
  padding: 0;
  left: 30px;
  top: 30px;
}
.windowed .card {
  position: absolute;
  width: 140px;
}
.overview {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  background: var(--fc-muted);
  mask: linear-gradient(to right,black 140px,transparent 140px) 0 0 / 158px 100%,
        linear-gradient(black 195px,transparent 195px) 0 0 / 100% 213px;
  mask-composite: intersect;
  cursor: pointer;
}
.overview:focus-visible { background: var(--fc-focus); }
.stage.spotlight { background: radial-gradient(ellipse at center,#e5ce99,#454054 40%,#171822 78%); }
.stand {
  position: relative;
  width: 520px;
  height: 260px;
  display: grid;
  place-items: center;
}
.stand .card {
  position: absolute;
  width: 156px;
  height: 218px;
  cursor: pointer;
}
.stand .card[data-offset="0"] { z-index: 2; }
.stand .card[data-offset="-1"] { left: 78px; }
.stand .card[data-offset="1"] { right: 78px; }
.stand .card[data-offset="-2"] { left: 8px; }
.stand .card[data-offset="2"] { right: 8px; }
.stand .card:not([data-offset="0"]) { width: 94px; height: 132px; }
.spotlight .stand::before {
  content: "";
  position: absolute;
  inset: 33% 0 3%;
  border-radius: 50%;
  border: 2px solid #ffebc260;
  background: radial-gradient(ellipse at bottom,#f8dfaa88,transparent 65%);
  box-shadow: 0 8px 0 #2a2539,0 12px 10px #0006;
}
.spotlight .card[data-offset="0"] { bottom: 20px; }
.spotlight .card[data-offset="-1"], .spotlight .card[data-offset="1"] { bottom: 52px; z-index: 1; }
.spotlight .card[data-offset="-2"], .spotlight .card[data-offset="2"] { bottom: 84px; width: 68px; height: 95px; }
.jukebox .stand {
  border: 10px solid #b7c3c5;
  border-radius: 130px 130px 22px 22px;
  background: linear-gradient(#222e3f,#101822 80%,#7f1d31 80%);
  box-shadow: inset 0 0 0 6px #f6ce73,inset 0 0 0 11px #b42f45,0 8px 16px #0007;
}
.jukebox .card[data-offset="-1"] { left: 44px; }
.jukebox .card[data-offset="1"] { right: 44px; }
.jukebox .card[data-offset="0"] { outline: 3px solid #f6ce73; border-radius: 8px; }
.tower .stand {
  width: 192px;
  background: linear-gradient(#76512d,#bd926b 76%,#513521 76%);
  border-radius: 12px;
  box-shadow: 0 8px 12px #0006;
  perspective: 900px;
}
.tower .stand::before {
  content: "";
  position: absolute;
  inset: 18px 18px 26px;
  border-radius: 6px;
  background: #fff8e8;
  box-shadow: 0 2px #99876d,0 4px #fff8e8,0 6px #99876d,0 8px #fff8e8;
}
.tower .card { top: 18px; transform-origin: top; backface-visibility: hidden; }
`;
/** The deck: its piles, the fan, the faces of a card and the card back. */
const DECK_CSS = `
.stage:is(.deck, .random, .fan) { perspective: 1800px; }
.v.deck {
  --w: 200px;
  --gap: 56px;
  --fl: 0;
  --fr: 0;
  --ft: 0;
  --fb: 0;
  --ease: cubic-bezier(.2,.8,.2,1);
  transform-style: preserve-3d;
}
.v.deck .pile, .v.deck .slot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--w);
  aspect-ratio: 2.5/3.5;
  margin: calc(var(--w) * -.7) 0 0 calc(var(--w) * -.5);
  transform-style: preserve-3d;
}
.slot {
  border: 2px dashed var(--fc-btn-border);
  border-radius: 5%;
  opacity: .55;
}
.v.deck .deck-pile { translate: calc(((var(--fl) - var(--fr) - 1) * var(--w) - var(--gap)) / 2) 0; }
.v.deck .discard-pile, .v.deck .slot { translate: calc(((var(--fl) + var(--fr) + 1) * var(--w) + var(--gap)) / 2) 0; }
.v.deck.fanonly .deck-pile { translate: calc((var(--fl) - var(--fr)) * var(--w) / 2) 0; }
.v.deck .deck-pile, .v.deck .discard-pile, .v.deck .slot { transition: translate var(--t,0s) var(--ease); }
.extent {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc((var(--fl) + var(--fr) + 2) * var(--w) + var(--gap));
  height: calc((1.4 + var(--ft) + var(--fb)) * var(--w));
  translate: -50% calc(-50% + (var(--fb) - var(--ft)) * var(--w) / 2);
  visibility: hidden;
  pointer-events: none;
}
.fanonly .extent { width: calc((var(--fl) + var(--fr) + 1) * var(--w)); }
.pile .card {
  position: absolute;
  inset: 0;
  display: block;
  transform-style: preserve-3d;
  transform-origin: 50% 50%;
  transform: translate3d(calc(var(--x,0) * var(--w)),calc(var(--y,0) * var(--w)),calc(var(--k,0) * .9px)) rotate(calc(var(--r,0) * 1deg));
  transition: transform var(--t,0s) var(--ease),transform-origin var(--t,0s) var(--ease);
  transition-delay: calc(var(--j,0) * var(--stag,22ms));
}
.pile .card:not(.top) { pointer-events: none; }
.pile .card.top { cursor: pointer; }
.fan-open .deck-pile .card {
  transform-origin: 50% 165%;
  transform: translate3d(calc(var(--fx,0) * var(--w)),0,calc(var(--k,0) * .9px)) rotate(calc(var(--fa,0) * 1deg));
  transition-delay: calc(var(--i,0) * var(--stag,28ms));
  pointer-events: auto;
  cursor: pointer;
}
.fan-open .deck-pile .card:hover, .fan-open .deck-pile .card:focus-visible { translate: 0 -14px; }
.fly, .turn {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}
.face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 5%;
  overflow: hidden;
}
.face img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 3%;
  box-shadow: 0 4px 10px #0008;
}
.face.back { transform: rotateY(180deg); }
.generic-back {
  display: grid;
  place-items: center;
  background: radial-gradient(ellipse at center,#b78745 0 12%,#152d46 13% 27%,#386988 28% 31%,#10233b 32% 62%,#d2b074 63% 66%,#182c45 67%);
  border: 6px solid #b39158;
  color: #f7e9bf;
  font: bold 18px Georgia;
  letter-spacing: .12em;
  box-shadow: 0 4px 10px #0008;
}
.pile.discard[data-land=face-down] .card:not(.flat) .turn { transform: rotateY(180deg); }
.card.flat .turn { transform: rotateY(calc(var(--fuda-yaw,0) * -1deg)) rotateX(calc(var(--fuda-tilt,0) * -1deg)); }
.ghost { pointer-events: none; }
`;
/** The card detail dialog, the empty state and the small-screen and reduced-motion rules. */
const DIALOG_CSS = `
dialog {
  color: var(--fc-text);
  background: var(--fc-dialog);
  border: 1px solid var(--fc-btn-border);
  border-radius: 1rem;
  text-align: center;
  max-width: 95vw;
  max-height: 95vh;
  overflow-wrap: anywhere;
}
dialog::backdrop { background: #000c; }
.scene { position: relative; width: min(80vw,500px); margin: 0 auto; }
.scene .detail { width: 100%; }
dialog dl {
  display: grid;
  grid-template-columns: max-content minmax(0,1fr);
  gap: .4rem 1rem;
  text-align: start;
  max-width: 80vw;
}
dialog dt { font-weight: bold; }
dialog dd { margin: 0; white-space: pre-wrap; }
.detail {
  display: block;
  height: min(70vh,600px);
  max-width: 80vw;
  object-fit: contain;
  margin: 1rem auto;
}
.empty {
  text-align: center;
  padding: 3rem;
}
@media (max-width:600px) {
  .stage { height: var(--fuda-stage-height,clamp(220px,calc(100svh - 570px),620px)); }
}
@media (max-width:500px) {
  .opts { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .opts .speed { grid-column: 1/-1; }
  .v.deck { --gap: 28px; }
  .shell { padding: .7rem; }
  .v.deck { --w: 150px; }
}
@media (prefers-reduced-motion:reduce) {
  * { transition: none!important; }
}
`;

/** The stylesheet of \`<fuda-collection>\`'s shadow root. */
export const COLLECTION_CSS = [SHELL_CSS, CHOICE_CSS, BINDER_CSS, PICKER_CSS, DISPLAYS_CSS, DECK_CSS, DIALOG_CSS].join(
  "\n",
);

/** The markup of the shell that the element draws once; the display and the options are filled in by the element. */
export const COLLECTION_SHELL = `<section class="shell"><div class="displays"></div><div class="stage" tabindex="0" role="group" aria-label="Collection"><div class="v"></div></div><div class="nav"><button class="prev">← Previous</button><span class="count" aria-live="polite"></span><button class="next">Next →</button><label class="draw-filter" hidden>Filter cards <input type="search" aria-label="Filter cards for random draw"></label><button class="draw" hidden>Draw a card</button></div><div class="opts"></div><dialog aria-label="Card detail"></dialog></section>`;
