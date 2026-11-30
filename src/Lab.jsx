// Laboratuvar (Premium) — görev tabanlı sanal laboratuvar (beta)
import {Icon} from './icons.jsx';
import {has} from './plans.js';
import {lazy,Suspense} from 'react';
const Lab3D=lazy(()=>import('./Lab3D.jsx'));

const RULES=[
  'Yönlendirme olmadan hiçbir kimyasal karıştırılmaz.',
  'Koruyucu ekipman giyilmeden işleme başlanmaz.',
  'Yiyecek ve içecek getirilmez; ağızla pipetleme yapılmaz.',
  'Isıtılan düzenek hiçbir zaman kapalı sistem bırakılmaz; çıkış açık tutulur.',
  'Isıtma sürerken düzenek başından ayrılınmaz.',
  'Uzun saçlar toplanır, geniş kıyafet ve takılardan kaçınılır.',
  'Atıklar türüne göre ayrı kaplarda toplanır.',
  'Her işlem sonunda ekipman temizlenir ve eller yıkanır.',
];
const NEXT=[
  'Yeni görevler: kristallendirme ve santrifüj (bu odada)',
  'Tablodaki elementlerden bileşik hedefi seçme',
  'Sesli yönlendirme ve daha ayrıntılı ekipman animasyonları',
  'Rütbe sistemi ve görev geçmişi',
];

export default function Lab({plan,onUpgrade}){
  if(!has(plan,'premium'))return <div className="card lab lab--locked">
    <span className="lab__ico"><Icon n="lock" s={30}/></span>
    <h2>Laboratuvar Premium’a özeldir</h2>
    <p>Elementlerden bileşik elde etmeyi, güvenli ve yönlendirmeli bir sanal laboratuvarda görev görev deneyimle. Bu bölüm Premium plana dâhildir.</p>
    <button type="button" className="btn btn--primary" onClick={onUpgrade}><Icon n="star" s={16}/>Planları gör</button>
  </div>;
  return <div className="lab">
    <section className="card lab__hero">
      <span className="lab__ico"><Icon n="flask" s={30}/></span>
      <div>
        <span className="soon soon--beta">Beta</span>
        <h2>Sanal Laboratuvar</h2>
        <p>Laboratuvarda dolaş, cam malzemeleri eline al, düzeneği kendi ellerinle kur. Sistem sana laboratuvar kuralları çerçevesinde talimat verir; kurallara uymazsan puan kaybedersin.</p>
      </div>
    </section>

    <Suspense fallback={<div className="card lab__load">3D laboratuvar yükleniyor…</div>}><Lab3D/></Suspense>

    <div className="lab__cols">
      <section className="card" aria-labelledby="lab-rules">
        <h3 className="lab__h" id="lab-rules">Laboratuvar kuralları</h3>
        <ul className="lab__rules">{RULES.map(r=><li key={r}><Icon n="check" s={15}/>{r}</li>)}</ul>
        <p className="lab__fine">Kurallar görevlerde uygulanır; ihlaller güvenlik puanına yansır.</p>
      </section>
      <section className="card" aria-labelledby="lab-next">
        <h3 className="lab__h" id="lab-next">Sıradaki geliştirmeler</h3>
        <ul className="lab__rules">{NEXT.map(r=><li key={r}><Icon n="star" s={15}/>{r}</li>)}</ul>
        <p className="lab__fine">Bu modül yalnızca eğitim amaçlı bir simülasyondur; gerçek ortamda uygulanabilecek kimyasal işlem talimatı vermez.</p>
      </section>
    </div>
  </div>;
}
