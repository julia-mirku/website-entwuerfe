(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], L = () => spracheJetzt(), MAIL = 'info@webstudio-mirku.ch', WA = 'https://wa.me/41774705928';
const T = {
    de:{
      order:{s:'Gratis-Entwurf für meinen Betrieb',b:'Guten Tag\n\nIch interessiere mich für einen Entwurf für die Website meines Betriebs.\n\nBetrieb: \nOrt: \nBisherige Website (falls vorhanden): \n\nFreundliche Grüsse\n'},
      reply:{s:'Antwort auf Ihren Entwurf',b:'Guten Tag\n\nIch habe Ihren Entwurf für unsere Website erhalten.\n\nBetrieb: \nMeine Rückmeldung: \n\nFreundliche Grüsse\n'},
      idea:{s:'Idee für eine Website',b:'Guten Tag\n\nIch habe eine Idee für die Website meines Betriebs.\n\nBetrieb: \nMeine Idee: \n\nFreundliche Grüsse\n'},
      ask:{s:'Frage zu Ihren Websites',b:'Guten Tag\n\nIch habe eine Frage:\n\n\nFreundliche Grüsse\n'},
      price:{s:'Preis für eine Website mit Animation',b:'Guten Tag\n\nIch interessiere mich für eine Website mit Bewegung und Effekten und frage nach dem Preis.\n\nBetrieb: \nWas ich mir vorstelle: \n\nFreundliche Grüsse\n'},
      us:{s:"Hallo Julia und Robin",b:"Guten Tag\n\nIch habe Ihre Website gesehen und möchte Sie gern kennenlernen.\n\nBetrieb: \nMein Anliegen: \n\nFreundliche Grüsse\n"},hello:{s:"Website für meinen Betrieb",b:"Grüezi\n\nIch interessiere mich für eine Website.\n\nBetrieb: \nOrt: \n\nFreundliche Grüsse\n"},general:{s:"Anfrage Website",b:"Guten Tag\n\nIch interessiere mich für eine Website für meinen Betrieb.\n\nBetrieb: \nOrt: \nMein Anliegen: \n\nFreundliche Grüsse\n"}
    },
    en:{
      order:{s:'Free draft for my business',b:'Hello,\n\nI would like a draft for my business website.\n\nBusiness: \nTown: \nCurrent website (if any): \n\nKind regards\n'},
      reply:{s:'Reply to your draft',b:'Hello,\n\nI have received your draft for our website.\n\nBusiness: \nMy feedback: \n\nKind regards\n'},
      idea:{s:'An idea for a website',b:'Hello,\n\nI have an idea for my business website.\n\nBusiness: \nMy idea: \n\nKind regards\n'},
      ask:{s:'Question about your websites',b:'Hello,\n\nI have a question:\n\n\nKind regards\n'},
      price:{s:'Price for a website with animation',b:'Hello,\n\nI am interested in a website with motion and effects and would like to know the price.\n\nBusiness: \nWhat I have in mind: \n\nKind regards\n'},
      us:{s:"Hello Julia and Robin",b:"Hello,\n\nI have seen your website and would like to get in touch.\n\nBusiness: \nWhat it’s about: \n\nKind regards\n"},hello:{s:"A website for my business",b:"Hello,\n\nI am interested in a website.\n\nBusiness: \nTown: \n\nKind regards\n"},general:{s:"Website enquiry",b:"Hello,\n\nI am interested in a website for my business.\n\nBusiness: \nTown: \nWhat it’s about: \n\nKind regards\n"}
    },
    fr:{"order": {"s": "Maquette gratuite pour mon entreprise", "b": "Bonjour,\n\nUne maquette pour le site de mon entreprise m’intéresse.\n\nEntreprise : \nLocalité : \nSite actuel (s’il existe) : \n\nMeilleures salutations\n"}, "reply": {"s": "Réponse à votre maquette", "b": "Bonjour,\n\nJ’ai bien reçu votre maquette pour notre site.\n\nEntreprise : \nMon retour : \n\nMeilleures salutations\n"}, "idea": {"s": "Idée pour un site", "b": "Bonjour,\n\nJ’ai une idée pour le site de mon entreprise.\n\nEntreprise : \nMon idée : \n\nMeilleures salutations\n"}, "ask": {"s": "Question sur vos sites", "b": "Bonjour,\n\nJ’ai une question :\n\n\nMeilleures salutations\n"}, "price": {"s": "Prix pour un site avec animations", "b": "Bonjour,\n\nUn site avec animations et effets m’intéresse et je souhaite connaître le prix.\n\nEntreprise : \nCe que j’imagine : \n\nMeilleures salutations\n"}, "us": {"s": "Bonjour Julia et Robin", "b": "Bonjour,\n\nJ’ai vu votre site et j’aimerais vous contacter.\n\nEntreprise : \nMa demande : \n\nMeilleures salutations\n"}, "hello": {"s": "Un site pour mon entreprise", "b": "Bonjour,\n\nUn site web m’intéresse.\n\nEntreprise : \nLocalité : \n\nMeilleures salutations\n"}, "general": {"s": "Demande de site", "b": "Bonjour,\n\nUn site web pour mon entreprise m’intéresse.\n\nEntreprise : \nLocalité : \nMa demande : \n\nMeilleures salutations\n"}}
  };
