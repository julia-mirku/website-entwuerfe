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
  star_l: 'Kleine Überraschung', star_h: 'Eine Sternschnuppe für Sie', star_p: NY ? 'Alles Gute im neuen Jahr<br>Julia & Robin' : 'Frohe Weihnachten <br class="xt-br">und alles Gute im neuen Jahr<br>Julia & Robin',
  tree_hint: 'Klicken Sie auf eine Kugel',
  g_h: 'Ein Geschenk für Ihren Betrieb', g_l: 'Namen eintragen und ein Päckchen öffnen',
  g_f: 'Für welchen Betrieb?', g_ph: 'Name des Betriebs', g_err: 'Bitte zuerst den Namen Ihres Betriebs eintragen.', g_box: 'Päckchen öffnen',
  p_k: 'Ihr Geschenk', p_code: 'Code', p_for: 'Betrieb', p_ref: 'Empfohlen von <i>(freiwillig)</i>',
  p_save: 'Geschenk sichern', p_mail: 'oder per E-Mail senden',
  c_ok: 'Code aktiviert', c_until: 'Gültig bis 31.01.2027. Nennen Sie den Code einfach, wenn Sie Ihre Website bestellen.', c_keep: 'Der Code bleibt auf dieser Seite für Sie gespeichert.', c_copy: 'Code kopieren', c_copied: 'Kopiert', c_other: 'Anderer Betrieb',
  pr_5: '5' + NB + '% Rabatt', pr_5d: 'auf Ihre Website',
  pr_10: '10' + NB + '% Rabatt', pr_10d: 'auf Ihre Website',
  pr_g: 'Google-Profil gratis', pr_gd: 'Wir richten Ihr Google-Profil ein, ohne Kosten.',
  pr_s: 'Spezial-Block gratis', pr_sd: 'Eine Animation, ein Rechner oder ein Baukasten für Ihre Website',
  small1: 'Gültig, wenn Sie den Code bis 31.01.2027 an uns senden. Ein Geschenk pro Betrieb. Der Code gilt nur für den angegebenen Betrieb.',
  small2: 'Mit Empfehlung zusätzlich 5' + NB + '%, zusammen max. 15' + NB + '%.',
  m_gift: 'Mein Geschenk', m_code: 'Code', m_b: 'Betrieb', m_ref: 'Empfohlen von', m_subj: 'Mein Weihnachtsgeschenk',
  a_h: 'Adventskalender', a_l: 'Jeden Tag ein Türchen mit einem kleinen Tipp für Ihren Betrieb.<br>Die Türchen der vergangenen Tage können Sie nachlesen.',
  a_today: 'Heute', a_door: 'Türchen', a_fut: 'Dieses Türchen öffnet sich am {d}.', a_past: 'Dieses Türchen war am {d} dran.',
  sg_h: 'Schneekugel', sg_l: 'Schneekugel: drücken oder ziehen', sg_hint: 'Drücken oder ziehen, dann schneit es.',
  w_k: 'Wunschzettel', w_h: 'Was wünschen Sie sich für Ihr Geschäft?', w1: 'Website', w2: 'Google-Profil', w3: 'Social Media',
  w_ref: 'Empfohlen von <i>(freiwillig)</i>',
  wm_i: 'Grüezi, hier ist mein Wunschzettel.', wm_w: 'Ich wünsche mir', wm_s: 'Wunschzettel', wm_b: 'Betrieb', wm_o: 'Ort', wm_l: 'Link', wm_t: 'Telefon oder WhatsApp', wm_r: 'Empfohlen von',
  tips: [
    'Tragen Sie Ihre Öffnungszeiten über die Feiertage jetzt bei Google ein. Dann steht niemand vor verschlossener Tür.',
    'Ein neues Foto pro Woche hält Ihr Google-Profil lebendig.',
    'Antworten Sie auf jede Bewertung, auch auf die ganz kurzen. Ein Danke genügt.',
    'Ihre Telefonnummer sollte auf dem Handy mit einem Tipp anrufbar sein.',
    'Schreiben Sie Ihre Preise auf die Website. Das spart Ihnen viele Anrufe.',
    'Heute ist Samichlaus. Ein kleines Dankeschön an Ihre Stammkunden kommt immer gut an.',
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
  star_l: 'A little surprise', star_h: 'A shooting star, just for you', star_p: NY ? 'All the best for the new year<br>Julia & Robin' : 'Merry Christmas <br class="xt-br">and all the best for the new year<br>Julia & Robin',
  tree_hint: 'Click on a bauble',
  g_h: 'A gift for your business', g_l: 'Enter your business name and open a present',
  g_f: 'Which business is it for?', g_ph: 'Name of your business', g_err: 'Please enter the name of your business first.', g_box: 'Open the present',
  p_k: 'Your gift', p_code: 'Code', p_for: 'Business', p_ref: 'Recommended by <i>(optional)</i>',
  p_save: 'Claim your gift', p_mail: 'or send it by email',
  c_ok: 'Code activated', c_until: 'Valid until 31 January 2027. Just mention the code when you order your website.', c_keep: 'The code stays saved on this page for you.', c_copy: 'Copy code', c_copied: 'Copied', c_other: 'Another business',
  pr_5: '5' + NB + '% off', pr_5d: 'your website',
  pr_10: '10' + NB + '% off', pr_10d: 'your website',
  pr_g: 'Free Google profile', pr_gd: 'We set up your Google profile at no cost.',
  pr_s: 'Free special block', pr_sd: 'An animation, a calculator or a builder for your website',
  small1: 'Valid if you send us the code by 31 January 2027. One gift per business. The code is only valid for the business named.',
  small2: 'With a referral, an extra 5' + NB + '%, up to 15' + NB + '% in total.',
  m_gift: 'My gift', m_code: 'Code', m_b: 'Business', m_ref: 'Recommended by', m_subj: 'My Christmas gift',
  a_h: 'Advent calendar', a_l: 'A door a day, each with a small tip for your business.<br>You can reread the doors of past days.',
  a_today: 'Today', a_door: 'Door', a_fut: 'This door opens on {d}.', a_past: 'This door was for {d}.',
  sg_h: 'Snow globe', sg_l: 'Snow globe: press or drag', sg_hint: 'Press or drag to make it snow.',
  w_k: 'Wish list', w_h: 'What would you like for your business?', w1: 'Website', w2: 'Google profile', w3: 'Social media',
  w_ref: 'Recommended by <i>(optional)</i>',
  wm_i: 'Hello, here is my wish list.', wm_w: 'I would like', wm_s: 'Wish list', wm_b: 'Business', wm_o: 'Town', wm_l: 'Link', wm_t: 'Phone or WhatsApp', wm_r: 'Recommended by',
  tips: [
    'Add your holiday opening hours to Google now. Then nobody turns up to a closed door.',
    'One new photo a week keeps your Google profile alive.',
    'Reply to every review, even the very short ones. A thank you is enough.',
    'On a phone, your number should be one tap away from a call.',
    'Put your prices on your website. It saves you a lot of phone calls.',
    'Today is St Nicholas Day. A small thank you to your regulars always goes down well.',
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
  star_l: 'Petite surprise', star_h: 'Une étoile filante pour vous', star_p: NY ? 'Tous nos vœux pour la nouvelle année<br>Julia & Robin' : 'Joyeux Noël<br>et tous nos vœux pour la nouvelle année<br>Julia & Robin',
  tree_hint: 'Cliquez sur une boule',
  g_h: 'Un cadeau pour votre entreprise', g_l: 'Indiquez le nom et ouvrez un paquet',
  g_f: 'Pour quelle entreprise ?', g_ph: 'Nom de l’entreprise', g_err: 'Veuillez d’abord indiquer le nom de votre entreprise.', g_box: 'Ouvrir le paquet',
  p_k: 'Votre cadeau', p_code: 'Code', p_for: 'Entreprise', p_ref: 'Recommandé par <i>(facultatif)</i>',
  p_save: 'Réserver mon cadeau', p_mail: 'ou l’envoyer par e‑mail',
  c_ok: 'Code activé', c_until: 'Valable jusqu’au 31.01.2027. Indiquez simplement le code lors de votre commande.', c_keep: 'Le code reste enregistré pour vous sur cette page.', c_copy: 'Copier le code', c_copied: 'Copié', c_other: 'Autre entreprise',
  pr_5: '5' + NB + '% de rabais', pr_5d: 'sur votre site web',
  pr_10: '10' + NB + '% de rabais', pr_10d: 'sur votre site web',
  pr_g: 'Profil Google offert', pr_gd: 'Nous configurons votre profil Google gratuitement.',
  pr_s: 'Bloc spécial offert', pr_sd: 'Une animation, un calculateur ou un configurateur pour votre site',
  small1: 'Valable si vous nous envoyez le code d’ici au 31.01.2027. Un cadeau par entreprise. Le code n’est valable que pour l’entreprise indiquée.',
  small2: 'Avec une recommandation, 5' + NB + '% de plus, au maximum 15' + NB + '%' + NB + 'au' + NB + 'total.',
  m_gift: 'Mon cadeau', m_code: 'Code', m_b: 'Entreprise', m_ref: 'Recommandé par', m_subj: 'Mon cadeau de Noël',
  a_h: 'Calendrier de l’Avent', a_l: 'Chaque jour une petite fenêtre avec un conseil pour votre entreprise.<br>Vous pouvez relire les fenêtres des jours passés.',
  a_today: 'Aujourd’hui', a_door: 'Fenêtre', a_fut: 'Cette fenêtre s’ouvre le {d}.', a_past: 'Cette fenêtre était celle du {d}.',
  sg_h: 'Boule à neige', sg_l: 'Boule à neige : appuyer ou glisser', sg_hint: 'Appuyez ou glissez pour faire neiger.',
  w_k: 'Liste de souhaits', w_h: 'Que souhaitez-vous pour votre entreprise ?', w1: 'Site web', w2: 'Profil Google', w3: 'Réseaux sociaux',
  w_ref: 'Recommandé par <i>(facultatif)</i>',
  wm_i: 'Bonjour, voici ma liste de souhaits.', wm_w: 'Je souhaite', wm_s: 'Liste de souhaits', wm_b: 'Entreprise', wm_o: 'Localité', wm_l: 'Lien', wm_t: 'Téléphone ou WhatsApp', wm_r: 'Recommandé par',
  tips: [
    'Indiquez dès maintenant vos horaires des fêtes sur Google. Ainsi, personne ne trouve porte close.',
    'Une nouvelle photo par semaine garde votre profil Google bien vivant.',
    'Répondez à chaque avis, même aux plus courts. Un merci suffit.',
    'Sur mobile, votre numéro doit pouvoir être appelé d’un seul geste.',
    'Affichez vos prix sur votre site. Cela vous évite bien des appels.',
    'C’est la Saint-Nicolas. Un petit merci à vos fidèles clients fait toujours plaisir.',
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
      var x = i * step + step / 2, cl = ['', 'xgb-w', 'xgb-g'][i % 3];
      s += '<g class="xgb ' + cl + '" style="--d:' + ((i * 0.53) % 2.6).toFixed(2) + 's" transform="translate(' + x + ' 11.5)"><circle class="xgh" cx="0" cy="9" r="8.5"/><rect x="-2.2" y="-.5" width="4.4" height="3.6" rx=".8" fill="#0F3523"/><ellipse cx="0" cy="8.6" rx="4.1" ry="5.9"/></g>';
    }
    g.innerHTML = '<svg width="' + w + '" height="32" viewBox="0 0 ' + w + ' 32"><path d="' + d + '" fill="none" stroke="#0F3523" stroke-width="1.8"/>' + s + '</svg>';
  }
  draw(); var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(draw, 120); });
}

