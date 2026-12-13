// A bulb keeps its counsel until the seal breaks.
// Cold air spills first, then the small white glare.
// Shelves hold their jars like witnesses in rows.
// Midnight snacks prefer an audience of pickles.
// One honest line can carry a whole kitchen.
// The output folder is prepared before writing.
// Plain text suits a confession with no garnish.
// Nothing here needs a second paragraph.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "At 3 a.m. I lit Mum at the open door eating cold roast potatoes in her coat, mumbling 'waste is a sin'; at breakfast she blamed the dog, paid in potato.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// A button kept is a small repair waiting for its morning.
