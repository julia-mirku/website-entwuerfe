/* Rotes Tuch: echte Pixel aus dem Foto der Firma, als Netz ueber die Karosserielinien gefuehrt.
   Masse in Bildeinheiten 1200 x 900. */
(function(){
'use strict';
// Je Auto: fuenf Schienen von der hinteren Silhouette bis zum Boden [t,x,y]; kasten = Lage des Tuchbilds
window.TUCH_AUTOS={porsche:{ecke:.115,kasten:[168,360,960,456],schienen:[
 [[0,180,590],[.08,255,508],[.17,360,476],[.27,485,460],[.36,582,384],[.44,650,366],[.6,800,364],[.7,878,382],[.8,950,406],[.9,1010,403],[1,1078,394],[1.15,1122,402],[1.35,1192,424],[1.6,1290,452],[2.6,1740,500]],
 [[0,430,534],[.17,520,500],[.27,600,478],[.44,730,424],[.6,850,400],[.8,985,424],[1,1083,430],[1.15,1126,436],[1.35,1196,456],[1.6,1294,482],[2.6,1744,524]],
 [[0,690,550],[.25,765,512],[.5,870,482],[.75,975,490],[1,1086,500],[1.15,1132,508],[1.35,1202,526],[1.6,1300,546],[2.6,1750,576]],
 [[0,708,652],[.25,800,652],[.5,895,622],[.75,990,592],[1,1092,590],[1.15,1142,598],[1.35,1210,612],[1.6,1308,626],[2.6,1758,640]],
 [[0,742,818],[.25,835,818],[.5,930,784],[.75,1025,712],[1,1122,668],[1.15,1166,676],[1.35,1232,690],[1.6,1328,702],[2.6,1778,706]]]},
m140i:{ecke:.24,kasten:[150,200,1050,560],schienen:[
 [[0,212,420],[.1,250,382],[.2,345,362],[.32,480,343],[.42,570,278],[.52,662,237],[.65,790,222],[.78,908,222],[.9,1040,266],[1,1104,350],[1.15,1152,376],[1.35,1224,410],[1.6,1322,440],[2.6,1772,480]],
 [[0,440,392],[.2,560,358],[.32,612,335],[.5,760,292],[.65,882,285],[.8,985,302],[1,1116,400],[1.15,1162,418],[1.35,1232,446],[1.6,1330,472],[2.6,1780,510]],
 [[0,772,392],[.25,852,365],[.5,942,362],[.75,1034,385],[1,1130,472],[1.15,1176,486],[1.35,1244,508],[1.6,1342,530],[2.6,1792,560]],
 [[0,808,505],[.25,885,512],[.5,968,515],[.75,1050,520],[1,1150,556],[1.15,1196,566],[1.35,1262,584],[1.6,1358,600],[2.6,1808,620]],
 [[0,870,748],[.25,945,745],[.5,1015,738],[.75,1095,712],[1,1204,678],[1.15,1235,685],[1.35,1275,700],[1.6,1360,705],[2.6,1810,705]]]}};

// Umriss des Tuchs in Netzkoordinaten (aus dem Foto gemessen): o,b oben/unten ueber t; l,r vorn/hinten ueber die Hoehe
var RAND={"porsche":{"o":[0.2614,0.0622,0.0112,0.0214,0.0311,0.0374,0.0433,0.0521,0.0627,0.0734,0.0872,0.0899,0.0931,0.0984,0.0945,0.0982,0.1032,0.1061,0.1104,0.1059,0.0879,0.0674,0.049,0.0405,0.0444,0.053,0.0593,0.0615,0.0605,0.0595,0.0606,0.0649,0.0706,0.076,0.0802,0.0824,0.0835,0.0854,0.0883,0.0921,0.0968,0.1023,0.1079,0.1151,0.1232,0.131,0.1423,0.1557,0.1691,0.1855,0.2094,0.2317,0.2468,0.2554,0.2592,0.2587,0.2562,0.255,0.2591,0.264,0.2555,0.2376,0.2168,0.1976,0.1822,0.1678,0.156,0.1488,0.1404,0.1366,0.133,0.134,0.1336,0.1355,0.1349,0.1318,0.1274,0.1251,0.125,0.125,0.125],"b":[0.8438,0.8597,0.9052,0.9454,0.952,0.9543,0.9567,0.9592,0.9612,0.9627,0.964,0.9651,0.9658,0.9624,0.9544,0.947,0.9436,0.9446,0.9452,0.9444,0.943,0.9398,0.9364,0.9356,0.9379,0.9404,0.9428,0.9457,0.9467,0.9447,0.9417,0.9391,0.9376,0.937,0.9364,0.936,0.9361,0.9362,0.9346,0.9316,0.9295,0.9286,0.9294,0.9312,0.9325,0.9321,0.9308,0.9294,0.9258,0.9171,0.9087,0.9089,0.9135,0.9176,0.9213,0.9241,0.9266,0.9262,0.9257,0.9277,0.9277],"l":[0.0115,0.0115,0.0115,0.0118,0.0125,0.0136,0.015,0.0175,0.024,0.0336,0.0398,0.0453,0.0507,0.052,0.049,0.0443,0.0392,0.0338,0.0276,0.0195,0.0123,0.0107,0.0161,0.0346,0.0548,0.0578,0.051,0.0437,0.0381,0.0341,0.0323,0.0308,0.0274,0.0203,0.0084,0.0011,0.0013,0.0028,0.0042,0.0057,0.0073,0.0091,0.012,0.0197,0.0328,0.0411,0.0424,0.0411,0.039,0.0366,0.034,0.0314,0.0287,0.0258,0.0225,0.019,0.0157,0.0132,0.0119,0.0115,0.0115],"r":[0.9635,0.9635,0.9635,0.9635,0.9634,0.9629,0.9621,0.9612,0.9604,0.9596,0.9589,0.9583,0.9578,0.9574,0.9571,0.9569,0.9568,0.9567,0.9567,0.9569,0.9572,0.9577,0.958,0.9583,0.9584,0.9585,0.9586,0.9584,0.9583,0.9581,0.958,0.958,0.9582,0.9586,0.9591,0.9596,0.9601,0.9605,0.9606,0.9607,0.9605,0.9599,0.9591,0.958,0.9567,0.9549,0.9528,0.9501,0.9469,0.9433,0.9394,0.9351,0.9306,0.926,0.9217,0.919,0.9215,0.9314,0.9414,0.9443,0.9445]},"m140i":{"o":[0.0311,0.0308,0.0219,0.01,0.0225,0.0564,0.079,0.0925,0.1052,0.1169,0.1295,0.1418,0.1478,0.1491,0.1587,0.1748,0.1755,0.1715,0.1655,0.1579,0.1493,0.1391,0.1271,0.1127,0.0958,0.0757,0.0571,0.0533,0.0592,0.0671,0.0749,0.0793,0.0801,0.0769,0.0705,0.0643,0.063,0.065,0.0672,0.0697,0.0724,0.0752,0.0771,0.0789,0.081,0.0832,0.0855,0.0874,0.0888,0.0895,0.0893,0.0884,0.0868,0.0846,0.0825,0.0819,0.0816,0.0808,0.0811,0.0812,0.0803,0.0821,0.0865,0.0924,0.0979,0.102,0.1048,0.1066,0.108,0.1089,0.1065,0.1138,0.1398,0.1652,0.1876,0.2064,0.2304,0.2452,0.2462,0.2462,0.2462],"b":[0.8689,0.8689,0.8733,0.9004,0.9336,0.9515,0.9589,0.9612,0.9626,0.9628,0.9609,0.9583,0.9561,0.954,0.9525,0.9523,0.9529,0.9539,0.9545,0.9558,0.9574,0.9576,0.9577,0.959,0.9604,0.9611,0.96,0.9571,0.9525,0.9436,0.931,0.9279,0.9281,0.9283,0.9282,0.9286,0.9298,0.9307,0.9301,0.9287,0.9274,0.9271,0.9277,0.929,0.93,0.9314,0.9337,0.9366,0.9396,0.9426,0.9459,0.9483,0.9499,0.9494,0.945,0.9405,0.9352,0.9304,0.9251,0.9261,0.927],"l":[0.026,0.026,0.0265,0.0322,0.0549,0.0856,0.1024,0.1124,0.1294,0.1482,0.1587,0.164,0.1658,0.1638,0.1624,0.163,0.1629,0.1622,0.1626,0.1641,0.1645,0.1606,0.1511,0.139,0.1279,0.1176,0.1072,0.0975,0.0886,0.0805,0.0736,0.068,0.0633,0.0591,0.0554,0.0519,0.0486,0.0459,0.0446,0.045,0.0481,0.0557,0.0671,0.076,0.0795,0.0786,0.0756,0.0718,0.0676,0.0635,0.0597,0.0559,0.0524,0.0491,0.0465,0.0442,0.0415,0.0389,0.0375,0.037,0.037],"r":[0.956,0.956,0.956,0.956,0.9562,0.9564,0.9565,0.9564,0.9561,0.9556,0.9549,0.9541,0.9532,0.9522,0.9511,0.9499,0.9486,0.9472,0.9456,0.9441,0.9425,0.941,0.9395,0.9378,0.9361,0.9347,0.9335,0.9325,0.9317,0.931,0.9307,0.9307,0.9307,0.9309,0.9315,0.9322,0.9329,0.9337,0.9345,0.9352,0.936,0.9368,0.938,0.94,0.9444,0.9516,0.9539,0.9498,0.9443,0.937,0.928,0.923,0.9284,0.9411,0.9517,0.9571,0.9614,0.966,0.9688,0.9695,0.9695]}};for(var rn in RAND)TUCH_AUTOS[rn].rand=RAND[rn];
function les(k,x){x=(x<0?0:x>1?1:x)*(k.length-1);var i=Math.min(k.length-2,x|0);return k[i]+(k[i+1]-k[i])*(x-i)}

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
  var R=opt.auto.schienen,TX=opt.auto.kasten[0],TY=opt.auto.kasten[1],TW=opt.auto.kasten[2],TH=opt.auto.kasten[3],EC=opt.auto.ecke,RD=opt.auto.rand;
var TAB=new Float32Array((NT+1)*(NU+1)*2);
for(var i=0;i<=NT;i++){var t=T0+(T1-T0)*i/NT,p=R.map(function(k){return pchip(k,t)});
  for(var j=0;j<=NU;j++){var q=cr(p,U0+(U1-U0)*j/NU),o=(i*(NU+1)+j)*2;TAB[o]=q[0];TAB[o+1]=q[1]}}
// v = Anteil zwischen oberem und unterem Tuchrand an der Stelle t: der Rand ist immer Netzkante, nie Bildmaske
function at(t,v,out){var x=(t-T0)/(T1-T0)*NT;x=x<0?0:x>NT-.001?NT-.001:x;var i=x|0,s=x-i,o=les(RD.o,t),y=((o+(les(RD.b,t)-o)*v-U0)/(U1-U0))*NU;y=y<0?0:y>NU-.001?NU-.001:y;
  var j=y|0,f=y-j,a=(i*(NU+1)+j)*2,b=a+(NU+1)*2;
  for(var k=0;k<2;k++){var p=TAB[a+k]+(TAB[a+2+k]-TAB[a+k])*f,q=TAB[b+k]+(TAB[b+2+k]-TAB[b+k])*f;out[k]=p+(q-p)*s}}


  var ca={alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:!!window.__tuchtest},g2=cv.getContext('webgl2',ca),gl=g2||cv.getContext('webgl',ca);
  if(!gl)return null;
  var nv=(NA+1)*(NU+1),V=new Float32Array(nv*6),I=new Uint16Array(NA*NU*6),k=0,a,j;
  for(a=0;a<NA;a++)for(j=0;j<NU;j++){var v=a*(NU+1)+j;I[k++]=v;I[k++]=v+1;I[k++]=v+NU+1;I[k++]=v+1;I[k++]=v+NU+2;I[k++]=v+NU+1}
  var P=[0,0],Q=[0,0],RL=[],RR=[];for(j=0;j<=NU;j++){RL.push(les(RD.l,j/NU));RR.push(les(RD.r,j/NU))}
  for(a=0;a<=NA;a++)for(j=0;j<=NU;j++){at(RL[j]+(RR[j]-RL[j])*a/NA,j/NU,P);var w=(a*(NU+1)+j)*6;V[w+2]=(P[0]-TX)/TW;V[w+3]=(P[1]-TY)/TH}
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
  var pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 t;attribute vec2 s;uniform vec4 v;uniform vec2 o;varying vec2 T;varying vec2 S;void main(){T=t;S=s;vec2 q=(p+o*smoothstep(.12,.45,s.y)-v.xy)/v.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D m;uniform vec4 c;varying vec2 T;varying vec2 S;void main(){float y=clamp(T.y,.003,.997)*.5;vec4 k=vec4(texture2D(m,vec2(T.x,y),-.6).rgb,1.);if(c.a>0.){gl_FragColor=vec4(c.rgb*c.a*k.a,c.a*k.a);return;}'+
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
  var F=[];for(a=0;a<=NA;a++){var s=a/NA;F.push([Math.sin(s*61+.6)+.6*Math.sin(s*97+2.1)+.35*Math.sin(s*151),Math.cos(s*61+.6)*.62+.6*Math.cos(s*97+2.1)+.55*Math.cos(s*151)])}
  function weich(a,b,x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
  function netz(){
    var c=.30,dm=0;for(j=0;j<=NU;j++)dm+=D[j]/(NU+1);var spaet=weich(.5,.85,dm)*.8;
    for(j=0;j<=NU;j++){var u=j/NU,d;
      for(a=0;a<=NA;a++){
        // hinten und gegen Ende laufen alle Hoehen gemeinsam, sonst zieht die Heckecke einen Faden
        d=D[j]+(dm-D[j])*(1-(1-weich(.3,1,a/NA))*(1-spaet));
        var s=RL[j]+(RR[j]-RL[j])*a/NA,x=s,y=d+c*s,m=.05,df=(y-x)/m,e=df>30?1:df<-30?0:1/(1+Math.exp(-df)),
            tt=d<=0?s+d*Math.exp(-s*5):x+m*(df>30?df:Math.log(1+Math.exp(df))),
            g=d<=0?0:e*(1-c)*Math.min(1,d*3.2); // g: wie stark gerafft
        if(d>0)tt-=m*Math.log(1+Math.exp((0-(1-c)*s)/m))*Math.exp(-d*14); // Ruhelage exakt
        at(tt,u,P);at(tt+.01,u,Q);
        var nx=Q[1]-P[1],ny=-(Q[0]-P[0]),l=Math.hypot(nx,ny)||1,w=F[a][0],wv=w*Math.cos(u*2.2+s*3)+.5*Math.sin(u*9+s*40),
            h=g*(5+wv*3.2)*(1-u*.55)*Math.min(1,.25+u*5),o=(a*(NU+1)+j)*6;
        V[o]=P[0]+nx/l*h+g*Math.sin(u*7+s*23)*2.2;V[o+1]=P[1]+ny/l*h;
        V[o+4]=g*F[a][1]*(.42+.2*Math.sin(u*5+s*17));V[o+5]=u;
      }}
  }
  function malen(){
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);var b=st.v;gl.uniform4f(uv,b[0],b[1],b[2],b[3]);
    var S=[];for(var i=0;i<14;i++){var q=(i+.5)/14;S.push([-19*q+(i%3===2?16*q:0),2+13*q])}
    gl.uniform4f(uc,.02,.01,.015,.056);
    for(i=0;i<S.length;i++){gl.uniform2f(uo,S[i][0],S[i][1]);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}
    gl.uniform4f(uc,0,0,0,0);gl.uniform2f(uo,0,0);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);
  }
  // hinter der Hand bleibt der Saum zurueck, die ferne Ecke laeuft vor (sonst steht sie ueber die Silhouette)
  function rueck(u,z){var a=u-griff;return a>0?.085*Math.tanh(Math.min(.13,z*.5)*Math.pow(a,1.35)*1.5/.085):-Math.min(EC,z*(EC>.2?1.1:.5))*(1-(EC>.2?.6:.25)*Math.max(0,Math.min(1,(z-.25)/.3)))*Math.pow(-a/griff,1.5)}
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
