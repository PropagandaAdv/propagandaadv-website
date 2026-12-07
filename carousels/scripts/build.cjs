// Genera HTML + PNG delle slide e lancia i controlli automatici.
// Uso: node scripts/build.cjs [id ...]   (default: tutti i caroselli in content.json)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const S = require('./svg.cjs');

const ROOT = path.resolve(__dirname, '..');
const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'content.json'), 'utf8'));
const ids = process.argv.slice(2);
const todo = content.carousels.filter(c => !ids.length || ids.includes(c.id));
const UI = content.ui;

const FORMATS = {
  instagram: { cls: 'instagram', W: 1080, H: 1350, top: 80, bottom: 80 },
  tiktok:    { cls: 'tiktok',    W: 1080, H: 1920, top: 250, bottom: 250 },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const tpl = name => fs.readFileSync(path.join(ROOT, 'templates', name + '.html'), 'utf8');
const render = (t, v) => t
  .replace(/\{\{\{(\w+)\}\}\}/g, (_, k) => { if (!(k in v)) throw new Error('manca ' + k); return v[k]; })
  .replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw new Error('manca ' + k); return esc(v[k]); });

const BLUE = '#233DFF', WHITE = '#FFFFFF', RED = '#D62839';
const LOGO = '../../../assets/logo-transparent.png';

function footer(n, kind) {
  const counter = `<span class="counter" data-key="counter">${n}/8</span>`;
  if (kind === 'closing') return `<div class="footer">${counter}</div>`;
  const scroll = kind === 'cover'
    ? `<span class="swipe-txt"><span data-key="scroll">${esc(UI.scroll)}</span>${S.icons.arrow}</span>`
    : `<span class="swipe">${S.icons.arrow}</span>`;
  return `<div class="footer"><img class="logo" src="${LOGO}" alt="Propaganda Adv"><div class="fright">${scroll}${counter}</div></div>`;
}

const hl = t => esc(t).replace(/\[[^\]]*\]/g, m => `<span class="ph">${m}</span>`);

function slidesFor(c) {
  const base = { css: '../../../css/base.css' };
  const out = [];
  out.push({ n: 1, kind: 'cover', html: v => render(tpl('cover'), { ...base, ...v, label: c.cover.label, title: c.cover.title, promise: c.cover.promise,
    snowBig: S.snow(WHITE, 1.6), star: S.star(WHITE, 3), sprig: S.sprig(WHITE, WHITE, 3), footer: footer(1, 'cover') }),
    expect: { label: c.cover.label, title: c.cover.title, promise: c.cover.promise, scroll: UI.scroll, counter: '1/8' } });
  const ing = c.ingredients;
  out.push({ n: 2, kind: 'ingredients', html: v => render(tpl('ingredients'), { ...base, ...v, n: 2, title: UI.ingredientsTitle,
    snow: S.snow(BLUE, 2.6), iconClock: S.icons.clock, iconBars: S.icons.bars,
    items: ing.items.map((it, i) => `<div class="ing-item">${S.icons[it.icon]}<p class="ing-text cap" data-key="item${i}">${esc(it.text)}</p></div>`).join(''),
    timeLabel: UI.timeLabel, time: ing.time, difficultyLabel: UI.difficultyLabel, difficulty: ing.difficulty, footer: footer(2) }),
    expect: { title: UI.ingredientsTitle, ...Object.fromEntries(ing.items.map((it, i) => ['item' + i, it.text])),
      timeLabel: UI.timeLabel, time: ing.time, difficultyLabel: UI.difficultyLabel, difficulty: ing.difficulty, counter: '2/8' } });
  c.steps.forEach((t, i) => out.push({ n: 3 + i, kind: 'step', html: v => render(tpl('step'), { ...base, ...v, n: 3 + i,
    num: String(i + 1).padStart(2, '0'), stepLabel: UI.stepLabel, text: t, snow: S.snow(BLUE, 2.6), footer: footer(3 + i) }),
    expect: { num: String(i + 1).padStart(2, '0'), stepLabel: UI.stepLabel, text: t, counter: `${3 + i}/8` } }));
  out.push({ n: 6, kind: 'prompt', html: v => render(tpl('prompt'), { ...base, ...v, n: 6, promptLabel: UI.promptLabel, star: S.star(BLUE, 4),
    lines: c.prompt.map((l, i) => `<div class="pl" data-key="line${i}">${hl(l)}</div>`).join(''), footer: footer(6) }),
    expect: { promptLabel: UI.promptLabel, ...Object.fromEntries(c.prompt.map((l, i) => ['line' + i, l])), counter: '6/8' } });
  out.push({ n: 7, kind: 'tip', html: v => render(tpl('tip'), { ...base, ...v, n: 7, hat: S.icons.hat, tipLabel: UI.tipLabel, text: c.tip,
    sprig: S.sprig(BLUE, RED, 3), footer: footer(7) }),
    expect: { tipLabel: UI.tipLabel, text: c.tip, counter: '7/8' } });
  out.push({ n: 8, kind: 'closing', html: v => render(tpl('closing'), { ...base, ...v, snowBig: S.snow(WHITE, 1.6), bookmark: S.icons.bookmark,
    cta1: c.closing[0], cta2: c.closing[1], handle: UI.handle, logo: LOGO, footer: footer(8, 'closing') }),
    expect: { cta1: c.closing[0], cta2: c.closing[1], handle: UI.handle, counter: '8/8' } });
  return out;
}

