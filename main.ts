import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY_TEXT =
  "The office plant died under my care, making it the only thing in this building that ever met a deadline.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
