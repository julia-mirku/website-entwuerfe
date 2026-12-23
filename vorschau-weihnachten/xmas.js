/* J&R Weihnachten 2026. Läuft nur mit html.xmas (01.12.–06.01. oder ?xmas=1). */
(function () {
'use strict';
var H = document.documentElement;
/* html.xgift (07.01.–31.01.2027): nur die Geschenk-Karte, ohne Baum */
var GIFT = !H.classList.contains('xmas') && H.classList.contains('xgift');
if (!(H.classList.contains('xmas') || GIFT) || window.__jrXmas) return;
window.__jrXmas = 1;

var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
var WA = '41774705928', MAIL = 'info@webstudio-mirku.ch';
/* 01.01.–14.01.: Neujahrsgruss, ohne Adventskalender. html.xny setzt das Skript xmas-load (Zürcher Datum) */
var NY = document.documentElement.classList.contains('xny');
var SALT = 'jr-weihnachten-2026|q7Lm2x', SALT_C = 'jr-code-2026|Vt9pK4';
var NB = ' ';

/* ---------- Texte ---------- */
var T = {
de: {
  star_l: 'Kleine Überraschung', star_h: 'Eine Sternschnuppe für Sie', star_p: NY ? 'Alles Gute im neuen Jahr!<strong>Julia & Robin</strong>' : 'Frohe Weihnachten <br class="xt-br">und alles Gute im neuen Jahr!<strong>Julia & Robin</strong>',
  tree_hint: 'Klicken Sie auf eine Kugel',
  g_h: 'Ein Geschenk für Ihren Betrieb', g_l: 'Namen eintragen und ein Päckchen öffnen',
  g_f: 'Für welchen Betrieb?', g_ph: 'Name des Betriebs', g_err: 'Bitte zuerst den Namen Ihres Betriebs eintragen.', g_box: 'Päckchen öffnen',
  p_k: 'Ihr Geschenk', p_code: 'Code', p_for: 'Betrieb', p_ref: 'Empfohlen von <i>(freiwillig)</i>',
  p_save: 'Geschenk sichern', p_mail: 'oder per E-Mail senden',
  c_ok: 'Code aktiviert', c_until: 'Gültig bis 31.01.2027. Nennen Sie den Code einfach, wenn Sie Ihre Website bestellen.', c_keep: 'Der Code bleibt in diesem Browser gespeichert.', c_copy: 'Code kopieren', c_copied: 'Kopiert', c_other: 'Anderer Betrieb',
  pr_5: '5' + NB + '% Rabatt', pr_5d: 'auf Ihre Website',
  pr_10: '10' + NB + '% Rabatt', pr_10d: 'auf Ihre Website',
  pr_g: 'Google-Profil gratis', pr_gd: 'Wir richten Ihr Google-Profil ein, ohne Kosten.',
  pr_s: 'Spezial-Block gratis', pr_sd: 'Eine Animation, ein Rechner oder ein Baukasten für Ihre' + NB + 'Website',
  small1: 'Gültig, wenn Sie den Code bis 31.01.2027 an uns' + NB + 'senden. Ein Geschenk pro Betrieb. Der Code gilt nur für den angegebenen Betrieb.',
  small2: 'Mit Empfehlung zusätzlich 5' + NB + '%, zusammen max. 15' + NB + '%.',
  m_gift: 'Mein Geschenk', m_code: 'Code', m_b: 'Betrieb', m_ref: 'Empfohlen von', m_subj: 'Mein Weihnachtsgeschenk',
  a_h: 'Adventskalender', a_l: 'Jeden Tag ein Türchen mit einem kleinen Tipp für Ihren Betrieb.<br>Die Türchen der vergangenen Tage können Sie nachlesen.',
  a_today: 'Heute', a_door: 'Türchen', a_fut: 'Dieses Türchen öffnet sich am {d}.', a_past: 'Dieses Türchen war am {d} dran.',
  sg_h: 'Schneekugel', sg_l: 'Schneekugel: drücken oder ziehen', sg_hint: 'Drücken oder ziehen, dann schneit es',
  w_k: 'Wunschzettel', w_h: 'Was wünschen Sie sich für Ihr Geschäft?', w1: 'Website', w2: 'Google-Profil', w3: 'Social Media',
  w_ref: 'Empfohlen von <i>(freiwillig)</i>',
  wm_i: 'Grüezi, hier ist mein Wunschzettel. Ich möchte einen Gratis-Entwurf.', wm_w: 'Ich wünsche mir', wm_s: 'Wunschzettel', wm_b: 'Betrieb', wm_o: 'Ort', wm_l: 'Link', wm_t: 'Telefon oder WhatsApp', wm_r: 'Empfohlen von',
  tips: [
    'Tragen Sie Ihre Öffnungszeiten über die Feiertage jetzt bei Google ein. Dann steht niemand vor verschlossener Tür.',
    'Ein neues Foto pro Woche hält Ihr Google-Profil lebendig.',
    'Antworten Sie auf jede Bewertung, auch auf die ganz kurzen. Ein Danke genügt.',
    'Ihre Telefonnummer sollte auf dem Handy mit einem Tipp anrufbar sein.',
    'Schreiben Sie Ihre Preise auf die Website. Das spart Ihnen viele Anrufe.',
    'Am 6. Dezember ist Samichlaus. Ein kleines Dankeschön an Ihre Stammkunden kommt immer gut an.',
    'Prüfen Sie, ob Ihr Eintrag auf Google Maps genau an der richtigen Stelle sitzt.',
    'Verkaufen Sie Gutscheine? Sagen Sie es auf Ihrer Website. Viele suchen gerade nach Geschenken.',
    'Fotos vom Handy reichen völlig. Am besten bei Tageslicht, nah am Fenster.',
    'Ein Knopf zum Buchen ganz oben spart Ihren Kunden die Suche.',
    'Bitten Sie zufriedene Kunden direkt um eine Google-Bewertung. Ein QR-Code an der Kasse macht es leicht.',
    'Öffnen Sie Ihre Website einmal auf dem Handy. Lädt sie schnell? Findet man sofort, was man sucht?',
    'Schreiben Sie so, wie Sie mit Ihren Kunden sprechen. Das wirkt am ehrlichsten.',
    'Zeigen Sie Ihr Team. Kunden kommen gern zu Menschen, die sie schon ein bisschen kennen.',
    'Verlinken Sie Ihr Instagram gut sichtbar oben auf der Website.',
    'Wer abends sucht, will nur eines wissen: Haben Sie jetzt offen?',
    'Ein Satz zu Parkplätzen oder zur Anfahrt erspart Ihren Kunden Fragen.',
    'Kündigen Sie Ihre Öffnungszeiten zwischen den Jahren rechtzeitig an. Auf der Website und bei Google.',
    'Ein Foto von aussen hilft Kunden, Ihren Eingang auf Anhieb zu finden.',
    'Bei Google können Kunden Fragen stellen. Beantworten Sie sie selbst, bevor es andere tun.',
    'Kleine Überraschung: Unter unserem Weihnachtsbaum wartet noch ein Päckchen für Ihren Betrieb. <a href="#geschenk">Zum Geschenk</a>',
    'Planen Sie schon jetzt einen ersten Beitrag fürs neue Jahr. Dann ist er fertig, wenn es losgeht.',
    'Danken Sie Ihren Kunden für das Jahr. Ein Satz auf der Website oder bei Google genügt.',
    'Frohe Weihnachten! Danke, dass Sie bei uns vorbeigeschaut haben. Julia und Robin'
  ]
},
en: {
  star_l: 'A little surprise', star_h: 'A shooting star, just for you', star_p: NY ? 'All the best for the new year!<strong>Julia & Robin</strong>' : 'Merry Christmas <br class="xt-br">and all the best for the new year!<strong>Julia & Robin</strong>',
  tree_hint: 'Click on a bauble',
  g_h: 'A gift for your business', g_l: 'Enter your business name and open a present',
  g_f: 'Which business is it for?', g_ph: 'Name of your business', g_err: 'Please enter the name of your business first.', g_box: 'Open the present',
  p_k: 'Your gift', p_code: 'Code', p_for: 'Business', p_ref: 'Recommended by <i>(optional)</i>',
  p_save: 'Claim your gift', p_mail: 'or send it by email',
  c_ok: 'Code activated', c_until: 'Valid until 31 January 2027. Just mention the code when you order your website.', c_keep: 'The code stays saved in this browser.', c_copy: 'Copy code', c_copied: 'Copied', c_other: 'Another business',
  pr_5: '5% off', pr_5d: 'your website',
  pr_10: '10% off', pr_10d: 'your website',
  pr_g: 'Free Google profile', pr_gd: 'We set up your Google profile at no cost.',
  pr_s: 'Free special block', pr_sd: 'An animation, a calculator or a configurator for your' + NB + 'website',
  small1: 'Valid if you send us the code by 31 January 2027. One gift per business. The code is only valid for the business named.',
  small2: 'With a referral, an extra 5%, up to 15% in total.',
  m_gift: 'My gift', m_code: 'Code', m_b: 'Business', m_ref: 'Recommended by', m_subj: 'My Christmas gift',
  a_h: 'Advent calendar', a_l: 'A door a day, each with a small tip for your business.<br>You can reread the doors of past days.',
  a_today: 'Today', a_door: 'Door', a_fut: 'This door opens on {d}.', a_past: 'This door was for {d}.',
  sg_h: 'Snow globe', sg_l: 'Snow globe: press or drag', sg_hint: 'Press or drag to make it snow',
  w_k: 'Wish list', w_h: 'What would you like for your business?', w1: 'Website', w2: 'Google profile', w3: 'Social media',
  w_ref: 'Recommended by <i>(optional)</i>',
  wm_i: 'Hello, here is my wish list. I would like a free draft.', wm_w: 'I would like', wm_s: 'Wish list', wm_b: 'Business', wm_o: 'Town', wm_l: 'Link', wm_t: 'Phone or WhatsApp', wm_r: 'Recommended by',
  tips: [
    'Add your holiday opening hours to Google now. Then nobody turns up to a closed door.',
    'One new photo a week keeps your Google profile alive.',
    'Reply to every review, even the very short ones. A thank you is enough.',
    'On a phone, your number should be one tap away from a call.',
    'Put your prices on your website. It saves you a lot of phone calls.',
    '6 December is St Nicholas Day. A small thank you to your regulars always goes down well.',
    'Check that your pin on Google Maps sits exactly in the right place.',
    'Do you sell gift vouchers? Say so on your website. Lots of people are looking for presents right now.',
    'Photos from your phone are perfectly fine. Daylight near a window works best.',
    'A booking button right at the top saves your customers from hunting for it.',
    'Ask happy customers for a Google review in person. A QR code by the till makes it easy.',
    'Open your website on your phone. Does it load quickly? Can you find what you need straight away?',
    'Write the way you talk to your customers. It comes across as the most genuine.',
    'Show your team. People like going to someone they already know a little.',
    'Put a link to your Instagram at the top of your website, where people can see it.',
    'People searching in the evening want to know one thing: are you open now?',
    'One line about parking or how to get there saves your customers a question.',
    'Announce your opening hours between Christmas and New Year in good time. On your website and on Google.',
    'A photo of the outside helps customers find your door first time.',
    'Customers can ask questions on Google. Answer them yourself before someone else does.',
    'A small surprise: there is still a present for your business under our Christmas tree. <a href="#geschenk">To the gift</a>',
    'Plan your first post for the new year now. Then it is ready when the year starts.',
    'Thank your customers for the year. One line on your website or on Google is enough.',
    'Merry Christmas! Thank you for stopping by. Julia and Robin'
  ]
},
fr: {
  star_l: 'Petite surprise', star_h: 'Une étoile filante pour vous', star_p: NY ? 'Tous nos vœux pour la nouvelle&nbsp;année&nbsp;!<strong>Julia & Robin</strong>' : 'Joyeux Noël<br>et tous nos vœux pour la nouvelle&nbsp;année&nbsp;!<strong>Julia & Robin</strong>',
  tree_hint: 'Cliquez sur une boule',
  g_h: 'Un cadeau pour votre entreprise', g_l: 'Indiquez le nom et ouvrez un paquet',
  g_f: 'Pour quelle entreprise ?', g_ph: 'Nom de l’entreprise', g_err: 'Veuillez d’abord indiquer le nom de votre entreprise.', g_box: 'Ouvrir le paquet',
  p_k: 'Votre cadeau', p_code: 'Code', p_for: 'Entreprise', p_ref: 'Recommandé par <i>(facultatif)</i>',
  p_save: 'Réserver mon cadeau', p_mail: 'ou l’envoyer par e‑mail',
  c_ok: 'Code activé', c_until: 'Valable jusqu’au 31.01.2027. Indiquez simplement le code lors de votre commande.', c_keep: 'Le code reste enregistré dans ce navigateur.', c_copy: 'Copier le code', c_copied: 'Copié', c_other: 'Autre entreprise',
  pr_5: '5' + NB + '% de rabais', pr_5d: 'sur votre site web',
  pr_10: '10' + NB + '% de rabais', pr_10d: 'sur votre site web',
  pr_g: 'Profil Google offert', pr_gd: 'Nous configurons votre profil Google gratuitement.',
  pr_s: 'Bloc spécial offert', pr_sd: 'Une animation, un calculateur ou un configurateur pour votre' + NB + 'site',
  small1: 'Valable si vous nous envoyez le code d’ici au' + NB + '31.01.2027. Un cadeau par entreprise. Le code n’est valable que pour l’entreprise indiquée.',
  small2: 'Avec une recommandation, 5' + NB + '% de plus, au maximum 15' + NB + '%' + NB + 'au' + NB + 'total.',
  m_gift: 'Mon cadeau', m_code: 'Code', m_b: 'Entreprise', m_ref: 'Recommandé par', m_subj: 'Mon cadeau de Noël',
  a_h: 'Calendrier de l’Avent', a_l: 'Chaque jour une petite fenêtre avec un conseil pour votre entreprise.<br>Vous pouvez relire les fenêtres des jours passés.',
  a_today: 'Aujourd’hui', a_door: 'Fenêtre', a_fut: 'Cette fenêtre s’ouvre le {d}.', a_past: 'Cette fenêtre était celle du {d}.',
  sg_h: 'Boule à neige', sg_l: 'Boule à neige : appuyer ou glisser', sg_hint: 'Appuyez ou glissez pour faire neiger',
  w_k: 'Liste de souhaits', w_h: 'Que souhaitez-vous pour votre entreprise ?', w1: 'Site web', w2: 'Profil Google', w3: 'Réseaux sociaux',
  w_ref: 'Recommandé par <i>(facultatif)</i>',
  wm_i: 'Bonjour, voici ma liste de souhaits. Je souhaite une maquette gratuite.', wm_w: 'Je souhaite', wm_s: 'Liste de souhaits', wm_b: 'Entreprise', wm_o: 'Localité', wm_l: 'Lien', wm_t: 'Téléphone ou WhatsApp', wm_r: 'Recommandé par',
  tips: [
    'Indiquez dès maintenant vos horaires des fêtes sur Google. Ainsi, personne ne trouve porte close.',
    'Une nouvelle photo par semaine garde votre profil Google bien vivant.',
    'Répondez à chaque avis, même aux plus courts. Un merci suffit.',
    'Sur mobile, votre numéro doit pouvoir être appelé d’un seul geste.',
    'Affichez vos prix sur votre site. Cela vous évite bien des appels.',
    'Le 6 décembre, c’est la Saint-Nicolas. Un petit merci à vos fidèles clients fait toujours plaisir.',
    'Vérifiez que votre repère sur Google Maps est exactement au bon endroit.',
    'Vous vendez des bons cadeaux ? Dites-le sur votre site. Beaucoup cherchent des cadeaux en ce moment.',
    'Des photos prises au téléphone suffisent. Le mieux : à la lumière du jour, près d’une fenêtre.',
    'Un bouton de réservation tout en haut évite à vos clients de le chercher.',
    'Demandez directement un avis Google à vos clients satisfaits. Un code QR à la caisse leur facilite la tâche.',
    'Ouvrez votre site sur votre téléphone. Se charge-t-il vite ? Trouve-t-on tout de suite l’essentiel ?',
    'Écrivez comme vous parlez à vos clients. C’est ce qui sonne le plus juste.',
    'Montrez votre équipe. On va volontiers chez des gens qu’on connaît déjà un peu.',
    'Placez le lien vers votre Instagram bien en vue, en haut de votre site.',
    'Le soir, on veut savoir une seule chose : êtes-vous ouvert maintenant ?',
    'Une phrase sur le parking ou l’accès évite des questions à vos clients.',
    'Annoncez à temps vos horaires entre Noël et Nouvel An. Sur votre site et sur Google.',
    'Une photo de l’extérieur aide vos clients à trouver votre entrée du premier coup.',
    'Sur Google, les clients peuvent poser des questions. Répondez vous-même avant que d’autres ne le fassent.',
    'Petite surprise : un cadeau pour votre entreprise vous attend encore sous notre sapin. <a href="#geschenk">Vers le cadeau</a>',
    'Préparez dès maintenant une première publication pour la nouvelle année. Elle sera prête le moment venu.',
    'Remerciez vos clients pour l’année écoulée. Une phrase sur votre site ou sur Google suffit.',
    'Joyeux Noël ! Merci de votre visite. Julia et Robin'
  ]
}
};
/* Französisch: geschütztes Leerzeichen vor ? ! : ; */
(function () { var f = T.fr; function fx(s) { return s.replace(/ ([?!:;])/g, NB + '$1'); }
  for (var k in f) { if (typeof f[k] === 'string') f[k] = fx(f[k]); } f.tips = f.tips.map(fx); })();

function L() { var l = (H.lang || 'de').slice(0, 2); return T[l] ? l : 'de'; }
function t(k) { var v = T[L()][k]; return v == null ? T.de[k] : v; }
function dayName(d) { var l = L(); return l === 'en' ? d + ' December' : l === 'fr' ? (d === 1 ? '1er' : d) + ' décembre' : d + '. Dezember'; }
function applyT(root) {
  root = root || document;
  [].forEach.call(root.querySelectorAll('[data-xt]'), function (e) { e.textContent = t(e.getAttribute('data-xt')); });
  [].forEach.call(root.querySelectorAll('[data-xh]'), function (e) { e.innerHTML = t(e.getAttribute('data-xh')); });
  [].forEach.call(root.querySelectorAll('[data-xp]'), function (e) { e.setAttribute('placeholder', t(e.getAttribute('data-xp'))); });
  [].forEach.call(root.querySelectorAll('[data-xl]'), function (e) { e.setAttribute('aria-label', t(e.getAttribute('data-xl'))); });
}
var onLang = [];
new MutationObserver(function () { applyT(); onLang.forEach(function (f) { try { f(); } catch (e) {} }); })
  .observe(H, { attributes: true, attributeFilter: ['lang'] });
function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
function track(name, data) {
  var n = 0;
  (function go() {
    if (window.umami && typeof window.umami.track === 'function') { try { window.umami.track(name, data); } catch (e) {} }
    else if (++n < 20) setTimeout(go, 500);
  })();
}

/* ---------- SHA-256 (synchron, für den Geschenk-Code) ---------- */
function sha256(str) {
  var b = unescape(encodeURIComponent(str)), K = [], Hh = [], i, j;
  var P = function (n) { for (var f = 2; f * f <= n; f++) if (n % f === 0) return false; return true; };
  var fr = function (x) { return ((x - Math.floor(x)) * 4294967296) | 0; };
  for (var n = 2, c = 0; c < 64; n++) if (P(n)) { if (c < 8) Hh[c] = fr(Math.pow(n, 1 / 2)); K[c++] = fr(Math.pow(n, 1 / 3)); }
  var w = [], l = b.length * 8; b += '\x80'; while (b.length % 64 - 56) b += '\x00';
  for (i = 0; i < b.length; i++) w[i >> 2] |= b.charCodeAt(i) << ((3 - i) % 4) * 8;
  w[w.length] = (l / 4294967296) | 0; w[w.length] = l;
  var r = function (x, s) { return (x >>> s) | (x << (32 - s)); };
  for (j = 0; j < w.length; j += 16) {
    var a = Hh.slice(0), W = w.slice(j, j + 16);
    for (i = 0; i < 64; i++) {
      if (i >= 16) { var x = W[i - 15], y = W[i - 2]; W[i] = (W[i - 16] + (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) + W[i - 7] + (r(y, 17) ^ r(y, 19) ^ (y >>> 10))) | 0; }
      var t1 = (a[7] + (r(a[4], 6) ^ r(a[4], 11) ^ r(a[4], 25)) + ((a[4] & a[5]) ^ (~a[4] & a[6])) + K[i] + W[i]) | 0;
      var t2 = ((r(a[0], 2) ^ r(a[0], 13) ^ r(a[0], 22)) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]))) | 0;
      a = [(t1 + t2) | 0].concat(a); a[4] = (a[4] + t1) | 0; a.length = 8;
    }
    for (i = 0; i < 8; i++) Hh[i] = (Hh[i] + a[i]) | 0;
  }
  var out = []; for (i = 0; i < 8; i++) for (j = 3; j >= 0; j--) out.push((Hh[i] >>> (j * 8)) & 255);
  return out;
}
var STOP = { gmbh: 1, ag: 1, sa: 1, sarl: 1, sagl: 1, kg: 1, ohg: 1, gbr: 1, ug: 1, ltd: 1, llc: 1, inc: 1, co: 1, klg: 1, se: 1 };
function norm(s) {
  s = String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  if (s.normalize) s = s.normalize('NFD');
  s = s.replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ');
  return s.split(' ').filter(function (w) { return w && !STOP[w]; }).join(' ');
}
var PRIZES = ['p5', 'p10', 'google', 'spezial'];
var ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function giftFor(name) {
  var n = norm(name); if (!n) return null;
  var h = sha256(SALT + '|' + n), v = ((h[0] << 8) | h[1]) % 100;
  var p = v < 50 ? 'p5' : v < 75 ? 'p10' : v < 90 ? 'google' : 'spezial';
  var c = sha256(SALT_C + '|' + n + '|' + p), bits = (c[0] << 12) | (c[1] << 4) | (c[2] >> 4), code = '';
  for (var i = 0; i < 4; i++) { code = ALPH[bits & 31] + code; bits >>>= 5; }
  return { norm: n, prize: p, code: 'XMAS-' + code };
}
function prizeName(p) { return t({ p5: 'pr_5', p10: 'pr_10', google: 'pr_g', spezial: 'pr_s' }[p]); }
function prizeDesc(p) { return t({ p5: 'pr_5d', p10: 'pr_10d', google: 'pr_gd', spezial: 'pr_sd' }[p]); }
var PRIZE_DE = { p5: '5 %', p10: '10 %', google: 'Google-Profil gratis', spezial: 'Spezial-Block gratis' };

