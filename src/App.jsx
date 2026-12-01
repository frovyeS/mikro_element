import {useEffect,useMemo,useRef,useState} from 'react';
import {Icon,Logo} from './icons.jsx';
import Bohr from './Bohr.jsx';
import Gallery from './Gallery.jsx';
import PlusInfo from './PlusInfo.jsx';
import History from './History.jsx';
import Lab from './Lab.jsx';
import PlanModal from './Plans.jsx';
import {PLAN_KEYS,PLANS,has,limitFor} from './plans.js';
import {infoOf} from './info.js';
import {ELEMENTS,BY_Z,CATS,BLOCKS,STATES,CAT_BY,STATE_BY,METRICS,SHELL,fold,fmtNum,tempStr,massStr,densStr,enStr,yearStr,cfgText} from './data.js';

const STORE='mikro-element:v2';
const HEAD={
  table:['Periyodik tablo','118 element. Seç, filtrele, renklendir ve karşılaştır.'],
  list:['Periyodik tablo','118 element. Seç, filtrele, renklendir ve karşılaştır.'],
  compare:['Karşılaştırma','Seçtiğin elementleri özellik özellik karşılaştır.'],
  history:['Tarihçe','Periyodik sistemin yolculuğu: kim yaptı, neyi çözdü, bugüne göre neleri eksikti.'],
  lab:['Laboratuvar','Elementlerden bileşiğe: güvenli ve yönlendirmeli sanal laboratuvar.'],
};
const loadState=()=>{try{return JSON.parse(localStorage.getItem(STORE))||{}}catch{return{}}};
const FIELD={category:'cat',block:'block',state:'state'};
const LEGEND={category:CATS,block:BLOCKS,state:STATES};
const COLOR_BY={category:CAT_BY,block:Object.fromEntries(BLOCKS.map(b=>[b.key,b])),state:STATE_BY};
const MODES=[['category','Kategori'],['block','Elektron bloğu'],['state','Fiziksel hâl (20 °C)'],['en','Elektronegatiflik'],['mass','Atom kütlesi'],['mp','Erime noktası'],['rho','Yoğunluk']];
const SORTS={z:['Atom numarası',e=>e.z],name:['İsim (A–Z)',e=>e.name],mass:['Atom kütlesi',e=>e.mass],en:['Elektronegatiflik',e=>e.en],mp:['Erime noktası',e=>e.mp],rho:['Yoğunluk',e=>e.rho]};

const passQ=(e,q)=>!q||e.key.includes(q)||e.sf===q||String(e.z)===q||(q.length>2&&e.ck.includes(q));
const bpStr=(e,u)=>e.z===33?`${tempStr(e.bp,u)} (süblimleşir)`:tempStr(e.bp,u);
const metricStr=(k,e,u)=>k==='en'?enStr(e):k==='mp'?tempStr(e.mp,u):k==='rho'?densStr(e):massStr(e);
const rampStr=(k,v,u)=>k==='en'?fmtNum(v,2):k==='mp'?tempStr(v,u):k==='rho'?`${fmtNum(v,4)} g/cm³`:`${fmtNum(v,0)} u`;

function useMedia(q){
  const get=()=>typeof matchMedia!=='undefined'&&matchMedia(q).matches;
  const [m,setM]=useState(get);
  useEffect(()=>{const mq=matchMedia(q),f=()=>setM(mq.matches);f();mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f)},[q]);
  return m;
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch{
    try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch{return false}
  }
}

function Cfg({e,full}){
  const c=e.cfg,list=full?c.full:c.tokens;
  return <span className="cfg">{!full&&c.core&&<>[{c.core}] </>}{list.map(t=><span key={t.o}>{t.o}<sup>{t.k}</sup> </span>)}</span>;
}