/* ---------- 2. Stern in der Kopfzeile (einmal) ---------- */
function starEgg() {
  var h = document.querySelector('header.top'), mk = h && h.querySelector('.brand-mark'); if (!mk) return;
  var b = el('<button type="button" class="xstar" data-xl="star_l"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 6.1 6.6.7-5 4.4 1.5 6.6L12 16.8l-5.9 3.4 1.5-6.6-5-4.4 6.6-.7z"/></svg></button>');
  applyT(b.parentNode || (function () { var d = document.createElement('div'); d.appendChild(b); return d; })());
  h.appendChild(b);
  function pos() { var hr = h.getBoundingClientRect(), r = mk.getBoundingClientRect(); b.style.left = (r.right - hr.left - 13) + 'px'; b.style.top = (r.top - hr.top - 10) + 'px'; }
  pos(); addEventListener('resize', pos); addEventListener('load', pos);
  b.addEventListener('click', function () {
    /* 22.12.2026: der Stern kommt nach dem Gruss wieder, früher nur einmal pro Browser */
    var r = b.getBoundingClientRect(); b.style.visibility = 'hidden';
    if (!RM) {
      var s = el('<div class="xshoot" aria-hidden="true"><i></i></div>');
      var dx = Math.min(innerWidth * 0.72, 760), dy = Math.min(innerHeight * 0.6, 460);
      s.style.left = r.left + 'px'; s.style.top = r.top + 'px';
      s.style.setProperty('--a', (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + 'deg');
      document.body.appendChild(s);
      requestAnimationFrame(function () { requestAnimationFrame(function () { s.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(200deg)'; s.style.opacity = '0'; }); });
      setTimeout(function () { s.remove(); }, 1500);
    }
    var m = el('<div class="xtoast" role="status"><b data-xt="star_h"></b><span data-xh="star_p"></span></div>');
    var wr = document.createElement('div'); wr.appendChild(m); applyT(wr); document.body.appendChild(m);
    setTimeout(function () { m.classList.add('out'); setTimeout(function () { m.remove(); b.style.visibility = ''; pos(); }, 500); }, RM ? 5000 : 4600);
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
    raf = 0; if (!vis || document.hidden) return;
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
  document.addEventListener('visibilitychange', start); start();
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
  function im(n, w, h, c) { return '<img class="' + c + '" src="baum/' + n + '.webp" width="' + w + '" height="' + h + '" alt="" decoding="async" draggable="false">'; }
  return '<div class="xt-w" aria-hidden="true"><i class="xt-boden"></i>' + im('tanne', 960, 1200, 'xt-i') +
    [1, 2, 3, 4].map(function (n) { return im('licht' + n, 960, 1200, 'xt-i xt-l xt-l' + n); }).join('') +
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
  if (m && XKUGEL.indexOf(' ' + m[1] + ' ') > -1) return '<img class="xb-b" src="kugeln/' + m[1] + '.webp" width="248" height="312" alt="" draggable="false" style="position:absolute;left:0;top:0;width:100%;height:100%">';
  return '<span class="xb-g" style="background-image:url(\'' + src + '\');' + crop(src) + '"></span><span class="xb-c"></span>';
}
/* ---------- Päckchen mit Deckel, Licht und Funken (21.12.2026) ---------- */
function paket(n) {
  var f = ['gruen', 'gelb', 'weiss'][n - 1];
  function im(t, c) { return '<img class="' + c + '" src="baum/' + f + '_' + t + '.webp" width="420" height="420" alt="" decoding="async" draggable="false">'; }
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
  applyT(wrap);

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
    try { navigator.clipboard.writeText(cur.code).then(done, function () { done(); }); } catch (e) { done(); }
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
  var d = new Date(); return d.getMonth() === 11 ? d.getDate() : (d.getMonth() === 0 ? 99 : 0);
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
    '<div class="xglobe-col"><h3 id="xsg-h" data-xt="sg_h"></h3><div class="xglobe-wrap"><div class="xglobe" role="button" tabindex="0" data-xl="sg_l"><div class="xgl-mk">J<i>&amp;</i>R</div><canvas></canvas><div class="xgl-gl"></div></div><div class="xglobe-base">Webstudio Mirku</div></div>' + (RM ? '' : '<p class="xg-hint" data-xt="sg_hint"></p>') + '</div>' +
    '<div class="xdoor-out" hidden aria-live="polite"></div>' +
    '</div></div></section>');
  before.parentNode.insertBefore(s, before);
  applyT(s);
  var out = s.querySelector('.xdoor-out'), shown = 0;
  function render() {
    if (!shown) return;
    var n = shown, d = dayName(n);
    out.classList.remove('split');
    if (n > today) { out.innerHTML = '<b>' + t('a_door') + ' ' + n + '</b>' + t('a_fut').replace('{d}', d); return; }
    /* heute und vergangene Türchen: Tipp zeigen (Юля 11.12) */
    out.innerHTML = '<b>' + d + '</b>' + T[L()].tips[n - 1].replace(/([.?!]) (?=[A-ZÄÖÜÉ<])/g, '$1 <br class="xtbr">');
    if (out.querySelector('.xtbr')) { var lh = parseFloat(getComputedStyle(out).lineHeight) || 26, b0 = out.querySelector('b');
      if (out.clientHeight - b0.offsetHeight - 30 > lh * 1.5) out.classList.add('split'); }
  }
  [].forEach.call(s.querySelectorAll('.xdoor'), function (b) {
    var n = +b.getAttribute('data-d');
    b.setAttribute('aria-label', t('a_door') + ' ' + n);
    b.addEventListener('click', function () {
      if (n === today) b.classList.add('open');
      shown = n; out.hidden = false; render();
    });
  });
  onLang.push(function () { render(); [].forEach.call(s.querySelectorAll('.xdoor'), function (b) { b.setAttribute('aria-label', t('a_door') + ' ' + b.getAttribute('data-d')); }); });
  snowGlobe(s.querySelector('.xglobe'));
}
function snowGlobe(g) {
  if (!g) return;
  var c = g.querySelector('canvas'), x = c.getContext('2d'), S = 0, R = 0, cx = 0, cy = 0, P = [], raf = 0, last = 0, N = 380, T = 0;
  function size() {
    var s = g.clientWidth; if (!s || s === S) return; var old = S; S = s;
    var dpr = Math.min(2, window.devicePixelRatio || 1); c.width = Math.round(S * dpr); c.height = Math.round(S * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = S / 2 - 3; cx = S / 2; cy = S / 2;
    if (!P.length) { for (var i = 0; i < N; i++) { var gold = Math.random() < 0.16; P.push({ x: cx + (Math.random() - 0.5) * R, y: cy + (Math.random() - 0.5) * R, vx: 0, vy: 0, r: gold ? 0.9 + Math.random() * 1.3 : 0.8 + Math.random() * 2.2, gold: gold, ph: Math.random() * 6.28, fs: 0.55 + Math.random() * 0.9, rest: false }); } settle(); }
    else if (old) { var k = S / old; P.forEach(function (p) { p.x *= k; p.y *= k; }); }
    paint();
  }
  function step(dt) {
    var moving = 0; T += dt;
    for (var i = 0; i < P.length; i++) {
      var p = P[i]; if (p.rest) continue;
      p.vy += 16 * (p.fs || 1) * dt; p.vx += Math.sin(T * 1.3 + p.ph) * 7 * dt; var dr = Math.exp(-2.1 * dt); p.vx *= dr; p.vy *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt;
      var dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy), lim = R - p.r - 1;
      if (d > lim) { p.x = cx + dx / d * lim; p.y = cy + dy / d * lim; var nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny; if (vn > 0) { p.vx -= vn * nx * 1.3; p.vy -= vn * ny * 1.3; } p.vx *= 0.9; p.vy *= 0.9;
        if (ny > 0.55 && p.vx * p.vx + p.vy * p.vy < 6) p.rest = true; }
      if (!p.rest) moving++;
    }
    return moving;
  }
  function settle() { for (var i = 0; i < 900; i++) if (!step(0.03)) break; P.forEach(function (p) { p.rest = true; p.vx = p.vy = 0; }); }
  function fir(px, by, h, col) { var w = h * 0.62; x.fillStyle = col; for (var k = 0; k < 3; k++) { var t = by - h * k * 0.27, ww = w * (1 - k * 0.24); x.beginPath(); x.moveTo(px - ww / 2, t); x.lineTo(px + ww / 2, t); x.lineTo(px, t - h * 0.46); x.closePath(); x.fill(); }
    x.fillStyle = '#fff'; x.globalAlpha = 0.9; x.beginPath(); x.moveTo(px - w * 0.12, by - h * 0.62); x.lineTo(px + w * 0.12, by - h * 0.62); x.lineTo(px, by - h * 0.8); x.closePath(); x.fill(); x.globalAlpha = 1;
    /* blinkende Lichter */
    var L = [[-0.30, 0.06], [0.05, 0.1], [0.28, 0.04], [-0.18, 0.32], [0.16, 0.3], [-0.04, 0.5], [0.1, 0.62]], rr = Math.max(1.2, h * 0.045);
    L.forEach(function (q, i) { var on = Math.sin(tw * 2.2 + i * 2.1 + px) > -0.2; x.fillStyle = i % 3 === 1 ? '#FFF3C4' : '#FFC81A'; x.globalAlpha = on ? 1 : 0.28;
      if (on) { x.shadowColor = 'rgba(255,200,26,.95)'; x.shadowBlur = rr * 3; }
      x.beginPath(); x.arc(px + q[0] * w, by - h * 0.05 - q[1] * h, rr, 0, 6.2832); x.fill(); x.shadowBlur = 0; });
    x.globalAlpha = 1; }
  function scene() {
    var u = S / 100;
    /* Nordlicht, ganz leise */
    [['63,163,111', 0], ['120,210,190', 2.1], ['255,216,77', 4.2]].forEach(function (c, i) {
      var sh = Math.sin(tw * 0.35 + c[1]), yb = (24 + i * 9 + sh * 4) * u;
      x.globalAlpha = 0.10 + 0.07 * (0.5 + 0.5 * Math.sin(tw * 0.5 + c[1] * 1.3));
      var gr = x.createLinearGradient(0, yb - 12 * u, 0, yb + 12 * u); gr.addColorStop(0, 'rgba(' + c[0] + ',0)'); gr.addColorStop(0.5, 'rgba(' + c[0] + ',1)'); gr.addColorStop(1, 'rgba(' + c[0] + ',0)');
      x.fillStyle = gr; x.beginPath(); x.moveTo(0, yb + 12 * u);
      for (var k = 0; k <= 10; k++) { var xx = k * 10 * u; x.lineTo(xx, yb - 8 * u + Math.sin(k * 0.8 + tw * 0.6 + c[1]) * 5 * u); }
      for (var k2 = 10; k2 >= 0; k2--) { var xx2 = k2 * 10 * u; x.lineTo(xx2, yb + 8 * u + Math.sin(k2 * 0.8 + tw * 0.6 + c[1] + 0.7) * 4 * u); }
      x.closePath(); x.fill(); });
    x.globalAlpha = 1;
    /* Sterne/Lichter im Hintergrund */
    x.fillStyle = '#FFC81A';
    [[24, 30], [74, 24], [82, 44], [18, 52], [62, 14]].forEach(function (s, i) { x.globalAlpha = 0.35 + 0.35 * Math.abs(Math.sin(tw + i * 1.7)); x.beginPath(); x.arc(s[0] * u, s[1] * u, 1.3 * u * 0.9, 0, 6.2832); x.fill(); });
    x.globalAlpha = 1;
    /* Tannen links und rechts */
    fir(22 * u, 84 * u, 20 * u, '#2F7A55'); fir(31 * u, 86 * u, 14 * u, '#3E8F68');
    fir(84 * u, 85 * u, 16 * u, '#2F7A55');
    /* Häuschen mit Licht */
    var hx = 71 * u, hy = 83.5 * u, hw = 11 * u, hh = 7.5 * u;
    x.fillStyle = '#F4E6C8'; x.fillRect(hx - hw / 2, hy - hh, hw, hh);
    x.fillStyle = '#0F3523'; x.beginPath(); x.moveTo(hx - hw * 0.62, hy - hh); x.lineTo(hx + hw * 0.62, hy - hh); x.lineTo(hx, hy - hh - 4.5 * u); x.closePath(); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(hx - hw * 0.62, hy - hh); x.lineTo(hx + hw * 0.62, hy - hh); x.lineTo(hx + hw * 0.4, hy - hh - 1.6 * u); x.lineTo(hx - hw * 0.4, hy - hh - 1.6 * u); x.closePath(); x.fill();
    x.fillStyle = '#FFC81A'; x.shadowColor = 'rgba(255,200,26,.9)'; x.shadowBlur = 6 * u * 0.6; x.fillRect(hx - hw * 0.36, hy - hh * 0.7, 2.6 * u, 2.6 * u); x.shadowBlur = 0;
    /* Tür mit Kranz */
    x.fillStyle = '#7A4E2D'; x.fillRect(hx + hw * 0.08, hy - hh * 0.62, hw * 0.26, hh * 0.62);
    x.strokeStyle = '#2F7A55'; x.lineWidth = Math.max(1, 0.7 * u); x.beginPath(); x.arc(hx + hw * 0.21, hy - hh * 0.4, 0.9 * u, 0, 6.2832); x.stroke();
    x.fillStyle = '#E2483D'; x.beginPath(); x.arc(hx + hw * 0.21, hy - hh * 0.4 + 0.9 * u, 0.4 * u, 0, 6.2832); x.fill();
    /* Lichterkette unter dem Dach */
    for (var k = 0; k <= 6; k++) { var lx = hx - hw * 0.55 + k * hw * 1.1 / 6, ly = hy - hh + 0.9 * u + Math.sin(k / 6 * Math.PI) * 0.9 * u, on2 = Math.sin(tw * 2.6 + k * 1.3) > -0.1;
      x.fillStyle = k % 2 ? '#FFF3C4' : '#FFC81A'; x.globalAlpha = on2 ? 1 : 0.3; if (on2) { x.shadowColor = 'rgba(255,200,26,.95)'; x.shadowBlur = 3 * u * 0.6; }
      x.beginPath(); x.arc(lx, ly, Math.max(1, 0.55 * u), 0, 6.2832); x.fill(); x.shadowBlur = 0; }
    x.globalAlpha = 1;
    /* Schneehügel */
    x.fillStyle = '#EAF2EC'; x.beginPath(); x.ellipse(50 * u, 96 * u, 52 * u, 14 * u, 0, 0, 6.2832); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(40 * u, 98 * u, 40 * u, 11 * u, 0, 0, 6.2832); x.fill();
  }
  var tw = 0;
  function paint() {
    x.clearRect(0, 0, S, S); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 6.2832); x.clip(); scene();
    for (var i = 0; i < P.length; i++) { var p = P[i];
      if (p.gold) { x.fillStyle = '#FFD84D'; x.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(tw * 2 + p.ph)); }
      else { x.fillStyle = '#fff'; x.globalAlpha = 0.88; }
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fill(); }
    x.globalAlpha = 1; x.restore();
  }
  /* sanftes Funkeln, nur wenn sichtbar */
  var twRaf = 0, vis = false;
  var twLast = 0; function twinkle(ts) { twRaf = 0; if (!vis || RM) return; tw = ts / 600; if (!raf && ts - twLast > 60) { twLast = ts; paint(); } twRaf = requestAnimationFrame(twinkle); }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !twRaf && !RM) twRaf = requestAnimationFrame(twinkle); }).observe(g);
  function loop(ts) { raf = 0; var dt = last ? Math.min(0.04, (ts - last) / 1000) : 0.016; last = ts; var m = step(dt); paint(); if (m) raf = requestAnimationFrame(loop); }
  function go() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  function swirl(px, py, power) {
    if (RM) return;
    P.forEach(function (p) {
      var dx = p.x - cx, dy = p.y - cy, dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var near = px == null ? 1 : Math.max(0.35, 1 - Math.hypot(p.x - px, p.y - py) / (R * 1.6));
      p.rest = false;
      /* rassypchato: jede Flocke fliegt zu einem eigenen zufälligen Punkt im ganzen Glas */
      var a = Math.random() * 6.2832, rr = Math.sqrt(Math.random()) * R * 0.88, tx = cx + Math.cos(a) * rr, ty = cy - R * 0.12 + Math.sin(a) * rr * 0.85;
      var k = 2.1;
      p.vx = (tx - p.x) * k + (Math.random() - 0.5) * 30 + (-dy / dist) * 25;
      p.vy = (ty - p.y) * k - 10 + (Math.random() - 0.5) * 30 + (dx / dist) * 25;
    });
    go();
  }
  var down = false, lx = 0, ly = 0;
  function rel(e) { var r = g.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  g.addEventListener('pointerdown', function (e) { var p = rel(e); down = true; lx = p[0]; ly = p[1]; swirl(p[0], p[1], 1); });
  g.addEventListener('pointermove', function (e) {
    if (RM) return; var p = rel(e); if (!down && e.pointerType !== 'mouse') return;
    var dx = p[0] - lx, dy = p[1] - ly; lx = p[0]; ly = p[1]; if (!down) return;
    P.forEach(function (q) { var f = Math.max(0, 1 - Math.hypot(q.x - p[0], q.y - p[1]) / (R * 0.9)); if (f > 0) { q.rest = false; q.vx += dx * 9 * f; q.vy += dy * 9 * f - 20 * f; } }); go();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { g.addEventListener(ev, function () { down = false; }); });
  g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); swirl(null, null, 1.1); } });
  size(); if (window.ResizeObserver) new ResizeObserver(size).observe(g); else addEventListener('resize', size);
  if (!RM && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); setTimeout(function () { swirl(null, null, 0.8); }, 300); } }, { threshold: 0.6 });
    io.observe(g);
  }
}

