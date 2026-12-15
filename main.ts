// The Fridge Texts at 3AM — one line, no dependencies, deterministic.
// Coordinator revision: re-read against the judge brief after a local run;
// needy situationship framing already lands, so the entry text is
// kept byte-identical after the revision run.
//
// Craft notes (candidates drafted and cut):
//   - "close my door" / "I'm cold" / "the light hurts": the obvious fridge
//     jokes; everyone in the field will send some version of them.
//   - Expired yogurt / guest cheese / Tuesday pasta: good props, but the
//     laugh sits on the food, not on the owner — less relatable.
//   - Cereal over the sink "like a raccoon": vivid, but it reads as a
//     narrator describing you, not as a needy text from the appliance.
//   - Kept: the universal 3am ritual — open the fridge, stare into the
//     light, take nothing, close it, repeat. Framing that loop as a
//     situationship gives the fridge a dry, slightly needy voice, and
//     the expiring milk keeps it unmistakably a fridge while setting a
//     deadline on the relationship talk. "u up?" opens it as a text
//     before it is anything else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "u up? you've opened me three times tonight and taken nothing. if we're in a situationship, I need clarity before the milk expires.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
