// Plus: zengin element bilgisi — keşif, köken, kullanım alanları, animasyonlu karne
import {useEffect,useState} from 'react';
import {Icon} from './icons.jsx';
import {CAT_BY,fmtNum} from './data.js';
import {has} from './plans.js';
import {infoOf,pctOf} from './info.js';

const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function useIn(){
  const [on,setOn]=useState(false);
  useEffect(()=>{const id=requestAnimationFrame(()=>requestAnimationFrame(()=>setOn(true)));return()=>cancelAnimationFrame(id)},[]);
  return on;
}
function useCount(to,ms=1000){
  const [v,setV]=useState(()=>reduced()?to:0);
  useEffect(()=>{
    if(reduced()){setV(to);return}
    let id,t0;
    const f=t=>{t0??=t;const p=Math.min(1,(t-t0)/ms);setV(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)id=requestAnimationFrame(f)};
    id=requestAnimationFrame(f);return()=>cancelAnimationFrame(id);
  },[to,ms]);
  return v;
}

const BARS=[['mass','Atom kütlesi'],['rho','Yoğunluk'],['mp','Erime noktası'],['en','Elektronegatiflik']];
const T0=1200;
const uStr=u=>u==='K'?'K':'°'+u;

function Locked({onUpgrade}){
  return <section className="plus plus--locked" aria-label="Plus özelliği">
    <div className="plus__ghost" aria-hidden="true"><i/><i/><i/><i/><i/></div>
    <div className="plus__cta">
      <Icon n="lock" s={22}/><h3>Zengin element bilgisi</h3>
      <p>Keşfeden kişi, ismin kökeni, kullanım alanları, animasyonlu element karnesi ve keşif zaman çizelgesi Plus ile açılır.</p>
      <button type="button" className="btn btn--primary" onClick={onUpgrade}><Icon n="star" s={15}/>Planları gör</button>
    </div>
  </section>;
}

function Full({e,unit}){
  const inf=infoOf(e.z),on=useIn(),now=new Date().getFullYear();
  const ancient=e.year===0,age=useCount(ancient?0:now-e.year);
  const pos=ancient?0:Math.max(0,Math.min(100,((e.year-T0)/(now-T0))*100));
  const outer=e.shells[e.shells.length-1],outerN=useCount(outer,700);
  const rng=e.mp!=null&&e.bp!=null&&e.bp>e.mp?e.bp-e.mp:null;
  const rngStr=rng==null?null:`${fmtNum(Math.round((unit==='F'?rng*9/5:rng)*10)/10,1)} ${uStr(unit)}`;
  const uses=inf.use?inf.use.split(',').map(s=>s.trim()).filter(Boolean).map(s=>s.charAt(0).toLocaleUpperCase('tr')+s.slice(1)):[];
  return <section className="plus" style={{'--c':CAT_BY[e.cat].color}} aria-label="Zengin element bilgisi">
    <div className="plus__hd"><span className="plusbadge"><Icon n="star" s={12}/>Plus</span><h3>Öne çıkan ayrıntılar</h3></div>
    <blockquote className="fact"><span aria-hidden="true">“</span>{inf.fact}</blockquote>

    <dl className="plus__rows">
      <div><dt>Keşfeden</dt><dd>{inf.who}</dd></div>
      <div><dt>İsmin kökeni</dt><dd>{inf.origin}</dd></div>
      <div><dt>Dış kabuk elektronu</dt><dd className="num">{outerN}</dd></div>
      {rngStr&&<div><dt>Sıvı kalma aralığı</dt><dd>{rngStr}</dd></div>}
    </dl>

    <div className="tl" aria-label={ancient?'Antik çağlardan beri bilinir':`${e.year} yılında keşfedildi`}>
      <div className="tl__top"><b>Keşif zaman çizelgesi</b><span>{ancient?'Antik çağlardan beri bilinir':<><em className="num">{age}</em> yıl önce · {e.year}</>}</span></div>
      <div className="tl__line"><i className="tl__fill" style={{width:on?`${pos}%`:0}}/><i className="tl__pin" style={{left:on?`${pos}%`:0}}/></div>
      <div className="tl__ticks"><span>Antik</span><span>1200</span><span>1600</span><span>2000</span></div>
    </div>

    {uses.length>0?<div className="uses"><h4>Kullanım alanları</h4><ul>{uses.map(u=><li key={u}>{u}</li>)}</ul></div>
      :<div className="uses"><h4>Kullanım alanları</h4><p className="plus__mute">Yalnızca temel araştırmalarda üretilir veya incelenir.</p></div>}

    <div className="karne">
      <h4>Element karnesi</h4>
      {BARS.map(([k,label],i)=>{const p=pctOf(e,k);return <div className="kbar" key={k}>
        <span>{label}</span>
        <div className="kbar__t"><i style={{width:on&&p!=null?`${Math.max(p,3)}%`:0,transitionDelay:`${i*90}ms`}}/></div>
        <b>{p==null?'—':`%${p}`}</b>
      </div>})}
      <p className="plus__mute">Değerler, bu özelliği bilinen elementlerin yüzde kaçından daha yüksek olduğunu gösterir.</p>
    </div>
  </section>;
}

export default function PlusInfo({e,plan,unit,onUpgrade}){
  return has(plan,'plus')?<Full e={e} unit={unit}/>:<Locked onUpgrade={onUpgrade}/>;
}
