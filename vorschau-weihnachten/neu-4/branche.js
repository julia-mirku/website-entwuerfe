(() => {
'use strict';
const f = document.querySelector('.geraet iframe'), k = [...document.querySelectorAll('[data-branche]')], g = document.querySelector('.geraet'); if (!f || !k.length) return;
let jetzt = 0;
const zeigen = n => { jetzt = n; k.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); };
const waehlen = n => { zeigen(n); const w = f.contentWindow; if (w && w.waehle) w.waehle(+k[n].dataset.branche); };
const bereit = () => { const w = f.contentWindow; if (!w || !w.waehle) return; w.gewaehlt = i => { const n = k.findIndex(b => +b.dataset.branche === i); if (n >= 0 && n !== jetzt) zeigen(n); }; if (jetzt) waehlen(jetzt); sprache(); };
const sprache = () => { try { const d = f.contentDocument.documentElement; if (d.lang !== document.documentElement.lang) d.lang = document.documentElement.lang; } catch (_) {} };
f.addEventListener('load', bereit); bereit(); addEventListener('sprache', sprache);
k.forEach((b, n) => b.addEventListener('click', () => waehlen(n)));
document.querySelectorAll('[data-schritt]').forEach(b => b.addEventListener('click', () => waehlen((jetzt + +b.dataset.schritt + k.length) % k.length)));
const mass = () => { const breit = innerWidth > 900, s = breit ? Math.min(1.16, (innerHeight - 104) / 524) : 1; g.style.setProperty('--gs', s.toFixed(3)); g.style.height = Math.round(524 * s) + 'px'; }; mass(); addEventListener('resize', mass);
})();
