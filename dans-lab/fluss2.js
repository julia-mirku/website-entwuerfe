/* Milch in Matcha: der Seitengrund ist das Getraenk selbst.
   1 Milchzeichnung aus Tropfen und Zuegen (wie echte Latte Art), 2 Stroemung, 3 Licht. */
window.Fluss=function(cv,opt){
var gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});if(!gl)return null;
var ri=gl.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(ri?ri.UNMASKED_RENDERER_WEBGL:gl.RENDERER))))return null;
if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var VS='#version 300 es\nin vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var K='#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 u;out vec4 o;';
var N='float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}';
var progs=[],da=false,lahm=0,mess=[],fein=1;
function prog(fs){var p=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,K+fs]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);gl.attachShader(p,s)});gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);progs.push(p);return{p:p,U:null}}
function orte(p){var U={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var q=gl.getActiveUniform(p,i).name;U[q]=gl.getUniformLocation(p,q)}return U}
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
function tex(w,h,i,f,t,flt,wrap,d){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,d||null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,flt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,flt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);var fb=gl.createFramebuffer();if(i!==gl.RGBA32F){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}return{t:x,f:fb,w:w,h:h}}
function hf(w,h){return tex(w,h,gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT,gl.LINEAR,gl.CLAMP_TO_EDGE)}
function weg(x){if(x){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}}
function lauf(P,ziel,u){gl.useProgram(P.p);if(!P.U)P.U=orte(P.p);var e=0;for(var k in u){var v=u[k],l=P.U[k];if(l===undefined)continue;if(v&&v.t){gl.activeTexture(gl.TEXTURE0+e);gl.bindTexture(gl.TEXTURE_2D,v.t);gl.uniform1i(l,e++)}else if(typeof v==='number'){gl.uniform1f(l,v)}else gl['uniform'+v.length+'fv'](l,v)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,ziel?ziel.f:null);gl.viewport(0,0,ziel?ziel.w:cv.width,ziel?ziel.h:cv.height);gl.drawArrays(gl.TRIANGLES,0,3)}

/* Zeichnung: rueckwaerts durch alle Tropfen und Zuege, Ergebnis = Abstand zur Milchkante in px */
var Pz=prog(N+'uniform sampler2D ops;uniform float n,nk,px,erste,naht,band;uniform vec2 G;float zei(vec2 p,int lo,int hi){'+
 'float f=1e4,s=-1.;for(int i=hi-1;i>=lo;i--){vec4 a=texelFetch(ops,ivec2(i,0),0),b=texelFetch(ops,ivec2(i,1),0);'+
 'if(a.w<1.5){vec2 q=p-a.xy;float d=length(q);if(d<a.z){f=min(f,a.z-d);s=a.w>.5?1.:-1.;break;}f=min(f,d-a.z);p=a.xy+q*sqrt(max(0.,1.-a.z*a.z/(d*d)));}'+
 'else{vec2 r=b.xy;vec2 q=p-a.xy;float l=dot(q,r),c=abs(dot(q,vec2(-r.y,r.x)));float L=b.w;float w=smoothstep(-a.z*1.5,a.z,l)*(1.-smoothstep(L*.75,L+a.z*2.,l));p-=r*b.z*exp(-c/a.z)*w;}}'+
 'return s*f;}float eins(vec2 p){vec2 p0=p;p+=(vec2(vn(p0/170.),vn(p0/170.+40.))-.5)*46.+(vec2(vn(p0/52.+9.),vn(p0/52.+70.))-.5)*7.;float ns=p.y-naht+(vn(vec2(p.x/150.,7.))-.5)*130.,g=ns<0.?zei(p,0,int(erste)):zei(p,int(erste),int(n)),fl=(abs(ns)-30.)*.8,fh=clamp(.5+.5*(fl-g)/26.,0.,1.);g=mix(fl,g,fh)-26.*fh*(1.-fh);vec2 pk=p0+(vec2(vn(p0/88.+3.),vn(p0/88.+50.))-.5)*46.;for(int i=0;i<int(nk);i++){vec4 b=texelFetch(ops,ivec2(i,2),0);float ec=min(b.w,b.z),r=min(ec*(ec<(G.x<800.?100.:190.)?.6:1.),G.x<800.?90.:215.);vec2 q=abs(pk-b.xy)-b.zw+r;float d=-(length(max(q,0.))+min(max(q.x,q.y),0.)-r);float hh=clamp(.5+.5*(d-g)/26.,0.,1.);g=mix(g,d,hh)+26.*hh*(1.-hh);}return clamp(g,-32.,32.);}void main(){float B=G.y*.25,m=8.;vec2 p=vec2(u.x*G.x,(1.-u.y)*(B+2.*m)-m);vec4 z=vec4(0);{int b=int(band);float r=0.;for(int i=0;i<4;i++)r+=eins(p+vec2(0,float(b)*B)+(vec2(i%2,i/2)-.5)*.6*px);z[b]=.5+r/256.;}o=z;}');
