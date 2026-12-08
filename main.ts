import { writeFileSync, mkdirSync } from "node:fs";

const joke = "Someone keeps stealing my yogurt from the communal fridge, so I labeled it 'Q3 projections' and now nobody touches it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
