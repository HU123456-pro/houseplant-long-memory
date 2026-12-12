// craft-note: revised — polite surface ("no rush at all"), cutting
// underneath; drooping leaves are the one concrete plant detail, and
// the retired watering can lands the guilt without explaining it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "No rush at all — I've simply taught my last three leaves to droop in alphabetical order while your watering can enjoys its early retirement.";

const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", entry, "utf8");
console.log(entry);
