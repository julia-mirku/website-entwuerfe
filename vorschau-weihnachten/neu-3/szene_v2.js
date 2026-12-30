/* Aus einem Stück: ein gelbes Blech, das dem Scrollen folgt.
   Alle Masse der Szene sind CSS-Pixel (Ebene z=0 entspricht genau dem Bildschirm),
   darum sitzt echter HTML-Text per matrix3d genau auf dem Blech. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cv = $('#buehne'), root = document.documentElement, kopf = $('#kopf');
const stapel = $('#stapel'), haupt = $('main'), secs = $$('.s'), pins = secs.map(s => $('.pin', s)), slots = secs.map(s => $('.slot', s));
const ruhe = matchMedia('(prefers-reduced-motion:reduce)'), zeiger = matchMedia('(hover:hover) and (pointer:fine)');
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const N = 8, BILDER = 10;
/* Längen in Bildschirmhöhen: Halt je Form, dazwischen jeweils UEB für die Verwandlung */
const HALT = [.08, .8, 1.75, .45, .45, .45, .3, 0], UEB = .5;

/* ---------- Formular und Kopf: unabhängig von der Szene ---------- */
$('#anfrage').addEventListener('submit', e => {
  e.preventDefault();
  const f = $('#betrieb'), n = f.value.trim(), err = $('.fehler');
  err.hidden = !!n; f.setAttribute('aria-invalid', String(!n));
  if (!n) { f.focus(); return; }
  const t = `Grüezi, ich möchte einen Gratis-Entwurf für meinen Betrieb: ${n}`;
  const wa = !e.submitter || e.submitter.value === 'wa';
  const url = wa ? 'https://wa.me/41774705928?text=' + encodeURIComponent(t)
                 : 'mailto:info@webstudio-mirku.ch?subject=' + encodeURIComponent('Gratis-Entwurf für ' + n) + '&body=' + encodeURIComponent(t);
  if (wa) window.open(url, '_blank', 'noopener'); else location.href = url;
});
$('#betrieb').addEventListener('input', e => { if (e.target.value.trim()) $('.fehler').hidden = true; });

