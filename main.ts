import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Brown-Butter Vanilla Brioche Donuts (12)
Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g salt, 240ml warm milk (40C), 2 eggs (100g), 80g soft butter, 1 tsp vanilla.
Glaze: 60g butter, 250g icing sugar, 3 tbsp milk, 1 tsp vanilla, pinch salt. Plus 1.5L neutral oil.
1. Whisk flour, sugar, yeast, salt. Add milk, eggs, vanilla; knead 3 min. Add butter in 3 pieces; knead 8-10 min until smooth, elastic, pulling from bowl.
2. Cover, rise 60-75 min at 24-26C until doubled. Roll 1.2cm thick on floured board; cut twelve 8cm rounds, 3cm holes. Rest on floured parchment 30-40 min until puffy; a fingertip dent springs back slowly.
3. Heat oil to 175C in deep pot. Fry 3 at a time, 60-75 sec per side, deep golden, oil held 170-180C. Drain on rack 2 min.
4. Brown glaze butter 3-4 min until amber, nutty. Whisk in icing sugar, milk, vanilla, salt to thick pouring glaze. Dip warm donuts, set 10 min, eat within 4 hours: crisp edges, pillowy crumb, toasty vanilla glaze.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
