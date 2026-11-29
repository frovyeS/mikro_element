// Sanal Laboratuvar — görev motoru (eğitim simülasyonu)
import {useState} from 'react';
import {Icon} from './icons.jsx';
import {MISSIONS,PREP} from './labdata.js';

const KEY='mikro-element:lab';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const save=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
const stars=s=>s>=90?3:s>=70?2:1;
const shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};
const PEN={wrong:8,prep:10,hint:2};

/* ───────── Sahneler ───────── */
const Bench=()=><rect x="0" y="206" width="400" height="34" className="lb-bench"/>;

function Distill({s}){
  const liqH=s.liq*80,colH=s.coll*44;
  return <g>
    <Bench/>
    <line x1="52" y1="40" x2="52" y2="206" className="lb-rod"/><rect x="34" y="202" width="44" height="6" rx="2" className="lb-rod"/>
    <line x1="52" y1="72" x2="94" y2="72" className="lb-rod"/>
    <clipPath id="lbF"><circle cx="100" cy="130" r="40"/></clipPath>
    <rect x="86" y="178" width="28" height="10" rx="2" className="lb-metal" transform="translate(0 8)"/><rect x="96" y="178" width="8" height="26" className="lb-metal"/>
    {s.flame>0&&<g transform={`translate(100 178) scale(${[0,.6,1.1][s.flame]})`}><path d="M0 0C-12-9-9-26 0-38 9-26 12-9 0 0Z" className="lb-flame"/><path d="M0 0C-5-5-4-14 0-20 4-14 5-5 0 0Z" className="lb-flame2"/></g>}
    <rect x="92" y="52" width="16" height="48" className="lb-glass"/>
    <circle cx="100" cy="130" r="40" className="lb-glass"/>
    {liqH>0&&<g clipPath="url(#lbF)"><rect x="60" y={170-liqH} width="80" height={liqH} className="lb-liq"/>
      {s.boil>0&&[0,1,2,3,4].map(i=><circle key={i} cx={78+i*11} cy={160} r="2.6" className="lb-bub" style={{animationDelay:`${-i*.35}s`}}/>)}
      {s.stone>0&&[84,96,108,116].map(x=><circle key={x} cx={x} cy="166" r="2.2" className="lb-stone"/>)}</g>}
    {s.set>0&&<g>
      <path d="M100 52V40H140" className="lb-tube"/>
      <g transform="rotate(24 140 44)"><rect x="150" y="32" width="120" height="24" rx="4" className="lb-jacket"/><rect x="140" y="38" width="140" height="12" rx="3" className="lb-glass"/>
        {s.water>0&&[0,1,2,3].map(i=><circle key={i} cx={158} cy={44} r="2.5" className="lb-flow" style={{animationDelay:`${-i*.5}s`}}/>)}</g>
      <clipPath id="lbR"><circle cx="270" cy="162" r="28"/></clipPath>
      <rect x="262" y="118" width="16" height="24" className="lb-glass"/><circle cx="270" cy="162" r="28" className="lb-glass"/>
      {colH>0&&<rect x="240" y={190-colH} width="60" height={colH} className="lb-liq lb-pure" clipPath="url(#lbR)"/>}
      {s.boil>0&&s.coll===0&&<circle cx="270" cy="121" r="2" className="lb-drop"/>}
    </g>}
  </g>;
}

