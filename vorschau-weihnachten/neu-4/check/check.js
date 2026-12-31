(function(){
 var f=document.getElementById('formular'), via='mail', ok=f.querySelector('.ok');
 [].slice.call(f.querySelectorAll('button[data-via]')).forEach(function(b){ b.addEventListener('click',function(){via=b.getAttribute('data-via');}); });
 function check(inp){
  var bad=!inp.value.trim(), e=inp.parentNode.querySelector('.err');
  inp.setAttribute('aria-invalid',bad?'true':'false'); if(e) e.hidden=!bad; return !bad;
 }
 ['b','o'].forEach(function(n){ var i=f.elements[n];
  i.addEventListener('blur',function(){ if(i.getAttribute('aria-invalid')) check(i); });
  i.addEventListener('input',function(){ if(i.getAttribute('aria-invalid')==='true') check(i); });
 });
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var d=f.elements, a=check(d.b), b=check(d.o);
  if(!a){d.b.focus();return;} if(!b){d.o.focus();return;}
  var x=['Grüezi Julia und Robin, ich möchte den Gratis-Website-Check.','','Betrieb: '+d.b.value.trim(),'Ort: '+d.o.value.trim()];
  if(d.w.value.trim()) x.push('Website: '+d.w.value.trim());
  var m=x.join('\n');
  if(via==='wa') window.open('https://wa.me/41774705928?text='+encodeURIComponent(m),'_blank','noopener');
  else location.href='mailto:info@webstudio-mirku.ch?subject='+encodeURIComponent('Gratis-Website-Check: '+d.b.value.trim())+'&body='+encodeURIComponent(m);
  ok.classList.add('on'); via='mail';
 });
 var j=Date.now(); if(j>=Date.parse("2026-12-24T20:00:00+01:00")&&j<Date.parse("2027-01-04T10:00:00+01:00")) f.querySelector('.pause').hidden=false;
 var s=document.getElementById('sticky');
 if('IntersectionObserver' in window){
  var vis={}, io=new IntersectionObserver(function(es){
   es.forEach(function(e){vis[e.target.id||'h']=e.isIntersecting;});
   s.classList.toggle('hide', !!(vis.formular||vis.h||vis.ende));
  },{threshold:.15});
  io.observe(f); io.observe(document.getElementById('ende')); io.observe(document.querySelector('.einstieg h1'));
 }
})();
