// The Product Photo Prompt Formula
// One reusable fill-in prompt formula plus one filled example.
// Every photographic decision is a labelled slot with a locked default,
// so a new product drops in by swapping only [PRODUCT] and [PROP].
// Gate: 1-780 characters. Brief: under 120 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  'FORMULA: "Studio e-commerce hero photo of [PRODUCT: material+colour+size]; ANGLE:[centred 3/4, eye-level, fills 70% frame]; POSE:[feature/handle right, uncropped]; LENS:[85mm, f/8, sharp front-to-back]; LIGHT:[large softbox 45° left, fill-card right, rim-light behind, 5500K]; BG:[seamless warm-white cyclorama]; SURFACE:[pale oak board]; SHADOW:[soft contact shadow under base]; PROP:[one small scale prop beside it]; STYLE:[minimalist premium, true colour, label square to camera, photoreal, ultra-detailed]; ASPECT:[1:1]; NEGATIVE:[hands, added text, watermark, glare, distortion, clutter]."',
  "EXAMPLE: matte sage ceramic mug, 350ml, handle right, eucalyptus sprig prop; other slots unchanged.",
  "New product? Swap [PRODUCT]+[PROP] only—catalogue stays consistent.",
].join("\n");

// Fail loudly rather than emit an entry that breaks the gate or the brief,
// or that drops a required photographic slot.
const requiredSlots = [
  "[PRODUCT:",
  "ANGLE:[",
  "POSE:[",
  "LENS:[",
  "LIGHT:[",
  "BG:[",
  "SURFACE:[",
  "SHADOW:[",
  "PROP:[",
  "STYLE:[",
  "ASPECT:[",
  "NEGATIVE:[",
  "EXAMPLE:",
];
for (const slot of requiredSlots) {
  if (!entry.includes(slot)) throw new Error(`missing required slot: ${slot}`);
}

const output = entry + "\n";
const words = output.trim().split(/\s+/).length;
if (output.length < 1 || output.length > 780) {
  throw new Error(`entry.txt must be 1-780 characters, got ${output.length}`);
}
if (words >= 120) {
  throw new Error(`entry must be under 120 words, got ${words}`);
}
if (!output.trim()) throw new Error("entry.txt must not be only whitespace");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), output, "utf8");
console.log(`wrote entry.txt (${output.length} chars, ${words} words)`);
