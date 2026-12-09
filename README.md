# Antrenman Günlüğü — iPhone kurulumu

Uygulama tek bir web uygulamasıdır (PWA). Bir kez bir HTTPS adresinden açılıp
ana ekrana eklenince internetsiz çalışır; veriler yalnızca iPhone'unda saklanır.

## 1. Dosyaları yayınla (bir kez, ücretsiz) — GitHub Pages
1. github.com'da hesap aç / giriş yap → **New repository** → ad: `antrenman` → **Public** → Create.
2. **Add file → Upload files** ile bu klasördeki şu dosyaları yükle:
   `index.html`, `sw.js`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png` → **Commit**.
3. **Settings → Pages → Branch: main / (root) → Save**. 1–2 dakika sonra adres:
   `https://KULLANICI-ADIN.github.io/antrenman/`

## 2. iPhone'a ekle
1. Adresi **Safari**'de aç.
2. **Paylaş** → **Ana Ekrana Ekle** → **Ekle**.
3. Bundan sonra uygulamayı daima ana ekrandaki simgeden aç (veriler o simgeye bağlıdır).

## 3. Yedekleme
- Ayarlar → **Yedek dosyası oluştur** → “Dosyalar'a Kaydet” → iCloud Drive.
- Geri yükleme: Ayarlar → **Yedek dosyasından geri yükle**.
- Haftada bir yedek almanı öneririm; 7 günü geçince uygulama hatırlatır.

## Güncelleme
Yeni sürümde aynı dosyaları depoya tekrar yükle; uygulama internete bağlandığında
kendini günceller. Verilerin silinmez.

## Proje durumu (Aralık 2026)
Sürüm 1.1.0 — kullanımda, geliştirme şimdilik durduruldu.

- Uygulama adresi: https://z0r0oo.github.io/Antrenman/
- Uygulama dosyaları: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-*.png`
- `docs/telefon-gorunumu.png`: ekranların telefon görünümü (değerler örnektir)
- `tests/`: Playwright ile otomatik testler (iPhone 14 ekranı). Çalıştırmak için klasörde
  `python3 -m http.server 8765` başlatıp `node tests/temel-testler.js` ve `node tests/koc-testleri.js`.

Geliştirmeye devam etmek istediğinde yeni bir Claude oturumunda bu depoyu seçmen yeterli.
