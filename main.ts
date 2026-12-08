import { writeFileSync, mkdirSync } from "node:fs";

const joke = "Someone keeps stealing my yogurt from the communal fridge, so I labeled it 'Q3 projections' and now nobody touches it.";
// The gag works because nobody at work ever volunteers to touch quarterly planning material.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
