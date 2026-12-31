window.FARBE = {
  seite: { gelb: '#FFC81A', akz: '#FFC81A', hell: '#FFF3D0', leise: '#dfe6c9', grund: '#174a35', 'grund-o': '#1f5e43', 'grund-u': '#103626', tief: '#0d2a1e', feld: '#0f3526', linie: '#7fa58c', tinte: '#0d2419', wort: '#FFF3D0', kraft: '#1e5e3f', blass: '#ffe07a', papier: '#fff8df', papier2: '#FFF3D0', matt: '#4f5540' },
  szene: { blech: [1, .785, .10], heiss: [1, .895, .46], tief: [.30, .17, .05], falte: [.45, .28, .12], unten: [.74, .66, .46], halleU: [.015, .07, .05], halleO: [.20, .33, .24], horizont: [.55, .62, .42], gegenlicht: [.75, .95, .80], wandU: [.016, .088, .062], wandO: [.110, .360, .250], wandSchatten: [.32, .32, .32], widerschein: [.34, .24, .03], siegel: [.09, .30, .21], siegelSchatten: [.10, .055, 0], rueck: .0 }
};
(function (d) {
  var s = FARBE.seite, m = document.querySelector('meta[name=theme-color]');
  for (var k in s) d.style.setProperty('--' + k, s[k]); if (m) m.content = s.grund;
  d.style.setProperty('--pfeil', "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='" + encodeURIComponent(s.akz) + "' stroke-width='2.4'/%3E%3C/svg%3E\")");
})(document.documentElement);
