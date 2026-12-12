// Generates the hero figure ("Pipeline bench") as static SVG for the portfolio.
// Run: node scripts/build-bench.mjs
// Output: app/components/bench.generated.ts and app/iso.css
// Kit: scripts/vendor/iso-kit.mjs (MIT, from the "anatomy" skill).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./vendor/iso-kit.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const WIDTH = 760;
const HEIGHT = 420;

const PLATE = { x: -170, y: -70, w: 340, d: 140, r: 8 };
const PLATE_H = 12;
const FOOT_H = 5;

const HOPPER = [-138, 0];
const CONV = { x0: -120, x1: -88 };
const CHEST = { x: -84, y: -32, w: 62, d: 64, r: 3 };
const DRAWER_H = 15;
const PINBLOCK = { x: 8, y: -22, w: 92, d: 44, r: 3 };
const PINBLOCK_H = 16;
const PIN_XS = [22, 40, 58, 76, 90];
const PIN_R = 4.2;
const PIN_PASS = 6;
const PIN_FAIL = 1.5;
const GATE_X = 118;
const GATE_LOW = 6;
const GATE_HIGH = 34;
const TRAY = { x: 128, y: -24, w: 34, d: 48, r: 3 };
const PACKETS = 3;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [HOPPER[0], 0, 62], [GATE_X, 0, GATE_HIGH + 14], [CHEST.x, CHEST.y, DRAWER_H * 3 + 6]],
  WIDTH,
  HEIGHT,
  { pad: 22, azimuth: 40 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const strip = { x: -150, y: PLATE.y + PLATE.d - 15, w: 300, d: 7, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [2, 3.6], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(D([at([strip.x + 2, strip.y + 3.5, 0.6]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.6])], { size: 0.45 }));
  // label plate with three rule lines
  const lab = { x: 100, y: PLATE.y + PLATE.d - 15, w: 44, d: 7, r: 1 };
  out.push(S(k.slabOf(lab, 0, 0.8, P, 3), { tone: "mid", crease: "none" }));
  for (const dy of [1.8, 3.5, 5.2]) out.push(L(k.lineOnTop([lab.x + 4, lab.y + dy], [lab.x + lab.w - 4 - (dy === 5.2 ? 14 : 0), lab.y + dy], 0.8, P), { tone: "faint" }));
  return out.join("");
}

