import { type BinderLayout, binderLayout } from "./binder.js";
import type { CollectionHost } from "./collection-host.js";

export function caseLayout(host: CollectionHost) {
  if (!host.caseGrid) {
    const layout = binderLayout(null, host.getAttribute("columns"), String(host.pageSize));
    if (layout.rows <= 10) return layout;
    // Keep the requested page size even when it needs more columns to fit ten shelves.
    const cols = Math.ceil(layout.per / 10);
    return { cols, rows: Math.ceil(layout.per / cols), per: layout.per };
  }
  const { cols, rows } = host.caseGrid;
  return { cols, rows, per: cols * rows };
}

export function caseControls(host: CollectionHost) {
  const ja = (host.lang || document.documentElement.lang).startsWith("ja");
  const panel = document.createElement("div");
  panel.className = "case-options";
  const sizes = Array.from({ length: 10 }, (_, i) => String(i + 1));
  const select = (key: string, name: string, values: string[], labels = values) => {
    const label = document.createElement("label");
    label.textContent = name;
    const input = document.createElement("select");
    input.className = key;
    values.forEach((value, i) => {
      input.add(new Option(labels[i], value));
    });
    label.append(input);
    panel.append(label);
    return input;
  };
  const cols = select("cols", ja ? "列数" : "Columns", sizes);
  const rows = select("rows", ja ? "段数" : "Rows", sizes);
  select("angle", ja ? "傾き" : "Tilt", ["0", "12", "24"], ["0°", "12°", "24°"]).value = "12";
  select("gap", ja ? "すき間" : "Spacing", ["8", "18", "32"]).value = "18";
  select("rise", ja ? "段の高さ" : "Row height", ["160", "180", "200"]).value = "180";
  select("overlap", ja ? "重なり" : "Overlap", ["0", "15", "30"], ["0%", "15%", "30%"]);
  select("lid", ja ? "ふた" : "Lid", ["glass", "acrylic"], ja ? ["ガラス", "アクリル"] : ["Glass", "Acrylic"]);
  select("frame", ja ? "枠" : "Frame", ["wood", "metal"], ja ? ["木", "金属"] : ["Wood", "Metal"]);
  select("light", ja ? "照明" : "Light", ["warm", "cool"], ja ? ["暖色", "寒色"] : ["Warm", "Cool"]);
  select("holder", ja ? "カードケース" : "Holders", ["plain", "slab"], ja ? ["なし", "あり"] : ["Off", "On"]);
  panel.onchange = (event) => {
    if (event.target === cols || event.target === rows) {
      host.caseGrid = { cols: Number(cols.value), rows: Number(rows.value) };
      const per = host.caseGrid.cols * host.caseGrid.rows;
      host.index = Math.floor(host.index / per) * per;
    }
    host.render();
  };
  return panel;
}

export function casePageCount(host: CollectionHost, per: number) {
  const ja = (host.lang || document.documentElement.lang).startsWith("ja");
  const page = Math.floor(host.index / per) + 1;
  return `${ja ? "ページ" : "Page"} ${page} / ${Math.ceil(host.data.length / per)}`;
}

export function renderCase(host: CollectionHost, v: HTMLElement, { cols, rows, per }: BinderLayout) {
  const start = Math.floor(host.index / per) * per;
  const control = (key: string) => host.q<HTMLSelectElement>(`.case-options .${key}`);
  const gap = Number(control("gap").value);
  const height = Number(control("rise").value);
  const rise = height * (1 - Number(control("overlap").value) / 100);
  const width = cols * 120 + (cols - 1) * gap;
  const cabinet = document.createElement("div");
  cabinet.className = "cabinet";
  for (const key of ["lid", "frame", "light", "holder"]) cabinet.classList.add(control(key).value);
  cabinet.style.width = `${width + 48}px`;
  cabinet.style.height = `${height + (rows - 1) * rise + 66}px`;
  cabinet.style.setProperty("--tilt", `${control("angle").value}deg`);
  cabinet.style.setProperty("--gap", `${gap}px`);
  cabinet.style.setProperty("--height", `${height}px`);
  for (let row = 0; row < rows; row++) {
    const tier = document.createElement("div");
    tier.className = "tier";
    tier.style.top = `${20 + row * rise}px`;
    tier.style.transform = `translateZ(${(row - rows + 1) * 64}px)`;
    const ledge = document.createElement("div");
    ledge.className = "ledge";
    tier.append(ledge);
    for (let col = 0; col < cols; col++) {
      const at = start + row * cols + col;
      if (at >= start + per || at >= host.data.length) break;
      const card = host.image(host.data[at], at);
      tier.append(card);
    }
    cabinet.append(tier);
  }
  const lid = document.createElement("div");
  lid.className = "lid";
  cabinet.append(lid);
  v.classList.add("case");
  v.append(cabinet);
}
