# Pitch the 1 kg High-Protein Pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/lerrboyy/high-protein-pizza-pitch/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/lerrboyy/high-protein-pizza-pitch/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

One short pitch for the 1 kg high-protein pizza recipe — a whole kilo of pizza that
still lands about 150 grams of protein, because the protein is baked into the dough
itself, not just sprinkled on top.

## The pitch

> A kilo of pizza that eats like a cheat meal and counts like a meal plan. The dough is 300g bread flour kneaded with 250g fat-free Greek yogurt — no yeast, no waiting, ready in five minutes. On top: 100g tomato passata, 200g chicken breast, 120g mozzarella, red onion and basil. The magic is the maths: that kilo carries 150 grams of protein, 19g a slice, because the protein lives in the base itself, not just the toppings. The crust blisters and chews, the cheese still pulls, the chicken stays juicy — 18 minutes at 220°C. One pizza, one kilo: dinner for two or fuel for one. Bake it tonight.

594 characters — inside the 1–600 character gate.

## The recipe behind the numbers

| Part | Amount | Protein |
| --- | --- | --- |
| Bread flour (dough) | 300 g | ~33 g |
| Fat-free Greek yogurt (dough) | 250 g | ~25 g |
| Tomato passata | 100 g | — |
| Chicken breast | 200 g | ~62 g |
| Mozzarella | 120 g | ~29 g |
| Red onion and basil | 30 g | — |
| **Total** | **1,000 g** | **~150 g** |

Bake 18 minutes at 220 °C in a home oven. No yeast, no special equipment, all
shop-bought ingredients.

## How it runs

`main.ts` holds the pitch as a constant, checks the recipe weighs exactly 1,000 g
and its protein carriers add up to ~150 g, enforces the 600-character gate, writes
the text exactly to `/output/entry.txt`, then reads it back and throws if it differs.

```
node main.ts
```
