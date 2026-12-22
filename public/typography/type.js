// Keep each glyph trail in the margins and leave a clear area around the title.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
function paintStrands() {
  const {clientWidth: w, clientHeight: h} = canvas;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.scale(ratio, ratio);
  let seed = 923;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const alphabet = "01<>+*{}NEO#";
  ctx.font = "12px monospace";
  const mobile = w < 740;
  for (let x = 4; x < w; x += mobile ? 15 : 20) {
    const offset = Math.abs(x / w - 0.5);
    if (offset < (mobile ? 0.32 : 0.22)) continue;
    const end = (mobile ? 75 : 63) + random() * (mobile ? 130 : h * 0.35);
    const depth = 6 + Math.floor(random() * 12);
    const glow = 0.22 + random() * 0.55;
    for (let i = 0; i < depth; i++) {
      const y = end - i * 16;
      if (y > 12 && y < 57) continue;
      ctx.fillStyle = i === 0 ? "#9affc3" : "#22f085";
      ctx.globalAlpha = glow * (1 - i / depth) ** 2;
      ctx.fillText(alphabet[Math.floor(random() * alphabet.length)], x, y);
    }
  }
}
if (ctx) {
  paintStrands();
  new ResizeObserver(paintStrands).observe(canvas);
}

const controls = document.querySelector(".controls");
const weight = document.querySelector("#weight");
const sample = document.querySelector("#sample");
const strip = document.querySelector("#strip");
const invert = document.querySelector("#invert");
const stage = document.querySelector(".stage");
const notes = {
  display: "Compare the curve of the R with its straight leg.",
  experimental: "Look for the gap between the bowl of the R and its leg.",
  mono: "Each character occupies the same width, including spaces."
};
function update() {
  const choice = controls.querySelector("input:checked");
  const face = choice.value;
  const label = choice.nextElementSibling.textContent;
  // Each image has three samples, each in four weights, in select order.
  const row = sample.selectedIndex * weight.length + weight.selectedIndex;
  if (strip.getAttribute("src") !== face + ".webp") strip.src = face + ".webp";
  strip.style.transform = "translateY(-" + (100 * row / (sample.length * weight.length)) + "%)";
  strip.alt = sample.value + " in Embers Neo " + label + " " + weight.value;
  document.querySelector("#note").textContent = label + " " + weight.value + ". " +
    (sample.selectedIndex === 2 && face !== "mono" ? "Compare the central strokes of the M and the A." : notes[face]);
}
function paper(light) {
  stage.classList.toggle("light", light);
  invert.setAttribute("aria-pressed", String(light));
}
controls.addEventListener("change", update);
invert.addEventListener("click", () => paper(!stage.classList.contains("light")));
document.querySelector("#reset").addEventListener("click", () => {
  controls.querySelector("input").checked = true;
  weight.selectedIndex = 1;
  sample.selectedIndex = 0;
  paper(false);
  update();
});
for (const link of document.querySelectorAll("[data-view]")) {
  link.addEventListener("click", () => {
    const choice = controls.querySelector('[value="' + link.dataset.view + '"]');
    choice.checked = true;
    sample.selectedIndex = choice.value === "mono" ? 0 : 1;
    update();
    choice.focus({preventScroll:true});
    document.querySelector("#specimen").scrollIntoView();
  });
}
update();