/* Farben aller Lämpchen: rot, grün, blau, orange, gelb */
var BUNT = ['#F0483B', '#6FDD93', '#5A9BFF', '#FF8F2E', '#FFD23A'];
/* ---------- 1. Lichterkette an der Kopfzeile ---------- */
function headerGarland() {
  var h = document.querySelector('header.top'); if (!h) return;
  var g = document.createElement('div'); g.className = 'xg'; g.setAttribute('aria-hidden', 'true'); h.appendChild(g);
  var lastW = 0;
  function draw() {
    var w = h.clientWidth; if (!w || w === lastW) return; lastW = w;
    var step = w < 640 ? 34 : 46, n = Math.ceil(w / step), d = 'M0 2', s = '', i;
    for (i = 0; i < n; i++) { var x0 = i * step; d += ' Q' + (x0 + step / 2) + ' 21 ' + (x0 + step) + ' 2'; }
    for (i = 0; i < n; i++) {
      var x = i * step + step / 2, f = BUNT[i % 5];
      s += '<g class="xgb" fill="' + f + '" style="--d:' + ((i * 0.53) % 2.6).toFixed(2) + 's" transform="translate(' + x + ' 11.5)"><circle class="xgh" cx="0" cy="9" r="8.5"/><rect x="-2.2" y="-.5" width="4.4" height="3.6" rx=".8" fill="#0F3523"/><ellipse cx="0" cy="8.6" rx="4.1" ry="5.9"/></g>';
    }
    g.innerHTML = '<svg width="' + w + '" height="32" viewBox="0 0 ' + w + ' 32"><path d="' + d + '" fill="none" stroke="#0F3523" stroke-width="1.8"/>' + s + '</svg>';
  }
  draw(); var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(draw, 120); });
}