function Crystal({s}){
  const col=s.diss>=1?'#2f7fe0':s.diss>0?'#5aa8f0':'#bfe1ff';
  const crystals=Math.round(s.cry*7);
  const spots=[[318,192],[334,188],[348,194],[326,196],[342,199],[356,198],[308,198]];
  return <g>
    <Bench/>
    <rect x="46" y="190" width="116" height="16" rx="3" className="lb-metal"/>
    {s.heat>0&&<rect x="50" y="186" width="108" height="5" rx="2" className="lb-glow"/>}
    <rect x="72" y="104" width="68" height="84" rx="4" className="lb-glass"/>
    {s.water>0&&<rect x="74" y="140" width="64" height="46" fill={col} opacity=".8" className="lb-liq2"/>}
    {s.powder>0&&s.diss<1&&<ellipse cx="106" cy="184" rx="24" ry="5" fill="#2a6fc9"/>}
    {s.heat>0&&s.water>0&&[0,1,2].map(i=><path key={i} d={`M${90+i*16} 100q4-8 0-14`} className="lb-steam" style={{animationDelay:`${-i*.6}s`}}/>)}
    <g opacity={s.filt?1:.35}>
      <polygon points="200,96 258,96 236,142 222,142" className="lb-glass"/><polygon points="206,100 252,100 236,134 222,134" className="lb-paper"/>
      <rect x="226" y="142" width="6" height="12" className="lb-glass"/>
      <rect x="210" y="154" width="50" height="52" rx="4" className="lb-glass"/>
      {s.filt>0&&<rect x="212" y="176" width="46" height="28" fill="#3d8ae6" opacity=".85"/>}
    </g>
    <ellipse cx="332" cy="200" rx="46" ry="9" className="lb-dish"/>
    {spots.slice(0,crystals).map(([x,y],i)=><polygon key={i} points={`${x},${y-9} ${x+7},${y-3} ${x+5},${y+5} ${x-5},${y+5} ${x-7},${y-3}`} className="lb-cry"/>)}
  </g>;
}

function Centri({s}){
  const tubes=s.tubes;
  const level=s.clear>=2?26:44;
  return <g>
    <Bench/>
    <circle cx="116" cy="118" r="82" className="lb-metal"/>
    <circle cx="116" cy="118" r="64" className="lb-well"/>
    <g className={s.spin?'lb-spin':''} style={{transformOrigin:'116px 118px'}}>
      <circle cx="116" cy="118" r="50" className="lb-rotor"/>
      {[0,90,180,270].map(a=><rect key={a} x="106" y="58" width="20" height="30" rx="4" className="lb-slot" transform={`rotate(${a} 116 118)`}/>)}
      {tubes>0&&<rect x="109" y="62" width="14" height="24" rx="5" className="lb-tube2" transform="rotate(0 116 118)"/>}
      {tubes>1&&<rect x="109" y="62" width="14" height="24" rx="5" className="lb-tube2" transform="rotate(180 116 118)"/>}
    </g>
    {s.lid>0&&<circle cx="116" cy="118" r="66" className="lb-lid"/>}
    <rect x="228" y="100" width="62" height="90" rx="5" className="lb-glass"/>
    {s.sol>0&&<rect x="230" y={190-level-30} width="58" height={level+28} fill={s.clear>0?'#cfe6f5':'#b59b73'} opacity={s.clear>0?.8:.75}/>}
    {s.clear>0&&<rect x="230" y="178" width="58" height="12" fill="#8d7650"/>}
    <ellipse cx="336" cy="198" rx="40" ry="8" className="lb-dish"/>
    {s.dish>0&&<rect x="298" y="212" width="76" height="4" className="lb-glow"/>}
    {s.salt>0&&[0,1,2,3,4,5].slice(0,Math.ceil(s.salt*6)).map(i=><rect key={i} x={318+i*7} y={191+((i*5)%4)} width="6" height="6" rx="1" className="lb-salt"/>)}
  </g>;
}

function Scene({kind,s,ppe}){
  const Sc=kind==='distill'?Distill:kind==='crystal'?Crystal:Centri;
  return <svg className="lscene" viewBox="0 0 400 240" role="img" aria-label="Laboratuvar tezgâhı">
    <rect width="400" height="240" className="lb-bg"/>
    <rect x="0" y="0" width="400" height="22" className={ppe.vent?'lb-hood lb-hood--on':'lb-hood'}/>
    {ppe.vent&&[60,140,220,300].map((x,i)=><path key={x} d={`M${x} 18v-10m-4 4 4-4 4 4`} className="lb-air" style={{animationDelay:`${-i*.4}s`}}/>)}
    <Sc s={s}/>
  </svg>;
}

