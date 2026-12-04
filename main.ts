import { mkdirSync, writeFileSync } from "node:fs";

// Varian A: router membela diri — "itu salah firmware update".
const line =
  "Itu salah firmware update — semalam aku di-update, pagi ini aku lupa cara jadi router. Jujur, aku juga bingung.";

// Gate bounty: output harus satu baris, 1-140 karakter.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`Alibi di luar gate: ${line.length} karakter`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
