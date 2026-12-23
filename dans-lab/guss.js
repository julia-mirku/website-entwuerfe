/* Der Guss: Milch waechst nur dort, wo der Strahl laeuft. Shader und Physik wie im ersten Stil der Seite. */
window.Guss=function(box,opt){
  var M={
   matcha:{e:[.5112,.5083,.4017,.3277],milch:[.955,.955,.945],dauer:6,fein:2,l:{l:-5.834,t:-15.277,w:110.907,h:101.527},p:[400,570,391,593,384,615,380,633,377,648,376,658,375,664,375,664,380,659,388,650,399,638,414,623,429,608,446,595,464,583,481,574,497,570,513,570,533,571,554,573,574,576,592,579,605,583,613,587,619,597,625,612,629,629,633,647,636,664,637,678,634,689,625,701,611,712,593,721,574,729,557,734,540,736,518,737,495,738,474,739,457,740,450,740,463,737,504,729,561,718,621,705,672,693,701,684,721,676,739,670,752,663,761,654,766,643,770,630,773,614,774,598,775,583,772,568,765,552,757,537,751,524,751,513,761,502,778,492,798,485,813,482,825,493,835,511,836,516,818,513,781,506,731,497,671,485,607,472,543,457,483,442,432,427,395,412,376,398,376,385,381,368,388,352,398,337,408,328,419,325,434,323,452,322,471,320,491,320,510,319,527,319,544,321,564,326,583,333,602,342,618,353,630,364,636,374,637,385,634,400,629,417,622,434,613,449,604,459,595,464,581,467,564,470,545,472,525,474,505,475,487,475,468,474,447,470,426,464,409,457,401,450,403,444,415,438,434,432,456,425,477,417,493,408,500,396,486,373,449,338,415,306,400,287,389,270,381,258,380,255,406,260,458,268,521,278,580,287,619,292,634,286,644,268,647,258,635,264,603,279,557,299,504,324,450,350,399,374,358,394,331,407,311,418,293,428,283,434,284,435,307,433,348,429,401,424,462,419,525,414,584,410,634,407,669,405,691,407,708,412,720,420],w:'Katze aus Milchschaum im Matcha'},
   kaffee:{e:[.504,.434,.416,.316],milch:[1.,.925,.80],dauer:5.4,fein:2,l:{l:-5.415,t:-10.351,w:110.599,h:101.245},p:[430,304,406,305,382,306,360,307,338,310,318,312,299,315,280,322,260,332,241,346,225,361,212,377,204,393,200,410,195,428,192,448,190,467,190,486,193,504,198,523,206,542,214,559,223,576,233,591,245,606,260,621,277,636,296,648,315,658,333,664,353,669,374,673,396,677,419,681,442,683,464,684,486,685,508,683,530,680,552,675,574,669,595,662,614,655,632,647,651,636,670,623,687,608,701,593,711,576,716,560,719,543,721,524,723,504,725,485,725,467,721,446,711,425,698,413,678,433,647,489,617,537,594,554,573,565,555,574,536,581,518,587,498,593,477,599,454,604,431,609,410,613,391,614,373,610,355,598,338,582,325,564,316,546,311,527,306,503,302,480,300,465,306,463,358,468,438,477,517,487,566,497,567,505,554,515,533,524,507,533,480,540,456,543,435,541,412,533,393,520,383,507,378,487,374,463,370,439,368,423,371,419,428,420,511,422,559,426,554,433,536,447,513,461,490,471,471,471,451,459,437,441,436,426,443,409,456,392,475,373,536,348,607,325,640,315,630,321,608,333,582,346,562,353,550,346,539,325,535,305,540,289,555,274,576,260,637,244,690,234,680,240,656,255,634,266,622,260,613,238,611,220,635,208,641,210,607,262,587,289,572,309,559,326,548,341,537,354,527,367,518,379,507,393,496,408,484,424,472,440,460,456,449,471,437,487,426,503,414,519,403,535,391,551,379,566,368,582,356,598,345,614],w:'Blatt aus Milchschaum im Kaffee'},
   schoko:{e:[.5067,.5218,.3946,.3051],milch:[.97,.965,.95],dauer:6,fein:2,l:{l:-9.934,t:-17.825,w:114.023,h:104.38},p:[727,565,699,566,675,569,659,574,653,580,654,592,657,612,661,633,666,644,677,647,696,650,719,651,741,652,757,651,773,643,790,631,804,616,814,600,820,584,820,569,818,552,815,535,811,518,806,506,797,495,782,484,763,474,743,467,724,464,706,464,687,465,668,466,648,467,629,468,610,470,592,472,574,477,557,484,540,492,523,500,506,507,488,513,470,517,451,520,432,523,413,526,394,528,376,530,357,530,338,526,318,518,300,510,287,507,278,515,270,535,264,557,258,574,252,580,246,574,240,560,235,541,229,521,223,502,217,486,208,470,201,455,202,443,213,431,230,420,251,411,272,407,290,406,308,407,328,409,347,411,366,414,384,417,402,421,421,426,439,431,457,436,479,440,503,444,522,449,533,455,525,467,495,491,450,523,397,560,344,597,297,631,264,658,253,675,259,685,272,693,291,700,314,706,336,711,357,716,375,721,393,725,411,728,430,731,449,735,467,738,486,741,505,745,524,749,543,753,562,756,580,759,598,760,615,750,634,719,654,673,673,617,691,557,707,501,720,453,729,421,733,409,735,409,736,409,737,409,732,408,679,400,608,388,573,377,581,369,600,361,624,353,648,346,663,338,666,330,657,320,640,308,619,298,598,291,582,291,570,299,558,312,546,328,532,341,512,348,466,338,427,326,428,326,429,326,431,326,421,325,351,320,336,319,337,319,338,319,340,319,365,298,409,261,414,258,416,258,417,258,417,258],w:'Seepferd aus Milchschaum in der Tasse'}};
  var cv=box.querySelector('canvas'),noch=opt.noch,ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=null,name=opt.start,lager={},wahl=0;
  function bild(src){if(lager[src])return lager[src];return lager[src]=new Promise(function(ok,nein){var n=0,pause=[1500,4000,10000];(function los(){var i=new Image();i.decoding='async';i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(function(){ok(i)},function(){ok(i)})};i.onerror=function(){if(n<3)setTimeout(los,pause[n++]);else{delete lager[src];nein(src)}};i.src='img/'+src+(n?'?r='+n:'')})()})}
  if(!ruhig)try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:true})}catch(e){}
  if(!gl)return null;
  var VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS=['#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
  'varying vec2 v;uniform sampler2D foto,leer,karte,feld;uniform vec4 schnitt,ell;uniform vec3 milch;uniform vec2 zeiger;uniform vec4 strahl;uniform float zeit,wellen,neige,lauf,dreh;',
  'float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}',
  'float rausch(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}',
  'float zeitig(vec2 p){vec2 e=vec2(.0032,.0034);return(texture2D(karte,p).g*2.+texture2D(karte,p+e).g+texture2D(karte,p-e).g+texture2D(karte,p+vec2(e.x,-e.y)).g+texture2D(karte,p-vec2(e.x,-e.y)).g+texture2D(karte,p+vec2(e.x*1.5,0.)).g+texture2D(karte,p-vec2(e.x*1.5,0.)).g)/8.;}',
  'void main(){',
  ' vec2 uv=v*schnitt.xy+schnitt.zw;vec2 fest=uv;',
  ' vec2 q=(uv-ell.xy)/ell.zw;float innen=1.-smoothstep(.86,1.02,length(q));',
  ' float mitte=1.-smoothstep(.15,.97,length(q));vec2 sw=vec2(-(uv.y-ell.y)*1.18,(uv.x-ell.x)*.85)*dreh*mitte+vec2(dreh*.05,0.)*mitte;',
  ' vec4 f=texture2D(feld,uv);float see=f.g;',
  /* Wellenringe vom Auftreffpunkt, perspektivisch gestaucht */
  ' vec2 dz=(uv-zeiger)*vec2(1.,1.28);float d=length(dz)+1e-4;',
  ' float ring=sin(d*120.-zeit*13.)*exp(-d*11.)*wellen;vec2 weg=dz/d*ring*.0055;',
  /* Milch schwimmt in ihre Form */
  ' vec2 st=vec2(rausch(uv*7.+vec2(zeit*.16,0.))-.5,rausch(uv*7.+vec2(5.2,-zeit*.13))-.5);',
  ' float r=max(f.r,smoothstep(0.,1.,(lauf-zeitig(uv+sw+st*.030)*1.25)/.085));',
  ' vec2 zug=st*.034*(1.-r)*(1.-r)+(zeiger-uv)*.10*(1.-r)*exp(-d*7.)*wellen;',
  ' vec2 ua=uv+sw+weg*innen,ub=uv+sw+(weg+zug)*innen;',
  ' vec3 K=texture2D(karte,ub).rgb;float bereich=texture2D(karte,ua).b;',
  ' vec3 cl=texture2D(leer,ua).rgb,cf=texture2D(foto,ub).rgb;',
  ' float th=1.-r;float a=smoothstep(th*1.12-.10,th*1.12+.06,K.r+.02);a=mix(a,1.,smoothstep(.88,1.,r));a*=smoothstep(.0,.05,r);',
  ' vec3 rand=mix(cl*.93,cl,smoothstep(0.,.6,abs(a-.35)*2.));',
  ' vec3 cp=texture2D(foto,ua).rgb;vec3 c=mix(mix(cp,rand,smoothstep(0.,.9,bereich)),cf,a*smoothstep(0.,.5,max(bereich,r*r)));',
  /* frischer Milchsee am Auftreffpunkt */
  ' float wab=see+(rausch(uv*16.+zeit*.5)-.5)*.16*smoothstep(.05,.4,see);',
  ' float s=smoothstep(.34,.52,wab);float saum=smoothstep(.16,.36,wab)*(1.-s);',
  ' c=mix(c,mix(c,milch,.42),saum*innen);',
  ' c=mix(c,milch*(.955+.045*smoothstep(.5,1.,wab))*(1.+ring*.025),s*innen);',
  ' c*=1.+ring*.07*innen*(1.-s*.7);',
  /* Strahl */
  ' float y0=strahl.x,y1=strahl.y;float h=min(uv.y/max(zeiger.y,.01),1.);',
  ' float mx=zeiger.x+neige*pow(1.-h,1.7)+(sin(uv.y*23.-zeit*17.)*.0017+sin(uv.y*57.-zeit*33.)*.0006)*(1.-h*.55);',
  ' float br=(mix(.0190,.0086,pow(max(h,0.),.5))*(1.+.13*sin(uv.y*31.-zeit*25.)*(1.-h*.4))+.007*smoothstep(.955,1.,h))*strahl.w;float x=(uv.x-mx)/br;',
  ' float im=(1.-smoothstep(.72,1.08,abs(x)))*(1.-smoothstep(-.020,.004,uv.y-zeiger.y-.007*sqrt(max(0.,1.-x*x))))*smoothstep(y0-.02,y0+.02,uv.y)*(1.-smoothstep(y1-.02,y1+.02,uv.y))*strahl.z;',
  ' vec3 sf=milch*(1.02-.27*pow(abs(x+.22),2.2));sf*=mix(.92,1.,max(h,0.));sf+=.10*exp(-pow((x+.34)/.20,2.));',
  ' float sch=exp(-pow((uv.x-zeiger.x-.006)/.022,2.)-pow((uv.y-zeiger.y-.004)/.012,2.))*strahl.z*step(zeiger.y-.02,y1);',
  ' vec2 sp=uv-zeiger;float lang=clamp(sp.x/.16,0.,1.);sch+=.8*strahl.z*step(zeiger.y-.02,y1)*step(0.,sp.x)*(1.-lang)*exp(-pow((sp.y-sp.x*.16)/(.007+.016*lang),2.))*innen;',
  ' c*=1.-vec3(.035,.055,.085)*sch*(1.-im);c=mix(c,sf,im);',
  ' gl_FragColor=vec4(clamp(c,0.,1.),1.)*max(1.-smoothstep(.90,.965,length(q)),im);}'].join('\n');
  var U={},NX=112,NY=103,N=NX*NY,R=new Float32Array(N),S=new Float32Array(N),S2=new Float32Array(N),bytes=new Uint8Array(N*4),tex={},prog,TN=['foto','leer','karte','feld'];
  function auf(){
    function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
    prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    TN.concat(['schnitt','ell','milch','zeiger','strahl','zeit','wellen','neige','lauf','dreh']).forEach(function(n){U[n]=gl.getUniformLocation(prog,n)});
    TN.forEach(function(n,i){tex[n]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[n]);
      [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1])});gl.uniform1i(U[n],i)});
  }
  try{auf()}catch(e){console.log(e);return null}
  function lade(n,i){gl.activeTexture(gl.TEXTURE0+TN.indexOf(n));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i)}
  var m=M[name],bereit=false,g=0,giesst=false,fertig=false,selbst=false,maus=false,px=.5,py=.5,zx=.5,zy=.5,kopfY=0,fussY=0,welle=0,pause=0,anim=0,letzt=0,uhr=0,sicht=true,warte=0,finger=null,schnitt=[1,1,0,0],oben=.1,tipp=false,lauf=0,dreh=0,dv=0,neig=.05,dick=1,tropf=0,sanft=1,zaeh=0,nach=0,ziel=false,stoss=0,von=null,hoch=0;
  function platz(){var l=m.l;box.style.left=l.l+'%';box.style.top=l.t+'%';box.style.width=l.w+'%';box.style.height=l.h+'%'}
  function mass(){var w=box.offsetWidth,h=box.offsetHeight,d=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
    var T=opt.tasse,ob=Math.max(0,Math.ceil(T.offsetTop-T.offsetHeight/2+box.offsetTop));cv.style.top=-ob+'px';cv.style.height=h+ob+'px';oben=ob/h+.03;
    cv.width=Math.round(w*d);cv.height=Math.round((h+ob)*d);gl.viewport(0,0,cv.width,cv.height);schnitt=[1,(h+ob)/h,0,-ob/h];weiter()}
  function leeren(){sanft=1;zaeh=nach=stoss=0;ziel=false;lauf=dreh=dv=0;neig=.05;dick=1;tropf=0;R.fill(0);S.fill(0);g=0;fertig=false;giesst=false;selbst=false;kopfY=fussY=0;noch.classList.remove('da')}
  function zu(ev){var r=box.getBoundingClientRect();return[(ev.clientX-r.left)/r.width,(ev.clientY-r.top)/r.height]}
  function pfad(t){var p=m.p,n=p.length/2-1,u=Math.max(0,Math.min(1,t))*n,i=Math.min(n-1,u|0),k=u-i,j=i*2;return[(p[j]+(p[j+2]-p[j])*k)/1000,(p[j+1]+(p[j+3]-p[j+1])*k)/1000]}
  function klemm(x,y,r){var e=m.e,a=(x-e[0])/e[2],b=(y-e[1])/e[3],l=Math.hypot(a,b);return l>r?[e[0]+a/l*r*e[2],e[1]+b/l*r*e[3]]:[x,y]}
  function drin(p){var e=m.e;return Math.hypot((p[0]-e[0])/e[2],(p[1]-e[1])/e[3])<1.04}
  function weg(k){return k*(1+oben)-oben}
  function schritt(dt){
    if(nach&&!giesst&&!fertig&&kopfY===0&&welle<=.1)beginn();
    sanft=Math.min(1,sanft+dt/.8);var wk=sanft*sanft*(3-2*sanft),still=!giesst&&!fertig;zaeh+=((still?1:0)-zaeh)*(1-Math.exp(-dt*7));
    if(giesst){
      if(selbst){var p=pfad(g);zx=p[0];zy=p[1]}
      var k=1-Math.exp(-dt*(selbst?15:16)*(.12+.88*wk)),vx=(zx-px)*k/Math.max(dt,.004);px+=(zx-px)*k;py+=(zy-py)*k;
      vx=Math.max(-1.2,Math.min(1.2,vx));neig+=(.05+vx*.075-neig)*(1-Math.exp(-dt*7));var voran=Math.max(0,dreh*(vx<0?-1:1)/.11);dv+=vx*dt*1.5*wk*(1-Math.min(1,voran*voran));
      kopfY=Math.min(1.2,kopfY+dt*4.6);
    }else if(kopfY>0){if(tropf===2)kopfY+=dt*3.4;fussY+=dt*(tropf===2?3.4:4.6);if(weg(fussY)>py+.02){kopfY=0;fussY=0;if(tropf===2){tropf=3;welle=.75;stoss=.16}else if(fertig&&!tropf){tropf=1;pause=.16}}}
    else if(tropf===1&&(pause-=dt)<=0){tropf=2;fussY=.02;kopfY=.065;dick=.95} /* der letzte Tropfen */
    if(still&&kopfY===0)neig+=(.05-neig)*(1-Math.exp(-dt*5));
    if(ziel&&fertig&&kopfY===0){var kz=1-Math.exp(-dt*12);px+=(zx-px)*kz;py+=(zy-py)*kz}
    if(stoss){var st=stoss*(1-Math.exp(-dt*9));dv+=st;stoss=stoss-st<.002?0:stoss-st}
    dv+=(-46*dreh-(3.1+10.4*zaeh)*dv)*dt;dreh+=dv*dt;if(Math.abs(dreh)>.11){dreh=dreh<0?-.11:.11;dv=0}
    if(giesst){var zd=g<.03?.55:g>.93?Math.max(.34,1-(g-.93)*9.4):g>m.fein?.74:1;dick+=(zd-dick)*(1-Math.exp(-dt*9))}
    var da=giesst&&weg(kopfY)>=py;welle+=((da?1:0)-welle)*(1-Math.exp(-dt*(da?6:still?4.5:2.1)));
    if(da)g+=dt/m.dauer*(selbst?.15+.85*wk:1);lauf=fertig?lauf+dt/m.dauer:g;
    if(g>=1&&giesst){fertig=true;giesst=false}
    var aus=Math.exp(-dt*(fertig?3.4:g>m.fein?4.6:2.9)),eng=g>m.fein?.00042:.0011,i=0,x,y,dx,dy,q,voll=fertig&&lauf>1.12;
    for(y=0;y<NY;y++)for(x=0;x<NX;x++,i++){
      dx=(x+.5)/NX-px;dy=((y+.5)/NY-py)*1.28;q=dx*dx+dy*dy;
      var r=R[i];if(da&&!selbst&&q<.05)r+=dt*1.25*Math.exp(-q/.0085);if(voll)r+=dt*2.2;R[i]=r>1?1:r;
      S[i]*=aus;if(da&&q<.03)S[i]=Math.min(1,S[i]+dt*(eng<.001?17:9)*Math.exp(-q/eng));
    }
    for(i=NX+1;i<N-NX-1;i++)S2[i]=S[i]*.6+(S[i-1]+S[i+1]+S[i-NX]+S[i+NX])*.1;var h=S;S=S2;S2=h;
    for(i=0;i<N;i++){var j=i*4;bytes[j]=R[i]*255+.5|0;bytes[j+1]=S[i]*255|0;bytes[j+3]=255}
  }
  function male(){
    gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NX,NY,0,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
    gl.uniform4fv(U.schnitt,schnitt);gl.uniform4fv(U.ell,m.e);gl.uniform3fv(U.milch,m.milch);gl.uniform2f(U.zeiger,px,py);gl.uniform4f(U.strahl,fussY>0?weg(fussY):-9,weg(kopfY),kopfY>0?1:0,dick);gl.uniform1f(U.lauf,lauf);gl.uniform1f(U.dreh,dreh);gl.uniform1f(U.zeit,uhr%200);gl.uniform1f(U.wellen,welle);gl.uniform1f(U.neige,neig);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  function ruht(){return !giesst&&!nach&&!stoss&&kopfY===0&&welle<.01&&Math.abs(dreh)<.0006&&Math.abs(dv)<.004&&(!fertig||R[0]>=1&&tropf!==1)}
  function start(auto){if(!bereit||fertig)return;clearTimeout(warte);if(giesst&&selbst!==!!auto)sanft=0;selbst=!!auto;if(!giesst){if(kopfY>0||welle>.1)nach=1;else beginn()}weiter()}
  function beginn(){nach=0;giesst=true;kopfY=fussY=0;if(g>0){sanft=0;dick=.5}if(selbst){var p=pfad(g);zx=p[0];zy=p[1]}px=zx;py=zy}
  function stop(){if(!giesst&&!nach)return;nach=0;giesst=false;clearTimeout(warte);if(!fertig)warte=setTimeout(function(){if(sicht)start(true)},1200);weiter()}
  function bildlauf(t){anim=0;if(!bereit||!sicht)return;var dt=Math.min(.04,(t-letzt)/1000||.016);letzt=t;uhr+=dt;schritt(dt);
    if(fertig){var min=1;for(var i=0;i<N;i+=37)if(R[i]<min)min=R[i];if(min>.97)noch.classList.add('da')}
    var ende=ruht();if(ende&&fertig){for(i=0;i<N;i++){bytes[i*4]=255;bytes[i*4+1]=0}welle=dreh=dv=0}
    male();if(!ende)anim=requestAnimationFrame(bildlauf)}
  function weiter(){if(!anim&&bereit&&sicht){letzt=performance.now();anim=requestAnimationFrame(bildlauf)}}
  var D3=['-leer.webp','.webp','-karte.png'];
  /* Getraenk wechseln: erst ausblenden, dann leere Tasse, dann neu giessen */
  var tot=false;
  function waehle(n,erst){var w=++wahl;clearTimeout(warte);name=n;giesst=false;nach=0;if(tot){noch.classList.remove('da');opt.voll(n);return}noch.classList.remove('da');
    var aus=new Promise(function(r){if(erst)return r();cv.style.transition='opacity .3s';cv.style.opacity=0;setTimeout(r,560)});
    Promise.all([bild('g-'+n+D3[0]),bild('g-'+n+D3[1]),bild('g-'+n+D3[2]),aus]).then(function(b){if(w!==wahl)return;m=M[n];platz();leeren();mass();cv.style.visibility='visible';lade('leer',b[0]);lade('foto',b[1]);lade('karte',b[2]);bereit=true;welle=0;schritt(0);male();cv.style.transition='none';cv.style.opacity=1;opt.leer(n);
      warte=setTimeout(function(){start(true)},erst?900:250)},function(){if(w===wahl)opt.voll(n)})}
  function nochmal(){var w=wahl;clearTimeout(warte);cv.style.transition='opacity .25s';cv.style.opacity=0;setTimeout(function(){if(w!==wahl)return;leeren();schritt(0);male();cv.style.transition='none';cv.style.opacity=1;warte=setTimeout(function(){start(true)},350)},260)}
  noch.addEventListener('click',function(e){e.stopPropagation();nochmal()});
  box.addEventListener('pointerdown',function(e){tipp=fertig&&drin(zu(e))});
  box.addEventListener('click',function(){if(!tipp||!fertig)return;tipp=false;maus=false;nochmal()});
  box.addEventListener('pointermove',function(e){var p=zu(e),d=drin(p);
    if(e.pointerType==='mouse'){box.style.cursor=d?fertig?'pointer':'crosshair':'';if(!d){if(maus){maus=false;stop()}return}
      var k=klemm(p[0],p[1],.8);zx=k[0];zy=k[1];
      if(fertig){if(bereit&&kopfY===0&&tropf!==1){ziel=true;welle=Math.min(.55,welle+.05);weiter()}return}
      if(!giesst||selbst)start(false);maus=true}
    else if(finger===e.pointerId){var ex=Math.abs(e.clientX-von.x),ey=Math.abs(e.clientY-von.y);if(!von.quer&&ex+ey>8){if(ey>=ex)return ab(e);von.quer=true}
      var f=klemm(p[0],p[1],.8);zx=f[0];zy=f[1];if(fertig)wellen(.05)}});
  box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&maus){maus=false;stop()}});
  box.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'||!bereit)return;var p=zu(e);if(!drin(p))return;clearTimeout(hoch);finger=e.pointerId;von={x:e.clientX,y:e.clientY,t:performance.now(),lief:giesst||nach,quer:false};var f=klemm(p[0],p[1],.8);zx=f[0];zy=f[1];if(fertig)wellen(.5);else start(false)});
  /* volle Tasse: die Oberfläche antwortet auf den Finger wie auf die Maus */
  function wellen(k){if(!bereit||kopfY!==0||tropf===1)return;ziel=true;welle=Math.min(.55,welle+k);if(k>.1)stoss=.14;weiter()}
  /* Wischen: die Milch giesst ruhig weiter, als wäre nichts gewesen */
  function ab(e){if(finger!==e.pointerId)return;finger=null;if(fertig)return;if(von.lief)start(true);else stop()}
  function los(e){if(finger!==e.pointerId)return;finger=null;clearTimeout(hoch);var w=wahl;hoch=setTimeout(function(){if(w===wahl&&finger===null&&!selbst)stop()},Math.max(0,700-(performance.now()-von.t)))}
  box.addEventListener('pointerup',los);box.addEventListener('pointercancel',ab);
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();tot=true;wahl++;clearTimeout(warte);bereit=giesst=false;cancelAnimationFrame(anim);anim=0;cv.style.transition='none';cv.style.opacity=0;cv.style.visibility='hidden';noch.classList.remove('da');opt.voll(name)});
  cv.addEventListener('webglcontextrestored',function(){tot=false;auf();waehle(name,true)});
  new ResizeObserver(mass).observe(box);
  new IntersectionObserver(function(e){sicht=e[e.length-1].isIntersecting;if(sicht){weiter();if(bereit&&!fertig&&!giesst){clearTimeout(warte);warte=setTimeout(function(){start(true)},700)}}},{threshold:.05}).observe(box);
  platz();waehle(name,true);
  setTimeout(function(){Object.keys(M).forEach(function(n){D3.forEach(function(x){bild('g-'+n+x).catch(function(){})})})},2500);
  return{waehle:waehle,stand:function(){return{g:g,fertig:fertig,giesst:giesst,name:name,laeuft:!!anim,dreh:dreh,x:px,y:py,kopf:kopfY,fuss:fussY,neig:neig,welle:welle,dick:dick,selbst:selbst}}};
};
