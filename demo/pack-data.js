import { cardMaterial, stackHeightMm, stackLayout, stackPresets } from "../dist/index.js";

const booster = stackPresets.find(({ id }) => id === "pokemon-booster");
export const packs = [
  {
    id: "wax",
    en: "Wax paper · 1987 baseball",
    ja: "ろう紙 · 1987年の野球カード",
    count: 17,
    source: "https://baseballcardpedia.com/index.php/1987_Topps",
  },
  {
    id: "film",
    en: "Silver film · 1989 baseball",
    ja: "銀色のフィルム · 1989年の野球カード",
    count: 15,
    source: "https://baseballcardpedia.com/index.php/1989_Upper_Deck",
  },
  {
    id: "foil",
    en: "Foil · 2018 trading card game",
    ja: "アルミ箔 · 2018年のトレカ",
    count: booster.count + 1,
    source: booster.source.url,
  },
];

export const stock = cardMaterial("paper-310-black-core");

export function packLayout(count, layout) {
  const places = stackLayout(count, { depth: count, seed: 7, messiness: 0.35 });
  places.push({ x: 0, y: 0, rotate: 0 });
  return places.map((place, i) => {
    const offset = count === 1 ? 0 : i / (count - 1) - 0.5;
    if (layout === "fan") return { x: offset * 1.1, y: offset ** 2 * 0.24, rotate: offset * 24 };
    const depth = i ? stackHeightMm(i, stock.thicknessMm) / 63 : 0;
    return { ...place, y: place.y - depth };
  });
}