/* ---------- 7. Über uns: Kugel am Zweig statt Herz ---------- */
function aboutOrnament() {
  var svg = document.querySelector('.usart'); if (!svg || !svg.querySelector('.heart')) return;
  var ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, 'g');
  g.setAttribute('class', 'xorn');
  g.innerHTML = '<path d="M96 124 C130 112 196 110 248 122" fill="none" stroke="#1E5E3F" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M112 118l-6-9M126 115l-4-10M142 113l-2-10M198 113l3-10M214 115l5-9M230 118l7-8M118 121l-8 5M136 117l-6 7M204 116l6 7M222 119l7 6" stroke="#2E8A5C" stroke-width="3.2" stroke-linecap="round"/>' +
    '<g class="xorn-b"><path d="M170 117v18" stroke="#1F2328" stroke-width="2.5"/>' +
    '<rect x="162" y="133" width="16" height="10" rx="2.5" fill="#E9A800" stroke="#1F2328" stroke-width="3"/>' +
    '<circle class="xorn-c" cx="170" cy="170" r="27" fill="#FFC81A" stroke="#1F2328" stroke-width="4"/>' +
    '<path d="M145 166q25 11 50 0" fill="none" stroke="#1E5E3F" stroke-width="3.5" stroke-linecap="round"/>' +
    '<ellipse cx="159" cy="157" rx="5.5" ry="8.5" fill="#fff" opacity=".7" transform="rotate(32 159 157)"/></g>';
  var cur = svg.querySelector('.cursor'); svg.insertBefore(g, cur || null);
  var heart = svg.querySelector('.heart'), ball = g.querySelector('.xorn-c'), bg = g.querySelector('.xorn-b');
  new MutationObserver(function () {
    var f = heart.style.fill; if (!f) return;
    ball.style.fill = f;
    bg.classList.remove('pop'); void bg.getBBox(); bg.classList.add('pop');
  }).observe(heart, { attributes: true, attributeFilter: ['style'] });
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
  for (var i = 0; i < n; i++) h += '<i class="' + (i % 3 === 1 ? 'w' : '') + '" style="top:' + (i / (n - 1) * 100).toFixed(2) + '%"></i>';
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
