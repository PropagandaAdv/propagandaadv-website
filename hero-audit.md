# Audit hero — prima/dopo (2026-12-01)

Riferimento: hero della Home. Misure con Playwright (getComputedStyle/getBoundingClientRect). Dati completi: `hero-audit-before.json`, `hero-audit-after.json`, `hero-spec.json`.

## Riferimento Home

| Breakpoint | H1 size | line-height | peso | letter-spacing | altezza hero | padding-top/bottom |
|---|---|---|---|---|---|---|
| 1440 | 60px | 63px | 700 | -1.5px | 900px (= viewport) | 120px/56px |
| 1024 | 45.056px | 47.3088px | 700 | -1.1264px | 768px (= viewport) | 120px/56px |
| 768 | 33.792px | 35.4816px | 700 | -0.8448px | 1024px (= viewport) | 112px/40px |
| 390 | 33.6px | 35.28px | 700 | -0.84px | 844px (= viewport) | 112px/40px |

## Pagina × breakpoint (H1 size / line-height; altezza hero) — PRIMA → DOPO

| Pagina | 1440 | 1024 | 768 | 390 |
|---|---|---|---|---|
| home | 60px/63px · 900px | 45.06px/47.30 · 768px | 33.792px/35.48 · 1024px | 33.6px/35.28 · 844px |
| metodo | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 925px → **33.6px/35.28 · 844px** |
| servizi | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| progetti | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| chi-siamo | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| contattaci | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| grazie | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| aggiornamenti | 64px/67.2px · 900px → **60px/63px · 900px** | 51.2px/53.76 · 768px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 1024px → **33.792px/35.48 · 1024px** | 36px/37.8px · 844px → **33.6px/35.28 · 844px** |
| progetto | 64px/67.2px · 1107px → **60px/63px · 1103px** | 51.2px/53.76 · 1003px → **45.06px/47.30 · 996px** | 38.4px/40.32 · 805px → **33.792px/35.48 · 800px** | 36px/37.8px · 582px → **33.6px/35.28 · 580px** |
| articolo | 52px/57.2p · 510px → **60px/63px · 533px** | 47.104px/51.81 · 488px → **45.06px/47.30 · 423px** | 35.328px/38.86 · 366px → **33.792px/35.48 · 355px** | 32px/35.2p · 448px → **33.6px/35.28 · 449px** |
| archivio | 64px/67.2px · 525px → **60px/63px · 900px** | 51.2px/53.76 · 445px → **45.06px/47.30 · 768px** | 38.4px/40.32 · 383px → **33.792px/35.48 · 1024px** | 36px/37.8px · 469px → **33.6px/35.28 · 844px** |
| 404 | 40px/48px · mainpx → **60px/63px · mainpx** | 40px/48px · mainpx → **45.06px/47.30 · mainpx** | 40px/48px · mainpx → **33.792px/35.48 · mainpx** | 40px/48px · mainpx → **33.6px/35.28 · mainpx** |

## Esito

- H1 identico alla Home (size, line-height, peso, letter-spacing) in 12 pagine × 4 breakpoint: SÌ.
- Altezza hero = viewport (±0px dalla Home) su Metodo, Servizi, Progetti, Chi siamo, Contattaci, Grazie, Aggiornamenti, Archivio blog e 404 (main).
- Eccezioni documentate (altezza minore/maggiore per immagine o titolo lungo, H1 identico): scheda progetto (mockup, 580–1103px) e articolo del blog (355–533px).
- 1 solo H1 per pagina ovunque; nessun tag diverso da H1 usato come titolo hero.
- Scroll orizzontale: assente (scrollWidth = larghezza viewport) in tutte le pagine/breakpoint.

## Prima: scostamenti trovati

- H1: 64/51.2/38.4/36px (Kit non aveva token H1) contro 60/45/33.8/33.6px della Home; articolo 52/47/35/32px.
- Heading: Metodo/Servizi/ecc. usavano `.pa-h1` hardcoded in ogni CSS di pagina (clamp 2.25rem–4rem); 404 usava il tema (40px, peso 500).
- Altezze: archivio blog 525/445/383/469px; metodo a 390px 925px; 404 senza hero; padding su inner container (168/96) invece che sul container come nella Home (120/56).

## Titoli lunghi (con H1 identico alla Home)

| Pagina | Righe 1440/390 | Proposta (non applicata) |
|---|---|---|
| Articolo «Il tuo prossimo visitatore non è umano: cos’è Agent Ready di Elementor e perché …» | 4 / 6 | Titoli editoriali ≤ 60 caratteri, p.es. «Agent Ready: il tuo prossimo visitatore non è umano» |
