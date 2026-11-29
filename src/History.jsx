// Tarihçe: tarihî periyodik sistemler (ücretsiz)
import {useMemo,useState} from 'react';
import {Icon} from './icons.jsx';
import {ELEMENTS,BY_Z,CAT_BY,BLOCK_BY} from './data.js';
import {SYSTEMS} from './history.js';

const BY_SYM=Object.fromEntries(ELEMENTS.map(e=>[e.sym,e]));
const fn=(v,d=1)=>v.toLocaleString('tr-TR',{maximumFractionDigits:d});

function Chip({sym,label,open,predicted,alias}){
  const e=BY_SYM[alias?.[sym]||sym];
  if(!e)return <span className="hchip hchip--x" title="Bugün tek bir element olarak kabul edilmez"><b>{sym}</b></span>;
  return <button type="button" className="hchip" data-pred={predicted||undefined} style={{'--c':CAT_BY[e.cat].color}} onClick={()=>open(e.z)} title={predicted?`${e.name}: Mendeleyev’in boş bıraktığı yer; sonradan keşfedildi`:`${e.name} ayrıntısını aç`}>
    <b>{e.sym}</b>{label&&<small>{label}</small>}
  </button>;
}

function Groups({s,open}){
  return <div className="hgroups">{s.groups.map(g=><div key={g.t} className="hgroup"><h4>{g.t}</h4>
    <div className="hchips">{g.items.map(([l,sym])=>sym
      ?<Chip key={l} sym={sym} label={l} open={open}/>
      :<span key={l} className="hchip hchip--x" title="Bugün element değil"><small>{l}</small></span>)}</div></div>)}
    <p className="hnote"><span className="hchip hchip--x"><small>Kesikli</small></span> bugün element sayılmayan maddeler. Bir elemente dokunarak ayrıntısını açabilirsin.</p>
  </div>;
}

function Triads({s,open}){
  return <div className="htriads">{s.triads.map(t=>{
    const [a,b,c]=t.map(z=>BY_Z[z]),mean=(a.mass+c.mass)/2;
    return <div className="htriad" key={t.join('-')}>
      <div className="hchips">{[a,b,c].map(e=><Chip key={e.z} sym={e.sym} label={`${fn(e.mass,1)} u`} open={open}/>)}</div>
      <p>Ortadaki ({b.name}) <b>{fn(b.mass,1)} u</b>; diğer ikisinin ortalaması <b>{fn(mean,1)} u</b>.</p>
    </div>;
  })}</div>;
}

