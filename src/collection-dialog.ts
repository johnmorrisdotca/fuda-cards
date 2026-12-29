// The card detail dialog.
import type { CollectionHost } from "./collection-host.js";

export function renderDetail(host: CollectionHost) {
  const dlg = host.q<HTMLDialogElement>("dialog");
  host.detailOff?.();
  host.detailOff = undefined;
  dlg.onclose = () => {
    if (dlg.open) return;
    host.detailOff?.();
    host.detailOff = undefined;
  };
  const ja = (host.lang || document.documentElement.lang).startsWith("ja");
  dlg.setAttribute("aria-label", ja ? "カードの詳細" : "Card detail");
  dlg.replaceChildren();
  const close = document.createElement("button");
  close.textContent = ja ? "閉じる" : "Close";
  close.onclick = () => dlg.close();
  dlg.append(close);
  if (host.selected) {
    const img = document.createElement("img");
    img.className = "detail";
    img.src = host.back && host.selected.backImage ? host.selected.backImage : host.selected.image;
    const side = host.back ? (ja ? "裏" : "back") : ja ? "表" : "front";
    img.alt = `${host.selected.name}, ${side}`;
    const label = document.createElement("p");
    label.textContent = host.selected.name;
    dlg.append(img, label);
    if (host.selected.backImage) {
      const flip = document.createElement("button");
      flip.textContent = host.back ? (ja ? "表を見る" : "Show front") : ja ? "裏を見る" : "Show back";
      flip.onclick = () => {
        host.back = !host.back;
        renderDetail(host);
      };
      dlg.append(flip);
    }
  }
  if (!dlg.open) dlg.showModal();
  if (host.layout !== "case" || !host.live || !host.selected || host.back) return;
  const item = host.live.item(host.selected);
  if (!item) return;
  const img = host.q<HTMLImageElement>("dialog .detail");
  const scene = document.createElement("div");
  scene.className = "scene";
  scene.tabIndex = 0;
  img.replaceWith(scene);
  scene.append(img);
  const cards = host.live.cards;
  const off = cards.add(scene, item, { still: img });
  host.detailOff = () => {
    if (cards.focused === scene) cards.blur();
    off();
  };
  void cards.focus(scene);
}