/* ---------- 2. Stern in der Kopfzeile: einmal pro Seitenaufruf ---------- */
/* Lichterkette rund um den Gruss: bunte Lämpchen, Kabel in kleinen Bögen */
function grussKette(m) {
  var w = m.offsetWidth, h = m.offsetHeight, r = 26, F = BUNT;
  var L = 2 * (w + h - 4 * r) + 2 * Math.PI * r, n = Math.round(L / 34 / 5) * 5, st = L / n, d = '', s = '';
  function pt(t) { /* Punkt auf dem Rand mit Richtung nach aussen */
    var a = w - 2 * r, b = h - 2 * r, q = Math.PI * r / 2, k = [a, q, b, q, a, q, b, q], i = 0, u; t = ((t % L) + L) % L;
    while (t > k[i] && i < 7) t -= k[i++];
    if (i === 0) return [r + t, 0, -90]; if (i === 2) return [w, r + t, 0]; if (i === 4) return [w - r - t, h, 90]; if (i === 6) return [0, h - r - t, 180];
    u = (i - 1) / 2 * 90 - 90 + t / q * 90; var c = [[w - r, r], [w - r, h - r], [r, h - r], [r, r]][(i - 1) / 2];
    return [c[0] + Math.cos(u * Math.PI / 180) * r, c[1] + Math.sin(u * Math.PI / 180) * r, u];
  }
  for (var j = 0; j <= n * 8; j++) { var p = pt(j * st / 8), o = 2 + Math.abs(Math.sin(j * Math.PI / 8)) * 4, a = p[2] * Math.PI / 180; d += (j ? 'L' : 'M') + (p[0] + 22 + Math.cos(a) * o).toFixed(1) + ' ' + (p[1] + 22 + Math.sin(a) * o).toFixed(1); }
  for (var i = 0; i < n; i++) {
    var e = pt((i + .5) * st), f = F[i % 5], b = e[2] * Math.PI / 180;
    s += '<g transform="translate(' + (e[0] + 22 + Math.cos(b) * 5).toFixed(1) + ' ' + (e[1] + 22 + Math.sin(b) * 5).toFixed(1) + ') rotate(' + (e[2] - 90).toFixed(1) + ')"><g class="xgr-l" style="--d:-' + ((i * 1.13) % 2.8).toFixed(2) + 's"><circle class="xgr-h" cy="8" r="9.5" fill="' + f + '"/><rect x="-2.3" y="-1" width="4.6" height="4.4" rx="1" fill="#0F3523"/><ellipse cy="8.4" rx="4.4" ry="6" fill="' + f + '"/><ellipse cx="-1.4" cy="6.8" rx="1" ry="2" fill="#fff" opacity=".65"/></g></g>';
  }
  m.insertAdjacentHTML('beforeend', '<svg aria-hidden="true" width="' + (w + 44) + '" height="' + (h + 44) + '"><path d="' + d + 'Z" fill="#FFF3C4" stroke="#0F3523" stroke-width="1.8" stroke-linejoin="round"/>' + s + '</svg>');
}

function starEgg() {
  var h = document.querySelector('header.top'), mk = h && h.querySelector('.brand-mark'); if (!mk) return;
  var b = el('<button type="button" class="xstar" data-xl="star_l"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 6.1 6.6.7-5 4.4 1.5 6.6L12 16.8l-5.9 3.4 1.5-6.6-5-4.4 6.6-.7z"/></svg></button>');
  applyT(b.parentNode || (function () { var d = document.createElement('div'); d.appendChild(b); return d; })());
  h.appendChild(b);
  /* eigener Behälter: der Gruss löst keine Neuberechnung der ganzen Seite aus */
  var kiste = document.createElement('div'); kiste.style.display = 'contents'; document.body.appendChild(kiste);
  function pos() { var hr = h.getBoundingClientRect(), r = mk.getBoundingClientRect(); b.style.left = (r.right - hr.left - 13) + 'px'; b.style.top = (r.top - hr.top - 10) + 'px'; }
  pos(); addEventListener('resize', pos); addEventListener('load', pos);
  var weg = false, stopp = null;
  addEventListener('pageshow', function (e) { if (!e.persisted) return; if (stopp) stopp(); [].forEach.call(document.querySelectorAll('.xtoast,.xblur'), function (x) { x.remove(); }); H.classList.remove('xgr-an', 'xgr-ruhe'); dispatchEvent(new Event('xgr-ende')); weg = false; b.style.visibility = ''; pos(); });
  b.addEventListener('click', function () {
    /* 22.12.2026 (Julia): nach dem Klick weg bis zum nächsten Laden der Seite */
    if (weg) return; weg = true;
    var r = b.getBoundingClientRect(); b.style.visibility = 'hidden';
    if (!RM) {
      var s = el('<div class="xshoot" aria-hidden="true"><i></i></div>');
      var dx = Math.min(innerWidth * 0.72, 760), dy = Math.min(innerHeight * 0.6, 460);
      s.style.left = r.left + 'px'; s.style.top = r.top + 'px';
      s.style.setProperty('--a', (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + 'deg');
      kiste.appendChild(s);
      requestAnimationFrame(function () { requestAnimationFrame(function () { s.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(200deg)'; s.style.opacity = '0'; }); });
      setTimeout(function () { s.remove(); }, 1500);
    }
    var m = el('<div class="xtoast" role="status"><b data-xt="star_h"></b><span data-xh="star_p"></span></div>'), bl = el('<div class="xblur" aria-hidden="true"></div>');
    var wr = document.createElement('div'); wr.appendChild(m); applyT(wr); kiste.appendChild(bl); kiste.appendChild(m); grussKette(m); H.classList.add('xgr-an', 'xgr-ruhe');
    /* geht nach der Lesezeit von selbst, unabhängig von der Maus; Esc schliesst früher, ein Klick darauf sofort */
    var geht = false, raus = 0, seit = performance.now(), uhr = setTimeout(gehen, RM ? 1830 : 2170);
    /* Sprache oder Breite gewechselt: Lichterkette neu um den Gruss legen */
    var gr = m.offsetWidth + 'x' + m.offsetHeight, ro = window.ResizeObserver ? new ResizeObserver(function () {
      var g2 = m.offsetWidth + 'x' + m.offsetHeight; if (geht || g2 === gr || !m.isConnected) return; gr = g2; var sv = m.querySelector('svg'); if (sv) sv.remove(); grussKette(m);
    }) : null; if (ro) ro.observe(m);
    stopp = function () { clearTimeout(uhr); clearTimeout(raus); removeEventListener('keydown', taste); if (ro) ro.disconnect(); geht = true; stopp = null; };
    function gehen() {
      if (geht) return;
      var rest = RM ? 0 : 1000 - (performance.now() - seit); if (rest > 0) { clearTimeout(uhr); uhr = setTimeout(gehen, rest); return; }
      geht = true; clearTimeout(uhr); removeEventListener('keydown', taste);
      m.classList.add('out'); bl.classList.add('out'); H.classList.remove('xgr-an');
      raus = setTimeout(ende, RM ? 60 : 1950);
    }
    function ende() { if (stopp) stopp(); m.remove(); bl.remove(); H.classList.remove('xgr-an', 'xgr-ruhe'); dispatchEvent(new Event('xgr-ende')); }
    /* 22.12.2026 (Julia): Klick auf den Gruss nimmt ihn sofort weg, auch beim Erscheinen und Ausblenden; ein Doppelklick trifft nichts darunter */
    function sofort(e) {
      e.preventDefault(); e.stopPropagation(); ende();
      function halt(k) { k.preventDefault(); k.stopImmediatePropagation(); }
      addEventListener('click', halt, true); setTimeout(function () { removeEventListener('click', halt, true); }, 350);
    }
    function taste(e) { if (e.key === 'Escape') gehen(); }
    addEventListener('keydown', taste); m.addEventListener('click', sofort);
  });
}

/* ---------- 3. Schnee im ersten Bildschirm ---------- */
function heroSnow() {
  var s = document.querySelector('section.hero'); if (!s || RM || !window.requestAnimationFrame) return;
  var c = document.createElement('canvas'); c.className = 'xsnow'; c.setAttribute('aria-hidden', 'true'); s.appendChild(c);
  var x = c.getContext('2d'), W = 0, Hh = 0, F = [], vis = true, raf = 0, last = 0;
  function mk(any) { return { x: Math.random() * W, y: any ? Math.random() * Hh : -6, r: 0.9 + Math.random() * 2.3, v: 16 + Math.random() * 26, w: Math.random() * 6.28, a: 0.55 + Math.random() * 0.4 }; }
  function size() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = s.clientWidth, h = s.clientHeight;
    if (w === W && h === Hh) return; W = w; Hh = h;
    c.width = Math.round(W * dpr); c.height = Math.round(Hh * dpr); c.style.width = W + 'px'; c.style.height = Hh + 'px';
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(80, Math.max(22, W * Hh / 15000)));
    while (F.length < n) F.push(mk(true)); F.length = n;
  }
  function tick(ts) {
    raf = 0; if (!vis || document.hidden || H.classList.contains('xgr-ruhe')) return;
    var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
    x.clearRect(0, 0, W, Hh); x.fillStyle = '#fff';
    for (var i = 0; i < F.length; i++) {
      var f = F[i]; f.y += f.v * dt * (f.r / 2.4 + 0.5); f.w += dt * 0.9; f.x += Math.sin(f.w) * f.r * 5 * dt;
      if (f.y > Hh + 6) { F[i] = mk(false); continue; }
      x.globalAlpha = f.a; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1; raf = requestAnimationFrame(tick);
  }
  function start() { if (!raf && vis && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } }
  size();
  if (window.ResizeObserver) new ResizeObserver(function () { size(); }).observe(s); else addEventListener('resize', size);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; start(); }).observe(s);
  document.addEventListener('visibilitychange', start); addEventListener('xgr-ende', start); start();
}

/* ---------- 4. Schnee auf den Buchstaben der Überschrift ---------- */
function snowCaps() {
  var h1 = document.querySelector('section.hero h1'); if (!h1) return;
  var cv = document.createElement('canvas'); cv.className = 'xcap'; cv.setAttribute('aria-hidden', 'true');
  var PAD = 14, busy = false, tm;
  function noise(i) { return 0.5 + 0.25 * Math.sin(i * 0.21) + 0.25 * Math.sin(i * 0.067 + 1.3); }
  function draw() {
    busy = true;
    if (cv.parentNode !== h1) h1.appendChild(cv);
    var r = h1.getBoundingClientRect(), W = Math.ceil(r.width), Hh = Math.ceil(r.height) + PAD;
    if (!W) { busy = false; return; }
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var o = document.createElement('canvas'); o.width = W; o.height = Hh;
    var ox = o.getContext('2d'); ox.fillStyle = '#000'; ox.textBaseline = 'alphabetic';
    var walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT, null), nd, rg = document.createRange(), boxes = [], fsMax = 0;
    while ((nd = walker.nextNode())) {
      var pe = nd.parentNode, cs = getComputedStyle(pe), fs = parseFloat(cs.fontSize); fsMax = Math.max(fsMax, fs);
      ox.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      var mt = ox.measureText('H'), A = mt.fontBoundingBoxAscent || fs * 0.96, D = mt.fontBoundingBoxDescent || fs * 0.25;
      var str = nd.nodeValue;
      for (var i = 0; i < str.length; i++) {
        var ch = str[i]; if (/\s/.test(ch)) continue;
        rg.setStart(nd, i); rg.setEnd(nd, i + 1);
        var q = rg.getClientRects()[0]; if (!q || !q.width) continue;
        var base = q.top - r.top + PAD + (q.height - (A + D)) / 2 + A;
        ox.fillText(ch, q.left - r.left, base);
        boxes.push([Math.max(0, Math.floor(q.left - r.left)), Math.min(W - 1, Math.ceil(q.right - r.left)), Math.max(0, Math.floor(q.top - r.top + PAD)), Math.min(Hh - 1, Math.ceil(q.bottom - r.top + PAD))]);
      }
    }
    var img = ox.getImageData(0, 0, W, Hh).data;
    /* Zeilen sammeln */
    var lines = {};
    boxes.forEach(function (b) { var k = Math.round(b[2] / 6); (lines[k] = lines[k] || []).push(b); });
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); cv.style.width = W + 'px'; cv.style.height = Hh + 'px';
    var x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, Hh);
    var th0 = Math.max(2.6, fsMax * 0.085);
    x.fillStyle = '#FFFFFF'; x.shadowColor = 'rgba(10,40,25,.35)'; x.shadowBlur = 2; x.shadowOffsetY = 1;
    Object.keys(lines).forEach(function (k) {
      var bs = lines[k], y0 = Math.min.apply(null, bs.map(function (b) { return b[2]; })), y1 = Math.max.apply(null, bs.map(function (b) { return b[3]; }));
      var top = new Array(W), X, Y;
      bs.forEach(function (b) {
        for (X = b[0]; X <= b[1]; X++) {
          for (Y = y0; Y <= y1; Y++) { if (img[(Y * W + X) * 4 + 3] > 120) { if (top[X] == null || Y < top[X]) top[X] = Y; break; } }
        }
      });
      var th = new Array(W);
      for (X = 0; X < W; X++) {
        if (top[X] == null) continue;
        var a = top[X - 2], c2 = top[X + 2];
        if (a == null || c2 == null) { th[X] = 0; continue; }
        var slope = (Math.abs(top[X] - a) + Math.abs(c2 - top[X])) / 4;
        var flat = Math.max(0, 1 - slope / 1.1);
        th[X] = th0 * flat * (0.7 + 0.45 * noise(X));
      }
      var sm = new Array(W);
      for (X = 0; X < W; X++) {
        if (top[X] == null) continue;
        var sum = 0, cnt = 0;
        for (var d = -3; d <= 3; d++) { var v = th[X + d]; if (v != null && top[X + d] != null && Math.abs(top[X + d] - top[X]) < 4) { sum += v; cnt++; } }
        sm[X] = cnt ? sum / cnt : 0;
      }
      /* zusammenhängende Stücke zeichnen */
      X = 0;
      while (X < W) {
        if (!(sm[X] > 0.6)) { X++; continue; }
        var st = X; while (X < W && sm[X] > 0.6 && (X === st || Math.abs(top[X] - top[X - 1]) < 3)) X++;
        var en = X - 1; if (en - st < 2) continue;
        x.beginPath(); x.moveTo(st, top[st] + 1);
        for (var p = st; p <= en; p++) x.lineTo(p, top[p] - sm[p]);
        x.lineTo(en, top[en] + 1.2);
        for (p = en; p >= st; p--) x.lineTo(p, top[p] + Math.min(1.6, sm[p] * 0.4));
        x.closePath(); x.fill();
      }
    });
    busy = false;
  }
  function later() { if (busy) return; clearTimeout(tm); tm = setTimeout(draw, 160); }
  later();
  addEventListener('resize', later); addEventListener('load', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  new MutationObserver(function () { if (!busy) later(); }).observe(h1, { childList: true, characterData: true, subtree: true });
  if (window.ResizeObserver) new ResizeObserver(later).observe(h1);
}

