// Caroselli "news / case study" guidati da content-stories.json. Uso: node scripts/build-story.cjs [slug ...]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const S = require('./svg.cjs');
const { pageChecks } = require('./checks.cjs');
const ROOT = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'content-stories.json'), 'utf8'));
const only = process.argv.slice(2);
const FORMATS = { instagram: { cls: 'instagram', W: 1080, H: 1350, top: 80, bottom: 80 }, tiktok: { cls: 'tiktok', W: 1080, H: 1920, top: 250, bottom: 250 } };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const LOGO = '../../../assets/logo-transparent.png';
const cursor = (c, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3 L19 12 L12 13.5 L9 21 Z"/></svg>`;

function footer(n, closing) {
  const counter = `<span class="counter" data-key="counter">${n}/8</span>`;
  if (closing) return `<div class="footer">${counter}</div>`;
  return `<div class="footer"><img class="logo" src="${LOGO}" alt="Propaganda Adv"><div class="fright"><span class="swipe">${S.icons.arrow}</span>${counter}</div></div>`;
}
const shell = (fmt, bg, n, inner, closing, extra = '') =>
  `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><link rel="stylesheet" href="../../../css/base.css"></head><body class="${fmt}"><div class="slide ${bg}${closing ? ' closing' : ''}">${extra}<div class="main">${inner}</div>${footer(n, closing)}</div></body></html>`;

function slideHtml(sl, n, fmt, meta) {
  const k = (key, v, cls, tag = 'p') => `<${tag} class="${cls}" data-key="${key}"${/s-title|s-text|s-big|s-cap|card-t|s-cta|s-sub|s-text2/.test(cls) ? ' data-fit' : ''}>${esc(v)}</${tag}>`;
  switch (sl.type) {
    case 'cover': return shell(fmt, 'bg-blue', n,
      `<div class="tag"><span class="tag-red" data-key="tag">${esc(meta.tag)}</span><span class="tag-date" data-key="tagDate">${esc(meta.tagDate)}</span></div>
       <div class="center">${k('title', sl.title, 's-title', 'h1')}${k('sub', sl.sub, 's-sub')}</div>`, false,
      `<div class="deco-abs" style="top:90px;right:-60px;width:560px;height:560px;opacity:.12">${cursor('#fff', .5)}</div>`);
    case 'text': return shell(fmt, 'bg-soft', n, `<div class="center"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${k('text', sl.text, 's-text')}${sl.text2 ? k('text2', sl.text2, 's-text2') : ''}</div>`);
    case 'number': return shell(fmt, 'bg-soft', n, `<div class="center"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${k('big', sl.big, 's-big' + (sl.big.length > 5 ? ' sm' : ''), 'div')}${k('cap', sl.cap, 's-cap')}${sl.text2 ? k('text2', sl.text2, 's-text2') : ''}</div>`);
    case 'split': return shell(fmt, 'bg-soft', n, `<div class="center">
      <div class="card card-w"><div class="card-k" data-key="k1">${esc(sl.k1)}</div>${k('t1', sl.t1, 'card-t')}</div>
      <div class="card card-d"><div class="card-k" data-key="k2">${esc(sl.k2)}</div>${k('t2', sl.t2, 'card-t')}</div></div>`);
    case 'try': return shell(fmt, 'bg-soft', n, `<div class="center"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${k('text', sl.text, 's-text')}<p class="note" data-key="note">${esc(sl.note)}</p></div>`);
    case 'closing': return shell(fmt, 'bg-blue', n,
      `<div class="center" style="align-items:center;text-align:center">${k('cta', sl.cta, 's-cta')}${k('sub', sl.sub, 's-sub')}<p class="close-handle" data-key="handle">${esc(meta.handle)}</p><img class="close-logo" src="${LOGO}" alt="Propaganda Adv"></div>`, true);
  }
}
const expectOf = (sl, n, meta) => { const e = { counter: `${n}/8` }; for (const [k, v] of Object.entries(sl)) if (k !== 'type') e[k] = v;
  if (sl.type === 'cover') { e.tag = meta.tag; e.tagDate = meta.tagDate; } if (sl.type === 'closing') e.handle = meta.handle; return e; };

(async () => {
  const browser = await chromium.launch(); const report = [];
  for (const p of data.posts.filter(p => !only.length || only.includes(p.slug))) {
    const dir = `${p.date}-${p.slug}`;
    const meta = { tag: p.tag, tagDate: p.tagDate, handle: data.handle };
    for (const [fname, F] of Object.entries(FORMATS)) {
      const hd = path.join(ROOT, 'build', fname, dir), pd = path.join(ROOT, 'output', fname, dir);
      fs.mkdirSync(hd, { recursive: true }); fs.mkdirSync(pd, { recursive: true });
      const page = await browser.newPage({ viewport: { width: F.W, height: F.H } });
      for (let i = 0; i < p.slides.length; i++) {
        const sl = p.slides[i], n = i + 1, file = path.join(hd, `slide-0${n}.html`);
        fs.writeFileSync(file, slideHtml(sl, n, F.cls, meta));
        await page.goto('file://' + file);
        await page.evaluate(async () => { await Promise.all(['400 20px Poppins', '600 20px Poppins', '700 20px Poppins', '300 20px Poppins'].map(f => document.fonts.load(f))); await document.fonts.ready; });
        const r = await page.evaluate(pageChecks, F); const problems = [];
        if (r.overflow.length) problems.push('OVERFLOW'); if (r.margin.length) problems.push('MARGINI ' + r.margin.slice(0, 3).join('|'));
        if (r.contrast.length) problems.push('CONTRASTO ' + r.contrast.join('|'));
        for (const [k, v] of Object.entries(expectOf(sl, n, meta))) if (r.texts[k] !== v) problems.push(`TESTO ${k}`);
        for (const [k, f] of Object.entries(r.fonts)) { if (!/^(counter|tag|tagDate|note|kicker|k1|k2)$/.test(k) && k.length < 12 && f.px < 36 && !/^\d+\/8$/.test(k)) problems.push(`FONT ${k} ${f.px}px`); }
        await page.screenshot({ path: path.join(pd, `slide-0${n}.png`), type: 'png' });
        report.push({ post: dir, format: fname, slide: n, fit: r.fit, problems });
        console.log(`${fname.padEnd(9)} ${dir} s${n} fit=${r.fit} ${problems.length ? 'PROBLEMI → ' + problems.join(' || ') : 'ok'}`);
      }
      await page.close();
    }
    fs.mkdirSync(path.join(ROOT, 'output', 'captions'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'output', 'captions', `${dir}.txt`), p.caption + '\n');
  }
  await browser.close();
  const bad = report.filter(r => r.problems.length).length; console.log(`\n${report.length} slide, ${bad} con problemi`); process.exit(bad ? 1 : 0);
})();
