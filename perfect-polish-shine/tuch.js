/* Rotes Tuch: echte Pixel aus dem Foto der Firma, als Netz ueber die Karosserielinien gefuehrt.
   Masse in Bildeinheiten 1200 x 900. */
(function(){
'use strict';
// Je Auto: fuenf Schienen von der hinteren Silhouette bis zum Boden [t,x,y]; kasten = Lage des Tuchbilds
window.TUCH_AUTOS={porsche:{ecke:.115,kasten:[168,360,960,456],schienen:[
 [[0,180,590],[.08,255,508],[.17,360,476],[.27,485,460],[.36,582,384],[.44,650,366],[.6,800,364],[.7,878,382],[.8,950,406],[.9,1010,403],[1,1078,394],[1.15,1112,440],[1.35,1150,560],[1.6,1250,600],[2.6,1700,600]],
 [[0,430,534],[.17,520,500],[.27,600,478],[.44,730,424],[.6,850,400],[.8,985,424],[1,1083,430],[1.15,1120,470],[1.35,1165,580],[1.6,1265,615],[2.6,1715,615]],
 [[0,690,550],[.25,765,512],[.5,870,482],[.75,975,490],[1,1086,500],[1.15,1128,530],[1.35,1178,612],[1.6,1280,640],[2.6,1730,640]],
 [[0,708,652],[.25,800,652],[.5,895,622],[.75,990,592],[1,1092,590],[1.15,1138,612],[1.35,1190,660],[1.6,1292,672],[2.6,1742,672]],
 [[0,742,818],[.25,835,818],[.5,930,784],[.75,1025,712],[1,1122,668],[1.15,1160,680],[1.35,1212,702],[1.6,1310,712],[2.6,1760,712]]]},
m140i:{ecke:.24,kasten:[150,200,1050,560],schienen:[
 [[0,212,420],[.1,250,382],[.2,345,362],[.32,480,343],[.42,570,278],[.52,662,237],[.65,790,222],[.78,908,222],[.9,1040,266],[1,1104,350],[1.15,1150,430],[1.35,1200,540],[1.6,1300,570],[2.6,1750,570]],
 [[0,440,392],[.2,560,358],[.32,612,335],[.5,760,292],[.65,882,285],[.8,985,302],[1,1116,400],[1.15,1160,470],[1.35,1212,565],[1.6,1312,590],[2.6,1762,590]],
 [[0,772,392],[.25,852,365],[.5,942,362],[.75,1034,385],[1,1130,472],[1.15,1172,530],[1.35,1224,600],[1.6,1322,620],[2.6,1772,620]],
 [[0,808,505],[.25,885,512],[.5,968,515],[.75,1050,520],[1,1150,556],[1.15,1190,596],[1.35,1240,645],[1.6,1338,655],[2.6,1788,655]],
 [[0,870,748],[.25,945,745],[.5,1015,738],[.75,1095,712],[1,1204,678],[1.15,1235,685],[1.35,1275,700],[1.6,1360,705],[2.6,1810,705]]]}};

var NT=260,T0=-.1,T1=2.6,NU=44,NA=170,U0=-.02,U1=1.03;
function pchip(k,t){ // monoton, kein Ueberschwingen
  var n=k.length,i=0;if(t<=k[0][0])return lin(k[0],k[1],t);if(t>=k[n-1][0])return lin(k[n-2],k[n-1],t);
  while(t>k[i+1][0])i++;var h=k[i+1][0]-k[i][0],s=(t-k[i][0])/h,o=[];
  for(var c=1;c<3;c++){var m0=sl(k,i,c)*h,m1=sl(k,i+1,c)*h,s2=s*s,s3=s2*s;
    o.push((2*s3-3*s2+1)*k[i][c]+(s3-2*s2+s)*m0+(3*s2-2*s3)*k[i+1][c]+(s3-s2)*m1)}
  return o}
function lin(a,b,t){var s=(t-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*s,a[2]+(b[2]-a[2])*s]}
function sl(k,i,c){var n=k.length;if(i===0)return (k[1][c]-k[0][c])/(k[1][0]-k[0][0]);if(i===n-1)return (k[i][c]-k[i-1][c])/(k[i][0]-k[i-1][0]);
  var a=(k[i][c]-k[i-1][c])/(k[i][0]-k[i-1][0]),b=(k[i+1][c]-k[i][c])/(k[i+1][0]-k[i][0]);return a*b<=0?0:2*a*b/(a+b)}
function cr(p,u){var x=u*4,i=Math.max(0,Math.min(3,Math.floor(x))),s=x-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(4,i+2)];
  function f(j){return .5*(2*b[j]+(c[j]-a[j])*s+(2*a[j]-5*b[j]+4*c[j]-d[j])*s*s+(3*b[j]-a[j]-3*c[j]+d[j])*s*s*s)}return [f(0),f(1)]}
window.Tuch=function(cv,opt){
  var R=opt.auto.schienen,TX=opt.auto.kasten[0],TY=opt.auto.kasten[1],TW=opt.auto.kasten[2],TH=opt.auto.kasten[3],EC=opt.auto.ecke;
var TAB=new Float32Array((NT+1)*(NU+1)*2);
for(var i=0;i<=NT;i++){var t=T0+(T1-T0)*i/NT,p=R.map(function(k){return pchip(k,t)});
  for(var j=0;j<=NU;j++){var q=cr(p,U0+(U1-U0)*j/NU),o=(i*(NU+1)+j)*2;TAB[o]=q[0];TAB[o+1]=q[1]}}
function at(t,j,out){var x=(t-T0)/(T1-T0)*NT;x=x<0?0:x>NT-.001?NT-.001:x;var i=x|0,s=x-i,a=(i*(NU+1)+j)*2,b=a+(NU+1)*2;
  out[0]=TAB[a]+(TAB[b]-TAB[a])*s;out[1]=TAB[a+1]+(TAB[b+1]-TAB[a+1])*s}


  var ca={alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:!!window.__tuchtest},g2=cv.getContext('webgl2',ca),gl=g2||cv.getContext('webgl',ca);
  if(!gl)return null;
  var nv=(NA+1)*(NU+1),V=new Float32Array(nv*6),I=new Uint16Array(NA*NU*6),k=0,a,j;
  for(a=0;a<NA;a++)for(j=0;j<NU;j++){var v=a*(NU+1)+j;I[k++]=v;I[k++]=v+1;I[k++]=v+NU+1;I[k++]=v+1;I[k++]=v+NU+2;I[k++]=v+NU+1}
  var A0=-.05,A1=1.03,P=[0,0],Q=[0,0];
  for(a=0;a<=NA;a++)for(j=0;j<=NU;j++){at(A0+(A1-A0)*a/NA,j,P);var w=(a*(NU+1)+j)*6;V[w+2]=(P[0]-TX)/TW;V[w+3]=(P[1]-TY)/TH}
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
  var pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 t;attribute vec2 s;uniform vec4 v;uniform vec2 o;varying vec2 T;varying vec2 S;void main(){T=t;S=s;vec2 q=(p+o*smoothstep(.12,.45,s.y)-v.xy)/v.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D m;uniform vec4 c;varying vec2 T;varying vec2 S;void main(){if(T.x<0.||T.y<0.||T.x>1.||T.y>1.)discard;float y=clamp(T.y,.003,.997)*.5;vec4 k=vec4(texture2D(m,vec2(T.x,y),-.6).rgb,smoothstep(.04,.96,texture2D(m,vec2(T.x,y+.5),-.3).g));if(c.a>0.){gl_FragColor=vec4(c.rgb*c.a*k.a,c.a*k.a);return;}'+
    'vec3 r=k.rgb;float d=clamp(-S.x,0.,1.),h=clamp(S.x,0.,1.);r*=mix(vec3(1.),vec3(.40,.16,.18),d);r+=vec3(.05,.17,.16)*h*h;gl_FragColor=vec4(min(r,1.)*k.a,k.a);}'));
  gl.linkProgram(pr);gl.useProgram(pr);
  var vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
  ['p','t','s'].forEach(function(n,i){var l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,24,i*8)});
  var uv=gl.getUniformLocation(pr,'v'),uo=gl.getUniformLocation(pr,'o'),uc=gl.getUniformLocation(pr,'c');
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,opt.bild);
  if(g2)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,g2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  // Zustand: jede Hoehe u folgt der Hand mit eigener Feder, der Saum am traegsten
  var D=new Float32Array(NU+1),G=new Float32Array(NU+1),ziel=0,griff=.45,raf=0,last=0,st={};
  var F=[];for(a=0;a<=NA;a++){var s=A0+(A1-A0)*a/NA;F.push([Math.sin(s*61+.6)+.6*Math.sin(s*97+2.1)+.35*Math.sin(s*151),Math.cos(s*61+.6)*.62+.6*Math.cos(s*97+2.1)+.55*Math.cos(s*151)])}
  function netz(){
    var c=.30;
    for(j=0;j<=NU;j++){var u=j/NU,d=D[j],z=d-ziel;
      for(a=0;a<=NA;a++){
        var s=A0+(A1-A0)*a/NA,x=s,y=d+c*s,m=.05,df=(y-x)/m,e=df>30?1:df<-30?0:1/(1+Math.exp(-df)),
            tt=d<=0?s+d*Math.exp(-s*5):x+m*(df>30?df:Math.log(1+Math.exp(df))),
            g=d<=0?0:e*(1-c)*Math.min(1,d*3.2); // g: wie stark gerafft
        if(d>0)tt-=m*Math.log(1+Math.exp((0-(1-c)*s)/m))*Math.exp(-d*14); // Ruhelage exakt
        at(tt,j,P);at(tt+.01,j,Q);
        var nx=Q[1]-P[1],ny=-(Q[0]-P[0]),l=Math.hypot(nx,ny)||1,w=F[a][0],wv=w*Math.cos(u*2.2+s*3)+.5*Math.sin(u*9+s*40),
            h=g*(5+wv*3.2)*(1-u*.55)*Math.min(1,.25+u*5),o=(a*(NU+1)+j)*6;
        V[o]=P[0]+nx/l*h+g*Math.sin(u*7+s*23)*2.2;V[o+1]=P[1]+ny/l*h;
        V[o+4]=g*F[a][1]*(.42+.2*Math.sin(u*5+s*17));V[o+5]=u;
      }}
  }
  function malen(){
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);var b=st.v;gl.uniform4f(uv,b[0],b[1],b[2],b[3]);
    var S=[[-3,3],[-6,5],[-9,8],[-13,11],[-18,14],[-4,7],[-9,14],[3,8],[6,11]];
    gl.uniform4f(uc,.02,.01,.015,.085);
    for(var i=0;i<S.length;i++){gl.uniform2f(uo,S[i][0],S[i][1]);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}
    gl.uniform4f(uc,0,0,0,0);gl.uniform2f(uo,0,0);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);
  }
  // hinter der Hand bleibt der Saum zurueck, die ferne Ecke laeuft vor (sonst steht sie ueber die Silhouette)
  function rueck(u,z){var a=u-griff;return a>0?Math.min(.13,z*.5)*Math.pow(a,1.35)*1.5:-Math.min(EC,z*(EC>.2?1.1:.5))*(1-(EC>.2?.6:.25)*Math.max(0,Math.min(1,(z-.25)/.3)))*Math.pow(-a/griff,1.5)}
  function schritt(dt){var ruhe=true;for(j=0;j<=NU;j++){var u=j/NU,ab=Math.abs(u-griff),zl=ziel>.02&&ziel<1.9?ziel-rueck(u,ziel):ziel,
      f=ziehen?210-150*ab:60-26*ab,b=2*Math.sqrt(f)*(.92-.3*u);G[j]+=((zl-D[j])*f-G[j]*b)*dt;D[j]+=G[j]*dt;if(Math.abs(G[j])>.0008||Math.abs(zl-D[j])>.0008)ruhe=false}return ruhe}
  var ziehen=false;
  function lauf(n){raf=0;var dt=Math.min(.034,(n-last)/1000||.016);last=n;var r=schritt(dt/2);r=schritt(dt/2)&&r;netz();malen();opt.aendert&&opt.aendert(D[NU*griff|0]);if(!r)raf=requestAnimationFrame(lauf)}
  function an(){if(!raf){last=performance.now();raf=requestAnimationFrame(lauf)}}
  var api={ziel:function(z,g){if(z!=null)ziel=Math.max(0,Math.min(2.45,z));if(g!=null)griff=g;an()},wert:function(){return ziel},zieht:function(b){ziehen=b;an()},
    sicht:function(v,w,h){st.v=v;cv.width=w;cv.height=h;netz();malen()},setze:function(z){ziel=z;for(j=0;j<=NU;j++){D[j]=z>.02&&z<1.9?z-rueck(j/NU,z):z;G[j]=0}netz();malen()},
    stand:function(){return D[NU*griff|0]},
    // Stelle auf der Schiene u, die waagrecht bei x liegt
    tBeiX:function(x,u){var b=1e9,r=0,j=Math.round(u*NU);for(var i=0;i<=NT;i++){var q=Math.abs(TAB[(i*(NU+1)+j)*2]-x);if(q<b){b=q;r=T0+(T1-T0)*i/NT}}return r},
    // t-Wert und Griffhoehe eines Bildpunkts (naechster Netzpunkt)
    ort:function(x,y){var b=1e9,r=null;for(var i=0;i<=NT;i+=2)for(j=0;j<=NU;j++){var o=(i*(NU+1)+j)*2,q=(TAB[o]-x)*(TAB[o]-x)+(TAB[o+1]-y)*(TAB[o+1]-y);if(q<b){b=q;r=[T0+(T1-T0)*i/NT,j/NU,Math.sqrt(q)]}}return r}};
  return api;
};
})();