/* ---------- 5. Muster als Weihnachtsbaum + Geschenke ---------- */
function treeSvg() {
  /* 21.12.2026: echte Tanne in Schichten (baum/). Alte gezeichnete Tanne: xmas_alte_elka.js */
  function im(n, w, h, c) { return '<img class="' + c + '" src="baum/' + n + '.webp" width="' + w + '" height="' + h + '" alt="" decoding="async" fetchpriority="low" draggable="false">'; }
  return '<div class="xt-w" aria-hidden="true"><i class="xt-boden"></i>' + im('tanne_bunt', 960, 1200, 'xt-i') +
    [1, 2, 3, 4].map(function (n) { return im('licht' + n + '_bunt', 960, 1200, 'xt-i xt-l xt-l' + n); }).join('') +
    im('paket_gruen', 260, 243, 'xt-p xt-p1') + im('paket_gelb', 260, 243, 'xt-p xt-p2') + im('paket_weiss', 260, 243, 'xt-p xt-p3') +
    '<i class="xt-glow"></i>' + im('stern', 240, 230, 'xt-star') + '<i class="xt-glint"></i></div>';
}
/* schöner runder Ausschnitt pro Muster: [Mitte x, Mitte y, Kantenlänge in Bildhöhe] (Юля 11.12) */
var XCROP = {'kiku':[0.34,0.64,0.58],'lindengarten':[0.7497,0.4567,0.47],'linea9':[0.31,0.5,1],'vernis':[0.31,0.5,1],'chaesi_karte':[0.31,0.5,1],'aurin':[0.66,0.46,0.95],'velin':[0.725,0.55,0.85],'bunstube':[0.36,0.5,1],'bubblecut':[0.31,0.5,1],'kardelen':[0.4,0.5,1],'narhof':[0.4,0.5,1],'sonnenberg':[0.31,0.5,1],'kumo':[0.633,0.51,0.58]};
function crop(src) {
  var m = /([\w-]+)\.jpg/.exec(src || ''), c = m && XCROP[m[1]]; if (!c) return '';
  var a = 1.6, s = c[2], W = a / s, H = 1 / s;
  var px = W > 1 ? Math.max(0, Math.min(1, (c[0] * W - 0.5) / (W - 1))) : 0.5, py = H > 1 ? Math.max(0, Math.min(1, (c[1] * H - 0.5) / (H - 1))) : 0.5;
  return 'background-size:' + (W * 100).toFixed(1) + '% ' + (H * 100).toFixed(1) + '%;background-position:' + (px * 100).toFixed(1) + '% ' + (py * 100).toFixed(1) + '%';
}
/* 21.12: gemalte Kugeln, eine pro Muster; ohne eigene Kugel bleibt der runde Ausschnitt */
var XKUGEL = ' kalvaro uferlicht kiku lindengarten linea9 vernis chaesi_karte aurin velin bunstube bubblecut kardelen narhof sonnenberg kumo ';
function kugel(src) {
  var m = /([\w-]+)\.jpg/.exec(src || '');
  if (m && XKUGEL.indexOf(' ' + m[1] + ' ') > -1) return '<img class="xb-b" src="kugeln/' + m[1] + '.webp" width="248" height="312" alt="" decoding="async" fetchpriority="low" draggable="false" style="position:absolute;left:0;top:0;width:100%;height:100%">';
  return '<span class="xb-g" style="background-image:url(\'' + src + '\');' + crop(src) + '"></span><span class="xb-c"></span>';
}
/* ---------- Päckchen mit Deckel, Licht und Funken (21.12.2026) ---------- */
function paket(n) {
  var f = ['gruen', 'gelb', 'weiss'][n - 1];
  function im(t, c) { return '<img class="' + c + '" src="baum/' + f + '_' + t + '.webp" width="420" height="420" alt="" decoding="async" fetchpriority="low" draggable="false">'; }
  return '<span class="xk" aria-hidden="true"><i class="xk-boden"></i>' + im('box', 'xk-b') + '<i class="xk-kante"></i><i class="xk-in"></i><i class="xk-strahl"></i>' + im('deckel', 'xk-d') + '</span>';
}
function paketMagie(wrap, bx, boxes) {
  var cv = bx.querySelector('.xk-fx'), x = cv.getContext('2d'), inp = wrap.querySelector('.xg-name'), stage = wrap.querySelector('.xg-stage');
  var P = [], raf = 0, last = 0, W = 0, H = 0, oben = 0, sicht = false, dran = 0, zeit = 0, quellen = [], api = { auf: function () {} };
  if (RM) return api;
  /* Funken einmal vorzeichnen, danach nur noch kopieren */
  function funke(kern, rand, stern) {
    var c = document.createElement('canvas'), k = c.getContext('2d'); c.width = c.height = 48;
    var g = k.createRadialGradient(24, 24, 0, 24, 24, 22); g.addColorStop(0, rand); g.addColorStop(1, 'rgba(255,190,40,0)');
    k.globalAlpha = stern ? .5 : .75; k.fillStyle = g; k.fillRect(0, 0, 48, 48); k.globalAlpha = 1; k.fillStyle = kern; k.beginPath();
    if (stern) for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, r = i % 2 ? 4 : 21; k[i ? 'lineTo' : 'moveTo'](24 + Math.cos(a) * r, 24 + Math.sin(a) * r); }
    else k.arc(24, 24, 7, 0, 6.2832);
    k.fill(); return c;
  }
  var S = [funke('#F0A800', 'rgba(255,200,60,.9)', true), funke('#FFC81A', 'rgba(255,190,40,.8)', true), funke('#E89B00', 'rgba(255,200,60,.8)', false), funke('#FFE08A', 'rgba(240,165,0,.9)', false)];
  function mass() {
    var r = bx.getBoundingClientRect(), i = inp.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    oben = Math.max(0, Math.round(r.top - i.bottom - 3)); W = Math.round(r.width); H = Math.round(r.height) + oben;
    cv.style.top = -oben + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    quellen = [].map.call(boxes, function (b) { var k = b.querySelector('.xk'), q = k.getBoundingClientRect(); b.style.setProperty('--hoch', -Math.round(Math.min(q.height * .5, q.top - i.bottom - 6 + q.height * .02)) + 'px'); var st = (q.top - i.bottom - 3 + q.height * .568) / (q.height * .848); [['--s1', .75], ['--s2', 1], ['--s3', 1.1]].forEach(function (z) { b.style.setProperty(z[0], Math.max(.3, Math.min(z[1], st)).toFixed(3)); }); return { b: b, x: q.left - r.left + q.width / 2, y: q.top - r.top + oben + q.height * .5, w: q.width * .36, h: q.height }; });
  }
  function neu(q, stark) {
    var u = Math.random() * 2 - 1, v = (stark ? 150 + Math.random() * 190 : 34 + Math.random() * 40) * Math.min(1.1, q.h / 125);
    if (P.length < 150) P.push({ x: q.x + u * q.w, y: q.y - 2, vx: u * (stark ? 120 : 16) + (Math.random() - .5) * 14, vy: -v, t: 0, d: stark ? .8 + Math.random() * .9 : 1.1 + Math.random() * .9, r: (stark ? 5 : 4) + Math.random() * (stark ? 8 : 6), s: S[Math.random() * 4 | 0], w: Math.random() * 6, g: stark ? 210 : 6 });
  }
  function bild(n) {
    raf = 0; if (!sicht) return;
    var dt = Math.min(.05, (n - last) / 1000 || .016); last = n;
    quellen.forEach(function (q) { var k = q.b.classList, rate = k.contains('open') ? 0 : k.contains('hot') ? 20 : k.contains('an') ? 7 : 0; if (rate && Math.random() < rate * dt) neu(q, false); });
    x.clearRect(0, 0, W, H);
    for (var i = P.length - 1; i >= 0; i--) {
      var p = P[i]; p.t += dt; if (p.t >= p.d) { P.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += (p.vx + Math.sin(p.t * 4 + p.w) * 8) * dt; p.y += p.vy * dt;
      var a = Math.min(1, p.t * 8) * Math.min(1, (p.d - p.t) * 2.4) * Math.max(0, Math.min(1, (p.y - p.r) / 8, (p.x - p.r) / 8, (W - p.x - p.r) / 8)) * (.7 + .3 * Math.sin(p.t * 14 + p.w)), r = p.r;
      if (a > 0) { x.globalAlpha = a; x.drawImage(p.s, p.x - r, p.y - r, r * 2, r * 2); }
    }
    x.globalAlpha = 1;
    if (P.length || quellen.some(function (q) { return /\b(an|hot)\b/.test(q.b.className); })) los();
  }
  function los() { if (!raf && sicht) { raf = requestAnimationFrame(function (n) { if (n - last > 200) last = n - 16; bild(n); }); } }
  /* Ruhe: ein Päckchen nach dem anderen atmet kurz auf */
  function runde() {
    clearTimeout(zeit); if (!sicht || bx.classList.contains('done')) return;
    var b = boxes[dran % 3]; dran++; b.classList.add('an'); los();
    zeit = setTimeout(function () { b.classList.remove('an'); zeit = setTimeout(runde, 500); }, 2300);
  }
  function stopp() { clearTimeout(zeit); if (raf) cancelAnimationFrame(raf); raf = 0; P.length = 0; x.clearRect(0, 0, W, H); [].forEach.call(boxes, function (b) { b.classList.remove('an'); }); }
  function stand(an) { an = an && !document.hidden; if (an === sicht) return; sicht = an; wrap.classList.toggle('xk-ruht', !an); if (an) { mass(); runde(); } else stopp(); }
  var imBild = false; wrap.classList.add('xk-ruht');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { imBild = e[e.length - 1].isIntersecting; stand(imBild); }, { threshold: .15 }).observe(bx);
  document.addEventListener('visibilitychange', function () { stand(imBild); });
  addEventListener('resize', function () { if (sicht) mass(); });
  [].forEach.call(boxes, function (b) {
    function an() { if (!b.disabled) { mass(); b.classList.add('hot'); los(); } }
    function aus() { b.classList.remove('hot'); }
    b.addEventListener('pointerenter', an); b.addEventListener('pointerdown', an); b.addEventListener('focus', function () { if (b.matches(':focus-visible')) an(); });
    b.addEventListener('pointerleave', aus); b.addEventListener('pointercancel', aus); b.addEventListener('blur', aus);
  });
  api.auf = function (b, pz) {
    clearTimeout(zeit); mass(); [].forEach.call(boxes, function (o) { o.classList.remove('an', 'hot'); });
    var q = quellen.filter(function (z) { return z.b === b; })[0], s = stage.getBoundingClientRect(), r = b.getBoundingClientRect();
    pz.style.setProperty('--ox', Math.round(r.left - s.left + r.width / 2) + 'px'); pz.style.setProperty('--oy', Math.round(r.top - s.top + r.height * .45) + 'px');
    stage.classList.add('xgo'); setTimeout(function () { stage.classList.remove('xgo'); pz.classList.remove('pop'); }, 1500);
    if (!q) return;
    setTimeout(function () { for (var i = 0; i < 46; i++) neu(q, true); los(); }, 170);
    setTimeout(function () { for (var i = 0; i < 22; i++) neu(q, true); los(); }, 430);
  };
  return api;
}
/* Kugeln am Baum: gleiches Schwingen wie bisher (4 Grad, 2,2 s); geht die Maus weg, pendelt die Kugel vom jetzigen Winkel in 0,5 s ruhig aus */
function kugelSchwung(tr) {
  var S = [0, 4, 0, -4, 0].map(function (w) { return { transform: 'rotate(' + w + 'deg)' }; }).filter(function (x, i) { return i !== 2; }), O = [0, .25, .75, 1];
  S.forEach(function (x, i) { x.offset = O[i]; x.easing = 'ease-in-out'; });
  [].forEach.call(tr.querySelectorAll('.xball'), function (b) {
    var sw = b.querySelector('.xb-sw'), an = [], lauf = false; if (!sw || !sw.animate) return;
    function winkel() { var m = /matrix\(([^,]+),([^,]+)/.exec(getComputedStyle(sw).transform); return m ? Math.atan2(+m[2], +m[1]) * 180 / Math.PI : 0; }
    function weg() { an.forEach(function (a) { a.onfinish = null; a.cancel(); }); an = []; }
    function stand() {
      var soll = (matchMedia('(hover:hover)').matches && b.matches(':hover')) || b.matches(':focus-visible');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) soll = false;
      if (soll === lauf) return; lauf = soll;
      var w = winkel(); weg();
      if (soll) {
        if (Math.abs(w) < .05) { an = [sw.animate(S, { duration: 2200, iterations: Infinity })]; return; }
        var d = Math.max(200, 550 * (4 - w) / 4);
        an = [sw.animate([{ transform: 'rotate(' + w + 'deg)' }, { transform: 'rotate(4deg)' }], { duration: d, easing: 'ease-in-out', fill: 'forwards' }), sw.animate(S, { duration: 2200, delay: d, iterationStart: .25, iterations: Infinity })];
      } else if (Math.abs(w) >= .05) {
        var a = sw.animate([{ transform: 'rotate(' + w + 'deg)' }, { transform: 'rotate(0deg)' }], { duration: 500, easing: 'cubic-bezier(.3,0,.3,1)' }); an = [a]; a.onfinish = function () { an = []; };
      }
    }
    ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(function (e) { b.addEventListener(e, stand); });
  });
}
function treeAndGifts() {
  var sec = document.getElementById('muster'); if (!sec) return;
  var cards = [].slice.call(sec.querySelectorAll('a.mcard')); if (!cards.length) return;
  var items = cards.map(function (a) { var im = a.querySelector('img'), nm = a.querySelector('.mbody strong'); return { href: a.getAttribute('href'), name: nm ? nm.textContent : '', img: im ? im.getAttribute('src') : '' }; });
  var rowsY = [25.4, 40.4, 54.6, 68.6, 81.4], perRow = [1, 2, 3, 4, 5], balls = '', k = 0;
  for (var r = 0; r < rowsY.length && k < items.length; r++) {
    for (var j = 0; j < perRow[r] && k < items.length; j++, k++) {
      var it = items[k], xp = 50 + (j - (perRow[r] - 1) / 2) * 17;
      balls += '<a class="xball" href="' + it.href + '" target="_blank" rel="noopener" style="left:' + xp.toFixed(1) + '%;top:' + rowsY[r] + '%" aria-label="' + it.name.replace(/"/g, '&quot;') + '"><span class="xb-sw"><i class="xb-s"></i>' + kugel(it.img) + '</span><em class="xb-n">' + it.name + '</em></a>';
    }
  }
  var wrap = el('<div class="xtg' + (GIFT ? ' xtg-solo' : '') + '">' +
    (GIFT ? '' : '<div class="xtree-col"><p class="xhint" data-xt="tree_hint"></p><div class="xtree">' + treeSvg() + balls + '</div></div>') +
    '<div class="xgifts" id="geschenk"><h3 data-xt="g_h"></h3><p class="xg-l" data-xt="g_l"></p>' +
      '<label class="xg-f"><span data-xt="g_f"></span><input type="text" class="xg-name" maxlength="80" autocomplete="organization" data-xp="g_ph"></label>' +
      '<p class="xg-err" role="alert" hidden data-xt="g_err"></p>' +
      '<div class="xg-stage"><div class="xg-pick">' +
      '<div class="xboxes">' + [1, 2, 3].map(function (n) { return '<button type="button" class="xbox xbox-' + n + '" data-xl="g_box">' + paket(n) + '</button>'; }).join('') + '<canvas class="xk-fx" aria-hidden="true"></canvas></div><p class="xg-small"></p></div>' +
      '<div class="xprize" hidden aria-live="polite"><p class="xp-k"><span class="xp-k1" data-xt="p_k"></span><span class="xp-k2"><i aria-hidden="true">✓</i> <span data-xt="c_ok"></span></span></p><p class="xp-v"></p><p class="xp-d"></p>' +
        '<div class="xp-row"><span class="xp-code"><span data-xt="p_code"></span>: <b></b></span><span class="xp-for"><span data-xt="p_for"></span>: <b></b></span></div>' +
        '<label class="xg-f"><span data-xh="p_ref"></span><input type="text" class="xg-ref" maxlength="80" autocomplete="off"></label>' +
        '<p class="xp-until"><span data-xt="c_until"></span> <span data-xt="c_keep"></span></p>' +
        '<div class="xp-btns"><button type="button" class="btn xp-wa"><span class="xp-s1" data-xt="p_save"></span><span class="xp-s2" data-xt="c_copy"></span></button><a class="xp-mail" href="#" data-xt="p_mail"></a></div></div></div>' +
    '</div></div>');
  function small() { var sm = wrap.querySelector('.xg-small'); sm.innerHTML = ''; (t('small1') + ' ' + t('small2')).replace(/\. (?=[A-ZÄÖÜÉ])/g, '.\n').split('\n').forEach(function (x) { var sp = document.createElement('span'); sp.textContent = x; sm.appendChild(sp); }); }
  var mbox = sec.querySelector('.mbox'); (mbox ? mbox.parentNode : sec.querySelector('.wrap')).insertBefore(wrap, mbox ? mbox.nextSibling : null);
  applyT(wrap); kugelSchwung(wrap);

  var inp = wrap.querySelector('.xg-name'), err = wrap.querySelector('.xg-err'), bx = wrap.querySelector('.xboxes'),
      pz = wrap.querySelector('.xprize'), ref = wrap.querySelector('.xg-ref'), wa = wrap.querySelector('.xp-wa'), ml = wrap.querySelector('.xp-mail'), cur = null, boxes = bx.querySelectorAll('.xbox'), magie = paketMagie(wrap, bx, boxes);
  try { var saved = localStorage.getItem('jr-xmas-gift'); if (saved) inp.value = saved; } catch (e) {}
  var claimed = null; try { claimed = JSON.parse(localStorage.getItem('jr-xmas-claim') || 'null'); } catch (e) {}
  /* 21.12 V3: ein Geschenk pro Browser – das erste bleibt */
  var first = null; try { first = JSON.parse(localStorage.getItem('jr-xmas-first') || 'null'); } catch (e) {}
  function msg() {
    if (!cur) return '';
    var x = [t('m_gift') + ': ' + prizeName(cur.prize), t('m_code') + ': ' + cur.code, t('m_b') + ': ' + cur.name];
    if (ref.value.trim()) x.push(t('m_ref') + ': ' + ref.value.trim());
    return x.join('\n');
  }
  function links() {
    var m = msg();
    ml.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t('m_subj')) + '&body=' + encodeURIComponent(m);
  }
  function show() {
    if (!cur) return;
    pz.querySelector('.xp-v').textContent = prizeName(cur.prize);
    pz.querySelector('.xp-d').textContent = prizeDesc(cur.prize);
    pz.querySelector('.xp-code b').textContent = cur.code;
    pz.querySelector('.xp-for b').textContent = cur.name;
    links();
  }
  function reset() {
    cur = null; pz.hidden = true; pz.classList.remove('claimed'); claimed = null; try { localStorage.removeItem('jr-xmas-claim'); } catch (e) {} bx.classList.remove('done');
    [].forEach.call(boxes, function (b) { b.classList.remove('open'); b.disabled = false; });
  }
  [].forEach.call(boxes, function (b) {
    b.addEventListener('click', function () {
      if (cur) return;
      var name = inp.value.replace(/\s+/g, ' ').trim(), g = giftFor(name);
      if (!g) { err.hidden = false; inp.classList.add('bad'); inp.setAttribute('placeholder', t('g_err')); inp.focus(); return; }
      err.hidden = true; cur = { name: name, prize: g.prize, code: g.code };
      try { localStorage.setItem('jr-xmas-gift', name); localStorage.setItem('jr-xmas-first', JSON.stringify(cur)); } catch (e) {}
      inp.readOnly = true;
      b.classList.add('open'); bx.classList.add('done');
      [].forEach.call(boxes, function (o) { o.disabled = true; });
      magie.auf(b, pz); show(); pz.hidden = false; pz.classList.remove('pop'); void pz.offsetWidth; pz.classList.add('pop');
      track('xmas-gift-open', { prize: PRIZE_DE[g.prize], betrieb: name.slice(0, 80), code: g.code });
    });
  });
  inp.addEventListener('input', function () { err.hidden = true; inp.classList.remove('bad'); inp.setAttribute('placeholder', t('g_ph')); if (cur && !inp.readOnly && inp.value.replace(/\s+/g, ' ').trim() !== cur.name) reset(); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); boxes[0].click(); } });
  ref.addEventListener('input', links);
  function claim() {
    pz.classList.add('claimed'); ref.disabled = true;
    try { localStorage.setItem('jr-xmas-claim', JSON.stringify({ name: cur.name, prize: cur.prize, code: cur.code, ref: ref.value.trim() })); } catch (e) {}
  }
  wa.addEventListener('click', function () {
    if (!cur) return;
    if (!pz.classList.contains('claimed')) {
      claim(); track('xmas-gift-claim', { prize: PRIZE_DE[cur.prize], betrieb: cur.name.slice(0, 80), code: cur.code, ref: ref.value.trim().slice(0, 80) });
      return;
    }
    var s2 = wa.querySelector('.xp-s2'), done = function () { s2.textContent = t('c_copied'); wa.classList.add('copied'); setTimeout(function () { s2.textContent = t('c_copy'); wa.classList.remove('copied'); }, 1800); };
    /* «Kopiert» nur, wenn es geklappt hat; sonst bleibt der Code markiert */
    var selbst = function () {
      var s = window.getSelection(), r = document.createRange(), ok = false;
      r.selectNodeContents(pz.querySelector('.xp-code b')); s.removeAllRanges(); s.addRange(r);
      try { ok = document.execCommand('copy'); } catch (e) {}
      if (ok) { s.removeAllRanges(); done(); }
    };
    try { navigator.clipboard.writeText(cur.code + (ref.value.trim() ? '\n' + t('m_ref') + ': ' + ref.value.trim() : '')).then(done, selbst); } catch (e) { selbst(); }
    track('xmas-gift-copy', { code: cur.code });
  });
  /* bereits aktivierter Code: beim nächsten Besuch gleich anzeigen */
  if (claimed && claimed.code && claimed.name) {
    var g0 = giftFor(claimed.name);
    if (g0 && g0.code === claimed.code) {
      inp.value = claimed.name; cur = { name: claimed.name, prize: g0.prize, code: g0.code }; ref.value = claimed.ref || '';
      bx.classList.add('done'); [].forEach.call(boxes, function (o) { o.disabled = true; }); boxes[0].classList.add('open');
      show(); pz.hidden = false; pz.classList.add('claimed'); ref.disabled = true; inp.readOnly = true;
    }
  }
  if (!cur && first && first.code && first.name) {
    var g1 = giftFor(first.name);
    if (g1 && g1.code === first.code) {
      inp.value = first.name; cur = { name: first.name, prize: g1.prize, code: g1.code }; inp.readOnly = true;
      bx.classList.add('done'); [].forEach.call(boxes, function (o) { o.disabled = true; }); boxes[0].classList.add('open');
      show(); pz.hidden = false;
    }
  }
  ml.addEventListener('click', function () { if (cur) track('xmas-gift-send', { via: 'email', prize: PRIZE_DE[cur.prize], betrieb: cur.name.slice(0, 80), code: cur.code }); });
  small(); onLang.push(show); onLang.push(small);
  /* Platz für den größten Gewinn vorab reservieren, damit die Karte beim Klicken gleich groß bleibt */
  var stage = wrap.querySelector('.xg-stage');
  function fit() {
    var v = pz.querySelector('.xp-v'), d = pz.querySelector('.xp-d'), cb = pz.querySelector('.xp-code b'), fb = pz.querySelector('.xp-for b'),
        keep = [v.textContent, d.textContent, cb.textContent, fb.textContent], mx = 0;
    stage.style.minHeight = ''; pz.style.alignSelf = 'start';
    ['p5', 'p10', 'google', 'spezial'].forEach(function (p) {
      v.textContent = prizeName(p); d.textContent = prizeDesc(p); cb.textContent = 'XMAS-0000'; fb.textContent = 'Musterbetrieb Beispiel GmbH';
      var wasC = pz.classList.contains('claimed');
      pz.classList.remove('claimed'); mx = Math.max(mx, pz.offsetHeight);
      pz.classList.add('claimed'); mx = Math.max(mx, pz.offsetHeight);
      if (!wasC) pz.classList.remove('claimed');
    });
    v.textContent = keep[0]; d.textContent = keep[1]; cb.textContent = keep[2]; fb.textContent = keep[3];
    pz.style.alignSelf = ''; stage.style.minHeight = Math.max(mx, wrap.querySelector('.xg-pick').offsetHeight) + 'px';
  }
  fit(); onLang.push(fit); window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
}

