// One Line, Real Pain: Deploying on a Friday
// Prints exactly one line (106 chars, cap 140) and nothing else.

const MAX_CHARS = 140;

const line: string =
  "I deploy on Fridays so the outage gets a weekend away too — it has earned it, and so has my on-call phone.";

// Guard the cap in code points, the way the 140-char limit reads.
if ([...line].length > MAX_CHARS) {
  throw new Error(`line too long: ${[...line].length} > ${MAX_CHARS}`);
}

console.log(line);
