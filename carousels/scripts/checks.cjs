// ---- controlli eseguiti nella pagina ----
function pageChecks({ W, H, top, bottom }) {
  const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const parse = s => { const m = s.match(/[\d.]+/g).map(Number); return { rgb: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
  const effBg = el => {
    const chain = []; for (let e = el; e; e = e.parentElement) chain.unshift(parse(getComputedStyle(e).backgroundColor));
    let base = [255, 255, 255];
    for (const c of chain) if (c.a > 0) base = base.map((b, i) => Math.round(c.rgb[i] * c.a + b * (1 - c.a)));
    return base;
  };
  const res = { fit: 1, overflow: [], margin: [], contrast: [], texts: {}, fonts: {}, minFonts: {} };
  const slide = document.querySelector('.slide'), main = document.querySelector('.main');
  const fits = [...document.querySelectorAll('[data-fit]')];
  const orig = fits.map(e => parseFloat(getComputedStyle(e).fontSize));
  const over = () => main.scrollHeight > main.clientHeight + 14 || main.scrollWidth > main.clientWidth + 1 ||
    [...document.querySelectorAll('[data-key]')].some(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline');
  let s = 1;
  while (over() && s > .85) { s = Math.round((s - .01) * 100) / 100; fits.forEach((e, i) => e.style.fontSize = (orig[i] * s) + 'px'); }
  res.fit = s;
  if (over()) res.overflow.push('contenuto oltre l\'area utile anche dopo -15%');
  fits.forEach((e, i) => res.minFonts[e.getAttribute('data-key') || e.className] = Math.round(orig[i] * s * 10) / 10);

  const L = 80, R = W - 80, T = top, B = H - bottom;
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n; (n = walker.nextNode());) {
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement; const rg = document.createRange(); rg.selectNodeContents(n);
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 0;
    for (const r0 of rg.getClientRects()) {
      const pad = lh && r0.height > lh ? (r0.height - lh) / 2 : 0;           // line-box, non il box del font
      const r = { left: r0.left, right: r0.right, top: r0.top + pad, bottom: r0.bottom - pad };
      if (r.left < L - 0.5 || r.right > R + 0.5 || r.top < T - 0.5 || r.bottom > B + 0.5) res.margin.push(`${n.nodeValue.trim().slice(0, 30)} [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}]`);
    }
    if (seen.has(el)) continue; seen.add(el);
    const cs = getComputedStyle(el), fg = parse(cs.color).rgb, bg = effBg(el);
    const l1 = lum(fg), l2 = lum(bg), ratio = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
    if (ratio < 4.5) res.contrast.push(`${n.nodeValue.trim().slice(0, 30)} ${ratio.toFixed(2)}`);
    const fs = parseFloat(cs.fontSize);
    res.fonts[el.getAttribute('data-key') || n.nodeValue.trim().slice(0, 20)] = { px: Math.round(fs * 10) / 10, family: cs.fontFamily.split(',')[0] };
  }
  for (const img of document.querySelectorAll('img.logo, img.close-logo, .swipe, .counter')) {
    const r = img.getBoundingClientRect();
    if (r.left < L - .5 || r.right > R + .5 || r.top < T - .5 || r.bottom > B + .5) res.margin.push(`${img.className} fuori area`);
  }
  document.querySelectorAll('[data-key]').forEach(e => res.texts[e.getAttribute('data-key')] = e.textContent.replace(/\s+/g, ' ').trim());
  res.fontOk = ['400 20px Poppins', '600 20px Poppins', '700 20px Poppins', '400 20px "JetBrains Mono"'].map(f => document.fonts.check(f));
  return res;
}


module.exports = { pageChecks };