/* ---------- 6. Adventskalender + Schneekugel ---------- */
function todayDay() {
  var q = null; try { q = new URLSearchParams(location.search).get('xmasday'); } catch (e) {}
  if (q && /^\d{1,2}$/.test(q)) return +q;
  /* Zürcher Datum, wie bei xmas-mode */
  var d = new Date(), m = d.getMonth() + 1, g = d.getDate();
  try { var c = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d).split('-'); if (c.length === 3) { m = +c[1]; g = +c[2]; } } catch (e) {}
  return m === 12 ? g : (m === 1 ? 99 : 0);
}
function advent() {
  var before = document.getElementById('preise'); if (!before || !document.getElementById('muster')) return;
  var order = [7, 15, 1, 22, 10, 18, 3, 12, 24, 5, 20, 9, 14, 2, 17, 11, 6, 23, 19, 4, 13, 21, 8, 16], today = todayDay();
  var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 6.1 6.6.7-5 4.4 1.5 6.6L12 16.8l-5.9 3.4 1.5-6.6-5-4.4 6.6-.7z"/></svg>';
  var doors = order.map(function (n) {
    var st = n === today ? 'today' : n < today ? 'past' : 'future';
    return '<button type="button" class="xdoor ' + st + '" data-d="' + n + '"><span class="xd-in">' + star + '</span><span class="xd-f">' + n + (st === 'today' ? '<small data-xt="a_today"></small>' : '') + '</span></button>';
  }).join('');
  var s = el('<section class="xadv" id="advent" aria-labelledby="' + (NY ? 'xsg-h' : 'xadv-h') + '"><div class="wrap"><div class="xadv-g">' +
    (NY ? '' : '<div class="xadv-cal"><div class="eyebrow-line"></div><h2 id="xadv-h" data-xt="a_h"></h2><p class="lead" data-xh="a_l"></p><div class="xdoors">' + doors + '</div></div>') +
    '<div class="xglobe-col"><h3 id="xsg-h" data-xt="sg_h"></h3><div class="xglobe-wrap"><div class="xglobe" role="button" tabindex="0" data-xl="sg_l">' + gassenKugel() + '</div>' + '<div class="xsk-fuss"><img src="schnee/globus_sockel.webp" width="620" height="219" alt="" loading="lazy" decoding="async" draggable="false"><svg viewBox="0 0 820 290" aria-hidden="true"><text x="410" y="164" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs">Webstudio Mirku</text></svg></div></div>' + (RM ? '' : '<p class="xg-hint" data-xt="sg_hint"></p>') + '</div>' +
    '<div class="xdoor-out" hidden aria-live="polite"></div>' +
    '</div></div></section>');
  before.parentNode.insertBefore(s, before);
  applyT(s);
  var out = s.querySelector('.xdoor-out'), shown = 0;
  /* Tipp unter den Türchen: Höhe wächst ruhig in 0,28 s, die Schneekugel rutscht mit */
  var tan = null;
  function ruhig(zeigen) {
    var war = !out.hidden, h0 = war ? out.offsetHeight : 0; if (tan) { tan.cancel(); tan = null; }
    zeigen(); if (!out.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var h1 = out.offsetHeight; if (h0 === h1) return;
    var c = getComputedStyle(out), a = { height: h0 + 'px' }, z = { height: h1 + 'px' };
    if (!war) ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth', 'marginTop'].forEach(function (k) { a[k] = '0px'; z[k] = c[k]; });
    a.boxSizing = z.boxSizing = 'border-box'; a.overflow = z.overflow = 'hidden';
    tan = out.animate([a, z], { duration: 280, easing: 'cubic-bezier(.4,0,.2,1)' }); tan.onfinish = function () { tan = null; };
  }
  function render() {
    if (!shown) return;
    var n = shown, d = dayName(n);
    out.classList.remove('split');
    if (n > today) { out.innerHTML = '<b>' + t('a_door') + ' ' + n + '</b>' + t('a_fut').replace('{d}', d.replace(' ', '\u00a0')); return; }
    /* heute und vergangene Türchen: Tipp zeigen (Юля 11.12) */
    out.innerHTML = '<b>' + d + '</b>' + T[L()].tips[n - 1].replace(/([.?!]) (?=[A-ZÄÖÜÉ<])/g, '$1 <br class="xtbr">');
    if (out.querySelector('.xtbr')) { var lh = parseFloat(getComputedStyle(out).lineHeight) || 26, b0 = out.querySelector('b');
      if (out.clientHeight - b0.offsetHeight - 30 > lh * 1.5) out.classList.add('split'); }
  }
  /* Seite über Mitternacht offen: Türchen nachstellen */
  function tagNeu() {
    var h = todayDay(); if (h === today || NY) return; today = h;
    [].forEach.call(s.querySelectorAll('.xdoor'), function (b) {
      var n = +b.getAttribute('data-d'); b.className = 'xdoor ' + (n === today ? 'today' : n < today ? 'past' : 'future');
      b.querySelector('.xd-f').innerHTML = n + (n === today ? '<small data-xt="a_today"></small>' : ''); applyT(b);
    });
    render();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tagNeu(); }); addEventListener('pageshow', tagNeu); addEventListener('focus', tagNeu);
  [].forEach.call(s.querySelectorAll('.xdoor'), function (b) {
    var n = +b.getAttribute('data-d');
    b.setAttribute('aria-label', t('a_door') + ' ' + n);
    b.addEventListener('click', function () {
      tagNeu(); if (n === today) b.classList.add('open');
      shown = n; ruhig(function () { out.hidden = false; render(); });
    });
  });
  onLang.push(function () { render(); [].forEach.call(s.querySelectorAll('.xdoor'), function (b) { b.setAttribute('aria-label', t('a_door') + ' ' + b.getAttribute('data-d')); }); });
  snowGlobe(s.querySelector('.xglobe'));
}
/* Schneekugel mit Gasse: fünf Läden, Schneesturm, Lichter gehen nacheinander an */
function gassenKugel() {
  function im(n, c, w) { return '<img class="' + c + '" src="schnee/' + n + '.webp" width="' + w + '" height="' + w + '" alt="" loading="lazy" decoding="async" draggable="false">'; }
  var l = ''; for (var i = 1; i < 6; i++) l += im('globus_hell', 'xsk-i xsk-l xsk-l' + i, 680);
  return '<span class="xsk" aria-hidden="true">' + im('globus_hinten', 'xsk-h', 660) + '<canvas class="xsk-c1"></canvas>' +
    '<span class="xsk-g">' + im('globus_dunkel', 'xsk-i', 680) + l + im('globus_hell', 'xsk-i xsk-l xsk-l6', 680) + '<svg viewBox="140 60 920 920"><text x="604" y="641" text-anchor="middle">J&amp;R</text></svg></span>' +
    im('globus_vorne', 'xsk-v', 720) + '<span class="xsk-nebel"></span><canvas class="xsk-c2"></canvas></span>' + im('globus_glanz', 'xsk-glas xsk-glanz', 690) + im('globus_rand', 'xsk-glas', 690);
}
function snowGlobe(g) {
  if (!g) return;
  var wrap = g.parentNode, k = [g.querySelector('.xsk-c1'), g.querySelector('.xsk-c2')], x = [k[0].getContext('2d'), k[1].getContext('2d')];
  var hin = g.querySelector('.xsk-h'), gas = g.querySelector('.xsk-g'), vor = g.querySelector('.xsk-v'), gla = g.querySelector('.xsk-glanz'), neb = g.querySelector('.xsk-nebel'), nz = 0, ny = 30, seit = 9, licht = [].slice.call(g.querySelectorAll('.xsk-l'));
  var S = 0, P = [], N = innerWidth < 901 ? 110 : 190, ruhig = 26, vis = false, raf = 0, last = 0, T = 0, hub = 0, H1 = 0, wach = 0, wi = 0, wv = 0, neig = 0, zieh = null, seite = 1, tm = [], mx = 0, my = 0, zx = 0, zy = 0;
  /* Koordinaten: Mitte 0/0, Radius 1; vorn = grössere Flocken vor den Häusern */
  function neu(p, oben) { var a = Math.random() * 6.2832, r = Math.sqrt(Math.random()) * 0.92; p.x = Math.cos(a) * r; p.y = oben ? -Math.sqrt(Math.max(0, 0.86 - p.x * p.x)) : Math.sin(a) * r; p.vx = 0; p.vy = 0.1; return p; }
  for (var i = 0; i < N; i++) P.push(neu({ v: i % 5 < 2 || i % 10 === 3 ? 1 : 0, n: i % 10 === 3, g: i % 8 === 0, r: 0.5 + Math.random(), ph: Math.random() * 6.28, f: 0.7 + Math.random() * 0.6, a: i < ruhig ? 1 : 0, an: i < ruhig, dauer: i < ruhig, hoch: 0.15 - Math.random() * 0.95, auf: 0.7 + Math.random() * 0.6, boden: 0.5 + Math.random() * 0.36 }));
  /* weiche Flocken als Vorlage: klein mit zartem Rand, gross und unscharf direkt am Glas, golden */
  function flocke(rgb, st) { var c = document.createElement('canvas'), n = c.width = c.height = 48, y = c.getContext('2d'), v = y.createRadialGradient(24, 24, 0, 24, 24, 24); st.forEach(function (s) { v.addColorStop(s[0], 'rgba(' + rgb + ',' + s[1] + ')'); }); y.fillStyle = v; y.fillRect(0, 0, n, n); return c; }
  var fein = flocke('255,255,255', [[0, 1], [0.45, 0.95], [1, 0]]), nah = flocke('255,255,255', [[0, 0.75], [0.35, 0.6], [0.7, 0.22], [1, 0]]), gold = flocke('255,216,115', [[0, 1], [0.45, 0.95], [1, 0]]);
  function size() { var s = g.clientWidth; if (!s || s === S) return; S = s; var d = Math.min(2, window.devicePixelRatio || 1); k.forEach(function (c, i) { c.width = c.height = Math.round(S * d); x[i].setTransform(d * S / 2, 0, 0, d * S / 2, d * S / 2, d * S / 2); }); paint(); }
  /* 22.12.2026 (Julia): nichts zittert. Die Kugel neigt sich langsam, schwingt einmal weich nach und steht; der Schnee hebt sich vom Boden und sinkt still.
     Ein neuer Druck setzt immer dort fort, wo Kugel und Flocken gerade sind */
  function step(dt) {
    T += dt; hub = Math.max(0, hub - dt); wach = Math.max(0, wach - dt); H1 += ((hub > 0 ? 1 : 0) - H1) * (1 - Math.exp(-dt * 2.2));
    for (var i = 0; i < N; i++) { var p = P[i]; if (p.a <= 0 && !p.an) continue;
      p.a = p.an ? Math.min(1, p.a + dt * 0.9) : p.a - dt * 0.8;
      var zug = H1 * Math.max(0, Math.min(1, (p.y - p.hoch) * 2.5));
      p.vx += (Math.sin(T * 0.9 + p.ph) * 0.16 + Math.sin(p.ph * 3) * 0.22 * H1) * dt; p.vy += (0.31 * p.f * (1 - H1) - 1.15 * p.auf * zug) * dt;
      var br = Math.exp(-1.7 * dt); p.vx *= br; p.vy *= br; p.x += p.vx * dt; p.y += p.vy * dt;
      var d = Math.sqrt(p.x * p.x + p.y * p.y); if (d > 0.95) { var nx = p.x / d, nyy = p.y / d, vn = p.vx * nx + p.vy * nyy; p.x = nx * 0.95; p.y = nyy * 0.95; if (vn > 0) { p.vx -= vn * nx; p.vy -= vn * nyy; } }
      if (p.an && p.y > p.boden && H1 < 0.25) p.an = false;
      if (!p.an && p.a <= 0) { p.a = 0; if (p.dauer) { neu(p, true); p.an = true; } }
    }
  }
  /* Neigung: weiche Feder, beim Ziehen folgt sie dem Finger gedämpft */
  function neige(dt) {
    neig = Math.max(0, neig - dt); var ziel = zieh === null ? (neig > 0 ? 3.6 * seite : 0) : zieh, o = zieh === null ? 2.7 : 5, z = zieh === null ? 0.42 : 1;
    if (!ziel && zieh === null && Math.abs(wi) < 0.015 && Math.abs(wv) < 0.03) { if (wi) { wi = wv = 0; wrap.style.transform = ''; } return; }
    /* der Zug setzt weich ein */
    zk += (ziel - zk) * (1 - Math.exp(-dt * 5)); wv += ((zk - wi) * o * o - 2 * z * o * wv) * dt; wi += wv * dt; wrap.style.transform = 'rotate(' + wi.toFixed(3) + 'deg)';
  }
  var zk = 0;
  function paint() {
    if (!S) return; var u = 2 / S;
    x.forEach(function (c) { c.clearRect(-1, -1, 2, 2); });
    for (var i = 0; i < N; i++) { var p = P[i]; if (p.a <= 0) continue; var c = x[p.v]; c.globalAlpha = Math.max(0, p.a) * (p.g ? 0.6 + 0.4 * Math.sin(T * 3 + p.ph) : p.n ? 0.8 : p.v ? 0.95 : 0.7); var q = u * (p.n ? 4.5 + p.r * 2.5 : p.v ? 1.1 + p.r * 1.2 : 0.8 + p.r * 0.8); c.drawImage(p.n ? nah : p.g ? gold : fein, p.x - q, p.y - q, 2 * q, 2 * q); }
  }
  function schieb() { function s(e, n) { e.style.transform = 'translate3d(' + (zx * n).toFixed(2) + 'px,' + (zy * n * 0.5).toFixed(2) + 'px,0)'; } s(hin, -3); s(gas, 1.5); s(vor, 4.5); s(gla, -6); }
  /* zarter Dunst steigt mit dem Schnee auf und vergeht langsam */
  function nebel(dt) { seit += dt; if (seit > 1.3 && !nz) return; if (nz < 0.01 && seit < 0.1) ny = 26; nz += ((seit < 1.3 ? 0.55 : 0) - nz) * (1 - Math.exp(-dt * (seit < 1.3 ? 1.8 : 1.1))); ny += -ny * (1 - Math.exp(-dt * 1.3)); if (seit > 1.3 && nz < 0.004) nz = 0; neb.style.opacity = nz.toFixed(3); neb.style.transform = 'translate3d(' + (Math.sin(T * 0.9) * 2).toFixed(2) + '%,' + ny.toFixed(2) + '%,0)'; }
  function loop(ts) {
    raf = 0; if (!vis) { last = 0; return; }
    var dt = last ? (ts - last) / 1000 : 0.016;
    /* in Ruhe genügt halbe Bildrate */
    if (wach || wi || dt > 0.03 || !last) { last = ts; dt = Math.min(0.05, dt); step(dt); neige(dt); paint(); nebel(dt); if (Math.abs(mx - zx) + Math.abs(my - zy) > 0.004) { zx += (mx - zx) * 0.16; zy += (my - zy) * 0.16; schieb(); } }
    raf = requestAnimationFrame(loop);
  }
  function an(on) { licht.forEach(function (l) { l.classList.toggle('aus', !on); }); }
  function schuetteln(kraft, still) {
    if (RM) return; tm.forEach(clearTimeout); tm = []; an(false);
    /* Zeiten in ms: Bäckerei, Barber, Café, Garage, Juwelier, zuletzt die Laterne */
    [2600, 3100, 3600, 4100, 4600, 5300].forEach(function (z, i) { tm.push(setTimeout(function () { licht[i].classList.remove('aus'); }, z)); });
    if (!hub && Math.abs(wi) < 0.3 && zieh === null) seite = -seite;
    hub = 1.5; wach = 9; seit = 0; if (!still) neig = 0.75 * kraft;
    P.forEach(function (p) { if (p.a <= 0) { p.x = (Math.random() * 2 - 1) * 0.72; p.y = 0.45 + Math.random() * 0.4 * (1 - p.x * p.x); p.vx = p.vy = 0; } p.an = true; });
  }
  /* Schütteln: waagrecht ziehen; senkrechtes Wischen scrollt die Seite (touch-action: pan-y) */
  var unten = false, x0 = 0, y0 = 0, lx = 0, weg = 0, ri = 0, zog = false;
  g.addEventListener('pointerdown', function (e) { if (RM || e.button) return; unten = true; zog = false; x0 = lx = e.clientX; y0 = e.clientY; weg = 0; ri = 0; });
  g.addEventListener('pointermove', function (e) {
    if (RM) return;
    if (e.pointerType === 'mouse') { var r = g.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; }
    if (!unten) return; var d = e.clientX - lx; lx = e.clientX; weg += Math.abs(d);
    if (!zog && Math.abs(e.clientX - x0) > 6) { zog = true; try { g.setPointerCapture(e.pointerId); } catch (_) {} }
    if (!zog) return;
    zieh = Math.max(-5, Math.min(5, (e.clientX - x0) * 0.06)); wach = 9;
    var s = d > 0 ? 1 : d < 0 ? -1 : 0; if (weg > 46 && s && s !== ri) { ri = s; schuetteln(1, true); }
  });
  function los(e) { if (!unten) return; unten = false; if (zog) { zieh = null; if (!ri) schuetteln(1, true); } else if (e.type === 'pointerup' && Math.abs(e.clientY - y0) < 10) schuetteln(1); }
  g.addEventListener('pointerup', los); g.addEventListener('pointercancel', function (e) { los(e); });
  g.addEventListener('pointerleave', function () { mx = my = 0; });
  g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); schuetteln(1); } });
  size(); if (window.ResizeObserver) new ResizeObserver(size).observe(g); else addEventListener('resize', size);
  if (RM || !window.IntersectionObserver) return;
  new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis && !raf) { last = 0; raf = requestAnimationFrame(loop); } }).observe(g);
  var io = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { io.disconnect(); setTimeout(function () { schuetteln(0.8); }, 500); } }, { threshold: 0.6 }); io.observe(g);
}

