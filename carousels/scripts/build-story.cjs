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


const PH = '<svg class="ico-l" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
const PLAY = '<svg class="ico-l" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>';
const CUR = '<div class="cur"><svg viewBox="0 0 24 24"><path d="M5 3 L19 12 L12 13.5 L9 21 Z"/></svg></div>';
const splash = (cursor, on) => `<div class="bw"><div class="bw-bar"><i></i><i></i><i></i></div><div class="bw-body"><div class="ph-blk">${PH}</div><div class="bw-col"><b class="sk" style="width:85%"></b><b class="sk" style="width:60%"></b><div class="inp${on ? ' on' : ''}">Email</div><div class="btn">Learn More</div></div></div>${cursor ? CUR : ''}</div>`;
const VIS = {
  splash: () => splash(true, false),
  splashEmail: () => splash(false, true),
  grid: () => {
    const cells = []; const w = [40, 62, 78, 52];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) cells.push(`<div class="c">${c < 3 ? PH : PLAY}<b style="width:${w[r]}%"></b></div>`);
    return `<div class="g24-h"><span>3 foto</span><span>3 video</span></div><div class="g24">${cells.join('')}</div>`;
  },
  bars: () => `<div class="bars"><div class="bar"><span class="v">8,26%</span><div class="col" style="height:${Math.round(8.26 / 11.6 * 300)}px"></div><span class="l">Pagina originale</span></div><div class="bar best"><span class="v">11,6%</span><div class="col" style="height:300px"></div><span class="l">Versione vincente</span></div></div>`,
  vf: () => `<div class="pair"><div class="pc best">${PH}<span class="n">Foto</span><span class="s">Hanno vinto</span></div><div class="pc lose">${PLAY}<span class="n">Video</span><span class="s">Hanno perso</span></div></div>`,
  ab: () => `<div class="pair ab"><div class="pc"><span class="tagl">A</span><div class="btn g">Invia</div></div><div class="pc"><span class="tagl">B</span><div class="btn">Ricevi il preventivo</div></div></div>`,
};

const vizHtml = v => {
  const it = v.items;
  switch (v.kind) {
    case 'bars': return `<div class="bars">${it.map(i => `<div class="bar${i.best ? ' best' : ''}"><span class="v">${esc(i.v)}</span><div class="col" style="height:${Math.round(i.h * 300)}px"></div><span class="l">${esc(i.l)}</span></div>`).join('')}</div>`;
    case 'pair': return `<div class="pair">${it.map(i => `<div class="pc ${i.best ? 'best' : i.lose ? 'lose' : ''}"><span class="n">${esc(i.n)}</span><span class="s">${esc(i.s)}</span></div>`).join('')}</div>`;
    case 'rows': return `<div class="rows">${it.map((r, ix) => { const [a, b] = Array.isArray(r) ? r : [String(ix + 1), r]; return `<div class="row${r.best ? '' : ''}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`; }).join('')}</div>`;
    case 'dots': return `<div class="dots">${Array.from({ length: v.n || 60 }, (_, i) => `<i${i === (v.hl ?? -1) ? ' class="hl"' : ''}></i>`).join('')}</div>`;
    case 'serp': return `<div class="serp"><div class="su">${esc(v.url)}</div><div class="st">${esc(v.title)}</div><div class="sd">${esc(v.desc)}</div></div>`;
    case 'form': return `<div class="fm">${it.map(f => `<div class="inp">${esc(f)}</div>`).join('')}<div class="btn">${esc(v.btn)}</div></div>`;
    case 'aibox': return `<div class="aib"><div class="ai-a"><b class="sk" style="width:90%"></b><b class="sk" style="width:75%"></b><b class="sk" style="width:82%"></b><b class="sk" style="width:55%"></b></div><div class="ai-l">${esc(v.link)}</div></div>`;
  }
};
const vis = sl => sl.viz ? vizHtml(sl.viz) : sl.visual ? VIS[sl.visual]() : '';
const hasV = sl => !!(sl.viz || sl.visual);

function footer(n, closing) {
  const counter = `<span class="counter" data-key="counter">${n}/8</span>`;
  if (closing) return `<div class="footer">${counter}</div>`;
  return `<div class="footer"><img class="logo" src="${LOGO}" alt="Propaganda Adv"><div class="fright"><span class="swipe">${S.icons.arrow}</span>${counter}</div></div>`;
}
const shell = (fmt, bg, n, inner, closing, extra = '') =>
  `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><link rel="stylesheet" href="../../../css/base.css"></head><body class="${fmt}"><div class="slide ${bg}${closing ? ' closing' : ''}">${extra}<div class="main">${inner}</div>${footer(n, closing)}</div></body></html>`;

