import { type CollectionMetadata, isCard } from "./collection.js";
import type { CollectionHost } from "./collection-host.js";

const labels = {
  set: ["Set", "セット"],
  year: ["Year", "発売年"],
  number: ["Number", "番号"],
  edition: ["Edition", "版"],
  condition: ["Condition", "状態"],
  grade: ["Grade", "グレード"],
  quantity: ["Quantity", "数量"],
  notes: ["Notes", "メモ"],
} as const;

function details(metadata: CollectionMetadata, japanese: boolean) {
  const list = document.createElement("dl");
  for (const key of Object.keys(labels) as (keyof CollectionMetadata)[]) {
    const value = metadata[key];
    if (value === undefined || !String(value).trim()) continue;
    const term = document.createElement("dt");
    term.textContent = labels[key][japanese ? 1 : 0];
    const description = document.createElement("dd");
    description.textContent = String(value);
    list.append(term, description);
  }
  return list;
}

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
    img.alt = isCard(host.selected) ? `${host.selected.name}, ${side}` : host.selected.name;
    const label = document.createElement("p");
    label.textContent = host.selected.name;
    dlg.append(img, label);
    if (isCard(host.selected) && host.selected.backImage) {
      const flip = document.createElement("button");
      flip.textContent = host.back ? (ja ? "表を見る" : "Show front") : ja ? "裏を見る" : "Show back";
      flip.onclick = () => {
        host.back = !host.back;
        renderDetail(host);
      };
      dlg.append(flip);
    }
    if (host.selected.metadata) {
      const list = details(host.selected.metadata, ja);
      if (list.childElementCount) dlg.append(list);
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
