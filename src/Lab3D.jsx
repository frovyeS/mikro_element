// Sanal Laboratuvar — birinci şahıs 3D (three.js). Lazy yüklenir.
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {Icon} from './icons.jsx';
import {buildWorld} from './lab3d/world.js';
import {createGame,STEPS,MISSION} from './lab3d/game.js';
import {createAudio} from './lab3d/audio.js';
import './lab3d.css';

const coarse=()=>typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
const lock=el=>{try{const r=el.requestPointerLock?.();r&&r.catch&&r.catch(()=>{})}catch{}};
const stars=s=>s>=90?3:s>=70?2:1;
const PPE=[['coat','Önlük'],['goggles','Gözlük'],['gloves','Eldiven']];
const KEY='mikro-element:lab3d';
const CFG0={sens:1,fov:72,vol:.7,quality:coarse()?'medium':'high',assist:true,bob:true};
const loadCfg=()=>{try{return{...CFG0,...JSON.parse(localStorage.getItem(KEY))}}catch{return{...CFG0}}};
const QUAL={low:{pr:1,shadow:0,bloom:0},medium:{pr:1.5,shadow:1024,bloom:0},high:{pr:2,shadow:2048,bloom:1}};
const QNAME={low:'Düşük',medium:'Orta',high:'Yüksek'};

function Settings({cfg,set}){
  const R=(k,l,min,max,step,fmt)=><label className="l3d__set"><span>{l}</span>
    <input type="range" min={min} max={max} step={step} value={cfg[k]} onChange={e=>set({[k]:+e.target.value})}/><b>{fmt(cfg[k])}</b></label>;
  const T=(k,l)=><label className="l3d__set l3d__set--t"><span>{l}</span><input type="checkbox" checked={!!cfg[k]} onChange={e=>set({[k]:e.target.checked})}/></label>;
  return <div className="l3d__settings">
    {R('sens','Bakış hassasiyeti',.4,2.5,.1,v=>`${v.toFixed(1)}×`)}
    {R('fov','Görüş açısı',60,100,1,v=>`${v}°`)}
    {R('vol','Ses',0,1,.05,v=>`${Math.round(v*100)}%`)}
    <div className="l3d__set"><span>Grafik kalitesi</span><div className="l3d__seg">{Object.keys(QUAL).map(q=><button key={q} type="button" aria-pressed={cfg.quality===q} onClick={()=>set({quality:q})}>{QNAME[q]}</button>)}</div></div>
    {T('assist','Hedef işaretleri')}
    {T('bob','Yürürken kafa sallanması')}
  </div>;
}

