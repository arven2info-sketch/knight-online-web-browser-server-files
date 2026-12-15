# Knight Online Tarayıcı Oyunu (Ares) — R10Dev Web İstemcisi

R10Dev için hazırlanan bu proje, **Knight Online Ares** deneyimini web tarayıcısına taşıyan bir oyun arayüzü ve web istemcisi sunar. İndirme gerektirmeyen tarayıcı deneyimi; ana sayfa, launcher, oyun ekranı, envanter ve mağaza bölümlerini bir araya getirir.

![R10Dev Knight Online Ares tarayıcı oyunu ekran görüntüsü](docs/images/knight-online-ares-browser-game.png)

## Proje bağlantıları

- **R10Dev web sitesi:** https://r10dev.net
- **GamerPG topluluk forumu:** https://forum.gamerpg.net/

## Öne çıkanlar

- Knight Online Ares sunucusu için tarayıcı tabanlı web arayüzü
- Oyun başlatıcısı ve oyun ekranı
- Envanter, mağaza ve yönetim arayüzleri
- Harita, karakter, eşya, efekt ve arayüz kaynakları
- HTML, CSS ve JavaScript tabanlı istemci

## Proje yapısı

- `index.html` — ana sayfa ve giriş arayüzü
- `launcher.html` — oyun başlatıcısı
- `oyun.html` — tarayıcıdaki oyun ekranı
- `envanter.html`, `magaza.html` — envanter ve mağaza sayfaları
- `src/` — istemci, oyun ve arayüz JavaScript modülleri
- `dist/js/` — Vite derlemesinin ürettiği sürümlenmiş tarayıcı paketleri
- `assets/`, `k2d/` — oyun ve arayüz kaynakları
- `vendor/` — istemcinin kullandığı üçüncü taraf kütüphaneler

## Yerel çalıştırma

Dosyaları bir web sunucusu üzerinden yayınlayın; tarayıcı modülleri, `fetch` ve Service Worker özellikleri nedeniyle doğrudan `file://` adresinden açmak yerine `localhost` veya HTTPS kullanın. Supabase istemci ayarları `js/config.js` dosyasında bulunur. Tarayıcıda kullanılan `anon` anahtarı gizli anahtar değildir; veritabanı tabloları ve depolama erişimleri RLS politikalarıyla korunmalıdır. `service_role` anahtarını istemci koduna koymayın.

## Lisans ve kullanım

Bu depoya ayrıca bir lisans dosyası eklenmemiştir. İçeriğin yeniden kullanım koşulları belirtilene kadar, GitHub’da herkese açık olması tek başına kullanım veya yeniden dağıtım izni vermez. Üçüncü taraf kütüphaneler ve oyun kaynakları kendi lisanslarına tabi olabilir.
