/* Tasse bei den Bewertungen: der Finger verwischt den Milchschaum ein wenig, danach laeuft er weich in sein Blatt zurueck */
(function(){
  var box=document.querySelector('.becher'),im=box&&box.querySelector('img');if(!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var E=[.5,.315,.46,.295],NX=72,NY=72,N=NX*NY,X=new Float32Array(N),Y=new Float32Array(N),B=new Uint8Array(N*4),strich=[],wo=null,ruhe=9,cv=null,gl=null,anim=0,letzt=0,tot=false,U={};
  function auf(){
    if(cv)return !!gl;if(tot||!im.complete||!im.naturalWidth)return false;
    cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');var d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(im.offsetWidth*d);cv.height=Math.round(im.offsetHeight*d);
    try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,failIfMajorPerformanceCaveat:true});if(!gl)throw 0;
      var p=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'],
      [gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D foto,feld;void main(){vec2 q=(v-vec2('+E[0]+','+E[1]+'))/vec2('+E[2]+','+E[3]+');float l=length(q),m=1.-smoothstep(.66,.90,l);vec2 w=(texture2D(feld,v).rg-.50196)*.12047*m,u=v+w;vec3 c=(texture2D(foto,u).rgb*2.+texture2D(foto,u+w*.28).rgb+texture2D(foto,u-w*.28).rgb)*.25;float a=1.-smoothstep(.90,.96,l);gl_FragColor=vec4(c*a,a);}']].forEach(function(s){var o=gl.createShader(s[0]);gl.shaderSource(o,s[1]);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(p,o)});
      gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
      ['foto','feld'].forEach(function(n,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k[0],k[1])});gl.uniform1i(gl.getUniformLocation(p,n),i)});
      gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.viewport(0,0,cv.width,cv.height);
    }catch(e){gl=null;tot=true;return false}
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();cancelAnimationFrame(anim);anim=0;cv.remove();cv=gl=null;tot=true});
    cv.style.visibility='hidden';im.parentNode.appendChild(cv);return true}
  function bild(t){anim=0;if(!gl)return;var dt=Math.min(.04,(t-letzt)/1000||.016),i=0,mx=0,x,y,n,a,b,f,l,s;letzt=t;ruhe+=dt;var k=Math.exp(-dt*(.35+2.1*Math.min(1,ruhe/.9)));
    for(y=0;y<NY;y++)for(x=0;x<NX;x++,i++){a=X[i];b=Y[i];for(n=0;n<strich.length;n++){s=strich[n];f=(x+.5)/NX-s[0];l=((y+.5)/NY-s[1])*1.35;f=f*f+l*l;if(f<.03){f=Math.exp(-f/.0058)*.8;a-=s[2]*f;b-=s[3]*f}}
      a*=k;b*=k;l=Math.hypot(a,b);if(l>.055){a*=.055/l;b*=.055/l;l=.055}X[i]=a;Y[i]=b;if(l>mx)mx=l;n=i*4;B[n]=128.5+a*2116|0;B[n+1]=128.5+b*2116|0;B[n+3]=255}
    strich=[];if(mx<.0005&&ruhe>.3){X.fill(0);Y.fill(0);cv.style.visibility='hidden';return}
    gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NX,NY,0,gl.RGBA,gl.UNSIGNED_BYTE,B);gl.drawArrays(gl.TRIANGLES,0,3);cv.style.visibility='visible';anim=requestAnimationFrame(bild)}
  function zu(e){var r=im.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,performance.now()]}
  function drin(p){return Math.hypot((p[0]-E[0])/E[2],(p[1]-E[1])/E[3])<1.02}
  box.addEventListener('pointerdown',function(e){var p=zu(e);wo=drin(p)?p:null;if(wo)auf()});
  box.addEventListener('pointermove',function(e){var p=zu(e);if(!drin(p)){wo=null;return}
    if(wo&&p[2]-wo[2]<160&&auf()){var a=p[0]-wo[0],b=p[1]-wo[1],n=Math.min(6,Math.ceil(Math.hypot(a,b)/.03));for(var i=1;i<=n;i++)strich.push([wo[0]+a*i/n,wo[1]+b*i/n,a/n,b/n]);if(n){ruhe=0;if(!anim){letzt=performance.now();anim=requestAnimationFrame(bild)}}}wo=p});
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){box.addEventListener(n,function(){wo=null})});
  addEventListener('resize',function(){if(cv&&gl){cancelAnimationFrame(anim);anim=0;cv.width=Math.round(im.offsetWidth*Math.min(devicePixelRatio||1,2));cv.height=Math.round(im.offsetHeight*Math.min(devicePixelRatio||1,2));gl.viewport(0,0,cv.width,cv.height);cv.style.visibility='hidden';X.fill(0);Y.fill(0)}});
})();
