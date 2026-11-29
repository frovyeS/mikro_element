// Laboratuvar (Premium) — şimdilik yalnızca "Yakında" ve geliştirme notu. Etkileşimli içerik yoktur.
import {Icon} from './icons.jsx';
import {has} from './plans.js';

const FLOW=[
  ['Hedefi seç','"Bunu elde etmek istiyorum" diyerek elde etmek istediğin bileşiği seçersin. Sistem hedefe ulaşmak için gereken adımları ve malzeme listesini hazırlar.'],
  ['Güvenlik hazırlığı','Önlük, eldiven ve koruyucu gözlük giyilmeden ilerlenmez. Güvenlik bilgi formu (GBF) okunur; havalandırma ve çeker ocak kontrol edilir.'],
  ['Düzeneği kur','Balon joje, ısıtıcı, damıtma düzeneği, süzme ekipmanı ve terazi gibi araçlar doğru sırayla ve doğru yerlerine yerleştirilir.'],
  ['Görev gibi ilerle','Oyun tarzı bir görev akışı: ekranda hedef, sıradaki talimat ve ipuçları görünür. Her adım laboratuvar kurallarına göre değerlendirilir.'],
  ['Süreci yönet','Karıştırma, ısıtma, damıtma, süzme ve santrifüjleme gibi işlemleri sırasıyla yaparsın. Bir adım atlanırsa ya da yanlış yapılırsa sistem seni uyarır.'],
  ['Değerlendir','Güvenlik puanı, kural ihlalleri ve süreç özeti içeren bir rapor alırsın. Hedefe ulaşıp ulaşmadığın ve nedenleri açıklanır.'],
];
const GEAR=[
  ['Havalandırma ve çeker ocak','Buharlı ve gazlı işlemlerden önce havalandırma sisteminin çalıştığı doğrulanır.'],
  ['Koruyucu gözlük ve eldiven','Sıçrama ve temas riskine karşı. Doğru eldiven türü seçilir.'],
  ['Balon joje ve ısıtıcı','Balon jojenin altındaki alevin güvenli biçimde yakılması ve ısının kademeli ayarlanması.'],
  ['Damıtma düzeneği','Isıtma, buharlaşma, yoğunlaştırma ve toplama aşamaları ile soğutma suyu yönü.'],
  ['Santrifüj','Tüplerin dengeli yerleştirilmesi, kapak ve hız ayarı.'],
  ['Süzme ve ölçme','Filtreleme, tartım ve hacim ölçümü; ölçümlerde doğruluk.'],
  ['Acil durum ekipmanı','Göz duşu, yangın battaniyesi, yangın söndürücü ve ilk yardım dolabının yerleri.'],
];
const RULES=[
  'Yönlendirme olmadan hiçbir kimyasal karıştırılmaz.',
  'Koruyucu ekipman giyilmeden işleme başlanmaz.',
  'Yiyecek ve içecek getirilmez; ağızla pipetleme yapılmaz.',
  'Isıtılan düzenek hiçbir zaman kapalı sistem bırakılmaz; çıkış açık tutulur.',
  'Uzun saçlar toplanır, geniş kıyafetlerden kaçınılır.',
  'Atıklar türüne göre ayrı kaplarda toplanır.',
  'Her işlem sonunda ekipman temizlenir ve eller yıkanır.',
];

export default function Lab({plan,onUpgrade}){
  if(!has(plan,'premium'))return <div className="card lab lab--locked">
    <span className="lab__ico"><Icon n="lock" s={30}/></span>
    <h2>Laboratuvar Premium’a özeldir</h2>
    <p>Elementlerden bileşik elde etmeyi, güvenli ve yönlendirmeli bir sanal laboratuvarda deneyimleyeceğin yeni bölüm. Bu bölüm Premium plana dâhil olacak.</p>
    <button type="button" className="btn btn--primary" onClick={onUpgrade}><Icon n="star" s={16}/>Planları gör</button>
  </div>;
  return <div className="lab">
    <section className="card lab__hero">
      <span className="lab__ico"><Icon n="flask" s={30}/></span>
      <div>
        <span className="soon">Yakında</span>
        <h2>Sanal Laboratuvar</h2>
        <p>Elementlerle bileşik elde etmeyi, gerçek bir laboratuvarda çalışıyormuş gibi adım adım deneyimle. Bu bölüm henüz hazır değil; aşağıda planlanan kapsam yer alıyor.</p>
      </div>
    </section>

    <section className="card lab__note" aria-labelledby="lab-note">
      <h3 id="lab-note"><Icon n="info" s={17}/>Geliştirme notu</h3>
      <p>Laboratuvar, bir görev oyunu gibi çalışacak: önce <b>“Bunu elde etmek istiyorum”</b> diyerek bir hedef seçeceksin, sistem de sana laboratuvar kuralları çerçevesinde adım adım talimat verecek. Damıtmadan santrifüje, havalandırmadan balon jojenin altındaki alevi yakmaya kadar her aşama görünür ve kontrol edilebilir olacak.</p>
      <p className="lab__fine">Bu modül yalnızca eğitim amaçlı bir <b>simülasyon</b> olacaktır. Gerçek ortamda uygulanabilecek kimyasal işlem talimatı vermez; amacı, laboratuvar düzenini ve güvenlik alışkanlığını kazandırmaktır.</p>
    </section>

    <section className="card" aria-labelledby="lab-flow">
      <h3 className="lab__h" id="lab-flow">Planlanan akış</h3>
      <ol className="lab__flow">{FLOW.map(([t,d],i)=><li key={t}><span>{i+1}</span><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
    </section>

    <div className="lab__cols">
      <section className="card" aria-labelledby="lab-gear">
        <h3 className="lab__h" id="lab-gear">Ekipman ve güvenlik</h3>
        <ul className="lab__gear">{GEAR.map(([t,d])=><li key={t}><b>{t}</b><p>{d}</p></li>)}</ul>
      </section>
      <section className="card" aria-labelledby="lab-rules">
        <h3 className="lab__h" id="lab-rules">Laboratuvar kuralları</h3>
        <ul className="lab__rules">{RULES.map(r=><li key={r}><Icon n="check" s={15}/>{r}</li>)}</ul>
        <p className="lab__fine">Kurallar modülde uygulanacak; ihlaller güvenlik puanına yansıyacak.</p>
      </section>
    </div>
  </div>;
}
