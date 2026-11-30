# Mikro Element

118 elementlik, mobil ve masaüstü için tasarlanmış periyodik tablo uygulaması. React + Vite ile yazıldı; GitHub Pages'e otomatik yayınlanır.

## Özellikler

- Tablo, liste, karşılaştırma, Tarihçe ve Laboratuvar görünümleri (mobilde alt sekme çubuğu, masaüstünde üst menü)
- Arama: ad, sembol, atom numarası veya kategori (Türkçe karakterlerden bağımsız). `/` tuşu aramaya odaklanır
- Renklendirme: kategori, elektron bloğu, fiziksel hâl, elektronegatiflik, atom kütlesi, erime noktası, yoğunluk
- Kategori, blok ve hâl filtreleri
- Element ayrıntısı: kütle, grup, periyot, erime/kaynama noktası, yoğunluk, elektronegatiflik, keşif yılı, elektron dizilimi ve Bohr modeli
- Ücretsiz planda 5, Plus planda 15 elementi yan yana karşılaştırma; CSV indirme ve panoya kopyalama
- Açık, koyu ve sistem teması; °C / K / °F birimi; kompakt tablo (ayarlar menüsünden)
- Klavye: ok tuşlarıyla tabloda gezinme, `Esc` ile kapatma
- Çevrimdışı çalışabilir (hizmet çalışanı) ve ana ekrana eklenebilir

## Planlar

- **Ücretsiz:** tablo, liste, renk haritaları, her element için 1 görsel, Tarihçe (tarihî periyodik sistemler), 5 elemente kadar karşılaştırma.
- **Plus:** her element için 3 görsel (örnek, kristal yapı, elektron bulutu), 15 elemente kadar karşılaştırma, zengin bilgi (keşfeden, ismin kökeni, kullanım alanları, animasyonlu karne).
- **Premium:** Plus + 3D Sanal Laboratuvar (beta): birinci şahıs gezinti, malzemeleri eline alıp düzenek kurma (ilk görev: damıtma).

Ödeme altyapısı yoktur; plan seçimi test amaçlıdır ve yalnızca cihazda saklanır (`src/plans.js`, `App.jsx` içindeki `plan` durumu).

## GitHub Pages yayını

1. ZIP'i çıkarın ve içindeki **tüm dosya ve klasörleri** (`.github`, `public`, `src` dahil) GitHub deposunun ana dizinine yükleyin.
2. **Settings → Pages → Build and deployment → Source** bölümünde **GitHub Actions** seçin.
3. **Actions** sekmesinde "Deploy Mikro Element to GitHub Pages" iş akışının yeşil tik almasını bekleyin.

## Yerel geliştirme (isteğe bağlı)

```bash
npm install
npm run dev
```

## Veri notu

Değerler standart referans tablolarından derlenmiştir. Kararsız elementlerde atom kütlesi, en uzun ömürlü izotopun kütle numarasıdır ve köşeli parantezle gösterilir. 104 ve üzeri elementlerin dizilimi ile özellikleri büyük ölçüde teoriktir. Bilinmeyen değerler "—" olarak gösterilir. Kritik kullanımlarda IUPAC veya NIST değerlerini esas alın.
