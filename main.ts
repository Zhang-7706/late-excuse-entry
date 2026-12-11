// The Funniest One-Line Excuse for Being Late.
//
// A tiny program whose whole job is to hand in the funniest
// one-line excuse for being late. The joke is a domestic dispute
// with an appliance: the narrator's alarm clock disagreed with
// them about what time it is — and the clock won the argument, so
// the narrator is late because they lost a debate with a machine
// that only has one opinion. The excuse stays under the gate's
// 120-character cap with room to spare.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'My alarm clock and I had a serious disagreement about what time it is, and unfortunately, it won the argument.';

// The sealed gate takes UTF-8 text of 1 to 120 characters, not only
// white space. Refuse to hand in a line that cannot pass it.
function assertGateOk(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 120) {
    throw new Error(`line is ${length} characters; the gate needs 1-120`);
  }
  if (line.trim().length === 0) {
    throw new Error('line is blank-only; the gate rejects it');
  }
}

function handIn(outDir: string): void {
  assertGateOk(EXCUSE);
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
}

// The grader mounts its output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
handIn(outDir);

// Keep a local copy beside the program too, in case grading reads
// the repo's own output folder instead of the mounted one.
if (outDir !== 'output') {
  handIn('output');
}