/* Schaum: feine Blaeschen und Korn, kachelbar */
var Ps=prog(N+'float w(vec2 p,float n,float r0){float m=0.;vec2 i=floor(p);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=mod(i+vec2(x,y),n);vec2 k=vec2(h1(c+3.1),h1(c+71.7));float r=r0*pow(h1(c+17.3),3.);float d=length(p-i-vec2(x,y)-k*.8-.1);m=max(m,smoothstep(r,r*.55,d)*step(.05,r));}return m;}'+
 'void main(){vec2 p=u;float a=w(p*42.,42.,.42),b=w(p*96.+5.,96.,.46),c=w(p*29.,29.,.30);float g=h1(floor(u*1024.))*.5+h1(floor(u*512.)+9.)*.5;o=vec4(max(a*.8,c),b,g,1.);}');
/* Stroemung */
var Pv=prog('uniform sampler2D V,Q;uniform vec2 G,sh,M,F;uniform float dt,R,D,dA;void main(){vec2 x=u*G;vec2 v=texture(V,u+sh/G).xy;v=texture(V,(x+sh-v*dt)/G).xy;v*=D;vec2 d=x-M;float e=exp(-dot(d,d)/(R*R));v+=F*e;'+
 'vec2 k=min(u,1.-u)*G;o=vec4(v*smoothstep(0.,30.,min(k.x,k.y)),0.,1.);}');
var Pdv=prog('uniform sampler2D V;void main(){vec2 t=1./vec2(textureSize(V,0));o=vec4(.5*(texture(V,u+vec2(t.x,0)).x-texture(V,u-vec2(t.x,0)).x+texture(V,u+vec2(0,t.y)).y-texture(V,u-vec2(0,t.y)).y));}');
var Pp=prog('uniform sampler2D Q,E;void main(){vec2 t=1./vec2(textureSize(Q,0));o=vec4((texture(Q,u+vec2(t.x,0)).x+texture(Q,u-vec2(t.x,0)).x+texture(Q,u+vec2(0,t.y)).x+texture(Q,u-vec2(0,t.y)).x-texture(E,u).x)*.25);}');
var Pg=prog('uniform sampler2D V,Q;void main(){vec2 t=1./vec2(textureSize(Q,0));vec2 v=texture(V,u).xy-.5*vec2(texture(Q,u+vec2(t.x,0)).x-texture(Q,u-vec2(t.x,0)).x,texture(Q,u+vec2(0,t.y)).x-texture(Q,u-vec2(0,t.y)).x);o=vec4(v,0.,1.);}');
/* Versatz der Zeichnung + frisch gegossene Milch */
var Pd=prog('uniform sampler2D V,A;uniform vec2 G,sh,T;uniform float dt,ruh,r0,r1,mf;void main(){vec2 x=u*G;vec2 q=x;float neu=0.;if(r1>0.){vec2 d=x-T;float l=dot(d,d),da=r1*r1-r0*r0;q=T+d*sqrt(max(0.,1.-da/max(l,1.)));float wk=atan(d.y,d.x);float rr=r1*(1.+.07*sin(wk*3.+T.x)+.05*sin(wk*5.+T.y));neu=smoothstep(rr,rr-7.,sqrt(l))*(1.05-.55*l/(rr*rr));}'+
 'vec2 v=texture(V,q/G).xy;vec2 y=q+sh-v*dt;vec4 s=texture(A,y/G);if(any(lessThan(y,vec2(0)))||any(greaterThan(y,G)))s=vec4(0);vec2 D=(s.xy+(y-sh-x))*ruh;o=vec4(D,max(s.z*mf,neu),1.);}');
