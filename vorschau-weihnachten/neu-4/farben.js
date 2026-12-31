window.FARBE = {
  seite: { gelb: '#F9C3CA', akz: '#F9C3CA', hell: '#FFF0EC', leise: '#efd2cf', grund: '#4d0e1b', 'grund-o': '#6c1626', 'grund-u': '#350811', tief: '#27050b', feld: '#3a0a14', linie: '#bd8088', tinte: '#36070f', wort: '#FFF0EC', kraft: '#8a162b', blass: '#ffdce0', papier: '#fff6f4', papier2: '#FFF0EC', matt: '#6b4548' },
  szene: { blech: [.985, .735, .765], heiss: [1, .87, .885], tief: [.50, .24, .27], falte: [.66, .38, .42], unten: [.86, .70, .70], halleU: [.10, .02, .03], halleO: [.42, .24, .24], horizont: [.70, .56, .52], gegenlicht: [1, .84, .84], wandU: [.135, .020, .038], wandO: [.440, .080, .130], wandSchatten: [.34, .30, .30], widerschein: [.30, .16, .16], siegel: [.29, .022, .055], siegelSchatten: [.22, .03, .05], rueck: .0 }
};
(function (d) {
  var s = FARBE.seite, m = document.querySelector('meta[name=theme-color]');
  for (var k in s) d.style.setProperty('--' + k, s[k]); if (m) m.content = s.grund;
  d.style.setProperty('--pfeil', "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='" + encodeURIComponent(s.akz) + "' stroke-width='2.4'/%3E%3C/svg%3E\")");
})(document.documentElement);
