import type { CollectionHost } from "./collection-host.js";

const width = 140;
const height = 195;
const stepX = width + 18;
const stepY = height + 18;
const inset = 30;
const limit = 160;

export function atlasPoint(index: number, count: number) {
  const cols = Math.ceil(Math.sqrt(count));
  return {
    x: inset + (index % cols) * stepX + width / 2,
    y: inset + Math.floor(index / cols) * stepY + height / 2,
  };
}

export function renderAtlas(host: CollectionHost, view: HTMLElement, updateLive: () => void) {
  const plane = document.createElement("div");
  plane.className = "plane";
  view.append(plane);
  const count = host.data.length;
  if (count <= limit) {
    host.data.forEach((card, i) => {
      plane.append(host.image(card, i));
    });
    return;
  }

  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const stage = host.q(".stage");
  // Fit measures the whole table, even when the reader can see only one corner.
  plane.classList.add("windowed");
  plane.style.width = `${cols * stepX - 18}px`;
  plane.style.height = `${rows * stepY - 18}px`;
  host.zoom!.items = ".plane";

  const overview = document.createElement("button");
  overview.className = "overview";
  const last = count - (rows - 1) * cols;
  const edge = last * stepX - 18;
  const bottom = (rows - 1) * stepY;
  overview.style.clipPath = `polygon(0 0,100% 0,100% ${bottom}px,${edge}px ${bottom}px,${edge}px 100%,0 100%)`;
  let pressed: number | undefined;
  overview.onpointerdown = (event) => {
    const rect = plane.getBoundingClientRect();
    const x = ((event.clientX - rect.left) * plane.offsetWidth) / rect.width;
    const y = ((event.clientY - rect.top) * plane.offsetHeight) / rect.height;
    pressed = x % stepX >= width || y % stepY >= height ? -1 : Math.floor(y / stepY) * cols + Math.floor(x / stepX);
  };
  overview.onclick = () => {
    const card = host.data[pressed ?? host.index];
    pressed = undefined;
    if (card) host.open(card);
  };
  overview.onpointercancel = () => {
    pressed = undefined;
  };
  overview.onkeydown = () => {
    pressed = undefined;
  };

  host.zoom!.onDraw = () => {
    if (!host.isConnected) return;
    const box = stage.getBoundingClientRect();
    const rect = plane.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cellX = (rect.width * stepX) / plane.offsetWidth;
    const cellY = (rect.height * stepY) / plane.offsetHeight;
    const left = Math.max(0, Math.floor((box.left - rect.left) / cellX) - 1);
    const right = Math.min(cols, Math.ceil((box.right - rect.left) / cellX) + 1);
    const top = Math.max(0, Math.floor((box.top - rect.top) / cellY) - 1);
    const end = Math.min(rows, Math.ceil((box.bottom - rect.top) / cellY) + 1);
    // At a distant zoom, one pattern shows the slots without loading every picture.
    if ((right - left) * (end - top) > limit) {
      const { name } = host.data[host.index];
      const ja = (host.lang || document.documentElement.lang).startsWith("ja");
      overview.setAttribute("aria-label", ja ? `${name}を見る` : `Inspect ${name}`);
      if (!overview.parentElement) {
        const focused = plane.contains(host.root.activeElement);
        plane.replaceChildren(overview);
        if (focused) overview.focus({ preventScroll: true });
        updateLive();
      }
      return;
    }
    overview.remove();
    let changed = false;
    // Clear the old corner first so even a jump between disjoint windows stays under the limit.
    for (const card of plane.querySelectorAll<HTMLElement>(".card")) {
      const i = Number(card.dataset.i);
      const row = Math.floor(i / cols);
      const col = i % cols;
      if (row >= top && row < end && col >= left && col < right) continue;
      card.remove();
      changed = true;
    }
    let next = plane.firstElementChild as HTMLElement | null;
    for (let row = top; row < end; row++) {
      for (let col = left; col < right; col++) {
        const i = row * cols + col;
        if (i >= count) break;
        if (next && Number(next.dataset.i) === i) {
          next = next.nextElementSibling as HTMLElement | null;
          continue;
        }
        const card = host.image(host.data[i], i);
        card.style.left = `${col * stepX}px`;
        card.style.top = `${row * stepY}px`;
        plane.insertBefore(card, next);
        changed = true;
      }
    }
    if (changed) updateLive();
  };
}
