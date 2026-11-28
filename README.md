# Mikro Element

118 elementlik, mobil ve masaüstü için tasarlanmış periyodik tablo uygulaması. React + Vite ile yazıldı; GitHub Pages'e otomatik yayınlanır.

## Özellikler

- Tablo, liste ve karşılaştırma görünümleri (mobilde alt sekme çubuğu, masaüstünde üst menü)
- Arama: ad, sembol, atom numarası veya kategori (Türkçe karakterlerden bağımsız). `/` tuşu aramaya odaklanır
- Renklendirme: kategori, elektron bloğu, fiziksel hâl, elektronegatiflik, atom kütlesi, erime noktası, yoğunluk
- Kategori, blok ve hâl filtreleri
- Element ayrıntısı: kütle, grup, periyot, erime/kaynama noktası, yoğunluk, elektronegatiflik, keşif yılı, elektron dizilimi ve Bohr modeli
- En fazla 5 elementi yan yana karşılaştırma; CSV indirme ve panoya kopyalama
- Açık, koyu ve sistem teması; °C / K / °F birimi; kompakt tablo (ayarlar menüsünden)
- Klavye: ok tuşlarıyla tabloda gezinme, `Esc` ile kapatma
- Çevrimdışı çalışabilir (hizmet çalışanı) ve ana ekrana eklenebilir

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
