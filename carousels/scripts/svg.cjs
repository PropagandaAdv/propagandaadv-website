// Icone e decorazioni a linea (SVG inline). Nessuna clipart.
const A = (c, sw, body, vb = '0 0 100 100') =>
  `<svg viewBox="${vb}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const star = (c, sw = 3) => A(c, sw,
  '<path d="M50 8 L61 38 L92 38 L67 57 L77 88 L50 69 L23 88 L33 57 L8 38 L39 38 Z"/>');

const snow = (c, sw = 3) => A(c, sw,
  [0, 60, 120, 180, 240, 300].map(a =>
    `<g transform="rotate(${a} 50 50)"><line x1="50" y1="50" x2="50" y2="6"/><polyline points="40,17 50,27 60,17"/><polyline points="42,33 50,40 58,33"/></g>`).join(''));

const sprig = (c, berry, sw = 3) => {
  const pts = [[34, 74, 0], [68, 66, 0], [104, 54, 0], [140, 40, 0]];
  const leaf = 'M0 0 C5 -13 17 -20 30 -18 C28 -5 14 2 0 0Z';
  const leaves = pts.map(([x, y]) =>
    `<g transform="translate(${x} ${y}) rotate(-28)"><path d="${leaf}"/></g><g transform="translate(${x} ${y}) rotate(18) scale(1 -1)"><path d="${leaf}"/></g>`).join('');
  return A(c, sw, `<path d="M8 80 C58 72 120 56 186 18"/>${leaves}<circle cx="166" cy="34" r="6" fill="${berry}" stroke="none"/><circle cx="178" cy="26" r="6" fill="${berry}" stroke="none"/><circle cx="172" cy="42" r="6" fill="${berry}" stroke="none"/>`, '0 0 200 100');
};

const I24 = (body, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24">${body}</svg>`;
const icons = {
  sparkle: I24('<path d="M12 2 C12.8 7.5 16.5 11.2 22 12 C16.5 12.8 12.8 16.5 12 22 C11.2 16.5 7.5 12.8 2 12 C7.5 11.2 11.2 7.5 12 2Z"/>'),
  user: I24('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  target: I24('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
  link: I24('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  bars: '<svg viewBox="0 0 24 24"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  hat: I24('<path d="M6.5 14.5 A4 4 0 0 1 7.2 6.9 A4.6 4.6 0 0 1 12 3.2 A4.6 4.6 0 0 1 16.8 6.9 A4 4 0 0 1 17.5 14.5"/><path d="M7 14.5 V20.5 H17 V14.5"/><line x1="7" y1="17.5" x2="17" y2="17.5"/>', 'tip-ico'),
};
module.exports = { star, snow, sprig, icons };
