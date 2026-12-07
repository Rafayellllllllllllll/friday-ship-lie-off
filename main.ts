// Writes the lie a developer tells themselves before a Friday ship.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Staging has been quiet since noon, the diff is twelve lines, and if it were going to break, someone would have scheduled it for Monday.");