const { pageChecks } = require('./checks.cjs');

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const c of todo) {
    const dirName = `${c.id}-${c.slug}`;
    // fedeltà al testo sorgente: ogni campo deve comparire nel testo approvato, e il resto deve essere solo struttura
    const srcPath = path.join(ROOT, 'source', `testi-${c.id}.json`);
    const src = fs.existsSync(srcPath) ? JSON.parse(fs.readFileSync(srcPath, 'utf8')) : null;
    for (const [fname, F] of Object.entries(FORMATS)) {
      const htmlDir = path.join(ROOT, 'build', fname, dirName), pngDir = path.join(ROOT, 'output', fname, dirName);
      fs.mkdirSync(htmlDir, { recursive: true }); fs.mkdirSync(pngDir, { recursive: true });
      const page = await browser.newPage({ viewport: { width: F.W, height: F.H }, deviceScaleFactor: 1 });
      for (const sl of slidesFor(c)) {
        const file = path.join(htmlDir, `slide-0${sl.n}.html`);
        fs.writeFileSync(file, sl.html({ fmt: F.cls }));
        await page.goto('file://' + file);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(async () => { await Promise.all(['400 20px Poppins', '600 20px Poppins', '700 20px Poppins', '400 20px "JetBrains Mono"'].map(f => document.fonts.load(f))); await document.fonts.ready; });
        const r = await page.evaluate(pageChecks, F);
        const problems = [];
        if (r.overflow.length) problems.push('OVERFLOW: ' + r.overflow.join('; '));
        if (r.margin.length) problems.push('MARGINI: ' + r.margin.slice(0, 4).join(' | '));
        if (r.contrast.length) problems.push('CONTRASTO: ' + r.contrast.join(' | '));
        if (r.fontOk.includes(false)) problems.push('FONT non caricati');
        for (const [k, v] of Object.entries(sl.expect)) if (r.texts[k] !== v) problems.push(`TESTO ${k}: "${r.texts[k]}" != "${v}"`);
        // soglie dimensione
        for (const [k, f] of Object.entries(r.fonts)) {
          const min = k.startsWith('line') ? 24 : k === 'counter' || k === 'scroll' ? 0 : 0;
          if (f.px < min) problems.push(`FONT ${k} ${f.px}px < ${min}`);
        }
        if (src) {
          let rest = src['S' + sl.n];
          const vals = Object.entries(sl.expect).filter(([k]) => !['counter', 'scroll', 'handle', 'num', 'stepLabel', 'promptLabel', 'tipLabel', 'timeLabel', 'difficultyLabel', 'title'].includes(k) || (sl.n === 1 && k === 'title'))
            .map(([, v]) => v);
          const norm = s => s.replace(/\s+/g, ' ').trim();
          for (const v of vals) { const i = norm(rest).indexOf(norm(v)); if (i < 0) problems.push(`NON IN SORGENTE: "${v.slice(0, 40)}"`); else rest = norm(rest).replace(norm(v), ''); }
          const left = norm(rest).replace(/Ingredienti:|Tempo:|Difficoltà:|[·.:,\s]/g, '');
          if (left) problems.push(`SORGENTE NON COPERTO: "${left.slice(0, 60)}"`);
        }
        await page.screenshot({ path: path.join(pngDir, `slide-0${sl.n}.png`), type: 'png' });
        report.push({ carousel: dirName, format: fname, slide: sl.n, fit: r.fit, minFonts: r.minFonts, problems });
        console.log(`${fname.padEnd(9)} ${dirName} slide-0${sl.n}  fit=${r.fit}  ${problems.length ? 'PROBLEMI → ' + problems.join(' || ') : 'ok'}`);
      }
      await page.close();
    }
  }
  fs.mkdirSync(path.join(ROOT, 'output'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'output', 'report-controlli.json'), JSON.stringify(report, null, 2));
  await browser.close();
  const bad = report.filter(r => r.problems.length).length;
  console.log(`\n${report.length} slide, ${bad} con problemi`);
  process.exit(bad ? 1 : 0);
})();
