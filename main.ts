import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late: a stranger made me reenact returning her phone for her followers in three takes.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
