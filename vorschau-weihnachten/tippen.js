/* tippen_v4: Listen und Bilder zucken beim Scrollen nicht mehr. Die Wirkung beginnt erst, wenn der Finger 0,16 s ruht oder ohne Bewegung losgelassen wurde. (wie v3 und v2, dazu: nach dem Tippen bleibt :hover nicht kleben, auch beim Samsung mit S Pen): Auf dem Handy wirkt eine Berührung wie das Überfahren mit der Maus. Scrollen löst nichts aus. */
(function(){
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window))return; /* auch Samsung mit S Pen und Tablets */
  var K='jr-beruehrt',F='jr-finger',H=document.documentElement,MIN=450,WEG=8,css='',alt=null,zeit=0,x0=0,y0=0,ab=null,warte=null,ziel=null,WARTEN=160;
  function still(s){var d=document.createElement('i').style;d.cssText=s.cssText;['transform','scale','translate','rotate','animation','letter-spacing'].forEach(function(p){d.removeProperty(p)});return d.cssText} /* Text und Knoepfe bleiben auf dem Handy an ihrem Platz */
  function regeln(liste){
    for(var i=0;i<liste.length;i++){var r=liste[i];
      if(r.selectorText){
        if(/:active/.test(r.selectorText)&&r.style)['transform','scale','translate','rotate'].forEach(function(p){r.style.removeProperty(p)});
        if(!/:hover|\.rj-nohover/.test(r.selectorText)||!r.style||!r.style.cssText)continue;
        var s=r.selectorText.split(/,(?![^(]*\))/).filter(function(t){return /:hover|\.rj-nohover/.test(t)}).map(function(t){return t.replace(/:hover|\.rj-nohover/g,'.'+K)}).join(',');
        css+=s.split(/,(?![^(]*\))/).map(function(t){return t+'{'+(/::?(before|after)/.test(t)?r.style.cssText:still(r.style))+'}\n'}).join('');
        if(r.selectorText.indexOf(F)<0)try{r.selectorText=r.selectorText.replace(/:hover/g,':hover:where(html:not(.'+F+') *)')}catch(e){} /* gilt nur, solange kein Finger im Spiel ist */
      }else if(r.cssRules){
        var m=r.media&&r.media.mediaText;
        if(m&&/hover|pointer/.test(m)){ /* Maus-Block: nur die Breite weiter beachten */
          var b=(m.match(/\((?:min|max)-(?:width|height)[^)]*\)|\((?:width|height)\s*[<>][^)]*\)/g)||[]).join(' and ');
          if(b&&!matchMedia(b).matches)continue; if(/prefers-reduced-motion:\s*reduce/.test(m))continue;
          regeln(r.cssRules);
        }else if(m){var v=css;css='';regeln(r.cssRules);css=v+(css?'@media '+m+'{'+css+'}\n':'')}
        else regeln(r.cssRules);
      }
    }
  }
  function bauen(){css='';[].forEach.call(document.styleSheets,function(s){try{regeln(s.cssRules)}catch(e){}});
    var t=document.createElement('style');t.textContent=css;document.head.appendChild(t)}
  function weg(){clearTimeout(ab);clearTimeout(warte);ziel=null;if(alt){alt.forEach(function(e){e.classList.remove(K)});alt=null}}
  function an(e){if(e.touches.length>1)return weg();
    weg();H.classList.add(F);var p=e.touches[0];x0=p.clientX;y0=p.clientY;zeit=Date.now();ziel=e.target;warte=setTimeout(zeigen,WARTEN)}
  function zeigen(){clearTimeout(warte);if(alt||!ziel)return;for(var q=ziel;q&&q.nodeType===1&&q!==document.body;q=q.parentElement)if(q.scrollWidth>q.clientWidth+8&&/^(x|both|inline)/.test(getComputedStyle(q).scrollSnapType)){ziel=null;return} /* Karten in einer Leiste mit scroll-snap bekommen nichts, sonst springt sie zurueck (Holly 23.12) */zeit=Date.now();alt=[];
    for(var n=ziel;n&&n.nodeType===1&&n!==document.body;n=n.parentElement){n.classList.add(K);alt.push(n)}}
  function los(){zeigen();if(!alt)return;clearTimeout(ab);ab=setTimeout(weg,Math.max(120,MIN-(Date.now()-zeit)))}
  function start(){bauen();var o={passive:true,capture:true};
    addEventListener('touchstart',an,o);
    addEventListener('touchmove',function(e){var p=e.touches[0];if((alt||ziel)&&Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>WEG)weg()},o);
    addEventListener('touchend',los,o);addEventListener('touchcancel',weg,o);
    addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&Date.now()-zeit>1200)H.classList.remove(F)},o)} /* echte Maus: wieder wie am Computer */
  if(document.readyState==='complete')start();else addEventListener('load',start);
})();
/* Beruehren, zweiter Teil (Samsung, 23.12.): Text, Knoepfe und Karten antworten nur mit Farbe, nichts waechst oder wackelt. Bilder machen eine einzige ruhige Bewegung. Scrollen loest nichts aus. */
(function(){
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window))return;
  var st=document.createElement('style');st.textContent='*{-webkit-tap-highlight-color:transparent}.snav,.mgrid,.pcards,.pks{overflow-y:hidden!important}';document.head.appendChild(st); /* kein blaues Blitzen; seitliche Streifen halten das Hochwischen nicht fest */
  var L=[[".tsite .hv,.tsite .chips span,.tsite .avs span,.tsite .week span,.tsite .grid2 span,.tsite .tb,.bookbtn,.slot","farbe"],[".tnav","farbe"],[".usimg .usw","bild",1.08],[".lang button,.tca,.mctl button,.chatb,.wab,.chatx,.x,.back,.uback,.aip-x,.aip-mic,.cut04cp,.lx,.ncb","farbe"],[".btn,.pbtn,.gbtn,.ubar,.ugo,.xp-wa,.ichips button,.chatq button,.fgo,.j612b,.uwhy,.kib-a,.aid-b,.hb2","farbe"],[".snav a","farbe"],[".j80l,.cut04lnk,.j122al,.j122p0l,.hcall,.wlink,.foot a,footer a","farbe"],[".xdoor","farbe"],[".xt-star","bild",1.08],[".totop,.wrest,.j134cp,.xw-c label,.hz-now,.ww-chips li,.j78back,.ww-lnk,.wwk a","farbe"],[".ww-av img","bild",1.08],[".ww-stop","farbe"],[".kx-grid li,.kx-ben li,.kx-tel","farbe"],[".j122kc","farbe"],[".ww-addr,.ww-res,.ww-search,.ww-domain,.ww-rc,.ww-plate,.j72ab","farbe"],[".xbox","bild",1.08],[".xstar","bild",1.08],[".brand","farbe"],[".mcard","farbe"],[".trades .card","farbe"],[".sv","farbe"],[".wcard","farbe"],[".aid","farbe"],[".j122sx","farbe"],[".j122s","farbe"],[".kpc,.pkc,.pcard,.plan,.pked,#preise ul.pkn li","farbe"],[".faq-list details,.faq details,.area,.step,.rep","farbe"],[".uchips li,.hgrid li,.wlist li,.ways li,.finds .grid6 li,.steps ol > li,.fnotes li","farbe"],[".cinfo .trust","farbe"],[".sw-ico","bild",1.08],[".phone,.sw-phone","rand"],[".aim,.cm,.j122a,.j122q","farbe"],[".end","farbe"]],RUHIG=matchMedia('(prefers-reduced-motion:reduce)').matches||!Element.prototype.animate,lauf=[],bunt=[],uhr,x0,y0,ziel=null,warte=null,o={passive:true,capture:true};
  function ton(e){var c=(getComputedStyle(e).backgroundColor.match(/[\d.]+/g)||[0,0,0,0]).map(Number),r=c[0],g=c[1],b=c[2];
    if(c.length>3&&c[3]<.1)return'rgba(255,200,26,.38)';
    if(r>235&&g>225&&b>205)return'#FFE59A';           /* weiss und creme */
    if(r>235&&b<150)return'#FFE59A';                  /* gelber Knopf */
    if(r>225&&g>205)return'#FFD75A';                  /* hellgelb */
    var m=function(v){return Math.round(v+(255-v)*.26)};return'rgb('+m(r)+','+m(g)+','+m(b)+')'}
  function setz(e,p,v){bunt.push([e,p,e.style.getPropertyValue(p),e.style.getPropertyPriority(p)]);e.style.setProperty(p,v,'important')}
  function farblos(){clearTimeout(uhr);bunt.reverse().forEach(function(b){b[2]?b[0].style.setProperty(b[1],b[2],b[3]):b[0].style.removeProperty(b[1])});bunt=[]}
  function los(e,art,g){
    if(art==='farbe'){setz(e,'background-color',ton(e));uhr=setTimeout(farblos,520);return}
    if(art==='rand'){setz(e,'outline','4px solid #FFC81A');uhr=setTimeout(farblos,520);return}
    if(RUHIG)return;if(art==='innen')e=e.querySelector('img')||e;
    e.style.willChange='transform';var a=e.animate([{scale:1},{scale:g||1.05,offset:.45},{scale:1}],{duration:760,easing:'ease-in-out'});a.onfinish=a.oncancel=function(){e.style.willChange=''};lauf.push(a)}
  function halt(){farblos();lauf.forEach(function(a){if(a.playState==='running'){var t=a.effect.target,s=getComputedStyle(t).scale;a.cancel();t.animate([{scale:s==='none'?1:s},{scale:1}],{duration:160,easing:'ease-out'})}});lauf=[]}
  function zeig(){clearTimeout(warte);var z=ziel;ziel=null;if(!z)return;
    for(var n=z;n&&n.nodeType===1&&n!==document.body;n=n.parentElement)for(var i=0;i<L.length;i++)if(n.matches(L[i][0])){if(!n.disabled)los(n,L[i][1],L[i][2]);return}}
  function aus(){clearTimeout(warte);ziel=null;halt()}
  addEventListener('touchstart',function(e){aus();if(e.touches.length>1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;ziel=e.target;warte=setTimeout(zeig,160)},o);
  addEventListener('touchmove',function(e){var p=e.touches[0];if((ziel||lauf.length||bunt.length)&&Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>8)aus()},o);
  addEventListener('touchend',zeig,o);
  addEventListener('touchcancel',aus,o);
})();
/* Kugeln am Baum schwingen beim Antippen, Kugel am Zweig rieselt und neigt sich */
(function(){
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window)||!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var st=document.createElement('style');st.textContent='.xdoor.jr-beruehrt{opacity:1;box-shadow:0 0 0 2px var(--xy),0 0 18px 2px rgba(255,200,26,.6)}';document.head.appendChild(st);
  var x0,y0,laeuft=[],zk=null,o={passive:true,capture:true};
  function ruhe(){laeuft.forEach(function(a){if(a.playState==='running'){var s=a.effect.target,c=getComputedStyle(s),w=c.rotate==='none'?'0deg':c.rotate,g=c.scale==='none'?1:c.scale;a.cancel();s.animate([{rotate:w,scale:g},{rotate:'0deg',scale:1}],{duration:200,easing:'ease-out'})}});laeuft=[];
    if(zk){zk.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));zk=null}}
  var ziel=null,warte=null;function weg(){clearTimeout(warte);ziel=null;ruhe()}
  addEventListener('touchstart',function(e){weg();if(e.touches.length>1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;ziel=e.target;warte=setTimeout(zeig,160)},o);
  function zeig(){clearTimeout(warte);var z=ziel;ziel=null;if(!z)return;var b=z.closest('.xball'),s=b&&b.querySelector('.xb-sw');
    if(s){s.style.willChange='transform';var a=s.animate([{scale:1},{scale:1.14,offset:.45},{scale:1}],{duration:760,easing:'ease-in-out'});a.onfinish=a.oncancel=function(){s.style.willChange=''};laeuft.push(a)}
    var w=z.closest('.usimg .usw');if(w&&w.querySelector('.xzk')){zk=w;w.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:x0,clientY:y0}))}}
  addEventListener('touchmove',function(e){var p=e.touches[0];if(Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>8)weg()},o);
  addEventListener('touchcancel',weg,o);
  addEventListener('touchend',function(){zeig();if(zk){var w=zk;zk=null;w.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));setTimeout(function(){w.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}))},700)}},o);
})();
/* Samsung mit S Pen meldet «Maus vorhanden»: Branchen-Karten dort trotzdem sofort antippbar */
(function(){if(!(navigator.maxTouchPoints>0||'ontouchstart' in window))return;var s=document.createElement('style');s.textContent='html body #branchen .cards{pointer-events:auto!important}';document.head.appendChild(s)})();
/* Menue auf dem Handy: am rechten Rand steht immer ein angeschnittenes Wort, so sieht man, dass es weitergeht. «Website-Check» bleibt ganz sichtbar */
(function(){var n=document.querySelector('header .snav.na,header .cn');if(!n)return;
  function passt(){n.style.removeProperty('gap');n.style.removeProperty('column-gap');if(innerWidth>900||n.scrollWidth<=n.clientWidth+2)return;
    var A=[].slice.call(n.children),w=A.map(function(a){return a.offsetWidth}),l=parseFloat(getComputedStyle(n).paddingLeft)||0,k=A.findIndex(function(a){return a.textContent==='Website-Check'}),R=n.clientWidth,best=null,wert=9;
    for(var g=10;g<=30;g++){var x=l;for(var i=0;i<A.length;i++){if(i===k&&x+w[i]>R-14)break;var t=(R-x)/w[i];if(i>k&&t>.3&&t<.75&&Math.abs(t-.5)+Math.abs(g-14)/40<wert){wert=Math.abs(t-.5)+Math.abs(g-14)/40;best=g}x+=w[i]+g}}
    if(best){n.style.setProperty('gap',best+'px','important');n.style.setProperty('column-gap',best+'px','important')}}
  passt();addEventListener('load',passt);addEventListener('resize',passt);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(passt);
  new MutationObserver(function(){setTimeout(passt,60)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();
