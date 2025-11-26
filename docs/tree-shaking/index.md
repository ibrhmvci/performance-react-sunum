---
id: index
title: Tree Shaking (Kullanılmayan Kodların Temizlenmesi)
---
-----------------------------------

## 🎯 Nedir?  
“Tree Shaking”, JavaScript bundle’larında **kullanılmayan kodların (dead code) derleme aşamasında elenmesi** anlamına gelir. <br/> ES2015 modül sistemi (`import`/`export`) sayesinde bundler’lar hangi kodun kullanılmadığını analiz edebilir. <br/>    
Bu metodun amacı: **daha küçük bundle**, **daha hızlı yükleme** ve **daha az işlenmesi gereken kod** === **"Daha iyi performans"**.
