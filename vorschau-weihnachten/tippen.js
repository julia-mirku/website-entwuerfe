/* tippen_v2: Auf dem Handy wirkt eine Berührung wie das Überfahren mit der Maus. Scrollen löst nichts aus. */
(function(){
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window))return; /* auch Samsung mit S Pen und Tablets */
  var K='jr-beruehrt',MIN=450,WEG=8,css='',alt=null,zeit=0,x0=0,y0=0,ab=null;
  function regeln(liste){
    for(var i=0;i<liste.length;i++){var r=liste[i];
      if(r.selectorText){
        if(!/:hover|\.rj-nohover/.test(r.selectorText)||!r.style||!r.style.cssText)continue;
        var s=r.selectorText.split(/,(?![^(]*\))/).filter(function(t){return /:hover|\.rj-nohover/.test(t)}).map(function(t){return t.replace(/:hover|\.rj-nohover/g,'.'+K)}).join(',');
        css+=s+'{'+r.style.cssText+'}\n';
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
  function weg(){clearTimeout(ab);if(alt){alt.forEach(function(e){e.classList.remove(K)});alt=null}}
  function an(e){if(e.touches.length>1)return weg();
    weg();var p=e.touches[0];x0=p.clientX;y0=p.clientY;zeit=Date.now();alt=[];
    for(var n=e.target;n&&n.nodeType===1&&n!==document.body;n=n.parentElement){n.classList.add(K);alt.push(n)}}
  function los(){if(!alt)return;clearTimeout(ab);ab=setTimeout(weg,Math.max(120,MIN-(Date.now()-zeit)))}
  function start(){bauen();var o={passive:true,capture:true};
    addEventListener('touchstart',an,o);
    addEventListener('touchmove',function(e){var p=e.touches[0];if(alt&&Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>WEG)weg()},o);
    addEventListener('touchend',los,o);addEventListener('touchcancel',weg,o)}
  if(document.readyState==='complete')start();else addEventListener('load',start);
})();
/* Beruehren, zweiter Teil: Karten, Bilder und Knoepfe werden kurz groesser oder wackeln. Scrollen bricht ab. */
(function(){
  if(navigator.maxTouchPoints>0||'ontouchstart' in window){var st=document.createElement('style');st.textContent='*{-webkit-tap-highlight-color:transparent}.snav,.mgrid,.pcards,.pks{overflow-y:hidden!important}';document.head.appendChild(st)} /* kein blaues Blitzen; seitliche Streifen halten das Hochwischen nicht fest */
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window)||!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var L=[[".tsite .hv,.tsite .chips span,.tsite .avs span,.tsite .week span,.tsite .grid2 span,.tsite .tb,.bookbtn,.slot","karte",1.06],[".tnav","karte",1.35],[".usimg .usw","wackel",1.05],[".lang button,.tca,.mctl button,.chatb,.wab,.chatx,.x,.back,.uback,.aip-x,.aip-mic,.cut04cp,.lx,.ncb","karte",1.12],[".btn,.pbtn,.gbtn,.ubar,.ugo,.xp-wa,.ichips button,.chatq button,.fgo,.j612b,.uwhy,.kib-a,.aid-b,.hb2","karte",1.06],[".snav a,.j80l,.cut04lnk,.j122al,.j122p0l,.hcall,.wlink,.foot a,footer a","karte",1.05],[".xdoor","wackel",1.1],[".xt-star","wackel",1.15],[".totop,.wrest,.j134cp,.xw-c label,.hz-now,.ww-chips li,.j78back,.ww-lnk,.wwk a","karte",1.06],[".ww-av img","karte",1.08],[".ww-stop","karte",1.02,".ww-ic",1.14],[".kx-grid li,.kx-ben li,.kx-tel","karte",1.03,".kxi",1.14],[".j122kc","karte",1.02,".kia-bot",1.14],[".ww-addr,.ww-res,.ww-search,.ww-domain,.ww-rc,.ww-plate,.j72ab","karte",1.02],[".xbox","wackel",1.08],[".xstar","wackel",1.2],[".brand","karte",1.05],[".mcard","karte",1.03],[".trades .card","karte",1.035],[".sv","karte",1.03,".svi",1.14],[".wcard","karte",1.03,".wi svg",1.18],[".aid","karte",1.02,".aid-ico",1.14],[".j122s","karte",1.03,".j122v",1.06],[".kpc,.pkc,.pcard,.plan,.pked,#preise ul.pkn li","karte",1.03],[".faq-list details,.faq details,.area,.step,.rep","karte",1.02],[".uchips li,.hgrid li,.wlist li,.ways li,.finds .grid6 li,.steps ol > li,.fnotes li","karte",1.03],[".cinfo .trust","karte",1.03],[".sw-ico","wackel",1.16],[".phone,.sw-phone","karte",1.03],[".aim,.cm,.j122a,.j122q","karte",1.03]],A={
    karte:function(g){return[{scale:1},{scale:g||1.03,offset:.25},{scale:g||1.03,offset:.65},{scale:1}]},
    wackel:function(g){g=g||1.06;return[{scale:1,rotate:'0deg'},{scale:g,rotate:'-3deg',offset:.2},{scale:g,rotate:'3deg',offset:.45},{scale:g,rotate:'-1.5deg',offset:.68},{scale:1,rotate:'0deg'}]}
  },lauf=[],x0,y0;
  function los(e,art,g){lauf.push(e.animate(A[art](g),{duration:680,easing:'ease-in-out'}))}
  function halt(){lauf.forEach(function(a){if(a.playState==='running'){var t=a.effect.target,s=getComputedStyle(t),v={scale:s.scale==='none'?1:s.scale,rotate:s.rotate==='none'?'0deg':s.rotate};a.cancel();t.animate([v,{scale:1,rotate:'0deg'}],{duration:140,easing:'ease-out'})}});lauf=[]}
  var o={passive:true,capture:true};
  addEventListener('touchstart',function(e){if(e.touches.length>1)return halt();halt();x0=e.touches[0].clientX;y0=e.touches[0].clientY;
    for(var n=e.target;n&&n.nodeType===1&&n!==document.body;n=n.parentElement)for(var i=0;i<L.length;i++)if(n.matches(L[i][0])){
      if(n.disabled)return;
      los(n,L[i][1],L[i][2]);if(L[i][3])[].forEach.call(n.querySelectorAll(L[i][3]),function(k){los(k,'wackel',L[i][4])});return}},o);
  addEventListener('touchmove',function(e){var p=e.touches[0];if(lauf.length&&Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>8)halt()},o);
  addEventListener('touchcancel',halt,o);
})();
/* Kugeln am Baum schwingen beim Antippen, Kugel am Zweig rieselt und neigt sich */
(function(){
  if(!(navigator.maxTouchPoints>0||'ontouchstart' in window)||!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var st=document.createElement('style');st.textContent='.xdoor.jr-beruehrt{opacity:1;box-shadow:0 0 0 2px var(--xy),0 0 18px 2px rgba(255,200,26,.6)}';document.head.appendChild(st);
  var x0,y0,laeuft=[],zk=null,o={passive:true,capture:true};
  function ruhe(){laeuft.forEach(function(a){if(a.playState==='running'){var s=a.effect.target,c=getComputedStyle(s),w=c.rotate==='none'?'0deg':c.rotate,g=c.scale==='none'?1:c.scale;a.cancel();s.animate([{rotate:w,scale:g},{rotate:'0deg',scale:1}],{duration:200,easing:'ease-out'})}});laeuft=[];
    if(zk){zk.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));zk=null}}
  addEventListener('touchstart',function(e){ruhe();if(e.touches.length>1)return;var p=e.touches[0],b=e.target.closest('.xball'),s=b&&b.querySelector('.xb-sw');x0=p.clientX;y0=p.clientY;
    if(s)laeuft.push(s.animate([{rotate:'0deg',scale:1},{rotate:'9deg',scale:1.16,offset:.12},{rotate:'-8deg',scale:1.16,offset:.32},{rotate:'6deg',scale:1.12,offset:.52},{rotate:'-3deg',scale:1.05,offset:.74},{rotate:'0deg',scale:1}],{duration:1500,easing:'ease-in-out'}));
    var w=e.target.closest('.usimg .usw');if(w&&w.querySelector('.xzk')){zk=w;w.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:x0,clientY:y0}))}},o);
  addEventListener('touchmove',function(e){var p=e.touches[0];if(Math.abs(p.clientX-x0)+Math.abs(p.clientY-y0)>8)ruhe()},o);
  addEventListener('touchcancel',ruhe,o);
  addEventListener('touchend',function(){if(zk){var w=zk;zk=null;w.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));setTimeout(function(){w.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}))},700)}},o);
})();
