// Fifty rockets in a binder and three in framed cards, all on one WebGL context: fuda-cards' focus policy (dist/live-3d.js) over kazoku-ui's shared renderer.
import "../dist/element.js";
import "../dist/collection-element.js";
import { live, models, picture, rocket } from "./rockets.js";

const framed = document.querySelector("#framed");
for (const [name, file] of models.slice(3, 6)) {
  const card = document.createElement("fuda-card");
  card.title = name;
  card.setAttribute("title", name);
  card.setAttribute("category", "ROCKET");
  card.setAttribute("subtitle", "Rest on me");
  card.setAttribute("description", "A picture until it is in focus.");
  card.tabIndex = 0;
  const img = document.createElement("img");
  img.src = picture(file);
  img.alt = name;
  card.append(img);
  framed.append(card);
  live.add(card, rocket(file), { still: img });
}

const binder = document.querySelector("#binder");
binder.cards = Array.from({ length: 50 }, (_, i) => {
  const [name, file] = models[i % models.length];
  return { id: `r${i}`, name: `${name} No. ${i + 1}`, image: picture(file), kind: "object" };
});
const files = new Map(Array.from({ length: 50 }, (_, i) => [`r${i}`, models[i % models.length][1]]));
const items = new Map(models.map(([, file]) => [file, rocket(file)]));
binder.live = { cards: live, item: (card) => items.get(files.get(card.id)) };

const stats = document.querySelector("#stats");
const showStats = () => {
  const s = live.stats;
  if (document.documentElement.lang === "ja") {
    stats.textContent = s
      ? `WebGLコンテキスト ${s.contexts}、描画 ${s.draws}回、キャンバス ${(s.canvas.pixels / 1e6).toFixed(2)} MP、静止画 ${s.stills.count}枚${live.focused ? "、1枚が3D表示" : "、すべて静止画"}`
      : "まだ3Dコードを読み込んでいません。すべてのカードが静止画です。";
    return;
  }
  stats.textContent = s
    ? `WebGL contexts ${s.contexts}, draws ${s.draws}, canvas ${(s.canvas.pixels / 1e6).toFixed(2)} MP, stills ${s.stills.count}${live.focused ? ", one card live" : ", all pictures"}`
    : "No 3D code loaded yet: every card is a picture.";
};
showStats();
// Only on a press or a focus change, never on a timer.
for (const type of ["pointerover", "focusin", "pointerdown"])
  document.addEventListener(type, () => setTimeout(showStats, 400));
window.fudaLive = live;
window.fudaRocket = rocket;
