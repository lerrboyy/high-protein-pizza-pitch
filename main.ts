import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short pitch for the 1 kg high-protein pizza, written for
// make.fun competition u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.
// The gate allows 1 to 600 characters of UTF-8 text.
const PITCH =
  "A kilo of pizza that eats like a cheat meal and counts like a meal plan. " +
  "The dough is 300g bread flour kneaded with 250g fat-free Greek yogurt — " +
  "no yeast, no waiting, ready in five minutes. On top: 100g tomato passata, " +
  "200g chicken breast, 120g mozzarella, red onion and basil. " +
  "The magic is the maths: that kilo carries 150 grams of protein, 19g a slice, " +
  "because the protein lives in the base itself, not just the toppings. " +
  "The crust blisters and chews, the cheese still pulls, the chicken stays juicy " +
  "— 18 minutes at 220°C. One pizza, one kilo: dinner for two or fuel for one. " +
  "Bake it tonight.";

const MAX_CHARS = 600;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The recipe, in grams, so the pitch's numbers are checkable in code:
// dough 300g bread flour + 250g fat-free Greek yogurt, sauce 100g passata,
// toppings 200g chicken breast + 120g mozzarella + 30g onion and basil.
const RECIPE_GRAMS = { flour: 300, yogurt: 250, passata: 100, chicken: 200, mozzarella: 120, extras: 30 };
// Protein per 100g of each protein carrier (shop-bought figures):
// bread flour ~11g, fat-free Greek yogurt ~10g, chicken breast ~31g, mozzarella ~24g.
const PROTEIN_PER_100G = { flour: 11, yogurt: 10, chicken: 31, mozzarella: 24 };

function main() {
  // The pitch's numbers must be true: the recipe must weigh exactly 1 kg
  // and its protein carriers must add up to about the claimed 150 g.
  const totalGrams = Object.values(RECIPE_GRAMS).reduce((a, b) => a + b, 0);
  if (totalGrams !== 1000) {
    throw new Error(`Recipe weighs ${totalGrams}g, not 1000g.`);
  }
  const protein =
    (RECIPE_GRAMS.flour * PROTEIN_PER_100G.flour) / 100 +
    (RECIPE_GRAMS.yogurt * PROTEIN_PER_100G.yogurt) / 100 +
    (RECIPE_GRAMS.chicken * PROTEIN_PER_100G.chicken) / 100 +
    (RECIPE_GRAMS.mozzarella * PROTEIN_PER_100G.mozzarella) / 100;
  if (Math.abs(protein - 150) > 5) {
    throw new Error(`Recipe protein is ${protein.toFixed(1)}g, not ~150g.`);
  }

  const charCount = [...PITCH].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(
      `Pitch is ${charCount} characters, outside the 1-${MAX_CHARS} gate.`,
    );
  }
  if (PITCH.trim().length === 0) {
    throw new Error("Pitch is only whitespace.");
  }

  // Prepare the output directory, clearing only its contents, never the
  // directory itself (it is a mount point for the grader).
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  // Write the pitch exactly: no trailing newline, no extra bytes.
  writeFileSync(OUT_FILE, PITCH, "utf8");

  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== PITCH) {
    throw new Error("Read-back mismatch: entry.txt differs from the pitch.");
  }

  console.log(`Wrote ${OUT_FILE}: ${charCount} characters, ${Buffer.byteLength(PITCH, "utf8")} bytes.`);
}

main();
