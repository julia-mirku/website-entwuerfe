(function(){
  var T={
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
  function L(){ var l=document.documentElement.lang||''; return /^en/i.test(l)?'en':(/^fr/i.test(l)?'fr':'de'); }
  var last=null;
  var MAP={cta:'reply',cta_order:'order',cta_order_s:'order',idea_btn:'idea'};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var key=a.getAttribute('data-t')||(a.querySelector('[data-t]')&&a.querySelector('[data-t]').getAttribute('data-t'));
    if(a.getAttribute('href')==='#kontakt'&&MAP[key]){ last=MAP[key]; return; }
    var h=a.getAttribute('href')||''; var mail=/^mailto:/i.test(h), wa=/wa\.me\//.test(h); if(!mail&&!wa) return;
    if(a.closest('#jerry-fenster')) return;
    var it=a.dataset.intent;
    if(!it){ if(/Frage/i.test(h)&&!/Anfrage/i.test(h)) it='ask'; else if(/Preis|Animation/i.test(h)) it='price'; else it=last||'general'; a.dataset.auto='1'; }
    if(a.dataset.auto) it=(/Frage/i.test(a.dataset.orig||h)&&!/Anfrage/i.test(a.dataset.orig||h))?'ask':(/Preis|Animation/i.test(a.dataset.orig||h)?'price':(last||'general'));
    if(!a.dataset.orig) a.dataset.orig=h;
    var t=T[L()][it]||T[L()].general;
    if(mail){ var addr=(a.dataset.orig.match(/^mailto:([^?]*)/i)||[])[1]||'';
      a.setAttribute('href','mailto:'+addr+'?subject='+encodeURIComponent(t.s)+'&body='+encodeURIComponent(t.b)); }
    else { var num=(a.dataset.orig.match(/wa\.me\/(\d+)/)||[])[1];
      a.setAttribute('href','https://wa.me/'+num+'?text='+encodeURIComponent(t.s+'\n\n'+t.b)); }
  },true);
})();
(function(){
var g=document.getElementById('gform');
  if(g){ var via='mail', M={"de": {"s": "Gratis-Entwurf", "i": "Grüezi, ich möchte einen Gratis-Entwurf.", "b": "Betrieb", "o": "Ort", "l": "Link", "t": "Telefon oder WhatsApp"}, "en": {"s": "Free draft", "i": "Hello, I would like a free draft.", "b": "Business", "o": "Town", "l": "Link", "t": "Phone or WhatsApp"}, "fr": {"s": "Maquette gratuite", "i": "Bonjour, je souhaite une maquette gratuite.", "b": "Entreprise", "o": "Localité", "l": "Lien", "t": "Téléphone ou WhatsApp"}};
    [].slice.call(g.querySelectorAll('button[data-via]')).forEach(function(b){b.addEventListener('click',function(){via=b.getAttribute('data-via');});});
    g.addEventListener('submit',function(e){ e.preventDefault(); var d=g.elements, er=g.querySelector('.gf-err');
      if(!d.b.value.trim()){ er.hidden=false; d.b.focus(); return; } er.hidden=true;
      var t=M[(document.documentElement.lang||'de').slice(0,2)]||M.de, x=[t.i,''];
      [['b',t.b],['o',t.o],['l',t.l],['t',t.t]].forEach(function(p){var v=d[p[0]].value.trim(); if(v) x.push(p[1]+': '+v);});
      var m=x.join('\n');
      if(via==='wa') window.open('https://wa.me/41774705928?text='+encodeURIComponent(m),'_blank','noopener');
      else location.href='mailto:info@webstudio-mirku.ch?subject='+encodeURIComponent(t.s)+'&body='+encodeURIComponent(m);
      via='mail'; });
    g.elements.b.addEventListener('input',function(){g.querySelector('.gf-err').hidden=true;}); }
})();
(function(){
  var el=document.querySelector('.hz .hz-now'); if(!el) return; var T={"de": ["Jetzt erreichbar", "Wir antworten ab 10 Uhr", "Wir antworten am Montag ab 10 Uhr", "Wir antworten am Montag, 4.\u00a0Januar, ab 10\u00a0Uhr"], "en": ["Available now", "We reply from 10 am", "We reply on Monday from 10 am", "We reply on Monday, 4\u00a0January, from 10\u00a0am"], "fr": ["Disponibles maintenant", "Nous répondons dès 10 h", "Nous répondons lundi dès 10 h", "Nous répondons lundi 4\u00a0janvier dès 10\u00a0h"]};
  function upd(){ var l=(document.documentElement.lang||'de').slice(0,2); if(!T[l]) l='de';
    var p={}; try{ new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',weekday:'short',hour:'numeric',hour12:false,day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value;}); }catch(e){ var d=new Date(); p.weekday=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]; p.hour=d.getHours(); p.year=d.getFullYear(); p.month=d.getMonth()+1; p.day=d.getDate(); }
    var wd=p.weekday, h=parseInt(p.hour,10)%24, work=['Mon','Tue','Wed','Thu','Fri'].indexOf(wd)>=0, dk=(+p.year)*1e6+(+p.month)*1e4+(+p.day)*100+h, ft=dk>=2026122420&&dk<2027010410, open=!ft&&work&&h>=10&&h<20;
    var t= open?T[l][0] : ft ? T[l][3] : ((wd==='Fri'&&h>=20)||wd==='Sat'||wd==='Sun' ? T[l][2] : T[l][1]);
    el.classList.toggle('off',!open); el.classList.toggle('ft',ft); el.querySelector('span').textContent=t; }
  upd(); setInterval(upd,60000); new MutationObserver(upd).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
(function(){var f=document.getElementById('anfrage'),H=document.documentElement,T={de:'Gratis-Entwurf anfragen',en:'Request a free draft',fr:'Demander une maquette gratuite'};if(!f)return;function s(){f.setAttribute('aria-label',T[(H.lang||'de').slice(0,2)]||T.de)}s();new MutationObserver(s).observe(H,{attributes:true,attributeFilter:['lang']})})();
(function(){
function marken(){var r=[];document.querySelectorAll('main h1,main h2,section,footer').forEach(function(e){if(e.closest('aside,[role=dialog],header.top,#xload'))return;var b=e.getBoundingClientRect();if(!b.height)return;if(e.tagName!=='SECTION'&&e.tagName!=='FOOTER'&&e.closest('.steps.pin,.swirl'))return;r.push([e,b.top+scrollY])});r.push([document.body,document.documentElement.scrollHeight]);return r}
document.addEventListener('click',function(ev){var k=ev.target.closest&&ev.target.closest('.lang button');if(!k||scrollY<40)return;var kopf=document.querySelector('header'),l=scrollY+Math.min(160,(kopf?kopf.offsetHeight:0)+30),M=marken(),a=null,b=null;M.forEach(function(m){if(m[1]<=l&&(!a||m[1]>=a[1]))a=m});M.forEach(function(m){if(m[1]>l&&(!b||m[1]<b[1]))b=m});if(!a){a=[document.body,0];b=b||M[0]}if(!b)return;var ia=M.indexOf(a),ib=M.indexOf(b),t=(l-a[1])/(b[1]-a[1]),d=l-scrollY,frei=false;
var fein=null;[.5,.3,.7].some(function(x){var n=document.elementFromPoint(innerWidth*x,Math.min(innerHeight-60,d+90));n=n&&n.closest('[data-t],li,p,h2,h3');if(n&&!n.closest('header,.steps.pin,.swirl,[role=dialog]')&&getComputedStyle(n).position!=='fixed'&&n.getAttribute('data-l')==null&&!n.closest('[data-l]')){fein=n;return true}});var fy=fein?fein.getBoundingClientRect().top:0;
function hin(){if(frei)return;var y;if(fein&&fein.getClientRects().length)y=scrollY+fein.getBoundingClientRect().top-fy;else{var N=marken();if(N.length!==M.length)return;var A=ia<0?0:N[ia][1],B=N[ib][1];y=A+(B-A)*t-d}if(Math.abs(y-scrollY)>1)scrollTo({top:y,behavior:'instant'})}
['wheel','touchmove','keydown'].forEach(function(e){addEventListener(e,function(){frei=true},{passive:true,once:true})});setTimeout(hin,0);requestAnimationFrame(function(){hin();requestAnimationFrame(hin)});setTimeout(hin,250);setTimeout(function(){hin();frei=true},700)},true);
function punkte(){document.querySelectorAll('footer .dot').forEach(function(p){p.classList.remove('zuletzt')});document.querySelectorAll('footer .dot').forEach(function(p){var n=p.nextElementSibling;if(n&&p.offsetHeight&&n.getBoundingClientRect().top>p.getBoundingClientRect().bottom-4)p.classList.add('zuletzt')})}
punkte();addEventListener('load',punkte);addEventListener('resize',punkte);document.fonts&&document.fonts.ready.then(punkte);new MutationObserver(function(){setTimeout(punkte,60)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();
