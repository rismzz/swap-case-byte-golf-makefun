import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "latin1");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
writeFileSync("/output/" + name.replace(".in", ".out"), swapped, "latin1");
