(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], R = document.documentElement;
const hier = document.currentScript, WURZEL = new URL('.', hier.src).href, START = document.body.dataset.seite === 'start';
const rel = z => z[0] === '#' ? (START ? z : WURZEL + 'index.html' + z) : WURZEL + z;
document.head.insertAdjacentHTML('beforeend', `<style>@font-face{font-family:Sora;src:url("${WURZEL}img/sora_logo.woff2") format("woff2");font-weight:800;font-display:block}@media (min-width:1450px){.haupt a.antw{display:none!important}}</style>`);
const T = window.TEXTE = { de: {}, en: {}, fr: {} };
const dazu = window.texte = (en, fr) => { Object.assign(T.en, en); Object.assign(T.fr, fr); if (sprache !== 'de') setzen(); };
Object.assign(T.en, { r_inhalt: 'Skip to content', r_menu: 'Menu', r_zu: 'Close', r_sprache: 'Language', r_nav: 'Main menu', r_muster: 'Examples', r_leist: 'Services', r_preise: 'Prices', r_check: 'Website check', r_fragen: 'Questions', r_kontakt: 'Contact', r_warum: 'Why us', r_bestellen: 'Order a free draft', r_impr: 'Legal notice', r_daten: 'Privacy', r_agb: 'Terms', r_ki: 'AI assistant', r_kop: 'Copy', r_kopt: 'Copied', r_antw: 'Reply to <br>our draft' });
Object.assign(T.fr, { r_inhalt: 'Aller au contenu', r_menu: 'Menu', r_zu: 'Fermer', r_sprache: 'Langue', r_nav: 'Menu principal', r_muster: 'Exemples', r_leist: 'Services', r_preise: 'Prix', r_check: 'Check du site', r_fragen: 'Questions', r_kontakt: 'Contact', r_warum: 'Pourquoi nous', r_bestellen: 'Maquette gratuite', r_impr: 'Mentions légales', r_daten: 'Confidentialité', r_agb: 'CGV', r_ki: 'Assistant IA', r_kop: 'Copier', r_kopt: 'Copié', r_antw: 'Répondre à <br>notre maquette' });
let sprache = 'de';
try { const q = new URLSearchParams(location.search).get('lang'); sprache = /^(de|en|fr)$/.test(q) ? q : sessionStorage.getItem('mirku-lang') || 'de'; } catch (_) {}
const LOGO = '<svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true"><rect x="1.5" y="1.5" width="41" height="41" rx="13" fill="#FFC81A" stroke="#1F2328" stroke-width="2.5"/><text x="22" y="28.5" text-anchor="middle" font-family="Sora, Albert Sans, system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="-.5" fill="#1F2328">J<tspan fill="#1E5E3F" font-size="12.5" dx=".6" dy="-.6">&amp;</tspan><tspan dx=".6" dy=".6">R</tspan></text></svg>';
const PUNKTE = [['muster.html', 'r_muster', 'Muster'], ['leistungen.html', 'r_leist', 'Leistungen'], ['preise.html', 'r_preise', 'Preise'], ['check/', 'r_check', 'Website-Check'], ['#fragen', 'r_fragen', 'Fragen'], ['#kontakt', 'r_kontakt', 'Kontakt'], ['warum-wir.html', 'r_warum', 'Warum wir']];
const links = PUNKTE.map(([z, k, w]) => { const ab = z.replace(/^#|\.html$|\/$/g, ''), da = ab === document.body.dataset.seite; return `<a href="${rel(z)}" data-ab="${ab}" data-t="${k}"${da ? ' class="da" aria-current="page"' : ''}${z === 'check/' ? '' : ''}>${w}</a>`; }).join('');
hier.insertAdjacentHTML('afterend', `<a class="skip" href="#inhalt" data-t="r_inhalt">Zum Inhalt</a>
<header id="kopf"><a class="marke" href="${START ? '#start' : WURZEL + 'index.html'}">${LOGO}<span>Julia &amp; Robin Mirku</span></a>
<nav class="haupt" id="menue" aria-label="Hauptmenü" data-ta="aria-label:r_nav">${links}<a class="antw" href="${WURZEL}index.html?antwort#kontakt" data-antwort data-t="r_antw">Auf unseren <br>Entwurf antworten</a><a class="k voll" href="${rel('#kontakt')}" data-t="r_bestellen">Gratis-Entwurf bestellen</a></nav>
<div class="lang" role="group" aria-label="Sprache" data-ta="aria-label:r_sprache">${[['de', 'Deutsch'], ['en', 'English'], ['fr', 'Français']].map(([l, n]) => `<button type="button" data-lang="${l}" lang="${l}" aria-label="${n}">${l.toUpperCase()}</button>`).join('')}</div>
<button type="button" class="menue-k" aria-expanded="false" aria-controls="menue" aria-label="Menü" data-ta="aria-label:r_menu"><i></i><i></i></button></header>`);
const kopf = $('#kopf'), mk = $('.menue-k');
const menue = an => { kopf.classList.toggle('offen', an); mk.setAttribute('aria-expanded', an); if (an) kopf.classList.remove('weg'); };
mk.addEventListener('click', () => menue(!kopf.classList.contains('offen')));
$('.haupt').addEventListener('click', e => { if (e.target.closest('a')) menue(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && kopf.classList.contains('offen')) { menue(false); mk.focus(); } });
document.addEventListener('pointerdown', e => { if (kopf.classList.contains('offen') && !kopf.contains(e.target)) menue(false); });
let altY = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - altY) > 6) { kopf.classList.toggle('weg', y > altY && y > 40 && !kopf.classList.contains('offen')); altY = y; } }, { passive: true });
const FUSS = `<span class="adr">Webstudio Mirku, Krankenhausstrasse 10, 9230&nbsp;Flawil</span><span class="fl">${[['warum-wir.html', 'r_warum', 'Warum wir'], ['preise.html', 'r_preise', 'Preise'], ['check/', 'r_check', 'Website-Check'], ['impressum.html', 'r_impr', 'Impressum'], ['datenschutz.html', 'r_daten', 'Datenschutz'], ['agb.html', 'r_agb', 'AGB']].map(([z, k, w]) => `<a href="${rel(z)}" data-t="${k}"${z === 'check/' ? '' : ''}>${w}</a>`).join('')}</span>`;
function setzen() {
  const D = T[sprache]; R.lang = { de: 'de-CH', en: 'en-GB', fr: 'fr-CH' }[sprache];
  $$('[data-t]').forEach(e => { const k = e.dataset.t; if (!(k in T.de)) T.de[k] = e.innerHTML; const v = D[k] ?? T.de[k]; if (e.innerHTML !== v) e.innerHTML = v; });
  $$('[data-ta]').forEach(e => { for (const p of e.dataset.ta.split(';')) { const [a, k] = p.split(':'); if (!(k in T.de)) T.de[k] = e.getAttribute(a); e.setAttribute(a, D[k] ?? T.de[k]); } });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === sprache));
  dispatchEvent(new CustomEvent('sprache', { detail: sprache }));
}
$('.lang').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sprache = b.dataset.lang; try { localStorage.setItem('mirku-lang', sprache); sessionStorage.setItem('mirku-lang', sprache); } catch (_) {}
  const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); } setzen(); });
window.wort = k => T[sprache][k] ?? T.de[k] ?? ''; window.spracheJetzt = () => sprache;
document.addEventListener('DOMContentLoaded', () => { $$('footer[data-fuss]').forEach(f => { f.innerHTML = FUSS; }); setzen(); });
setzen();
document.addEventListener('click', e => { const b = e.target.closest('[data-kopie]'); if (!b) return; e.preventDefault(); const s = $('span', b) || b;
  const ok = () => { s.textContent = wort('r_kopt') || 'Kopiert'; b.classList.add('ok'); clearTimeout(b._t); b._t = setTimeout(() => { s.textContent = wort('r_kop') || 'Kopieren'; b.classList.remove('ok'); }, 1800); };
  const alt = () => { const t = document.createElement('textarea'); t.value = b.dataset.kopie; t.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.append(t); t.select(); let g = false; try { g = document.execCommand('copy'); } catch (_) {} t.remove(); if (g) ok(); };
  try { navigator.clipboard.writeText(b.dataset.kopie).then(ok, alt); } catch (_) { alt(); } });
T.de.r_kopt = 'Kopiert'; T.de.r_kop = 'Kopieren';
})();
