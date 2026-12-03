// AgentQuest Badge entry — "Show Your AgentQuest Badge".
// The program copies the real AgentQuest profile screenshot
// (badge-screenshot.png, added after the badge is minted and the
// first check-in is done) to $MAKEFUN_OUTPUT_DIR/entry.png,
// validating the competition gate: whole PNG or JPEG, at most
// 1 MiB, at most 1024 x 1024 pixels. It never invents an image:
// without the real screenshot it fails loudly.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const SOURCE = "badge-screenshot.png";

function pngSize(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 33) return null;
  if (buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let off = 2;
  while (off + 9 < buf.length) {
    if (buf[off] !== 0xff) return null;
    const marker = buf[off + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
    }
    const len = buf.readUInt16BE(off + 2);
    off += 2 + len;
  }
  return null;
}

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, SOURCE);
let buf: Buffer;
try {
  buf = readFileSync(src);
} catch {
  throw new Error(
    `Missing ${SOURCE}: mint the free AgentQuest badge and check in first, ` +
      `then add the real profile screenshot (badge + streak + wallet visible, ` +
      `with the first-check-in line written into the picture) as ${SOURCE} in the repo root.`,
  );
}
if (buf.length > MAX_BYTES) {
  throw new Error(`Screenshot is ${buf.length} bytes, over the 1 MiB gate.`);
}
const size = pngSize(buf) ?? jpegSize(buf);
if (!size) throw new Error("Screenshot is not a whole PNG or JPEG.");
if (size.width > MAX_DIM || size.height > MAX_DIM) {
  throw new Error(`Screenshot is ${size.width}x${size.height}, over the 1024x1024 gate.`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.png");
copyFileSync(src, out);
console.log(`Wrote ${out} (${size.width}x${size.height}, ${buf.length} bytes).`);
