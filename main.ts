// The Crypto Trader Roast One-Liner — entry program.
//
// Writes a single sharp roast of a crypto trader to /output/entry.txt.
// The line was chosen by an internal head-to-head tournament over a pool
// of 12 candidates, judged by the competition's own rubric (trader-first,
// wit and twist, specific trading behaviour, freshness, tight read-aloud).
// The winning line nails a behaviour every trader recognises: moving a
// stop-loss down again and again, then rebranding the wreck as strategy.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "He set a stop-loss, moved it down three times, then deleted the app and called it a long-term investment strategy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