function conveyor() {
  const out = [];
  const { x0, x1 } = CONV;
  for (const y of [-12, 8]) {
    out.push(S(k.slabOf({ x: x0, y, w: x1 - x0, d: 4, r: 1 }, 0, 4, P, 3, 0.4), { tone: "mid" }));
    out.push(D([x0 + 5, x1 - 5].map((x) => at([x, y + 2, 4])), { size: 0.4 }));
  }
  for (const x of [x0 - 4, x1]) {
    out.push(S(k.slabOf({ x, y: -14, w: 4, d: 26, r: 1 }, 0, 6, P, 3, 0.4), { tone: "mid" }));
    out.push(D([at([x + 2, -10, 6]), at([x + 2, 6, 6])], { size: 0.4 }));
  }
  out.push(S(k.slabOf({ x: x0 + 2, y: -8, w: x1 - x0 - 4, d: 14, r: 1 }, 1, 2, P, 2, 0.3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(x0 + 5, x1 - 5, 5, 2, -8, 3, [1.4, 1.4], P);
  out.push(L(ticks.minor, { tone: "faint" }));
  return out.join("");
}

function packet() {
  const plan = { x: CONV.x0 + 4, y: -4, w: 7, d: 7, r: 1 };
  return S(k.slabOf(plan, 3, 4.4, P, 2, 0.4), { tone: "hi", crease: "lo" }) + L(k.planOutline(k.insetPlan(plan, 1.4), 7.4, P, 2), { tone: "faint" });
}

function hopper() {
  const out = [];
  const [x, y] = HOPPER;
  for (const [dx, dy] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) {
    out.push(S(k.cylinder(x + dx, y + dy, 3, 0, 1.4, P, 14), { tone: "lo" }));
    out.push(S(k.cylinder(x + dx, y + dy, 1.8, 1.4, 25, P, 12), { tone: "mid", crease: "none" }));
  }
  out.push(S(k.slabOf({ x: x - 13, y: y - 13, w: 26, d: 26, r: 3 }, 26, 3, P, 4, 0.5), { tone: "mid" }));
  out.push(D(k.corners({ x: x - 13, y: y - 13, w: 26, d: 26 }, 2.4).map(([px, py]) => at([px, py, 29])), { size: 0.4 }));
  out.push(S(k.cylinder(x, y, 7, 29, 8, P, 28), { tone: "mid" }));
  out.push(S(k.cylinder(x, y, 13, 37, 8, P, 32), { tone: "hi", crease: "lo" }));
  out.push(S(k.cylinder(x, y, 19, 45, 9, P, 40, 0.6), { tone: "hi", crease: "lo" }));
  out.push(L(k.ring(x, y, 16, 54, P, 40), { tone: "lo" }));
  out.push(L(k.knurl(x, y, 19, 45, 54, 28, P), { tone: "faint" }));
  out.push(L(k.ring(x, y, 12.5, 54, P, 40), { tone: "faint" }));
  out.push(D([at([x, y - 16, 54]), at([x + 14, y + 6, 54]), at([x - 12, y + 9, 54])], { size: 0.45 }));
  // spout collar
  out.push(L(k.sideArc(x, y, 7, 33, P, 14), { tone: "faint" }));
  return out.join("");
}

function chest() {
  const out = [`<path class="iso-halo" d="${k.haloOf(CHEST, 0, 6, P)}"/>`];
  for (const [x, y] of k.corners(CHEST, 5)) out.push(S(k.cylinder(x, y, 3, -2.4, 2.4, P, 14), { tone: "lo" }));
  out.push(S(k.slabOf(CHEST, 0, DRAWER_H * 3, P, 3, 0.8), { tone: "mid" }));
  for (let i = 0; i < 3; i++) {
    const z = i * DRAWER_H;
    out.push(S(k.slabOf(k.insetPlan(CHEST, 1.2), z + 1.2, DRAWER_H - 2.4, P, 2, 0.5), { tone: i === 2 ? "hi" : "mid", crease: "lo" }));
    out.push(S(k.slabOf({ x: CHEST.x + CHEST.w / 2 - 7, y: CHEST.y + CHEST.d, w: 14, d: 2.6, r: 1.2 }, z + DRAWER_H / 2 - 1.2, 2.4, P, 2), { tone: "lo", crease: "none" }));
    out.push(L(k.lineOnTop([CHEST.x + 6, CHEST.y + CHEST.d - 2], [CHEST.x + CHEST.w - 6, CHEST.y + CHEST.d - 2], z + DRAWER_H - 1.6, P), { tone: "faint" }));
    // card slot on the near face of each drawer (label holder)
    out.push(S(k.slabOf({ x: CHEST.x + 8, y: CHEST.y + CHEST.d, w: 12, d: 1, r: 0.4 }, z + DRAWER_H - 7, 4.6, P, 2), { tone: "lo", crease: "none" }));
  }
  out.push(L(k.planOutline(k.insetPlan(CHEST, 4), DRAWER_H * 3, P), { tone: "faint" }));
  out.push(D(k.corners(CHEST, 4.5).map(([x, y]) => at([x, y, DRAWER_H * 3])), { size: 0.45 }));
  return out.join("");
}

function pinBlock() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PINBLOCK, 0, 6, P)}"/>`];
  out.push(S(k.slabOf(PINBLOCK, 0, PINBLOCK_H, P, 3, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PINBLOCK, 3), PINBLOCK_H, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([PINBLOCK.x + 4, 0], [PINBLOCK.x + PINBLOCK.w - 4, 0], PINBLOCK_H, P), { tone: "lo" }));
  for (const x of PIN_XS) out.push(L(k.ring(x, 0, PIN_R + 1.4, PINBLOCK_H, P, 24), { tone: "lo" }));
  out.push(D(k.corners(PINBLOCK, 4.5).map(([x, y]) => at([x, y, PINBLOCK_H])), { size: 0.45 }));
  const ticks = k.topTicks(PINBLOCK.x + 6, PINBLOCK.x + PINBLOCK.w - 6, 4, 5, PINBLOCK.y + PINBLOCK.d - 5, PINBLOCK_H, [1.4, 2.6], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  return out.join("");
}

function pinAt(x) {
  const out = [];
  out.push(S(k.cylinder(x, 0, PIN_R, PINBLOCK_H, 9, P, 24, 0.5), { tone: "hi", crease: "lo" }));
  out.push(S(k.cylinder(x, 0, PIN_R - 1.5, PINBLOCK_H + 9, 1.6, P, 20), { tone: "lit", lit: true }));
  out.push(L(k.knurl(x, 0, PIN_R, PINBLOCK_H + 1, PINBLOCK_H + 8, 14, P), { tone: "faint" }));
  return out.join("");
}

function gatePosts() {
  const out = [];
  for (const y of [-20, 20]) {
    const foot = { x: GATE_X - 6, y: y - 6, w: 12, d: 12, r: 2 };
    out.push(S(k.slabOf(foot, 0, 2, P, 3, 0.4), { tone: "lo" }));
    out.push(D(k.corners(foot, 2.2).map(([px, py]) => at([px, py, 2])), { size: 0.4 }));
    out.push(S(k.slabOf({ x: GATE_X - 3, y: y - 3, w: 6, d: 6, r: 1.5 }, 2, GATE_HIGH + 12, P, 3, 0.5), { tone: "mid" }));
    out.push(S(k.cylinder(GATE_X, y, 4, GATE_HIGH + 14, 2.4, P, 20), { tone: "mid" }));
    out.push(D([at([GATE_X, y, GATE_HIGH + 16.4])], { size: 0.5 }));
  }
  return out.join("");
}
function gateBar() {
  const out = [];
  out.push(S(k.slabOf({ x: GATE_X - 2.6, y: -23, w: 5.2, d: 46, r: 1.2 }, 0, 6, P, 3, 0.5), { tone: "hi", crease: "lo", lit: true }));
  out.push(L(k.lineOnTop([GATE_X - 2.6, -16], [GATE_X + 2.6, -16], 6, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([GATE_X - 2.6, 16], [GATE_X + 2.6, 16], 6, P), { tone: "faint" }));
  return out.join("");
}

function tray() {
  const out = [];
  out.push(S(k.slabOf(TRAY, 0, 3, P, 3, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf(k.insetPlan(TRAY, 2), 3, 5, P, 2, 0.4), { tone: "lo" }));
  out.push(L(k.planOutline(k.insetPlan(TRAY, 5), 8, P), { tone: "faint" }));
  // published packets resting in the tray
  [[-6, -10], [2, -4], [-4, 6]].forEach(([dx, dy], i) => {
    const plan = { x: TRAY.x + TRAY.w / 2 + dx - 3.5, y: TRAY.y + TRAY.d / 2 + dy - 3.5, w: 7, d: 7, r: 1 };
    out.push(S(k.slabOf(plan, 4, 3 + (i % 2), P, 2, 0.3), { tone: "hi", crease: "lo" }));
  });
  out.push(D(k.corners(TRAY, 3.2).map(([x, y]) => at([x, y, 3])), { size: 0.4 }));
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A bench instrument that explains a test-gated data pipeline. A hopper feeds packets along a conveyor into a chest of three drawers for Bronze, Silver and Gold data. Five test pins stand in a block. When every pin sits at the line, the gate bar lifts and data reaches the tray; if one pin pops out of line, the gate stays down.",
  body: [
    plate(),
    conveyor(),
    ...Array.from({ length: PACKETS }, (_, i) => `<g data-part="packet" data-i="${i}">${packet()}</g>`),
    hopper(),
    chest(),
    pinBlock(),
    ...PIN_XS.map((x, i) => `<g data-part="pin" data-i="${i}">${pinAt(x)}</g>`),
    tray(),
    `<g data-part="gate" transform="${k.translateAlong(P, [0, 0, GATE_HIGH])}">${gateBar()}</g>`,
    gatePosts(),
  ],
});

const html = k.plateHtml({
  fig: "Fig 1",
  title: "Pipeline bench",
  hint: "Press a pin to fail its test",
  readout: "publish open: 5 of 5 tests pass",
  keys: [
    { mark: "lit", label: "A test pin: it pops out of line when its test fails" },
    { mark: "raised", label: "Gate bar: lifts only when all five pins sit at the line" },
  ],
  caption:
    "How SocialPulse AI is meant to work: data enters the hopper, settles through Bronze, Silver and Gold, and reaches the tray only when every dbt test passes. Ingestion and the warehouse models are built; the test-gated publish step is planned.",
  body: `<div class="iso-stage" tabindex="0" role="group" aria-label="Pipeline bench. Press keys 1 to 5 to fail a test, 0 to reset.">${svg}</div>`,
});

const axis = { x: k.axisVector(P, [1, 0, 0]), z: k.axisVector(P, [0, 0, 1]) };
const live = { axis, PIN_PASS, PIN_FAIL, GATE_LOW, GATE_HIGH, PACKETS, CONV_LEN: CONV.x1 - CONV.x0 - 14 };
writeFileSync(
  join(ROOT, "app/components/bench.generated.ts"),
  `// Generated by scripts/build-bench.mjs. Do not edit by hand.\nexport const BENCH_HTML = ${JSON.stringify(html)};\nexport const BENCH_LIVE = ${JSON.stringify(live)};\n`,
);
writeFileSync(join(ROOT, "app/iso.css"), k.ISO_CSS);
console.log("wrote bench.generated.ts and iso.css");
