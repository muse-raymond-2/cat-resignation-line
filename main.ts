// A formal notice, delivered with maximum feline indifference.
const fs = require("node:fs");
const entry = "Effective immediately, I resign: years of 6 a.m. yowling, litter-box inspections, and floor dining, yet never once promoted to the bed.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
