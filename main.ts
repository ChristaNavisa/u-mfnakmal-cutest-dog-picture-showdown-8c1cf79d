// Cutest Dog Picture Showdown — entry program.
//
// Writes our own AI-generated cute dog portrait to /output/entry.png.
// The picture ships in this repository as dog.png (a single golden
// retriever puppy, head tilted, looking straight at the camera in a
// sunlit spring garden). This program copies those bytes verbatim, so
// every run produces the exact same file: deterministic by design.
//
// No network, no environment secrets, no generated content at run time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "dog.png");
const outputPath = "/output/entry.png";

const image = readFileSync(sourcePath);

if (image.length === 0 || !image.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("dog.png is not a whole PNG image");
}

if (image.length > 1_048_576) {
  throw new Error(`dog.png is ${image.length} bytes, over the 1 MiB gate cap`);
}

// PNG IHDR: width and height are the first two big-endian uint32s
// after the 8-byte magic and the 4-byte chunk length + 4-byte "IHDR".
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`dog.png is ${width}x${height}, over the 1024x1024 gate cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, image);

const written = readFileSync(outputPath);
if (!written.equals(image)) {
  throw new Error("entry.png does not match dog.png byte for byte");
}

console.log(`wrote ${outputPath} (${written.length} bytes)`);
