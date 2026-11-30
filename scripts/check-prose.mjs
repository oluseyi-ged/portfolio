/**
 * Fails if the dashes that read as AI slop creep back into the source.
 *
 *   node scripts/check-prose.mjs
 *
 * Em dashes and the spaced en dash are the tell. A hyphen in a compound word
 * ("multi-country", "cluster-manager") is fine and is not matched.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOTS = ["src"];
const EXTS = new Set([".ts", ".tsx", ".css", ".md", ".svg"]);
const BANNED = [
  { re: /—/g, name: "em dash" },
  { re: / – /g, name: "spaced en dash" },
];

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return walk(full);
    return EXTS.has(extname(full)) ? [full] : [];
  });

let found = 0;
for (const file of ROOTS.flatMap(walk)) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const { re, name } of BANNED) {
      re.lastIndex = 0;
      if (re.test(line)) {
        found++;
        console.error(`  ${file}:${i + 1}  ${name}`);
        console.error(`    ${line.trim().slice(0, 110)}`);
      }
    }
  });
}

if (found) {
  console.error(`\nprose: ${found} banned dash(es). Use a colon, a comma or a full stop.`);
  process.exit(1);
}
console.log("prose: no em dashes");
