// The rules that come last in the collection's stylesheet, so they override the displays above them.

/** The card detail dialog, the empty state and the small-screen and reduced-motion rules. */
export const DIALOG_CSS = `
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