function slideHtml(sl, n, fmt, meta) {
  const k = (key, v, cls, tag = 'p') => `<${tag} class="${cls}" data-key="${key}"${/s-title|s-prompt|s-text|s-big|s-cap|card-t|s-cta|s-sub|s-text2/.test(cls) ? ' data-fit' : ''}>${esc(v)}</${tag}>`;
  switch (sl.type) {
    case 'coverPhoto': return shell(fmt, 'bg-blue cover-photo', n,
      `<div class="tag"><span class="tag-red" data-key="tag">${esc(meta.tag)}</span><span class="tag-date" data-key="tagDate">${esc(meta.tagDate)}</span></div>
       <div class="tx">${k('title', sl.title, 's-title', 'h1')}</div>`, false,
      `<img class="bg-photo" src="../../../${sl.photo}" alt=""><div class="fade"></div>`);
    case 'cover': return shell(fmt, 'bg-blue cover', n,
      `<div class="tag"><span class="tag-red" data-key="tag">${esc(meta.tag)}</span><span class="tag-date" data-key="tagDate">${esc(meta.tagDate)}</span></div>
       <div class="center v"><div class="tx">${k('title', sl.title, 's-title', 'h1')}${sl.sub ? k('sub', sl.sub, 's-sub') : ''}</div><div class="vis">${vis(sl)}</div></div>`, false,
      `<div class="deco-abs" style="top:90px;right:-60px;width:560px;height:560px;opacity:.12">${cursor('#fff', .5)}</div>`);
    case 'text': return shell(fmt, 'bg-soft' + (hasV(sl) ? ' has-v' : ''), n, `<div class="center${hasV(sl) ? ' v' : ''}"><div class="tx"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${k('text', sl.text, 's-text')}${sl.text2 ? k('text2', sl.text2, 's-text2') : ''}</div>${hasV(sl) ? `<div class="vis">${vis(sl)}</div>` : ''}</div>`);
    case 'number': { const big = k('big', sl.big, 's-big' + (sl.big.length > 5 && !sl.visual ? ' sm' : ''), 'div'), cap = k('cap', sl.cap, 's-cap');
      return shell(fmt, 'bg-soft' + (hasV(sl) ? ' has-v' : ''), n, `<div class="center${hasV(sl) ? ' v' : ''}"><div class="tx"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${sl.inline ? `<div class="numrow">${big}${cap}</div>` : big + cap}${sl.text2 ? k('text2', sl.text2, 's-text2') : ''}</div>${hasV(sl) ? `<div class="vis">${vis(sl)}</div>` : ''}</div>`); }
    case 'split': return shell(fmt, 'bg-soft', n, `<div class="center">
      <div class="card card-w"><div class="card-k" data-key="k1">${esc(sl.k1)}</div>${k('t1', sl.t1, 'card-t')}</div>
      <div class="card card-d"><div class="card-k" data-key="k2">${esc(sl.k2)}</div>${k('t2', sl.t2, 'card-t')}</div></div>`);
    case 'try': return shell(fmt, 'bg-soft' + (hasV(sl) ? ' has-v' : ''), n, `<div class="center${hasV(sl) ? ' v' : ''}"><div class="tx"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div>${k('text', sl.text, 's-text')}</div>${hasV(sl) ? `<div class="vis">${vis(sl)}</div>` : ''}<p class="note" data-key="note" style="margin-top:0">${esc(sl.note)}</p></div>`);
    case 'prompt': return shell(fmt, 'bg-soft', n, `<div class="center"><div class="s-kicker" data-key="kicker">${esc(sl.kicker)}</div><div class="prbox">${k('prompt', sl.prompt, 's-prompt')}</div></div>`);
    case 'closing': return shell(fmt, 'bg-blue', n,
      `<div class="center" style="align-items:center;text-align:center">${k('cta', sl.cta, 's-cta')}${k('sub', sl.sub, 's-sub')}<p class="close-handle" data-key="handle">${esc(meta.handle)}</p><img class="close-logo" src="${LOGO}" alt="Propaganda Adv"></div>`, true);
  }
}
const expectOf = (sl, n, meta) => { const e = { counter: `${n}/8` }; for (const [k, v] of Object.entries(sl)) if (!['type', 'visual', 'viz', 'inline', 'photo'].includes(k)) e[k] = v;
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
        for (const [k, f] of Object.entries(r.fonts)) { if (!/^(counter|tag|tagDate|note|kicker|k1|k2|prompt)$/.test(k) && k.length < 12 && f.px < 36 && !/^\d+\/8$/.test(k)) problems.push(`FONT ${k} ${f.px}px`); }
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
