// Mikro Element — plan (üyelik) tanımları
// NOT: Ödeme altyapısı yok. Plan yalnızca bu cihazda (localStorage) saklanır.
// Gerçek üyelik için yalnızca App.jsx içindeki plan durumunu sunucudan okuyacak şekilde değiştirmek yeterlidir.
export const PLAN_KEYS=['free','plus','premium'];
const RANK={free:0,plus:1,premium:2};
export const has=(plan,need)=>RANK[plan]>=RANK[need];
export const limitFor=plan=>has(plan,'plus')?15:5;
export const PLANS=[
  {key:'free',name:'Ücretsiz',tag:'Başlangıç',lead:'Periyodik tabloyu keşfetmek için ihtiyacın olan her şey.',feats:[
    'Tablo, liste, arama ve renk haritaları',
    'Her element için 1 görsel',
    'Tarihçe: tarihî periyodik sistemler, kimin yaptığı, artıları ve eksileri',
    '5 elemente kadar karşılaştırma',
  ]},
  {key:'plus',name:'Plus',tag:'Önerilen',lead:'Elementleri daha derinden tanı.',feats:[
    'Ücretsiz plandaki her şey',
    'Her element için 3 görsel: örnek, kristal yapı, elektron bulutu',
    '15 elemente kadar karşılaştırma',
    'Zengin bilgi: keşfeden, ismin kökeni, kullanım alanları',
    'Animasyonlu element karnesi ve keşif zaman çizelgesi',
  ]},
  {key:'premium',name:'Premium',tag:'Her şey dahil',lead:'Plus ve sanal laboratuvar.',feats:[
    'Plus plandaki her şey',
    '3D sanal laboratuvar (beta): gez, cam malzemeleri eline al, düzeneği kendin kur',
    'İlk görev: damıtma. Güvenlik kuralları, ateş ve cam ekipmanla gerçekçi etkileşim, puanlama',
  ]},
];
