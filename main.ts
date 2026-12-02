// Entry for make.fun's "The Funniest Thing Your Washing Machine Would Say" bounty.
// The program writes one line, in the washing machine's own voice, to
// /output/entry.txt, where the sealed scorer reads it and the judge compares
// it against the other entries two at a time.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I eat one sock per load and you still trust me with your favorite hoodie \u2014 that's not laundry, that's a hostage situation.";

// Guard: the sealed scorer rejects a blank entry, so refuse to write one.
if (!line.trim()) throw new Error("entry line must not be empty");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
