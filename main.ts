import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "Our office banned eating at desks, so the stairwell lunch club now runs a rota, a waitlist, and a bouncer checking badges.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
