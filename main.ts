// The Useless Invention Pitch Tank — one-line pitch for a useless everyday invention.
// The pitch: a named made-up object (the SockPairer), an ordinary job (pairing socks)
// it manages to do worse than nothing, delivered straight-faced to an investor.
import * as fs from "node:fs";
import * as path from "node:path";

const PITCH =
  "Investors, meet the SockPairer: it finds your missing sock, pairs it with a sock that isn't yours, and charges both of them a finder's fee.";

// The pitch stays inside the sealed 1-200 char gate: verified below by the
// length guard, and the program throws instead of writing an invalid entry.
function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const text = PITCH;
  if (text.length < 1 || text.length > 200) {
    throw new Error(`pitch must be 1-200 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("pitch must not be only whitespace");
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

main();
