// Plan seçimi penceresi. Ödeme altyapısı yoktur; seçim yalnızca bu cihazda saklanır (test modu).
import {useEffect,useRef} from 'react';
import {Icon} from './icons.jsx';
import {PLANS} from './plans.js';

export default function PlanModal({plan,onPick,onClose}){
  const ref=useRef(null);
  useEffect(()=>{const prev=document.activeElement;ref.current?.focus();return()=>prev&&prev.focus&&prev.focus()},[]);
  return <div className="modal" role="presentation" onMouseDown={ev=>{if(ev.target===ev.currentTarget)onClose()}}>
    <div className="modal__box" role="dialog" aria-modal="true" aria-labelledby="plans-t" ref={ref} tabIndex={-1}>
      <div className="modal__hd">
        <div><h2 id="plans-t">Planlar</h2><p>İhtiyacına uygun planı seç.</p></div>
        <button type="button" className="btn btn--icon" aria-label="Pencereyi kapat" onClick={onClose}><Icon n="x"/></button>
      </div>
      <div className="plans">
        {PLANS.map(p=><section key={p.key} className="plan" data-key={p.key} data-cur={p.key===plan||undefined}>
          <div className="plan__top"><h3>{p.name}</h3><span className="plan__tag">{p.tag}</span></div>
          <p className="plan__lead">{p.lead}</p>
          <ul>{p.feats.map(f=><li key={f}><Icon n="check" s={15}/>{f}</li>)}</ul>
          <button type="button" className={`btn btn--block ${p.key===plan?'btn--on':p.key==='free'?'':'btn--primary'}`} disabled={p.key===plan} onClick={()=>onPick(p.key)}>
            {p.key===plan?'Mevcut plan':p.key==='free'?'Bu plana geç':`${p.name}’ı dene`}
          </button>
        </section>)}
      </div>
      <p className="modal__note"><Icon n="info" s={15}/>Ödeme altyapısı henüz bağlı değil. Plan seçimi şimdilik test amaçlıdır ve yalnızca bu cihazda saklanır.</p>
    </div>
  </div>;
}
