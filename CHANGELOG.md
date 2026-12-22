# Changelog

Bu dosya `itsoddbyte/oddbyte-site` deposundaki önemli değişiklikleri kayıt altına alır.

## [v2.0.0] - 2026-12-21 (`feat/portfolio-v2`)

### Added
- **Oddbyte Skills Lab** ve **Oddbyte MCP Lab** kartları için özel CSS diyagramları ve mobil uyumlu Labs düzeni (`styles.css`, `index.html`).
- Hero ve Growth Engine sistem haritası için düşük maliyetli **spectral glass** karo arka plan katmanı.
- Üst navigasyon bağlantıları için CSS tabanlı **aurora hover / focus-visible** efekti (`prefers-reduced-motion` destekli).

### Changed
- Üst istatistik şeridinden `TR / ÖNCE YEREL` kaldırıldı; 3 sütunlu dengeli düzene geçildi.
- `02 / BUILD LOG` bölümü yerine Substack (`https://substack.com/@itsoddbyte`) bağlantılı **`02 / DISPATCH`** e-posta bülteni bölümü eklendi; üst menü (`Bülten`), Hero bağlantısı ve Footer (`SUBSTACK`) güncellendi.
- Üst soldaki `◒` karakteri yerine Oddbyte paletine (`#a934ff`, `#cfef3e`) uygun özgün geometrik piksel/altıgen inline SVG logo eklendi.
- Tüm butonlar, bağlantılar, istatistik hücreleri, proje/lab kartları ve build log satırları için hover mikro-animasyonları eklendi (`@media (hover: hover)` ve `prefers-reduced-motion` uyumlu).
- Alt iletişim (`--acid`) alanındaki başlık `Ship weird. / Break less.` olarak güncellendi.
- Hero mor **spectral glass** gradyan arka planına daha akıcı 4 fazlı ışık/derinlik animasyonu (`spectral-light-drift`, `9s`) eklendi.
- Giriş karakteri (`oddbyte-character.webp`) için yumuşak süzülme + mor parlaklık nefesi (`mascot-float`, `5.2s`) ve hover tepkisi eklendi (`prefers-reduced-motion` destekli).
- `index.html` portföy v2 yapısına güncellendi (Türkçe-öncelikli başlıklar, proje kartları, build log, hakkımda ve iletişim bölümleri).
- `styles.css` yeni spectral glass, lab diyagramları ve responsive kurallarla genişletildi.
- `script.js` yalnızca progressive decoration için `IntersectionObserver` mantığına sadeleştirildi.
- `README.md` güncel portföy v2 yapısını ve yerel önizleme adımlarını yansıtacak şekilde güncellendi.

### Fixed
- Mobil (`390px` ve altı) görünümde Hero `<h1>` (`"dönüştürüyorum."`) metninin sağ kenardan kesilmesini önlemek için `@media (max-width: 900px)` içinde `font-size: clamp(38px, 11.2vw, 68px)` düzeltmesi yapıldı (onaylı masaüstü tasarımı değişmedi).

### Preserved
- Mevcut `404.html`, `fork-before-talk.html`, `why-oddbyte.html`, `oddbyte-character.png` ve `oddbyte-profile.png` dosyaları değiştirilmeden korundu.
- Optimize edilmiş `oddbyte-character.webp` ve `oddbyte-profile.webp` varlıkları korundu.
