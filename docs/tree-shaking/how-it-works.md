---
id: how-it-works
title: Çalışma Prensibi
---
-----------------------------------

Tree Shaking mantığı şu adımlar üzerine kuruludur:

1. **Statik analiz** — ES Module yapısı sayesinde bundler hangi modüllerin ve export’ların kullanıldığını çıkarır. 

<br/>

2. **unusedExports** — Kullanılmayan export’lar işaretlenir ve çıkarılabilir hale gelir.  

<br/>

3. **sideEffects** — Paketlerde yan etkisiz modüller olduğunu belirtmek (`"sideEffects": false`) bundler için elimizde kodu güvenli şekilde temizleme fırsatı yaratır.  

<br/>

4. **Dead Code Elimination (DCE)** — Minifier (örneğin Terser) yardımı ile gerçekten kullanılmayan kod parçaları kaldırılır.
