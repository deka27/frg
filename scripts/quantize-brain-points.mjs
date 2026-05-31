// Re-encodes the brain point cloud into a compact quantized binary (format v2).
//
// Input  (v1): u32 N | N×(f32 x,y,z) | N×(u8 r,g,b) | N×(u8 rand)   — 16 bytes/point
// Output (v2): u32 N | 6×f32 bbox     | N×(u16 x,y,z) | N×(u8 h)     | N×(u8 rand)
//                                                                     — 8 bytes/point
//
// Two lossless-at-this-scale reductions:
//  1. Positions f32 → u16 quantized over the bounding box (dequantized in BrainScene).
//     At the hero's render size a u16 step is < 1/100th of a pixel.
//  2. The shader only derives a single height scalar from colour
//     (h = (g + b − r + 1) / 3); RGB is never used directly, so we bake h to one byte.
//
// Usage: node scripts/quantize-brain-points.mjs [in.bin] [out.bin]
import { readFileSync, writeFileSync } from 'node:fs';

const inPath = process.argv[2] ?? 'src/assets/brain-points.bin';
const outPath = process.argv[3] ?? 'src/assets/brain-points.bin';

const buf = readFileSync(inPath);
const N = buf.readUInt32LE(0);
const pos = new Float32Array(buf.buffer, buf.byteOffset + 4, N * 3);
const col = new Uint8Array(buf.buffer, buf.byteOffset + 4 + N * 12, N * 3);
const rnd = new Uint8Array(buf.buffer, buf.byteOffset + 4 + N * 12 + N * 3, N);

// Bounding box over all points.
const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < N; i++) {
	for (let a = 0; a < 3; a++) {
		const v = pos[i * 3 + a];
		if (v < min[a]) min[a] = v;
		if (v > max[a]) max[a] = v;
	}
}
const ext = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];

const out = Buffer.alloc(4 + 24 + N * 6 + N + N);
out.writeUInt32LE(N, 0);
for (let a = 0; a < 3; a++) out.writeFloatLE(min[a], 4 + a * 4);
for (let a = 0; a < 3; a++) out.writeFloatLE(max[a], 16 + a * 4);

let o = 28;
// u16 positions
for (let i = 0; i < N; i++) {
	for (let a = 0; a < 3; a++) {
		const q = ext[a] > 0 ? Math.round(((pos[i * 3 + a] - min[a]) / ext[a]) * 65535) : 0;
		out.writeUInt16LE(q, o);
		o += 2;
	}
}
// u8 height (matches the shader's pre-contrast h)
for (let i = 0; i < N; i++) {
	const r = col[i * 3] / 255, g = col[i * 3 + 1] / 255, b = col[i * 3 + 2] / 255;
	const h = Math.min(1, Math.max(0, (g + b - r + 1) / 3));
	out.writeUInt8(Math.round(h * 255), o++);
}
// u8 rand (unchanged)
for (let i = 0; i < N; i++) out.writeUInt8(rnd[i], o++);

writeFileSync(outPath, out);
console.log(`v2: ${N} points, ${(buf.length / 1024 / 1024).toFixed(2)}MB → ${(out.length / 1024 / 1024).toFixed(2)}MB`);
