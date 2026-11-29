// Mikro Element — Plus: zengin element bilgileri
// Sıra: keşfeden | ismin kökeni | kullanım alanları | dikkat çeken ayrıntı  (atom numarasına göre 1–118)
import {ELEMENTS} from './data.js';

const RAW=`
Henry Cavendish | Yunanca "hydro" (su) ve "genes" (oluşturan) sözcüklerinden; adı Lavoisier'in | Amonyak üretimi, rafineriler, yakıt hücreleri, roket yakıtı | Evrendeki sıradan maddenin kütlece yaklaşık dörtte üçü hidrojendir; Güneş her saniye yüz milyonlarca ton hidrojeni kaynaştırır.
Pierre Janssen ve Norman Lockyer (Güneş tayfında); Dünya'da William Ramsay (1895) | Yunanca "helios" (Güneş) | MR cihazlarının soğutulması, balonlar, derin dalış gaz karışımları | Dünya'da bulunmadan önce Güneş'te keşfedildi; normal basınçta mutlak sıfıra kadar soğutulsa bile donmaz.
Johan August Arfwedson | Yunanca "lithos" (taş) | Şarj edilebilir piller, ruh sağlığı ilaçları, özel cam ve seramik | En düşük yoğunluklu metaldir; su üzerinde yüzer.
Louis-Nicolas Vauquelin | Zümrüdün mineral adı "beril"den | Uzay teleskobu aynaları, havacılık alaşımları, X-ışını pencereleri | James Webb Uzay Teleskobu'nun altın kaplı aynaları berilyumdan yapılmıştır.
Joseph Louis Gay-Lussac, Louis Jacques Thénard ve Humphry Davy | Arapça "bûrak" ve Farsça "bûrah" (boraks) | Cam ve seramik, deterjan, tarım, nükleer reaktör kontrol çubukları | Türkiye, dünya bor rezervlerinin en büyük bölümüne sahiptir.
Antik çağlardan beri bilinir | Latince "carbo" (kömür) | Çelik, elmas ve grafit, tüm organik bileşikler, karbon fiber | Aynı element elmas, grafit ve grafen gibi birbirinden çok farklı biçimlerde bulunabilir.
Daniel Rutherford | Yunanca "nitron" (güherçile) ve "genes"; Türkçedeki "azot" Lavoisier'in "yaşamsız" anlamlı adlandırmasından | Gübre, amonyak, patlayıcılar, gıda paketleme, sıvı azotla soğutma | Havanın yaklaşık %78'i azottur.
Carl Wilhelm Scheele ve Joseph Priestley (birbirinden bağımsız) | Yunanca "oxys" (asit) ve "genes" | Solunum, çelik üretimi, tıp, roket yakıtı oksitleyicisi | Yer kabuğunda kütlece en bol elementtir.
Henri Moissan | Latince "fluere" (akmak); flor spatı (florit) minerali | Diş macunu, Teflon, soğutucu akışkanlar, uranyum zenginleştirme | Elektronegatifliği en yüksek elementtir; neredeyse her maddeyle tepkime verir.
William Ramsay ve Morris Travers | Yunanca "neos" (yeni) | Neon tabelalar, lazerler, çok düşük sıcaklıkta soğutma | Elektrikle uyarıldığında parlak kırmızı-turuncu ışık yayar.
Humphry Davy | Arapça "natrun" (soda); sembol Latince "natrium"dan | Sofra tuzu, sabun, cam, sokak lambaları | Suyla şiddetle tepkime verdiği için yağ içinde saklanır.
Humphry Davy | Yunanistan'daki Magnesia bölgesi | Hafif alaşımlar, havai fişek, antasitler | Bitkilerdeki klorofil molekülünün merkezinde magnezyum atomu bulunur.
Hans Christian Ørsted (ilk saf metal); Friedrich Wöhler | Latince "alumen" (şap) | Uçak ve araç gövdeleri, ambalaj, elektrik hatları | 19. yüzyılda saf alüminyum altından bile değerliydi.
Jöns Jacob Berzelius | Latince "silex" (çakmaktaşı) | Yarı iletkenler, bilgisayar çipleri, güneş panelleri, cam | Yer kabuğunda oksijenden sonra en bol ikinci elementtir.
Hennig Brand | Yunanca "phosphoros" (ışık getiren) | Gübre, kibrit, deterjan; DNA ve ATP'nin yapı taşı | Keşfedeni bilinen ilk elementtir; Brand onu idrarı damıtarak elde etti.
Antik çağlardan beri bilinir | Latince "sulphur"; Türkçedeki "kükürt" sözcüğü eski Farsçadan gelir | Sülfürik asit, lastik vulkanizasyonu, barut, gübre | Yanan taş olarak binlerce yıldır tanınır.
Carl Wilhelm Scheele; element olduğunu Humphry Davy gösterdi | Yunanca "chloros" (yeşilimsi sarı) | Su dezenfeksiyonu, PVC, çamaşır suyu | Yeşilimsi sarı bir gazdır; I. Dünya Savaşı'nda kimyasal silah olarak kullanılmıştır.
Lord Rayleigh ve William Ramsay | Yunanca "argos" (tembel, işlemsiz) | Kaynak koruyucu gazı, ampuller, gıda ve şarap koruma | Havanın yaklaşık %0,93'ü argondur.
Humphry Davy | Pot ashes (bitki külü) ve Arapça "kali"; sembol Latince "kalium"dan | Gübre, sinir ve kas işlevi, muz ve patates | Humphry Davy'nin elektrolizle ayırdığı ilk metaldir.
Humphry Davy | Latince "calx" (kireç) | Kemikler ve dişler, çimento, süt ürünleri | Vücut kütlesinin yaklaşık yüzde 1,5-2'si kalsiyumdur; çoğu kemiklerdedir.
Lars Fredrik Nilson | Skandinavya'nın Latince adı "Scandia" | Spor ekipmanı alaşımları, stadyum aydınlatması | Mendeleyev'in "eka-bor" öngörüsünü doğruladı.
William Gregor; adı Martin Klaproth koydu | Yunan mitolojisindeki Titanlar | Uçak ve gemi parçaları, implantlar, beyaz boya pigmenti | Çelikten yaklaşık yarı yoğunlukta ama çok dayanıklıdır.
Andrés Manuel del Río; yeniden Nils Gabriel Sefström | İskandinav güzellik tanrıçası Vanadis | Takım çelikleri, akış pilleri | Del Río'nun ilk keşfi yanlış bir değerlendirmeyle geri alındı; element yıllar sonra yeniden bulundu.
Louis-Nicolas Vauquelin | Yunanca "chroma" (renk) | Paslanmaz çelik, krom kaplama, pigmentler | Bileşikleri çok renklidir; yakutun kırmızısını krom verir.
Johan Gottlieb Gahn | Latince "magnes" (mıknatıs) ile ilişkili Magnesia | Çelik üretimi, piller, potasyum permanganat | Çeliğe sertlik ve dayanıklılık kazandırır.
Antik çağlardan beri bilinir | İngilizce "iron"; sembol Latince "ferrum"dan | Çelik, inşaat, makineler, hemoglobin | Dünya'nın çekirdeğinin büyük bölümü demirdir; kanımızdaki hemoglobin de demir içerir.
Georg Brandt | Almanca "Kobold" (dağ cini) | Mavi cam ve seramik, pil katotları, süper alaşımlar | Madenciler, cevherin kendilerine zarar veren bir cin tarafından bozulduğuna inanırdı.
Axel Fredrik Cronstedt | Almanca "Kupfernickel" (şeytan bakırı) | Paslanmaz çelik, madeni para, piller | Bakıra benzeyen ama bakır vermeyen cevhere "şeytan bakırı" denmişti.
Antik çağlardan beri bilinir | Latince "cyprium" (Kıbrıs) | Elektrik kabloları, borular, bronz ve pirinç | Bronz Çağı'nın temelinde bakır ve kalay alaşımı vardır.
Andreas Marggraf | Almanca "Zinke" (sivri uç) sözcüğünden geldiği düşünülür | Galvanizleme, pirinç, piller | Demiri paslanmaya karşı kaplayarak korur.
Paul-Émile Lecoq de Boisbaudran | Fransa'nın Latince adı "Gallia" | LED'ler, yarı iletkenler, güneş hücreleri | Mendeleyev'in "eka-alüminyum" öngörüsüdür; avuç içinde erir.
Clemens Winkler | Almanya'nın Latince adı "Germania" | Fiber optik, kızılötesi optik, ilk transistörler | Mendeleyev'in "eka-silisyum" olarak öngördüğü özellikler çok yakın çıktı.
Albertus Magnus (yaklaşık 13. yüzyıl) | Yunanca "arsenikon" (sarı orpiman) | Yarı iletkenler (galyum arsenür), ahşap koruyucular, tarihte zehir | Yüzyıllarca "zehirlerin kralı" olarak anıldı.
Jöns Jacob Berzelius | Yunanca "selene" (Ay) | Cam renklendirme, fotokopi teknolojisi, iz element | Işık altında elektrik iletkenliği değişir; ilk ışığa duyarlı hücrelerde kullanıldı.
Antoine Jérôme Balard; bağımsız olarak Carl Löwig | Yunanca "bromos" (pis koku) | Alev geciktiriciler, ilaç sanayisi, sondaj sıvıları | Oda sıcaklığında sıvı olan iki elementten biridir (diğeri cıva).
William Ramsay ve Morris Travers | Yunanca "kryptos" (gizli) | Yüksek performanslı ampuller, fotoğraf flaşları | 1960-1983 arasında metre, kripton-86 ışığının dalga boyuyla tanımlandı.
Robert Bunsen ve Gustav Kirchhoff | Latince "rubidus" (koyu kırmızı) | Atom saatleri, özel optik, araştırma | Tayf çözümlemesiyle bulunan ilk elementlerdendir.
Adair Crawford; saf metali Humphry Davy | İskoçya'daki Strontian köyü | Havai fişekler, özel cam, stronsiyum atom saatleri | Havai fişeklerdeki parlak kırmızı rengi verir.
Johan Gadolin | İsveç'teki Ytterby köyü | LED fosforları, süper iletkenler, lazerler | Ytterby köyü dört elemente (itriyum, iterbiyum, terbiyum, erbiyum) adını verdi.
Martin Heinrich Klaproth | Farsça "zargun" (altın rengi) | Nükleer yakıt kılıfları, seramik, zirkon taşı | Nötronları çok az yuttuğu için reaktörlerde yakıt kılıfı olarak kullanılır.
Charles Hatchett; Heinrich Rose yeniden tanımladı | Yunan mitolojisinde Niobe (Tantalos'un kızı) | Süper iletken mıknatıslar (MR), jet motoru alaşımları | Çok düşük sıcaklıklarda süper iletken olan alaşımlar yapar.
Carl Wilhelm Scheele; saf metali Peter Jacob Hjelm | Yunanca "molybdos" (kurşun) | Yüksek dayanımlı çelikler, katalizör, yağlayıcılar | Bitkilerde azot bağlayan enzimlerin temel iz elementidir.
Carlo Perrier ve Emilio Segrè | Yunanca "technetos" (yapay) | Tıbbi görüntüleme (Tc-99m) | Laboratuvarda yapay olarak üretilen ilk elementtir.
Karl Ernst Claus | Rusya'nın Latince adı "Ruthenia" | Elektrik kontakları, katalizör, sabit diskler | Platin grubu metallerinden biridir.
William Hyde Wollaston | Yunanca "rhodon" (gül) | Araç katalitik konvertörleri, mücevher kaplaması | Ticari olarak en pahalı değerli metallerden biridir.
William Hyde Wollaston | Pallas asteroidi | Katalitik konvertörler, elektronik, hidrojen depolama | Kendi hacminin yüzlerce katı hidrojeni emebilir.
Antik çağlardan beri bilinir | Latince "argentum" | Mücevher, ayna, elektronik, fotoğrafçılık | Elektriği ve ısıyı en iyi ileten metaldir.
Friedrich Stromeyer | Yunanca "kadmeia" (çinko cevheri) | NiCd piller, pigmentler | Zehirli olduğu için birçok ülkede kullanımı kısıtlanmıştır.
Ferdinand Reich ve Hieronymus Theodor Richter | Tayfındaki çivit (indigo) mavisi çizgi | Dokunmatik ekranlar, LED'ler, lehim | Çok yumuşaktır; tırnakla çizilebilir.
Antik çağlardan beri bilinir | İngilizce "tin"; sembol Latince "stannum"dan | Teneke kaplama, lehim, bronz | Bronz, bakır ve kalay alaşımıdır.
Antik çağlardan beri bilinir | Latince "stibium" | Alev geciktiriciler, akü alaşımları, yarı iletkenler | Antik Mısır'da göz makyajında (sürme) kullanılmıştır.
Franz-Joseph Müller von Reichenstein | Latince "tellus" (Dünya) | Güneş panelleri (CdTe), yeniden yazılabilir optik diskler | Tellürlü ince film güneş panelleri yaygın bir teknolojidir.
Bernard Courtois | Yunanca "ioeides" (menekşe renkli) | Tiroit hormonları, antiseptik, tuz iyotlama | Isıtılınca katıdan doğrudan menekşe renkli buhara geçer.
William Ramsay ve Morris Travers | Yunanca "xenos" (yabancı) | Ksenon farlar, iyon iticiler, anestezi | Soygaz olmasına rağmen 1962'de ilk ksenon bileşiği elde edildi.
Robert Bunsen ve Gustav Kirchhoff | Latince "caesius" (gök mavisi) | Atom saatleri | Saniye, sezyum-133 atomunun salınımıyla tanımlanır.
Carl Wilhelm Scheele; saf metali Humphry Davy | Yunanca "barys" (ağır) | Röntgen için baryum yemeği, sondaj çamuru, yeşil havai fişek | Baryum sülfat, sindirim sisteminin röntgenle görüntülenmesinde kullanılır.
Carl Gustaf Mosander | Yunanca "lanthanein" (gizli kalmak) | Kamera lensleri, hibrit araç pilleri, petrol katalizörü | Lantanit serisine adını veren elementtir.
Jöns Jacob Berzelius ve Wilhelm Hisinger; bağımsız olarak Martin Klaproth | Ceres cüce gezegeni | Cam parlatma, çakmak taşı, katalitik konvertörler | Cüce gezegen Ceres'ten adını alır; Ceres 1801'de bulunmuştu.
Carl Auer von Welsbach | Yunanca "prasios" (pırasa yeşili) ve "didymos" (ikiz) | Güçlü mıknatıslar, yeşil-sarı cam, uçak motoru alaşımları | "Didim" adlı sanılan madde aslında praseodim ve neodimin karışımı çıktı.
Carl Auer von Welsbach | Yunanca "neos" (yeni) ve "didymos" (ikiz) | Rüzgâr türbini ve elektrikli araç mıknatıları, lazerler | Bilinen en güçlü kalıcı mıknatısların temelidir.
Jacob Marinsky, Lawrence Glendenin ve Charles Coryell | Yunan mitolojisinde Prometheus | Nükleer piller, ışıklı boyalar | Kararlı izotopu yoktur; doğada çok az bulunur.
Paul-Émile Lecoq de Boisbaudran | Samarskit minerali | Samaryum-kobalt mıknatısları, kontrol çubukları | Adını, bir maden subayının adını taşıyan mineralden dolaylı olarak alır.
Eugène-Anatole Demarçay | Avrupa kıtası | Floresan fosforlar, güvenlik mürekkepleri | Banknotlardaki bazı floresan güvenlik işaretlerinde kullanılır.
Jean Charles Galissard de Marignac | Kimyager Johan Gadolin | MR kontrast maddesi, nötron yakalama | MR taramalarında kontrast madde olarak kullanılır.
Carl Gustaf Mosander | Ytterby köyü | Yeşil fosforlar, manyetostriktif alaşımlar | Adını Ytterby'den alan dört elementten biridir.
Paul-Émile Lecoq de Boisbaudran | Yunanca "dysprositos" (ulaşılması zor) | Isıya dayanıklı mıknatıslar, kontrol çubukları | Ayrıştırılması çok zor olduğu için bu adı aldı.
Marc Delafontaine, Jacques-Louis Soret ve Per Teodor Cleve | Stockholm'ün Latince adı "Holmia" | Güçlü manyetik alan kutup parçaları, lazerler | Bilinen en yüksek manyetik momentlerden birine sahiptir.
Carl Gustaf Mosander | Ytterby köyü | Fiber optik yükselteçler, lazerler, pembe cam | İnternet kablolarındaki sinyali güçlendiren yükselteçlerde kullanılır.
Per Teodor Cleve | İskandinavya'nın eski adı "Thule" | Taşınabilir X-ışını kaynakları, lazerler | Kararlı lantanitlerin en az bulunanıdır.
Jean Charles Galissard de Marignac | Ytterby köyü | Çok hassas atom saatleri, lazerler | İterbiyum atom saatleri dünyanın en kararlı saatleri arasındadır.
Georges Urbain, Carl Auer von Welsbach ve Charles James | Paris'in Latince adı "Lutetia" | PET tarayıcı dedektörleri, petrol katalizörleri | Lantanitlerin sonuncusu ve en yoğunudur.
Dirk Coster ve George de Hevesy | Kopenhag'ın Latince adı "Hafnia" | Nükleer kontrol çubukları, işlemci yalıtkanları | Moseley'in atom numarası öngörüsüyle aranan elementlerdendir.
Anders Gustaf Ekeberg | Yunan mitolojisinde Tantalos | Cep telefonu kondansatörleri, cerrahi implantlar | Vücut dokularıyla uyumludur.
Juan José ve Fausto Elhuyar | İsveççe "tung sten" (ağır taş); sembol "wolfram"dan | Akkor ampul telleri, kesici uçlar, ağırlıklar | Tüm metaller arasında en yüksek erime noktasına sahiptir.
Walter Noddack, Ida Tacke ve Otto Berg | Latince "Rhenus" (Ren Nehri) | Jet motoru süper alaşımları, petrol katalizörleri | Doğada bulunan kararlı elementlerin keşfedilen sonuncusudur.
Smithson Tennant | Yunanca "osme" (koku) | Kalem uçları, elektrik kontakları | Bilinen en yoğun elementtir.
Smithson Tennant | Yunanca "iris" (gökkuşağı) | Bujiler, platin-iridyum alaşımları | Eski uluslararası kilogram prototipi platin-iridyum alaşımıydı.
Antonio de Ulloa (Avrupa'da); Güney Amerika yerlileri daha önce kullanmıştı | İspanyolca "platina" (küçük gümüş) | Katalitik konvertörler, mücevher, kemoterapi ilacı (sisplatin) | Kemoterapide kullanılan sisplatin, platin içerir.
Antik çağlardan beri bilinir | Latince "aurum" (parlayan şafak) | Mücevher, elektronik kontaklar, rezerv | Bir gram altın yaklaşık bir metrekarelik ince yaprağa dövülebilir.
Antik çağlardan beri bilinir | Roma tanrısı Merkür; sembol "hydrargyrum" (sıvı gümüş) | Eski termometreler, floresan lambalar | Oda sıcaklığında sıvı olan tek metaldir.
William Crookes | Yunanca "thallos" (yeşil filiz) | Özel optik cam, tıbbi görüntüleme | Çok zehirlidir; tayfındaki parlak yeşil çizgiyle bulundu.
Antik çağlardan beri bilinir | Latince "plumbum" | Akü plakaları, radyasyon kalkanları | "Plumber" (tesisatçı) sözcüğü, kurşun boru kullanan Romalılardan gelir.
Antik çağlardan beri bilinir | Almanca "Wismut" | Mide ilaçları, düşük erimeli alaşımlar, kozmetik | Ağır metaller arasında zehirliliği çok düşüktür.
Marie ve Pierre Curie | Marie Curie'nin vatanı Polonya | Statik giderici, uzay araçlarında ısı kaynağı | Marie Curie, elementi vatanı Polonya'nın adıyla adlandırdı.
Dale Corson, Kenneth MacKenzie ve Emilio Segrè | Yunanca "astatos" (kararsız) | Hedefli kanser tedavisi araştırmaları | Yer kabuğunda bir anda yalnızca çok az miktarda bulunduğu tahmin edilir.
Friedrich Ernst Dorn | Radyumdan türediği için "radon" | Yer altı suyu ve toprak araştırmaları | Kapalı mekânlarda birikirse akciğer kanseri riskini artıran radyoaktif bir gazdır.
Marguerite Perey | Fransa | - | Doğal elementlerin en kararsızlarındandır.
Marie ve Pierre Curie | Latince "radius" (ışın) | Eskiden ışıklı saat kadranı boyası | Eskiden ışıklı saat kadranlarında kullanıldı ve işçilere zarar verdi.
André-Louis Debierne | Yunanca "aktis" (ışın) | Nükleer tıp araştırmaları | Aktinit serisine adını verir; karanlıkta mavi parlar.
Jöns Jacob Berzelius | İskandinav gök gürültüsü tanrısı Thor | Gaz mantoları, nükleer yakıt araştırmaları | Uranyumdan daha bol olduğu için gelecekteki nükleer yakıt olarak araştırılır.
Kasimir Fajans ve Oswald Göhring; ardından Otto Hahn ve Lise Meitner | Yunanca "protos" (ilk) ve aktinyum | Araştırma | Aktinyuma bozunduğu için "aktinyumun atası" anlamında adlandırıldı.
Martin Heinrich Klaproth | Uranüs gezegeni | Nükleer enerji, tıbbi izotoplar | Radyoaktivite, 1896'da uranyum tuzlarında keşfedildi.
Edwin McMillan ve Philip Abelson | Neptün gezegeni | Araştırma | Uranyumdan sonra gelen ilk yapay (transuranyum) elementtir.
Glenn Seaborg ve arkadaşları | Plüton | Nükleer silahlar, uzay sondalarının ısı kaynağı | Voyager sondaları plütonyum-238 ile çalışır.
Glenn Seaborg ve arkadaşları | Amerika kıtası | Duman dedektörleri | Evlerdeki iyonlaşma tipi duman dedektörlerinde çok küçük miktarda bulunur.
Glenn Seaborg, Ralph James ve Albert Ghiorso | Marie ve Pierre Curie | Uzay araçlarında ısı kaynağı | Curie çifti onuruna adlandırıldı.
Glenn Seaborg, Stanley Thompson ve Albert Ghiorso | Berkeley, Kaliforniya | Daha ağır elementlerin sentezinde hedef | Tennessin sentezinde hedef malzeme olarak kullanıldı.
Glenn Seaborg ve ekibi | Kaliforniya | Nötron kaynakları, nem ölçümü | Çok küçük miktarlar bile güçlü bir nötron kaynağı olur.
Albert Ghiorso ve ekibi | Albert Einstein | Araştırma | İlk hidrojen bombası denemesinin kalıntılarında bulundu.
Albert Ghiorso ve ekibi | Enrico Fermi | Araştırma | Aynı denemenin kalıntılarında bulundu.
Albert Ghiorso, Glenn Seaborg ve ekibi | Dmitri Mendeleyev | Araştırma | İlk keşfinde yalnızca 17 atom elde edilmişti.
Dubna (JINR) ve Berkeley ekipleri | Alfred Nobel | Araştırma | Keşif önceliği yıllarca tartışıldı.
Albert Ghiorso ve ekibi | Ernest Lawrence (siklotronun mucidi) | Araştırma | Aktinit serisinin son elementidir.
Dubna (JINR) ve Berkeley ekipleri | Ernest Rutherford | Araştırma | İlk "transaktinit" (aktinitlerden ağır) elementtir.
Dubna (JINR) ve Berkeley ekipleri | Dubna kenti | Araştırma | Adını Rus nükleer araştırma merkezinin bulunduğu kentten alır.
Berkeley ekibi | Glenn Seaborg | Araştırma | Yaşarken adı verilen ilk elementtir.
GSI Darmstadt (Peter Armbruster, Gottfried Münzenberg) | Niels Bohr | Araştırma | Atom modelini geliştiren Niels Bohr'un adını taşır.
GSI Darmstadt | Hessen eyaletinin Latince adı "Hassia" | Araştırma | Adı, GSI'nin bulunduğu eyaletten gelir.
GSI Darmstadt | Lise Meitner | Araştırma | Nükleer fisyonun açıklanmasına katkı yapan Lise Meitner onuruna adlandırıldı.
GSI Darmstadt | Darmstadt kenti | Araştırma | Keşfedildiği kentin adını taşır.
GSI Darmstadt | Wilhelm Röntgen | Araştırma | X-ışınlarını bulan Röntgen'in adını taşır.
GSI Darmstadt | Nicolaus Copernicus | Araştırma | Kopernik'in adını taşır.
RIKEN, Japonya | Japonca "Nihon" (Japonya) | Araştırma | Asya'da keşfedilen ve adı konan ilk elementtir.
Dubna (JINR) ve Lawrence Livermore ekipleri | Georgy Flerov ve Flerov Nükleer Reaksiyonlar Laboratuvarı | Araştırma | "Kararlılık adası" kuramının sınandığı elementlerdendir.
Dubna (JINR) ve Lawrence Livermore ekipleri | Moskova bölgesi | Araştırma | Adı, Dubna'nın bulunduğu Moskova bölgesinden gelir.
Dubna (JINR) ve Lawrence Livermore ekipleri | Lawrence Livermore Ulusal Laboratuvarı | Araştırma | Adını keşfe katılan laboratuvardan alır.
Dubna (JINR), Oak Ridge ve Lawrence Livermore ortak çalışması | Tennessee | Araştırma | Berkelyum hedefi Oak Ridge'de üretildi.
Dubna (JINR) ve Lawrence Livermore ekipleri | Yuri Oganesyan | Araştırma | Yaşarken adı verilen ikinci elementtir; bilinen en ağır elementtir.
`.trim().split('\n');

const ROWS=RAW.map(l=>{const [who,origin,use,fact]=l.split(' | ');return{who,origin,use:use==='-'?'':use,fact}});
export const infoOf=z=>ROWS[z-1];

const METR={mass:e=>e.mass,rho:e=>e.rho,mp:e=>e.mp,en:e=>e.en};
const SORTED=Object.fromEntries(Object.entries(METR).map(([k,g])=>[k,ELEMENTS.map(g).filter(v=>v!=null).sort((a,b)=>a-b)]));
// Veri bulunan elementlerin yüzde kaçından büyük (0–100)
export function pctOf(e,k){
  const v=METR[k](e);if(v==null)return null;
  const a=SORTED[k];let n=0;for(const x of a)if(x<v)n++;
  return Math.round(n/(a.length-1)*100);
}