function Seg({value,onChange,options,label,block}){
  return <div role="radiogroup" aria-label={label} className={`seg${block?' seg--block':''}`}>
    {options.map(([v,t,ic])=><button key={v} type="button" role="radio" aria-checked={value===v} onClick={()=>onChange(v)}>{ic&&<Icon n={ic} s={16}/>}{t}</button>)}
  </div>;
}

function ViewSwitch({view,setView,count,variant,plan}){
  const items=[['table','Tablo','grid'],['list','Liste','list'],['compare','Karşılaştır','compare'],['history','Tarihçe','history'],['lab','Lab','flask']];
  return <nav className={variant==='tab'?'tabbar':'seg seg--top'} aria-label="Görünüm">
    {items.map(([v,t,ic])=><button key={v} type="button" aria-current={view===v?'page':undefined} onClick={()=>setView(v)}>
      <Icon n={ic} s={variant==='tab'?22:16}/><span>{t}</span>{v==='compare'&&count>0&&<b className="badge">{count}</b>}{v==='lab'&&!has(plan,'premium')&&<i className="lockdot"><Icon n="lock" s={11}/></i>}
    </button>)}
  </nav>;
}

function Settings({theme,setTheme,unit,setUnit,dense,setDense}){
  return <div className="pop" role="dialog" aria-label="Ayarlar">
    <div className="pop__row"><span>Görünüm</span><Seg block label="Tema" value={theme} onChange={setTheme} options={[['system','Sistem','monitor'],['light','Açık','sun'],['dark','Koyu','moon']]}/></div>
    <div className="pop__row"><span>Sıcaklık birimi</span><Seg block label="Sıcaklık birimi" value={unit} onChange={setUnit} options={[['C','°C'],['K','K'],['F','°F']]}/></div>
    <div className="pop__row"><span>Tablo yoğunluğu</span><Seg block label="Tablo yoğunluğu" value={dense?'1':'0'} onChange={v=>setDense(v==='1')} options={[['0','Rahat'],['1','Kompakt']]}/></div>
    <p className="pop__note">Ayarlar yalnızca bu cihazda saklanır.</p>
  </div>;
}

