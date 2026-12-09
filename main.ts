// Describe Your Cat in One Line.
//
// A small program that composes the entry's one line from a cat profile --
// name, look, nightly ritual, signature crime, punchline -- and prints it.
// The bounty caps the line at 200 characters, so the program refuses to
// print a line that breaks the cap. The judge compares entries by the
// entry.txt file, so the program also writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (which stands in for /output outside the
// grader, and defaults to /output).

const fs = require("node:fs");
const path = require("node:path");

const CAT = {
  name: "Nori",
  look: "my tuxedo cat",
  ritual: "audits the kitchen at 3 a.m.",
  crime: "knocking one mug off the counter, never the same mug twice",
  punchline: "then sleeps on my pillow like the victim",
};

const MAX_CHARS = 200;

// Compose the one line from the profile's parts, in one sentence.
function describe(cat) {
  return (
    `${cat.name}, ${cat.look}, ${cat.ritual} by ` +
    `${cat.crime}, ${cat.punchline}.`
  );
}

function main() {
  const line = describe(CAT).replace(/\s+/g, " ").trim();
  if (line.includes("\n")) {
    throw new Error("line must be exactly one line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  console.log(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
