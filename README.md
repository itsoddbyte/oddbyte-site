# Oddbyte Site

Oddbyte portföyü, laboratuvar notları ve açık kaynak build log sitesi (`itsoddbyte.pages.dev`).

## İçerik ve Yapı

- `index.html` — Portföy v2 (Labs) ana sayfası: Hero, İstatistikler, **Oddbyte Growth Engine** sistem haritası, **Savex**, **Social Media Research Agent**, **Oddbyte Skills Lab**, **Oddbyte MCP Lab**, Build Log, Hakkımda ve İletişim bölümleri
- `styles.css` — Aurora menü hover efektleri, spectral glass arka plan karoları, Labs kart diyagramları ve mobil uyumlu stiller (`prefers-reduced-motion` destekli)
- `script.js` — Progressive enhancement için `IntersectionObserver` tabanlı görünürlük dekorasyonu (JS olmadan da tüm içerik ve navigasyon çalışır)
- `oddbyte-character.webp`, `oddbyte-profile.webp` — Optimize edilmiş portföy görselleri
- `404.html`, `fork-before-talk.html`, `why-oddbyte.html` — Mevcut korunan yardımcı sayfalar ve notlar

## Değişiklik Geçmişi

Ayrıntılar için [CHANGELOG.md](./CHANGELOG.md) dosyasına bakın.

## Yerel Önizleme

Herhangi bir build adımı gerektirmez. Kök dizinden statik sunucuyla önizleyebilirsiniz:

```powershell
npx serve .
```

## Deploy

Statik HTML/CSS/JS. Bu depoyu Cloudflare Pages'e build komutu olmadan ve çıktı dizini olarak `/` ile bağlayın.
