import puppeteer from 'puppeteer-core';
import path from 'node:path';
const OUT = path.resolve('docs/research/dreamchasersac/shots');
const scroll = () => new Promise((resolve) => {
  let y = 0;
  const step = () => {
    y += Math.round(window.innerHeight * 0.7);
    window.scrollTo(0, y);
    if (y < document.body.scrollHeight) setTimeout(step, 250);
    else { window.scrollTo(0, 0); setTimeout(resolve, 800); }
  };
  step();
});
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto('https://dreamchasersac.com/', { waitUntil: 'networkidle2', timeout: 90000 });
await p.evaluate(scroll);
await new Promise(r => setTimeout(r, 1500));
for (const [name, y] of [['home-d-mid', 2600], ['home-d-low', 4200]]) {
  await p.evaluate(v => window.scrollTo(0, v), y);
  await new Promise(r => setTimeout(r, 1000));
  await p.screenshot({ path: path.join(OUT, name + '.png') });
}
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.reload({ waitUntil: 'networkidle2', timeout: 90000 });
await p.evaluate(scroll);
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: path.join(OUT, 'home-m-top.png') });
await b.close();
console.log('done');