/* Licht */
var Pl=prog(N+'uniform sampler2D Z,S,A;uniform vec2 G,H,maus,mitte;uniform vec3 tasse;uniform float T,t,welle,dunst;uniform vec3 a0,a1,a2,b0,b1,b2;'+
 'float feld(vec2 p){float B=H.y*.25,m=8.,b=clamp(floor(p.y/B),0.,3.);vec4 c=texture(Z,vec2(p.x/H.x,1.-(p.y-b*B+m)/(B+2.*m)));return ((b<1.?c.x:b<2.?c.y:b<3.?c.z:c.w)-.5)*64.;}'+
 'float hoehe(float s){return smoothstep(-3.,12.,s);}'+
 'void main(){vec2 x=u*G;vec4 d=texture(A,u);vec2 p=vec2(x.x,G.y-x.y+T);vec2 off=vec2(d.x,-d.y);vec2 br=vec2(sin(p.y/131.+t*.42)+sin(p.x/87.-t*.31),cos(p.x/143.+t*.37)+sin(p.y/95.+t*.29))*3.2;vec2 q=p+off+br;'+
 'float m=(d.z-.45)*26.;float s=max(feld(q),m);float e=2.2;float sx=max(feld(q+vec2(e,0)),(texture(A,u+vec2(e,0)/G).z-.45)*26.),sy=max(feld(q+vec2(0,e)),(texture(A,u-vec2(0,e)/G).z-.45)*26.);'+
 'float gl=length(vec2(sx-s,sy-s))/e;float h=hoehe(s);vec2 g=vec2(hoehe(sx)-h,hoehe(sy)-h)/e;'+
 's/=clamp(gl,.4,1.);vec4 sc=texture(S,q/230.),s2=texture(S,q/127.+.37);float wol=vn(q/210.)*.6+vn(q/83.)*.3+vn(q/31.)*.1;'+
 'float w=smoothstep(welle-40.,welle+40.,length((p-mitte)*vec2(1.,1.12))+60.*(vn(p/120.)-.5)+sin(atan(p.y-mitte.y,p.x-mitte.x)*7.)*16.);'+
 'vec3 c0=mix(b0,a0,w),c1=mix(b1,a1,w),c2=mix(b2,a2,w);'+
 'float mi=smoothstep(-1.,1.1,s);float tief=smoothstep(.25,.78,wol);'+
 'vec3 ma=mix(c0,c1,tief);ma*=1.-.20*smoothstep(-7.,-1.,s);float nah=max(smoothstep(-46.,-4.,feld(q)),1.-smoothstep(tasse.z*.5,tasse.z*.78,length((p-tasse.xy)*vec2(1.,1.05))));float bl=max(sc.x*smoothstep(.35,.9,nah),max(sc.y,s2.y)*.8*(.22+.78*nah))*smoothstep(-1.5,-5.,s);ma*=1.-.26*bl;ma+=(sc.z-.5)*.045;'+
 'vec3 mk=mix(mix(c1,c2,.62),c2,smoothstep(.6,3.6,s));mk=mix(mk,mix(c2,c1,.22),(1.-smoothstep(.2,.62,wol))*.55);mk+=(s2.z-.5)*.022;mk*=1.-.05*s2.y;'+
 'vec3 col=mix(ma,mk,mi);'+
 'vec3 n=normalize(vec3(-g*7.-(vec2(vn(q/64.+t*.05),vn(q/64.+30.))-.5)*.16,1.));'+
 'vec3 L=normalize(vec3(-.55,-.75,.95));float di=dot(n,L)/L.z*1.;float sch=clamp(1.-di,0.,.8);col=mix(col,mix(c0*1.25,c1*1.1,mi),sch*.5);col*=1.+.10*clamp(di-1.,0.,.6)*(1.-mi);'+
 'vec3 lp=vec3(maus-p,330.);float ml=1./(1.+dot(lp.xy,lp.xy)/150000.);vec3 l2=normalize(lp);float sp=pow(max(0.,dot(reflect(-l2,n),vec3(0,0,1))),26.);'+
 'float sk=pow(max(0.,dot(reflect(-L,n),normalize(vec3(.05,.12,1.)))),18.);float mt=1.-mi*.72;col+=vec3(1.,.97,.86)*(sp*.13+sk*.10)*mt+col*ml*.13*mt;'+
 'o=vec4(col,1.);}');

