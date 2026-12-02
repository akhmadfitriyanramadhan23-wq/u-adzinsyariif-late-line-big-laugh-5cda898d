// Late Line, Big Laugh — make.fun entry
// One line excusing a late arrival: the elevator held me hostage, then
// released me with a written apology. Straight-faced, specific, and it
// ends on the action (forwarding the apology to HR) rather than explaining
// the joke. 126 characters, inside the 1–140 gate.
//
// Revision: the program now self-checks the gate before writing — the line
// must be 1–140 characters and not only whitespace — so a future edit that
// breaks the gate fails loudly here instead of silently at grading time.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The elevator held me hostage for forty minutes, then released me on floor three with a written apology I have forwarded to HR.";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line fails the 1–140 character gate (${line.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
