import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm a digital plumber for apps: I find where they leak money, then nag engineers until they tighten the pipes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(entry.length + " chars");
