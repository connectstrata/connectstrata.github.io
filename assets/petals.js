// Hover a petal of the logo mark: it turns black and the others rotate slightly.
// Petal images overlap, so the hovered petal is found by alpha hit-testing.
(() => {
  const root = document.querySelector(".petals");
  if (!root) return;

  const petals = [...root.querySelectorAll(".petal")].reverse(); // topmost first
  const alpha = new Map();
  let current = null;

  const capture = (petal) => {
    const img = petal.querySelector("img");
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    alpha.set(petal, ctx);
  };

  petals.forEach((petal) => {
    const img = petal.querySelector("img");
    if (img.complete) capture(petal);
    else img.addEventListener("load", () => capture(petal), { once: true });
  });

  const hitTest = (x, y) =>
    petals.find((petal) => {
      const ctx = alpha.get(petal);
      if (!ctx) return false;
      const r = petal.getBoundingClientRect();
      const px = Math.floor(((x - r.left) / r.width) * ctx.canvas.width);
      const py = Math.floor(((y - r.top) / r.height) * ctx.canvas.height);
      if (px < 0 || py < 0 || px >= ctx.canvas.width || py >= ctx.canvas.height) return false;
      return ctx.getImageData(px, py, 1, 1).data[3] > 128;
    }) ?? null;

  const activate = (petal) => {
    if (petal === current) return;
    current?.classList.remove("is-on");
    petal?.classList.add("is-on");
    root.classList.toggle("is-active", petal !== null);
    current = petal;
  };

  root.addEventListener("pointermove", (e) => activate(hitTest(e.clientX, e.clientY)));
  root.addEventListener("pointerleave", () => activate(null));
})();
