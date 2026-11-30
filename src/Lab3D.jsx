// Sanal Laboratuvar — birinci şahıs 3D (three.js). Lazy yüklenir.
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {Icon} from './icons.jsx';
import {buildWorld} from './lab3d/world.js';
import {createGame,STEPS,MISSION} from './lab3d/game.js';
import './lab3d.css';

const coarse=()=>typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
const lock=el=>{try{const r=el.requestPointerLock?.();r&&r.catch&&r.catch(()=>{})}catch{}};
const stars=s=>s>=90?3:s>=70?2:1;
const PPE=[['coat','Önlük'],['goggles','Gözlük'],['gloves','Eldiven']];

export default function Lab3D(){
  const hostRef=useRef(null),wrapRef=useRef(null),eng=useRef(null),phaseRef=useRef('menu');
  const [phase,setPhaseS]=useState('menu');
  const [hud,setHud]=useState(null);
  const [toast,setToast]=useState(null);
  const [full,setFull]=useState(false);
  const touch=useRef(coarse()).current;
  const setPhase=p=>{phaseRef.current=p;setPhaseS(p)};

  useEffect(()=>()=>eng.current?.dispose(),[]);
  useEffect(()=>{document.documentElement.classList.toggle('lock',full);return()=>document.documentElement.classList.remove('lock')},[full]);
  useEffect(()=>{
    if(!hud?.msg)return;setToast(hud.msg);const id=setTimeout(()=>setToast(t=>t&&t.id===hud.msg.id?null:t),4200);return()=>clearTimeout(id);
  },[hud?.msg?.id]);
  useEffect(()=>{const h=()=>eng.current?.resize();document.addEventListener('fullscreenchange',h);return()=>document.removeEventListener('fullscreenchange',h)},[]);

  function launch(){
    eng.current?.dispose();
    let renderer;
    try{renderer=new THREE.WebGLRenderer({antialias:!touch,powerPreference:'high-performance'})}catch{setPhase('nogl');return}
    const host=hostRef.current;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,touch?1.5:2));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);renderer.domElement.className='l3d__cv';
    const W=buildWorld(renderer),scene=W.scene;
    const camera=new THREE.PerspectiveCamera(72,1,.05,40);camera.rotation.order='YXZ';camera.add(W.hands);scene.add(camera);
    const game=createGame(W,camera,setHud);
    const st={yaw:0,pitch:0,x:0,z:3.1,keys:{},joy:{x:0,y:0},bob:0};
    const ray=new THREE.Raycaster();ray.far=2.8;
    let cw=0,ch=0;
    const resize=()=>{const w=host.clientWidth||800,h=host.clientHeight||500;cw=host.clientWidth;ch=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};
    resize();const ro=new ResizeObserver(resize);ro.observe(host);

    const free=(x,z)=>{if(Math.abs(x)>4.7||Math.abs(z)>3.7)return false;for(const c of W.colliders)if(x>c.minX-.3&&x<c.maxX+.3&&z>c.minZ-.3&&z<c.maxZ+.3)return false;return true};
    const clock=new THREE.Clock();let t=0,raf=0;
    const tick=()=>{
      raf=requestAnimationFrame(tick);
      const dt=Math.min(.05,clock.getDelta());t+=dt;
      if(host.clientWidth!==cw||host.clientHeight!==ch)resize();
      if(phaseRef.current==='play'){
        const k=st.keys,fx=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)+(-st.joy.y),rx=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0)+st.joy.x;
        const len=Math.hypot(fx,rx),sp=(k.ShiftLeft||k.ShiftRight?3.6:2.2)*dt;
        if(len>.05){
          const n=Math.min(1,len)/len,sy=Math.sin(st.yaw),cy=Math.cos(st.yaw);
          const dx=(-sy*fx+cy*rx)*n*sp,dz=(-cy*fx-sy*rx)*n*sp;
          if(free(st.x+dx,st.z))st.x+=dx;if(free(st.x,st.z+dz))st.z+=dz;st.bob+=dt*9;
        }
        camera.position.set(st.x,1.65+Math.sin(st.bob)*.012*(len>.05?1:0),st.z);
        camera.rotation.set(st.pitch,st.yaw,0);
        // nişan
        camera.updateMatrixWorld();ray.setFromCamera({x:0,y:0},camera);
        const skip='item:'+game.S.hand;let aim=null;
        for(const h of ray.intersectObjects(W.hits,false)){const id=h.object.userData.id;if(id===skip)continue;if(game.prompt(id)){aim=id;break}}
        game.setAim(aim);game.update(dt);
        if(game.S.done&&phaseRef.current==='play'){setPhase('result');document.exitPointerLock?.()}
      }
      W.upd.anim(game.S,t,dt);scene.updateMatrixWorld();W.upd.vessels.forEach(([v,p])=>v.update(p));
      renderer.render(scene,camera);
    };

    const cv=renderer.domElement;
    const onKey=(e,down)=>{
      if(phaseRef.current!=='play')return;
      if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code)){st.keys[e.code]=down;e.preventDefault();return}
      if(e.code==='KeyE'){if(down&&!e.repeat)game.press();if(!down)game.release();e.preventDefault()}
      if(down&&!e.repeat){if(e.code==='KeyQ')game.drop();if(e.code==='KeyT')game.toggleSpeed()}
    };
    const kd=e=>onKey(e,true),ku=e=>onKey(e,false);
    const mm=e=>{if(phaseRef.current!=='play')return;if(document.pointerLockElement===cv||(!touch&&e.buttons&1)){st.yaw-=e.movementX*.0022;st.pitch=Math.max(-1.4,Math.min(1.4,st.pitch-e.movementY*.0022))}};
    const pl=()=>{if(document.pointerLockElement===cv){if(phaseRef.current==='pause')setPhase('play')}else if(phaseRef.current==='play'&&!touch)setPhase('pause')};
    window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);window.addEventListener('mousemove',mm);document.addEventListener('pointerlockchange',pl);
    cv.addEventListener('click',()=>{if(!touch&&phaseRef.current==='play'&&document.pointerLockElement!==cv)lock(cv)});
    window.addEventListener('blur',()=>{st.keys={}});

    eng.current={
      dispose(){cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('mousemove',mm);document.removeEventListener('pointerlockchange',pl);
        document.exitPointerLock?.();renderer.dispose();cv.remove();eng.current=null},
      resize,game,st,cv,
    };
    if(localStorage.getItem('lab-debug'))window.__lab={game,W,camera,st};
    setHud(game.snap());setPhase('play');
    if(!touch)lock(cv);else setFull(true);
    tick();
  }
  const quit=()=>{eng.current?.dispose();setPhase('menu');setHud(null);setToast(null);setFull(false)};
  const resume=()=>{setPhase('play');if(eng.current)lock(eng.current.cv)};

  // Dokunmatik kontroller
  const joy=useRef(null),look=useRef(null);
  const jDown=e=>{joy.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
  const jMove=e=>{const j=joy.current;if(!j||j.id!==e.pointerId||!eng.current)return;const dx=e.clientX-j.x,dy=e.clientY-j.y,m=Math.min(1,Math.hypot(dx,dy)/48),a=Math.atan2(dy,dx);eng.current.st.joy={x:Math.cos(a)*m,y:Math.sin(a)*m}};
  const jUp=e=>{joy.current=null;if(eng.current)eng.current.st.joy={x:0,y:0}};
  const lDown=e=>{look.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
  const lMove=e=>{const l=look.current;if(!l||l.id!==e.pointerId||!eng.current)return;const s=eng.current.st;s.yaw-=(e.clientX-l.x)*.006;s.pitch=Math.max(-1.4,Math.min(1.4,s.pitch-(e.clientY-l.y)*.006));l.x=e.clientX;l.y=e.clientY};
  const lUp=()=>{look.current=null};

  const step=hud?STEPS[Math.min(hud.step,STEPS.length-1)]:null;
  return <section className={`l3d${full?' l3d--full':''}`} ref={wrapRef} aria-label="3D sanal laboratuvar">
    <div className="l3d__view">
      <div ref={hostRef} className="l3d__host"/>

      {phase==='menu'&&<div className="l3d__ov l3d__menu">
        <span className="lhud__tag">GÖREV 1</span>
        <h3>{MISSION.title}</h3><p className="l3d__sub">{MISSION.sub} · balon joje, brülör ve kondenser</p>
        <p className="l3d__lead">Laboratuvarda dolaş, malzemeleri eline al, düzeneği kendin kur. Talimatlar sol üstte görünür; kurallara uymazsan puan kaybedersin.</p>
        <ul className="l3d__keys">{touch
          ?<><li><b>Sol joystick</b> yürü</li><li><b>Sağı sürükle</b> etrafa bak</li><li><b>E</b> düğmesi: al, yerleştir, bas ve tut</li></>
          :<><li><b>W A S D</b> yürü · <b>Shift</b> koş</li><li><b>Fare</b> bak</li><li><b>E</b> etkileşim (dökmek için basılı tut)</li><li><b>Q</b> elindekini bırak · <b>T</b> zamanı hızlandır</li><li><b>Esc</b> duraklat</li></>}</ul>
        <button type="button" className="btn btn--primary l3d__go" onClick={launch}><Icon n="flask" s={18}/>Laboratuvara gir</button>
        <p className="l3d__fine">Eğitim simülasyonu. Gerçek laboratuvarda eğitmen gözetimi esastır.</p>
      </div>}

      {phase==='nogl'&&<div className="l3d__ov l3d__menu"><h3>3D desteklenmiyor</h3><p className="l3d__lead">Tarayıcın veya cihazın WebGL’i desteklemiyor ya da kapalı. Güncel bir tarayıcıyla tekrar dene.</p><button type="button" className="btn" onClick={()=>setPhase('menu')}>Geri</button></div>}

      {phase==='pause'&&<div className="l3d__ov l3d__menu"><h3>Duraklatıldı</h3><button type="button" className="btn btn--primary l3d__go" onClick={resume}>Devam et</button><button type="button" className="btn" onClick={quit}>Görevden çık</button></div>}

      {(phase==='play'||phase==='pause')&&hud&&<>
        <div className="l3d__goggle" data-on={hud.ppe.goggles||undefined} aria-hidden="true"/>
        <div className="l3d__cross" data-act={hud.prompt?1:undefined} aria-hidden="true"/>
        {hud.prompt&&<div className="l3d__prompt"><kbd>{touch?'E':'E'}</kbd>{hud.prompt}{hud.hold&&hud.holdP>0&&<i className="l3d__bar"><b style={{width:`${hud.holdP*100}%`}}/></i>}</div>}
        <div className="l3d__obj">
          <span className="lhud__tag">GÖREV</span><span className="l3d__n">{Math.min(hud.step+1,STEPS.length)} / {STEPS.length}</span>
          <b>{step.t}</b><p>{step.d}</p>
        </div>
        <div className="l3d__top">
          <ul className="lhud__ppe">{PPE.map(([k,l])=><li key={k} data-on={hud.ppe[k]||undefined}>{l}</li>)}</ul>
          <span className="lhud__score"><Icon n="check" s={14}/>{hud.score}</span>
          <button type="button" className="btn btn--icon" aria-label="Tam ekran" onClick={()=>{setFull(f=>!f);setTimeout(()=>eng.current?.resize(),50)}}><Icon n="grid" s={16}/></button>
          <button type="button" className="btn btn--icon" aria-label="Çık" onClick={quit}><Icon n="x" s={16}/></button>
        </div>
        {hud.flask?<div className="l3d__temp" data-boil={hud.boil||undefined}><span>Joje</span><b>{hud.temp}°C</b><small>{hud.boil?'Kaynıyor':hud.lit?'Isınıyor':hud.temp>45?'Sıcak':'Soğuk'}</small></div>:null}
        {hud.hand&&<div className="l3d__hand">Elinde: <b>{hud.hand}</b> <small>(Q: bırak)</small></div>}
        {hud.leak?<div className="l3d__warn">GAZ KOKUSU — gaz vanasını kapat!</div>:null}
        {hud.speed>1&&<div className="l3d__speed">⏩ 4×</div>}
        {toast&&<div className={`l3d__toast l3d__toast--${toast.kind}`} role="status" key={toast.id}>{toast.text}</div>}
        {touch&&phase==='play'&&<>
          <div className="l3d__joy" onPointerDown={jDown} onPointerMove={jMove} onPointerUp={jUp} onPointerCancel={jUp}><i/></div>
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
