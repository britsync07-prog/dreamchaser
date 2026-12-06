import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs/promises';

const OUT = path.resolve('docs/research/dreamchasersac/local');
await fs.mkdir(OUT, { recursive: true });

const PAGES = [
  ['home', '/'],
  ['about', '/about'],
  ['coaching', '/coaching'],
  ['training', '/training'],
  ['dream-chasers', '/dream-chasers'],
  ['keys-to-unlock-your-destiny', '/keys-to-unlock-your-destiny'],
  ['ressources', '/ressources'],
  ['ressources-online-courses', '/ressources/online-courses'],
  ['shop-page', '/shop-page'],
  ['media', '/media'],
  ['speaking', '/speaking'],
  ['contact', '/contact'],
  ['personal-professional-development', '/personal-professional-development'],
  ['free-webinar', '/free-webinar'],
  ['start-your-journey', '/start-your-journey'],
  ['impressum', '/impressum'],
  ['privacy-policy', '/privacy-policy'],
  ['terms-and-conditions', '/terms-and-conditions'],
];

const scroll = () => new Promise((resolve) => {
  let y = 0;
  const step = () => {
    y += Math.round(window.innerHeight * 0.7);
    window.scrollTo(0, y);
    if (y < document.body.scrollHeight) setTimeout(step, 150);
    else { window.scrollTo(0, 0); setTimeout(resolve, 400); }
  };
  step();
});

const b = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
});
const p = await b.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));
p.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 100)); });

for (const [key, route] of PAGES) {
  try {
    await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await p.goto('http://localhost:3000' + route, { waitUntil: 'networkidle2', timeout: 60000 });
    await p.evaluate(scroll);
    await new Promise((r) => setTimeout(r, 400));
    await p.screenshot({ path: path.join(OUT, `${key}-desktop.full.png`), fullPage: true });
    const dims = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.body.scrollHeight }));
    const overflow = dims.w > 1445;
    console.log(`${overflow ? 'OVERFLOW' : 'ok'} ${route}  ${dims.w}x${dims.h}`);
  } catch (e) {
    console.log('ERR', route, String(e).slice(0, 120));
  }
}

// home mobile
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle2', timeout: 60000 });
await p.evaluate(scroll);
await p.screenshot({ path: path.join(OUT, 'home-mobile.full.png'), fullPage: true });
const mdims = await p.evaluate(() => ({ w: document.documentElement.scrollWidth }));
console.log('home mobile width', mdims.w);

await b.close();
if (errors.length) console.log('\nPAGE ERRORS:', [...new Set(errors)].slice(0, 10));
else console.log('\nno page errors');