export default function Lab3D(){
  const hostRef=useRef(null),eng=useRef(null),phaseRef=useRef('menu'),markRef=useRef(null),joyRef=useRef(null);
  const [phase,setPhaseS]=useState('menu');
  const [hud,setHud]=useState(null);
  const [toast,setToast]=useState(null);
  const [full,setFull]=useState(false);
  const [list,setList]=useState(false);
  const [cfg,setCfg]=useState(loadCfg);
  const cfgRef=useRef(cfg);
  const touch=useRef(coarse()).current;
  const setPhase=p=>{phaseRef.current=p;setPhaseS(p)};
  const setC=p=>{const n={...cfgRef.current,...p};cfgRef.current=n;setCfg(n);try{localStorage.setItem(KEY,JSON.stringify(n))}catch{}eng.current?.applyCfg()};

  useEffect(()=>()=>eng.current?.dispose(),[]);
  useEffect(()=>{document.documentElement.classList.toggle('lock',full);return()=>document.documentElement.classList.remove('lock')},[full]);
  useEffect(()=>{
    if(!hud?.msg)return;setToast(hud.msg);const id=setTimeout(()=>setToast(t=>t&&t.id===hud.msg.id?null:t),4200);return()=>clearTimeout(id);
  },[hud?.msg?.id]);

  function launch(){
    eng.current?.dispose();
    let renderer;
    try{renderer=new THREE.WebGLRenderer({antialias:!touch,powerPreference:'high-performance'})}catch{setPhase('nogl');return}
    const host=hostRef.current,cv=renderer.domElement;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
    host.appendChild(cv);cv.className='l3d__cv';
    const W=buildWorld(renderer),scene=W.scene,sun=W.sun;
    const camera=new THREE.PerspectiveCamera(cfgRef.current.fov,1,.05,40);camera.rotation.order='YXZ';camera.add(W.hands);scene.add(camera);
    const audio=createAudio();audio.volume(cfgRef.current.vol);audio.resume();
    const game=createGame(W,camera,setHud,n=>audio.play(n));
    const st={yaw:0,pitch:0,x:0,z:3.1,keys:{},joy:{x:0,y:0},bob:0,vx:0,vz:0,step:0};
    const ringTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.strokeStyle='#ffd34d';g.lineWidth=5;g.beginPath();g.arc(32,32,24,0,7);g.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
    const ring=new THREE.Sprite(new THREE.SpriteMaterial({map:ringTex,depthTest:false,transparent:true,opacity:.95}));
    ring.renderOrder=999;ring.visible=false;scene.add(ring);

    // Kalite: piksel oranı, gölge, parlama
    let composer=null,bloomOn=false,cw=0,ch=0;
    const prOf=()=>Math.min(devicePixelRatio||1,QUAL[cfgRef.current.quality].pr);
    const resize=()=>{
      const w=host.clientWidth||800,h=host.clientHeight||500;cw=host.clientWidth;ch=host.clientHeight;
      renderer.setPixelRatio(prOf());renderer.setSize(w,h);camera.aspect=w/h;camera.fov=cfgRef.current.fov;camera.updateProjectionMatrix();
      if(composer){composer.setPixelRatio(prOf());composer.setSize(w,h)}
    };
    const applyCfg=()=>{
      const q=QUAL[cfgRef.current.quality]||QUAL.medium;
      sun.castShadow=!!q.shadow;
      if(q.shadow&&sun.shadow.mapSize.x!==q.shadow){if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}sun.shadow.mapSize.set(q.shadow,q.shadow)}
      bloomOn=!!q.bloom;
      if(bloomOn&&!composer){
        const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:touch?0:4});
        composer=new EffectComposer(renderer,rt);composer.addPass(new RenderPass(scene,camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(256,256),.32,.5,1.05));composer.addPass(new OutputPass());
      }
      audio.volume(cfgRef.current.vol);resize();
    };
    applyCfg();
    const ro=new ResizeObserver(resize);ro.observe(host);

    const free=(x,z)=>{if(Math.abs(x)>4.7||Math.abs(z)>3.7)return false;for(const c of W.colliders)if(x>c.minX-.3&&x<c.maxX+.3&&z>c.minZ-.3&&z<c.maxZ+.3)return false;return true};
    // Kolay nişan: nişangâha en yakın uygun etkileşim noktasını seç
    const fwd=new THREE.Vector3(),pp=new THREE.Vector3(),dd=new THREE.Vector3();
    const pickAim=()=>{
      camera.getWorldDirection(fwd);let best=null,bs=1e9;const skip='item:'+game.S.hand;
      for(const h of W.hits){
        const id=h.userData.id;if(id===skip)continue;
        h.getWorldPosition(pp);dd.subVectors(pp,camera.position);const dist=dd.length();if(dist>2.9||dist<.12)continue;
        const ang=Math.acos(Math.min(1,dd.dot(fwd)/dist)),ar=Math.atan(h.geometry.parameters.radius/dist);
        if(ang>ar+(touch?.1:.06)||!game.prompt(id))continue;
        const sc=ang-ar*.5+dist*.02;if(sc<bs){bs=sc;best=h}
      }
      return best;
    };
    const tp=new THREE.Vector3(),pj=new THREE.Vector3();
    const clock=new THREE.Clock();let t=0,raf=0;
    const tick=()=>{
      raf=requestAnimationFrame(tick);
      const dt=Math.min(.05,clock.getDelta());t+=dt;
      if(host.clientWidth!==cw||host.clientHeight!==ch)resize();
      const playing=phaseRef.current==='play',c=cfgRef.current;
      if(playing){
        const k=st.keys,fx=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)-st.joy.y,rx=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0)+st.joy.x;
        const len=Math.hypot(fx,rx),run=k.ShiftLeft||k.ShiftRight,sp=run?3.6:2.2,sy=Math.sin(st.yaw),cy=Math.cos(st.yaw);
        const n=len>.05?Math.min(1,len)/len:0;
        const tx=(-sy*fx+cy*rx)*n*sp,tz=(-cy*fx-sy*rx)*n*sp,a=Math.min(1,dt*11);
        st.vx+=(tx-st.vx)*a;st.vz+=(tz-st.vz)*a;
        const dx=st.vx*dt,dz=st.vz*dt;
        if(free(st.x+dx,st.z))st.x+=dx;if(free(st.x,st.z+dz))st.z+=dz;
        const mv=Math.hypot(st.vx,st.vz);
        if(mv>.4){st.bob+=dt*mv*3.6;st.step+=dt*mv;if(st.step>1.15){st.step=0;audio.play('step')}}
        camera.position.set(st.x,1.65+(c.bob?Math.sin(st.bob)*.011*Math.min(1,mv/2):0),st.z);
        camera.rotation.set(st.pitch,st.yaw,0);
        if(camera.fov!==c.fov){camera.fov=c.fov;camera.updateProjectionMatrix()}
        camera.updateMatrixWorld();
        const hb=pickAim();game.setAim(hb?hb.userData.id:null);
        if(hb){hb.getWorldPosition(ring.position);ring.visible=true;const s=.13+.012*Math.sin(t*6);ring.scale.set(s,s,s)}else ring.visible=false;
        game.update(dt);
        if(game.S.done){setPhase('result');document.exitPointerLock?.()}
      }else ring.visible=false;
      audio.update(game.S,playing);
      // Hedef işareti (ekranda ya da kenarda ok)
      const mk=markRef.current,tid=playing&&c.assist?game.target():null;
      if(mk){
        const hh=tid&&W.hitById[tid];
        if(!hh)mk.style.opacity='0';
        else{
          hh.getWorldPosition(tp);const dist=tp.distanceTo(camera.position);pj.copy(tp).project(camera);
          let x=pj.x,y=pj.y;const behind=pj.z>1;if(behind){x=-x;y=-y}
          const on=!behind&&Math.abs(x)<.9&&Math.abs(y)<.82;
          if(!on){const m=Math.max(Math.abs(x)/.9,Math.abs(y)/.8)||1;x/=m;y/=m}
          mk.style.opacity='1';mk.style.transform=`translate(${(x*.5+.5)*cw}px,${(-y*.5+.5)*ch}px)`;mk.dataset.edge=on?'':'1';
          mk.children[0].style.transform=on?'rotate(45deg)':`rotate(${Math.atan2(-y,x)}rad)`;
          mk.children[1].textContent=`${dist.toFixed(1)} m`;
        }
      }
      W.upd.anim(game.S,t,dt);scene.updateMatrixWorld();W.upd.vessels.forEach(([v,p])=>v.update(p));
      if(bloomOn&&composer)composer.render();else renderer.render(scene,camera);
    };

    const onKey=(e,down)=>{
      if(phaseRef.current!=='play')return;
      if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code)){st.keys[e.code]=down;e.preventDefault();return}
      if(e.code==='KeyE'){if(down&&!e.repeat)game.press();if(!down)game.release();e.preventDefault()}
      if(down&&!e.repeat){if(e.code==='KeyQ')game.drop();if(e.code==='KeyT')game.toggleSpeed();if(e.code==='KeyG'||e.code==='Tab'){setList(v=>!v);e.preventDefault()}}
    };
    const kd=e=>onKey(e,true),ku=e=>onKey(e,false);
    const mm=e=>{if(phaseRef.current!=='play')return;if(document.pointerLockElement===cv||(!touch&&e.buttons&1)){const s=.0022*cfgRef.current.sens;st.yaw-=e.movementX*s;st.pitch=Math.max(-1.4,Math.min(1.4,st.pitch-e.movementY*s))}};
    const pl=()=>{if(document.pointerLockElement===cv){if(phaseRef.current==='pause')setPhase('play')}else if(phaseRef.current==='play'&&!touch)setPhase('pause')};
    const clk=()=>{if(!touch&&phaseRef.current==='play'&&document.pointerLockElement!==cv)lock(cv)};
    const blur=()=>{st.keys={}};
    window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);window.addEventListener('mousemove',mm);document.addEventListener('pointerlockchange',pl);cv.addEventListener('click',clk);window.addEventListener('blur',blur);

    eng.current={
      dispose(){cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('mousemove',mm);document.removeEventListener('pointerlockchange',pl);window.removeEventListener('blur',blur);
        document.exitPointerLock?.();audio.dispose();composer?.dispose?.();renderer.dispose();cv.remove();eng.current=null},
      resize,applyCfg,game,st,cv,audio,
    };
    if(localStorage.getItem('lab-debug'))window.__lab={game,W,camera,st};
    setHud(game.snap());setPhase('play');setList(false);
    if(!touch)lock(cv);else setFull(true);
    tick();
  }
  const quit=()=>{eng.current?.dispose();setPhase('menu');setHud(null);setToast(null);setFull(false)};
  const pause=()=>{setPhase('pause');document.exitPointerLock?.()};
  const resume=()=>{setPhase('play');eng.current?.audio.resume();if(!touch&&eng.current)lock(eng.current.cv)};

  // Dokunmatik: dinamik joystick (sol yarı) ve bakış (sağ yarı)
  const joy=useRef(null),look=useRef(null);
  const jDown=e=>{
    const r=e.currentTarget.getBoundingClientRect();joy.current={id:e.pointerId,x:e.clientX,y:e.clientY};
    const b=joyRef.current;if(b){b.style.display='block';b.style.left=`${e.clientX-r.left}px`;b.style.top=`${e.clientY-r.top}px`;b.firstChild.style.transform='translate(0,0)'}
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const jMove=e=>{const j=joy.current;if(!j||j.id!==e.pointerId||!eng.current)return;const dx=e.clientX-j.x,dy=e.clientY-j.y,m=Math.min(1,Math.hypot(dx,dy)/52),a=Math.atan2(dy,dx);
    eng.current.st.joy={x:Math.cos(a)*m,y:Math.sin(a)*m};if(joyRef.current)joyRef.current.firstChild.style.transform=`translate(${Math.cos(a)*m*40}px,${Math.sin(a)*m*40}px)`};
  const jUp=()=>{joy.current=null;if(eng.current)eng.current.st.joy={x:0,y:0};if(joyRef.current)joyRef.current.style.display='none'};
  const lDown=e=>{look.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
  const lMove=e=>{const l=look.current;if(!l||l.id!==e.pointerId||!eng.current)return;const s=eng.current.st,k=.006*cfgRef.current.sens;s.yaw-=(e.clientX-l.x)*k;s.pitch=Math.max(-1.4,Math.min(1.4,s.pitch-(e.clientY-l.y)*k));l.x=e.clientX;l.y=e.clientY};
  const lUp=()=>{look.current=null};

  const si=hud?Math.min(hud.step,STEPS.length-1):0,step=STEPS[si];
  const playing=phase==='play'||phase==='pause';
  return <section className={`l3d${full?' l3d--full':''}`} aria-label="3D sanal laboratuvar">
    <div className="l3d__view">
      <div ref={hostRef} className="l3d__host"/>
      <div className="l3d__vignette" aria-hidden="true"/>

      {phase==='menu'&&<div className="l3d__ov l3d__menu">
        <span className="lhud__tag">GÖREV 1</span>
        <h3>{MISSION.title}</h3><p className="l3d__sub">{MISSION.sub} · balon joje, brülör ve kondenser</p>
        <p className="l3d__lead">Laboratuvarda dolaş, malzemeleri eline al, düzeneği kendin kur. Sarı işaret sıradaki hedefi gösterir; kurallara uymazsan puan kaybedersin.</p>
        <ul className="l3d__keys">{touch
          ?<><li><b>Sol yarıya dokun-sürükle</b> yürü</li><li><b>Sağ yarıyı sürükle</b> etrafa bak</li><li><b>E</b> düğmesi: al, yerleştir, bas ve tut</li></>
          :<><li><b>W A S D</b> yürü · <b>Shift</b> koş</li><li><b>Fare</b> bak</li><li><b>E</b> etkileşim (dökmek için basılı tut)</li><li><b>Q</b> bırak · <b>T</b> zamanı hızlandır · <b>G</b> görev listesi · <b>Esc</b> duraklat</li></>}</ul>
        <details className="l3d__more"><summary>Ayarlar</summary><Settings cfg={cfg} set={setC}/></details>
        <button type="button" className="btn btn--primary l3d__go" onClick={launch}><Icon n="flask" s={18}/>Laboratuvara gir</button>
        <p className="l3d__fine">Eğitim simülasyonu. Gerçek laboratuvarda eğitmen gözetimi esastır.</p>
      </div>}

      {phase==='nogl'&&<div className="l3d__ov l3d__menu"><h3>3D desteklenmiyor</h3><p className="l3d__lead">Tarayıcın veya cihazın WebGL’i desteklemiyor ya da kapalı. Güncel bir tarayıcıyla tekrar dene.</p><button type="button" className="btn" onClick={()=>setPhase('menu')}>Geri</button></div>}

      {phase==='pause'&&<div className="l3d__ov l3d__menu">
        <h3>Duraklatıldı</h3>
        <Settings cfg={cfg} set={setC}/>
        <div className="lres__act"><button type="button" className="btn btn--primary l3d__go" onClick={resume}>Devam et</button><button type="button" className="btn" onClick={launch}>Baştan başla</button><button type="button" className="btn" onClick={quit}>Çık</button></div>
      </div>}

      {playing&&hud&&<>
        <div className="l3d__goggle" data-on={hud.ppe.goggles||undefined} aria-hidden="true"/>
        <div ref={markRef} className="l3d__mark" aria-hidden="true"><i/><b/></div>
        <div className="l3d__cross" data-act={hud.prompt?1:undefined} aria-hidden="true"/>
        {hud.prompt&&<div className="l3d__prompt"><kbd>E</kbd>{hud.prompt}{hud.hold&&hud.holdP>0&&<i className="l3d__bar"><b style={{width:`${hud.holdP*100}%`}}/></i>}</div>}
        <div className="l3d__obj" onClick={()=>setList(v=>!v)} role="button" tabIndex={-1}>
          <span className="lhud__tag">GÖREV</span><span className="l3d__n">{si+1} / {STEPS.length}</span>
          <b>{step.t}</b><p>{step.d}</p>
          {list&&<ol className="l3d__steps">{STEPS.map((s,i)=><li key={s.t} data-done={i<hud.step||undefined} data-cur={i===si||undefined}>{s.t}</li>)}</ol>}
        </div>
        <div className="l3d__top">
          <ul className="lhud__ppe">{PPE.map(([k,l])=><li key={k} data-on={hud.ppe[k]||undefined}>{l}</li>)}</ul>
          <span className="lhud__score"><Icon n="check" s={14}/>{hud.score}</span>
          <button type="button" className="btn btn--icon" aria-label="Duraklat ve ayarlar" onClick={pause}><Icon n="sliders" s={16}/></button>
          <button type="button" className="btn btn--icon" aria-label="Tam ekran" onClick={()=>setFull(f=>!f)}><Icon n="grid" s={16}/></button>
          <button type="button" className="btn btn--icon" aria-label="Çık" onClick={quit}><Icon n="x" s={16}/></button>
        </div>
        {hud.flask?<div className="l3d__temp" data-boil={hud.boil||undefined}><span>Joje</span><b>{hud.temp}°C</b><small>{hud.boil?'Kaynıyor':hud.lit?'Isınıyor':hud.temp>45?'Sıcak':'Soğuk'}</small></div>:null}
        {hud.hand&&<div className="l3d__hand">Elinde: <b>{hud.hand}</b> <small>(Q: bırak)</small></div>}
        {hud.leak?<div className="l3d__warn">GAZ KOKUSU — gaz vanasını kapat!</div>:null}
        {hud.speed>1&&<div className="l3d__speed">⏩ 4×</div>}
        {!touch&&phase==='play'&&<div className="l3d__help">E etkileşim · Q bırak · T hızlandır · G liste · Esc duraklat</div>}
        {toast&&<div className={`l3d__toast l3d__toast--${toast.kind}`} role="status" key={toast.id}>{toast.text}</div>}
        {touch&&phase==='play'&&<>
          <div className="l3d__joyzone" onPointerDown={jDown} onPointerMove={jMove} onPointerUp={jUp} onPointerCancel={jUp}/>
          <div ref={joyRef} className="l3d__joy" style={{display:'none'}}><i/></div>
          <div className="l3d__look" onPointerDown={lDown} onPointerMove={lMove} onPointerUp={lUp} onPointerCancel={lUp}/>
          <div className="l3d__btns">
            <button type="button" className="l3d__b l3d__b--e" onPointerDown={e=>{e.preventDefault();eng.current?.game.press()}} onPointerUp={()=>eng.current?.game.release()} onPointerCancel={()=>eng.current?.game.release()} onPointerLeave={()=>eng.current?.game.release()}>E</button>
            <button type="button" className="l3d__b" onClick={()=>eng.current?.game.drop()}>Bırak</button>
            <button type="button" className="l3d__b" onClick={()=>eng.current?.game.toggleSpeed()}>⏩</button>
          </div>
        </>}
      </>}

      {phase==='result'&&hud&&<div className="l3d__ov l3d__menu l3d__res">
        <div className="lres__st">{'★'.repeat(stars(hud.score))}<span>{'★'.repeat(3-stars(hud.score))}</span></div>
        <h3>{hud.log.length?'Görev tamamlandı':'Kusursuz laboratuvar çalışması'}</h3>
        <p className="lres__sc">Güvenlik puanı <b>{hud.score}</b> / 100 · {Math.floor(hud.secs/60)} dk {hud.secs%60} sn</p>
        {hud.log.length>0?<><h5>Kural ihlalleri</h5><ul className="lres__log">{hud.log.map((l,i)=><li key={i}><b>{l.t}:</b> {l.m} <small>(−{l.p})</small></li>)}</ul></>:<p className="l3d__lead">Hiç ihlal yapmadın.</p>}
        <div className="lres__act"><button type="button" className="btn btn--primary" onClick={launch}>Tekrar dene</button><button type="button" className="btn" onClick={quit}>Menü</button></div>
      </div>}
    </div>
  </section>;
}
