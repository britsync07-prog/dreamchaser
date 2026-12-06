import puppeteer from 'puppeteer-core';
import fs from 'node:fs/promises';
const OUT = 'docs/research/dreamchasersac/source';
const PAGES = ['/privacy-policy/', '/terms-and-conditions/'];
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
for (const rel of PAGES) {
  const key = rel === '/' ? 'blog-index' : rel.replace(/\/|[^a-z0-9-]/gi, '').replace(/-+/g, '-').slice(1);
  await p.goto('https://dreamchasersac.com' + rel, { waitUntil: 'networkidle2', timeout: 90000 });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 1200));
  await p.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 600));
  await fs.writeFile(`${OUT}/${key}.html`, await p.content(), 'utf-8');
  console.log('saved', key);
}
await b.close();
