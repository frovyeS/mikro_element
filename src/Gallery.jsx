// Element görselleri: veriden üretilen stilize çizimler (fotoğraf değildir).
// 1) Örnek görünümü (ücretsiz)  2) Atom dizilimi / kristal yapı (Plus)  3) Elektron bulutu (Plus)
import {useState} from 'react';
import {Icon} from './icons.jsx';
import {CAT_BY} from './data.js';
import {has} from './plans.js';

const rng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const h2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=h2(a),y=h2(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const METALS=['alkali','earth','transition','post','lan','act'];

// Gerçek görünümü iyi bilinen birkaç elementin rengi; diğerleri kategoriye göre türetilir.
const APPEAR={9:'#dfe58a',17:'#c5d94a',35:'#a8321c',53:'#4a2f6b',16:'#e8d42f',15:'#e8dcc0',29:'#c4733a',79:'#e3b93d',47:'#cfd3d8',26:'#8a8f96',80:'#c9ced4',82:'#6f7782',78:'#c8ccd0',3:'#b9bec6',11:'#c9ced6',12:'#c3c7cc',13:'#d0d4d9',6:'#2b2b30',14:'#5c6270',30:'#a8b1bb',28:'#b7bcc2',22:'#9aa1ab',24:'#aeb6c0',74:'#7d838c',55:'#e0c070',76:'#6e7f8f'};
const baseColor=e=>{
  if(APPEAR[e.z])return APPEAR[e.z];
  const c=CAT_BY[e.cat].color;
  if(e.state==='g')return mix('#dfe9f2',c,.25);
  if(e.state==='l')return mix('#c8d0d8',c,.2);
  return METALS.includes(e.cat)?mix('#aab1ba',c,.18):mix('#b9bec6',c,.4);
};

// Kristal yapı (iyi bilinen, oda koşullarındaki kararlı yapılar)
const LATT={};
[13,20,28,29,38,45,46,47,70,77,78,79,82,89,90].forEach(z=>LATT[z]='fcc');
[3,11,19,23,24,26,37,41,42,55,56,63,73,74,88].forEach(z=>LATT[z]='bcc');
[4,12,21,22,27,30,39,40,43,44,48,64,65,66,67,68,69,71,72,75,76,81].forEach(z=>LATT[z]='hcp');
LATT[14]=LATT[32]='dc';LATT[6]='hex2d';
const LNAME={fcc:'Yüzey merkezli kübik (FCC)',bcc:'Cisim merkezli kübik (BCC)',hcp:'Sıkı paket altıgen (HCP)',dc:'Elmas kübik',hex2d:'Grafit katmanı (bal peteği ağı)',gen:'Düzenli kristal ağı (genel temsil)'};
const DIATOMIC=[1,7,8,9,17,35];
const latOf=e=>e.state==='s'?(LATT[e.z]||'gen'):null;

export const CAPS=[
  {t:'Örnek görünümü',d:e=>e.state==='?'?'Saf bir numune gözlenmediği için sembolik gösterim':'Stilize numune çizimi'},
  {t:'Atom dizilimi',d:e=>e.state==='g'?'Gaz: parçacıklar serbestçe hareket eder':e.state==='l'?'Sıvı: parçacıklar yakın ama düzensizdir':e.state==='?'?'Bu element için dizilim bilinmiyor':`${LNAME[latOf(e)]}${latOf(e)==='gen'?'':' kristal yapı'}`},
  {t:'Elektron bulutu',d:()=>'Kabuklara göre olasılık yoğunluğu (stilize)'},
];

function Defs({u,c}){
  return <defs>
    <linearGradient id={`bg${u}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mix(c,'#0b0d12',.8)}/><stop offset="1" stopColor="#07080c"/></linearGradient>
    <linearGradient id={`sp${u}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={mix(c,'#ffffff',.45)}/><stop offset=".55" stopColor={c}/><stop offset="1" stopColor={mix(c,'#000000',.55)}/></linearGradient>
    <radialGradient id={`at${u}`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor={mix(c,'#ffffff',.65)}/><stop offset=".6" stopColor={c}/><stop offset="1" stopColor={mix(c,'#000000',.5)}/></radialGradient>
    <radialGradient id={`gl${u}`}><stop offset="0" stopColor={c} stopOpacity=".5"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>
    <filter id={`bl${u}`}><feGaussianBlur stdDeviation="6"/></filter>
    <clipPath id={`fl${u}`}><path d="M146 30h28v36A56 56 0 1 1 146 66z"/></clipPath>
  </defs>;
}
const Flask=({u})=><path d="M146 30h28v36A56 56 0 1 1 146 66z" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeLinejoin="round"/>;

function Specimen({e,u,still}){
  const c=baseColor(e),r=rng(e.z*131+7);
  if(e.state==='?')return <g>
    <circle cx="160" cy="104" r="50" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="6 7"/>
    <text x="160" y="116" textAnchor="middle" fontSize="44" fontWeight="650" fill="rgba(255,255,255,.55)">{e.sym}</text>
    <text x="160" y="182" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,.55)">Saf numune gözlenmedi</text>
  </g>;
  if(e.state==='g'){
    return <g>
      <ellipse cx="160" cy="184" rx="58" ry="7" fill="#000" opacity=".4" filter={`url(#bl${u})`}/>
      <g clipPath={`url(#fl${u})`}>
        <circle cx="160" cy="124" r="62" fill={c} opacity=".28"/>
        {[0,1,2,3,4,5].map(i=><circle key={i} className={still?undefined:'art-drift'} style={{animationDelay:`${-i*1.3}s`}} cx={120+r()*80} cy={90+r()*80} r={18+r()*20} fill={c} opacity=".28"/>)}
        {Array.from({length:14},(_,i)=><circle key={'b'+i} cx={118+r()*84} cy={80+r()*90} r={1.2+r()*2.2} fill="#fff" opacity={.25+r()*.4}/>)}
      </g>
      <Flask u={u}/>
      <path d="M126 112a40 40 0 0 1 14-26" stroke="rgba(255,255,255,.45)" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <rect x="143" y="24" width="34" height="8" rx="3" fill="rgba(255,255,255,.35)"/>
    </g>;
  }
  if(e.state==='l'){
    return <g>
      <ellipse cx="160" cy="184" rx="58" ry="7" fill="#000" opacity=".4" filter={`url(#bl${u})`}/>
      <g clipPath={`url(#fl${u})`}>
        <rect x="90" y="118" width="140" height="70" fill={`url(#sp${u})`}/>
        <path className={still?undefined:'art-wave'} d="M80 118q20-7 40 0t40 0t40 0t40 0v8H80z" fill={mix(c,'#ffffff',.25)} opacity=".9"/>
      </g>
      <Flask u={u}/>
      <path d="M126 150a36 36 0 0 0 10 16" stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <rect x="143" y="24" width="34" height="8" rx="3" fill="rgba(255,255,255,.35)"/>
    </g>;
  }
  // Katı: kesilmiş, yüzlü numune
  const metal=METALS.includes(e.cat),n=8+Math.floor(r()*3),cx=160,cy=108;
  const pts=Array.from({length:n},(_,i)=>{const a=(i/n)*Math.PI*2+(r()-.5)*.42,rad=50+r()*30;return[cx+Math.cos(a)*rad*1.3,cy+Math.sin(a)*rad*.78]});
  return <g>
    <ellipse cx="160" cy="176" rx="96" ry="9" fill="#000" opacity=".45" filter={`url(#bl${u})`}/>
    <polygon points={pts.map(p=>p.join(',')).join(' ')} fill={`url(#sp${u})`} stroke="rgba(255,255,255,.3)" strokeWidth="1.2" strokeLinejoin="round"/>
    {pts.map((p,i)=>{const q=pts[(i+1)%n],lit=r()>.5;return <polygon key={i} points={`${cx},${cy} ${p.join(',')} ${q.join(',')}`} fill={lit?'#fff':'#000'} opacity={metal?(lit?.14+r()*.14:.1+r()*.14):(lit?.1:.16)}/>})}
    {pts.map((p,i)=><line key={'l'+i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke="rgba(255,255,255,.16)" strokeWidth=".8"/>)}
    <ellipse cx="138" cy="84" rx="22" ry="9" fill="#fff" opacity={metal?.38:.22} transform="rotate(-24 138 84)"/>
    {metal&&<ellipse className={still?undefined:'art-glint'} cx="190" cy="126" rx="9" ry="4" fill="#fff" opacity=".35" transform="rotate(-24 190 126)"/>}
  </g>;
}

function Atom({x,y,r,u}){return <circle cx={x} cy={y} r={r} fill={`url(#at${u})`}/>}

function Lattice({e,u,still}){
  const c=baseColor(e),r=rng(e.z*977+3);
  if(e.state==='?')return <g><circle cx="160" cy="100" r="46" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="2" strokeDasharray="6 7"/><text x="160" y="116" textAnchor="middle" fontSize="40" fontWeight="650" fill="rgba(255,255,255,.5)">?</text></g>;
  if(e.state==='g'||e.state==='l'){
    const gas=e.state==='g',dia=DIATOMIC.includes(e.z),k=gas?(dia?16:22):(dia?26:48),R=dia?7.5:9.5;
    const items=[];
    if(gas)for(let i=0;i<k;i++)items.push([22+r()*276,18+r()*164]);
    else{ // sıvı: gevşek paketlenmiş
      let tries=0;while(items.length<k&&tries<2000){tries++;const p=[28+r()*264,50+r()*130];if(items.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>(dia?R*3.3:R*2.1)))items.push(p)}
    }
    return <g>
      {gas?null:<rect x="14" y="40" width="292" height="150" rx="14" fill="none" stroke="rgba(255,255,255,.22)" strokeDasharray="4 5"/>}
      {items.map((p,i)=>{
        const rot=r()*360,cls=still?undefined:`art-jig${i%3}`;
        return <g key={i} className={cls} style={{animationDelay:`${-r()*5}s`}}><g transform={`translate(${p[0]} ${p[1]}) rotate(${rot})`}>
          {dia?<><Atom x={-R+1} y={0} r={R} u={u}/><Atom x={R-1} y={0} r={R} u={u}/></>:<Atom x={0} y={0} r={R} u={u}/>}
        </g></g>;
      })}
    </g>;
  }
  const lat=latOf(e);
  const S=100,ox=85,oy=165;
  const P=(x,y,z)=>[ox+x*S+y*S*.5,oy-z*S-y*S*.35];
  const cube=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
  const edges=[];
  cube.forEach((a,i)=>cube.forEach((b,j)=>{if(j>i&&(a[0]!==b[0])+(a[1]!==b[1])+(a[2]!==b[2])===1)edges.push([a,b])}));
  const cubeSvg=pos=><g>
    {edges.map(([a,b],i)=>{const back=a[1]===1&&b[1]===1,p=P(...a),q=P(...b);return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="rgba(255,255,255,.4)" strokeWidth="1.3" strokeDasharray={back?'4 4':undefined}/>})}
    {pos.map(a=>({a,s:P(...a)})).sort((m,n)=>n.a[1]-m.a[1]||m.a[2]-n.a[2]).map(({a,s},i)=><Atom key={i} x={s[0]} y={s[1]} r={a.inner?9:12} u={u}/>)}
  </g>;
  if(lat==='bcc')return cubeSvg([...cube,[.5,.5,.5]]);
  if(lat==='fcc'||lat==='dc'){
    const f=[...cube,[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]];
    if(lat==='dc'){const t=[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]].map(a=>Object.assign(a,{inner:true}));return cubeSvg([...f,...t])}
    return cubeSvg(f);
  }
  if(lat==='hcp'){
    const Z=1.63,H=(x,y,z)=>[160+x*52,150-z*48-y*20];
    const ring=z=>Array.from({length:6},(_,k)=>H(Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3),z));
    const top=ring(Z),bot=ring(0);
    const atoms=[];
    bot.forEach((p,k)=>atoms.push({p,d:Math.sin(k*Math.PI/3),r:10}));
    atoms.push({p:H(0,0,0),d:0,r:10});
    [30,150,270].forEach(a=>atoms.push({p:H(Math.cos(a*Math.PI/180)*.577,Math.sin(a*Math.PI/180)*.577,Z/2),d:Math.sin(a*Math.PI/180)*.577,r:10}));
    top.forEach((p,k)=>atoms.push({p,d:Math.sin(k*Math.PI/3),r:10}));
    atoms.push({p:H(0,0,Z),d:0,r:10});
    const poly=a=>a.map(p=>p.join(',')).join(' ');
    return <g>
      <polygon points={poly(bot)} fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="1.3" strokeDasharray="4 4"/>
      {top.map((p,k)=><line key={k} x1={p[0]} y1={p[1]} x2={bot[k][0]} y2={bot[k][1]} stroke="rgba(255,255,255,.35)" strokeWidth="1.2"/>)}
      <polygon points={poly(top)} fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.3"/>
      {atoms.sort((a,b)=>b.d-a.d).map((a,i)=><Atom key={i} x={a.p[0]} y={a.p[1]} r={a.r} u={u}/>)}
    </g>;
  }
  if(lat==='hex2d'){
    const d=22,seen=new Set(),pts=[],hexes=[];
    for(let col=0;col<7;col++)for(let row=0;row<4;row++){
      const hx=48+col*d*1.5,hy=48+row*d*Math.sqrt(3)+(col%2?d*Math.sqrt(3)/2:0);
      const v=Array.from({length:6},(_,k)=>[hx+d*Math.cos(k*Math.PI/3),hy+d*Math.sin(k*Math.PI/3)]);
      hexes.push(v);v.forEach(p=>{const key=p.map(x=>Math.round(x)).join(',');if(!seen.has(key)){seen.add(key);pts.push(p)}});
    }
    return <g>{hexes.map((v,i)=><polygon key={i} points={v.map(p=>p.join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1.4"/>)}{pts.map((p,i)=><Atom key={i} x={p[0]} y={p[1]} r={5.5} u={u}/>)}</g>;
  }
  // genel: sıkı paket 2B düzen
  const dots=[];
  for(let row=0;row<6;row++)for(let col=0;col<10;col++)dots.push([38+col*27+(row%2?13.5:0),32+row*24]);
  return <g>{dots.map((p,i)=><Atom key={i} x={p[0]} y={p[1]} r={10.5} u={u}/>)}</g>;
}

function Cloud({e,u,still}){
  const c=CAT_BY[e.cat].color,sh=e.shells,n=sh.length,r=rng(e.z*313+11);
  const rmax=n===1?60:80,r0=n===1?60:14;
  const gauss=()=>(r()+r()+r()+r()-2);
  const layers=sh.map((cnt,i)=>{
    const rad=n===1?r0:r0+(i*(rmax-r0))/(n-1),last=i===n-1,k=Math.min(70,10+cnt*6),sd=3.5+i*.9;
    const dots=Array.from({length:k},()=>{const a=r()*Math.PI*2,rr=Math.max(2,rad+gauss()*sd);return[Math.cos(a)*rr,Math.sin(a)*rr,.9+r()*1.3,.3+r()*.6]});
    return{dots,last,dur:70+i*22,dir:i%2?-360:360};
  });
  return <g transform="translate(160 100) scale(1.42 1)">
    <circle r="86" fill={`url(#gl${u})`}/>
    {layers.map((L,i)=><g key={i}>
      {!still&&<animateTransform attributeName="transform" type="rotate" from="0" to={L.dir} dur={`${L.dur}s`} repeatCount="indefinite"/>}
      {L.dots.map((d,j)=><circle key={j} cx={d[0].toFixed(1)} cy={d[1].toFixed(1)} r={(d[2]*(L.last?1.15:1)).toFixed(2)} fill={L.last?'#5ad0ff':mix(c,'#ffffff',.45)} opacity={d[3]}/>)}
    </g>)}
    <circle r="8" fill={`url(#at${u})`}/>
  </g>;
}

export function Art({e,kind,u,still}){
  const c=baseColor(e);
  return <svg className="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <Defs u={u} c={kind===2?CAT_BY[e.cat].color:c}/>
    <rect width="320" height="200" fill={`url(#bg${u})`}/>
    {kind===0&&<Specimen e={e} u={u} still={still}/>}
    {kind===1&&<Lattice e={e} u={u} still={still}/>}
    {kind===2&&<Cloud e={e} u={u} still={still}/>}
  </svg>;
}

const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Gallery({e,plan,onUpgrade}){
  const [i,setI]=useState(0);
  const plus=has(plan,'plus'),locked=i>0&&!plus,still=reduced();
  return <section className="gal" aria-label={`${e.name} görselleri`}>
    <div className="gal__stage" data-locked={locked||undefined} role="img" aria-label={`${e.name}: ${CAPS[i].t}`}>
      <Art e={e} kind={i} u={`m${i}`} still={still||locked}/>
      {locked&&<div className="gal__lock">
        <Icon n="lock" s={22}/><b>Plus ile aç</b><span>{CAPS[i].t} Plus üyelere özeldir.</span>
        <button type="button" className="btn btn--primary" onClick={onUpgrade}><Icon n="star" s={15}/>Planları gör</button>
      </div>}
    </div>
    <div className="gal__bar">
      <div className="gal__cap"><b>{CAPS[i].t}</b><span>{locked?'Plus ile görüntülenir':CAPS[i].d(e)}</span></div>
      <div className="gal__ths" role="group" aria-label="Görsel seç">
        {[0,1,2].map(k=><button key={k} type="button" className="gal__th" aria-pressed={i===k} aria-label={`${k+1}. görsel: ${CAPS[k].t}${k>0&&!plus?' (Plus)':''}`} onClick={()=>setI(k)}>
          <Art e={e} kind={k} u={`t${k}`} still/>
          {k>0&&!plus&&<i className="gal__lk"><Icon n="lock" s={12}/></i>}
        </button>)}
      </div>
    </div>
    <p className="gal__note">Görseller element verisinden üretilmiş stilize çizimlerdir; fotoğraf değildir.</p>
  </section>;
}
