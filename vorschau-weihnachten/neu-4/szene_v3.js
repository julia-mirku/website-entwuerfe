(() => {
'use strict';
const WURZEL = document.currentScript.src;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cv = $('#buehne'), root = document.documentElement, kopf = $('#kopf');
const stapel = $('#stapel'), haupt = $('main'), secs = $$('.s'), pins = secs.map(s => $('.pin', s)), slots = secs.map(s => $('.slot', s));
const ruhe = matchMedia('(prefers-reduced-motion:reduce)'), zeiger = matchMedia('(hover:hover) and (pointer:fine)');
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const KOPF = document.body.dataset.modus === 'kopf', wunsch = null;
const ART = secs.map((s, k) => k === 0 && wunsch ? wunsch : s.dataset.form), N = secs.length, BILDER = Math.max(1, $$('.namen img').length);
const iH = ART.indexOf('handy'), iB = ART.indexOf('band'), iBrief = ART.indexOf('brief');
const start_ = { halt: .08, dick: 2, dreh: 0, voll: 1, woelb: 110, vers: .6 }, WERT = {
  schleife: { ...start_, voll: 0, vers: 1.1, woelb: 60 }, flieger: { ...start_, voll: 1, vers: .5, woelb: 60 }, zeiger: { ...start_, lage: 'seite' },
  handy: { halt: .8, dick: 4.4, dreh: .5, voll: 0, woelb: 130, vers: .3 }, band: { halt: 2.6, dick: 1.8, dreh: .8, voll: 0, woelb: 90, vers: .45 },
  lamellen: { halt: .45, dick: 1.8, dreh: 0, voll: -1, woelb: 120, vers: .55 }, tafel: { halt: .45, dick: 1.8, dreh: -.5, voll: 0, woelb: 170, vers: .6 },
  stufen: { halt: .5, dick: 1.8, dreh: .6, voll: 0, woelb: 120, vers: .5 }, blase: { halt: .5, dick: 1.8, dreh: -.8, voll: 0, woelb: 110, vers: .45 },
  streifen: { halt: .45, dick: 1.4, dreh: 0, voll: 1, woelb: 90, vers: .5 }, foto: { halt: .3, dick: 1.8, dreh: -1.2, voll: 0, woelb: 110, vers: .5 }, brief: { halt: .3, dick: 1.2, dreh: .8, voll: 0, woelb: 100, vers: .5 } };
if (WERT[ART[0]].lage) secs[0].dataset.lage = WERT[ART[0]].lage;
const wert = k => WERT[ART[k]], FA = window.FARBE.szene, v3 = n => 'vec3(' + FA[n].map(v => (+v).toFixed(3)).join(',') + ')';
const HALT = ART.map((a, k) => k === N - 1 ? 0 : +(secs[k].dataset.halt || WERT[a].halt)), UEB = .5;
let gl = null;
try { gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (_) {}
if (!gl) { ohneSzene(); return; }
const grob = !zeiger.matches, schwach = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
const NU = grob ? 72 : 108, NV = grob ? 144 : 192, C = NU + 1, R = NV + 1, NN = C * R, ECK = NV / 12;
const kenn = secs.map(s => s.id), anker = KOPF ? [] : secs.map((s, k) => { const a = document.createElement('i'); a.className = 'anker'; s.removeAttribute('id'); s.setAttribute('aria-label', $('h1,h2', s).textContent); a.id = kenn[k]; haupt.prepend(a); return a; });
haupt.style.position = 'relative';
const stufen = [2, 1.6, 1.25, 1];
let stufe = 0; if (grob) while (stufe < 2 && innerWidth * innerHeight * stufen[stufe] ** 2 > 2.3e6) stufe++; if (schwach) stufe = Math.max(stufe, 2);
const HALLE = `
vec3 halle(vec3 r){
  float h=r.y+.10*sin(r.x*2.2+uL.x*1.6);
  vec3 c=mix(${v3('halleU')},${v3('halleO')},smoothstep(-.10,.06,h));
  c+=${v3('horizont')}*smoothstep(.0,.05,h)*smoothstep(.34,.05,h)*.55;
  if(r.y>.03){vec2 q=r.xz/r.y;
    c+=vec3(1.,.93,.92)*(1.9*band(q.y,.55+uL.y*.5,.17,.05)*band(q.x,uL.x*1.3,1.7,.5)
                        +1.1*band(q.y,1.25+uL.y*.5,.07,.03)*band(q.x,uL.x*1.3+.3,1.5,.5)
                        +.8*band(q.x,uL.x*2.2+.9,.09,.04)*band(q.y,1.,1.2,.4));}
  if(r.x<-.05){vec2 q=r.yz/-r.x;c+=vec3(1.,.91,.90)*1.2*band(q.x,.12+uL.z,.12,.05)*band(q.y,.8,1.2,.4);}
  if(r.x>.05){vec2 q=r.yz/r.x;c+=${v3('gegenlicht')}*.7*band(q.x,.05-uL.z,.07,.03)*band(q.y,.8,1.2,.4);}
  return c;
}
`;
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
uniform sampler2DArray uA,uB; uniform sampler2D uF; uniform vec3 uBr;
uniform float uStr,uPic,uFoto,uShift,uRand,uSchatten,uD,uHotA,uSpotA,uDa,uRuhig; uniform vec4 uHot,uSpot,uFinger; uniform vec3 uL;
float band(float x,float m,float b,float s){return smoothstep(b+s,b-s,abs(x-m));}
${HALLE}void main(){
  if(uSchatten>.5){o=vec4(1.);return;}
  vec3 V=normalize(vec3(0.,0.,uD)-vP),n=normalize(vN); if(dot(n,V)<0.)n=-n;
  vec3 gelb=${v3('blech')}, alb=gelb; float bild=0.,heiss=0.,metall=0.;
  if(uRand<.5){
    if(uStr<0.&&uRand>.1)metall=-uStr;
    if(uStr>0.){float s=vU.x*9.,f=fract(s*.5),w=fwidth(s)*.6; float m=smoothstep(.5-w,.5+w,f)*(1.-smoothstep(1.-w,1.,f))+smoothstep(w,0.,f)*step(.5,s);
      metall=clamp(m,0.,1.)*smoothstep(1.02-uStr*1.1,1.12-uStr*1.1,vU.y+.02);}
    heiss=uHotA*step(uHot.x,vU.x)*step(vU.x,uHot.y)*step(uHot.z,vU.y)*step(vU.y,uHot.w); alb=mix(alb,${v3('heiss')},heiss);
    if(uPic>0.&&uRand<.1){
      float a=vT.x+uShift; vec2 z=vec2(a*1.2,-vT.y),dx=dFdx(z),dy=dFdy(z);
      float k=floor(a+.5); vec2 q=vec2((a-k)*1.2,-vT.y);
      vec2 e=abs(q)-vec2(.5-.07,.5-.07*.462); e.y/=.462; e=max(e,0.); float r=length(e), w=max(fwidth(r),.0008);
      float in_=(1.-smoothstep(.07-w,.07+w,r))*step(-.5,k)*step(k,uDa-.5);
      vec3 t=textureGrad(uA,vec3(clamp(q,-.498,.498)+.5,clamp(k,0.,${BILDER - 1}.)),dx,dy).rgb;
      if(uBr.z>0.&&k<.5){vec2 b=clamp(q,-.498,.498)+.5; float w=smoothstep(0.,.12,uBr.y*1.14-b.y);
        vec3 b0=textureGrad(uB,vec3(b,1.-uBr.x),dx,dy).rgb,b1=textureGrad(uB,vec3(b,uBr.x),dx,dy).rgb; t=mix(t,mix(b0,b1,w),uBr.z);}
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
  vec3 rampe=mix(mix(${v3('tief')},vec3(.6),bild),vec3(1.03,1.,1.),hw); rampe=mix(rampe,rampe*vec3(1.,.90,.89),(1.-hw)*(1.-bild));
  float ao=mix(vT.z,1.,bild*.6), f=.045+.95*pow(1.-max(dot(n,V),0.),5.);
  vec3 r=reflect(-V,n), sp=halle(r);
  vec3 lack=alb*rampe*mix(${v3('falte')},vec3(1.),ao);
  float gl=dot(sp,vec3(.3,.5,.2))*(f*.9+mix(.23,.055,bild)*uRuhig)*ao; lack=mix(lack,vec3(1.,.965,.96),clamp(gl*1.75,0.,.9));
  lack=mix(lack,lack*${v3('unten')},(1.-bild)*smoothstep(.6,1.,uRuhig)*.6*smoothstep(.03,-.10,r.y));
  vec3 blank=(vec3(.90,.82,.81)*(.30+.72*hw)+(mix(sp,vec3(dot(sp,vec3(.33))),.8)-.12)*vec3(.52,.47,.46))*mix(vec3(.55,.48,.47),vec3(1.),ao);
  vec3 c=mix(lack,blank,metall);
  if(uFinger.w>0.){vec3 d=uFinger.xyz-vP; float e=length(d.xy); vec3 hv=normalize(normalize(d)+V);
    float s=pow(max(dot(n,hv),0.),70.)*.55+exp(-e*e/14000.)*.16; c=mix(c,vec3(1.,.97,.965),clamp(s*uFinger.w*mix(1.,.35,bild),0.,.8));}
  c=mix(c,${v3('heiss')},heiss*.45);
  if(uRand>.5)c=mix(gelb*.72,vec3(1.,.94,.93),clamp(.25+dot(sp,vec3(.5)),0.,1.));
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
  vec3 c=mix(${v3('wandU')},${v3('wandO')},l);
  c*=1.+(h-k)*.07+(h-.5)*.035;
  float s=texture(uS,v).r; c*=mix(vec3(1.),${v3('wandSchatten')},s); float w=texture(uS,v+vec2(.035,.055)).r*(1.-s); c+=${v3('widerschein')}*w*.16;
  o=vec4(c,1.);
}`;
const FB = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uS; uniform vec2 uR;
void main(){float s=0.,g=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/11.);s+=texture(uS,v+uR*float(i)).r*w;g+=w;}o=vec4(s/g);}`;
const VSI = `#version 300 es
precision highp float; layout(location=0) in vec2 a; uniform vec4 uV; uniform vec2 uZ; uniform float uHoch,uGr; uniform vec3 uC,uX,uY; out vec2 vQ; out vec3 vP;
void main(){vec2 q=a*1.4;vQ=q;vec3 p=uC+(uX*q.x+uY*q.y)*uGr;vP=p;p.y+=uHoch;float w=uV.z-p.z;gl_Position=vec4(p.x*uV.x,p.y*uV.y+uV.w*w,uZ.x*w+uZ.y,w);}`;
const FSI = `#version 300 es
precision highp float; in vec2 vQ; in vec3 vP; out vec4 o; uniform sampler2D uT; uniform vec3 uX,uY,uL; uniform float uD,uAuf,uTeil; uniform vec4 uFinger;
float band(float x,float m,float b,float s){return smoothstep(b+s,b-s,abs(x-m));}
${HALLE}
void main(){
  if(uTeil<.5){vec2 q=vQ-vec2(.07,-.10)*(1.+(1.-uAuf)*3.);float s=1.-smoothstep(.74-.3*(1.-uAuf),1.06+.25*(1.-uAuf),length(q));o=vec4(${v3('siegelSchatten')},s*.62*uAuf);return;}
  vec4 t=texture(uT,vQ*.5+.5); float w=max(fwidth(t.a),.01),al=smoothstep(.5-w,.5+w,t.a); if(any(greaterThan(abs(vQ),vec2(.995)))||al<.02)discard;
  vec2 k=(t.rg*2.-1.); vec3 Z=normalize(cross(uX,uY)),n=normalize(uX*k.x+uY*k.y+Z*sqrt(max(.04,1.-dot(k,k)))),V=normalize(vec3(0.,0.,uD)-vP);
  vec3 L=normalize(vec3(-.42+uL.x*.35,.66+uL.y*.25,.62)),h=normalize(L+V),c0=${v3('siegel')};
  float d=clamp(dot(n,L),0.,1.),wr=clamp(dot(n,L)*.6+.4,0.,1.),tief=smoothstep(.10,.62,t.b);
  vec3 c=c0*(.30+1.05*wr*wr+.35*d)*mix(.62,1.,tief); c+=c0*c0*1.2*pow(1.-max(dot(n,V),0.),2.);
  float s=pow(max(dot(n,h),0.),34.)*.34+pow(max(dot(n,h),0.),150.)*.55; vec3 r=reflect(-V,n);
  s+=dot(halle(r),vec3(.33))*(.05+.35*pow(1.-max(dot(n,V),0.),4.));
  if(uFinger.w>0.){vec3 f=normalize(vec3(uFinger.xy,150.)-vP);s+=pow(max(dot(n,normalize(f+V)),0.),40.)*.55*uFinger.w;}
  c+=vec3(1.,.94,.93)*s*mix(.6,1.,tief); o=vec4(c,al*uAuf);
}`;
let PS, siegelT, siegelPx = null, siegelA = 0; const SG = 512;
let haeppchen = 0; const luft = async () => { if (performance.now() - haeppchen > 5) { await naechstes(); haeppchen = performance.now(); } };
async function siegelRechnen() {
  if (iBrief < 0) return; if (siegelPx) return siegelLaden();
  try { await document.fonts.load('800 100px Sora', 'J&R'); } catch (_) {}
  const n = SG, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }), s = n * .232; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  const F = g => { x.font = `800 ${g}px Sora,"Albert Sans",sans-serif`; }, kl = s * 12.5 / 16, ab = s * .6 / 16; F(s); const a = x.measureText('J').width, d = x.measureText('R').width; F(kl); const b = x.measureText('&').width; let X = (n - a - b - d - 2 * ab) / 2; const Yb = n / 2 + s * .36;
  F(s); x.fillText('J', X, Yb); F(kl); x.fillText('&', X + a + ab, Yb - ab); F(s); x.fillText('R', X + a + b + 2 * ab, Yb);
  const px = x.getImageData(0, 0, n, n).data; let A = new Float32Array(n * n), B = new Float32Array(n * n); for (let i = 0; i < n * n; i++) A[i] = px[i * 4 + 3] / 255;
  for (let k = 0; k < 3; k++) for (const [e, f] of [[1, n], [n, 1]]) { for (let j = 0; j < n; j++, j % 16 || await luft()) for (let i = 2; i < n - 2; i++) { const p = i * e + j * f; B[p] = (A[p - 2 * e] + A[p - e] + A[p] + A[p + e] + A[p + 2 * e]) / 5; } [A, B] = [B, A]; }
  await naechstes();
  const Hh = new Float32Array(n * n), Mk = new Float32Array(n * n);
  for (let j = 0, p = 0; j < n; j++, j % 8 || await luft()) for (let i = 0; i < n; i++, p++) {
    const u = (i + .5) / n * 2 - 1, v = 1 - (j + .5) / n * 2, r = Math.hypot(u, v), w = Math.atan2(v, u), aus = .885 + .040 * Math.sin(3 * w + 1.1) + .024 * Math.sin(5 * w + 2.4) + .012 * Math.sin(8 * w + .4), d = aus - r;
    const innen = .665 + .008 * Math.sin(2 * w + .5), wulst = d > 0 ? Math.sqrt(1 - (1 - clamp(d / .15)) ** 2) : 0, tief = ss(innen + .035, innen - .03, r);
    Hh[p] = .135 * wulst - .075 * tief + .020 * Math.exp(-(((r - .585) / .014) ** 2)) + .060 * ss(0, 1, A[p]) + .0035 * Math.sin(u * 9 + 2 * v) * Math.sin(v * 8 - u * 3) + .010 * Math.sin(2 * w + 4) * (1 - tief) * wulst; Mk[p] = clamp(.5 + d * 14); }
  await naechstes();
  siegelPx = new Uint8Array(n * n * 4);
  for (let j = 0, p = 0; j < n; j++, j % 16 || await luft()) for (let i = 0; i < n; i++, p++) { const l = i ? p - 1 : p, r = i < n - 1 ? p + 1 : p, o = j ? p - n : p, q = j < n - 1 ? p + n : p, f = n / 4; let nx = (Hh[l] - Hh[r]) * f, ny = (Hh[q] - Hh[o]) * f; const e = 1 / Math.hypot(nx, ny, 1), z = ((n - 1 - j) * n + i) * 4;
    siegelPx[z] = (nx * e * .5 + .5) * 255; siegelPx[z + 1] = (ny * e * .5 + .5) * 255; siegelPx[z + 2] = clamp(Hh[p] / .16) * 255; siegelPx[z + 3] = Mk[p] * 255; }
  siegelLaden();
}
function siegelLaden() {
  if (gl.isContextLost()) return; siegelT = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, siegelT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, SG, SG, 0, gl.RGBA, gl.UNSIGNED_BYTE, siegelPx); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); wecken();
}
let siegelWarm = false;
function siegelMalen(uv, uz, hoch, lx, ly, probe) {
  if (!siegelT || (siegelA <= 0 && !probe)) return;
  const G = gitter, j1 = Math.round(NV * .375), pt = (j, i) => { const q = (j * C + i) * 9; return [G[q], G[q + 1], G[q + 2]]; }, sub = (a, b) => a.map((v, n) => v - b[n]), eins = a => { const l = Math.hypot(...a); return [a.map(v => v / l), l]; };
  const T = pt(0, NU / 2), [Y] = eins(sub(pt(j1, NU / 2), T)), [X, br] = eins(sub(pt(j1, NU), pt(j1, 0))), Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
  const e = 1 - Math.pow(1 - siegelA, 3), gr = probe ? 0 : br * (M ? .165 : .135) * mix(1.45, 1, e), heb = 5 + (1 - e) * br * .3, m = T.map((v, n) => v + Y[n] * br * .035), u = PS.u;
  gl.useProgram(PS.p); gl.bindVertexArray(qdvao); gl.uniform4fv(u.uV, uv); gl.uniform2fv(u.uZ, uz); gl.uniform1f(u.uHoch, hoch); gl.uniform3fv(u.uX, X); gl.uniform3fv(u.uY, Y); gl.uniform3f(u.uL, lx, ly, 0); gl.uniform1f(u.uD, D); gl.uniform1f(u.uAuf, ss(0, .45, siegelA)); gl.uniform4f(u.uFinger, druck.x, druck.y - hoch, 0, druck.a);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, siegelT); gl.uniform1i(u.uT, 0); gl.uniform1f(u.uGr, gr); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false);
  gl.uniform1f(u.uTeil, 0); gl.uniform3fv(u.uC, m.map((v, n) => v + Z[n] * 4)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.depthMask(true); gl.uniform1f(u.uTeil, 1); gl.uniform3fv(u.uC, m.map((v, n) => v + Z[n] * (heb + 3))); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.disable(gl.BLEND);
}
let brT, brL = 0, brW = 1, brA = 0, brZ = 0, brN = 0, qdvao, P1, PW, PB, fotos, geladen = 0, fotoDa = false, vao, qvao, rvao, vb, rb, idx, ridx, idxN, tex, noise, fbo = [], ft = [], SW = 0, SH = 0;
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
  P1 = prog(VS, FS); PW = prog(VQ, FW); PB = prog(VQ, FB); if (iBrief >= 0) PS = prog(VSI, FSI); siegelT = null; siegelWarm = false;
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
  qdvao = gl.createVertexArray(); gl.bindVertexArray(qdvao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const S = 256, d = new Float32Array(S * S), px = new Uint8Array(S * S); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const [f, a] of [[8, .30], [26, .30], [64, .24], [128, .16]]) { const g = Array.from({ length: f * f }, rnd);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x / S * f, Y = y / S * f, x0 = X | 0, y0 = Y | 0, tx = ss(0, 1, X - x0), ty = ss(0, 1, Y - y0), G = (a, b) => g[(b % f) * f + a % f]; d[y * S + x] += a * mix(mix(G(x0, y0), G(x0 + 1, y0), tx), mix(G(x0, y0 + 1), G(x0 + 1, y0 + 1), tx), ty); } }
  for (let k = 0; k < px.length; k++) px[k] = clamp((d[k] - .5) * 2 + .5) * 255;
  noise = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, noise); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, S, S, 0, gl.RED, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const par = (z, mip) => { gl.texParameteri(z, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(z, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(z, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(z, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 8, gl.RGBA8, 480, 1038, BILDER); par(gl.TEXTURE_2D_ARRAY, true);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameteri(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  fotos = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, fotos); gl.texStorage2D(gl.TEXTURE_2D, 8, gl.RGBA8, 960, 519); par(gl.TEXTURE_2D, true);
  if (iH >= 0) { brT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, brT); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 8, gl.RGBA8, 480, 1038, 2); par(gl.TEXTURE_2D_ARRAY, true); brA = brZ = 0; }
  SW = SH = 0; geladen = 0; fotoDa = false; gl.enable(gl.DEPTH_TEST);
}
const naechstes = () => new Promise(f => { requestAnimationFrame(() => f()); setTimeout(f, 200); });
async function hole(src, mal = 3) {
  try { const im = new Image(); im.decoding = 'async'; im.src = src; await im.decode(); return window.createImageBitmap ? await createImageBitmap(im) : im; }
  catch (e) { if (mal <= 1) return null; await new Promise(f => setTimeout(f, 900)); return hole(src, mal - 1); }
}
async function holeStufen(src, w, h) {
  let b = null; try { const r = await fetch(src); if (r.ok) b = await createImageBitmap(await r.blob()); } catch (_) {}
  if (!b) b = await hole(src); if (!b) return null; const z = [b];
  try { for (let n = 1; n < 8; n++) z.push(await createImageBitmap(b, { resizeWidth: Math.max(1, w >> n), resizeHeight: Math.max(1, h >> n), resizeQuality: 'high' })); if (z.some((q, n) => q.width !== Math.max(1, w >> n))) z.length = 1; } catch (_) { z.length = 1; }
  return z;
}
async function legen(art, t, ebene, z) {
  const auf = (a, b) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(art, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); for (let n = a; n < b; n++) art === gl.TEXTURE_2D ? gl.texSubImage2D(art, n, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, z[n]) : gl.texSubImage3D(art, n, 0, 0, ebene, z[n].width, z[n].height, 1, gl.RGBA, gl.UNSIGNED_BYTE, z[n]); if (z.length === 1) gl.generateMipmap(art); };
  auf(0, 1); if (z.length > 1) { await naechstes(); if (gl.isContextLost()) return; auf(1, z.length); } z.forEach(q => q.close && q.close());
}
async function ladeBilder() {
  const quellen = $$('.namen img').map(i => i.getAttribute('src')); let bilder;
  for (let i = 0; i < quellen.length; i++) {
    if (i === 1) bilder = quellen.map((q, n) => n ? holeStufen(q, 480, 1038) : null);
    const b = await (i ? bilder[i] : holeStufen(quellen[0], 480, 1038)); await naechstes(); if (gl.isContextLost()) return;
    if (b) await legen(gl.TEXTURE_2D_ARRAY, tex, i, b); geladen = i + 1; wecken();
  }
  if (KOPF && !ART.includes('foto')) return; const b = await holeStufen(new URL('img/fotos.webp', WURZEL).href, 960, 519); await naechstes(); if (!b || gl.isContextLost()) return;
  await legen(gl.TEXTURE_2D, fotos, 0, b); fotoDa = true; wecken();
}
async function branche(src) {
  const n = ++brN; if (!src) { brZ = 0; wecken(); return; }
  const b = await holeStufen(new URL(src, WURZEL).href, 480, 1038); if (!b || n !== brN || gl.isContextLost()) return;
  const z = brA > .01 ? 1 - brL : brL; await legen(gl.TEXTURE_2D_ARRAY, brT, z, b); if (n !== brN) return;
  brW = z === brL ? 1 : 0; brL = z; brZ = 1; wecken();
}
let W, H, HC, D, M, ueber = 0, tops = [], box = [], cell = 1;
function messen() {
  W = root.clientWidth; H = stapel.offsetHeight; HC = cv.clientHeight; M = W <= 900; D = Math.max(1400, H * 1.9);
  M = W <= 900; streifenMessen(); let y = 0; tops = []; for (let k = 0; k < N; k++) { tops.push(Math.round(y)); y += (HALT[k] + UEB) * H; }
  ueber = Math.max(0, pins[N - 1].offsetHeight - H); haupt.style.height = tops[N - 1] + ueber + H + 'px'; if (KOPF) { haupt.style.height = ''; ueber = 0; } anker.forEach((a, k) => { a.style.top = tops[k] + 'px'; });
  box = slots.map((s, k) => { const w = s.offsetWidth, h = s.offsetHeight, x = s.offsetLeft, y = s.offsetTop; return { w, h, x: x + w / 2 - W / 2, y: H / 2 - y - h / 2 }; });
  const f = stufen[stufe], dpr = Math.min(devicePixelRatio || 1, f), w = Math.round(W * dpr), h = Math.round(HC * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  $$('.auf').forEach(u => { u.style.perspective = D + 'px'; });
  schluessel[0] = schluessel[1] = '';
  if (ART[0] === 'schleife') schleifePassen();
  schilderMessen(); wecken();
}
const FR = { k: ART.indexOf('streifen'), L: 0, lh: 1, g: [] }, frAuf = h => clamp((h - .07) / .86) * Math.max(0, FR.L - FR.lh);
function streifenMessen() {
  if (FR.k < 0) return; const s = slots[FR.k], bw = Math.min(s.offsetWidth * (M ? .98 : .93), M ? 680 : 636), li = $$('.auf li', secs[FR.k]); FR.lh = Math.min(s.offsetHeight * .93, M ? 760 : 600); FR.g = [0]; let y = 0;
  li.forEach(e => { e.style.width = bw + 'px'; }); const hs = li.map(e => e.offsetHeight), sum = hs.reduce((a, b) => a + b, 0), plus = KOPF ? 0 : Math.max(0, FR.lh - sum) / Math.max(1, li.length);
  hs.forEach(h => { y += h + plus; FR.g.push(y); }); FR.L = y + (M ? 26 : 36); if (!KOPF && !secs[FR.k].dataset.halt) HALT[FR.k] = Math.max(.45, (FR.L - FR.lh) / .86 / H);
}
const puffer = [new Float32Array(NN * 6), new Float32Array(NN * 6)], schluessel = ['', ''];
const mitteX = k => box[k].x, mitteY = k => box[k].y;
let rolle = 1, klappe = 0, auftritt = 0, atem = 0, uhr = 0, geschw = 0;
const druck = { x: 0, y: 0, a: 0, z: 0 }, licht = { x: 0, y: 0 };
const colX = new Float32Array(C), colZ = new Float32Array(C), colE = new Float32Array(C), colA = new Float32Array(C), rowY = new Float32Array(R), rowZ = new Float32Array(R), rowA = new Float32Array(R), rowI = new Float32Array(R);
function rund(hw, hh, r) {
  for (let j = 0; j <= NV; j++) {
    if (j <= ECK) { const t = j / ECK * Math.PI / 2; rowY[j] = hh - r * (1 - Math.cos(t)); rowI[j] = r * (1 - Math.sin(t)); }
    else if (j >= NV - ECK) { const t = (NV - j) / ECK * Math.PI / 2; rowY[j] = -hh + r * (1 - Math.cos(t)); rowI[j] = r * (1 - Math.sin(t)); }
    else { rowY[j] = mix(hh - r, r - hh, (j - ECK) / (NV - 2 * ECK)); rowI[j] = 0; }
  }
}
const schl = { A: 400, dx: 0, dy: 0, sy: 1.4 }, netz = new Float32Array(R * 7); let netzK = '';
function schleifeNetz(sy, bv) {
  const key = sy.toFixed(4) + bv.toFixed(4); if (key === netzK) return netz; netzK = key;
  const S = 960, X = [], Y = [], Z = [], L = [0], p = t => { const s = Math.sin(t), c = Math.cos(t), n = 1 + c * c; return [s / n, sy * s * c / n, .31 * c]; };
  for (let n = 0; n <= S; n++) { const a = p((1 - 2 * n / S) * Math.PI); X.push(a[0]); Y.push(a[1]); Z.push(a[2]); if (n) L.push(L[n - 1] + Math.hypot(X[n] - X[n - 1], Y[n] - Y[n - 1], Z[n] - Z[n - 1])); }
  const G = L[S], cap = bv * .5; let n = 0;
  for (let j = 0; j <= NV; j++) {
    const e = Math.min(j, NV - j), d = e < ECK ? cap * (1 - Math.cos(e / ECK * Math.PI / 2)) : 0, l = e < ECK ? (j < NV / 2 ? d : G - d) : mix(cap, G - cap, (j - ECK) / (NV - 2 * ECK));
    while (n < S - 1 && L[n + 1] < l) n++;
    const f = clamp((l - L[n]) / (L[n + 1] - L[n])), t = (1 - 2 * (n + f) / S) * Math.PI, a = p(t), h = .01, u = p(t - h), v = p(t + h), x1 = (v[0] - u[0]) / 2 / h, y1 = (v[1] - u[1]) / 2 / h, x2 = (v[0] - 2 * a[0] + u[0]) / h / h, y2 = (v[1] - 2 * a[1] + u[1]) / h / h, w = Math.hypot(x1, y1), kr = Math.abs(x1 * y2 - y1 * x2) / w ** 3;
    netz.set([a[0], a[1], a[2], x1 / w, y1 / w, Math.min(6, .62 / Math.max(.01, kr * bv / 2)), t], j * 7);
  }
  return netz;
}
function schleifePassen() {
  const b = box[0], oben = H / 2 - Math.max(H / 2 - b.y - b.h / 2, KOPF ? 0 : kopf.offsetHeight + (M ? 8 : 16)), unten = b.y - b.h / 2 + (M ? 12 : 16), br = Math.min(M ? W - 26 : KOPF ? b.w : W * .86, 1300);
  const alt = [rolle, atem, neig.x, neig.y]; rolle = 1; atem = 0; neig.x = neig.y = 0; Object.assign(schl, { A: br * .42, dx: b.x, dy: (oben + unten) / 2, sy: 1.4 });
  for (let n = 0; n < 6; n++) { fuell(0, 0, puffer[0]); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const P = puffer[0];
    for (let p = 0; p < NN * 6; p += 6) { const f = D / (D - P[p + 2]), x = P[p] * f, y = P[p + 1] * f; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const fx = br / (x1 - x0), fy = (oben - unten) / (y1 - y0); if (n < 4) schl.sy = clamp(schl.sy * Math.pow(fy / fx, .8), .8, 1.75); schl.A *= Math.min(fx, fy); schl.dx += (n > 1 ? b.x - (x0 + x1) / 2 : 0); schl.dy += n > 1 ? (oben + unten) / 2 - (y0 + y1) / 2 : 0; }
  [rolle, atem, neig.x, neig.y] = alt; schluessel[0] = '';
}
const blaseMass = b => { const bw = Math.min(b.w * .96, 640), bh = Math.min(b.h * (M ? .80 : .74), M ? 400 : 420, bw * .98), sp = Math.min(b.h - bh - 8, bh * .24); return { bw, bh, sp }; };
function fuell(k, h, z) {
  const b = box[k], w = b.w, hh = b.h; let rx = 0, ry = 0, rz = 0, cx = b.x, cy = b.y, cz = 0, q = 0;
  rowI.fill(0); rowZ.fill(0); rowA.fill(1); colZ.fill(0); colE.fill(0); colA.fill(1);
  const art = ART[k], bb = box[iB < 0 ? k : iB];
  if (art === 'schleife') {
    const { A, dx, dy, sy } = schl, bv = (M ? .56 : .27) * mix(.25, 1, rolle), bw = bv * A, T = schleifeNetz(sy, bv);
    for (let j = 0; j <= NV; j++) {
      const o = j * 7, st = Math.sin(T[o + 6]), ct = Math.cos(T[o + 6]), px = T[o] * A, py = T[o + 1] * A, pz = T[o + 2] * A, tx = T[o + 3], ty = T[o + 4], lim = T[o + 5];
      let s = Math.sin(-1.08 * ct + .5 * st * Math.abs(st) + (atem ? .13 * atem * Math.sin(2 * T[o + 6] + uhr * .8) : 0)); s /= Math.pow(1 + Math.pow(Math.abs(s) / lim, 6), 1 / 6); const c = Math.sqrt(1 - s * s);
      for (let i = 0; i <= NU; i++) { const v = .5 - i / NU, wo = bw * .09 * (1 - 4 * v * v); z[q] = px - ty * s * v * bw + ty * c * wo; z[q + 1] = py + tx * s * v * bw - tx * c * wo; z[q + 2] = pz + c * v * bw + s * wo; z[q + 3] = (i / NU - .5) * .92; z[q + 4] = .5 - j / NV; z[q + 5] = 1; q += 6; }
    }
    cx = dx; cy = dy; rx = (M ? .34 : .20) + h * .2 + (atem ? .035 * atem * Math.sin(uhr * .55) : 0); ry = -.1 + (atem ? .05 * atem * Math.sin(uhr * .4) : 0); rz = .05;
  } else if (art === 'flieger') {
    const L = Math.min(w * (M ? 1.06 : .80), hh * (M ? 1.7 : 2.55), 1160), fl = mix(1.25, .13, rolle), f = [.80, .34, -.50], u0 = [-.34, .74, .58];
    let e = Math.hypot(...f); for (let n = 0; n < 3; n++) f[n] /= e; const d = f[0] * u0[0] + f[1] * u0[1] + f[2] * u0[2]; for (let n = 0; n < 3; n++) u0[n] -= f[n] * d; e = Math.hypot(...u0); for (let n = 0; n < 3; n++) u0[n] /= e;
    const g = [f[1] * u0[2] - f[2] * u0[1], f[2] * u0[0] - f[0] * u0[2], f[0] * u0[1] - f[1] * u0[0]];
    for (let j = 0; j <= NV; j++) { const v = .012 + .988 * j / NV, kiel = L * .15 * v, sp = L * .46 * v;
      for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1, a = Math.abs(s), si = Math.sign(s); let q1, up, zur = v;
        if (a < .148) { const m = a / .148; q1 = m * L * .012 * v; up = -kiel * (1 - m); zur = v * (1 - .10 * (1 - m)); }
        else { const m = (a - .148) / .852, kn = .80, m1 = Math.min(m, kn), m2 = Math.max(0, m - kn); q1 = L * .012 * v + Math.cos(fl) * m1 * sp + Math.cos(fl + .95) * m2 * sp; up = Math.sin(fl) * m1 * sp + Math.sin(fl + .95) * m2 * sp; zur = v * (1 - .16 * m); }
        const vor = L * (.52 - zur), x = si * q1; z[q] = f[0] * vor + g[0] * x + u0[0] * up; z[q + 1] = f[1] * vor + g[1] * x + u0[1] * up; z[q + 2] = f[2] * vor + g[2] * x + u0[2] * up; z[q + 3] = (i / NU - .5) * .92; z[q + 4] = .5 - j / NV; z[q + 5] = a > .14 && a < .16 ? .7 : 1; q += 6; } }
    cx += M ? w * .02 : -w * .02; cy += hh * .02; ry = h * .12;
  } else if (art === 'zeiger') {
    const S = Math.min(hh * (M ? .84 : .80), w * (M ? .95 : 1.02)), li = [[0, 0, 0], [.52, 0, 1], [.74, .235, .775], [1, .40, 1.17]], re = [[0, 0, 0], [.52, .72, .69], [.74, .405, .715], [1, .56, 1.10]], mi = [[0, 0, 0], [.52, .27, .65], [.74, .32, .745], [1, .48, 1.135]];
    const an = (P, v) => { let n = 0; while (n < 2 && v > P[n + 1][0]) n++; const a = P[n], b = P[n + 1], t = (v - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
    for (let j = 0; j <= NV; j++) { const v = j / NV, l = an(li, v), r = an(re, v), m = an(mi, v), gr = v < .52 ? v / .52 : v < .74 ? mix(1, .42, (v - .52) / .22) : mix(.42, .36, (v - .74) / .26);
      for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1, a = Math.abs(s), o = s < 0 ? l : r; z[q] = (mix(m[0], o[0], a) - .33) * S; z[q + 1] = -(mix(m[1], o[1], a) - .57) * S; z[q + 2] = S * .17 * gr * (1 - a) * mix(2.4, 1, rolle); z[q + 3] = (i / NU - .5) * .92; z[q + 4] = .5 - v; z[q + 5] = 1; q += 6; } }
    cx -= M ? 0 : w * .04; ry = -.46 + h * .1; rx = -.34; rz = .06;
  } else if (art === 'handy') {
    const ph = Math.min(hh * .94, (w * .8) / .462, 820), pw = ph * .462, hw = pw * .545, r = pw * .125; cell = pw * 1.2; rund(hw, ph * .525, r);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1, x = s * (hw - rowI[j]); z[q] = x; z[q + 1] = rowY[j]; z[q + 2] = -pw * .035 * s * s; z[q + 3] = x / cell; z[q + 4] = rowY[j] / ph; z[q + 5] = 1; q += 6; }
    ry = mix(M ? -.42 : -.5, M ? .2 : .1, ss(0, 1, h)); rx = mix(.1, -.03, h); rz = mix(.05, 0, h);
  } else if (art === 'band' || art === 'lamellen') {
    const ph = Math.min(bb.h * .84, M ? W * 1.16 : 620), pw = ph * .462, pitch = pw * 1.2, rad = Math.max(W * 1.05, pitch * 1.7), smax = Math.max(W * 1.15, pitch * 1.6);
    if (art === 'band') {
      for (let i = 0; i <= NU; i++) { const s = (i / NU * 2 - 1) * smax, a = s / rad; colX[i] = Math.sin(a) * rad; colZ[i] = (Math.cos(a) - 1) * rad; colE[i] = Math.sin(a * 1.4) * ph * .035; colA[i] = s / pitch; }
      for (let j = 0; j <= NV; j++) { const y = .5 - j / NV; for (let i = 0; i <= NU; i++) { z[q] = colX[i]; z[q + 1] = y * ph * 1.13 + colE[i]; z[q + 2] = colZ[i]; z[q + 3] = colA[i]; z[q + 4] = y * 1.13; z[q + 5] = 1; q += 6; } }
      ry = (h - .5) * .16; rx = -.03;
    } else {
      const sw = Math.min(w * .965, 860), sh = Math.min(hh * .97, M ? 860 : 640), n = +($('.auf', secs[k]) || { dataset: {} }).dataset.teile || 6, per = NV / n, dz = Math.min(20, sh / n * .24), auf = 1 - ss(0, .55, h);
      for (let j = 0; j <= NV; j++) { const f = (j % per) / per, s = Math.sin(f * Math.PI); rowY[j] = sh / 2 - sh * j / NV; rowZ[j] = dz * (1 + auf * 2.2) * Math.pow(s, .42); rowA[j] = mix(.28, 1, ss(0, .7, s)); }
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * sw / 2; z[q + 1] = rowY[j]; z[q + 2] = rowZ[j] - 14 * s * s; z[q + 3] = s * smax / pitch; z[q + 4] = (.5 - j / NV) * 1.13; z[q + 5] = rowA[j]; q += 6; }
      ry = M ? 0 : mix(-.2, -.1, h); rx = mix(-.12, .02, h);
    }
  } else if (art === 'tafel') {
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
  } else if (art === 'streifen') {
    const bw = Math.min(w * (M ? .98 : .93), M ? 680 : 636), lh = Math.min(hh * .93, M ? 760 : 600), e8 = NV / 8, ra = M ? 17 : 24, auf = mix(1.9, 1, ss(0, .3, h)), sp = lh / (NV - 2 * e8), of = frAuf(h);
    for (let j = 0; j <= NV; j++) {
      if (j < e8) { const t = (e8 - j) / e8 * 4.3; rowY[j] = lh / 2 + Math.sin(t) * ra; rowZ[j] = -(1 - Math.cos(t)) * ra * auf; rowA[j] = mix(1, .55, ss(1.6, 3.4, t)); }
      else if (j > NV - e8) { const t = (j - NV + e8) / e8 * 4.6; rowY[j] = -lh / 2 - Math.sin(t) * ra; rowZ[j] = (1 - Math.cos(t)) * ra * auf; rowA[j] = mix(1, .5, ss(2.2, 4.4, t)); }
      else { const c = (j - e8) * sp; let n = 1e9; for (let i = 1; i < FR.g.length - 1; i++) { const e = Math.abs(FR.g[i] - of - c); if (e < n) n = e; } rowY[j] = lh / 2 - c; rowZ[j] = (1 - Math.exp(-n * n / 900)) * (M ? 5 : 8); rowA[j] = 1 - .55 * Math.max(0, 1 - n / sp); }
    }
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * bw / 2; z[q + 1] = rowY[j]; z[q + 2] = rowZ[j] + 10 * (1 - s * s); z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = rowA[j]; q += 6; }
    { const u = ss(0, .3, h); ry = M ? mix(.14, 0, u) : mix(-.28, -.09, u); rx = mix(-.14, .02, u); }
  } else if (art === 'stufen') {
    const sw = Math.min(w * .92, 800), sh = Math.min(hh * .98, M ? 720 : 600), st = sh / 3, per = NV / 3, tr = per / 4, dz = (M ? 34 : 62) * mix(.35, 1, ss(0, .7, h)), kn = st * .055;
    for (let j = 0; j <= NV; j++) { const n = Math.min(2, Math.floor(j / per)), i = j - n * per; let y, zz, ao = 1;
      if (i <= tr) { const f = i / tr; y = -f * kn; zz = f * dz; ao = mix(.45, 1, ss(0, .8, f)); } else { const f = (i - tr) / (per - tr), ru = Math.min(1, f / .1); y = -kn - f * (st - kn); zz = dz + 5 * Math.sin(Math.min(1, ru) * Math.PI) ; ao = mix(1, .72, ss(.86, 1, f)); }
      rowY[j] = sh / 2 - n * st + y; rowZ[j] = (n - 1.5) * dz + zz; rowA[j] = ao; }
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1; z[q] = s * sw / 2; z[q + 1] = rowY[j]; z[q + 2] = rowZ[j]; z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = rowA[j]; q += 6; }
    { const u = ss(0, .6, h); ry = M ? mix(.12, 0, u) : mix(-.34, -.13, u); rx = mix(.34, .13, u); }
  } else if (art === 'blase') {
    const { bw, bh, sp } = blaseMass(b); rund(bw / 2, bh / 2, Math.min(bw, bh) * .13);
    for (let j = 0; j <= NV; j++) { const v = rowY[j] / bh * 2, zug = Math.pow(ss(.2, -1, v), 2.2);
      for (let i = 0; i <= NU; i++) { const s = i / NU * 2 - 1, a = Math.max(0, 1 - Math.abs(s + .52) / .17), sz = zug * Math.pow(a, 1.25); z[q] = s * (bw / 2 - rowI[j]) - sz * sp * .55; z[q + 1] = rowY[j] - sz * sp + sp * .4; z[q + 2] = (M ? 10 : 18) * (1 - s * s) * (1 - v * v) + sz * sp * .25; z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = 1; q += 6; } }
    { const u = ss(0, .6, h); ry = mix(.30, M ? 0 : -.10, u); rx = mix(-.12, .02, u); rz = mix(.10, 0, u); }
  } else if (art === 'foto') {
    const fw = Math.min(w * (M ? .84 : .80), hh * .74 * 1.68, 560), fh = fw / 1.68, hw = fw / 2, fuss = fh * .34, ro = fh * .085, L = fh + fuss, am = mix(2.3, 1.62, h), hoch = fh * .06; rund(hw, L / 2, fw * .035);
    for (let j = 0; j <= NV; j++) {
      const s = L / 2 - rowY[j], u = s - fh; let y = fh / 2 - s, zz = 0, ao = 1;
      if (u > 0) { const a = Math.min(am, u / ro), g = Math.max(0, u - am * ro); y = -fh / 2 - Math.sin(a) * ro - Math.cos(a) * g; zz = (1 - Math.cos(a)) * ro + Math.sin(a) * g; ao = 1 - .3 * Math.sin(Math.min(Math.PI, a * 1.6)); }
      for (let i = 0; i <= NU; i++) { const x = (i / NU * 2 - 1) * (hw - rowI[j]); z[q] = x - cx * zz / D; z[q + 1] = y + hoch; z[q + 2] = zz; z[q + 3] = x / fw; z[q + 4] = .5 - s / fh; z[q + 5] = ao; q += 6; }
    }
    { const u = 1 - ss(0, .5, h); ry = .24 * u * (M ? .7 : 1); rx = .10 * u; }
  } else {
    const fh0 = .60, ew = Math.min(w * .84, hh * .92 / .68, 720), eh = ew * .64, hw = ew / 2, fl = eh * fh0, j1 = Math.round(NV * .375), al = mix(2.86, 2.28, klappe), ca = Math.cos(al), sa = Math.sin(al);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
      const s = i / NU * 2 - 1; let x, y, zz, ao = 1;
      if (j <= j1) { const t = j / j1, d = (1 - t) * fl, bw = hw * Math.min(1, .075 * Math.sqrt(Math.min(1, t * 9)) + t * .925); x = s * bw; y = eh / 2 + d * ca; zz = 2 + d * sa * .8 + (1 - t) * 3; }
      else { const t = (j - j1) / (NV - j1); x = s * hw; y = eh / 2 - eh * t; zz = -4 * (1 - t * .4); const kante = eh / 2 + fl * ca * (1 - Math.abs(s)); ao = 1 - .62 * (1 - klappe) * ss(-eh * .11, eh * .01, y - kante); }
      z[q] = x; z[q + 1] = y; z[q + 2] = zz; z[q + 3] = s * .5; z[q + 4] = .5 - j / NV; z[q + 5] = ao; q += 6;
    }
    ry = M ? -.16 : -.24; rx = .05; rz = M ? -.05 : -.07;
  }
  if (art !== 'foto') { ry += neig.x * .1; rx -= neig.y * .06; }
  const a = Math.cos(ry), b1 = Math.sin(ry), c = Math.cos(rx), d = Math.sin(rx), e = Math.cos(rz), f = Math.sin(rz);
  for (let p = 0; p < NN * 6; p += 6) {
    let X = z[p], Y = z[p + 1], Z = z[p + 2], t = X * e - Y * f; Y = X * f + Y * e; X = t;
    t = X * a + Z * b1; Z = -X * b1 + Z * a; X = t; t = Y * c - Z * d; Z = Y * d + Z * c; Y = t;
    z[p] = X + cx; z[p + 1] = Y + cy; z[p + 2] = Z + cz;
  }
}
const holen = (n, k, h) => { const s = k + '|' + h.toFixed(4) + '|' + neig.x.toFixed(3) + '|' + neig.y.toFixed(3) + (k === 0 ? rolle + '|' + (atem > 0 ? uhr : '') : ART[k] === 'brief' ? klappe : ''); if (schluessel[n] !== s) { fuell(k, h, puffer[n]); schluessel[n] = s; } return puffer[n]; };
function mischen(k, g, h) {
  const G = gitter; g = clamp(g * 1.1);
  if (g <= 0 || k >= N - 1) { const A = holen(0, k, h); for (let p = 0, q = 0; q < NN * 9; p += 6, q += 9) { G[q] = A[p]; G[q + 1] = A[p + 1]; G[q + 2] = A[p + 2]; G[q + 6] = A[p + 3]; G[q + 7] = A[p + 4]; G[q + 8] = A[p + 5]; } }
  else {
    const A = holen(0, k, 1), B = holen(1, k + 1, 0), { vers: V, voll: VO, dreh: DR, woelb: WO } = wert(k), wo = WO * (M ? .5 : 1), cA = mitteX(k), cB = mitteX(k + 1), vo = VO * Math.PI * 2;
    let p = 0, q = 0;
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, ph = k % 2 ? v : 1 - v, roh = clamp(g * (1 + V) - V * ph), t = ss(0, 1, roh), u = 1 - t, m = Math.sin(t * Math.PI), an = vo * t + DR * 1.4 * m * Math.cos((v - .5) * 2.4), c = Math.cos(an), s = Math.sin(an), wz = wo * m * Math.cos((v - .5) * 5), cx = mix(cA, cB, t), eng = 1 - Math.abs(VO) * .34 * m, wy = (k % 2 ? -1 : 1) * m * H * .035 * Math.sin(v * Math.PI);
      for (let i = 0; i <= NU; i++, p += 6, q += 9) {
        const x = (A[p] * u + B[p] * t - cx) * eng, z = A[p + 2] * u + B[p + 2] * t;
        G[q] = x * c + z * s + cx; G[q + 1] = A[p + 1] * u + B[p + 1] * t + wy; G[q + 2] = -x * s + z * c + wz;
        G[q + 6] = A[p + 3] * u + B[p + 3] * t; G[q + 7] = A[p + 4] * u + B[p + 4] * t; G[q + 8] = A[p + 5] * u + B[p + 5] * t;
      }
    }
  }
  if (ART[k] === 'schleife' && g > 0) for (const hin of [1, -1]) {
    const j0 = hin > 0 ? 0 : NV, V = wert(k).vers, v = j0 / NV, te = ss(0, 1, clamp(g * (1 + V) - V * (k % 2 ? v : 1 - v))), at = (j, i) => (j * C + i) * 9, a = at(j0 + hin * (ECK + 8), 0), b = at(j0 + hin * (ECK + 8), NU);
    const ra = Math.hypot(G[a] - G[b], G[a + 1] - G[b + 1], G[a + 2] - G[b + 2]) / 2 * ss(0, .14, g) * (1 - ss(.62, 1, te)); if (ra < 1) continue;
    for (let n = 0, d = 0, l = at(j0, NU / 2), x0 = G[l], y0 = G[l + 1], z0 = G[l + 2]; n < NV / 2; n++) { const j = j0 + hin * n, m = at(j, NU / 2), x = G[m], y = G[m + 1], z = G[m + 2]; d += Math.hypot(x - x0, y - y0, z - z0); x0 = x; y0 = y; z0 = z; if (d >= ra) break;
      const f = Math.max(.015, Math.sqrt(1 - (1 - d / ra) ** 2)); for (let i = 0, q = at(j, 0); i <= NU; i++, q += 9) { G[q] = x + (G[q] - x) * f; G[q + 1] = y + (G[q + 1] - y) * f; G[q + 2] = z + (G[q + 2] - z) * f; } }
  }
  if (k === 0 && auftritt > 0) for (let j = 0, q = 0; j <= NV; j++) { const v = j / NV, an = auftritt * (.5 + 1.5 * v), c = Math.cos(an), s = Math.sin(an); for (let i = 0; i <= NU; i++, q += 9) { const x = G[q], z = G[q + 2]; G[q] = x * c + z * s; G[q + 2] = -x * s + z * c; } }
  if (druck.a > .01) { const R2 = M ? 5200 : 15000, a = druck.a * (M ? 9 : 15); for (let q = 0; q < NN * 9; q += 9) { const dx = G[q] - druck.x, dy = G[q + 1] - druck.y, d = 1 + (dx * dx + dy * dy) / R2; if (d < 9) G[q + 2] -= a / (d * d); } }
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
const schilder = []; $$('.auf').forEach(u => { const k = secs.indexOf(u.closest('.s')), n = +u.dataset.teile; $$('li', u).forEach((li, i) => schilder.push({ li, k, i, n })); });
const sonnenb = document.createElement('a'); sonnenb.className = 'mitte'; sonnenb.target = '_blank'; sonnenb.rel = 'noopener'; sonnenb.tabIndex = -1; sonnenb.setAttribute('aria-hidden', 'true'); if (iB >= 0) pins[iB].append(sonnenb);
function schilderMessen() {
  for (const s of schilder) { const b = box[s.k]; let w, h;
    if (ART[s.k] === 'lamellen') { w = Math.min(b.w * .965, 860); h = Math.min(b.h * .97, M ? 860 : 640) / s.n; }
    else if (ART[s.k] === 'streifen') { w = Math.min(b.w * (M ? .98 : .93), M ? 680 : 636); s.y = FR.g[s.i]; h = FR.g[s.i + 1] - s.y; s.h = h; s.li.style.width = w + 'px'; continue; }
    else if (ART[s.k] === 'stufen') { w = Math.min(b.w * .92, 800); h = Math.min(b.h * .98, M ? 720 : 600) / 3 * .945; }
    else if (ART[s.k] === 'blase') { const m = blaseMass(b); w = m.bw; h = m.bh; }
    else if (M) { w = Math.min(b.w * .96, 680); h = Math.min(b.h * .97 / 3, 270); }
    else { w = Math.min(b.w / 3 * .985, 440); h = Math.min(b.h * .9, w * 1.1); }
    s.li.style.width = w + 'px'; s.li.style.height = h + 'px'; s.w = w; s.h = h; }
  if (iB < 0) return;
  const ph = Math.min(box[iB].h * .84, M ? W * 1.16 : 620), pw = ph * .462; Object.assign(sonnenb.style, { width: pw + 'px', height: ph + 'px', left: (W - pw) / 2 + 'px', top: H / 2 - box[iB].y - ph / 2 + 'px' });
}
function schildSetzen(k, dy) {
  const G = gitter, quer = ART[k] === 'tafel' && !M;
  if (ART[k] === 'streifen') return streifenText(k, dy);
  for (const s of schilder) { if (s.k !== k) continue;
    let i0 = 0, i1 = NU, j0 = 0, j1 = NV; if (quer) { i0 = NU / s.n * s.i; i1 = i0 + NU / s.n; } else if (ART[k] === 'stufen') { j0 = NV / 3 * s.i + NV / 12; j1 = NV / 3 * (s.i + 1); } else { j0 = NV / s.n * s.i; j1 = j0 + NV / s.n; if (ART[k] === 'lamellen') { const q = Math.round(NV / s.n / 4); j0 += q; j1 -= q; } }
    const a = (j0 * C + i0) * 9, b = (j0 * C + i1) * 9, c = (j1 * C + i0) * 9, d = (j1 * C + i1) * 9, e = [0, 1, 2].map(n => (G[a + n] + G[b + n] + G[c + n] + G[d + n]) / 4);
    let X = [0, 1, 2].map(n => G[b + n] - G[a + n]), Y = [0, 1, 2].map(n => G[c + n] - G[a + n]); const lx = Math.hypot(...X), ly = Math.hypot(...Y); X = X.map(v => v / lx); Y = Y.map(v => v / ly);
    const Zx = X[1] * -Y[2] + X[2] * Y[1], Zy = X[2] * -Y[0] + X[0] * Y[2], Zz = X[0] * -Y[1] + X[1] * Y[0];
    if (ART[k] === 'blase') { const m = (Math.round(NV / 2) * C + NU / 2) * 9; e[2] = G[m + 2] + 2; e[1] = (G[a + 1] + G[b + 1] + G[c + 1] + G[d + 1]) / 4; }
    if (ART[k] === 'lamellen') { const m = ((j0 + j1) / 2 * C + NU / 2) * 9 | 0; e[2] = G[Math.round((j0 + j1) / 2) * C * 9 + NU / 2 * 9 + 2]; }
    const f = v => v.toFixed(5);
    s.li.style.transform = `matrix3d(${f(X[0])},${f(-X[1])},${f(X[2])},0,${f(Y[0])},${f(-Y[1])},${f(Y[2])},0,${f(Zx)},${f(-Zy)},${f(Zz)},0,${(e[0] + W / 2).toFixed(2)},${(H / 2 - e[1] + dy).toFixed(2)},${(e[2] + (ART[k] === 'streifen' ? 9 : 5)).toFixed(2)},1) translate(-50%,-50%)`;
  }
}
function streifenText(k, dy) {
  const G = gitter, e8 = NV / 8, a = e8 * C * 9, b = a + NU * 9, c = (NV - e8) * C * 9; let X = [0, 1, 2].map(n => G[b + n] - G[a + n]), Y = [0, 1, 2].map(n => G[c + n] - G[a + n]); const lx = Math.hypot(...X), ly = Math.hypot(...Y); X = X.map(v => v / lx); Y = Y.map(v => v / ly);
  const Z = [X[1] * -Y[2] + X[2] * Y[1], X[2] * -Y[0] + X[0] * Y[2], X[0] * -Y[1] + X[1] * Y[0]], o = [0, 1, 2].map(n => (G[a + n] + G[b + n]) / 2), of = frAuf(lage(sm).k === k ? lage(sm).h : 0), f = v => v.toFixed(5);
  for (const s of schilder) { if (s.k !== k) continue; const y0 = s.y - of, hoch = s.li.offsetHeight || s.h, c0 = Math.max(0, 5 - y0 - (s.h - hoch) / 2), c1 = Math.max(0, y0 + (s.h + hoch) / 2 - FR.lh + (M ? 20 : 28)), weg = c0 + c1 >= hoch; s.li.style.visibility = weg ? 'hidden' : ''; if (weg) continue;
    const m = y0 + s.h / 2; s.li.style.clipPath = c0 || c1 ? `inset(${c0.toFixed(1)}px 0 ${c1.toFixed(1)}px 0)` : '';
    s.li.style.transform = `matrix3d(${f(X[0])},${f(-X[1])},${f(X[2])},0,${f(Y[0])},${f(-Y[1])},${f(Y[2])},0,${f(Z[0])},${f(-Z[1])},${f(Z[2])},0,${(o[0] + Y[0] * m + W / 2).toFixed(2)},${(H / 2 - o[1] - Y[1] * m + dy).toFixed(2)},${(o[2] + Y[2] * m + 14).toFixed(2)},1) translate(-50%,-50%)`; }
}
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
const brief = pins[iBrief]; if (brief) brief.addEventListener('focusin', () => { klappZ = 1; wecken(); }); if (brief) brief.addEventListener('focusout', () => { klappZ = 0; wecken(); });
if (zeiger.matches && brief) $$('.k', brief).forEach(b => { b.addEventListener('pointerenter', () => { klappZ = 1; wecken(); }); b.addEventListener('pointerleave', () => { klappZ = brief.contains(document.activeElement) ? 1 : 0; wecken(); }); });
if (iB >= 0) { let x0 = null, y0, zog = false; const p = stapel, da = () => { const l = lage(scrollY); return (l.k === iB && l.g < .3) || (l.k === iB - 1 && l.g > .8); };
  p.addEventListener('dragstart', e => { if (da()) e.preventDefault(); });
  p.addEventListener('pointerdown', e => { zog = false; if (!da()) return; x0 = e.clientX; y0 = scrollY; zog = false; });
  addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 8) zog = true; if (zog) { const l = HALT[iB] * H; scrollTo({ top: clamp(y0 - dx * l / (BILDER - 1) / (sonnenb.offsetWidth * 1.2), tops[iB], tops[iB] + l), behavior: 'instant' }); } }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x0 = null; });
  p.addEventListener('click', e => { if (zog) { e.preventDefault(); e.stopPropagation(); zog = false; return; } if (!da() || e.target.closest('a')) return; const b = sonnenb.getBoundingClientRect(); if (e.clientY < b.top || e.clientY > b.bottom) return; zuBild(namK + Math.round((e.clientX - W / 2) / (b.width * 1.2)), 'smooth'); }, true); }
