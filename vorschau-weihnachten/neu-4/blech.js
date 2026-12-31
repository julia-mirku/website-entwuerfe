(() => {
'use strict';
const root = document.documentElement, bahn = document.querySelector('.bahn'), huelle = document.querySelector('.buehne');
if (!bahn || !huelle) return;
const cv = huelle.firstElementChild, ruhe = matchMedia('(prefers-reduced-motion:reduce)'), maus = matchMedia('(hover:hover) and (pointer:fine)');
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, PI = Math.PI;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
let gl = null;
try { gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (_) {}
const ohne = () => { root.classList.remove('band-da'); huelle.style.display = 'none'; };
if (!gl) { ohne(); return; }
const FA = (window.FARBE || {}).szene || {}, g3 = (n, d) => 'vec3(' + (FA[n] || d).map(v => (+v).toFixed(4)).join(',') + ')';
const FS_ = (window.FARBE || {}).seite || {}, hx = (n, d, p = 1, m = 1) => { const h = FS_[n] || d; return 'vec3(' + [1, 3, 5].map(i => (Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, p) * m).toFixed(4)).join(',') + ')'; };
const NU = 24, C = NU + 1, RMAX = 420, VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; layout(location=3) in float aM;
uniform vec4 uV; uniform vec2 uZ; uniform float uSchatten;
out vec3 vP,vN; out vec2 vU; out float vM;
void main(){ vec3 p=aP; vP=p; vN=aN; vU=aU; vM=aM;
  if(uSchatten>.5){float d=max(p.z+uSchatten,0.);p=vec3(p.xy+vec2(.30,-.42)*d,-uSchatten);}
  float w=uV.z-p.z; gl_Position=vec4(p.x*uV.x,p.y*uV.y-uV.w*w,uZ.x*w+uZ.y,w); }`;
const FS = `#version 300 es
precision highp float; in vec3 vP,vN; in vec2 vU; in float vM; out vec4 o; uniform sampler2D uM;
uniform float uSchatten,uD,uKante; uniform vec3 uL,uRiss; uniform vec4 uFinger;
float band(float x,float m,float b,float s){return smoothstep(b+s,b-s,abs(x-m));}
vec3 halle(vec3 r){
  float h=r.y+.10*sin(r.x*2.2+uL.x*1.6);
  vec3 c=mix(${g3('halleU',[.015,.07,.05])},${g3('halleO',[.20,.33,.24])},smoothstep(-.10,.06,h));
  c+=${g3('horizont',[.55,.62,.42])}*smoothstep(.0,.05,h)*smoothstep(.34,.05,h)*.55;
  if(r.y>.03){vec2 q=r.xz/r.y;
    c+=vec3(1.,.93,.92)*(1.9*band(q.y,.55+uL.y*.5,.17,.05)*band(q.x,uL.x*1.3,1.7,.5)+1.1*band(q.y,1.25+uL.y*.5,.07,.03)*band(q.x,uL.x*1.3+.3,1.5,.5)+.8*band(q.x,uL.x*2.2+.9,.09,.04)*band(q.y,1.,1.2,.4));}
  if(r.x<-.05){vec2 q=r.yz/-r.x;c+=vec3(1.,.91,.90)*1.2*band(q.x,.12+uL.z,.12,.05)*band(q.y,.8,1.2,.4);}
  if(r.x>.05){vec2 q=r.yz/r.x;c+=${g3('gegenlicht',[.75,.95,.80])}*.7*band(q.x,.05-uL.z,.07,.03)*band(q.y,.8,1.2,.4);}
  return c; }
void main(){
  if(uRiss.z>.5){float t=abs(fract(vP.x/uRiss.y)-.5)*2.; if(vP.y<uRiss.x+t*uRiss.y*.62)discard;}
  if(uSchatten>.5){o=vec4(1.);return;}
  vec3 V=normalize(vec3(0.,0.,uD)-vP),n=normalize(vN); float vorn=1.; if(dot(n,V)<0.){n=-n;vorn=0.;}
  float still=smoothstep(.965,.999,n.z);
  vec3 alb=mix(${hx('papier2','#FFF3D0')},${g3('blech',[1,.785,.10])},vorn);
  vec3 L=normalize(vec3(-.38+uL.x*.30,.62+uL.y*.2,.72)); float hw=smoothstep(.05,1.,clamp(dot(n,L)*.62+.42,0.,1.));
  vec3 tief=mix(${hx('papier2','#FFF3D0',3,.62)},mix(${g3('tief',[.30,.17,.05])},vec3(.90,.80,.70),.55),vorn);
  vec3 rampe=mix(tief,vec3(1.03,1.,1.),hw); rampe=mix(rampe,rampe*vec3(1.,.90,.89),(1.-hw)*vorn);
  float ao=vU.y,f=.045+.95*pow(1.-max(dot(n,V),0.),5.);
  vec3 r=reflect(-V,n),sp=halle(r);
  vec3 c=alb*rampe*mix(${g3('falte',[.45,.28,.12])},vec3(1.),ao);
  float g=dot(sp,vec3(.3,.5,.2))*(f*.9+mix(.23,.07,still))*ao; c=mix(c,vec3(1.,.965,.96),clamp(g*1.75,0.,.9));
  c=mix(c,c*mix(${hx('papier2','#FFF3D0',2,.86)},${g3('unten',[.74,.66,.46])},vorn),(1.-still)*.6*smoothstep(.03,-.10,r.y));
  c=mix(c,alb,still*.6);
  float tinte=vM<0.||uKante>.5?0.:texture(uM,vec2(vM/100.,vU.x)).r*vorn; c=mix(c,${hx('tinte','#0d2419')}*(.7+.5*hw),tinte*.94);
  if(uFinger.w>0.){vec3 d=uFinger.xyz-vP;float e=length(d.xy);vec3 hv=normalize(normalize(d)+V);
    float s=pow(max(dot(n,hv),0.),70.)*.45+exp(-e*e/14000.)*.16;c=mix(c,vec3(1.,.97,.965),clamp(s*uFinger.w,0.,.75));}
  if(uKante>.5)c=mix(${g3('blech',[1,.785,.10])}*.72,vec3(1.,.94,.93),clamp(.25+dot(sp,vec3(.5)),0.,1.));
  o=vec4(c,1.); }`;
const VQ = `#version 300 es
layout(location=0) in vec2 a; out vec2 v; void main(){v=a*.5+.5;gl_Position=vec4(a,.9999,1.);}`;
const FW = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uS,uN; uniform vec4 uG; uniform vec3 uL;
void main(){
  float y=(1.-v.y)*uG.y; vec2 t=vec2(v.x*uG.x,y+uG.z)/300.; float h=texture(uN,t).r,k=texture(uN,t+vec2(.006,-.006)).r;
  float hs=uL.z; vec2 q=(vec2(v.x,1.-(y+uG.w)/hs)-vec2(.36+uL.x*.10,.80+uL.y*.06))*vec2(uG.x/hs*.62,.86);
  vec3 c=mix(${g3('wandU',[.016,.088,.062])},${g3('wandO',[.110,.360,.250])},exp(-dot(q,q)*1.7)); c*=1.+(h-k)*.07+(h-.5)*.035;
  float s=texture(uS,v).r; c*=1.-s*.68; float w=texture(uS,v+vec2(.035,.045)).r*(1.-s); c+=${g3('widerschein',[.34,.24,.03])}*w*.14;
  o=vec4(c,1.); }`;
const FB = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uS; uniform vec2 uR;
void main(){float s=0.,g=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/11.);s+=texture(uS,v+uR*float(i)).r*w;g+=w;}o=vec4(s/g);}`;
let P1, PW, PB, vao, qvao, kvao, vb, kb, mb, skala, noise, fbo = [], ft = [], SW = 0, SH = 0;
const G = new Float32Array(RMAX * C * 8), K = new Float32Array(RMAX * 4 * 8), MA = new Float32Array(RMAX * C);
function prog(v, f) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x)); }
  gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
  return { p, u };
}
function initGL() {
  P1 = prog(VS, FS); PW = prog(VQ, FW); PB = prog(VQ, FB);
  const netz = (daten, ix) => { const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, daten.byteLength, gl.DYNAMIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); return [a, b]; };
  const ix = new Uint16Array((RMAX - 1) * NU * 6), kx = new Uint16Array((RMAX - 1) * 12); let q = 0;
  for (let j = 0; j < RMAX - 1; j++) for (let i = 0; i < NU; i++) { const a = j * C + i, b = a + C; ix[q++] = a; ix[q++] = b; ix[q++] = a + 1; ix[q++] = a + 1; ix[q++] = b; ix[q++] = b + 1; }
  q = 0; for (let j = 0; j < RMAX - 1; j++) for (const s of [0, 2]) { const a = j * 4 + s, b = a + 4; kx[q++] = a; kx[q++] = b; kx[q++] = a + 1; kx[q++] = a + 1; kx[q++] = b; kx[q++] = b + 1; }
  [vao, vb] = netz(G, ix); [kvao, kb] = netz(K, kx);
  gl.vertexAttrib1f(3, -1); mb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, mb); gl.bufferData(gl.ARRAY_BUFFER, MA.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  skala = gl.createTexture(); teilung();
  qvao = gl.createVertexArray(); gl.bindVertexArray(qvao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  const S = 256, d = new Float32Array(S * S), px = new Uint8Array(S * S); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const [f, a] of [[8, .30], [26, .30], [64, .24], [128, .16]]) { const g = Array.from({ length: f * f }, rnd);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x / S * f, Y = y / S * f, x0 = X | 0, y0 = Y | 0, tx = ss(0, 1, X - x0), ty = ss(0, 1, Y - y0), H = (a, b) => g[(b % f) * f + a % f]; d[y * S + x] += a * mix(mix(H(x0, y0), H(x0 + 1, y0), tx), mix(H(x0, y0 + 1), H(x0 + 1, y0 + 1), tx), ty); } }
  for (let k = 0; k < px.length; k++) px[k] = clamp((d[k] - .5) * 2 + .5) * 255;
  noise = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, noise); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, S, S, 0, gl.RED, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  SW = 0; gl.enable(gl.DEPTH_TEST);
}
function teilung() {
  const da = !!bahn.querySelector('[data-form=massband]'), c = document.createElement('canvas'), w = c.width = da ? 4096 : 2, h = c.height = da ? 200 : 2, x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff';
  if (da) { x.font = '760 82px Archivo, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i <= 100; i++) { const X = clamp(i / 100 * w, 4, w - 4), l = i % 10 ? i % 5 ? 30 : 46 : 62, b = i % 10 ? 5 : 8; x.fillRect(X - b / 2, 0, b, l); if (i % 5 === 0) x.fillRect(X - 2.5, h - (i % 10 ? 16 : 28), 5, 30); if (i % 10 === 0) x.fillText(i, i ? i === 100 ? w - 84 : X : 34, 116); } }
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, skala); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); gl.activeTexture(gl.TEXTURE0);
}
const stufen = [2, 1.6, 1.25, 1], schwach = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
let stufe = schwach ? 2 : 0, W, H, CH, UE, D, M, segs = [], bx, bw, dpr = 1, ganz = 0;
function messen() {
  const lv = huelle.querySelector('.hoehe').offsetHeight; W = root.clientWidth; H = lv; M = W <= 900; UE = M ? 190 : 150; D = Math.max(1400, H * 1.9);
  const oben = huelle.getBoundingClientRect().top, r = bahn.getBoundingClientRect(); bx = r.left + r.width / 2 - W / 2; bw = r.width; ganz = huelle.offsetHeight;
  CH = Math.min(H + 2 * UE, ganz);
  for (const e of bahn.querySelectorAll('.tafel')) e.style.transform = '';
  let seite = +bahn.dataset.seite || 0; segs = [];
  for (const e of bahn.children) { const b = e.getBoundingClientRect(); if (!b.height) continue; const y0 = b.top - oben, s = { y0, y1: y0 + b.height, h: b.height, a: seite * PI };
    if (e.dataset.form) { s.form = e.dataset.form; s.n = s.form === 'drehung' ? 1 : s.form === 'spirale' ? 3 : 0; seite += s.n; s.gx = b.left; s.tb = [...e.querySelectorAll('[data-tafel]')].map(f => ({ f, w: f.offsetWidth, h: f.offsetHeight, k: +f.dataset.tafel })); }
    else { s.k = [y0, ...[...e.querySelectorAll('.falz')].filter(f => f.offsetHeight || f.offsetWidth).map(f => f.getBoundingClientRect().top - oben), y0 + b.height]; s.lepo = e.dataset.lepo !== undefined;
      if (s.lepo) s.tf = [...e.querySelectorAll('.tafel')].map(f => { const q = f.getBoundingClientRect(); return { f, u: q.top - oben, v: q.bottom - oben, l: q.left }; }); }
    segs.push(s); }
  setzeDpr(); wecken();
}
function setzeDpr() { dpr = Math.min(devicePixelRatio || 1, stufen[stufe]); const w = Math.round(W * dpr), h = Math.round(CH * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; SW = 0; } cv.style.width = W + 'px'; cv.style.height = CH + 'px'; }
const zX = new Float32Array(RMAX), zY = new Float32Array(RMAX), zZ = new Float32Array(RMAX), dX = new Float32Array(RMAX), dY = new Float32Array(RMAX), dZ = new Float32Array(RMAX), zO = new Float32Array(RMAX);
const zM = new Float32Array(RMAX), zS = new Uint8Array(RMAX), zF = new Float32Array(RMAX), zL = new Float32Array(RMAX), zR = new Float32Array(RMAX);
let R = 0, auf = ruhe.matches ? 1 : 0, sm = null;
const zv = (x, y, z, u, v, w, o) => { if (R >= RMAX) return; zX[R] = x; zY[R] = y; zZ[R] = z; dX[R] = u; dY[R] = v; dZ[R] = w; zO[R] = o; zM[R] = -1; zS[R] = 0; zF[R] = 0; R++; };
const zeile = (x, y, z, a, e, t, o) => zv(x, y, z, Math.cos(a) * bw / 2 * e, 0, Math.sin(a) * bw / 2 * e * t, o);
function anschluss(C, T, W, y1, n, k, kante = .9) { const B = [0, y1, 0], b1 = C.map((c, i) => c + T[i]), b2 = [0, y1 - k, 0];
  for (let j = 1; j <= n; j++) { const t = j / n, u = 1 - t, q = ss(0, kante, t), P = i => u * u * u * C[i] + 3 * u * u * t * b1[i] + 3 * u * t * t * b2[i] + t * t * t * B[i]; zv(P(0), P(1), P(2), mix(W[0], bw / 2, q), W[1] * (1 - q), W[2] * (1 - q), 1); } }
function legen(e, P0, U, V, w, h, ox, oy) { const s = (p, t) => { const q = t - p[2] / D; return [p[0] + ox * q, p[1] + oy * q, 0, q].map(v => +v.toFixed(7)); }; const a = s(U.map(v => v / w), 0), b = s(V.map(v => v / h), 0), c = s(P0, 1); e.style.transform = `matrix3d(${a},${b},0,0,1,0,${c})`; }
function bauen(sy) {
  const oben = sy - UE - 260, unten = sy + H + UE + 260, mitte = sy + H / 2, flach = Math.min(.56, 330 / bw); R = 0;
  for (const s of segs) {
    if (s.y1 < oben || s.y0 > unten) continue;
    const { h, a, y0 } = s, p = ruhe.matches ? .5 : clamp((sm + H - y0) / (H + h));
    if (s.lepo) {
      const A = ruhe.matches ? 0 : Math.min(M ? 120 : 260, H * .32), K1 = s.k.length - 1, z = k => k === 0 || k === K1 ? 0 : (k % 2) * A * ss(.24, .86, Math.abs(s.k[k] - mitte) / H);
      for (let k = 0; k < K1; k++) { const u = s.k[k], v = s.k[k + 1], l = v - u, f = s.tf[k], za = z(k), zb = z(k + 1), n = 6; if (l < 1 || v < oben || u > unten) continue;
        for (let j = k ? 1 : 0; j <= n; j++) zeile(0, mix(u, v, j / n), mix(za, zb, j / n), a, 1, 0, 1);
        if (f) { const b = (zb - za) / l, c = za + (mitte - u) * b, e = f.f; if (Math.abs(b) < .004 && Math.abs(c) < 1) { if (e.style.transform) { e.style.transform = ''; e.style.setProperty('--schatten', 0); } }
          else { e.style.transformOrigin = `${(W / 2 - f.l).toFixed(2)}px ${(mitte - f.u).toFixed(2)}px`; e.style.transform = `matrix3d(1,0,0,0,0,1,0,${(-b / D).toFixed(8)},0,0,1,0,0,0,0,${(1 - c / D).toFixed(6)})`; e.style.setProperty('--schatten', clamp(b < 0 ? -b * .6 : 0, 0, .32).toFixed(3)); } } }
      continue;
    }
    if (!s.form) {
      for (let k = 0; k < s.k.length - 1; k++) { const u = s.k[k], v = s.k[k + 1], l = v - u; if (l < 1 || v < oben || u > unten) continue; const n = Math.max(2, Math.min(9, Math.round(l / 80)));
        const hier = k % 2, dort = k + 1 === s.k.length - 1 ? 0 : 1 - hier;
        for (let j = k ? 1 : 0; j <= n; j++) { const t = j / n, y = mix(u, v, t), e = s.k.length < 3 || ruhe.matches ? 0 : 2 + 13 * ss(.16, .62, Math.abs(y - mitte) / H); zeile(0, y, mix(hier, dort, t) * e, a, 1, 0, j === n && k < s.k.length - 2 ? .95 : 1); } }
      continue;
    }
    const N = M ? 52 : 72;
    if (s.form === 'rolle') {
      const e = 1 - Math.pow(1 - auf, 3), r0 = h * (M ? .30 : .31) * mix(1.06, .84, p) * mix(.7, 1, e), yc = y0 + h * (M ? .40 : .37), T = PI * 2 * 2.6 + (1 - e) * 5, gier = mix(-1.5, M ? -.80 : -.74, e) + (p - .4) * .5, x0 = M ? bw * .04 : Math.min(bw * .36, W / 2 - bw * .27), schmal = M ? .74 : .50, n1 = 110;
      for (let j = 0; j <= n1; j++) { const w = T * (1 - j / n1), r = r0 * (1 - .74 * w / T), z = r * Math.cos(w) - r0; zeile(x0 - Math.sin(gier) * z, yc - r * Math.sin(w), Math.cos(gier) * z, a + gier, schmal, 1, mix(1, .42, ss(1.2, 7, w))); }
      const n2 = 34; for (let j = 1; j <= n2; j++) { const t = j / n2, q = ss(.02, .96, t), g = gier * (1 - q); zeile(x0 * (1 - q), mix(yc, s.y1, t), Math.sin(t * PI) ** 2 * h * .12, a + g, mix(schmal, 1, q), mix(1, flach, ss(0, .9, t)), 1); }
    } else if (s.form === 'leporello') {
      const e = 1 - Math.pow(1 - auf, 3), n = 3, L = M ? bw * .43 : Math.min(bw * .245, h * .42), th = mix(1.32, mix(1.10, .50, p), e), hb = L * .86, g = mix(-1.1, M ? -.50 : -.56, e) + (p - .4) * .35, ch = L * Math.cos(th), zt = L * Math.sin(th), nx = -Math.sin(g), nz = Math.cos(g);
      const x0 = M ? bw * .02 : Math.min(bw * .295, W / 2 - bw * .23), yu = y0 + h * (M ? .74 : .80), W0 = [Math.cos(g) * hb, 0, Math.sin(g) * hb], P = k => { const z = (k % 2 ? 1 : 0) * zt; return [x0 + nx * (z - zt * .5), yu - (n - k) * ch, nz * z - (M ? 60 : 120)]; };
      for (let k = 0; k < n; k++) { const A = P(k), B = P(k + 1); for (let j = k ? 1 : 0; j <= 8; j++) { const t = j / 8; zv(mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t), ...W0, 1); }
        const f = s.tb.find(q => q.k === k); if (f) { legen(f.f, [A[0] - W0[0], A[1] - mitte, A[2] - W0[2]], W0.map(v => v * 2), [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f.w, f.h, W / 2 - s.gx, mitte - y0); f.f.style.setProperty('--schatten', k % 2 ? .38 * Math.sin(th) : 0); } }
      const B = P(n); anschluss(B, [-nx * zt * .55, ch * .45, -nz * zt * .55], W0, s.y1, 30, h * .13);
    } else if (s.form === 'locke') {
      const e = 1 - Math.pow(1 - auf, 3), r = h * (M ? .235 : .25) * mix(.55, 1, e), hw = M ? bw * .088 : bw * .060, g = (M ? -.22 : -.26) + (p - .4) * .25, tief = .22, st = hw * 2 * mix(1.05, 1.36, e) * mix(1.06, .86, p), nT = M ? 2.75 : 2.75;
      const A = [Math.cos(g) * Math.cos(tief), Math.sin(g) * Math.cos(tief), Math.sin(tief)], V = [-Math.sin(g), Math.cos(g), 0], U = [A[1] * V[2] - A[2] * V[1], A[2] * V[0] - A[0] * V[2], A[0] * V[1] - A[1] * V[0]];
      const O = [M ? -bw * .20 : bw * .05, y0 + h * (M ? .42 : .53), -r * 1.35], N1 = 150, T = PI * 2 * nT, Q = w => { const d = (T - w) / (PI * 2) * st, c = Math.cos(PI * .5 + T - w), q = Math.sin(PI * .5 + T - w); return [0, 1, 2].map(i => O[i] + A[i] * d + r * (c * V[i] + q * U[i])); };
      let C, C0; for (let j = 0; j <= N1; j++) { C0 = C; C = Q(T * j / N1); const m = ss(0, .06, j / N1); zv(...C, ...A.map(v => v * hw * mix(.55, 1, m)), 1); }
      const d = C.map((c, i) => c - C0[i]), l = Math.hypot(...d), k = r * .9; anschluss(C, d.map(v => v / l * k), A.map(v => v * hw), s.y1, 40, h * .16);
    } else if (s.form === 'blase') {
      const e = 1 - Math.pow(1 - auf, 3), B = M ? bw * .485 : Math.min(bw * .40, 470), bh = h * (M ? .56 : .60), rc = bh * .24, g = mix(1.25, M ? -.10 : -.20, e) + (p - .4) * .34, q = mix(.5, -.10, e), x0 = M ? 0 : Math.min(bw * .11, W / 2 - B - 40);
      const A = [Math.cos(g), 0, Math.sin(g)], V = [Math.sin(g) * Math.sin(q), Math.cos(q), -Math.cos(g) * Math.sin(q)], O = [x0, y0 + h * (M ? .33 : .36), -50], N = [-Math.sin(g), 0, Math.cos(g)], xz = -B * .46, tl = h * .15, hz = B * .15;
      const reihe = (t, w, x) => { const b = -bh * .10 * Math.pow(Math.abs(Math.min(t, bh) / bh * 2 - 1), 3); zv(...[0, 1, 2].map(i => O[i] + V[i] * (t - bh / 2) + A[i] * x + N[i] * b), ...A.map(v => v * w), 1); };
      for (let j = 0; j <= 12; j++) { const f = j / 12 * PI / 2; reihe(rc * (1 - Math.cos(f)), B - rc + rc * Math.sin(f), 0); }
      for (let j = 1; j <= 10; j++) reihe(mix(rc, bh - rc, j / 10), B, 0);
      for (let j = 1; j <= 12; j++) { const f = j / 12 * PI / 2; reihe(bh - rc + rc * Math.sin(f), B - rc + rc * Math.cos(f), 0); }
      for (let j = 0; j <= 14; j++) { const t = j / 14; reihe(bh + tl * t, mix(hz * 1.5, M ? 7 : 11, 1 - Math.pow(1 - t, 1.7)), xz - B * .16 * t * t); }
      const o = R - 1, C = [zX[o], zY[o], zZ[o]], d = [zX[o] - zX[o - 1], zY[o] - zY[o - 1], zZ[o] - zZ[o - 1]], l = Math.hypot(...d) || 1; anschluss(C, d.map(v => v / l * h * .10), [dX[o], dY[o], dZ[o]], s.y1, 40, h * .15, .96);
      for (const f of s.tb) { const U = A.map(v => v * f.w), Vv = V.map(v => v * f.h); legen(f.f, [O[0] - U[0] / 2 - Vv[0] / 2, O[1] - Vv[1] / 2 - mitte, O[2] - U[2] / 2 - Vv[2] / 2 + 1], U, Vv, f.w, f.h, W / 2 - s.gx, mitte - y0); }
    } else if (s.form === 'fluegel') {
      const e = 1 - Math.pow(1 - auf, 3), F = 14 / 24, B = M ? bw * .47 : Math.min(bw * .31, 350), bh = h * (M ? .57 : .64), g = mix(-.5, M ? -.08 : -.24, e) + (p - .4) * .3, x0 = M ? 0 : Math.min(bw * .20, W / 2 - B - 60), yo = y0 + h * (M ? .05 : .09), A = [Math.cos(g), 0, Math.sin(g)], z0 = M ? -150 : -110, auz = mix(2.75, mix(1.3, .55, ss(.25, .8, p)), e);
      for (let j = 0; j <= 18; j++) { zv(x0, yo + bh * j / 18, z0, ...A.map(v => v * B), 1); zF[R - 1] = F; zL[R - 1] = auz * .92; zR[R - 1] = Math.min(2.6, auz * 1.12); }
      const C = [x0, yo + bh, z0]; zv(...C, ...A.map(v => v * B * F), 1); zS[R - 1] = 1; anschluss(C, [0, h * .12, 0], A.map(v => v * B * F), s.y1, 34, h * .12);
      const br = B * F * 2, rand = br * .045, w = (br - rand * 3) / 2, hh = Math.min(w * 1.25, bh - rand * 2.4);
      for (const f of s.tb) { const x = -B * F + rand + f.k * (w + rand), P0 = [x0 + A[0] * x, yo + (bh - hh) / 2 - mitte, z0 + A[2] * x + 1]; legen(f.f, P0, A.map(v => v * w), [0, hh, 0], f.w, f.h, W / 2 - s.gx, mitte - y0); f.f.style.opacity = ss(1.9, 1.3, auz); }
    } else if (s.form === 'massband') {
      const e = 1 - Math.pow(1 - auf, 3), hw = M ? 37 : Math.min(60, bw * .054), X0 = M ? -bw * .30 : -bw * .37, Y0 = y0 + h * (M ? .44 : .56), L = (M ? 1000 : Math.min(W / 2 - 30 - X0, bw * 1.0)) * mix(.25, 1, e), hoch = h * (M ? .55 : .34), Az = M ? 46 : 66, N1 = 150, k = PI * 2 * (M ? 3.2 : 2.6), ph = (p - .4) * 3.2;
      const Q = s1 => { const n = ss(.02, .22, s1), a = Az * n * Math.sin(ph + s1 * k); return [X0 + L * s1, Y0 - hoch * s1 * s1 * .6 - hoch * .4 * s1 - a * .55, a * .84 - 30 * n]; };
      let C, C0; for (let j = 0; j <= N1; j++) { const s1 = 1 - j / N1; C0 = C; C = Q(s1); const st = -hoch * (.4 + 1.2 * s1) / L; zv(...C, -st * hw * .8, hw * .93, hw * .38 * ss(0, .2, s1), 1); zM[R - 1] = s1 * 100 * mix(.25, 1, e); }
      const d = C.map((c, i) => c - C0[i]), l = Math.hypot(...d); anschluss(C, d.map(v => v / l * (M ? bw * .26 : bw * .12)), [dX[R - 1], dY[R - 1], dZ[R - 1]], s.y1, 46, h * .26, .92);
    } else if (s.form === 'lippe') {
      const r = h * .23, w1 = PI * mix(1.75, 1.2, p), yr = y0 + h * .56, sch = bw * .012;
      for (let j = 0; j <= 30; j++) { const w = w1 * (1 - j / 30), k = 1 - .25 * w / w1; zv(0, yr - r * k * Math.sin(w), r * k * (1 - Math.cos(w)), Math.cos(a) * bw / 2, sch * w / w1, 0, mix(1, .7, ss(2, 5, w))); }
      for (let j = 1; j <= 4; j++) zeile(0, mix(yr, s.y1, j / 4), 0, a, 1, 0, 1);
    } else if (s.form === 'drehung' || s.form === 'spirale') {
      const c = mix(.40, .60, p), b = s.n > 1 ? .40 : .36, sp = s.n > 1;
      for (let j = 0; j <= N; j++) { const v = j / N, t = ss(c - b, c + b, v), m = Math.sin(v * PI); zeile(Math.sin(v * PI * 2) * bw * .02, y0 + h * v, m * (sp ? 10 : 24) * (1 - 2 * p), a + s.n * PI * t, 1 - (sp ? .62 : .40) * Math.pow(Math.sin(clamp((v - .02) / .96) * PI), 1.2), flach, 1); }
    } else if (s.form === 'schlaufe') {
      const c = mix(.38, .62, p), r = h * (M ? .33 : .35) * Math.pow(Math.sin(clamp(.12 + p * .82) * PI), .7);
      for (let j = 0; j <= N; j++) { const v = j / N, w = PI * 2 * clamp((v - c + .34) / .68), m = Math.sin(v * PI) ** 2; zeile(0, y0 + h * v + r * Math.sin(w), r * (1 - Math.cos(w)), a + (M ? .52 : .46) * m * mix(1.1, .55, p), 1 - .24 * m, .85, w > PI * 1.4 ? .8 : 1); }
    } else if (s.form === 'falten') {
      const n = 5, A = h * mix(.34, .10, ss(.12, .74, p));
      for (let j = 0; j <= n * 14; j++) { const v = j / (n * 14), f = v * n * 2, t = Math.abs((f % 2) - 1), m = Math.pow(Math.sin(v * PI), .5); zeile(0, y0 + h * v, A * (1 - t) * Math.min(1, m * 1.3), a + (M ? .34 : .24) * m * mix(1, .4, p), 1 - .08 * m, 1, mix(.62, 1, ss(0, .35, 1 - t))); }
    } else {
      const n = 14, A = h * .55 * mix(1, .35, p); for (let j = 0; j <= n; j++) { const v = j / n; zeile(0, y0 + h * v, A * v * v, a, 1, 0, 1); }
    }
  }
}
function netz(sy) {
  const mitte = sy + H / 2;
  for (let j = 0, q = 0; j < R; j++) { const c = dX[j], s = dZ[j], v = -dY[j], y = mitte - zY[j];
    const F = zF[j];
    for (let i = 0; i < C; i++, q += 8) { let u = i / NU * 2 - 1, n = 0; MA[j * C + i] = zM[j];
      if (F && Math.abs(u) > F + .001) { const w = u < 0 ? zL[j] : zR[j], d = Math.abs(u) - F; n = Math.sin(w) * d; u = Math.sign(u) * (F + d * Math.cos(w)); }
      G[q] = bx + zX[j] + u * c - n * s; G[q + 1] = y + u * v; G[q + 2] = zZ[j] + u * s + n * c; G[q + 6] = i / NU; G[q + 7] = zO[j]; } }
  if (druck.a > .01) { const R2 = M ? 5200 : 15000, a = druck.a * (M ? 7 : 11), dy0 = druck.y; for (let q = 0; q < R * C * 8; q += 8) { const dx = G[q] - druck.x, dy = G[q + 1] - dy0, d = 1 + (dx * dx + dy * dy) / R2; if (d < 9) G[q + 2] -= a / (d * d); } }
  const C8 = C * 8;
  for (let j = 0, q = 0; j < R; j++) { const o = j && !zS[j] ? C8 : 0, n = j < R - 1 && !zS[j + 1] ? C8 : 0;
    for (let i = 0; i < C; i++, q += 8) { const l = i ? 8 : 0, r = i < NU ? 8 : 0;
      const ax = G[q + r] - G[q - l], ay = G[q + r + 1] - G[q - l + 1], az = G[q + r + 2] - G[q - l + 2], x1 = G[q - o] - G[q + n], y1 = G[q - o + 1] - G[q + n + 1], z1 = G[q - o + 2] - G[q + n + 2];
      const x = ay * z1 - az * y1, y = az * x1 - ax * z1, z = ax * y1 - ay * x1, e = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); G[q + 3] = x * e; G[q + 4] = y * e; G[q + 5] = z * e; } }
  const d = M ? 1.3 : 1.9;
  for (let j = 0, k = 0; j < R; j++) for (const i of [0, NU]) { const q = (j * C + i) * 8, w = i ? 1 : -1, dl = w / (Math.hypot(dX[j], dY[j], dZ[j]) || 1), cx = dX[j] * dl, cy = -dY[j] * dl, cz = dZ[j] * dl;
    for (const s of [d, -d]) { K[k] = G[q] + G[q + 3] * s; K[k + 1] = G[q + 1] + G[q + 4] * s; K[k + 2] = G[q + 2] + G[q + 5] * s; K[k + 3] = cx; K[k + 4] = cy + .2; K[k + 5] = cz; K[k + 6] = 0; K[k + 7] = 1; k += 8; } }
}
const druck = { x: 0, y: 0, a: 0, z: 0 }, licht = { x: 0, y: 0 }; let geschw = 0, laeuft = false, letzte = 0, t0 = 0, fertig = false; const messung = [];
function tasten(x, y, a) { druck.tx = x - W / 2; druck.ty = H / 2 - y; if (druck.a < .02) { druck.x = druck.tx; druck.y = druck.ty; } druck.z = a; druck.bis = performance.now() + 600; wecken(); }
if (!ruhe.matches) { if (maus.matches) addEventListener('pointermove', e => { if (e.pointerType === 'mouse') tasten(e.clientX, e.clientY, .8); }, { passive: true });
  addEventListener('touchstart', e => { const p = e.touches[0]; tasten(p.clientX, p.clientY, 1); }, { passive: true }); }
addEventListener('scroll', wecken, { passive: true }); document.addEventListener('visibilitychange', wecken);
function wecken() { if (!laeuft && !document.hidden && W) { laeuft = true; letzte = 0; requestAnimationFrame(bild); } }
function bild(t) {
  const roh = letzte ? t - letzte : 16.7, dt = Math.min(roh, 60) / 1000; if (letzte) tempo(roh); letzte = t;
  const sy = scrollY, still = ruhe.matches, z = still ? 1 : 1 - Math.exp(-dt * 11); let aktiv = false;
  const zu = (a, b, e, f = z) => { const n = a + (b - a) * f; if (Math.abs(b - n) < e) return b; aktiv = true; return n; };
  if (sm === null || Math.abs(sy - sm) > H * 2) sm = sy; else sm = zu(sm, sy, .3);
  if (auf < 1) { if (!t0) t0 = t; auf = still ? 1 : clamp((t - t0) / 1500); if (auf < 1) aktiv = true; }
  geschw = zu(geschw, still ? 0 : clamp((sy - sm) / H * 2.2, -1, 1), .002, z * .6);
  if (druck.tx !== undefined) { const f = Math.min(1, z * 1.2); druck.x = zu(druck.x, druck.tx, .5, f); druck.y = zu(druck.y, druck.ty, .5, f); }
  if (druck.z && t > druck.bis) druck.z = 0; else if (druck.z) aktiv = true; druck.a = zu(druck.a, druck.z, .008, z * .55);
  licht.x = zu(licht.x, druck.z ? clamp(druck.x / W * 2, -1, 1) : 0, .003, z * .4); licht.y = zu(licht.y, druck.z ? clamp(druck.y / H * 2, -1, 1) : 0, .003, z * .4);
  bauen(sy); if (R > 1) netz(sy); malen(sy);
  if (!fertig) { fertig = true; root.classList.add('band-da'); }
  if (aktiv && !document.hidden) requestAnimationFrame(bild); else laeuft = false;
}
function tempo(ms) { if (ms > 200) return; messung.push(ms); if (messung.length < 24) return; const m = messung.slice().sort((a, b) => a - b)[14]; messung.length = 0; if (m > 24 && stufe < stufen.length - 1) { stufe++; setzeDpr(); } }
function malen(sy) {
  if (gl.isContextLost()) return;
  const top = Math.round(clamp(sy - UE, 0, Math.max(0, ganz - CH)) * dpr) / dpr; cv.style.transform = `translate3d(0,${top}px,0)`;
  const mitteY = sy + H / 2 - (top + CH / 2), wand = M ? 80 : 170, nah = Math.max(60, D - 1000), fern = D + 2600, u = P1.u, n = Math.max(0, R - 1);
  gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, G, 0, R * C * 8); gl.bindBuffer(gl.ARRAY_BUFFER, kb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, K, 0, R * 32); gl.bindBuffer(gl.ARRAY_BUFFER, mb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, MA, 0, R * C);
  const stuecke = f => { for (let a = 0, j = 1; j <= R; j++) if (j === R || zS[j]) { if (j - 1 > a) gl.drawElements(gl.TRIANGLES, (j - 1 - a) * f, gl.UNSIGNED_SHORT, a * f * 2); a = j; } };
  if (!SW) { if (W > CH) { SH = 200; SW = Math.min(400, Math.round(200 * W / CH)); } else { SW = 192; SH = Math.min(460, Math.round(192 * CH / W)); }
    for (let i = 0; i < 2; i++) { ft[i] = ft[i] || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ft[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SW, SH, 0, gl.RED, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); fbo[i] = fbo[i] || gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[i]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft[i], 0); } }
  const letzter = segs[segs.length - 1], zack = M ? 16 : 24;
  gl.useProgram(P1.p); gl.uniform4f(u.uV, 2 * D / W, 2 * D / CH, D, 2 * mitteY / CH); gl.uniform2f(u.uZ, (fern + nah) / (fern - nah), -2 * fern * nah / (fern - nah)); gl.uniform1f(u.uD, D);
  gl.uniform3f(u.uRiss, sy + H / 2 - letzter.y1, zack, letzter.form === 'riss' ? 1 : 0);
  gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.viewport(0, 0, SW, SH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(u.uSchatten, wand); gl.uniform1f(u.uKante, 0); gl.bindVertexArray(vao); if (n) stuecke(NU * 6);
  const weit = M ? 1.25 : 1.5; gl.useProgram(PB.p); gl.bindVertexArray(qvao); gl.uniform1i(PB.u.uS, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[1]); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform2f(PB.u.uR, weit / SW, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.bindTexture(gl.TEXTURE_2D, ft[1]); gl.uniform2f(PB.u.uR, 0, weit / SH); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT);
  const lx = licht.x * .9 + Math.sin(sm / H * 1.5) * .5 + geschw * .5, ly = licht.y * .6 + geschw * .7 + Math.sin(sm / H * 1.1) * .25;
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, skala); gl.activeTexture(gl.TEXTURE0); gl.useProgram(P1.p); gl.uniform1i(u.uM, 2); gl.uniform1f(u.uSchatten, 0); gl.uniform3f(u.uL, lx, ly, Math.sin(sm / H * 1.3) * .3 + geschw * .4); gl.uniform4f(u.uFinger, druck.x, druck.y, 170, druck.a);
  if (n) { gl.bindVertexArray(vao); stuecke(NU * 6); gl.uniform1f(u.uKante, 1); gl.bindVertexArray(kvao); stuecke(12); }
  gl.depthFunc(gl.LEQUAL); gl.useProgram(PW.p); gl.bindVertexArray(qvao); const w = PW.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform1i(w.uS, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, noise); gl.uniform1i(w.uN, 1); gl.activeTexture(gl.TEXTURE0);
  gl.uniform4f(w.uG, W, CH, top % 300, top - sy); gl.uniform3f(w.uL, lx * .8, ly * .6, H); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
}
cv.addEventListener('webglcontextlost', e => e.preventDefault());
cv.addEventListener('webglcontextrestored', () => { try { fbo = []; ft = []; initGL(); wecken(); } catch (_) { ohne(); } });
try { initGL(); } catch (e) { console.error(e); ohne(); return; }
messen(); addEventListener('resize', messen); if (window.ResizeObserver) new ResizeObserver(messen).observe(bahn); addEventListener('load', messen);
if (document.fonts) { document.fonts.ready.then(messen); if (bahn.querySelector('[data-form=massband]')) document.fonts.load('760 82px Archivo', '0').then(() => { teilung(); wecken(); }).catch(() => {}); } ruhe.addEventListener('change', () => { auf = 1; wecken(); });
window.__blech = { stufe: () => stufen[stufe], zeilen: () => R, segs: () => segs, messen };
})();
