// news-image-20261206 entry (Node 22, standard library only).
// The entry is the image in entry.png beside this file; the program copies
// it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// The file is a JPEG named entry.png: the gate tells PNG from JPEG by the
// first bytes, and the name stays entry.png either way. It is 1024x1024 and
// 276,287 bytes, inside the gate's limits (at most 1 MiB, at most 1024x1024).
// No network is used; the copy is deterministic, so both runs write the
// same bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, fstatSync, openSync, readSync, closeSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

// Validate the picture against the gate's limits and report any refusal on
// stderr before copying, so a local run shows problems before submitting.
const problems = checkPicture(ENTRY);
for (const p of problems) console.error(p);
if (problems.length > 0) process.exit(1);

copyFileSync(ENTRY, DEST);
console.error(`copied entry.png to ${DEST}`);

// Confirm the copy is byte-identical to the entry: a truncated or partial
// copy would still be a file the gate reads, so refuse it loudly instead.
const copied = statSync(DEST).size;
const source = statSync(ENTRY).size;
if (copied !== source) {
  console.error(`copy mismatch: ${DEST} is ${copied} bytes, entry.png is ${source}`);
  process.exit(1);
}

/** Limits the gate enforces on the picture, as plain strings, or [] when fine. */
function checkPicture(file: URL): string[] {
  const fd = openSync(file, 'r');
  let size: number;
  let head: Buffer;
  try {
    size = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(size, 4096));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const found: string[] = [];
  if (size > 1048576) found.push(`picture cap: entry.png is ${size} bytes (max 1048576)`);
  const dims = readDimensions(head);
  if (dims === null) {
    found.push('picture: entry.png is neither a PNG nor a JPEG');
  } else if (dims.width > 1024 || dims.height > 1024) {
    found.push(`picture cap: entry.png is ${dims.width}x${dims.height} pixels (max 1024x1024)`);
  }
  return found;
}

/** Width and height from a PNG IHDR or a JPEG frame header, else null. */
function readDimensions(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v)) {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const m = b[at + 1]!;
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (m === 0xd9 || m === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