function zuBild(i, wie) { scrollTo({ top: tops[iB] + HALT[iB] * H * clamp(i, 0, BILDER - 1) / (BILDER - 1), behavior: ruhe.matches ? 'instant' : wie }); }
if (!KOPF) document.addEventListener('focusin', e => { const k = secs.findIndex(s => s.contains(e.target)); if (k < 0) return; if (k === iB && e.target.closest('.namen')) { const i = namen.indexOf(e.target.closest('li')); if (i !== namK || lage(scrollY).k !== iB) zuBild(i, 'instant'); return; } if (k === FR.k && e.target.closest('.auf')) { const s = schilder.find(s => s.li.contains(e.target)), of = clamp(s.y + s.h / 2 - FR.lh / 2, 0, FR.L - FR.lh); scrollTo({ top: tops[k] + HALT[k] * H * (.07 + .86 * of / Math.max(1, FR.L - FR.lh)), behavior: 'instant' }); return; } const l = lage(scrollY); if (l.k !== k || l.g > 0) scrollTo({ top: tops[k] + HALT[k] * H * .6, behavior: 'instant' }); });
addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - altY) > 6) { kopf.classList.toggle('weg', y > altY && y > 40); altY = y; } wecken(); }, { passive: true });
function lage(y) {
  if (KOPF) return { k: 0, g: 0, h: clamp(.35 + y / H * .8) };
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
    if (SCHI[k]) for (const s of schilder) if (s.k === k) s.li.style.pointerEvents = o < .4 ? 'none' : '';
  }
}
const SCHI = ART.map((a, k) => schilder.some(s => s.k === k));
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
  uhr += dt; geschw = zu(geschw, still ? 0 : clamp((scrollY_ - sm) / H * 2.2, -1, 1), .002, z * .6);
  if (druck.tx !== undefined) { druck.x = zu(druck.x, druck.tx, .5, z * 1.2 > 1 ? 1 : z * 1.2); druck.y = zu(druck.y, druck.ty, .5, z * 1.2 > 1 ? 1 : z * 1.2); }
  if (druck.z && t > druck.bis) druck.z = 0; else if (druck.z) aktiv = true; druck.a = zu(druck.a, druck.z, .008, z * .55);
  licht.x = zu(licht.x, druck.z ? clamp(druck.x / W * 2, -1, 1) : 0, .003, z * .4); licht.y = zu(licht.y, druck.z ? clamp(druck.y / H * 2, -1, 1) : 0, .003, z * .4);
  const oben = !still && scrollY_ < H * .4 && t - wach < 30000; atem = zu(atem, oben ? 1 : 0, .004, z * .12); if (atem > 0) aktiv = true;
  let l = lage(sm); const echt = lage(scrollY_); texte(echt);
  if (still) { if (l.g > .5) l = { k: l.k + 1, g: 0, h: 1 }; else l = { k: l.k, g: 0, h: l.k === iB || l.k === FR.k ? l.h : 1 }; if (l.k !== ruheK) { if (ruheK >= 0) { cv.style.transition = 'none'; cv.style.opacity = 0; requestAnimationFrame(() => { cv.style.transition = ''; cv.style.opacity = 1; }); } ruheK = l.k; } }
  const nk = echt.g > .5 ? echt.k + 1 : echt.k; if (nk !== navK) { navK = nk; $$('nav a').forEach(a => a.classList.toggle('da', !KOPF ? a.dataset.ab === kenn[nk] : a.classList.contains('da'))); if (nk !== iH) spotWahl = -1; }
  const x = clamp((l.k === iB ? l.h : l.k > iB ? 1 : 0) * (BILDER - 1), 0, BILDER - 1), n0 = Math.min(BILDER - 2, Math.floor(x)), shift = still ? Math.round(x) : n0 + ss(.12, .88, x - n0), akt = Math.round(shift);
  if (iB >= 0 && akt !== namK) { namK = akt; namen.forEach((e, i) => e.classList.toggle('an', i === akt)); sonnenb.href = $('a', namen[akt]).href; }
  const si = brZ ? -1 : spotWahl >= 0 ? spotWahl : l.k === iH ? Math.min(3, Math.floor(l.h * 4.2 - .15)) : -1, zeigen = l.k === iH && l.g < .1 && si >= 0; if (si >= 0) spotI = si; spotA = zu(spotA, zeigen ? 1 : 0, .01, z * .8);
  if ((l.k === iH ? si : -1) !== findK) { findK = l.k === iH ? si : -1; finden.forEach((e, i) => e.classList.toggle('an', i === findK)); }
  brA = zu(brA, brZ, .01, z * .9); if (brW < 1) { brW = Math.min(1, brW + dt / .55); if (still) brW = 1; aktiv = true; }
  heissA = zu(heissA, heiss ? 1 : 0, .01, z);
  if (iBrief >= 0) { if (still) siegelA = l.k === iBrief ? 1 : 0; else if (l.k === iBrief && siegelT) { if (siegelA < 1) { siegelA = Math.min(1, siegelA + dt / .7); aktiv = true; } } else siegelA = l.k === iBrief - 1 ? Math.min(siegelA, ss(.84, .98, l.g)) : 0; }
  mischen(l.k, l.g, l.h);
  const hs = heiss || heissAus;
  if (heissA > 0 && hs && hs.k === l.k && l.g === 0 && zeiger.matches && ART[hs.k] === 'lamellen') { const per = NV / hs.n, a = hs.i * per; for (let j = a; j <= a + per; j++) { const e = 9 * heissA * Math.pow(Math.sin((j - a) / per * Math.PI), .5); for (let i = 0, q = j * C * 9; i < C; i++, q += 9) gitter[q + 2] += e; } }
  if (SCHI[l.k]) schildSetzen(l.k, 0);
  if (l.g > .5 && SCHI[l.k + 1]) schildSetzen(l.k + 1, 0);
  const hoch = clamp(scrollY_ - tops[N - 1], 0, ueber); if (hoch !== altHoch) { altHoch = hoch; pins[N - 1].style.transform = hoch ? `translateY(${-hoch}px)` : ''; }
  malen(l, shift, hs, hoch);
  if (!offen) { offen = true; root.classList.remove('warte'); setTimeout(() => { aufwaermen(); ladeBilder(); }, 60); }
  if (aktiv && !document.hidden) requestAnimationFrame(bild); else { laeuft = false; }
}
async function aufwaermen() { siegelRechnen(); for (let k = 0; k < N - 1; k++) { await naechstes(); const a = auftritt, b = atem; auftritt = atem = 0; mischen(k, .5, 1); auftritt = a; atem = b; schluessel[0] = schluessel[1] = ''; wecken(); } }
function tempo(ms) {
  if (ms > 200) return; messung.push(ms); if (messung.length < 24) return;
  const m = messung.slice().sort((a, b) => a - b)[14]; messung.length = 0;
  if (m > 24 && stufe < stufen.length - 1) { stufe++; const d = Math.min(devicePixelRatio || 1, stufen[stufe]); cv.width = Math.round(W * d); cv.height = Math.round(HC * d); }
}
function malen(l, shift, hs, hoch) {
  if (gl.isContextLost()) return;
  const k = l.k, g = ss(0, 1, l.g), d = mix(wert(k).dick, wert(Math.min(k + 1, N - 1)).dick, g) / 2 * (M ? .8 : 1);
  randBauen(d);
  gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, gitter); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, rand);
  const nah = Math.max(60, D - 1000), fern = D + 2600, u = P1.u, wand = M ? 85 : 190;
  if (!SW) { SW = 192; SH = Math.max(96, Math.min(400, Math.round(192 * HC / W))); if (W > HC) { SH = 160; SW = Math.min(400, Math.round(160 * W / HC)); }
    for (let i = 0; i < 2; i++) { ft[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ft[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SW, SH, 0, gl.RED, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); fbo[i] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[i]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft[i], 0); } }
  const sheet = () => { gl.useProgram(P1.p); gl.uniform4f(u.uV, 2 * D / W, 2 * D / HC, D, 1 - H / HC); gl.uniform2f(u.uZ, (fern + nah) / (fern - nah), -2 * fern * nah / (fern - nah)); gl.uniform1f(u.uDick, d); gl.uniform1f(u.uHoch, hoch); gl.uniform1i(u.uA, 2); gl.uniform1i(u.uF, 3); gl.uniform1i(u.uB, 4); };
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, fotos); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D_ARRAY, brT || tex); gl.activeTexture(gl.TEXTURE0);
  gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.viewport(0, 0, SW, SH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  sheet(); gl.uniform1f(u.uSchatten, wand); gl.uniform1f(u.uSeite, 0); gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.useProgram(PB.p); gl.bindVertexArray(qvao); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(PB.u.uS, 0);
  const weit = M ? 1.25 : 1.5;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[1]); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform2f(PB.u.uR, weit / SW, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0]); gl.bindTexture(gl.TEXTURE_2D, ft[1]); gl.uniform2f(PB.u.uR, 0, weit / SH); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
  gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); sheet(); gl.uniform1f(u.uSchatten, 0); gl.uniform1f(u.uD, D);
  gl.uniform1f(u.uStr, k === 0 && !KOPF ? -(1 - ss(.1, .75, l.g)) * FA.rueck : 0);
  const da = f => { const a = f(ART[k]) ? 1 : 0, b = f(ART[k + 1]) ? 1 : 0; return a && b ? 1 : a ? 1 - ss(.06, .4, l.g) : b ? ss(.6, .92, l.g) : 0; };
  gl.uniform1f(u.uPic, !geladen ? 0 : da(a => a === 'handy' || a === 'band'));
  gl.uniform1f(u.uFoto, !fotoDa ? 0 : ART[k] === 'foto' ? 1 - ss(0, .06, l.g) : ART[k + 1] === 'foto' ? ss(.88, .97, l.g) : 0);
  gl.uniform3f(u.uBr, brL, ss(0, 1, brW), brA * (k === iH ? 1 - ss(.02, .35, l.g) : k === iH - 1 ? 1 : 0)); gl.uniform1f(u.uShift, shift); gl.uniform1f(u.uDa, geladen); const lx = licht.x * .9 + Math.sin(sm / H * 2.1) * .55 - auftritt * 1.6 + geschw * .5, ly = licht.y * .6 + geschw * .7 + Math.sin(sm / H * 1.3 + uhr * (atem > 0 ? .0 : 0)) * .25 + Math.sin(uhr * .8) * .22 * atem;
  gl.uniform3f(u.uL, lx, ly, Math.sin(sm / H * 1.7) * .3 + geschw * .4); gl.uniform4f(u.uFinger, druck.x, druck.y - hoch, 170, druck.a); gl.uniform1f(u.uRuhig, mix(k === 0 ? .9 : .66, 1, Math.sin(clamp(l.g) * Math.PI)));
  let hu = [0, 0, 0, 0]; if (hs && hs.k === k) hu = ART[hs.k] === 'tafel' && !M ? [hs.i / 3, (hs.i + 1) / 3, 0, 1] : ART[hs.k] === 'streifen' ? (() => { const of = frAuf(l.h), v = y => 1 / 8 + .75 * clamp((y - of) / FR.lh); return [0, 1, v(hs.y), v(hs.y + hs.h)]; })() : [0, 1, hs.i / hs.n, (hs.i + 1) / hs.n];
  gl.uniform4fv(u.uHot, hu); gl.uniform1f(u.uHotA, l.g < .15 ? heissA : 0); gl.uniform4fv(u.uSpot, SPOT[spotI]); gl.uniform1f(u.uSpotA, spotA);
  gl.bindVertexArray(vao); gl.uniform1f(u.uRand, 0); gl.enable(gl.CULL_FACE); gl.frontFace(gl.CCW);
  gl.uniform1f(u.uSeite, 1); gl.cullFace(gl.BACK); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.uniform1f(u.uRand, .2); gl.uniform1f(u.uSeite, -1); gl.cullFace(gl.FRONT); gl.drawElements(gl.TRIANGLES, idxN, gl.UNSIGNED_SHORT, 0);
  gl.disable(gl.CULL_FACE); gl.uniform1f(u.uRand, 1); gl.uniform1f(u.uSeite, 0); gl.bindVertexArray(rvao); gl.drawElements(gl.TRIANGLES, RN * 6, gl.UNSIGNED_SHORT, 0);
  const probe = siegelT && !siegelWarm; if (probe) siegelWarm = true;
  if (probe || ART[k] === 'brief' || ART[k + 1] === 'brief') siegelMalen([2 * D / W, 2 * D / HC, D, 1 - H / HC], [(fern + nah) / (fern - nah), -2 * fern * nah / (fern - nah)], hoch, lx, ly, probe && siegelA <= 0);
  gl.depthFunc(gl.LEQUAL); gl.useProgram(PW.p); gl.bindVertexArray(qvao); const w = PW.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ft[0]); gl.uniform1i(w.uS, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, noise); gl.uniform1i(w.uN, 1); gl.activeTexture(gl.TEXTURE0);
  gl.uniform2f(w.uG, W, HC); gl.uniform3f(w.uL, lx * .8, ly * .6, 0); gl.uniform1f(w.uOff, sm * .12 + hoch); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindVertexArray(null);
}
cv.addEventListener('webglcontextlost', e => e.preventDefault());
cv.addEventListener('webglcontextrestored', () => { try { initGL(); wecken(); ladeBilder(); siegelRechnen(); } catch (_) { ohneSzene(); } });
try { initGL(); } catch (e) { console.error(e); ohneSzene(); return; }
let altW = 0, altH = 0; const neu = () => { const w = root.clientWidth, h = stapel.offsetHeight; if (w === altW && h === altH && HC === cv.clientHeight) return; if (altW) { SW = 0; } const l = altW ? lage(scrollY) : null; altW = w; altH = h; messen(); if (l && l.k) scrollTo({ top: tops[l.k] + (l.g ? HALT[l.k] + l.g * UEB : l.h * HALT[l.k]) * H, behavior: 'instant' }); sm = null; };
const los = () => { neu(); addEventListener('resize', neu); if (window.ResizeObserver) { let n = 0; const o = new ResizeObserver(() => { cancelAnimationFrame(n); n = requestAnimationFrame(messen); }); slots.forEach(s => o.observe(s)); o.observe(pins[N - 1]); } if (location.hash && !KOPF) { const k = kenn.indexOf(location.hash.slice(1)); if (k >= 0) scrollTo({ top: tops[k], behavior: 'instant' }); } };
const schrift = document.fonts ? Promise.all([document.fonts.load('760 40px Archivo'), document.fonts.load('400 17px Archivo')]) : Promise.resolve(); schrift.then(los, los);
ruhe.addEventListener('change', () => { ruheK = -1; cv.style.opacity = 1; deck.fill(-1); wecken(); });
addEventListener('sprache', () => { if (!W) return; const l = lage(scrollY); secs.forEach(s => s.setAttribute('aria-label', $('h1,h2', s).textContent)); messen(); if (l.k) scrollTo({ top: tops[l.k] + (l.g ? HALT[l.k] + l.g * UEB : l.h * HALT[l.k]) * H, behavior: 'instant' }); sm = null; });
window.__szene = { stufe: () => stufen[stufe], art: () => ART, form: () => lage(scrollY), tops: () => tops, halt: HALT, branche };
})();