/* ---------- WebGL ---------- */
let gl = null;
try { gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (_) {}
if (!gl) { ohneSzene(); return; }

const grob = !zeiger.matches, schwach = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
const NU = 108, NV = grob ? 48 : 96, C = NU + 1, R = NV + 1, NN = C * R, ECK = NV / 12;
/* Sprungziele: die Kennungen wandern auf Anker in der Seitenlänge */
const kenn = secs.map(s => s.id), anker = secs.map((s, k) => { const a = document.createElement('i'); a.className = 'anker'; s.removeAttribute('id'); s.setAttribute('aria-label', $('h1,h2', s).textContent); a.id = kenn[k]; haupt.prepend(a); return a; });
haupt.style.position = 'relative';
const stufen = [2, 1.6, 1.25, 1];
let stufe = 0; if (grob) while (stufe < 2 && innerWidth * innerHeight * stufen[stufe] ** 2 > 2.3e6) stufe++; if (schwach) stufe = Math.max(stufe, 2);

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; layout(location=3) in vec2 aU;
uniform vec4 uV; uniform vec2 uZ; uniform float uSeite,uDick,uSchatten,uHoch;
out vec3 vP,vN,vT; out vec2 vU;
void main(){
  vec3 p=aP+aN*uSeite*uDick; vP=p; vN=aN*(uSeite<-.5?-1.:1.); vT=aT; vU=aU;
  if(uSchatten>.5){ float d=max(p.z+uSchatten,0.); p=vec3(p.xy+vec2(.30,-.42)*d,-uSchatten); }
  p.y+=uHoch;
  float w=uV.z-p.z;
  gl_Position=vec4(p.x*uV.x,p.y*uV.y+uV.w*w,uZ.x*w+uZ.y,w);
}`;
const FS = `#version 300 es
precision highp float; precision highp sampler2D; precision highp sampler2DArray;
in vec3 vP,vN,vT; in vec2 vU; out vec4 o;
uniform sampler2DArray uA; uniform sampler2D uF;
uniform float uStr,uPic,uFoto,uShift,uRand,uSchatten,uD,uHotA,uSpotA,uDa,uRuhig; uniform vec4 uHot,uSpot,uFinger; uniform vec3 uL;
float band(float x,float m,float b,float s){return smoothstep(b+s,b-s,abs(x-m));}
/* Halle aus Lichtbändern über dunklem Grün: das ist es, was sich im Metall spiegelt */
vec3 halle(vec3 r){
  float h=r.y+.10*sin(r.x*2.2+uL.x*1.6);
  vec3 c=mix(vec3(.015,.07,.05),vec3(.20,.33,.24),smoothstep(-.10,.06,h));
  c+=vec3(.55,.62,.42)*smoothstep(.0,.05,h)*smoothstep(.34,.05,h)*.55;
  if(r.y>.03){vec2 q=r.xz/r.y;
    c+=vec3(1.,.96,.84)*(1.9*band(q.y,.55+uL.y*.5,.17,.05)*band(q.x,uL.x*1.3,1.7,.5)
                        +1.1*band(q.y,1.25+uL.y*.5,.07,.03)*band(q.x,uL.x*1.3+.3,1.5,.5)
                        +.8*band(q.x,uL.x*2.2+.9,.09,.04)*band(q.y,1.,1.2,.4));}
  if(r.x<-.05){vec2 q=r.yz/-r.x;c+=vec3(1.,.94,.78)*1.2*band(q.x,.12+uL.z,.12,.05)*band(q.y,.8,1.2,.4);}
  if(r.x>.05){vec2 q=r.yz/r.x;c+=vec3(.75,.95,.80)*.7*band(q.x,.05-uL.z,.07,.03)*band(q.y,.8,1.2,.4);}
  return c;
}
void main(){
  if(uSchatten>.5){o=vec4(1.);return;}
  vec3 V=normalize(vec3(0.,0.,uD)-vP),n=normalize(vN); if(dot(n,V)<0.)n=-n;
  vec3 gelb=vec3(1.,.785,.10), alb=gelb; float bild=0.,heiss=0.,metall=0.;
  if(uRand<.5){
    if(uStr>0.){float s=vU.x*9.,f=fract(s*.5),w=fwidth(s)*.6; float m=smoothstep(.5-w,.5+w,f)*(1.-smoothstep(1.-w,1.,f))+smoothstep(w,0.,f)*step(.5,s);
      metall=clamp(m,0.,1.)*smoothstep(1.02-uStr*1.1,1.12-uStr*1.1,vU.y+.02);}
    heiss=uHotA*step(uHot.x,vU.x)*step(vU.x,uHot.y)*step(uHot.z,vU.y)*step(vU.y,uHot.w); alb=mix(alb,vec3(1.,.89,.42),heiss);
    if(uPic>0.&&uRand<.1){
      float a=vT.x+uShift; vec2 z=vec2(a*1.2,-vT.y),dx=dFdx(z),dy=dFdy(z);
      float k=floor(a+.5); vec2 q=vec2((a-k)*1.2,-vT.y);
      vec2 e=abs(q)-vec2(.5-.07,.5-.07*.462); e.y/=.462; e=max(e,0.); float r=length(e), w=max(fwidth(r),.0008);
      float in_=(1.-smoothstep(.07-w,.07+w,r))*step(-.5,k)*step(k,uDa-.5);
      vec3 t=textureGrad(uA,vec3(clamp(q,-.498,.498)+.5,clamp(k,0.,9.)),dx,dy).rgb;
      if(uSpotA>0.&&k<.5){vec2 c=q+.5,d=max(uSpot.xy-c,c-uSpot.zw); d.y/=.462; float s=length(max(d,0.));
        t=mix(t,t*.88,uSpotA*smoothstep(.0,.03,s)); t=mix(t,gelb,uSpotA*smoothstep(.034,.027,s)*smoothstep(.004,.010,s));}
      bild=in_*uPic; alb=mix(alb,t,bild);
    }
    if(uFoto>0.&&uRand<.1){
      vec2 q=vec2(vT.x,-vT.y); float k=step(0.,q.x); vec2 c=vec2((q.x-(k-.5)*.478)/.437,q.y/.90); vec2 e=max(abs(c)-.46,0.);
      float r=length(e),w=max(fwidth(r),.001),in_=1.-smoothstep(.04-w,.04+w,r);
      vec2 g=vec2(.5,1.),dd=dFdx(q)/vec2(.437,.9),de=dFdy(q)/vec2(.437,.9);
      vec3 t=textureGrad(uF,vec2((clamp(c.x,-.5,.5)*.88+.5+k)*.5,clamp(c.y,-.49,.49)+.5),dd*g,de*g).rgb;
      in_*=uFoto; alb=mix(alb,t,in_); bild=max(bild,in_);
    }
  }
  vec3 L=normalize(vec3(-.38+uL.x*.30,.62+uL.y*.2,.72)); float wr=clamp(dot(n,L)*.62+.42,0.,1.),hw=smoothstep(.05,1.,wr);
  vec3 rampe=mix(mix(vec3(.30,.17,.05),vec3(.6),bild),vec3(1.03,1.,1.),hw); rampe=mix(rampe,rampe*vec3(1.,.93,.8),(1.-hw)*(1.-bild));
  float ao=mix(vT.z,1.,bild*.6), f=.045+.95*pow(1.-max(dot(n,V),0.),5.);
  vec3 r=reflect(-V,n), sp=halle(r);
  /* zwei Materialien: gelber Klarlack und poliertes helles Metall */
  vec3 lack=alb*rampe*mix(vec3(.45,.28,.12),vec3(1.),ao);
  float gl=dot(sp,vec3(.3,.5,.2))*(f*.9+mix(.23,.055,bild)*uRuhig)*ao; lack=mix(lack,vec3(1.,.975,.88),clamp(gl*1.75,0.,.9));
  lack=mix(lack,lack*vec3(.74,.66,.46),(1.-bild)*smoothstep(.6,1.,uRuhig)*.6*smoothstep(.03,-.10,r.y));
  vec3 blank=(vec3(.90,.84,.71)*(.30+.72*hw)+(mix(sp,vec3(dot(sp,vec3(.33))),.8)-.12)*vec3(.52,.49,.42))*mix(vec3(.55,.5,.42),vec3(1.),ao);
  vec3 c=mix(lack,blank,metall);
  /* Glanzpunkt unter Finger oder Maus */
  if(uFinger.w>0.){vec3 d=uFinger.xyz-vP; float e=length(d.xy); vec3 hv=normalize(normalize(d)+V);
    float s=pow(max(dot(n,hv),0.),70.)*.55+exp(-e*e/14000.)*.16; c=mix(c,vec3(1.,.985,.90),clamp(s*uFinger.w*mix(1.,.35,bild),0.,.8));}
  c=mix(c,vec3(1.,.90,.50),heiss*.45);
  if(uRand>.5)c=mix(gelb*.72,vec3(1.,.97,.84),clamp(.25+dot(sp,vec3(.5)),0.,1.));   /* geschliffene Kante */
  o=vec4(c,1.);
}`;
const VQ = `#version 300 es
layout(location=0) in vec2 a; out vec2 v; void main(){v=a*.5+.5;gl_Position=vec4(a,.9999,1.);}`;
const FW = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uS,uN; uniform vec2 uG; uniform vec3 uL; uniform float uOff,uKraft;
void main(){
  vec2 px=vec2(v.x*uG.x,(1.-v.y)*uG.y); vec2 t=vec2(px.x,px.y+uOff)/300.;
  float h=texture(uN,t).r,k=texture(uN,t+vec2(.006,-.006)).r;
  vec2 q=(vec2(v.x,v.y)-vec2(.36+uL.x*.10,.80+uL.y*.06))*vec2(uG.x/uG.y*.62,.86);
  float l=exp(-dot(q,q)*1.7);
  vec3 c=mix(vec3(.016,.088,.062),vec3(.110,.360,.250),l);
  c*=1.+(h-k)*.07+(h-.5)*.035;
  float s=texture(uS,v).r; c*=1.-s*.68; float w=texture(uS,v+vec2(.035,.055)).r*(1.-s); c+=vec3(.34,.24,.03)*w*.16;
  o=vec4(c,1.);
}`;
const FB = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uS; uniform vec2 uR;
void main(){float s=0.,g=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/11.);s+=texture(uS,v+uR*float(i)).r*w;g+=w;}o=vec4(s/g);}`;

let P1, PW, PB, fotos, geladen = 0, fotoDa = false, vao, qvao, rvao, vb, rb, idx, ridx, idxN, tex, noise, fbo = [], ft = [], SW = 0, SH = 0;
const gitter = new Float32Array(NN * 9), rRand = [];
function prog(v, f) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x)); }
  gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
  return { p, u };
}
for (let i = 0; i <= NU; i++) rRand.push(i);
for (let j = 1; j <= NV; j++) rRand.push(j * C + NU);
for (let i = NU - 1; i >= 0; i--) rRand.push(NV * C + i);
for (let j = NV - 1; j >= 1; j--) rRand.push(j * C);
const RN = rRand.length, rand = new Float32Array(RN * 2 * 9);

function initGL() {
  P1 = prog(VS, FS); PW = prog(VQ, FW); PB = prog(VQ, FB);
  const attr = b => { gl.bindBuffer(gl.ARRAY_BUFFER, b); for (let k = 0; k < 3; k++) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 36, k * 12); } };
  vao = gl.createVertexArray(); gl.bindVertexArray(vao); vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, gitter.byteLength, gl.DYNAMIC_DRAW); attr(vb);
  const uv = new Float32Array(NN * 2); for (let j = 0, q = 0; j < R; j++) for (let i = 0; i < C; i++) { uv[q++] = i / NU; uv[q++] = j / NV; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 0, 0);
  const ix = new Uint16Array(NU * NV * 6); let q = 0;
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * C + i, b = a + C; ix[q++] = a; ix[q++] = b; ix[q++] = a + 1; ix[q++] = a + 1; ix[q++] = b; ix[q++] = b + 1; }
  idxN = q; idx = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  rvao = gl.createVertexArray(); gl.bindVertexArray(rvao); rb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.bufferData(gl.ARRAY_BUFFER, rand.byteLength, gl.DYNAMIC_DRAW); attr(rb);
  const rx = new Uint16Array(RN * 6); q = 0; for (let k = 0; k < RN; k++) { const a = k * 2, b = ((k + 1) % RN) * 2; rx.set([a, b, a + 1, a + 1, b, b + 1], q); q += 6; }
  ridx = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ridx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, rx, gl.STATIC_DRAW);
  qvao = gl.createVertexArray(); gl.bindVertexArray(qvao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  /* Putzstruktur der Wand, einmal berechnet, kachelbar */
  const S = 256, d = new Float32Array(S * S), px = new Uint8Array(S * S); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const [f, a] of [[8, .30], [26, .30], [64, .24], [128, .16]]) { const g = Array.from({ length: f * f }, rnd);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x / S * f, Y = y / S * f, x0 = X | 0, y0 = Y | 0, tx = ss(0, 1, X - x0), ty = ss(0, 1, Y - y0), G = (a, b) => g[(b % f) * f + a % f]; d[y * S + x] += a * mix(mix(G(x0, y0), G(x0 + 1, y0), tx), mix(G(x0, y0 + 1), G(x0 + 1, y0 + 1), tx), ty); } }
  for (let k = 0; k < px.length; k++) px[k] = clamp((d[k] - .5) * 2 + .5) * 255;
  noise = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, noise); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, S, S, 0, gl.RED, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const par = (z, mip) => { gl.texParameteri(z, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(z, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(z, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(z, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 8, gl.RGBA8, 480, 1038, BILDER); par(gl.TEXTURE_2D_ARRAY, true);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameteri(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  fotos = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, fotos); gl.texStorage2D(gl.TEXTURE_2D, 8, gl.RGBA8, 960, 519); par(gl.TEXTURE_2D, true);
  SW = SH = 0; geladen = 0; fotoDa = false; gl.enable(gl.DEPTH_TEST);
}
/* Bilder kommen nach dem ersten Bild der Bühne, eins pro Bildwechsel */
const naechstes = () => new Promise(f => { requestAnimationFrame(() => f()); setTimeout(f, 200); });
async function hole(src, mal = 3) {
  try { const im = new Image(); im.decoding = 'async'; im.src = src; await im.decode(); return window.createImageBitmap ? await createImageBitmap(im) : im; }
  catch (e) { if (mal <= 1) return null; await new Promise(f => setTimeout(f, 900)); return hole(src, mal - 1); }
}
async function ladeBilder() {
  const quellen = $$('.namen img').map(i => i.getAttribute('src')); let bilder;
  for (let i = 0; i < quellen.length; i++) {
    if (i === 1) bilder = quellen.map((q, n) => n ? hole(q) : null);
    const b = await (i ? bilder[i] : hole(quellen[0])); await naechstes(); if (gl.isContextLost()) return;
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    if (b) gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, 480, 1038, 1, gl.RGBA, gl.UNSIGNED_BYTE, b);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY); geladen = i + 1; wecken();
  }
  const b = await hole('img/fotos.webp'); await naechstes(); if (!b || gl.isContextLost()) return;
  gl.bindTexture(gl.TEXTURE_2D, fotos); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D); fotoDa = true; wecken();
}

/* ---------- Masse ---------- */
let W, H, HC, D, M, ueber = 0, tops = [], box = [], cell = 1;
function messen() {
  W = root.clientWidth; H = stapel.offsetHeight; HC = cv.clientHeight; M = W <= 900; D = Math.max(1400, H * 1.9);
  let y = 0; tops = []; for (let k = 0; k < N; k++) { tops.push(Math.round(y)); y += (HALT[k] + UEB) * H; }
  ueber = Math.max(0, pins[N - 1].offsetHeight - H); haupt.style.height = tops[N - 1] + ueber + H + 'px'; anker.forEach((a, k) => { a.style.top = tops[k] + 'px'; });
  box = slots.map((s, k) => { const w = s.offsetWidth, h = s.offsetHeight, x = s.offsetLeft, y = s.offsetTop; return { w, h, x: x + w / 2 - W / 2, y: H / 2 - y - h / 2 }; });
  const f = stufen[stufe], dpr = Math.min(devicePixelRatio || 1, f), w = Math.round(W * dpr), h = Math.round(HC * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  $$('.auf').forEach(u => { u.style.perspective = D + 'px'; });
  schluessel[0] = schluessel[1] = '';
  schilderMessen(); wecken();
}

/* ---------- Die sieben Formen ---------- */
/* fuell(k,h,z) schreibt Position (Szene), Textur a/b, Schatten in den Puffer z */
const puffer = [new Float32Array(NN * 6), new Float32Array(NN * 6)], schluessel = ['', ''];
const DICK = [1.6, 4.4, 1.8, 1.8, 1.8, 1.4, 1.8, 1.2];
const mitteX = k => box[k].x, mitteY = k => box[k].y;
let rolle = 1, klappe = 0, auftritt = 0, atem = 0, uhr = 0, geschw = 0;
const druck = { x: 0, y: 0, a: 0, z: 0 }, licht = { x: 0, y: 0 };
const colX = new Float32Array(C), colZ = new Float32Array(C), colE = new Float32Array(C), colA = new Float32Array(C), rowY = new Float32Array(R), rowZ = new Float32Array(R), rowA = new Float32Array(R), rowI = new Float32Array(R);
function rund(hw, hh, r) { /* Zeilen so verteilt, dass die Ecken echte Bögen sind */
  for (let j = 0; j <= NV; j++) {
    if (j <= ECK) { const t = j / ECK * Math.PI / 2; rowY[j] = hh - r * (1 - Math.cos(t)); rowI[j] = r * (1 - Math.sin(t)); }
    else if (j >= NV - ECK) { const t = (NV - j) / ECK * Math.PI / 2; rowY[j] = -hh + r * (1 - Math.cos(t)); rowI[j] = r * (1 - Math.sin(t)); }
    else { rowY[j] = mix(hh - r, r - hh, (j - ECK) / (NV - 2 * ECK)); rowI[j] = 0; }
  }
}
function fuell(k, h, z) {
  const b = box[k], w = b.w, hh = b.h; let rx = 0, ry = 0, rz = 0, cx = b.x, cy = b.y, cz = 0, q = 0;
  rowI.fill(0); rowZ.fill(0); rowA.fill(1); colZ.fill(0); colE.fill(0); colA.fill(1);
  let phone = null;
  if (k === 0) {                                   /* Markise */
    const aw = Math.min(w * (M ? .97 : .94), 1500), ah = Math.min(hh * (M ? .86 : .82), M ? W * .7 : 400), vh = ah * .27, hs = (ah - vh) * rolle, dep = Math.min(ah * .9, 260) * mix(.25, 1, rolle), tm = 1.32, n = 9, sp = NU / n, js = Math.round(NV * .74);
    for (let i = 0; i <= NU; i++) { const s = Math.min(n - 1, Math.floor(i / sp)), t = (i - s * sp) / sp, c = Math.cos(t * Math.PI); colX[i] = ((s + (1 - c) / 2) / n - .5) * aw; colE[i] = Math.sqrt(Math.max(0, 1 - c * c)); }
    for (let j = 0; j <= NV; j++) { if (j <= js) { const t = j / js * tm; rowY[j] = ah / 2 - hs * (1 - Math.cos(t)) / (1 - Math.cos(tm)); rowZ[j] = dep * Math.sin(t) / Math.sin(tm); rowA[j] = 1; rowI[j] = 0; } else { const t = (j - js) / (NV - js); rowY[j] = ah / 2 - hs; rowI[j] = t; rowZ[j] = dep - 5 * t; rowA[j] = mix(.62, 1, ss(0, .45, t)); } }
    const g = vh * mix(.4, 1, rolle), sc = Math.min(aw / n / 2, g * .52);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { z[q] = colX[i]; z[q + 1] = rowY[j] - rowI[j] * (g - sc + sc * colE[i]); z[q + 2] = rowZ[j]; z[q + 3] = (i / NU - .5) * .92; z[q + 4] = .5 - j / NV; z[q + 5] = rowA[j]; q += 6; }
    cz = -dep * .55; cy += M ? hh * .045 : 4; rx = .13 + h * .1;
  } else if (k === 1) {                            /* Handy */
    const ph = Math.min(hh * .94, (w * .8) / .462, 820), pw = ph * .462, hw = pw * .545, r = pw * .125; cell = pw * 1.2; rund(hw, ph * .525, r);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1, x = s * (hw - rowI[j]); z[q] = x; z[q + 1] = rowY[j]; z[q + 2] = -pw * .035 * s * s; z[q + 3] = x / cell; z[q + 4] = rowY[j] / ph; z[q + 5] = 1; q += 6; }
    ry = mix(M ? -.42 : -.5, M ? .2 : .1, ss(0, 1, h)); rx = mix(.1, -.03, h); rz = mix(.05, 0, h);
  } else if (k === 2 || k === 3) {
    const ph = Math.min(box[2].h * .84, M ? W * 1.16 : 620), pw = ph * .462, pitch = pw * 1.2, rad = Math.max(W * 1.05, pitch * 1.7), smax = Math.max(W * 1.15, pitch * 1.6);
    if (k === 2) {                                 /* Schaufensterband */
      for (let i = 0; i <= NU; i++) { const s = (i / NU * 2 - 1) * smax, a = s / rad; colX[i] = Math.sin(a) * rad; colZ[i] = (Math.cos(a) - 1) * rad; colE[i] = Math.sin(a * 1.4) * ph * .035; colA[i] = s / pitch; }
      for (let j = 0; j <= NV; j++) { const y = .5 - j / NV; for (let i = 0; i <= NU; i++) { z[q] = colX[i]; z[q + 1] = y * ph * 1.13 + colE[i]; z[q + 2] = colZ[i]; z[q + 3] = colA[i]; z[q + 4] = y * 1.13; z[q + 5] = 1; q += 6; } }
      ry = (h - .5) * .16; rx = -.03;
    } else {                                       /* Rollladen, 6 Lamellen */
      const sw = Math.min(w, 860), sh = Math.min(hh * .97, M ? 860 : 640), n = 6, per = NV / n, dz = Math.min(20, sh / n * .24), auf = 1 - ss(0, .55, h);
      for (let j = 0; j <= NV; j++) { const f = (j % per) / per, s = Math.sin(f * Math.PI); rowY[j] = sh / 2 - sh * j / NV; rowZ[j] = dz * (1 + auf * 2.2) * Math.pow(s, .42); rowA[j] = mix(.28, 1, ss(0, .7, s)); }
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * sw / 2; z[q + 1] = rowY[j]; z[q + 2] = rowZ[j] - 14 * s * s; z[q + 3] = s * smax / pitch; z[q + 4] = (.5 - j / NV) * 1.13; z[q + 5] = rowA[j]; q += 6; }
      ry = M ? 0 : mix(-.2, -.1, h); rx = mix(-.12, .02, h);
    }
  } else if (k === 4) {                            /* Preistafel, dreifach gefaltet */
    const zu = mix(1, .0, ss(0, .7, h));
    if (M) {
      const tw = Math.min(w * .96, 680), ph = Math.min(hh * .97 / 3, 270), fi = mix(.17, .75, zu), v = [1, -1, 1], per = NV / 3; let y = 0, zz = 0;
      for (let j = 0; j <= NV; j++) { rowY[j] = y; rowZ[j] = zz; const p = Math.min(2, Math.floor(j / per)), f = (j % per) / per; rowA[j] = j && j < NV && j % per === 0 ? .75 : 1; y -= Math.cos(fi) * ph / per; zz += Math.sin(fi) * v[p] * ph / per; }
      const my = -y / 2, mz = rowZ[Math.round(per / 2)] * 1;
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * tw / 2; z[q + 1] = rowY[j] + my; z[q + 2] = rowZ[j] - mz; z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = rowA[j]; q += 6; }
      ry = mix(.16, .04, h);
    } else {
      const pw = Math.min(w / 3 * .985, 440), ph = Math.min(hh * .9, pw * 1.1), fi = mix(.24, .95, zu), v = [1, -1, 1], per = NU / 3; let x = 0, zz = 0;
      for (let i = 0; i <= NU; i++) { colX[i] = x; colZ[i] = zz; const p = Math.min(2, Math.floor(i / per)); colA[i] = i && i < NU && i % per === 0 ? .75 : 1; x += Math.cos(fi) * pw / per; zz += Math.sin(fi) * v[p] * pw / per; }
      const mx = x / 2, mz = colZ[Math.round(per / 2)];
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { z[q] = colX[i] - mx; z[q + 1] = (.5 - j / NV) * ph; z[q + 2] = colZ[i] - mz; z[q + 3] = i / NU - .5; z[q + 4] = .5 - j / NV; z[q + 5] = colA[i]; q += 6; }
      rx = mix(.2, .07, h); ry = mix(.1, 0, h);
    }
  } else if (k === 5) {                            /* langer Streifen mit gerollten Enden */
    const bw = Math.min(w * .98, 680), lh = Math.min(hh * .93, M ? 760 : 600), e8 = NV / 8, ra = M ? 17 : 24, auf = mix(1.9, 1, ss(0, .7, h)), per = (NV - 2 * e8) / 4;
    for (let j = 0; j <= NV; j++) {
      if (j < e8) { const t = (e8 - j) / e8 * 4.3; rowY[j] = lh / 2 + Math.sin(t) * ra; rowZ[j] = -(1 - Math.cos(t)) * ra * auf; rowA[j] = mix(1, .55, ss(1.6, 3.4, t)); }
      else if (j > NV - e8) { const t = (j - NV + e8) / e8 * 4.6; rowY[j] = -lh / 2 - Math.sin(t) * ra; rowZ[j] = (1 - Math.cos(t)) * ra * auf; rowA[j] = mix(1, .5, ss(2.2, 4.4, t)); }
      else { const f = (j - e8) / per, c = Math.abs(f - Math.round(f)); rowY[j] = lh / 2 - lh * (j - e8) / (NV - 2 * e8); rowZ[j] = Math.sin(f * Math.PI) ** 2 * (M ? 5 : 8); rowA[j] = c < .01 && f > .5 && f < 3.5 ? .42 : 1; }
    }
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * bw / 2; z[q + 1] = rowY[j]; z[q + 2] = rowZ[j] + 10 * (1 - s * s); z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = rowA[j]; q += 6; }
    ry = M ? mix(.14, 0, h) : mix(-.28, -.09, h); rx = mix(-.14, .02, h);
  } else if (k === 6) {                            /* Foto */
    const fw = Math.min(w * .96, hh * .93 * 1.62, 760), fh = fw / 1.68, hw = fw / 2, bieg = mix(.34, .1, h); rund(hw, fh / 2, fw * .035);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * (hw - rowI[j]); z[q + 1] = rowY[j]; z[q + 2] = -hw * bieg * (s * s - .3); z[q + 3] = s * (hw - rowI[j]) / fw; z[q + 4] = rowY[j] / fh; z[q + 5] = 1; q += 6; }
    ry = mix(.34, .06, h) * (M ? .7 : 1); rx = mix(-.1, .02, h);
  } else {                                         /* Briefumschlag */
    const fh0 = .60, ew = Math.min(w * .84, hh * .92 / .68, 720), eh = ew * .64, hw = ew / 2, fl = eh * fh0, j1 = Math.round(NV * .375), al = mix(2.86, 2.28, klappe), ca = Math.cos(al), sa = Math.sin(al);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
      const s = i / NU * 2 - 1; let x, y, zz, ao = 1;
      if (j <= j1) { const t = j / j1, d = (1 - t) * fl, bw = hw * Math.min(1, .075 * Math.sqrt(Math.min(1, t * 9)) + t * .925); x = s * bw; y = eh / 2 + d * ca; zz = 2 + d * sa * .8 + (1 - t) * 3; }
      else { const t = (j - j1) / (NV - j1); x = s * hw; y = eh / 2 - eh * t; zz = -4 * (1 - t * .4); const kante = eh / 2 + fl * ca * (1 - Math.abs(s)); ao = 1 - .62 * (1 - klappe) * ss(-eh * .11, eh * .01, y - kante); }
      z[q] = x; z[q + 1] = y; z[q + 2] = zz; z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = ao; q += 6;
    }
    ry = M ? -.16 : -.24; rx = .05; rz = M ? -.05 : -.07;
  }
  ry += neig.x * .1; rx -= neig.y * .06;
  const a = Math.cos(ry), b1 = Math.sin(ry), c = Math.cos(rx), d = Math.sin(rx), e = Math.cos(rz), f = Math.sin(rz);
  for (let p = 0; p < NN * 6; p += 6) {
    let X = z[p], Y = z[p + 1], Z = z[p + 2], t = X * e - Y * f; Y = X * f + Y * e; X = t;
    t = X * a + Z * b1; Z = -X * b1 + Z * a; X = t; t = Y * c - Z * d; Z = Y * d + Z * c; Y = t;
    z[p] = X + cx; z[p + 1] = Y + cy; z[p + 2] = Z + cz;
  }
}
const holen = (n, k, h) => { const s = k + '|' + h.toFixed(4) + '|' + neig.x.toFixed(3) + '|' + neig.y.toFixed(3) + (k === 0 ? rolle : k === 7 ? klappe : ''); if (schluessel[n] !== s) { fuell(k, h, puffer[n]); schluessel[n] = s; } return puffer[n]; };

/* Übergang: das Blech windet sich als Spirale einmal ganz um sich selbst (VOLL) oder verdreht sich und federt zurück (DREH) */
const DREH = [0, .5, .8, 0, -.5, 0, -1.2], VOLL = [1, 0, 0, -1, 0, 1, 0], WOELB = [110, 130, 90, 120, 170, 90, 110], VERS = [.6, .3, .45, .55, .6, .5, .5];
function mischen(k, g, h) {
  const G = gitter; g = clamp(g * 1.1);
  if (g <= 0 || k >= N - 1) { const A = holen(0, k, h); for (let p = 0, q = 0; q < NN * 9; p += 6, q += 9) { G[q] = A[p]; G[q + 1] = A[p + 1]; G[q + 2] = A[p + 2]; G[q + 6] = A[p + 3]; G[q + 7] = A[p + 4]; G[q + 8] = A[p + 5]; } }
  else {
    const A = holen(0, k, 1), B = holen(1, k + 1, 0), V = VERS[k], wo = WOELB[k] * (M ? .5 : 1), cA = mitteX(k), cB = mitteX(k + 1), vo = VOLL[k] * Math.PI * 2;
    let p = 0, q = 0;
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, ph = k % 2 ? v : 1 - v, roh = clamp(g * (1 + V) - V * ph), t = ss(0, 1, roh), u = 1 - t, m = Math.sin(t * Math.PI), an = vo * t + DREH[k] * 1.4 * m * Math.cos((v - .5) * 2.4), c = Math.cos(an), s = Math.sin(an), wz = wo * m * Math.cos((v - .5) * 5), cx = mix(cA, cB, t), eng = 1 - Math.abs(VOLL[k]) * .34 * m, wy = (k % 2 ? -1 : 1) * m * H * .035 * Math.sin(v * Math.PI);
      for (let i = 0; i <= NU; i++, p += 6, q += 9) {
        const x = (A[p] * u + B[p] * t - cx) * eng, z = A[p + 2] * u + B[p + 2] * t;
        G[q] = x * c + z * s + cx; G[q + 1] = A[p + 1] * u + B[p + 1] * t + wy; G[q + 2] = -x * s + z * c + wz;
        G[q + 6] = A[p + 3] * u + B[p + 3] * t; G[q + 7] = A[p + 4] * u + B[p + 4] * t; G[q + 8] = A[p + 5] * u + B[p + 5] * t;
      }
    }
  }
  /* erster Auftritt: das Band dreht sich herein und rollt sich zur Markise aus */
  if (k === 0 && auftritt > 0) for (let j = 0, q = 0; j <= NV; j++) { const v = j / NV, an = auftritt * (.5 + 1.5 * v), c = Math.cos(an), s = Math.sin(an); for (let i = 0; i <= NU; i++, q += 9) { const x = G[q], z = G[q + 2]; G[q] = x * c + z * s; G[q + 2] = -x * s + z * c; } }
  /* Atem der Markise: eine Welle läuft durch den Volant */
  if (k === 0 && atem > 0) { const a = atem * (1 - clamp(g * 3)) * (M ? 7 : 13); if (a > .05) for (let j = Math.round(NV * .3); j <= NV; j++) { const w = a * ((j / NV - .3) / .7) ** 2, q0 = j * C * 9; for (let i = 0, q = q0; i <= NU; i++, q += 9) G[q + 2] += w * Math.sin(i / NU * 9 - uhr * 1.9); } }
  /* Delle unter Finger oder Maus: das Metall gibt nach, die Spiegelung bricht */
  if (druck.a > .01) { const R2 = M ? 5200 : 15000, a = druck.a * (M ? 9 : 15); for (let q = 0; q < NN * 9; q += 9) { const dx = G[q] - druck.x, dy = G[q + 1] - druck.y, d = 1 + (dx * dx + dy * dy) / R2; if (d < 9) G[q + 2] -= a / (d * d); } }
  /* echte Normalen aus den Nachbarn */
  const C9 = C * 9;
  for (let j = 0, q = 0; j <= NV; j++) { const o = j ? C9 : 0, n = j < NV ? C9 : 0;
    for (let i = 0; i <= NU; i++, q += 9) { const l = i ? 9 : 0, r = i < NU ? 9 : 0;
      const ax = G[q + r] - G[q - l], ay = G[q + r + 1] - G[q - l + 1], az = G[q + r + 2] - G[q - l + 2], bx = G[q - o] - G[q + n], by = G[q - o + 1] - G[q + n + 1], bz = G[q - o + 2] - G[q + n + 2];
      const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, e = 1 / (Math.sqrt(x * x + y * y + z * z) || 1);
      G[q + 3] = x * e; G[q + 4] = y * e; G[q + 5] = z * e; } }
}
function randBauen(d) {
  const G = gitter;
  for (let n = 0, o = 0; n < RN; n++) {
    const a = rRand[n] * 9, b = rRand[(n + 1) % RN] * 9, c = rRand[(n + RN - 1) % RN] * 9, nx = G[a + 3], ny = G[a + 4], nz = G[a + 5];
    let tx = G[b] - G[c], ty = G[b + 1] - G[c + 1], tz = G[b + 2] - G[c + 2], x = ty * nz - tz * ny, y = tz * nx - tx * nz, z = tx * ny - ty * nx; const e = -1 / (Math.hypot(x, y, z) || 1); x *= e; y *= e; z *= e;
    for (const s of [d, -d]) { rand[o] = G[a] + nx * s; rand[o + 1] = G[a + 1] + ny * s; rand[o + 2] = G[a + 2] + nz * s; rand[o + 3] = x; rand[o + 4] = y; rand[o + 5] = z; rand[o + 6] = 9; rand[o + 7] = 9; rand[o + 8] = 1; o += 9; }
  }
}

/* ---------- Text auf dem Blech ---------- */
const schilder = []; $$('.auf').forEach(u => { const k = secs.indexOf(u.closest('.s')), n = +u.dataset.teile; $$('li', u).forEach((li, i) => schilder.push({ li, k, i, n })); });
const sonnenb = document.createElement('a'); sonnenb.className = 'mitte'; sonnenb.target = '_blank'; sonnenb.rel = 'noopener'; sonnenb.tabIndex = -1; sonnenb.setAttribute('aria-hidden', 'true'); pins[2].append(sonnenb);
function schilderMessen() {
  for (const s of schilder) { const b = box[s.k]; let w, h;
    if (s.k === 3) { w = Math.min(b.w, 860); h = Math.min(b.h * .97, M ? 860 : 640) / 6; }
    else if (s.k === 5) { w = Math.min(b.w * .98, 680); h = Math.min(b.h * .93, M ? 760 : 600) / 4; }
    else if (M) { w = Math.min(b.w * .96, 680); h = Math.min(b.h * .97 / 3, 270); }
    else { w = Math.min(b.w / 3 * .985, 440); h = Math.min(b.h * .9, w * 1.1); }
    s.li.style.width = w + 'px'; s.li.style.height = h + 'px'; s.w = w; s.h = h; }
  const ph = Math.min(box[2].h * .84, M ? W * 1.16 : 620), pw = ph * .462; Object.assign(sonnenb.style, { width: pw + 'px', height: ph + 'px', left: (W - pw) / 2 + 'px', top: H / 2 - box[2].y - ph / 2 + 'px' });
}
function schildSetzen(k, dy) {
  const G = gitter, quer = k === 4 && !M;
  for (const s of schilder) { if (s.k !== k) continue;
    let i0 = 0, i1 = NU, j0 = 0, j1 = NV; if (quer) { i0 = NU / s.n * s.i; i1 = i0 + NU / s.n; } else if (k === 5) { j0 = NV / 8 + s.i * NV * 3 / 16; j1 = j0 + NV * 3 / 16; } else { j0 = NV / s.n * s.i; j1 = j0 + NV / s.n; if (k === 3) { const q = NV / s.n / 4; j0 += q; j1 -= q; } }
    const a = (j0 * C + i0) * 9, b = (j0 * C + i1) * 9, c = (j1 * C + i0) * 9, d = (j1 * C + i1) * 9, e = [0, 1, 2].map(n => (G[a + n] + G[b + n] + G[c + n] + G[d + n]) / 4);
    let X = [0, 1, 2].map(n => G[b + n] - G[a + n]), Y = [0, 1, 2].map(n => G[c + n] - G[a + n]); const lx = Math.hypot(...X), ly = Math.hypot(...Y); X = X.map(v => v / lx); Y = Y.map(v => v / ly);
    const Zx = X[1] * -Y[2] + X[2] * Y[1], Zy = X[2] * -Y[0] + X[0] * Y[2], Zz = X[0] * -Y[1] + X[1] * Y[0];
    if (k === 3) { const m = ((j0 + j1) / 2 * C + NU / 2) * 9 | 0; e[2] = G[m - m % 9 + 2]; }
    const f = v => v.toFixed(5);
    s.li.style.transform = `matrix3d(${f(X[0])},${f(-X[1])},${f(X[2])},0,${f(Y[0])},${f(-Y[1])},${f(Y[2])},0,${f(Zx)},${f(-Zy)},${f(Zz)},0,${(e[0] + W / 2).toFixed(2)},${(H / 2 - e[1] + dy).toFixed(2)},${(e[2] + (k === 5 ? 9 : 5)).toFixed(2)},1) translate(-50%,-50%)`;
  }
}

/* ---------- Eingaben ---------- */
const neig = { x: 0, y: 0 }, nz = { x: 0, y: 0 };
let heiss = null, heissA = 0, spotI = 0, spotWahl = -1, spotA = 0, klappZ = 0, sm = null, letzte = 0, laeuft = false, scrollY_ = 0, altY = 0, introT = -1;
if (zeiger.matches && !ruhe.matches) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; nz.x = clamp(e.clientX / W * 2 - 1, -1, 1); nz.y = clamp(e.clientY / H * 2 - 1, -1, 1); tasten(e.clientX, e.clientY, .8); }, { passive: true });
function tasten(x, y, a) { druck.tx = x - W / 2; druck.ty = H / 2 - y; if (druck.a < .02) { druck.x = druck.tx; druck.y = druck.ty; } druck.z = a; druck.bis = performance.now() + 700; wecken(); }
if (!ruhe.matches) for (const n of ['touchstart', 'touchmove']) addEventListener(n, e => { const p = e.touches[0]; tasten(p.clientX, p.clientY, 1); }, { passive: true });
for (const s of schilder) { const an = () => { heiss = s; wecken(); }, aus = () => { if (heiss === s) { heissAus = s; heiss = null; } wecken(); };
  s.li.addEventListener('pointerenter', an); s.li.addEventListener('pointerleave', aus); s.li.addEventListener('pointercancel', aus); s.li.addEventListener('focusin', an); s.li.addEventListener('focusout', aus); }
let heissAus = null;
const SPOT = [[.03, .672, .955, .727], [.03, .726, .70, .784], [.03, .795, .86, .885], [.03, .603, .492, .668]];
const finden = $$('.finden li'); finden.forEach((li, i) => { const b = li.firstElementChild; b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { spotWahl = i; wecken(); } }); b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { spotWahl = -1; wecken(); } }); b.addEventListener('click', () => { spotWahl = i; wecken(); }); b.addEventListener('focus', () => { spotWahl = i; wecken(); }); });
const namen = $$('.namen li');
const brief = pins[7]; brief.addEventListener('focusin', () => { klappZ = 1; wecken(); }); brief.addEventListener('focusout', () => { klappZ = 0; wecken(); });
if (zeiger.matches) $$('.k', brief).forEach(b => { b.addEventListener('pointerenter', () => { klappZ = 1; wecken(); }); b.addEventListener('pointerleave', () => { klappZ = brief.contains(document.activeElement) ? 1 : 0; wecken(); }); });
/* seitlich ziehen in den Mustern: bewegt die Seite, sonst nichts */
{ let x0 = null, y0, zog = false; const p = stapel, da = () => { const l = lage(scrollY); return (l.k === 2 && l.g < .3) || (l.k === 1 && l.g > .8); };
  p.addEventListener('dragstart', e => { if (da()) e.preventDefault(); });
  p.addEventListener('pointerdown', e => { zog = false; if (!da()) return; x0 = e.clientX; y0 = scrollY; zog = false; });
  addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 8) zog = true; if (zog) { const l = HALT[2] * H; scrollTo({ top: clamp(y0 - dx * l / (BILDER - 1) / (sonnenb.offsetWidth * 1.2), tops[2], tops[2] + l), behavior: 'instant' }); } }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x0 = null; });
  p.addEventListener('click', e => { if (zog) { e.preventDefault(); e.stopPropagation(); zog = false; return; } if (!da() || e.target.closest('a')) return; const b = sonnenb.getBoundingClientRect(); if (e.clientY < b.top || e.clientY > b.bottom) return; zuBild(namK + Math.round((e.clientX - W / 2) / (b.width * 1.2)), 'smooth'); }, true); }
function zuBild(i, wie) { scrollTo({ top: tops[2] + HALT[2] * H * clamp(i, 0, BILDER - 1) / (BILDER - 1), behavior: ruhe.matches ? 'instant' : wie }); }
/* Tastatur: der angesprungene Abschnitt kommt in Ruhelage */
document.addEventListener('focusin', e => { const k = secs.findIndex(s => s.contains(e.target)); if (k < 0) return; if (k === 2 && e.target.closest('.namen')) { const i = namen.indexOf(e.target.closest('li')); if (i !== namK || lage(scrollY).k !== 2) zuBild(i, 'instant'); return; } const l = lage(scrollY); if (l.k !== k || l.g > 0) scrollTo({ top: tops[k] + HALT[k] * H * .6, behavior: 'instant' }); });
addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - altY) > 6) { kopf.classList.toggle('weg', y > altY && y > 40); altY = y; } wecken(); }, { passive: true });

/* ---------- Ablauf ---------- */
function lage(y) {
  let k = 0; while (k < N - 1 && y >= tops[k + 1]) k++;
  if (k === N - 1) return { k, g: 0, h: 1 };
  const a = HALT[k] * H, d = y - tops[k]; return d <= a ? { k, g: 0, h: a ? clamp(d / a) : 1 } : { k, g: (d - a) / (UEB * H), h: 1 };
}
let ruheK = -1, altHoch = 0, offen = false; const txte = pins.map(p => $$('.txt,.auf,.namen,.mitte,footer', p)), deck = new Array(N).fill(-1);
function texte(l) {
  for (let k = 0; k < N; k++) {
    let o = 0; if (k === l.k) o = 1 - ss(.05, .32, l.g); else if (k === l.k + 1) o = ss(.70, .96, l.g);
    if (ruhe.matches) o = k === (l.g > .5 ? l.k + 1 : l.k) ? 1 : 0;
    o = Math.round(o * 100) / 100; if (deck[k] === o) continue; deck[k] = o;
    for (const t of txte[k]) { t.style.opacity = o; t.style.pointerEvents = o < .4 ? 'none' : ''; }
    if (k >= 3 && k <= 5) for (const s of schilder) if (s.k === k) s.li.style.pointerEvents = o < .4 ? 'none' : '';
  }
}
let wach = 0; for (const n of ['pointermove', 'touchstart', 'scroll']) addEventListener(n, () => { if (scrollY < innerHeight * .4) wach = performance.now(); }, { passive: true });
function wecken() { if (!laeuft && !document.hidden) { laeuft = true; letzte = 0; requestAnimationFrame(bild); } }
document.addEventListener('visibilitychange', wecken);
const messung = []; let navK = -1, namK = -1, findK = -2;
function bild(t) {
  const roh = letzte ? t - letzte : 16.7, dt = Math.min(roh, 60) / 1000, erst = !letzte; letzte = t; scrollY_ = scrollY;
  if (!erst) tempo(roh);
  if (sm === null) sm = scrollY_;
  const still = ruhe.matches, z = still ? 1 : 1 - Math.exp(-dt * 11); let aktiv = false;
  const zu = (a, b, e, f = z) => { const n = a + (b - a) * f; if (Math.abs(b - n) < e) return b; aktiv = true; return n; };
  sm = Math.abs(scrollY_ - sm) > H * 2.5 ? scrollY_ : zu(sm, scrollY_, .3);
  neig.x = zu(neig.x, nz.x, .002, z * .5); neig.y = zu(neig.y, nz.y, .002, z * .5); klappe = zu(klappe, klappZ, .004, z * .7);
  if (still) rolle = 1; else if (introT !== -2) { if (introT < 0) introT = t; const f = clamp((t - introT) / 1500), e = 1 - Math.pow(1 - f, 3.2); rolle = mix(.10, 1, e); auftritt = (1 - e) * 1.15; if (f < 1) aktiv = true; else { introT = -2; auftritt = 0; } }
  /* Licht: folgt dem Scrollen, seiner Geschwindigkeit und dem Finger */
  uhr += dt; geschw = zu(geschw, still ? 0 : clamp((scrollY_ - sm) / H * 2.2, -1, 1), .002, z * .6);
  if (druck.tx !== undefined) { druck.x = zu(druck.x, druck.tx, .5, z * 1.2 > 1 ? 1 : z * 1.2); druck.y = zu(druck.y, druck.ty, .5, z * 1.2 > 1 ? 1 : z * 1.2); }
  if (druck.z && t > druck.bis) druck.z = 0; else if (druck.z) aktiv = true; druck.a = zu(druck.a, druck.z, .008, z * .55);
  licht.x = zu(licht.x, druck.z ? clamp(druck.x / W * 2, -1, 1) : 0, .003, z * .4); licht.y = zu(licht.y, druck.z ? clamp(druck.y / H * 2, -1, 1) : 0, .003, z * .4);
  const oben = !still && scrollY_ < H * .4 && t - wach < 9000; atem = zu(atem, oben ? 1 : 0, .004, z * .12); if (atem > 0) aktiv = true;
  let l = lage(sm); const echt = lage(scrollY_); texte(echt);
  if (still) { if (l.g > .5) l = { k: l.k + 1, g: 0, h: 1 }; else l = { k: l.k, g: 0, h: l.k === 2 ? l.h : 1 }; if (l.k !== ruheK) { if (ruheK >= 0) { cv.style.transition = 'none'; cv.style.opacity = 0; requestAnimationFrame(() => { cv.style.transition = ''; cv.style.opacity = 1; }); } ruheK = l.k; } }
  /* Zustand der Bedienelemente */
  const nk = echt.g > .5 ? echt.k + 1 : echt.k; if (nk !== navK) { navK = nk; $$('nav a').forEach(a => a.classList.toggle('da', a.hash === '#' + kenn[nk])); if (nk !== 1) spotWahl = -1; }
  const x = clamp((l.k === 2 ? l.h : l.k > 2 ? 1 : 0) * (BILDER - 1), 0, BILDER - 1), n0 = Math.min(BILDER - 2, Math.floor(x)), shift = still ? Math.round(x) : n0 + ss(.12, .88, x - n0), akt = Math.round(shift);
  if (akt !== namK) { namK = akt; namen.forEach((e, i) => e.classList.toggle('an', i === akt)); sonnenb.href = $('a', namen[akt]).href; }
  const si = spotWahl >= 0 ? spotWahl : l.k === 1 ? Math.min(3, Math.floor(l.h * 4.2 - .15)) : -1, zeigen = l.k === 1 && l.g < .1 && si >= 0; if (si >= 0) spotI = si; spotA = zu(spotA, zeigen ? 1 : 0, .01, z * .8);
  if ((l.k === 1 ? si : -1) !== findK) { findK = l.k === 1 ? si : -1; finden.forEach((e, i) => e.classList.toggle('an', i === findK)); }
  heissA = zu(heissA, heiss ? 1 : 0, .01, z);
  mischen(l.k, l.g, l.h);
  const hs = heiss || heissAus;
  if (heissA > 0 && hs && hs.k === l.k && l.g === 0 && zeiger.matches && hs.k === 3) { const per = NV / 6, a = hs.i * per; for (let j = a; j <= a + per; j++) { const e = 9 * heissA * Math.pow(Math.sin((j - a) / per * Math.PI), .5); for (let i = 0, q = j * C * 9; i < C; i++, q += 9) gitter[q + 2] += e; } }
  if (l.k >= 3 && l.k <= 5) schildSetzen(l.k, 0);
  if (l.k >= 2 && l.k <= 4 && l.g > .5) schildSetzen(l.k + 1, 0);
  const hoch = clamp(scrollY_ - tops[N - 1], 0, ueber); if (hoch !== altHoch) { altHoch = hoch; pins[N - 1].style.transform = hoch ? `translateY(${-hoch}px)` : ''; }
  malen(l, shift, hs, hoch);
  if (!offen) { offen = true; root.classList.remove('warte'); setTimeout(() => { aufwaermen(); ladeBilder(); }, 60); }
  if (aktiv && !document.hidden) requestAnimationFrame(bild); else { laeuft = false; }
}
/* alle Formen einmal rechnen, solange niemand scrollt: so ruckelt der erste Übergang nicht */
async function aufwaermen() { for (let k = 0; k < N - 1; k++) { await naechstes(); const a = auftritt, b = atem; auftritt = atem = 0; mischen(k, .5, 1); auftritt = a; atem = b; schluessel[0] = schluessel[1] = ''; wecken(); } }
function tempo(ms) { /* wird es zäh, rechnet die Szene mit weniger Bildpunkten */
  if (ms > 200) return; messung.push(ms); if (messung.length < 24) return;
  const m = messung.slice().sort((a, b) => a - b)[14]; messung.length = 0;
  if (m > 24 && stufe < stufen.length - 1) { stufe++; const d = Math.min(devicePixelRatio || 1, stufen[stufe]); cv.width = Math.round(W * d); cv.height = Math.round(HC * d); }
}
function malen(l, shift, hs, hoch) {
  if (gl.isContextLost()) return;
  const k = l.k, g = ss(0, 1, l.g), d = mix(DICK[k], DICK[Math.min(k + 1, N - 1)], g) / 2 * (M ? .8 : 1);
  randBauen(d);
  gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, gitter); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, rand);
  const nah = Math.max(60, D - 1000), fern = D + 2600, u = P1.u, wand = M ? 85 : 190;
  if (!SW) { SW = 192; SH = Math.max(96, Math.min(400, Math.round(192 * HC / W))); if (W > HC) { SH = 160; SW = Math.min(400, Math.round(160 * W / HC)); }
    for (let i = 0; i < 2; i++) { ft[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ft[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SW, SH, 0, gl.RED, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); fbo[i] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[i]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft[i], 0); } }
  const sheet = () => { gl.useProgram(P1.p); gl.uniform4f(u.uV, 2 * D / W, 2 * D / HC, D, 1 - H / HC); gl.uniform2f(u.uZ, (fern + nah) / (fern - nah), -2 * fern * nah / (fern - nah)); gl.uniform1f(u.uDick, d); gl.uniform1f(u.uHoch, hoch); gl.uniform1i(u.uA, 2); gl.uniform1i(u.uF, 3); };
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, fotos); gl.activeTexture(gl.TEXTURE0);
  /* Schatten auf der Wand */
  gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.viewport(0, 0, SW, SH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  sheet(); gl.uniform1f(u.uSchatten, wand); gl.uniform1f(u.uSeite, 0); gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.useProgram(PB.p); gl.bindVertexArray(qvao); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(PB.u.uS, 0);
  const weit = M ? 1.25 : 1.5;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[1]); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform2f(PB.u.uR, weit / SW, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.bindTexture(gl.TEXTURE_2D, ft[1]); gl.uniform2f(PB.u.uR, 0, weit / SH); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
  /* Blech */
  gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); sheet(); gl.uniform1f(u.uSchatten, 0); gl.uniform1f(u.uD, D);
  gl.uniform1f(u.uStr, k === 0 ? 1 - ss(.1, .75, l.g) : 0);
  gl.uniform1f(u.uPic, !geladen ? 0 : k === 0 ? ss(.6, .92, l.g) : k === 1 ? 1 : k === 2 ? 1 - ss(.06, .4, l.g) : 0);
  gl.uniform1f(u.uFoto, !fotoDa ? 0 : k === 5 ? ss(.6, .95, l.g) : k === 6 ? 1 - ss(.05, .35, l.g) : 0);
  gl.uniform1f(u.uShift, shift); gl.uniform1f(u.uDa, geladen); const lx = licht.x * .9 + Math.sin(sm / H * 2.1) * .55 - auftritt * 1.6 + geschw * .5, ly = licht.y * .6 + geschw * .7 + Math.sin(sm / H * 1.3 + uhr * (atem > 0 ? .0 : 0)) * .25 + Math.sin(uhr * .8) * .22 * atem;
  gl.uniform3f(u.uL, lx, ly, Math.sin(sm / H * 1.7) * .3 + geschw * .4); gl.uniform4f(u.uFinger, druck.x, druck.y - hoch, 170, druck.a); gl.uniform1f(u.uRuhig, mix(k === 0 ? .9 : .66, 1, Math.sin(clamp(l.g) * Math.PI)));
  let hu = [0, 0, 0, 0]; if (hs && hs.k === k) hu = hs.k === 4 && !M ? [hs.i / 3, (hs.i + 1) / 3, 0, 1] : hs.k === 5 ? [0, 1, 1 / 8 + hs.i * 3 / 16, 1 / 8 + (hs.i + 1) * 3 / 16] : [0, 1, hs.i / hs.n, (hs.i + 1) / hs.n];
  gl.uniform4fv(u.uHot, hu); gl.uniform1f(u.uHotA, l.g < .15 ? heissA : 0); gl.uniform4fv(u.uSpot, SPOT[spotI]); gl.uniform1f(u.uSpotA, spotA);
  gl.bindVertexArray(vao); gl.uniform1f(u.uRand, 0); gl.enable(gl.CULL_FACE); gl.frontFace(gl.CCW);
  gl.uniform1f(u.uSeite, 1); gl.cullFace(gl.BACK); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.uniform1f(u.uRand, .2); gl.uniform1f(u.uSeite, -1); gl.cullFace(gl.FRONT); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.disable(gl.CULL_FACE); gl.uniform1f(u.uRand, 1); gl.uniform1f(u.uSeite, 0); gl.bindVertexArray(rvao); gl.drawElements(gl.TRIANGLES, RN * 6, gl.UNSIGNED_SHORT, 0);
  /* Wand zuletzt: nur dort, wo kein Blech steht */
  gl.depthFunc(gl.LEQUAL); gl.useProgram(PW.p); gl.bindVertexArray(qvao); const w = PW.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform1i(w.uS, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, noise); gl.uniform1i(w.uN, 1); gl.activeTexture(gl.TEXTURE0);
  gl.uniform2f(w.uG, W, HC); gl.uniform3f(w.uL, lx * .8, ly * .6, 0); gl.uniform1f(w.uOff, sm * .12 + hoch); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindVertexArray(null);
}

cv.addEventListener('webglcontextlost', e => e.preventDefault());
cv.addEventListener('webglcontextrestored', () => { try { initGL(); wecken(); ladeBilder(); } catch (_) { ohneSzene(); } });
try { initGL(); } catch (e) { console.error(e); ohneSzene(); return; }
let altW = 0, altH = 0; const neu = () => { const w = root.clientWidth, h = stapel.offsetHeight; if (w === altW && h === altH && HC === cv.clientHeight) return; if (altW) { SW = 0; } const l = altW ? lage(scrollY) : null; altW = w; altH = h; messen(); if (l && l.k) scrollTo({ top: tops[l.k] + (l.g ? HALT[l.k] + l.g * UEB : l.h * HALT[l.k]) * H, behavior: 'instant' }); sm = null; };
const los = () => { neu(); addEventListener('resize', neu); if (location.hash) { const k = kenn.indexOf(location.hash.slice(1)); if (k >= 0) scrollTo({ top: tops[k], behavior: 'instant' }); } };
const schrift = document.fonts ? Promise.all([document.fonts.load('760 40px Archivo'), document.fonts.load('400 17px Archivo')]) : Promise.resolve(); schrift.then(los, los);
ruhe.addEventListener('change', () => { ruheK = -1; cv.style.opacity = 1; deck.fill(-1); wecken(); });
window.__szene = { stufe: () => stufen[stufe], form: () => lage(scrollY), tops: () => tops, halt: HALT };
})();
