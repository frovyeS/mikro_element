# Mikro Element

React + Vite tabanlı periyodik tablo keşif uygulaması.

## GitHub Pages yayını

Bu proje ham JSX/React kaynak kodu içerdiği için `main / (root)` üzerinden doğrudan yayınlanamaz. GitHub Actions, projeyi Vite ile derler ve yalnızca derlenmiş `dist/` klasörünü GitHub Pages'e gönderir.

1. Bu yama içindeki dosyaları, depodaki aynı yolların üzerine ekleyin/güncelleyin.
2. GitHub'da **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçin.
3. Değişiklikleri varsayılan dala commit edin.
4. **Actions** sekmesinde **Deploy Mikro Element to GitHub Pages** iş akışının başarılı olmasını bekleyin.

`package.json`, `src/style.css` ve diğer uygulama dosyaları korunmalıdır. `src/main.jsx` dosyası bu yamadaki düzeltilmiş sürümle değiştirilmelidir.

## Yerel geliştirme

```bash
npm install
npm run dev
```

## Özellikler

- 118 elementlik tablo düzeni ve arama
- Kategori renkleri ve filtreler
- Element detay paneli
- En fazla 5 elementle karşılaştırma
- CSV dışa aktarma
- Kompakt görünüm ve koyu tema

## Veri doğruluğu / sınırlamalar

Bu MVP'de element isimleri, semboller ve temel tablo konumları yer alır. Fiziksel/kimyasal nicel özellikler ve doğrulanmış elektron konfigürasyonları henüz tamamlanmamıştır. Elektron kabuğu paneli şematik gösterimdir.
