import { createLiveCards } from "../dist/live-3d.js";

const assetsAt = "../node_modules/@johnmorrisdotca/uchusen-rockets/dist/assets/";
export const models = [
  ["Starship Block 3", "starship-v3", "スターシップ ブロック3"],
  ["Starship Block 2", "starship-v2", "スターシップ ブロック2"],
  ["Starship Block 1", "starship-v1", "スターシップ ブロック1"],
  ["Falcon 9 Block 5", "falcon-9-block-5", "ファルコン9 ブロック5"],
  ["Falcon 9 Full Thrust", "falcon-9-ft", "ファルコン9 フルスラスト"],
  ["Falcon Heavy", "falcon-heavy-falcon-heavy", "ファルコンヘビー"],
  ["Dragon 2 capsule", "dragon-dragon-2-capsule", "ドラゴン2 カプセル"],
  ["Dragon 1 capsule", "dragon-dragon-1-capsule", "ドラゴン1 カプセル"],
];
export const picture = (file) => `${assetsAt}${file}.painted.svg`;

/** A rocket as a scene for a card: its geometry and materials are shared with every other card that shows the same rocket, and freed when the last one lets go. */
export const rocket = (file) => ({
  key: `rocket:${file}`,
  async build({ three, assets, width, height }) {
    const gltf = await assets.acquire(
      `glb:${file}`,
      () => new three.GLTFLoader().loadAsync(`${assetsAt}${file}.glb`),
      (loading) => {
        loading.then((g) => three.disposeDeep(g.scene));
      },
    );
    const object = gltf.scene.clone(true);
    const box = new three.Box3().setFromObject(object);
    const size = box.getSize(new three.Vector3());
    const centre = box.getCenter(new three.Vector3());
    object.position.sub(centre);
    const holder = new three.Group();
    holder.add(object);
    const scene = new three.Scene();
    scene.add(holder, new three.HemisphereLight(0xffffff, 0x445066, 2.2));
    const sun = new three.DirectionalLight(0xffffff, 2.4);
    sun.position.set(2, 3, 4);
    scene.add(sun);
    const camera = new three.PerspectiveCamera(30, width / height, 0.01, 10000);
    const frame = (w, h) => {
      camera.aspect = w / h;
      const tall = size.y / 2 / Math.tan((camera.fov * Math.PI) / 360);
      const wide = Math.max(size.x, size.z) / 2 / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect;
      camera.position.set(0, 0, Math.max(tall, wide) * 1.25 + Math.max(size.x, size.z) / 2);
      camera.updateProjectionMatrix();
    };
    frame(width, height);
    return { scene, camera, object: holder, resize: frame };
  },
});

// `load` is the only way three reaches this page, and it runs when a card first goes live.
export const live = createLiveCards({
  load: async () => {
    const [three, { GLTFLoader }, { disposeDeep }] = await Promise.all([
      import("three"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("@johnmorrisdotca/kazoku-ui/renderer"),
    ]);
    return { ...three, GLTFLoader, disposeDeep };
  },
});