var Z,S,V,V2,A,A2,Q,Q2,E,ops,G=[1,1],H=[1,1],T=0,vor=0,dpr=1,nOps=0;
/* Vier Baender: zuerst nur, was zu sehen ist, der Rest gleich danach, so steht der erste Schirm schneller */
var Pu,rest=[],fertig=false,ab=0;
function band(b){rest.splice(rest.indexOf(b),1);gl.colorMask(b===0,b===1,b===2,b===3);lauf(Pz,Z,{ops:ops,G:H,n:Pu.n,nk:Pu.nk,px:Pu.px,erste:Pu.erste,naht:Pu.naht,band:b});gl.colorMask(true,true,true,true)}
function sichtbar(){var B=H[1]/4;rest.slice().forEach(function(b){if(scrollY-40<(b+1)*B&&scrollY+innerHeight+40>b*B)band(b)})}
function groesse(){if(!da)return;var w=document.documentElement.clientWidth,vh=innerHeight,h=Math.round(Math.max(vh,w<800?screen.height:0)*1.5);var hh=opt.hoehe();h=Math.min(h,hh);
 if(w===G[0]&&h===G[1]&&hh===H[1])return;
 G=[w,h];H=[w,hh];dpr=Math.min(devicePixelRatio||1,w<800?1.5:1.6)*fein;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+'px';cv.style.height=h+'px';
 var o=opt.tropfen(w,hh),ks=o.ruhe||[];nOps=o.length;var f=new Float32Array(Math.max(nOps,ks.length)*12);ks.forEach(function(q,i){f.set(q,(2*nOps+i)*4)});o.forEach(function(q,i){f.set([q[0],q[1],q[2],q[3]],i*4);if(q[4]!==undefined)f.set([q[4],q[5],q[6],q[7]],(nOps+i)*4)});
 [Z,V,V2,A,A2,Q,Q2,E,ops].forEach(weg);ops=tex(Math.max(nOps,ks.length),3,gl.RGBA32F,gl.RGBA,gl.FLOAT,gl.NEAREST,gl.CLAMP_TO_EDGE,f);
 var mx=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),bd=hh/4+16,k=Math.min(w<800?1.6:1.25,mx/bd,mx/w);Z=tex(Math.round(w*k),Math.round(bd*k),gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT,gl.LINEAR,gl.CLAMP_TO_EDGE);
 Pu={n:nOps,nk:ks.length,px:1/k,erste:o.erste,naht:o.naht};rest=[0,1,2,3];sichtbar();if(fertig)while(rest.length)band(rest[0]);fertig=true;ab=performance.now();
 if(!S){S=tex(1024,1024,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR,gl.REPEAT);lauf(Ps,S,{});gl.bindTexture(gl.TEXTURE_2D,S.t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 var vw=Math.max(48,Math.round(w/10)),vhh=Math.round(h/10),aw=Math.round(w/3),ah=Math.round(h/3);V=hf(vw,vhh);V2=hf(vw,vhh);Q=hf(vw,vhh);Q2=hf(vw,vhh);E=hf(vw,vhh);A=hf(aw,ah);A2=hf(aw,ah);T=lage();vor=T}
/* Versatz nur in Schritten, die auf ganze Bildschirmpunkte fallen (Samsung: Dichte 2.8125 oder 3.75), sonst flimmert der Grund */
function schritt(){var r=devicePixelRatio||1;for(var n=1;n<=16;n++)if(Math.abs(n*r-Math.round(n*r))<.004)return n;return 1}
function lage(){var n=G[0]<800?schritt():1;return Math.max(0,Math.floor(Math.min(H[1]-G[1],Math.round(scrollY-(G[1]-innerHeight)*.5))/n)*n)}
var maus=[-999,-999],zuletzt=null,kraft=[],guesse=[],licht=[G[0]*.6,200];
function farben(n){return opt.farben[n]}
var von=farben(opt.start),nach=von,welle=-1e3,wL=false,mitte=[0,0];
var tv=performance.now(),laeuft=true,zeit=0,wZeit=0,amb=1,nBild=0,schlaf=false;
function bild(jetzt){var dt=Math.min(.033,Math.max(.004,(jetzt-tv)/1000));tv=jetzt;if(!still)zeit+=dt*amb;var t=zeit;nBild++;if(rest.length){sichtbar();if(rest.length&&jetzt-ab>650)band(rest[0])}if(opt.jeBild)opt.jeBild(t,amb);
 T=lage();var sh=[0,-(T-vor)];vor=T;cv.style.transform='translate3d(0,'+T+'px,0)';
 var F=[0,0],M=[0,0];if(kraft.length){var a=kraft.reduce(function(s,k){return[s[0]+k[2],s[1]+k[3]]},[0,0]),k=kraft[kraft.length-1];kraft=[];M=[k[0],G[1]-(k[1]-T)];var l=Math.hypot(a[0],a[1]),z=l>60?60/l:1;F=[a[0]*z*7,-a[1]*z*7]}
 if(!still||F[0]||F[1]||guesse.length||sh[1]){
 lauf(Pv,V2,{V:V,G:G,sh:sh,M:M,F:F,dt:dt,R:opt.radius||62,D:Math.pow(.22,dt)});var s=V;V=V2;V2=s;
 if(!(G[0]<800&&sh[1]&&!F[0]&&!F[1])){lauf(Pdv,E,{V:V});for(var i=0;i<14;i++){lauf(Pp,Q2,{Q:Q,E:E});s=Q;Q=Q2;Q2=s}lauf(Pg,V2,{V:V,Q:Q});s=V;V=V2;V2=s}
 var g=guesse[0],r0=0,r1=0,TT=[0,0];if(g){r0=g.r;g.t+=dt;var x=Math.min(1,g.t/g.d);r1=g.r=g.R*Math.sqrt(1-Math.pow(1-x,3));TT=[g.x,G[1]-(g.y-T)];if(x>=1)guesse.shift()}
 lauf(Pd,A2,{V:V,A:A,G:G,sh:sh,T:TT,dt:dt,r0:r0,r1:r1,ruh:Math.pow(.80,dt),mf:Math.pow(.90,dt)});s=A;A=A2;A2=s}
 if(wL){var wx=(performance.now()-wZeit)/1800;welle=(Math.hypot(G[0],innerHeight+scrollY)*1.05+120)*wx*(.55+.45*wx);if(wx>=1){wL=false;von=nach;welle=-1e3}}
 var zx=maus[0]<-900?G[0]*.62+Math.sin(t*.23)*160:maus[0],zy=maus[0]<-900?scrollY+innerHeight*.35:maus[1]+scrollY;licht[0]+=(zx-licht[0])*.06;licht[1]+=(zy-licht[1])*.06;
 lauf(Pl,null,{Z:Z,S:S,A:A,G:G,H:H,T:T,t:t,maus:licht,mitte:mitte,tasse:opt.tasse(),welle:welle,a0:von[0],a1:von[1],a2:von[2],b0:nach[0],b1:nach[1],b2:nach[2]})}
/* In Ruhe wird nicht gezeichnet: nach 7 s ohne Eingabe laeuft die Bewegung weich aus, dann steht alles still */
var aktiv=performance.now(),wo=scrollY;
function weck(){aktiv=performance.now();if(schlaf&&laeuft){schlaf=false;tv=aktiv;requestAnimationFrame(schleife)}}
/* Langsame Geraete: erst grober zeichnen, hilft das nicht, bleibt das fertige Bild stehen */
var letzt=0;
function tempo(j){var d=j-letzt;letzt=j;if(lahm>1||rest.length||d>1500)return;mess.push(d);if(mess.length<40)return;var m=mess.slice(10).sort(function(a,b){return a-b})[15];mess=[];
 if(lahm===0&&m>48){lahm=1;fein=.55;dpr*=fein;cv.width=Math.round(G[0]*dpr);cv.height=Math.round(G[1]*dpr)}else if(lahm===1&&m>120){lahm=2;aus()}}
function aus(){laeuft=false;da=false;if(opt.aus)opt.aus()}
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();aus()});
function schleife(j){if(!da||!laeuft||schlaf)return;tempo(j);if(scrollY!==wo||wL||guesse.length||kraft.length){aktiv=performance.now();wo=scrollY}
 var ruhe=performance.now()-aktiv>7000;amb+=((ruhe?0:1)-amb)*(ruhe?.03:.08);if(ruhe&&amb<.012){amb=0;schlaf=true;return}
 /* Handy: gleichmaessig 30 Bilder je Sekunde, damit Antippen und Scrollen fluessig bleiben */
 if(G[0]>=800){bild(j)}else if(j-gezeichnet>=30){gezeichnet=j;bild(j)}requestAnimationFrame(schleife)}
