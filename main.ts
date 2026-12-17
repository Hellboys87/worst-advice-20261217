// Worst advice actually followed, in one line (137/140 chars).
// Construction: quote the plausible-sounding advice verbatim, attribute it
// to the best man (so the speaker trusted it), then land the concrete
// damage in one escalating image — a toast thanking his bride's ex by
// name, twice, "for letting her go." The delayed "twice" is the wince:
// once is a slip, twice means nobody stopped him. "I ate alone" closes
// on the cost instead of the gaffe, so the last beat is the consequence.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "'Just wing it, sincerity beats prep,' my best man said; " +
  "my toast thanked my bride's ex by name — twice — for letting her go. I ate alone.";

// Guard the competition constraint before writing anything.
if (line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
