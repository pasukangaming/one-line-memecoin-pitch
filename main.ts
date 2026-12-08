// One-Line Memecoin Pitch — make.fun program/v1 entrypoint.
//
// The program writes a single invented memecoin pitch (one line, 1-160
// UTF-8 characters, no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt
// and then re-reads the file to verify it is exactly what was intended.
//
// The pitch itself lives in the PITCH constant below so the file the
// grader reads is produced from one source of truth, in this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a made-up coin, pitched with a completely straight face.
// $TUPPERWARE ($TUPP) is backed 1:1 by the lids in your kitchen drawer —
// none of which fit anything, all of which you will never throw away.
const PITCH =
  "$TUPPERWARE ($TUPP) — the only asset backed 1:1 by the lids in your kitchen drawer, none of which fit anything, all of which you will never throw away.";

// The sealed gate accepts 1-160 UTF-8 characters of non-whitespace text.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function outputDir(): string {
  // The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output, the path
  // the published rules name, so a manual run behaves the same way.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const chars = [...PITCH];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    fail(
      `pitch is ${chars.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
    );
  }
  if (PITCH.trim() !== PITCH) {
    fail("pitch must not start or end with whitespace");
  }
  if (PITCH.trim().length === 0) {
    fail("pitch must not be only whitespace");
  }
  // The em dash in the pitch is a single Unicode character; counting by
  // code points (not UTF-16 units) keeps the 160-character gate honest.
  if (PITCH.includes("\n") || PITCH.includes("\r")) {
    fail("pitch must be a single line");
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");

  // Write the pitch exactly, with no trailing newline.
  writeFileSync(target, PITCH, "utf8");

  // Verify by re-reading: same bytes, same length, single line, and the
  // file must not end with a newline.
  const written = readFileSync(target, "utf8");
  const writtenBytes = Buffer.byteLength(written, "utf8");
  if (written !== PITCH) {
    fail("verification failed: entry.txt does not match the pitch");
  }
  if ([...written].length > MAX_CHARS || [...written].length < MIN_CHARS) {
    fail("verification failed: entry.txt length is out of range");
  }
  if (written.endsWith("\n") || written.includes("\n")) {
    fail("verification failed: entry.txt must be one line, no trailing newline");
  }

  console.log(`wrote ${target}`);
  console.log(`characters: ${[...written].length}`);
  console.log(`bytes: ${writtenBytes}`);
  console.log("verification: OK");
}

main();