function Helix(){
  const R=64,cx=160,pts=[];
  for(let t=0;t<=9.01;t+=.05)pts.push([cx+R*Math.sin(2*Math.PI*t),12+t*19]);
  const marks=[[8,'O'],[16,'S'],[34,'Se'],[52,'Te']].map(([,s])=>BY_SYM[s]);
  return <div className="hhelix">
    <svg viewBox="0 0 320 196" role="img" aria-label="Atom kütlesine göre sarılan tellürik vida: O, S, Se ve Te aynı dikey çizgide">
      <line x1="96" y1="6" x2="96" y2="190" className="hx"/><line x1="224" y1="6" x2="224" y2="190" className="hx"/>
      <polyline points={pts.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')} className="hspiral"/>
      <line x1={cx} y1="6" x2={cx} y2="190" className="hx hx--m"/>
      {marks.map(e=>{const t=e.mass/16,x=cx+R*Math.sin(2*Math.PI*t),y=12+t*19;return <g key={e.z}><circle cx={x} cy={y} r="9" className="hdot"/><text x={x} y={y+3.6} textAnchor="middle" className="hsym">{e.sym}</text><text x={x+16} y={y+3.6} className="hmass">{fn(e.mass,1)}</text></g>})}
    </svg>
    <p className="hnote">Her tam dönüş 16 kütle birimi. Oksijen, kükürt, selenyum ve tellür (kütleleri yaklaşık 16, 32, 80 ve 128) aynı dikey çizgiye düşer; dördü de aynı gruptadır.</p>
  </div>;
}

function Grid({s,open}){
  const hdr=s.cols;
  return <div className="hgridwrap"><div className="hscroll"><table className="hgrid">
    {hdr&&<thead><tr><th/>{hdr.map(c=><th key={c} scope="col">Grup {c}</th>)}</tr></thead>}
    <tbody>{s.rows.map((r,i)=><tr key={i}>{s.rowLabels?<th scope="row">{s.rowLabels[i]}</th>:<th scope="row" className="hgrid__n">{i+1}</th>}
      {r.map((cell,j)=><td key={j}>{cell?cell.split(' ').map(g=>g.split('/').map(tok=>{
        const pred=tok.endsWith('?'),sym=pred?tok.slice(0,-1):tok;
        return <Chip key={tok} sym={sym} predicted={pred} alias={s.alias} open={open}/>;
      })).map((grp,k)=><span key={k} className="hpair">{grp}</span>):null}</td>)}
    </tr>)}</tbody>
  </table></div>{s.gridNote&&<p className="hnote">{s.gridNote}</p>}</div>;
}

function Volume(){
  const {segs,pk}=useMemo(()=>{
    const pts=ELEMENTS.filter(e=>e.z<=92&&e.rho!=null&&(e.state==='s'||e.state==='l')).map(e=>({z:e.z,sym:e.sym,v:e.mass/e.rho}));
    const segs=[];let cur=[];
    pts.forEach(p=>{if(cur.length&&p.z-cur[cur.length-1].z>1){segs.push(cur);cur=[]}cur.push(p)});
    if(cur.length)segs.push(cur);
    return{segs,pk:pts.filter(p=>['Li','Na','K','Rb','Cs'].includes(p.sym))};
  },[]);
  const W=320,H=190,L=34,B=22,T=10,xs=z=>L+(z/92)*(W-L-8),ys=v=>H-B-(v/75)*(H-B-T);
  return <div className="hvol">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Atom hacmine karşı atom numarası grafiği; alkali metaller tepe noktalarıdır">
      {[0,25,50,75].map(v=><g key={v}><line x1={L} x2={W-8} y1={ys(v)} y2={ys(v)} className="hx"/><text x={L-5} y={ys(v)+3} textAnchor="end" className="hax">{v}</text></g>)}
      {[0,20,40,60,80].map(z=><text key={z} x={xs(z)} y={H-6} textAnchor="middle" className="hax">{z}</text>)}
      {segs.map((sg,i)=><polyline key={i} className="hspiral" points={sg.map(p=>`${xs(p.z).toFixed(1)},${ys(p.v).toFixed(1)}`).join(' ')}/>)}
      {pk.map(p=><g key={p.z}><circle cx={xs(p.z)} cy={ys(p.v)} r="3.2" className="hdot2"/><text x={xs(p.z)} y={ys(p.v)-7} textAnchor="middle" className="hsym2">{p.sym}</text></g>)}
    </svg>
    <p className="hnote">Yatay eksen: atom numarası. Dikey eksen: atom hacmi (cm³/mol = kütle ÷ yoğunluk). Alkali metaller her periyodun tepe noktasıdır. Gazlar için aynı yöntem uygulanamadığından çizgi kesilir.</p>
  </div>;
}

function Moseley(){
  const W=320,H=190,L=34,B=22,T=10,xs=z=>L+((z-10)/75)*(W-L-8),ys=v=>H-B-(v/260)*(H-B-T);
  const f=z=>Math.sqrt(10.2*(z-1)*(z-1)); // Kα enerjisi ≈ 10,2 eV·(Z−1)²
  const gaps=[43,61,72,75];
  return <div className="hvol">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Moseley doğrusu: X-ışını çizgisi enerjisinin karekökü atom numarasıyla doğrusal artar">
      {[0,100,200].map(v=><g key={v}><line x1={L} x2={W-8} y1={ys(v)} y2={ys(v)} className="hx"/><text x={L-5} y={ys(v)+3} textAnchor="end" className="hax">{v}</text></g>)}
      {[20,40,60,80].map(z=><text key={z} x={xs(z)} y={H-6} textAnchor="middle" className="hax">{z}</text>)}
      <line x1={xs(13)} y1={ys(f(13))} x2={xs(79)} y2={ys(f(79))} className="hspiral"/>
      {gaps.map(z=>{const e=BY_Z[z];return <g key={z}><circle cx={xs(z)} cy={ys(f(z))} r="4" className="hgap"/><text x={xs(z)+(z===75?8:-6)} y={ys(f(z))+(z===75?12:-9)} textAnchor={z===75?'start':'end'} className="hsym2">{z}</text></g>})}
    </svg>
    <p className="hnote">Yatay eksen: atom numarası. Dikey eksen: Kα X-ışını çizgisi enerjisinin karekökü (yaklaşık, √(10,2 eV)·(Z−1)). Doğru boyunca ilerlerken boş kalan 43, 61, 72 ve 75 numaraları o dönemde bilinmeyen elementlere (Tc, Pm, Hf, Re) karşılık gelir.</p>
  </div>;
}

function Mini({s,open}){
  const col=e=>{
    if(s.onlyTo&&e.z>s.onlyTo)return{bg:'transparent',bd:'var(--line)',tx:'var(--ink-3)',dim:true};
    if(s.hl==='act')return e.cat==='act'?{bg:CAT_BY.act.color,bd:CAT_BY.act.color,tx:'#fff'}:{bg:'color-mix(in srgb,var(--ink) 8%,var(--surface))',bd:'var(--line)',tx:'var(--ink-2)'};
    const b=BLOCK_BY[e.block].color;return{bg:`color-mix(in srgb,${b} 55%,var(--surface))`,bd:b,tx:'var(--ink)'};
  };
  return <div className="hmini">
    <div className="hmini__g" role="group" aria-label="Küçültülmüş periyodik tablo">
      {ELEMENTS.map(e=>{const c=col(e);return <button key={e.z} type="button" className="hmini__c" data-dim={c.dim||undefined} style={{gridRow:e.r,gridColumn:e.c,background:c.bg,borderColor:c.bd,color:c.tx}} onClick={()=>open(e.z)} aria-label={`${e.name}, ${e.z}`} title={e.name}>{e.sym}</button>})}
    </div>
    <p className="hnote">{s.hl==='act'?'Pembe satır: aktinitler (89–103). Soluk kutular, 1945’te henüz keşfedilmemiş elementlerdir (97–118).':'Renkler elektron bloğunu gösterir: s, p, d ve f.'}</p>
    {s.hl==='all'&&<div className="hlegend">{Object.values(BLOCK_BY).map(b=><span key={b.key}><i style={{background:b.color}}/>{b.label}</span>)}</div>}
  </div>;
}

const VIS={groups:Groups,triads:Triads,helix:Helix,grid:Grid,volume:Volume,moseley:Moseley,mini:Mini};

export default function History({onOpen,goTable}){
  const [id,setId]=useState('mendeleev');
  const s=SYSTEMS.find(x=>x.id===id)||SYSTEMS[0],V=VIS[s.kind];
  const idx=SYSTEMS.indexOf(s);
  return <div className="hist">
    <nav className="hist__nav" aria-label="Tarihî sistemler">
      {SYSTEMS.map(x=><button key={x.id} type="button" aria-current={x.id===s.id?'true':undefined} onClick={()=>setId(x.id)}>
        <small>{x.year}</small><b>{x.short}</b><span>{x.title}</span>
      </button>)}
    </nav>
    <article className="card hist__panel" key={s.id}>
      <header className="hist__hd">
        <span className="hist__yr">{s.year}</span>
        <div><h2>{s.title}</h2><p><b>{s.who}</b> · {s.where}</p></div>
      </header>
      <p className="hist__desc">{s.desc}</p>
      <div className="hist__vis"><V s={s} open={onOpen}/></div>
      <div className="hist__pc">
        <section className="hpc hpc--pro"><h3><Icon n="check" s={16}/>Artıları</h3><ul>{s.pros.map(t=><li key={t}>{t}</li>)}</ul></section>
        <section className="hpc hpc--con"><h3><Icon n="x" s={16}/>Şimdikine göre eksikleri</h3><ul>{s.cons.map(t=><li key={t}>{t}</li>)}</ul></section>
      </div>
      <footer className="hist__ft">
        <button type="button" className="btn" disabled={idx===0} onClick={()=>setId(SYSTEMS[idx-1].id)}><Icon n="left" s={16}/>Önceki</button>
        <button type="button" className="btn" onClick={goTable}><Icon n="grid" s={16}/>Güncel tablo</button>
        <button type="button" className="btn" disabled={idx===SYSTEMS.length-1} onClick={()=>setId(SYSTEMS[idx+1].id)}>Sonraki<Icon n="right" s={16}/></button>
      </footer>
    </article>
  </div>;
}
