# Aslanbaş Medya

Yeşil, krem ve adaçayı paletiyle hazırlanmış duyarlı statik ajans sitesi.

## Önizleme

Dosyaları bir statik HTTP sunucusuyla açın. Örneğin proje dizininde:

```sh
npx serve . --listen 4173
```

Ardından http://localhost:4173 adresini açın. Derleme veya uygulama bağımlılığı gerekmez. Vercel için mevcut `cleanUrls` ayarı korunmuştur.

## Sayfalar

- `index.html`: hizmetler, panel önizlemesi, süreç, sık sorulan sorular ve iletişim.
- `marka.html`, `bireysel.html`, `isletme.html`: hedef kitleye özel hizmet sayfaları.
- `css/modern.css`, `js/modern.js`: güncel tasarım ve etkileşimler.
- `assets/images`: marka ve hizmet görselleri.

Panel bölümü temsili, etkileşimli bir arayüzdür; gerçek hesap verisi veya çalışan bir yönetim sistemi içermez. İletişim formu WhatsApp mesaj taslağı açar; gönderim kullanıcı tarafından WhatsApp içinde tamamlanır. Sunucuya form verisi kaydedilmez.

Önceki `css/style.css`, `js/script.js` ve video dosyası korunmuştur; yeni sayfalarda kullanılmaz.
