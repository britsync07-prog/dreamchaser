/**
 * Download all observed dreamchasersac.com assets into public/sites/dreamchasersac/.
 * Mirrors the source path after /wp-content/.
 * Run: node scripts/download-dreamchasers-assets.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('public/sites/dreamchasersac');
const MAX_BYTES = 60 * 1024 * 1024;

const lines = (await fs.readFile('docs/research/dreamchasersac/asset-urls-2.txt', 'utf-8'))
  .split('\n').map((l) => l.trim()).filter((l) => l.startsWith('https://dreamchasersac.com/wp-content/'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ok = 0, fail = 0;
for (const url of lines) {
  const rel = url.replace('https://dreamchasersac.com/wp-content/', '');
  const dest = path.join(OUT, rel);
  const exists = await fs.access(dest).then(() => true, () => false);
  if (exists) { ok++; continue; }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  let status = 0;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const r = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0', 'referer': 'https://dreamchasersac.com/' },
        redirect: 'follow', signal: AbortSignal.timeout(240000),
      });
      status = r.status;
      if (status === 200) {
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length < 300 || buf.length > MAX_BYTES) {
          console.log('skip(size)', rel, buf.length);
          fail++;
          status = 0;
          break;
        }
        await fs.writeFile(dest, buf);
        ok++;
        break;
      }
      if (status === 429 || status >= 500) { await sleep(2000 * attempt); continue; }
      console.log(`fail(${status}) ${rel}`);
      fail++;
      break;
    } catch (e) {
      status = 0;
      await sleep(1500 * attempt);
    }
  }
  if (status === 200) await sleep(300);
}
console.log(`\n${ok} ok, ${fail} fail`);
