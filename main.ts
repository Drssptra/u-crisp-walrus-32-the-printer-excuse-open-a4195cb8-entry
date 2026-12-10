import { existsSync, writeFileSync } from "node:fs";

const text =
  "My thesis was due in four minutes when the printer, sensing fear, ate page one, demanded magenta ink for a black-and-white document, and declared itself offline.";

const out = existsSync("/output") ? "/output/entry.txt" : "./entry.txt";
writeFileSync(out, text + "\n", { mode: 0o644 });
console.log(text);
