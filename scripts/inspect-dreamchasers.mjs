/**
 * Observation pass for dreamchasersac.com.
 * Drives the real installed Chrome via puppeteer-core.
 * Outputs: screenshots (desktop+mobile), asset manifest, page brief JSON.
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs/promises';
import path from 'node:path';

const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ORIGIN = 'https://dreamchasersac.com';
const OUT = path.resolve('docs/research/dreamchasersac');
const SHOTS = path.join(OUT, 'shots');
const SRC = path.join(OUT, 'source');

const TARGETS = [
  '/', '/about/', '/ressources/', '/ressources/online-courses/', '/coaching/',
  '/training/', '/dream-chasers/', '/keys-to-unlock-your-destiny/',
  '/shop-page/', '/media/', '/speaking/', '/contact/', '/personal-professional-development/',
  '/free-webinar/', '/start-your-journey/', '/impressum/',
];

const slug = (u) => (u === '/' ? 'home' : u.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

async function scrollThrough(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += Math.round(window.innerHeight * 0.7);
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 220);
        else { window.scrollTo(0, 0); setTimeout(resolve, 900); }
      };
      step();
    });
  });
}

const collect = () => {
  const abs = (u) => { try { return new URL(u, location.href).href; } catch { return u; } };
  const css = (el) => {
    const s = getComputedStyle(el);
    return {
      fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.fontWeight,
      lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, textTransform: s.textTransform,
      color: s.color, backgroundColor: s.backgroundColor, padding: s.padding, margin: s.margin,
      maxWidth: s.maxWidth, display: s.display, gap: s.gap, borderRadius: s.borderRadius,
    };
  };
  const imgs = [...document.querySelectorAll('img')].map((i) => ({
    src: abs(i.currentSrc || i.src), srcset: i.srcset || null, alt: i.alt,
    w: i.naturalWidth, h: i.naturalHeight,
    cw: i.clientWidth, ch: i.clientHeight, loading: i.loading,
    cls: i.className, parentCls: i.parentElement?.className || '',
  })).filter((i) => i.src && !i.src.startsWith('data:'));
  const videos = [...document.querySelectorAll('video, source')].map((v) => ({
    tag: v.tagName, src: v.src || v.getAttribute('src'), type: v.type || null,
  })).filter((v) => v.src);
  const bgImgs = [...document.querySelectorAll('*')].map((el) => {
    const b = getComputedStyle(el).backgroundImage;
    if (b && b !== 'none' && b.includes('url(')) {
      const m = b.match(/url\(["']?([^"')]+)["']?\)/);
      return m ? { el: el.tagName + '.' + (el.className || '').toString().slice(0, 40), src: abs(m[1]) } : null;
    }
    return null;
  }).filter(Boolean);
  const fonts = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } })
    .filter((r) => r.type === CSSRule.FONT_FACE_RULE)
    .map((r) => ({ family: r.style.fontFamily, src: r.style.src, weight: r.style.fontWeight, style: r.style.fontStyle }));
  const fontLinks = [...document.querySelectorAll('link[rel=stylesheet],link[rel=preload]')]
    .map((l) => l.href).filter((h) => /fonts|googleapis|gstatic/i.test(h));
  const sections = [...document.querySelectorAll('header, main > *, main section, footer, [data-element_type="section"], .elementor-section, .e-con')]
    .slice(0, 120).map((el, i) => ({
      i, tag: el.tagName, cls: (el.className || '').toString().slice(0, 120),
      id: el.id || null,
      text: (el.innerText || '').trim().slice(0, 160).replace(/\s+/g, ' '),
      rect: (() => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; })(),
      css: css(el),
    }));
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => ({
    tag: h.tagName, text: h.innerText.trim().slice(0, 200), css: css(h),
  }));
  const buttons = [...document.querySelectorAll('a.button, button, .elementor-button, [role=button], .wp-block-button__link')]
    .map((b) => ({
      tag: b.tagName, text: (b.innerText || '').trim().slice(0, 80), href: b.href || null,
      cls: (b.className || '').toString().slice(0, 100), css: css(b),
    })).filter((b) => b.text);
  const rootVars = (() => {
    const s = getComputedStyle(document.documentElement); const out = {};
    for (const n of s) if (n.startsWith('--')) out[n] = s.getPropertyValue(n).trim();
    return out;
  })();
  return {
    url: location.href, title: document.title,
    meta: {
      description: document.querySelector('meta[name=description]')?.content || null,
      generator: document.querySelector('meta[name=generator]')?.content || null,
      viewport: document.querySelector('meta[name=viewport]')?.content || null,
    },
    bodyCss: css(document.body),
    docWidth: document.documentElement.scrollWidth,
    bodyHeight: document.body.scrollHeight,
    fonts, fontLinks, rootVars, headings, buttons, sections, imgs, bgImgs, videos,
    navLinks: [...document.querySelectorAll('header a, nav a')].map((a) => ({
      text: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 60),
      href: a.href,
    })).filter((a) => a.href && a.href.startsWith(location.origin)),
    footerLinks: [...document.querySelectorAll('footer a')].map((a) => ({
      text: (a.innerText || '').trim().slice(0, 60), href: a.href,
    })).filter((a) => a.href),
  };
};

(async () => {
  await fs.mkdir(SHOTS, { recursive: true });
  await fs.mkdir(SRC, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
    defaultViewport: null,
  });
  const manifest = { origin: ORIGIN, pages: {} };
  for (const rel of TARGETS) {
    const url = ORIGIN + (rel === '/' ? '/' : rel);
    const key = slug(rel);
    const page = await browser.newPage();
    try {
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
      await scrollThrough(page);
      await new Promise((r) => setTimeout(r, 1200));
      const data = await page.evaluate(collect);
      await page.screenshot({ path: path.join(SHOTS, `${key}-desktop-full.png`), fullPage: true });
      await page.screenshot({ path: path.join(SHOTS, `${key}-desktop-hero.png`) });
      await fs.writeFile(path.join(SRC, `${key}.json`), JSON.stringify(data, null, 2));
      await fs.writeFile(path.join(SRC, `${key}.html`),
        await page.content(), 'utf-8');
      // mobile
      await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await page.reload({ waitUntil: 'networkidle2', timeout: 90000 });
      await scrollThrough(page);
      await new Promise((r) => setTimeout(r, 1000));
      const mdata = await page.evaluate(collect);
      await page.screenshot({ path: path.join(SHOTS, `${key}-mobile-full.png`), fullPage: true });
      await fs.writeFile(path.join(SRC, `${key}-mobile.json`), JSON.stringify(mdata, null, 2));
      manifest.pages[rel] = {
        url, key, title: data.title,
        sizes: { desktop: { w: data.docWidth, h: data.bodyHeight }, mobile: { w: mdata.docWidth, h: mdata.bodyHeight } },
        images: data.imgs.length, sections: data.sections.length, headings: data.headings.length,
        fonts: [...new Set(data.fonts.map((f) => f.family))],
        httpOk: true,
      };
      console.log(`OK  ${rel}  ${data.title}  d:${data.bodyHeight}px m:${mdata.bodyHeight}px imgs:${data.imgs.length}`);
    } catch (e) {
      manifest.pages[rel] = { url, key, error: String(e).slice(0, 220) };
      console.log(`ERR ${rel}  ${String(e).slice(0, 160)}`);
    } finally { await page.close(); }
  }
  await browser.close();
  await fs.writeFile(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('\nmanifest ->', path.join(OUT, 'manifest.json'));
})().catch((e) => { console.error(e); process.exit(1); });
