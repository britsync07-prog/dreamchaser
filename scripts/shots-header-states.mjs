import puppeteer from 'puppeteer-core';
import path from 'node:path';
const OUT = path.resolve('docs/research/dreamchasersac/shots');
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto('https://dreamchasersac.com/', { waitUntil: 'networkidle2', timeout: 90000 });
await p.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 800));
await p.screenshot({ path: path.join(OUT, 'hdr-top.png'), clip: { x: 0, y: 0, width: 1440, height: 175 } });

// click the MENU button in the white bar
const clicked = await p.evaluate(() => {
  const els = [...document.querySelectorAll('button, a, .hfe-icon, [class*="menu-toggle"], [class*="off-canvas"], .elementor-widget-theme-nav-menu button, .elementor-menu__toggle, [aria-label]')];
  const m = els.find(e => /menu/i.test(e.textContent || '') && e.offsetParent && e.getBoundingClientRect().top > 90 && e.getBoundingClientRect().top < 200);
  if (m) { m.click(); return m.className.slice(0, 80); }
  return null;
});
console.log('clicked:', clicked);
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: path.join(OUT, 'hdr-menu-open.png') });

// hover Books for dropdown
await p.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 600));

// mobile
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.reload({ waitUntil: 'networkidle2', timeout: 90000 });
await new Promise(r => setTimeout(r, 800));
await p.screenshot({ path: path.join(OUT, 'hdr-m-top.png'), clip: { x: 0, y: 0, width: 390, height: 300 } });
const mclick = await p.evaluate(() => {
  const els = [...document.querySelectorAll('button, a, [class*="toggle"]')];
  const m = els.find(e => (e.className || '').toString().toLowerCase().includes('hamburger') || (e.getAttribute('aria-label') || '').toLowerCase().includes('menu') || /menu/i.test(e.textContent || '') && e.offsetParent);
  if (m) { m.click(); return (m.className || '').toString().slice(0, 80); }
  return null;
});
console.log('mobile clicked:', mclick);
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: path.join(OUT, 'hdr-m-open.png') });

await b.close();
console.log('done');
