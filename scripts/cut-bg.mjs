import sharp from "sharp";
// uso: node scripts/cut-bg.mjs entrada.png saida.webp — remove fundo branco por flood fill a partir das bordas
const [,, src, out] = process.argv;
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const seen = new Uint8Array(w * h);
const isBg = (i) => data[i*4+3] < 10 || data[i*4] > 232 && data[i*4+1] > 232 && data[i*4+2] > 232;
const q = [];
for (let x = 0; x < w; x++) q.push(x, (h-1)*w + x);
for (let y = 0; y < h; y++) q.push(y*w, y*w + w-1);
while (q.length) {
  const i = q.pop();
  if (seen[i] || !isBg(i)) continue;
  seen[i] = 1; data[i*4+3] = 0;
  const x = i % w, y = (i / w) | 0;
  if (x > 0) q.push(i-1); if (x < w-1) q.push(i+1);
  if (y > 0) q.push(i-w); if (y < h-1) q.push(i+w);
}
// suaviza a borda: pixels claros vizinhos do fundo ficam semi-transparentes
for (let i = 0; i < w*h; i++) {
  if (seen[i]) continue;
  const x = i % w;
  const nb = [i-1, i+1, i-w, i+w].some(j => j >= 0 && j < w*h && seen[j] && Math.abs((j % w) - x) <= 1);
  if (nb) { const l = (data[i*4]+data[i*4+1]+data[i*4+2])/3; data[i*4+3] = Math.max(0, Math.min(255, (255 - l) * 4)); }
}
await sharp(data, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 90 }).toFile(out);
console.log("ok", w, h);
