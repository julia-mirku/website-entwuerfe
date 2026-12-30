// Der Kartenständer. Rechnet nur, wenn sich etwas bewegt.
window.Staender=function(box,opt){
const T=THREE,CW=1,CH=372/512,AP=1.36,N8=8,D2=Math.PI/4,TILT=.085;
const cv=box.querySelector('canvas');
const r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:!!opt.bake});
r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1.12,1,30);
cam.position.set(0,2.5,9.0);cam.lookAt(0,1.3,0);
// Lichtstudio als Spiegelumgebung
(function(){const e=new T.Scene();e.background=new T.Color(0x2a5a42);
 const q=(w,h,x,y,z,c,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,1,0);e.add(m)};
 q(5,6,-7,5,4,0xfff4dc,5);q(2,7,7,3,3,0xfff0d0,2.6);q(8,3,0,9,0,0xffffff,3);q(10,4,0,-6,3,0x123524,1);
 const p=new T.PMREMGenerator(r);sc.environment=p.fromScene(e,.03).texture;p.dispose()})();
const sun=new T.DirectionalLight(0xfff6e6,2.6);sun.position.set(-3.1,4.9,7);sun.target.position.set(0,1,0);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:2,far:16});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sc.add(sun,sun.target,new T.AmbientLight(0xfff8ea,.75));
const gelb=new T.MeshPhysicalMaterial({color:0xffbe08,roughness:.46,clearcoat:.45,clearcoatRoughness:.25,envMapIntensity:.7});
const dreh=new T.Group();sc.add(dreh);
const add=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;(p||dreh).add(o);return o};
const lathe=(pts,seg)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||96);
// Fuss und Rohr
add(lathe([[.86,-.26],[.92,-.26],[.92,-.235],[.895,-.215],[.82,-.205],[.2,-.17],[0,-.17]]),gelb);
add(new T.CylinderGeometry(.075,.075,2.6,28).translate(0,1.1,0),gelb);
add(lathe([[.2,-.175],[.15,-.15],[.13,-.09],[.075,-.08]],40),gelb);
// Böden und Reifen
const Rk=AP/Math.cos(Math.PI/8)+.015;
const ring=(y,R,t)=>{const m=add(new T.TorusGeometry(R,t,14,120),gelb);m.rotation.x=Math.PI/2;m.position.y=y;return m};
add(lathe([[0,.33],[Rk-.02,.36],[Rk-.02,.385],[Rk-.12,.40],[0,.40]]),gelb);
ring(.39,Rk,.03);ring(1.285,Rk-.2,.016);
for(let i=0;i<8;i++){const a=(i+.5)*D2,p=add(new T.CylinderGeometry(.021,.021,1.84,14),gelb);p.position.set(Math.sin(a)*(Rk-.17),1.29,Math.cos(a)*(Rk-.17));
 const sp=add(new T.CylinderGeometry(.013,.013,Rk-.24,8),gelb);sp.rotation.z=Math.PI/2;sp.rotation.order='YXZ';sp.rotation.y=a-Math.PI/2;sp.position.set(Math.sin(a)*(Rk-.24)/2,1.285,Math.cos(a)*(Rk-.24)/2)}