const oeffnen = (via, s, b) => { if (via === 'wa') window.open(WA + '?text=' + encodeURIComponent(b), '_blank', 'noopener'); else location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b); };
const fuellen = e => { const a = e.target.closest && e.target.closest('a[data-intent]'); if (!a) return; const t = T[L()][a.dataset.intent] || T[L()].general; a.href = /wa\.me/.test(a.href) ? WA + '?text=' + encodeURIComponent(t.s + '\n\n' + t.b) : 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t.s) + '&body=' + encodeURIComponent(t.b); };
for (const n of ['click', 'auxclick', 'contextmenu']) document.addEventListener(n, fuellen, true);
const M = { de: { s: 'Gratis-Entwurf', i: 'Grüezi, ich möchte einen Gratis-Entwurf.', b: 'Betrieb', o: 'Ort', l: 'Link', t: 'Telefon oder WhatsApp' }, en: { s: 'Free draft', i: 'Hello, I would like a free draft.', b: 'Business', o: 'Town', l: 'Link', t: 'Phone or WhatsApp' }, fr: { s: 'Maquette gratuite', i: 'Bonjour, je souhaite une maquette gratuite.', b: 'Entreprise', o: 'Localité', l: 'Lien', t: 'Téléphone ou WhatsApp' } };
const g = $('#gform'), d = g.elements, fb = $('#gf-e'), ff = $('#gf-f'), wert = n => d[n].value.trim();
const zeigen = (p, feld, an) => { p.hidden = !an; feld.setAttribute('aria-invalid', an); if (an) feld.focus({ preventScroll: true }); };
g.addEventListener('submit', e => { e.preventDefault(); const via = e.submitter && e.submitter.value === 'wa' ? 'wa' : 'mail', antw = g.classList.contains('antwortet');
  zeigen(ff, d.fa, false); if (!wert('b')) return zeigen(fb, d.b, true); zeigen(fb, d.b, false);
  if (!antw) { const t = M[L()], x = [t.i, '']; for (const n of ['b', 'o', 'l', 't']) if (wert(n)) x.push(t[n] + ': ' + wert(n)); return oeffnen(via, t.s, x.join('\n')); }
  if (!wert('fa')) return zeigen(ff, d.fa, true);
  const t = T[L()].reply, w = [wert('b'), wert('fa')], tel = wert('t');
  oeffnen(via, t.s, t.b.split('\n').map(z => { if (!/: $/.test(z) || !w.length) return z; z += w.shift(); if (!w.length && tel) z += '\n' + M[L()].t + (L() === 'fr' ? ' : ' : ': ') + tel; return z; }).join('\n').trim()); });
d.b.addEventListener('input', () => { fb.hidden = true; d.b.removeAttribute('aria-invalid'); }); d.fa.addEventListener('input', () => { ff.hidden = true; d.fa.removeAttribute('aria-invalid'); });
const formName = () => g.setAttribute('aria-label', wort(g.classList.contains('antwortet') ? 'k_ha' : 'k_h'));
const modus = an => { g.classList.toggle('antwortet', an); fb.hidden = ff.hidden = true; formName(); if (!an && /[?&]antwort/.test(location.search)) try { history.replaceState(null, '', location.pathname + location.hash); } catch (_) {} };
modus(/[?&]antwort/.test(location.search)); addEventListener('sprache', formName);
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
  if (a.dataset.antwort !== undefined) { modus(true); if (a.getAttribute('href')[0] !== '#') { e.preventDefault(); location.hash === '#kontakt' ? $('#kontakt').scrollIntoView() : location.hash = 'kontakt'; } }
  else if (a.getAttribute('href') === '#kontakt' && (a.matches('.k') || a.closest('.auf'))) modus(false); });
const br = $('#br'), brT = $('#br-t'), wahl = () => { const n = br.value; brT.textContent = wort(n ? 't' + n + 'p' : 'br_p'); if (window.__szene) __szene.branche(n ? `img/b_${n}_${L()}.webp` : ''); };
br.addEventListener('change', wahl); $$('[data-br]').forEach(b => b.addEventListener('click', () => { const n = br.options.length; br.selectedIndex = ((br.selectedIndex + +b.dataset.br) % n + n) % n; wahl(); }));
$$('.finden button').forEach(b => b.addEventListener('click', () => { if (br.value) { br.value = ''; wahl(); } }));
addEventListener('sprache', wahl); wahl();
const HZ = { de: ['Jetzt erreichbar', 'Wir antworten ab 10 Uhr', 'Wir antworten am Montag ab 10 Uhr', 'Wir antworten am Montag, 4. Januar, ab 10 Uhr'], en: ['Available now', 'We reply from 10 am', 'We reply on Monday from 10 am', 'We reply on Monday, 4 January, from 10 am'], fr: ['Disponibles maintenant', 'Nous répondons dès 10 h', 'Nous répondons lundi dès 10 h', 'Nous répondons lundi 4 janvier dès 10 h'] };
const zeit = () => { const p = {}; for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: 'numeric', hour12: false, day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(new Date())) p[x.type] = x.value;
  const w = p.weekday, h = parseInt(p.hour, 10) % 24, we = w === 'Sat' || w === 'Sun', k = +p.year * 1e6 + +p.month * 1e4 + +p.day * 100 + h, frei = k >= 2026122420 && k < 2027010410;
  $('.hz-now').textContent = HZ[L()][frei ? 3 : !we && h >= 10 && h < 20 ? 0 : we || (w === 'Fri' && h >= 20) ? 2 : 1]; };
zeit(); setInterval(zeit, 60000); addEventListener('sprache', zeit);
})();
