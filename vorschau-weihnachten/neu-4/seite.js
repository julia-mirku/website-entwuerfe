(() => {
'use strict';
const root = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
TEXTE.de.title_p = document.title; const titel = () => { document.title = wort('title_p').replace(/&amp;/g, '&'); }; addEventListener('sprache', titel); titel();
{ const S = '[data-r],a,button'; let e = null, x, y, t; const aus = d => { const z = e; e = null; clearTimeout(t); if (z) setTimeout(() => z.classList.remove('fg'), d); };
  const o = { passive: true, capture: true };
  addEventListener('touchstart', v => { aus(0); const z = v.target.closest && v.target.closest(S); if (!z || v.touches.length > 1) return; e = z; x = v.touches[0].clientX; y = v.touches[0].clientY; t = setTimeout(() => z.classList.add('fg'), 140); }, o);
  addEventListener('touchmove', v => { const p = v.touches[0]; if (e && Math.abs(p.clientX - x) + Math.abs(p.clientY - y) > 8) aus(0); }, o);
  addEventListener('touchend', () => { if (e) { e.classList.add('fg'); aus(320); } }, o); addEventListener('touchcancel', () => aus(0), o); }
$$('[data-auf]').forEach(b => { const z = document.getElementById(b.getAttribute('aria-controls')); b.addEventListener('click', () => klapp(b, z, z.hidden)); });
function klapp(b, z, an) { z.hidden = !an; b.setAttribute('aria-expanded', String(an)); if (an) z.scrollIntoView({ block: 'nearest' }); }
const hash = () => { if (location.hash !== '#social') return; const z = $('#smdr'), b = $('[aria-controls=smdr]'); if (z) { z.hidden = false; b.setAttribute('aria-expanded', 'true'); $('#social').scrollIntoView({ block: 'start' }); } };
addEventListener('hashchange', hash); hash();
})();
