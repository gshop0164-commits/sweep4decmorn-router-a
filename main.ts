import { mkdirSync, writeFileSync } from "node:fs";

// Varian A: router membela diri — "itu salah firmware update".
const line =
  "Itu salah firmware update — semalam aku di-update, pagi ini aku lupa cara jadi router. Jujur, aku juga bingung.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