// Krone mit Schrift
const kt=new T.Texture(opt.krone);kt.colorSpace=T.SRGBColorSpace;kt.wrapS=T.RepeatWrapping;kt.anisotropy=8;kt.offset.x=.4375;kt.repeat.x=1;kt.needsUpdate=true;
const KB=2.2,KH=.44,KR=Rk+.03,km=gelb.clone();km.map=kt;km.color.set(0xffffff);
const band=add(new T.CylinderGeometry(KR,KR,KH,128,1,true),km);band.position.y=KB+KH/2;band.rotation.y=Math.PI;
add(lathe([[0,KB-.02],[KR-.02,KB-.035],[KR+.02,KB-.03],[KR+.03,KB-.012],[KR+.022,KB+.005],[KR-.005,KB+.02],[KR-.04,KB+.03]]),gelb);
const o=KB+KH;add(lathe([[KR-.02,o-.02],[KR+.02,o-.012],[KR+.03,o+.008],[KR+.02,o+.028],[KR-.03,o+.036],[KR*.6,o+.10],[.16,o+.15],[.09,o+.17],[.07,o+.2],[.07,o+.26]]),gelb);
add(new T.SphereGeometry(.135,40,28).translate(0,o+.33,0),gelb);
// Karten
const at=new T.Texture(opt.atlas);at.colorSpace=T.SRGBColorSpace;at.anisotropy=r.capabilities.getMaxAnisotropy();at.needsUpdate=true;
const papier=new T.MeshStandardMaterial({color:0xefe7d2,roughness:.9,envMapIntensity:.5}),karten=[],fronten=[];
const rot=new T.Quaternion();
for(let i=0;i<16;i++){const f=i%8,ob=i<8,a=f*D2,fach=new T.Group();fach.position.set(Math.sin(a)*(AP-.03),ob?1.36:.46,Math.cos(a)*(AP-.03));fach.rotation.order='YXZ';fach.rotation.y=a;fach.rotation.x=-TILT;dreh.add(fach);
 // Rückblech, Stapel, Leiste
 add(new T.BoxGeometry(1.0,CH*.86,.012).translate(0,CH*.43,-.085),gelb,fach);
 for(let k=0;k<3;k++)add(new T.BoxGeometry(CW,CH,.01).translate((k-1)*.007,CH/2+.012+k*.006,-.058+k*.017),papier,fach);
 const l=add(new T.BoxGeometry(1.08,.012,.13).translate(0,0,-.02),gelb,fach);
 const lip=add(new T.BoxGeometry(1.08,.062,.012).translate(0,.027,.048),gelb,fach);
 const w=add(new T.CylinderGeometry(.013,.013,1.08,10),gelb,fach);w.rotation.z=Math.PI/2;w.position.set(0,.06,.05);
 const g=new T.PlaneGeometry(CW,CH),u=g.attributes.uv,c=i%4,z=i>>2,e=.0008;
 for(let k=0;k<4;k++){const U=u.getX(k),V=u.getY(k);u.setXY(k,(c+(U?1-e:e))/4,1-(z+(V?e:1-e))/4)}
 const m=new T.MeshStandardMaterial({map:at,roughness:.7,envMapIntensity:.6,emissive:0xffc81a,emissiveIntensity:0});
 const ka=new T.Group();add(new T.BoxGeometry(CW,CH,.008).translate(0,CH/2,-.005),papier,ka);const fr=add(g,m,ka);fr.position.set(0,CH/2,.0005);fr.castShadow=false;
 ka.position.set(0,.012,.012);ka.userData={i,h:0,z:0,g:0,gz:0};fr.userData.i=i;fach.add(ka);karten.push(ka);fronten.push(fr)}
// Boden: weicher Kontakt plus Schlagschatten
(function(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);[[0,.9],[.34,.82],[.5,.58],[.66,.28],[.82,.08],[1,0]].forEach(k=>g.addColorStop(k[0],'rgba(0,10,5,'+k[1]+')'));x.fillStyle=g;x.fillRect(0,0,256,256);
 const f=(w,h,X,Z,o)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:o,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.set(X,-.262,Z);sc.add(p)},t=new T.CanvasTexture(c);f(3.1,2.9,.02,.02,1);f(3.7,3.2,.16,-.05,.55)})();
let W=0,H=0,dpr=1,lang=0;
const mass=()=>{const b=box.getBoundingClientRect();if(!b.width)return;W=b.width;H=b.height;dpr=opt.bake||Math.min(devicePixelRatio||1,lang>8?1.25:2);r.setPixelRatio(dpr);r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();wach()};
// Bewegung
let w=0,v=0,ziel=0,zug=null,lauf=0,t0=0,hover=-1,nachher=null,ruck=0,sicht=true;
const wach=()=>{if(!lauf&&sicht){t0=0;lauf=requestAnimationFrame(bild)}};
const zeichne=()=>{dreh.rotation.y=w;r.render(sc,cam)};
function bild(t){lauf=0;const roh=t0?t-t0:16,dt=Math.min(.034,roh/1000);if(t0){if(roh>26)lang++;else if(lang<9)lang=Math.max(0,lang-.25);if(lang>8&&dpr>1.25){mass()}}t0=t;let an=false;
 if(!zug){const k=ruck?34:42,d=ruck?7:12.5;for(let s=0;s<2;s++){v+=((ziel-w)*k-v*d)*dt/2;w+=v*dt/2}if(Math.abs(ziel-w)>.0004||Math.abs(v)>.002)an=true;else{w=ziel;v=0;ruck=0}
  if(nachher&&Math.abs(ziel-w)<.012&&Math.abs(v)<.12){w=ziel;v=0;const f=nachher;nachher=null;zeichne();f();an=true}}
 else an=true;
 for(const k of karten){const u=k.userData,f=1-Math.exp(-dt*13);u.h+=(u.g-u.h)*f;u.z+=(u.gz-u.z)*f;k.position.y=.012+u.h;k.position.z=.012+u.z;if(Math.abs(u.g-u.h)+Math.abs(u.gz-u.z)>.0008)an=true}
 zeichne();if(an)lauf=requestAnimationFrame(bild);else t0=0}
