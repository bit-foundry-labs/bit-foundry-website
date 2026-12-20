import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const folder = "public/typography/";
const html = readFileSync(folder + "index.html", "utf8");

test("both homepage navigation areas link to the typography collection", () => {
  const app = readFileSync("src/App.tsx", "utf8");
  assert.match(app, /\["Typography", "\/typography\/"\]/);
  assert.match(app, /href="\/typography\/">Typography/);
  assert.match(html, /href="\/"/);
});

test("each type specimen has one row per sample and weight, without distributing fonts", () => {
  const files = readdirSync(folder);
  assert.ok(!files.some(file => /\.(woff2?|otf|ttf|zip)$/i.test(file)));
  const faces = Array.from(html.matchAll(/name="face" value="(\w+)"/g), match => match[1]);
  assert.deepEqual(faces, ["display", "experimental", "mono"]);
  const rows = Array.from(html.matchAll(/<select[^>]*>([\s\S]*?)<\/select>/g))
    .reduce((total, [, options]) => total * options.split("<option").slice(1).length, 1);
  assert.equal(rows, 12);
  for (const face of faces) {
    const strip = readFileSync(folder + face + ".webp");
    assert.equal(strip.toString("ascii", 12, 16), "VP8L");
    const dimensions = strip.readUInt32LE(21);
    assert.equal((dimensions & 0x3fff) + 1, 1600);
    assert.equal(((dimensions >>> 14) & 0x3fff) + 1, rows * 272);
  }
});
