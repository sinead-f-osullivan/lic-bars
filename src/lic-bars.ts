import { readFileSync } from "node:fs";
const raw = readFileSync(0, "utf8");
const pkg = JSON.parse(raw) as { licenses?: Record<string, string> };
const counts = new Map<string, number>();
for (const lic of Object.values(pkg.licenses ?? {})) {
  counts.set(lic, (counts.get(lic) ?? 0) + 1);
}
for (const [lic, n] of counts) {
  process.stdout.write(`${lic.padEnd(12)} ${"#".repeat(n)} (${n})\n`);
}