var gezeichnet=0;
['pointermove','pointerdown','touchmove','scroll','resize','keydown'].forEach(function(n){addEventListener(n,weck,{passive:true})});
function los(){if(gl.isContextLost())return;da=true;groesse();bild(performance.now());if(window.ResizeObserver){var rh=0;new ResizeObserver(function(){clearTimeout(rh);rh=setTimeout(function(){if(Math.abs(opt.hoehe()-H[1])>1){groesse();weck()}},150)}).observe(document.body)}requestAnimationFrame(schleife);if(opt.da)opt.da()}
var par=gl.getExtension('KHR_parallel_shader_compile');
function bereit(){if(par&&progs.some(function(p){return!gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR)}))return setTimeout(bereit,25);los()}
setTimeout(bereit,0);
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){groesse();weck()},120)});
document.addEventListener('visibilitychange',function(){laeuft=!document.hidden;if(laeuft){tv=aktiv=performance.now();schlaf=false;requestAnimationFrame(schleife)}});
function zug(x,y){var X=x,Y=y+scrollY;if(zuletzt&&performance.now()-zuletzt[2]<120)kraft.push([X,Y,X-zuletzt[0],Y-zuletzt[1]]);zuletzt=[X,Y,performance.now()]}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){maus=[e.clientX,e.clientY];zug(e.clientX,e.clientY)}},{passive:true});
var tz=null;addEventListener('touchmove',function(e){var q=e.touches[0];if(tz&&(e.target.closest('.tasse')||Math.abs(q.clientX-tz[0])>Math.abs(q.clientY-tz[1]))){maus=[q.clientX,q.clientY];aktiv=performance.now();zug(q.clientX,q.clientY)}tz=[q.clientX,q.clientY]},{passive:true});
addEventListener('touchstart',function(){zuletzt=null;tz=null},{passive:true});
return{stand:function(){return{bilder:nBild,schlaf:schlaf,welle:wL}},giessen:function(x,y,R,d){if(!da)return;weck();maus=[x,y-scrollY];if(guesse.length<4)guesse.push({x:x,y:y,R:R||70,r:0,t:0,d:d||.9})},ziehen:function(x,y,dx,dy){kraft.push([x,y,dx,dy])},
 getraenk:function(n,x,y){if(!da){von=nach=farben(n);return}weck();if(wL){von=nach}nach=farben(n);mitte=[x,y];welle=0;wZeit=performance.now();wL=true},neu:groesse}
};