/* ---------- 7. Über uns: Kugel am Zweig statt Herz ---------- */
/* Über uns: Glaskugel am verschneiten Zweig, ein Druck zeichnet ein goldenes Herz */
function aboutOrnament() {
  var svg = document.querySelector('.usart'), w = document.querySelector('.usimg .usw'); if (!svg || !w || !svg.querySelector('.heart')) return;
  function im(n, c, b, h) { return '<img class="' + c + '" src="schnee/' + n + '.webp" width="' + b + '" height="' + h + '" alt="" loading="lazy" decoding="async" draggable="false">'; }
  var HERZ = 'M474 825C474 825 474 824 474 823C474 821 474 819 472 815C471 812 470 808 467 804C465 799 461 794 457 789C453 783 447 777 441 771C435 765 427 758 419 752C412 745 403 738 395 731C387 723 378 716 371 708C363 700 355 692 350 684C344 675 338 666 335 657C332 649 330 639 330 630C330 621 331 612 334 604C337 595 342 587 348 580C354 573 361 567 369 562C376 558 385 554 394 552C403 550 412 550 420 551C429 552 437 555 444 558C452 562 459 567 464 572C470 577 474 583 478 589C482 594 484 600 486 605C488 609 488 613 489 616C489 619 489 620 489 620C489 620 489 619 490 616C490 613 491 609 493 605C495 600 497 594 501 589C504 583 509 577 514 572C519 567 526 562 533 558C540 555 547 552 555 551C563 550 572 550 579 552C587 554 595 558 602 562C609 567 616 573 621 580C626 587 630 595 632 604C635 612 636 621 635 630C635 639 633 649 629 657C626 666 621 675 615 684C609 692 602 700 594 708C586 716 578 723 569 731C561 738 552 745 543 752C535 758 527 765 520 771C512 777 506 783 500 789C495 794 490 799 486 804C483 808 480 812 478 815C476 819 475 821 475 823C474 824 474 825 474 825';
  var o = el('<span class="xzk" aria-hidden="true"><span class="xzk-b"><i class="xzk-sch"></i>' + im('kugel', 'xzk-k', 330, 402) + '<span class="xzk-s">' + im('kugel_spiegel', 'xzk-r', 330, 402) + '</span>' +
    '<svg class="xzk-h" viewBox="0 0 820 1000"><defs><linearGradient id="xzkg" gradientUnits="userSpaceOnUse" x1="330" y1="540" x2="630" y2="800"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".3" stop-color="#F2CF70"/><stop offset=".65" stop-color="#C8922E"/><stop offset="1" stop-color="#8A5C14"/></linearGradient></defs>' +
    /* versetzte Züge derselben Linie: Schatten, Gold (wird je nach Richtung dicker oder dünner), Lichtkante */
    [['s', 5, 6], ['g', 0, 0], ['g', 4, -3], ['g', 7, -5], ['l', 0, -4]].map(function (q) { return '<path class="xzk-' + q[0] + 'z" transform="translate(' + q[1] + ' ' + q[2] + ')" pathLength="1" d="' + HERZ + '"/>'; }).join('') + '</svg></span>' + im('zweig', 'xzk-z', 760, 392) + '</span>');
  w.appendChild(o);
  var b = o.querySelector('.xzk-b'), r = o.querySelector('.xzk-r'), h = o.querySelector('.xzk-h'), p = [].slice.call(h.querySelectorAll('path')), laeuft = [], frost = 0;
  function herz() {
    /* 22.12.2026 (Julia): solange das Herz zu sehen ist, ist «Mehr über uns» gelb wie beim Überfahren */
    w.classList.add('xhz'); clearTimeout(herz.g); herz.g = setTimeout(function () { w.classList.remove('xhz'); }, RM || !h.animate ? 3000 : 4700);
    laeuft.forEach(function (a) { a.cancel(); }); laeuft = [];
    if (RM || !h.animate) { h.style.opacity = 1; clearTimeout(herz.t); herz.t = setTimeout(function () { h.style.opacity = ''; }, 3000); return; }
    laeuft = p.map(function (l) { return l.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }); }).concat([
      h.animate([{ opacity: 1 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], { duration: 4900 })]);
    if (b.animate) b.animate([0, 4, -3, 2, -1, 0].map(function (g) { return { transform: 'rotate(' + g + 'deg)' }; }), { duration: 1500, easing: 'ease-in-out', composite: 'add' });
  }
  b.addEventListener('click', herz);
  svg.addEventListener('click', function (e) { if (e.isTrusted && !(e.target.closest && e.target.closest('.wdot,.whit'))) herz(); });
  function rieseln() {
    var jetzt = Date.now(); if (RM || jetzt - frost < 2500 || !o.animate) return; frost = jetzt;
    for (var i = 0; i < 9; i++) (function (i) { var f = document.createElement('i'); f.className = 'xzk-f'; f.style.left = 22 + Math.random() * 46 + '%'; f.style.top = 6 + Math.random() * 12 + '%'; o.appendChild(f);
      f.animate([{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: 'translate(' + (Math.random() * 26 - 13) + 'px,' + (90 + Math.random() * 70) + 'px)', opacity: 0 }], { duration: 1500 + Math.random() * 900, delay: i * 70, easing: 'ease-in', fill: 'backwards' }).onfinish = function () { f.remove(); }; })(i);
  }
  if (!RM) {
    w.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') rieseln(); });
    w.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var q = b.getBoundingClientRect(), dx = Math.max(-1, Math.min(1, (e.clientX - q.left - q.width / 2) / 160)), dy = Math.max(-1, Math.min(1, (e.clientY - q.top - q.height * 0.6) / 160));
      b.style.rotate = (-dx * 3).toFixed(2) + 'deg'; r.style.transform = 'translate(' + (dx * 4.5).toFixed(2) + '%,' + (dy * 3).toFixed(2) + '%)'; });
    w.addEventListener('pointerleave', function () { b.style.rotate = ''; r.style.transform = ''; });
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { o.classList.toggle('lebt', e[e.length - 1].isIntersecting); }).observe(o);
  }
}