/* ───────── Motor ───────── */
export default function LabSim(){
  const [best,setBest]=useState(load);
  const [mid,setMid]=useState(null);
  const [g,setG]=useState(null);
  const m=MISSIONS.find(x=>x.id===mid);

  const start=id=>{
    const mm=MISSIONS.find(x=>x.id===id);
    setMid(id);
    setG({phase:'prep',ppe:{},idx:0,score:100,log:[],scene:{...mm.scene},fb:null,hinted:false,order:mm.steps.map(st=>shuffle(st.o.map((_,i)=>i)))});
  };
  const quit=()=>{setMid(null);setG(null)};
  const patch=p=>setG(v=>({...v,...p}));

  const equip=k=>patch({ppe:{...g.ppe,[k]:!g.ppe[k]}});
  const ready=()=>{
    const miss=PREP.filter(p=>!g.ppe[p.k]);
    if(miss.length){
      patch({score:Math.max(0,g.score-PEN.prep),log:[...g.log,{t:'Güvenlik hazırlığı',m:`Eksik: ${miss.map(p=>p.s).join(', ')}. Hazırlık tamamlanmadan işleme başlanmaz.`}],
        fb:{k:'bad',x:`Eksik hazırlık: ${miss.map(p=>p.s).join(', ')}. Laboratuvara bu hâlde girilmez (−${PEN.prep} puan).`}});
      return;
    }
    patch({phase:'run',fb:{k:'ok',x:'Hazırlık tamam. Görev başlıyor.'}});
  };
  const pick=opt=>{
    const st=m.steps[g.idx];
    if(!opt.ok){
      patch({score:Math.max(0,g.score-PEN.wrong),log:[...g.log,{t:st.t,m:opt.m}],fb:{k:'bad',x:`${opt.m} (−${PEN.wrong} puan)`}});
      return;
    }
    const scene={...g.scene,...opt.fx};
    if(g.idx+1>=m.steps.length){
      const sc=g.score,prev=best[m.id]||0,nb=sc>prev?{...best,[m.id]:sc}:best;
      if(nb!==best){setBest(nb);save(nb)}
      patch({scene,phase:'done',fb:{k:'ok',x:st.why}});
    }else patch({scene,idx:g.idx+1,hinted:false,fb:{k:'ok',x:`Doğru: ${st.why}`}});
  };
  const hint=()=>{
    if(g.hinted)return;
    patch({hinted:true,score:Math.max(0,g.score-PEN.hint),fb:{k:'info',x:`İpucu: ${m.steps[g.idx].hint} (−${PEN.hint} puan)`}});
  };

  /* Görev seçimi */
  if(!m||!g)return <section className="lsim" aria-label="Görev seçimi">
    <h3 className="lsim__h">Görev seç</h3>
    <div className="lmis">{MISSIONS.map(x=><article key={x.id} className="card lmis__c">
      <div className="lmis__top"><span className="lmis__f">{x.formula}</span><span className="lmis__lv">{x.level}</span></div>
      <h4>{x.title}</h4><p className="lmis__s">{x.sub}</p><p className="lmis__g">{x.goal}</p>
      <ul className="lmis__gear">{x.gear.map(e=><li key={e}>{e}</li>)}</ul>
      <div className="lmis__ft">
        <span className="lmis__meta">~{x.min} dk · {best[x.id]?<>{'★'.repeat(stars(best[x.id]))}{'☆'.repeat(3-stars(best[x.id]))} · {best[x.id]} puan</>:'Henüz denenmedi'}</span>
        <button type="button" className="btn btn--primary" onClick={()=>start(x.id)}>Göreve başla</button>
      </div>
    </article>)}</div>
  </section>;

  const st=m.steps[g.idx];
  const missing=PREP.filter(p=>!g.ppe[p.k]);
  const done=g.phase==='done';
  return <section className="lsim lsim--play" aria-label={`Görev: ${m.title}`}>
    <header className="lhud card">
      <div className="lhud__l"><span className="lhud__tag">GÖREV</span><b>{m.title}</b>
        <span className="lhud__st">{g.phase==='prep'?'Güvenlik hazırlığı':done?'Tamamlandı':`Adım ${g.idx+1} / ${m.steps.length}`}</span></div>
      <div className="lhud__r">
        <ul className="lhud__ppe" aria-label="Koruyucu ekipman durumu">{PREP.map(p=><li key={p.k} data-on={g.ppe[p.k]||undefined}>{p.s}</li>)}</ul>
        <span className="lhud__score" aria-label={`Güvenlik puanı ${g.score}`}><Icon n="check" s={14}/>{g.score}</span>
        <button type="button" className="btn" onClick={quit}>Çık</button>
      </div>
    </header>
    <div className="lplay">
      <div className="lplay__scene card"><Scene kind={m.kind} s={g.scene} ppe={g.ppe}/>
        <div className="lprog" aria-hidden="true"><i style={{width:`${g.phase==='prep'?0:done?100:(g.idx/m.steps.length)*100}%`}}/></div></div>
      <div className="lplay__panel card">
        <div aria-live="polite">{g.fb&&<p className={`lfb lfb--${g.fb.k}`}>{g.fb.x}</p>}</div>

        {g.phase==='prep'&&<>
          <h4 className="lobj"><span>HEDEF</span>Laboratuvara hazırlan</h4>
          <p className="lsay">Her kalemi sırayla uygula. Hazır olduğunu düşündüğünde “Hazırım” de.</p>
          <div className="lopts">{PREP.map(p=><button key={p.k} type="button" className="lopt lopt--prep" aria-pressed={!!g.ppe[p.k]} onClick={()=>equip(p.k)}>
            <span className="lopt__box">{g.ppe[p.k]&&<Icon n="check" s={14}/>}</span>{p.l}</button>)}</div>
          <button type="button" className="btn btn--primary btn--block" onClick={ready}>Hazırım{missing.length?` (${PREP.length-missing.length}/${PREP.length})`:''}</button>
        </>}

        {g.phase==='run'&&<>
          <h4 className="lobj"><span>HEDEF</span>{st.t}</h4>
          <p className="lsay">{st.say}</p>
          <div className="lopts">{g.order[g.idx].map(i=>st.o[i]).map(o=><button key={o.l} type="button" className="lopt" onClick={()=>pick(o)}>{o.l}</button>)}</div>
          <button type="button" className="link" disabled={g.hinted} onClick={hint}>{g.hinted?'İpucu kullanıldı':`İpucu al (−${PEN.hint})`}</button>
        </>}

        {done&&<div className="lres">
          <div className="lres__st" aria-label={`${stars(g.score)} yıldız`}>{'★'.repeat(stars(g.score))}<span>{'★'.repeat(3-stars(g.score))}</span></div>
          <h4>{g.log.length?'Görev tamamlandı':'Kusursuz laboratuvar çalışması'}</h4>
          <p className="lres__sc">Güvenlik puanı <b>{g.score}</b> / 100</p>
          <p className="lsay">Hedef: <b>{m.formula}</b> — {m.sub.toLowerCase()} süreci tamamlandı.</p>
          {g.log.length>0?<><h5>Kural ihlalleri ve notlar</h5><ul className="lres__log">{g.log.map((l,i)=><li key={i}><b>{l.t}:</b> {l.m}</li>)}</ul></>
            :<p className="lsay">Hiç ihlal yapmadın. Her adımı doğru sırayla uyguladın.</p>}
          <div className="lres__act"><button type="button" className="btn btn--primary" onClick={()=>start(m.id)}>Tekrar dene</button><button type="button" className="btn" onClick={quit}>Görev seç</button></div>
        </div>}
      </div>
    </div>
    <p className="lsim__fine">Eğitim simülasyonudur. Gerçek bir laboratuvarda çalışırken her zaman eğitmen gözetimi ve kurum kuralları esastır.</p>
  </section>;
}
