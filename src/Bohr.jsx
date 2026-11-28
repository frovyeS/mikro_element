// Elektron kabuklarını gösteren Bohr modeli (SVG)
export default function Bohr({e}){
  const sh=e.shells,n=sh.length;
  const outer=Math.min(100,52+(n-1)*24),step=n>1?(outer-38)/(n-1):0;
  const rad=i=>n===1?outer:38+i*step;
  return <svg className="bohr" viewBox="0 0 220 220" role="img" aria-label={`${e.name} atom modeli, kabuklardaki elektronlar: ${sh.join(', ')}`}>
    {sh.map((c,i)=>{
      const r=rad(i),last=i===n-1;
      return <g key={i} className="bohr__ring" style={{'--d':`${46+i*16}s`,animationDirection:i%2?'reverse':'normal'}}>
        <circle className="bohr__orbit" cx="110" cy="110" r={r}/>
        {Array.from({length:c},(_,k)=>{
          const a=(-90+(360*k)/c+i*19)*Math.PI/180;
          return <circle key={k} className={last?'bohr__dot bohr__dot--v':'bohr__dot'} cx={110+r*Math.cos(a)} cy={110+r*Math.sin(a)} r={c>24?2.3:3}/>;
        })}
      </g>;
    })}
    <circle className="bohr__core" cx="110" cy="110" r={n===1?24:22}/>
    <text className="bohr__sym" x="110" y="110" textAnchor="middle" dominantBaseline="central">{e.sym}</text>
  </svg>;
}
