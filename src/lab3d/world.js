// Sanal Laboratuvar 3D — dünya kurulumu (prosedürel, harici model/doku yok)
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export const TOP=0.94; // merkez tezgâh yüzeyi
const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:0,...o});
// Cam kenarlarında parlama: bakış açısına göre saydamlık ve ışık artar
function fresnel(m,k=.6){
  m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',
    `float fr=pow(1.0-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.4);diffuseColor.a=clamp(diffuseColor.a+fr*${k.toFixed(2)},0.0,1.0);outgoingLight+=vec3(fr*0.35);
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'fres'+k;return m;
}
const glassM=()=>fresnel(new THREE.MeshPhysicalMaterial({color:0xd6ecff,transparent:true,opacity:.14,roughness:.02,metalness:0,envMapIntensity:2.2,side:THREE.DoubleSide,depthWrite:false}));

function canvasTex(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
const labelTex=(lines,bg='#f6f4ec',fg='#15181c',w=256,h=160)=>canvasTex(w,h,(g)=>{
  g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  lines.forEach((t,i)=>{g.font=`${i?Math.round(h*.16):Math.round(h*.32)}px sans-serif`;g.fillText(t,w/2,h*(lines.length===1?.5:.34+i*.32))});
});
const signTex=(title,rules,bg,fg='#fff')=>canvasTex(512,640,(g,w,h)=>{
  g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='left';g.textBaseline='top';
  g.font='bold 40px sans-serif';g.fillText(title,34,34);g.font='28px sans-serif';
  rules.forEach((r,i)=>g.fillText(r,34,120+i*58));
});

function mesh(geo,mat,x=0,y=0,z=0,parent=null){
  const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;
  if(parent)parent.add(m);return m;
}
const box=(w,h,d,mat,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,p);
const cyl=(rt,rb,h,mat,x,y,z,p,seg=24)=>mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat,x,y,z,p);
const lathe=(pts,seg=32)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg);

function rodBetween(a,b,r,mat,parent){
  const d=new THREE.Vector3().subVectors(b,a),m=cyl(r,r,d.length(),mat,0,0,0,parent,10);
  m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return m;
}

// Sıvı: seviyeye göre kırpılan iç mesh + yüzey diski
function makeLiquid(geo,color,opacity,rAt,hOf){
  const plane=new THREE.Plane(new THREE.Vector3(0,-1,0),50);
  const mat=new THREE.MeshStandardMaterial({color,transparent:true,opacity,roughness:.08,metalness:0,side:THREE.DoubleSide,clippingPlanes:[plane],depthWrite:false});
  const body=new THREE.Mesh(geo,mat);
  const surf=new THREE.Mesh(new THREE.CircleGeometry(1,28).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color,transparent:true,opacity:Math.min(1,opacity+.15),roughness:.05}));
  const g=new THREE.Group();g.add(body,surf);
  const wp=new THREE.Vector3();
  return{group:g,level:0,
    set(l){this.level=Math.max(0,l)},
    update(parent){
      const h=hOf(this.level);g.visible=this.level>.002;
      parent.getWorldPosition(wp);plane.constant=wp.y+h;
      surf.position.y=h;surf.scale.setScalar(Math.max(.001,rAt(h)));
    }};
}

export function buildWorld(renderer){
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x151a21);
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  scene.environmentIntensity=.3;
  renderer.localClippingEnabled=true;

  const colliders=[],hits=[];
  const col=(x,z,w,d)=>colliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});
  const hit=(id,x,y,z,r=.12,parent=scene)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);m.userData.id=id;parent.add(m);hits.push(m);return m};

  // Işık
  scene.add(new THREE.HemisphereLight(0xffffff,0x8a97a6,.38));
  const sun=new THREE.DirectionalLight(0xfff6ea,.8);sun.position.set(2,8,3);sun.target.position.set(0,0,0);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:1,far:14});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
  scene.add(sun,sun.target);
  [[-2.5,-2],[2.5,-2],[-2.5,1.8],[2.5,1.8]].forEach(([x,z])=>{
    const l=new THREE.PointLight(0xfff4e6,4.5,0,2);l.position.set(x,2.7,z);scene.add(l);
    box(1.2,.04,.45,new THREE.MeshBasicMaterial({color:0xffffff}),x,2.98,z,scene).castShadow=false;
  });

  // Oda
  const tile=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#c3cad2';g.fillRect(0,0,w,h);g.strokeStyle='#aab3bc';g.lineWidth=5;g.strokeRect(0,0,w,h)});
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(10,8);tile.anisotropy=renderer.capabilities.getMaxAnisotropy();
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(10,8),std(0xffffff,{map:tile,roughness:.55,metalness:0}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const wall=std(0xdde3e9,{roughness:.9}),teal=std(0x5f9f98,{roughness:.8});
  [[0,-4.1,10.4,.2],[0,4.1,10.4,.2]].forEach(([x,z,w,d])=>{box(w,3,d,wall,x,1.5,z,scene).castShadow=false});
  [[-5.1,0],[5.1,0]].forEach(([x])=>{box(.2,3,8.4,wall,x,1.5,0,scene).castShadow=false});
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(10,8),std(0xe4e8ec));ceil.rotation.x=Math.PI/2;ceil.position.y=3;scene.add(ceil);
  box(10,.9,.03,teal,0,.45,-3.98,scene).castShadow=false;box(10,.9,.03,teal,0,.45,3.98,scene).castShadow=false;
  box(.03,.9,8,teal,-4.98,.45,0,scene).castShadow=false;box(.03,.9,8,teal,4.98,.45,0,scene).castShadow=false;
  // Giriş kapısı
  box(1.1,2.1,.06,std(0x7b8794,{roughness:.5}),0,1.05,3.95,scene).castShadow=false;
  box(.45,.16,.01,new THREE.MeshBasicMaterial({map:labelTex(['ÇIKIŞ'],'#1f9d55','#fff',256,80)}),0,2.25,3.93,scene).castShadow=false;

  // Merkez tezgâh
  const cab=std(0xdfe4e8,{roughness:.5}),slab=std(0x1b1f24,{roughness:.42,metalness:0});
  box(3.6,.9,1.4,cab,0,.45,-.3,scene);box(3.7,.04,1.5,slab,0,.92,-.3,scene);col(0,-.3,3.7,1.5);

  // Çeker ocak (arka sol)
  const hood=new THREE.Group();scene.add(hood);
  box(2.2,.9,.9,cab,-2.7,.45,-3.5,hood);box(2.3,.04,1,slab,-2.7,.92,-3.5,hood);col(-2.7,-3.5,2.3,1);
  box(2.2,1.5,.04,std(0xcfd6dc),-2.7,1.7,-3.93,hood);
  [-3.78,-1.62].forEach(x=>box(.05,1.5,.9,std(0xcfd6dc),x,1.7,-3.5,hood));
  box(2.3,.32,1,std(0xcfd6dc),-2.7,2.62,-3.5,hood);
  const sash=box(2.1,.7,.02,glassM(),-2.7,2.0,-3.06,hood);sash.castShadow=false;
  box(2.1,.05,.04,std(0x9aa5b0),-2.7,1.64,-3.06,hood);
  const hoodLight=new THREE.PointLight(0xdff6ff,0,2.6,2);hoodLight.position.set(-2.7,2.3,-3.5);hood.add(hoodLight);
  const fan=new THREE.Group();fan.position.set(-2.7,2.45,-3.75);hood.add(fan);
  for(let i=0;i<3;i++){const b=box(.5,.03,.08,std(0x555d66),0,0,0,fan);b.rotation.z=i*Math.PI/3}
  const ledM=new THREE.MeshStandardMaterial({color:0x330000,emissive:0xff2020,emissiveIntensity:1});
  box(.2,.3,.05,std(0x2a3038),-1.42,1.35,-3.1,hood);
  const led=mesh(new THREE.SphereGeometry(.022,12,8),ledM,-1.42,1.43,-3.07,hood);
  box(.08,.06,.02,new THREE.MeshBasicMaterial({map:labelTex(['HAVA'],'#2a3038','#cfd6dc',128,64)}),-1.42,1.33,-3.07,hood);
  hit('vent',-1.42,1.37,-3.0,.22);

  // Arka raf ve şişeler
  box(3.9,.9,.7,cab,2.9,.45,-3.62,scene);box(4,.04,.8,slab,2.9,.92,-3.62,scene);col(2.9,-3.62,4,.8);
  [1.35,1.8,2.25].forEach(y=>box(3.9,.04,.26,std(0xb9c2cb),2.9,y,-3.85,scene));
  const palette=[0x6b3f1d,0xbfe0f0,0x2d6a4f,0x6b3f1d,0xd8c9a0,0xbfe0f0];
  const names=['NaCl','HCl','NaOH','CuSO₄','KNO₃','Na₂CO₃','MgSO₄','Etanol','CaCl₂','KCl','H₂SO₄','NH₄Cl'];
  const bottleGeo=[[.05,.16],[.04,.22],[.06,.2]].map(([r,h])=>lathe([[0,0],[r,0],[r,h*.62],[r*.55,h*.8],[r*.38,h*.84],[r*.38,h],[r*.42,h]],16));
  let n=0;
  [[1.35+.04,.0],[1.8+.04,0],[2.25+.04,0]].forEach(([y],row)=>{
    for(let i=0;i<9;i++){
      const k=(i*7+row*3)%3,[r,h]=[[.05,.16],[.04,.22],[.06,.2]][k],x=1.15+i*.43+((i*13)%5)*.01;
      const g=new THREE.Group();g.position.set(x,y-.0,-3.85);scene.add(g);
      const amber=palette[(i+row*2)%palette.length];
      mesh(bottleGeo[k],fresnel(new THREE.MeshPhysicalMaterial({color:amber,transparent:true,opacity:amber===0xbfe0f0?.2:.55,roughness:.04,envMapIntensity:1.8,side:THREE.DoubleSide,depthWrite:false}),.4),0,0,0,g);
      mesh(new THREE.CylinderGeometry(r*.88,r*.88,h*.5,16),std(amber,{transparent:true,opacity:.75,roughness:.1}),0,h*.28,0,g).castShadow=false;
      cyl(r*.42,r*.42,h*.07,std(i%2?0x1b4f9c:0x222831),0,h*1.0,0,g,12);
      const lab=new THREE.Mesh(new THREE.PlaneGeometry(r*1.5,h*.34),new THREE.MeshBasicMaterial({map:labelTex([names[n%names.length]],'#f6f4ec','#15181c',128,80)}));
      lab.position.set(0,h*.35,r*.9);g.add(lab);n++;
    }
  });
  // Poster: kurallar (arka duvar)
  box(.8,1,.02,new THREE.MeshBasicMaterial({map:signTex('KURALLAR',['• Gözlük, eldiven, önlük','• Çeker ocak açık','• Isıtırken başında dur','• Atık: ayrı kapta','• Yemek içmek yasak','• İş bitince ellerini yıka'],'#1b4f9c')}),-.2,1.6,-3.97,scene).castShadow=false;

  // Sol tezgâh (dekor: santrifüj, terazi, tüp rafı)
  box(.8,.9,3,cab,-4.55,.45,-1.5,scene);box(.9,.04,3.1,slab,-4.55,.92,-1.5,scene);col(-4.55,-1.5,.9,3.1);
  const cf=new THREE.Group();cf.position.set(-4.55,TOP,-2.3);scene.add(cf);
  cyl(.24,.26,.2,std(0xc9d1d9,{metalness:.3,roughness:.4}),0,.1,0,cf);
  const lid=cyl(.22,.22,.05,std(0x8d99a6,{metalness:.4}),0,.23,0,cf);lid.rotation.x=.0;
  box(.3,.06,.3,std(0x2a3038),0,.03,.38,cf);
  const bal=new THREE.Group();bal.position.set(-4.55,TOP,-1.2);scene.add(bal);
  box(.34,.07,.3,std(0xe9edf0),0,.035,0,bal);cyl(.09,.09,.01,std(0xb8c0c8,{metalness:.7,roughness:.25}),0,.12,0,bal);
  box(.12,.03,.01,new THREE.MeshBasicMaterial({map:labelTex(['0.00 g'],'#1a2a1a','#7CFF9A',128,64)}),0,.05,.151,bal);
  const rack=new THREE.Group();rack.position.set(-4.55,TOP,-.45);scene.add(rack);
  box(.34,.03,.12,std(0x8a6a44),0,.12,0,rack);box(.34,.03,.12,std(0x8a6a44),0,.02,0,rack);
  [-.12,-.04,.04,.12].forEach((x,i)=>{
    mesh(lathe([[0,0],[.014,0],[.014,.14],[.017,.14]],10),glassM(),x,.02,0,rack);
    cyl(.011,.011,.07,std([0x4aa3ff,0xff7a59,0x6bd18a,0xf2d35c][i],{transparent:true,opacity:.85}),x,.065,0,rack,8);
  });

  // PPE askılığı (sol duvar)
  box(.04,1.3,1.7,std(0x6d7a86),-4.97,1.5,2.2,scene);
  const ppe={};
  const coat=new THREE.Group();coat.position.set(-4.9,1.55,1.75);scene.add(coat);
  box(.1,.8,.48,std(0xf7f9fb),0,0,0,coat);[-.3,.3].forEach(z=>box(.09,.55,.14,std(0xf0f3f6),0,-.12,z,coat));box(.05,.14,.2,std(0xdde3e8),0,.4,0,coat);
  [-.15,.15].forEach(z=>box(.02,.14,.12,std(0xe9eef2),.055,-.22,z,coat));[-.05,.05].forEach(y=>box(.02,.03,.03,std(0x9aa5b0),.056,y,0,coat));box(.03,.08,.06,std(0x1565c0),.056,.12,-.16,coat);
  hit('ppe:coat',-4.82,1.55,1.75,.4);ppe.coat=coat;
  const gog=new THREE.Group();gog.position.set(-4.9,1.62,2.3);scene.add(gog);
  [-.07,.07].forEach(z=>{const l=mesh(new THREE.TorusGeometry(.05,.012,8,20),std(0x2a7de1),0,0,z,gog);l.rotation.y=Math.PI/2;
    const gl=mesh(new THREE.CircleGeometry(.045,16),glassM(),0,0,z,gog);gl.rotation.y=Math.PI/2;});
  box(.01,.02,.2,std(0x2a7de1),0,0,0,gog);hit('ppe:goggles',-4.82,1.62,2.3,.2);ppe.goggles=gog;
  const glv=new THREE.Group();glv.position.set(-4.9,1.2,2.72);scene.add(glv);
  box(.1,.2,.14,std(0x2d8fe8),0,0,0,glv);
  const gl2=new THREE.Mesh(new THREE.PlaneGeometry(.12,.08),new THREE.MeshBasicMaterial({map:labelTex(['Eldiven'],'#fff','#145a9c',128,64)}));gl2.rotation.y=Math.PI/2;gl2.position.x=.055;glv.add(gl2);
  hit('ppe:gloves',-4.82,1.2,2.72,.2);ppe.gloves=glv;
  box(.02,.7,.55,new THREE.MeshBasicMaterial({map:signTex('ZORUNLU',['Önlük','Gözlük','Eldiven'],'#1565c0')}),-4.98,2.35,2.2,scene).castShadow=false;

  // Sağ duvar: lavabo, göz duşu, söndürücü, atık kutusu
  box(.7,.9,2.4,cab,4.62,.45,-2.2,scene);box(.78,.04,2.5,slab,4.62,.92,-2.2,scene);col(4.62,-2.2,.8,2.5);
  box(.5,.02,.9,std(0x7d8a96,{metalness:.8,roughness:.3}),4.6,.945,-2.2,scene);
  const fau=new THREE.Group();fau.position.set(4.9,TOP,-2.2);scene.add(fau);
  cyl(.02,.02,.32,std(0xb8c0c8,{metalness:.9,roughness:.2}),0,.16,0,fau);const sp=cyl(.015,.015,.22,std(0xb8c0c8,{metalness:.9,roughness:.2}),-.11,.32,0,fau);sp.rotation.z=Math.PI/2;
  hit('sink',4.85,1.25,-2.2,.28);
  const eye=new THREE.Group();eye.position.set(4.9,1.15,.9);scene.add(eye);
  box(.1,.2,.4,std(0x59c06a),0,0,0,eye);[-.1,.1].forEach(z=>cyl(.05,.05,.02,std(0xffffff),-.07,.12,z,eye));
  box(.01,.5,.4,new THREE.MeshBasicMaterial({map:signTex('GÖZ DUŞU',['Gözüne kimyasal','sıçrarsa 15 dk','yıka'],'#1f9d55')}),4.97,1.7,.9,scene).castShadow=false;
  const ext=cyl(.08,.08,.45,std(0xd62d2d,{roughness:.35}),4.88,.8,2.2,scene);cyl(.03,.03,.1,std(0x222),4.88,1.08,2.2,scene);
  box(.01,.4,.4,new THREE.MeshBasicMaterial({map:signTex('SÖNDÜRÜCÜ',['Yangında','kullan'],'#d62d2d')}),4.97,1.55,2.2,scene).castShadow=false;
  const bin=cyl(.2,.17,.5,std(0x6a7480,{roughness:.5}),4.4,.25,.2,scene);col(4.4,.2,.5,.5);
  cyl(.205,.205,.03,std(0xf2c230),4.4,.51,.2,scene);
  box(.3,.14,.01,new THREE.MeshBasicMaterial({map:labelTex(['ATIK'],'#f2c230','#222',128,64)}),4.4,.3,.38,scene).castShadow=false;
  hit('waste',4.4,.6,.2,.3);

  // Soğutma suyu musluğu + küvet (merkez tezgâh, sol uç)
  const tap=new THREE.Group();tap.position.set(-1.45,TOP+.02,-.3);scene.add(tap);
  cyl(.022,.022,.34,std(0xb8c0c8,{metalness:.9,roughness:.2}),0,.17,0,tap);
  const spout=cyl(.016,.016,.16,std(0xb8c0c8,{metalness:.9,roughness:.2}),.07,.34,0,tap);spout.rotation.z=Math.PI/2;
  const handle=box(.1,.02,.025,std(0x2a7de1),0,.28,0,tap);
  box(.34,.012,.34,std(0x2a3038,{metalness:.5,roughness:.3}),-1.18,TOP+.005,-.3,scene);
  const stream=cyl(.005,.005,.3,new THREE.MeshStandardMaterial({color:0x7cc3ff,transparent:true,opacity:.7,emissive:0x2a7de1,emissiveIntensity:.5}),-1.37,TOP+.2,-.3,scene,8);stream.visible=false;stream.castShadow=false;
  hit('tap',-1.45,TOP+.3,-.3,.2);

  // Sehpa (stand), brülör
  const FX=-.4,FZ=-.3;
  const metal=std(0x8b949e,{metalness:.8,roughness:.3});
  box(.24,.02,.16,std(0x2a3038,{metalness:.5}),FX,TOP+.01,-.46,scene);
  cyl(.008,.008,.86,metal,FX,TOP+.44,-.46,scene,10);
  rodBetween(new THREE.Vector3(FX,TOP+.52,-.46),new THREE.Vector3(FX,TOP+.52,FZ+.02),.006,metal,scene);
  rodBetween(new THREE.Vector3(FX,TOP+.63,-.46),new THREE.Vector3(FX+.14,TOP+.63,FZ),.006,metal,scene);
  const ring=mesh(new THREE.TorusGeometry(.03,.006,8,16),metal,FX,TOP+.52,FZ,scene);ring.rotation.x=Math.PI/2;

  const burner=new THREE.Group();burner.position.set(FX,TOP,FZ);scene.add(burner);
  cyl(.06,.065,.018,std(0x2a3038,{metalness:.6,roughness:.3}),0,.009,0,burner);
  cyl(.012,.012,.17,metal,0,.1,0,burner);cyl(.016,.014,.02,metal,0,.19,0,burner);
  const knob=cyl(.02,.02,.03,std(0xd62d2d),.035,.035,0,burner);knob.rotation.z=Math.PI/2;
  hit('valve',FX+.04,TOP+.04,FZ,.12);
  const flame=new THREE.Group();flame.position.y=.2;burner.add(flame);flame.visible=false;
  const fo=mesh(new THREE.ConeGeometry(.022,1,12).translate(0,.5,0),new THREE.MeshBasicMaterial({color:0xff8a1f,transparent:true,opacity:.85}),0,0,0,flame);
  const fi=mesh(new THREE.ConeGeometry(.012,.6,12).translate(0,.3,0),new THREE.MeshBasicMaterial({color:0x4aa3ff,transparent:true,opacity:.9}),0,0,0,flame);
  fo.castShadow=fi.castShadow=false;
  fo.material.color.setRGB(2.6,1.1,.18);fi.material.color.setRGB(.6,1.3,2.6); // HDR: yalnızca alev parlar
  const flameLight=new THREE.PointLight(0xff9a3c,0,1.6,2);flameLight.position.y=.3;burner.add(flameLight);
  const spark=mesh(new THREE.ConeGeometry(.01,.045,8).translate(0,.022,0),new THREE.MeshBasicMaterial({color:0xffd34d}),0,.2,0,burner);spark.visible=false;spark.castShadow=false;
  hit('burner',FX,TOP+.2,FZ,.16);
  const hose=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(FX-.05,TOP+.01,FZ),new THREE.Vector3(-.8,TOP+.03,-.15),new THREE.Vector3(-1.0,TOP+.02,-.5)]),20,.007,8),std(0x2f3d4a));scene.add(hose);
  cyl(.03,.03,.06,metal,-1.0,TOP+.03,-.5,scene);

  // Soğutma suyu hortumları (kondenser takılınca görünür)
  const hoseMat=std(0x39424c,{roughness:.5});
  const hIn=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.45,TOP+.1,-.3),new THREE.Vector3(-1.1,TOP+.06,-.6),new THREE.Vector3(-.3,TOP+.2,-.6),new THREE.Vector3(.0,TOP+.46,-.34)]),40,.005,8),hoseMat);
  const hOut=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.28,TOP+.74,-.3),new THREE.Vector3(-.3,TOP+.76,-.64),new THREE.Vector3(-1.0,TOP+.3,-.7),new THREE.Vector3(-1.18,TOP+.04,-.38)]),40,.005,8),hoseMat);
  hIn.visible=hOut.visible=false;scene.add(hIn,hOut);

  // Taşınabilir eşyalar
  const items={},slots={};
  const mkItem=(id,home,rot=[0,0,0])=>{const g=new THREE.Group();g.position.set(...home);g.rotation.set(...rot);g.userData={id,home:g.position.clone(),homeRot:g.rotation.clone()};scene.add(g);items[id]=g;return g};

  // Balon joje
  const R=.094; // sıvı küresinin yarıçapı
  const flaskG=mkItem('flask',[.75,TOP,.15]);
  const fPts=[];for(let t=-Math.PI/2;t<=1.25;t+=.1)fPts.push([.1*Math.cos(t),.1+.1*Math.sin(t)]);
  fPts.push([.022,.2],[.022,.42],[.03,.42]);
  mesh(lathe(fPts,32),glassM(),0,0,0,flaskG).castShadow=false;
  const vOfFlask=h=>h*h*(3*R-h)/(4*R*R*R);
  const hOfFlask=l=>{let lo=0,hi=2*R;for(let i=0;i<24;i++){const m=(lo+hi)/2;(vOfFlask(m)<l?lo=m:hi=m)}return (lo+hi)/2+.006};
  const fl=makeLiquid(new THREE.SphereGeometry(R,24,16).translate(0,.1,0),0x7ec4ff,.55,h=>Math.sqrt(Math.max(0,R*R-(h-.1)*(h-.1)))+.0,hOfFlask);
  flaskG.add(fl.group);fl.group.children[1].position.x=0;
  const stones=new THREE.Group();[[-.03,.01,.02],[.02,.01,-.03],[.035,.012,.015]].forEach(p=>mesh(new THREE.SphereGeometry(.007,8,6),std(0xb9bfc9),p[0],p[1]+.006,p[2],stones));stones.visible=false;flaskG.add(stones);
  const bubbles=[];for(let i=0;i<12;i++){const b=mesh(new THREE.SphereGeometry(.006,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}),0,0,0,flaskG);b.visible=false;b.castShadow=false;b.userData.ph=Math.random();bubbles.push(b)}
  hit('item:flask',0,.12,0,.16,flaskG);
  slots.flask={pos:new THREE.Vector3(FX,TOP+.24,FZ),rot:new THREE.Euler(0,0,0)};
  hit('slot:flask',FX,TOP+.3,FZ,.22);

  // Kondenser (başlangıç noktası = üst uç)
  const cond=mkItem('cond',[1.0,TOP+.06,.45]);
  const jGlass=glassM();
  const condBody=new THREE.Group();cond.add(condBody);
  mesh(new THREE.CylinderGeometry(.012,.012,.62,10).rotateZ(Math.PI/2).translate(.31,0,0),jGlass,0,0,0,condBody).castShadow=false;
  mesh(new THREE.CylinderGeometry(.032,.032,.4,16).rotateZ(Math.PI/2).translate(.275,0,0),jGlass,0,0,0,condBody).castShadow=false;
  const jacketWater=mesh(new THREE.CylinderGeometry(.028,.028,.38,16).rotateZ(Math.PI/2).translate(.275,0,0),new THREE.MeshStandardMaterial({color:0x5ab4ff,transparent:true,opacity:.55,emissive:0x2a7de1,emissiveIntensity:.3}),0,0,0,condBody);jacketWater.visible=false;jacketWater.castShadow=false;
  const vapor=mesh(new THREE.CylinderGeometry(.009,.009,.58,8).rotateZ(Math.PI/2).translate(.31,0,0),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0}),0,0,0,condBody);vapor.castShadow=false;
  [[.1,.045],[.45,.045]].forEach(([x,y])=>{cyl(.008,.008,.06,metal,x,y,0,condBody,8)});
  const ad=new THREE.Group();ad.position.set(.62,0,0);cond.add(ad);
  mesh(new THREE.CylinderGeometry(.01,.01,.2,8).translate(0,-.1,0),jGlass,0,0,0,ad).castShadow=false;
  const drop=mesh(new THREE.SphereGeometry(.007,8,6),new THREE.MeshBasicMaterial({color:0xcfe9ff}),0,-.1,0,ad);drop.visible=false;
  cond.userData.ad=ad;
  const CR=-.49;
  slots.cond={pos:new THREE.Vector3(FX,TOP+.68,FZ),rot:new THREE.Euler(0,0,CR),adRot:-CR};
  hit('item:cond',.3,0,0,.18,cond);hit('slot:cond',FX+.25,TOP+.55,FZ,.3);

  // Toplama kabı (erlenmeyer)
  const recv=mkItem('recv',[1.6,TOP,-.02]);
  mesh(lathe([[0,0],[.065,0],[.07,.012],[.026,.15],[.026,.19],[.032,.195]],28),glassM(),0,0,0,recv).castShadow=false;
  const rl=makeLiquid(lathe([[0,.004],[.064,.004],[.071,.014],[.0275,.15],[0,.15]],24),0xcfe9ff,.6,h=>.062-(.062-.027)*(h/.15),l=>Math.min(1,l)*.14);
  recv.add(rl.group);hit('item:recv',0,.09,0,.14,recv);
  slots.recv={pos:new THREE.Vector3(FX+.5,TOP,FZ),rot:new THREE.Euler(0,0,0)};
  const srh=hit('slot:recv',FX+.5,TOP+.12,FZ,.18);
  // alıcı kabın yeri: kondenserin ucunun hemen altı
  {const e=new THREE.Vector3(.62,0,0).applyEuler(slots.cond.rot).add(slots.cond.pos);slots.recv.pos.set(e.x,TOP,e.z);srh.position.set(e.x,TOP+.12,e.z)}

  // Şişeler
  const mkBottle=(id,home,color,liq,txt,h=.2,r=.05)=>{
    const g=mkItem(id,home);
    mesh(lathe([[0,0],[r,0],[r,h*.62],[r*.55,h*.8],[r*.4,h*.84],[r*.4,h],[r*.44,h]],20),fresnel(new THREE.MeshPhysicalMaterial({color,transparent:true,opacity:color===0xbfe0f0?.2:.5,roughness:.04,envMapIntensity:1.8,side:THREE.DoubleSide,depthWrite:false}),.4),0,0,0,g).castShadow=false;
    mesh(new THREE.CylinderGeometry(r*.9,r*.9,h*.52,20),std(liq,{transparent:true,opacity:.7,roughness:.1}),0,h*.28,0,g).castShadow=false;
    cyl(r*.46,r*.46,h*.08,std(0x1b4f9c),0,h*1.02,0,g,14);
    const lb=new THREE.Mesh(new THREE.PlaneGeometry(r*1.7,h*.36),new THREE.MeshBasicMaterial({map:labelTex(txt,'#f6f4ec','#15181c',192,120)}));lb.position.set(0,h*.34,r*.92);g.add(lb);
    hit('item:'+id,0,h*.45,0,.14,g);return g;
  };
  mkBottle('salt',[.75,TOP,-.35],0xbfe0f0,0x8cc4ff,['Tuzlu su','NaCl çözeltisi'],.22,.05);
  const jar=mkBottle('stone',[1.05,TOP,-.35],0xbfe0f0,0xb9bfc9,['Kaynama','taşı'],.12,.04);
  const lighter=mkItem('lighter',[1.3,TOP,-.35]);
  box(.028,.09,.014,std(0xe0a030,{roughness:.35}),0,.045,0,lighter);box(.02,.012,.012,metal,0,.095,0,lighter);
  hit('item:lighter',0,.05,0,.1,lighter);

  // Ek detaylar: güvenlik çizgisi, duvar saati, havalandırma kanalı, kapı kolu, cam eşyalar
  {
    const ym=new THREE.MeshBasicMaterial({color:0xf2c230});
    [[0,.9,4.7,.06],[0,-1.5,4.7,.06]].forEach(([x,z,w,d])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),ym);m.position.set(x,.005,z);scene.add(m)});
    [-2.35,2.35].forEach(x=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.06,2.46).rotateX(-Math.PI/2),ym);m.position.set(x,.005,-.3);scene.add(m)});
    const now=new Date(),ck=canvasTex(256,256,(g)=>{g.fillStyle='#f8f9fa';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=8;g.stroke();
      for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=i%3?3:6;g.beginPath();g.moveTo(128+Math.sin(a)*100,128-Math.cos(a)*100);g.lineTo(128+Math.sin(a)*112,128-Math.cos(a)*112);g.stroke()}
      const hand=(a,l,w)=>{g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()};
      hand(((now.getHours()%12)+now.getMinutes()/60)*Math.PI/6,60,9);hand(now.getMinutes()*Math.PI/30,90,6);});
    const clock=new THREE.Mesh(new THREE.CircleGeometry(.2,32),new THREE.MeshBasicMaterial({map:ck}));clock.position.set(-.9,2.45,-3.97);scene.add(clock);
    const duct=cyl(.17,.17,9.6,std(0xaab4be,{metalness:.5,roughness:.45}),0,2.8,-3.55,scene);duct.rotation.z=Math.PI/2;duct.castShadow=false;
    [-3,0,3].forEach(x=>box(.4,.03,.4,std(0x7d8893),x,2.62,-3.55,scene).castShadow=false);
    box(.04,.04,.18,metal,.4,1.05,3.9,scene);
    const beaker=(x,z,h,r,c)=>{mesh(lathe([[0,0],[r,0],[r,h],[r*1.1,h*1.03]],20),glassM(),x,TOP,z,scene).castShadow=false;
      if(c)mesh(new THREE.CylinderGeometry(r*.92,r*.92,h*.55,20),std(c,{transparent:true,opacity:.72,roughness:.1}),x,TOP+h*.29,z,scene).castShadow=false};
    beaker(-4.4,-2.95,.1,.04,0x7ec4ff);beaker(-4.62,-2.9,.12,.05,0xf2d35c);beaker(-4.5,-2.7,.08,.035,null);
    mesh(lathe([[0,0],[.019,0],[.019,.24],[.022,.243]],14),glassM(),-4.7,TOP,-2.65,scene).castShadow=false;
    cyl(.016,.016,.13,std(0x6bd18a,{transparent:true,opacity:.7}),-4.7,TOP+.075,-2.65,scene,12).castShadow=false;
  }

  // Eldiven (oyuncunun elleri)
  const hands=new THREE.Group();hands.visible=false;
  [-1,1].forEach(s=>{const h=new THREE.Group();h.position.set(s*.32,-.34,-.5);h.rotation.set(-.5,-s*.25,0);
    mesh(new THREE.CapsuleGeometry(.04,.14,4,8),std(0x2d8fe8,{roughness:.45}),0,0,0,h).castShadow=false;hands.add(h)});

  const upd={
    vessels:[[fl,flaskG],[rl,recv]],
    anim(S,t,dt){
      // havalandırma
      ledM.emissive.setHex(S.vent?0x20ff70:0xff2020);hoodLight.intensity=S.vent?2.2:0;fan.rotation.y+=S.vent?dt*14:0;
      // alev
      const lit=S.lit&&S.gas>0;flame.visible=lit;
      if(lit){const k=[0,.05,.085,.12][S.gas]*(1+.08*Math.sin(t*30)+.05*Math.sin(t*47));flame.scale.set(1+.05*Math.sin(t*37),k*(S.gas===3?1.15:1),1+.05*Math.cos(t*41));fi.scale.y=.9+.1*Math.sin(t*21);flameLight.intensity=1.5+S.gas*1.1+Math.sin(t*25)*.3}
      else flameLight.intensity=0;
      spark.visible=S.spark>0;if(spark.visible)spark.scale.y=.8+.4*Math.sin(t*40);
      // su
      stream.visible=!!S.water;jacketWater.visible=!!S.water&&S.placed.cond;
      hIn.visible=hOut.visible=!!S.placed.cond;
      hoseMat.color.setHex(S.water?0x4a9be0:0x39424c);hoseMat.emissive.setHex(S.water?0x1a4f8a:0);
      handle.rotation.y=S.water?1.2:0;
      // sıvılar, kabarcıklar
      vapor.material.opacity=S.boil&&S.placed.cond?.18:0;
      bubbles.forEach(b=>{b.visible=!!S.boil&&S.liquid>.03;if(b.visible){const p=((t*1.6+b.userData.ph)%1);const h0=Math.max(.02,hOfFlask(S.liquid)-.01);b.position.set(Math.cos(b.userData.ph*40)*.04*(1-p*.4),.01+p*h0,Math.sin(b.userData.ph*40)*.04*(1-p*.4))}});
      stones.visible=!!S.stone;
      drop.visible=!!S.dripping&&S.placed.cond;if(drop.visible){const p=(t*2.2)%1;drop.position.y=-.02-p*.17}
      fl.group.children[0].material.color.setHex(S.foam?0xffffff:0x7ec4ff);
    }
  };

  const hitById={};hits.forEach(h=>{hitById[h.userData.id]=h});
  return{scene,sun,colliders,hits,hitById,items,slots,fl,rl,upd,hands,ppe,CR};
}