function Group({title,rows}){
  return <section className="grp"><h3>{title}</h3><dl>{rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>;
}

function Detail({e,unit,inCmp,onToggle,onStep,onClose,plan,onUpgrade}){
  const cat=CAT_BY[e.cat];
  return <div className="detail" style={{'--c':cat.color}}>
    <div className="sheet__grab" aria-hidden="true"><span/></div>
    <div className="detail__top">
      <div className="stepper">
        <button className="btn btn--icon" aria-label="Önceki element" disabled={e.z===1} onClick={()=>onStep(-1)}><Icon n="left"/></button>
        <button className="btn btn--icon" aria-label="Sonraki element" disabled={e.z===118} onClick={()=>onStep(1)}><Icon n="right"/></button>
      </div>
      <button className="btn btn--icon sheet__close" aria-label="Ayrıntıyı kapat" onClick={onClose}><Icon n="x"/></button>
    </div>
    <div className="hero">
      <div className="tile tile--xl"><small>{e.z}</small><b>{e.sym}</b></div>
      <div className="hero__t"><h2>{e.name}</h2><span className="chip"><i/>{cat.label}</span></div>
    </div>
    <button className={`btn btn--block ${inCmp?'btn--on':'btn--primary'}`} aria-pressed={inCmp} onClick={onToggle}>
      <Icon n={inCmp?'check':'plus'} s={17}/>{inCmp?'Karşılaştırmada':'Karşılaştırmaya ekle'}
    </button>
    <Gallery key={e.z} e={e} plan={plan} onUpgrade={onUpgrade}/>
    <figure className="atom" data-plus={has(plan,'plus')||undefined}>
      <Bohr e={e}/>
      <ul className="shells" aria-label="Kabuklardaki elektron sayısı">{e.shells.map((n,i)=><li key={i}><span>{SHELL[i]}</span>{n}</li>)}</ul>
    </figure>
    <Group title="Genel" rows={[
      ['Atom numarası',e.z],['Atom kütlesi',massStr(e)],['Kategori',cat.label],
      ['Grup',e.g??'—'],['Periyot',e.p],['Blok',`${e.block} bloğu`],['Keşif',yearStr(e)],
    ]}/>
    <Group title="Fiziksel özellikler" rows={[
      ['Hâl (20 °C)',STATE_BY[e.state].label],['Erime noktası',tempStr(e.mp,unit)],['Kaynama noktası',bpStr(e,unit)],['Yoğunluk',densStr(e)],
    ]}/>
    <Group title="Elektronik yapı" rows={[
      ['Elektronegatiflik',enStr(e)],['Dizilim',<Cfg key="c" e={e}/>],['Tam dizilim',<Cfg key="f" e={e} full/>],
    ]}/>
    <PlusInfo key={'p'+e.z} e={e} plan={plan} unit={unit} onUpgrade={onUpgrade}/>
    <p className="note">{e.rad?'Kararlı izotopu olmayan elementlerde kütle, en uzun ömürlü izotopun kütle numarasıdır ve köşeli parantezle gösterilir. ':''}{e.z>=104?'Bu element için dizilim ve özellikler büyük ölçüde teoriktir. ':''}Veriler standart referans tablolarından derlenmiştir; kritik kullanımlarda IUPAC veya NIST değerlerini esas alın.</p>
  </div>;
}

function AddBox({exclude,onAdd}){
  const [v,setV]=useState('');
  const q=fold(v.trim());
  const hits=useMemo(()=>q?ELEMENTS.filter(e=>!exclude.includes(e.z)&&passQ(e,q)).slice(0,6):[],[q,exclude]);
  return <div className="add">
    <label className="search"><Icon n="plus" s={17}/><input value={v} onChange={x=>setV(x.target.value)} placeholder="Element ekle" aria-label="Karşılaştırmaya element ekle" autoComplete="off"/></label>
    {hits.length>0&&<ul className="add__list">{hits.map(e=><li key={e.z}><button onClick={()=>{onAdd(e.z);setV('')}}><span className="tile" style={{'--c':CAT_BY[e.cat].color}}>{e.sym}</span>{e.name}<small>{e.z}</small></button></li>)}</ul>}
  </div>;
}

function Compare({list,unit,onRemove,onClear,onCsv,onCopy,onAdd,onOpen,goTable,max,plus,onUpgrade}){
  const ids=list.map(e=>e.z);
  const bar=(e,get)=>{
    const vs=list.map(get).filter(v=>v!=null);if(get(e)==null||!vs.length)return null;
    const lo=Math.min(...vs),hi=Math.max(...vs);
    return hi===lo?60:8+((get(e)-lo)/(hi-lo))*92;
  };
  const rows=[
    ['Kategori',e=>CAT_BY[e.cat].label],['Grup',e=>e.g??'—'],['Periyot',e=>e.p],['Blok',e=>`${e.block} bloğu`],['Hâl (20 °C)',e=>STATE_BY[e.state].label],['Keşif',yearStr],
    ['Atom kütlesi',massStr,e=>e.mass],['Elektronegatiflik',enStr,e=>e.en],['Erime noktası',e=>tempStr(e.mp,unit),e=>e.mp],['Kaynama noktası',e=>bpStr(e,unit),e=>e.bp],['Yoğunluk',densStr,e=>e.rho],
    ['Elektron dizilimi',e=><Cfg e={e}/>],
    ...(plus?[['Keşfeden',e=>infoOf(e.z).who],['Dış kabuk elektronu',e=>e.shells[e.shells.length-1]]]:[]),
  ];
  if(!list.length)return <div className="card empty">
    <Icon n="compare" s={34}/><h2>Karşılaştırma boş</h2>
    <p>En fazla {max} element ekleyip özelliklerini yan yana görebilirsin.</p>
    <AddBox exclude={ids} onAdd={onAdd}/>
    <button className="btn btn--primary" onClick={goTable}><Icon n="grid" s={17}/>Tabloya git</button>
  </div>;
  return <div className="card cmpcard">
    <div className="cmpbar">
      <div><h2>Seçilen elementler</h2><p>{list.length} / {max} element</p></div>
      <div className="cmpbar__act">
        <button className="btn" onClick={onCopy}><Icon n="copy" s={16}/>Kopyala</button>
        <button className="btn" onClick={onCsv}><Icon n="download" s={16}/>CSV indir</button>
        <button className="btn" onClick={onClear}><Icon n="trash" s={16}/>Temizle</button>
      </div>
    </div>
    {!plus&&<p className="upsell"><Icon n="star" s={15}/>Plus ile 15 elemente kadar karşılaştırabilirsin. <button type="button" className="link" onClick={onUpgrade}>Planları gör</button></p>}
    {list.length<max&&<AddBox exclude={ids} onAdd={onAdd}/>}
    <div className="cmpscroll"><table className="cmp">
      <thead><tr><td/>{list.map(e=><th key={e.z} scope="col" style={{'--c':CAT_BY[e.cat].color}}>
        <button className="cmp__head" onClick={()=>onOpen(e.z)} aria-label={`${e.name} ayrıntısını aç`}><span className="tile tile--lg">{e.sym}</span><b>{e.name}</b><small>{e.z}</small></button>
        <button className="cmp__rm btn btn--icon" aria-label={`${e.name} elementini çıkar`} onClick={()=>onRemove(e.z)}><Icon n="x" s={15}/></button>
      </th>)}</tr></thead>
      <tbody>{rows.map(([label,get,num])=><tr key={label}><th scope="row">{label}</th>{list.map(e=>{
        const b=num?bar(e,num):null;
        return <td key={e.z} style={{'--c':CAT_BY[e.cat].color}}>{get(e)}{b!=null&&<i className="meter"><i style={{width:`${b}%`}}/></i>}</td>;
      })}</tr>)}</tbody>
    </table></div>
  </div>;
}

export default function App(){
  const saved=useRef(loadState()).current;
  const [theme,setTheme]=useState(['light','dark'].includes(saved.theme)?saved.theme:'system');
  const [unit,setUnit]=useState(['C','K','F'].includes(saved.unit)?saved.unit:'C');
  const [dense,setDense]=useState(!!saved.dense);
  const [mode,setModeRaw]=useState(MODES.some(m=>m[0]===saved.mode)?saved.mode:'category');
  const [plan,setPlanRaw]=useState(PLAN_KEYS.includes(saved.plan)?saved.plan:'free');
  const [plansOpen,setPlansOpen]=useState(false);
  const [compare,setCompare]=useState(Array.isArray(saved.compare)?saved.compare.filter(z=>BY_Z[z]).slice(0,limitFor(PLAN_KEYS.includes(saved.plan)?saved.plan:'free')):[]);
  const [sel,setSel]=useState(BY_Z[saved.sel]?saved.sel:6);
  const [view,setViewRaw]=useState('table');
  const [query,setQuery]=useState('');
  const [filters,setFilters]=useState([]);
  const [sort,setSort]=useState({k:'z',dir:1});
  const [sheet,setSheet]=useState(false);
  const [settings,setSettings]=useState(false);
  const [toast,setToast]=useState(null);
  const wide=useMedia('(min-width:1100px)');
  const refs=useRef({}),focusNext=useRef(false),searchRef=useRef(null),barRef=useRef(null);

  useEffect(()=>{try{localStorage.setItem(STORE,JSON.stringify({theme,unit,dense,mode,compare,sel,plan}))}catch{}},[theme,unit,dense,mode,compare,sel,plan]);
  useEffect(()=>{
    const root=document.documentElement;
    if(theme==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',theme);
    document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{
      if(!m.dataset.orig)m.dataset.orig=m.content;
      m.content=theme==='system'?m.dataset.orig:theme==='dark'?'#0a0a0c':'#f5f5f7';
    });
  },[theme]);
  useEffect(()=>{if(wide)setSheet(false)},[wide]);
  useEffect(()=>{document.documentElement.classList.toggle('lock',(sheet&&!wide)||plansOpen);return()=>document.documentElement.classList.remove('lock')},[sheet,wide,plansOpen]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(null),2400);return()=>clearTimeout(t)},[toast]);
  useEffect(()=>{if(focusNext.current){focusNext.current=false;refs.current[sel]?.focus()}},[sel]);
  useEffect(()=>{
    if(!settings)return;
    const f=ev=>{if(barRef.current&&!barRef.current.contains(ev.target))setSettings(false)};
    document.addEventListener('pointerdown',f);return()=>document.removeEventListener('pointerdown',f);
  },[settings]);
  useEffect(()=>{
    const f=ev=>{
      const t=ev.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT');
      if(ev.key==='/'&&!typing&&!ev.metaKey&&!ev.ctrlKey){ev.preventDefault();searchRef.current?.focus()}
      if(ev.key==='Escape'){if(plansOpen)setPlansOpen(false);else if(settings)setSettings(false);else if(sheet)setSheet(false)}
    };
    window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f);
  },[settings,sheet,plansOpen]);

  const flash=m=>setToast({m,id:Date.now()});
  const setMode=m=>{setModeRaw(m);setFilters([])};
  const setView=v=>{setViewRaw(v);if(v!=='table'&&v!=='list')setSheet(false);window.scrollTo({top:0})};
  const maxCmp=limitFor(plan),isPlus=has(plan,'plus');
  const openPlans=()=>{setSettings(false);setPlansOpen(true)};
  useEffect(()=>{const open=()=>openPlans();window.addEventListener('forevye-id:open-local-plans',open);return()=>window.removeEventListener('forevye-id:open-local-plans',open)},[]);
  const setPlan=p=>{
    setPlanRaw(p);setPlansOpen(false);
    setCompare(c=>c.slice(0,limitFor(p)));
    flash(`${PLANS.find(x=>x.key===p).name} planı seçildi.`);
  };
  const openFromHistory=z=>{setSel(z);setViewRaw('table');if(!wide)setSheet(true);window.scrollTo({top:0})};
  const pick=(z,open=true,focus=false)=>{setSel(z);if(focus)focusNext.current=true;if(open&&!wide)setSheet(true)};
  const toggleCmp=z=>{
    if(compare.includes(z)){setCompare(compare.filter(x=>x!==z));return}
    if(compare.length>=maxCmp){flash(isPlus?`En fazla ${maxCmp} element karşılaştırılabilir.`:`Ücretsiz planda en fazla ${maxCmp} element karşılaştırılır. Plus ile 15’e çıkar.`);return}
    setCompare([...compare,z]);flash(`${BY_Z[z].name} karşılaştırmaya eklendi.`);
  };

  const q=fold(query.trim());
  const list=useMemo(()=>ELEMENTS.filter(e=>passQ(e,q)&&(!FIELD[mode]||!filters.length||filters.includes(e[FIELD[mode]]))),[q,filters,mode]);
  const vis=useMemo(()=>new Set(list.map(e=>e.z)),[list]);
  const cur=BY_Z[sel];
  const cmpList=compare.map(z=>BY_Z[z]);

  const scale=useMemo(()=>{
    const m=METRICS[mode];if(!m)return null;
    const f=m.log?Math.log10:v=>v,vs=ELEMENTS.map(m.get).filter(v=>v!=null).map(f);
    return{m,f,lo:Math.min(...vs),hi:Math.max(...vs)};
  },[mode]);
  const paint=e=>{
    if(!scale)return{c:COLOR_BY[mode][e[FIELD[mode]]].color};
    const v=scale.m.get(e);
    if(v==null)return{c:'var(--ink-3)',t:8,none:true};
    const t=Math.round(10+((scale.f(v)-scale.lo)/(scale.hi-scale.lo||1))*78);
    return{c:scale.m.hue,t,hi:t>56};
  };

  const posMap=useMemo(()=>{const m={};ELEMENTS.forEach(e=>{m[e.r+','+e.c]=e.z});return m},[]);
  const onGridKey=ev=>{
    const d={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[ev.key];
    if(!d)return;ev.preventDefault();
    let r=cur.r,c=cur.c;
    for(let i=0;i<12;i++){
      r+=d[0];c+=d[1];
      if(r<1||r>10||c<1||c>18)return;
      const z=posMap[r+','+c];if(z){pick(z,false,true);return}
    }
  };

  const sorted=useMemo(()=>{
    const [,get]=SORTS[sort.k];
    return[...list].sort((a,b)=>{
      const x=get(a),y=get(b);
      if(x==null&&y==null)return a.z-b.z;if(x==null)return 1;if(y==null)return-1;
      return(typeof x==='string'?x.localeCompare(y,'tr'):x-y)*sort.dir;
    });
  },[list,sort]);

  const num=v=>v==null?'':String(v).replace('.',',');
  const COLS=[['Atom numarası',e=>e.z],['Sembol',e=>e.sym],['Element',e=>e.name],['Grup',e=>e.g??''],['Periyot',e=>e.p],['Blok',e=>e.block],['Kategori',e=>CAT_BY[e.cat].label],['Atom kütlesi (u)',e=>num(e.mass)],['Hâl (20 °C)',e=>STATE_BY[e.state].label],['Erime noktası (°C)',e=>num(e.mp)],['Kaynama noktası (°C)',e=>num(e.bp)],['Yoğunluk',e=>num(e.dens)],['Yoğunluk birimi',e=>e.dens==null?'':e.state==='g'?'g/L':'g/cm³'],['Elektronegatiflik (Pauling)',e=>num(e.en)],['Keşif',e=>e.year||'Antik çağlar'],['Elektron dizilimi',e=>cfgText(e)],...(isPlus?[['Keşfeden',e=>infoOf(e.z).who],['İsmin kökeni',e=>infoOf(e.z).origin]]:[])];
  const exportCsv=()=>{
    const qt=s=>`"${String(s).replace(/"/g,'""')}"`;
    const csv=[COLS.map(c=>qt(c[0])).join(';'),...cmpList.map(e=>COLS.map(c=>qt(c[1](e))).join(';'))].join('\r\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    a.download='mikro-element-karsilastirma.csv';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    flash('CSV dosyası indirildi.');
  };
  const copyCmp=async()=>{
    const t=[COLS.map(c=>c[0]).join('\t'),...cmpList.map(e=>COLS.map(c=>c[1](e)).join('\t'))].join('\n');
    flash(await copyText(t)?'Tablo panoya kopyalandı.':'Kopyalanamadı. Tarayıcı izni gerekebilir.');
  };

  const showAside=view==='table'||view==='list';
  const legend=LEGEND[mode];
  const toggleFilter=k=>setFilters(f=>f.includes(k)?f.filter(x=>x!==k):[...f,k]);
  const onSearchKey=ev=>{
    if(ev.key==='Escape'){setQuery('');ev.currentTarget.blur()}
    if(ev.key==='Enter'&&q&&list.length){pick(list[0].z,true);setViewRaw(v=>v==='list'?v:'table')}
  };

  return <div className="app" data-dense={dense||undefined}>
    <header className="bar"><div className="bar__in">
      <div className="brand"><Logo/><div className="brand__t"><b>Mikro Element</b><span>Periyodik tablo</span></div></div>
      <ViewSwitch view={view} setView={setView} count={compare.length} plan={plan}/>
      <div className="bar__r" ref={barRef}>
        <button type="button" className="planbtn" data-plan={plan} aria-haspopup="dialog" aria-label={`Plan: ${PLANS.find(x=>x.key===plan).name}. Planları aç`} onClick={openPlans}><Icon n="star" s={15}/><span>{PLANS.find(x=>x.key===plan).name}</span></button>
        <button className="btn btn--icon" aria-label="Ayarlar" aria-expanded={settings} aria-haspopup="dialog" onClick={()=>setSettings(s=>!s)}><Icon n="sliders"/></button>
        {settings&&<Settings {...{theme,setTheme,unit,setUnit,dense,setDense}}/>}
      </div>
    </div></header>

    <main className="page">
      <section className="head">
        <div><h1>{HEAD[view][0]}</h1><p>{HEAD[view][1]}</p></div>
        {(view==='table'||view==='list')&&<div className="controls">
          <label className="search"><Icon n="search" s={17}/>
            <input ref={searchRef} type="search" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={onSearchKey} placeholder="Ad, sembol veya atom numarası" aria-label="Element ara" autoComplete="off" autoCapitalize="off" spellCheck="false"/>
            {query?<button type="button" className="search__x" aria-label="Aramayı temizle" onClick={()=>{setQuery('');searchRef.current?.focus()}}><Icon n="x" s={15}/></button>:<kbd aria-hidden="true">/</kbd>}
          </label>
          {view==='table'&&<label className="select"><span>Renklendirme</span>
            <select value={mode} onChange={e=>setMode(e.target.value)} aria-label="Renklendirme">{MODES.map(([k,t])=><option key={k} value={k}>{t}</option>)}</select>
            <Icon n="down" s={15}/>
          </label>}
        </div>}
      </section>

      <div className={`work${showAside?'':' work--solo'}`}>
        <div className="work__main">
          {view==='table'&&<>
            <div className="card tableCard"><div className="scroll"><div className="ptable" role="group" aria-label="Periyodik tablo, ok tuşlarıyla gezinilir" onKeyDown={onGridKey}>
              {Array.from({length:18},(_,i)=><span key={i} className="ax" style={{gridRow:1,gridColumn:i+2}}>{i+1}</span>)}
              {[1,2,3,4,5,6,7].map(p=><span key={p} className="ax" style={{gridRow:p+1,gridColumn:1}}>{p}</span>)}
              <span className="gapRow"/>
              <span className="ph" aria-hidden="true" style={{gridRow:7,gridColumn:4,'--c':CAT_BY.lan.color}}>57–71</span>
              <span className="ph" aria-hidden="true" style={{gridRow:8,gridColumn:4,'--c':CAT_BY.act.color}}>89–103</span>
              {ELEMENTS.map(e=>{
                const p=paint(e);
                return <button key={e.z} type="button" ref={n=>{if(n)refs.current[e.z]=n}} className="cell"
                  style={{gridRow:e.r+1,gridColumn:e.c+1,'--c':p.c,'--t':p.t}}
                  data-hi={p.hi||undefined} data-none={p.none||undefined} data-sel={e.z===sel||undefined} data-dim={!vis.has(e.z)||undefined}
                  tabIndex={e.z===sel?0:-1} aria-pressed={e.z===sel}
                  aria-label={`${e.name}, ${e.sym}, atom numarası ${e.z}, ${CAT_BY[e.cat].label}${compare.includes(e.z)?', karşılaştırmada':''}`}
                  onClick={()=>pick(e.z)} onDoubleClick={()=>toggleCmp(e.z)}>
                  <span className="n">{e.z}</span><span className="s">{e.sym}</span><span className="nm">{e.name}</span>
                  {compare.includes(e.z)&&<i className="cell__mk"/>}
                </button>;
              })}
            </div></div></div>
            <div className="legend">
              {scale?<div className="ramp" style={{'--c':scale.m.hue}}>
                <span>{rampStr(mode,scale.m.log?Math.pow(10,scale.lo):scale.lo,unit)}</span><i className="ramp__bar"/><span>{rampStr(mode,scale.m.log?Math.pow(10,scale.hi):scale.hi,unit)}</span>
                <span className="ramp__none"><i/>Veri yok</span>
              </div>:<>
                {legend.map(it=><button key={it.key} type="button" className="pill" style={{'--c':it.color}} aria-pressed={filters.includes(it.key)} onClick={()=>toggleFilter(it.key)}><i/>{it.label}</button>)}
                {filters.length>0&&<button type="button" className="link" onClick={()=>setFilters([])}>Filtreyi temizle</button>}
              </>}
            </div>
            <p className="hint" role="status">{q||filters.length?`${list.length} element eşleşti.`:<>Bir elemente dokun veya tıkla. Çift tıklama karşılaştırmaya ekler.<span className="only-m"> Tabloyu yana kaydırabilirsin.</span></>}</p>
          </>}

          {view==='list'&&<div className="card listcard">
            <div className="listbar">
              <label className="select select--sm"><span>Sırala</span>
                <select value={sort.k} onChange={e=>setSort({...sort,k:e.target.value})} aria-label="Sıralama ölçütü">{Object.entries(SORTS).map(([k,[t]])=><option key={k} value={k}>{t}</option>)}</select><Icon n="down" s={15}/>
              </label>
              <button className="btn btn--icon" aria-label={sort.dir===1?'Artan sıralama, azalana çevir':'Azalan sıralama, artana çevir'} onClick={()=>setSort({...sort,dir:-sort.dir})}><Icon n="sort"/></button>
              <span className="listbar__n" role="status">{list.length} element</span>
            </div>
            {sorted.length===0?<p className="none">Eşleşen element yok. Aramayı değiştir.</p>:<div className="list">{sorted.map(e=><button key={e.z} type="button" className="row" aria-current={e.z===sel||undefined} style={{'--c':CAT_BY[e.cat].color}} onClick={()=>pick(e.z)}>
              <span className="row__z">{e.z}</span>
              <span className="tile">{e.sym}</span>
              <span className="row__t"><b>{e.name}</b><small>{CAT_BY[e.cat].label}</small></span>
              <span className="row__v">{metricStr(sort.k==='z'||sort.k==='name'?'mass':sort.k,e,unit)}</span>
            </button>)}</div>}
          </div>}

          {view==='compare'&&<Compare list={cmpList} unit={unit} onRemove={z=>setCompare(compare.filter(x=>x!==z))} onClear={()=>setCompare([])} onCsv={exportCsv} onCopy={copyCmp}
            onAdd={toggleCmp} onOpen={z=>{setSel(z);setViewRaw('table');if(!wide)setSheet(true)}} goTable={()=>setView('table')} max={maxCmp} plus={isPlus} onUpgrade={openPlans}/>}

          {view==='history'&&<History onOpen={openFromHistory} goTable={()=>setView('table')}/>}
          {view==='lab'&&<Lab plan={plan} onUpgrade={openPlans}/>}
        </div>

        {showAside&&<>
          {!wide&&sheet&&<div className="scrim" onClick={()=>setSheet(false)}/>}
          <aside className="aside" data-open={sheet||undefined} aria-label="Element ayrıntısı">
            <Detail e={cur} unit={unit} inCmp={compare.includes(cur.z)} onToggle={()=>toggleCmp(cur.z)} onStep={d=>pick(Math.min(118,Math.max(1,sel+d)),false)} onClose={()=>setSheet(false)} plan={plan} onUpgrade={openPlans}/>
          </aside>
        </>}
      </div>
      <footer className="foot">Eğitim ve keşif amaçlı bir referanstır. Sıcaklıklar 1 atmosfer basınçta verilmiştir.</footer>
    </main>

    <ViewSwitch variant="tab" view={view} setView={setView} count={compare.length} plan={plan}/>
    {plansOpen&&<PlanModal plan={plan} onPick={setPlan} onClose={()=>setPlansOpen(false)}/>}
    {toast&&<div key={toast.id} className="toast" role="status">{toast.m}</div>}
  </div>;
}