/* ---------- 8. Wunschzettel statt Formular ---------- */
function wishList() {
  var g = document.getElementById('gform'); if (!g || !g.querySelector('.gf-g')) return;
  g.classList.add('xwish');
  var top = el('<div class="xw-top"><p class="xw-k" data-xt="w_k"></p><h3 class="xw-h" data-xt="w_h"></h3><div class="xw-c">' +
    ['w1', 'w2', 'w3'].map(function (k) { return '<label><input type="checkbox" name="xw" value="' + k + '"><span data-xt="' + k + '"></span></label>'; }).join('') + '</div></div>');
  g.insertBefore(top, g.firstChild); applyT(top);
  var lab = el('<label class="xw-ref"><span data-xh="w_ref"></span><input name="xr" type="text" autocomplete="off" maxlength="80"></label>');
  g.querySelector('.gf-g').appendChild(lab); var w0 = document.createElement('div'); applyT(lab.parentNode || w0);
  document.addEventListener('submit', function (e) {
    if (e.target !== g) return;
    e.preventDefault(); e.stopPropagation();
    var d = g.elements, er = g.querySelector('.gf-err'), via = e.submitter && e.submitter.getAttribute('data-via') || 'mail';
    if (!d.b.value.trim()) { if (er) er.hidden = false; d.b.focus(); return; }
    if (er) er.hidden = true;
    var x = [t('wm_i'), ''], wants = [].filter.call(g.querySelectorAll('input[name="xw"]'), function (c) { return c.checked; }).map(function (c) { return t(c.value); });
    if (wants.length) x.push(t('wm_w') + ': ' + wants.join(', '));
    [['b', 'wm_b'], ['o', 'wm_o'], ['l', 'wm_l'], ['t', 'wm_t'], ['xr', 'wm_r']].forEach(function (p) { var f = d[p[0]]; var v = f && f.value.trim(); if (v) x.push(t(p[1]) + ': ' + v); });
    var m = x.join('\n');
    if (via === 'wa') window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
    else location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t('wm_s')) + '&body=' + encodeURIComponent(m);
  }, true);
}

/* ---------- 9. Lichterkette als Scroll-Anzeige ---------- */
function scrollLights() {
  var n = 14, h = '';
  for (var i = 0; i < n; i++) h += '<i style="top:' + (i / (n - 1) * 100).toFixed(2) + '%"></i>';
  var d = el('<div class="xsl" aria-hidden="true">' + h + '</div>'); document.body.appendChild(d);
  var bs = d.children, tk = false, lit = -1;
  function upd() {
    tk = false;
    var se = document.scrollingElement || H, max = se.scrollHeight - innerHeight, p = max > 0 ? (window.pageYOffset || se.scrollTop) / max : 1;
    var k = Math.round(Math.max(0, Math.min(1, p)) * n); if (k === lit) return; lit = k;
    for (var i = 0; i < n; i++) bs[i].classList.toggle('on', i < k);
  }
  addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd); addEventListener('load', upd); upd();
}

(GIFT ? [treeAndGifts] : [headerGarland, starEgg, heroSnow, snowCaps, treeAndGifts, advent, aboutOrnament, wishList, scrollLights]).forEach(function (f) {
  try { f(); } catch (e) { if (window.console) console.warn('xmas', f.name, e); }
});
})();
