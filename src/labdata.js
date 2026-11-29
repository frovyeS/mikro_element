// Sanal Laboratuvar — görev verisi (eğitim simülasyonu; yalnızca zararsız bileşikler)
const ok=(l,fx={})=>({l,ok:1,fx});
const no=(l,m)=>({l,m});

// Güvenlik hazırlığı (her görevin başında)
export const PREP=[
  {k:'coat',l:'Laboratuvar önlüğünü giy',s:'Önlük'},
  {k:'goggles',l:'Koruyucu gözlüğü tak',s:'Gözlük'},
  {k:'gloves',l:'Uygun eldiveni giy',s:'Eldiven'},
  {k:'hair',l:'Saçı topla, takıları çıkar',s:'Saç ve takı'},
  {k:'vent',l:'Çeker ocağı ve havalandırmayı çalıştır',s:'Havalandırma'},
  {k:'emerg',l:'Göz duşu ve yangın söndürücünün yerini doğrula',s:'Acil durum'},
];

export const MISSIONS=[
{
  id:'su',kind:'distill',title:'Saf su elde et',sub:'Tuzlu sudan damıtma',formula:'H₂O',level:'Başlangıç',min:6,
  goal:'Tuzlu suyu balon jojede ısıtıp buharı soğutarak saf suyu ayır.',
  gear:['Balon joje','Brülör','Kondenser','Toplama kabı','Kaynama taşı'],
  scene:{liq:0,stone:0,set:0,water:0,flame:0,boil:0,coll:0},
  steps:[
    {t:'Balon jojeyi doldur',say:'Balon jojeye tuzlu suyu koy.',hint:'Kaynarken sıvı genleşir ve köpürür.',why:'Boşluk, kaynayan sıvının köpürmesine ve genleşmeye yer bırakır.',o:[
      ok('Balon jojenin yaklaşık üçte biri kadar doldur',{liq:.33}),
      no('Taşmayacağını düşünerek ağzına kadar doldur','Kaynarken sıvı köpürüp kondensere taşar. Balon joje en çok yarısına, tercihen üçte bire kadar doldurulur.'),
      no('Boş jojeyi önce ısıt, sonra su ekle','Sıcak cama soğuk sıvı eklemek camı çatlatır.')]},
    {t:'Kaynama taşı ekle',say:'Düzenli kaynama için balon jojeye kaynama taşı koy.',hint:'Taş, sıvı soğukken eklenir.',why:'Kaynama taşı küçük kabarcık merkezleri sağlayarak ani fışkırmayı önler.',o:[
      ok('Sıvı soğukken birkaç kaynama taşı at',{stone:1}),
      no('Sıvı kaynamaya başlayınca taş at','Kaynayan sıvıya taş eklemek ani köpürmeye ve sıçramaya yol açar.'),
      no('Taş kullanma, alevi küçük tut','Taş olmadan aşırı ısınma ve ani fışkırma (kaynama gecikmesi) riski vardır.')]},
    {t:'Düzeneği kur',say:'Balon jojeyi sabitle ve kondenseri bağla.',hint:'Isınan gazın çıkacak bir yolu olmalı.',why:'Uç açık olduğundan basınç birikmez; buhar yalnızca kondensere yönlenir.',o:[
      ok('Jojeyi kıskaçla sehpaya sabitle, kondenseri bağla; sistemin ucu açık kalsın',{set:1}),
      no('Tüm bağlantıları tamamen sızdırmaz kapat','Çıkışı olmayan kapalı sistemde basınç birikir; patlama riski vardır.'),
      no('Jojeyi elinle tutarak ısıt','Isıtılan cam elle tutulmaz; kıskaç ve sehpa kullanılır.')]},
    {t:'Soğutma suyunu aç',say:'Kondenserin soğutma suyunu çalıştır.',hint:'Su alttan girip üstten çıkarsa ceket tamamen dolar.',why:'Alttan giren su ceketi doldurur ve buharı verimli yoğunlaştırır.',o:[
      ok('Suyu alt girişten ver, üst çıkıştan çıksın',{water:1}),
      no('Suyu üst girişten ver, alt çıkıştan çıksın','Üstten giren su ceketi tamamen doldurmaz; soğutma verimsiz olur.'),
      no('Soğutma suyunu açma','Soğutma olmazsa buhar yoğunlaşmadan çıkıştan kaçar.')]},
    {t:'Brülörü yak',say:'Brülörü balon jojenin altında yak.',hint:'Önce ateş kaynağı, sonra gaz.',why:'Önce ateş kaynağı hazırlandığı için biriken gaz patlayarak tutuşmaz.',o:[
      ok('Çakmağı yaklaştır, sonra gaz vanasını yavaşça aç',{flame:1}),
      no('Gaz vanasını sonuna kadar aç, sonra yakmayı dene','Önce gaz salmak, birikmiş gazın patlamayla tutuşmasına yol açabilir.'),
      no('Yanıcı şişeleri brülörün yanında bırak, sonra yak','Yanıcı maddeler alev kaynağından uzak tutulur.')]},
    {t:'Isıyı ayarla',say:'Sıvıyı sakin biçimde kaynat.',hint:'Hızlı değil, kararlı ısıtma.',why:'Orta alev, tuzun buhara karışmasını ve taşmayı engeller.',o:[
      ok('Alevi orta düzeye getir; kaynama sakin kalsın',{flame:2,boil:1}),
      no('Hızlansın diye alevi sonuna kadar aç','Aşırı ısı sıçramaya, taşmaya ve tuzun buhara karışmasına yol açar.'),
      no('Alevi kısıp düzenekten ayrıl, kendi kendine işlesin','Isıtma sürerken düzenek başında kalınır.')]},
    {t:'Damıtığı topla',say:'Toplama kabına damlayan saf suyu izle.',hint:'Joje tamamen kurumamalı.',why:'Biraz sıvı bırakmak, kalıntının aşırı ısınmasını ve camın çatlamasını önler.',o:[
      ok('Jojede biraz sıvı kalınca ısıtmayı bırak',{coll:.85}),
      no('Joje tamamen kuruyana kadar ısıt','Kuruyan kalıntı aşırı ısınır; cam çatlayabilir.'),
      no('Başka işe bakıp düzeneği izleme','Isıtma sırasında düzenek başından ayrılmaz.')]},
    {t:'Düzeneği kapat',say:'Isıtmayı sonlandır ve düzeneği güvenle durdur.',hint:'Isıyı önce kes, suyu en son.',why:'Kademeli soğuma termal şoku önler; soğutma suyu en son kesilir.',o:[
      ok('Gaz vanasını kapat, soğumasını bekle; soğutma suyunu en son kes',{flame:0,boil:0}),
      no('Soğutma suyunu hemen kes, sıcak jojeyi soğuk suya tut','Ani sıcaklık farkı camı çatlatır (termal şok).'),
      no('Sıcak jojeyi çıplak elle indir','Sıcak cam yanık yapar; soğumasını bekle.')]},
    {t:'Temizlik ve atık',say:'Kalıntıyı ve ekipmanı düzenle.',hint:'Atıklar ayrı toplanır.',why:'Düzenli temizlik, bir sonraki kullanıcının güvenliğini sağlar.',o:[
      ok('Kalıntıyı atık kabına aktar, ekipmanı temizle, ellerini yıka',{water:0}),
      no('Her şeyi olduğu gibi bırak','Kullanılan ekipman temizlenmeden bırakılmaz.'),
      no('Kalıntıyı doğrudan lavaboya dök','Kalıntılar uygun atık kaplarında toplanır.')]},
  ]
},
{
  id:'cuso4',kind:'crystal',title:'Bakır sülfat kristali',sub:'Çözme, süzme ve kristallendirme',formula:'CuSO₄·5H₂O',level:'Orta',min:8,
  goal:'Mavi bakır sülfat tozundan büyük ve düzgün kristaller elde et.',
  gear:['Beher','Isıtıcı (alevsiz)','Süzgeç ve huni','Kristallendirme kabı'],
  scene:{water:0,powder:0,diss:0,heat:0,filt:0,cry:0},
  steps:[
    {t:'Suyu ısıt',say:'Beherdeki suyu ısıtıcıda ısıt.',hint:'Çözünürlük sıcaklıkla artar ama kaynatmaya gerek yok.',why:'Sıcak su daha çok tuz çözer; kaynamadığı için sıçrama olmaz.',o:[
      ok('Suyu sıcak ama kaynamayan düzeyde tut',{water:1,heat:1}),
      no('Suyu şiddetle kaynat','Kaynama gereksizdir; sıçrama ve buhar riski doğurur.'),
      no('Soğuk suyla çalış','Soğuk suda çözünme çok az olur.')]},
    {t:'Çözdür',say:'Mavi tozu suya ekle.',hint:'Toz solunmaz; azar azar eklenir.',why:'Azar azar ekleme topaklanmayı ve toz solumayı önler.',o:[
      ok('Havalandırma altında tozu azar azar ekle ve karıştır',{powder:1,diss:.7}),
      no('Tüm tozu bir seferde at','Toz topaklanır, geç çözünür ve havaya savrulur.'),
      no('Tozu koklayarak rengini kontrol et','Kimyasallar koklanmaz; toz solunmaz.')]},
    {t:'Doygun çözelti',say:'Çözeltiyi doygunluğa getir.',hint:'Dipte biraz çözünmeyen toz kalmalı.',why:'Doygun çözelti soğuduğunda fazlalığı kristal olarak ayırır.',o:[
      ok('Dipte biraz çözünmeyen toz kalana dek ekle',{diss:1}),
      no('Bir şey ekleme, böyle bırak','Doygun olmayan çözeltiden kristal oluşmaz veya çok seyrek oluşur.')]},
    {t:'Süz',say:'Çözünmeyen parçacıkları ayır.',hint:'Çözelti sıcakken süzülür.',why:'Süzme, kristallere karışacak parçacıkları uzaklaştırır.',o:[
      ok('Sıcak çözeltiyi süzgeç kağıdıyla temiz bir kaba süz',{filt:1}),
      no('Süzmeden kristallendir','Çözünmeyen parçacıklar kristallere karışır ve saflığı düşürür.')]},
    {t:'Buharlaştır',say:'Çözelti hacmini azalt.',hint:'Kurutma değil, derişiklik artırma.',why:'Kristal suyu korunduğundan kristaller mavi kalır.',o:[
      ok('Hafifçe ısıtıp hacmin bir kısmını uçur; kurumaya bırakma',{heat:1}),
      no('Tamamen kuruyana kadar ısıt','Kristal suyu kaybolur, mavi kristal beyaz toza döner; sıçrama olur.')]},
    {t:'Yavaş soğut',say:'Kristallerin oluşmasını sağla.',hint:'Yavaş soğuma büyük kristal verir.',why:'Yavaş ve sarsıntısız soğuma büyük, düzgün kristaller oluşturur.',o:[
      ok('Çözeltiyi örtüp sarsıntısız yerde yavaş soğut',{heat:0,cry:.8}),
      no('Hemen buz banyosuna daldır','Hızlı soğuma çok küçük ve düzensiz kristaller verir.'),
      no('Sürekli karıştırarak soğut','Karıştırma büyük kristallerin oluşmasını engeller.')]},
    {t:'Kristalleri ayır',say:'Oluşan kristalleri topla.',hint:'Bakır tuzlarına çıplak elle dokunulmaz.',why:'Eldiven bakır tuzlarının ciltte tahrişini önler; az suyla çalkalamak yüzeyi temizler.',o:[
      ok('Eldivenle cımbızla ayır, az soğuk suyla çalkala',{cry:1}),
      no('Çıplak elle al','Bakır tuzları ciltte tahriş yapabilir; eldiven kullanılır.')]},
    {t:'Atığı ayır',say:'Kalan çözeltiyi uygun kapta topla.',hint:'Ağır metal içeren atık lavaboya gitmez.',why:'Bakır tuzları suda yaşayan canlılara zararlıdır; ayrı atık kabında toplanır.',o:[
      ok('Kalan çözeltiyi "ağır metal atığı" kabına aktar'),
      no('Lavaboya dök','Bakır tuzları suya zararlıdır; lavaboya dökülmez.')]},
  ]
},
{
  id:'nacl',kind:'centri',title:'Saf sofra tuzu',sub:'Santrifüjle saflaştırma',formula:'NaCl',level:'Orta',min:8,
  goal:'Kirli kaya tuzunu çözüp santrifüjle ince parçacıklardan ayır, saf tuz kristali elde et.',
  gear:['Beher','Santrifüj ve tüpler','Pipet','Buharlaştırma kabı','Isıtıcı (alevsiz)'],
  scene:{sol:0,coarse:0,tubes:0,spin:0,lid:1,clear:0,dish:0,salt:0},
  steps:[
    {t:'Çözdür',say:'Kirli kaya tuzunu suda çözdür.',hint:'Ilık su yeterlidir.',why:'Tuz çözünür, çözünmeyen kirler askıda kalır.',o:[
      ok('Ilık suda karıştırarak çözdür',{sol:1}),
      no('Kirlilik çözünsün diye çözeltiye asit ekle','Gereksiz kimyasal eklenmez; amaç yalnızca tuzu suda çözmektir.'),
      no('Çözeltiyi kaynayana kadar ısıt','Kaynatmaya gerek yok; sıçrama riski oluşturur.')]},
    {t:'Kaba ayırma',say:'İri parçacıkları ayır.',hint:'Santrifüjden önce kaba parçalar alınır.',why:'İri parçacıklar tüpleri tıkar ve dengeyi bozar.',o:[
      ok('İri parçacıkları kaba süzgeçle ayır',{coarse:1}),
      no('Bulanık çözeltiyi doğrudan tüplere doldur','İri parçacıklar tüpleri tıkar ve dengeyi bozar; önce kaba ayırma yapılır.')]},
    {t:'Tüpleri yerleştir',say:'Çözeltiyi santrifüj tüplerine doldur.',hint:'Karşılıklı tüpler eşit kütlede olmalı.',why:'Dengeli yük, rotorda titreşimi ve cihaz hasarını önler.',o:[
      ok('Eşit dolumda iki tüpü karşılıklı yerleştir, kapaklarını kapat',{tubes:2}),
      no('Tek tüple çalıştır','Dengesiz yük titreşim yapar; rotora ve cihaza zarar verir.'),
      no('Tüpleri farklı seviyelerde doldur','Karşılıklı tüplerin kütlesi eşit olmalıdır.')]},
    {t:'Santrifüjü çalıştır',say:'Katıyı tüpün dibine çöktür.',hint:'Kapak kapalı, hız kademeli.',why:'Kademeli hız ve kapalı kapak, hem cihazı hem seni korur.',o:[
      ok('Kapağı kapat, düşük hızdan başlayıp kademeli artır',{lid:1,spin:1}),
      no('Kapak açıkken tam hızda çalıştır','Açık kapak ve yüksek hız tüp sıçraması ve yaralanma riskidir.')]},
    {t:'Durdur',say:'Santrifüjü güvenle durdur.',hint:'Dönen rotora dokunulmaz.',why:'Rotor tamamen durmadan kapak açılmaz.',o:[
      ok('Rotorun kendiliğinden durmasını bekle, sonra kapağı aç',{spin:0,lid:0,clear:1}),
      no('Elle durdurup hemen kapağı aç','Dönen rotora dokunmak ağır yaralanma yapar; tamamen durması beklenir.')]},
    {t:'Berrak sıvıyı al',say:'Çökeltiyi bozmadan üst sıvıyı ayır.',hint:'Dipteki çökeltiye dokunma.',why:'Çökelti bozulmazsa ince parçacıklar yeniden karışmaz.',o:[
      ok('Pipetle üstteki berrak sıvıyı al',{clear:2}),
      no('Tüpü çalkalayıp hepsini kaba dök','Çökelti yeniden karışır; ayırma boşa gider.')]},
    {t:'Buharlaştır',say:'Suyu uçurup tuzu kristalleştir.',hint:'Kuruma yaklaşınca ısıyı kes.',why:'Artık ısı, tuzun sıçramadan kurumasını sağlar.',o:[
      ok('Orta ısıda buharlaştır, kuruma yaklaşınca ısıtıcıyı kapat',{dish:1,salt:.6}),
      no('Sıçramaya aldırmadan yüksek ısıda tamamen kurut','Sıçrayan sıcak tuz parçacıkları göze ve cilde zarar verir.')]},
    {t:'Etiketle ve sakla',say:'Elde ettiğin tuzu depola.',hint:'Her kap etiketlenir.',why:'Etiket; içerik, tarih ve ad bilgisiyle karışıklığı önler.',o:[
      ok('Soğumasını bekle, kuru ve etiketli kapta sakla',{dish:0,salt:1}),
      no('Etiketsiz bir kaba koy, sonra hatırlarım','Her kap içeriği, tarihi ve adıyla etiketlenir.')]},
  ]
},
];