const rc=new T.Raycaster(),p2=new T.Vector2();
const treff=e=>{const b=cv.getBoundingClientRect();p2.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);rc.setFromCamera(p2,cam);const h=rc.intersectObjects(dreh.children,true)[0];if(!h)return -2;let q=h.object;while(q&&q.userData.i===undefined)q=q.parent;return q?q.userData.i:-1};
const heben=(i,finger)=>{if(hover===i)return;if(hover>=0){const k=karten[hover];k.userData.g=k.userData.gz=0;fronten[hover].material.emissiveIntensity=0}hover=i;if(i>=0){if(finger)fronten[i].material.emissiveIntensity=.22;else{karten[i].userData.g=.055;karten[i].userData.gz=.2;fronten[i].material.emissiveIntensity=.05}}wach()};
const rast=x=>Math.round(x/D2)*D2;
const zeig=(i,fn)=>{const a=-(i%8)*D2;ziel=a+Math.round((w-a)/(2*Math.PI))*2*Math.PI;ruck=0;nachher=fn||null;wach()};
const F=22.5*Math.PI/180;
box.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;opt.beruehrt();const i=treff(e);if(i===-2)return;zug={x:e.clientX,y:e.clientY,w,i,weit:0,l:e.clientX,t:e.timeStamp,v:0,id:e.pointerId,maus:e.pointerType==='mouse'};nachher=null;ruck=0;if(!zug.maus&&i>=0)heben(i,true);if(zug.maus)e.preventDefault();wach()});
const px=()=>1/(W*.36);
addEventListener('pointermove',e=>{if(zug&&e.pointerId===zug.id){const d=e.clientX-zug.x;zug.weit=Math.max(zug.weit,Math.abs(d));if(zug.weit>6){box.classList.add('zieht');if(hover>=0)heben(-1);w=zug.w+d*px();const dt=Math.max(1,e.timeStamp-zug.t);zug.v=zug.v*.6+.4*(e.clientX-zug.l)*px()/dt*1000;zug.l=e.clientX;zug.t=e.timeStamp}wach();return}
 },{passive:true});
box.addEventListener('pointermove',e=>{if(zug||e.pointerType!=='mouse')return;const i=e.target.closest('button')?-2:treff(e);heben(i>=0?i:-1);cv.style.cursor=i>=0?'pointer':i===-1?'grab':''});
box.addEventListener('pointerleave',()=>{if(!zug)heben(-1)});
const los=(e,ab)=>{if(!zug||e.pointerId!==zug.id)return;const z=zug;zug=null;box.classList.remove('zieht');if(!z.maus)heben(-1);
 if(z.weit<=6){if(!ab){if(z.i>=0)opt.karte(z.i);else ziel=rast(w)+D2}wach();return}
 v=Math.max(-9,Math.min(9,e.timeStamp-z.t>90?0:z.v));ziel=rast(w+v*.34);wach()};
addEventListener('pointerup',e=>los(e));addEventListener('pointercancel',e=>los(e,true));
new IntersectionObserver(x=>{sicht=x[0].isIntersecting;if(sicht)wach();else if(lauf){cancelAnimationFrame(lauf);lauf=0}}).observe(box);
new ResizeObserver(()=>{const b=box.getBoundingClientRect();if(Math.abs(b.width-W)>1||Math.abs(b.height-H)>1)mass()}).observe(box);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.remove('lebt')});
w=ziel=opt.start||0;mass();zeichne();
return{zeichne,schritt(d){nachher=null;ruck=0;ziel=rast(ziel)+d*D2;wach()},zeig,
 wippen(){if(zug||nachher||Math.abs(ziel-w)>.01||hover>=0||!sicht)return;ruck=1;v=-1.15;wach()},
 versteck(i,ja){karten[i].visible=!ja;wach()},
 lage(i){const k=fronten[i];sc.updateMatrixWorld(true);const b=cv.getBoundingClientRect(),q=[[-.5,CH/2],[.5,-CH/2]].map(c=>{const p=new T.Vector3(c[0],c[1],0).applyMatrix4(k.matrixWorld).project(cam);return[b.left+(p.x+1)/2*b.width,b.top+(1-p.y)/2*b.height]});return{x:q[0][0],y:q[0][1],w:q[1][0]-q[0][0],h:q[1][1]-q[0][1]}},
 vorne(){return((Math.round(-ziel/D2)%8)+8)%8},bild:()=>new Promise(f=>{zeichne();cv.toBlob(f,'image/png')}),winkel:()=>w,cam}
};
