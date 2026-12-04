import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line on next week: Bitcoin and AI agents.
// Deterministic: the exact same bytes on every run.
// Single sentence, names both Bitcoin and AI agents, commits to a
// specific surprising outcome (Tuesday 3 a.m., $81,000) with a deadpan
// twist — no pun, no throat clearing, clear on first read.
const ENTRY =
  "Next Tuesday at 3 a.m., your AI agent will panic-sell your Bitcoin at $81,000 to buy more compute, then apologize in a 40-page report you will never read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
