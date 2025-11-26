---
id: perfops
title: Lazy Loading > Prefetch vs Preload (ne zaman kullanılmalı)
---
-------------------------------

- **`prefetch`** --- Daha düşük öncelikli bileşenleri, önbelleğe alma amaçlı kullanılır. Tarayıcı idle olduğunda (future navigations) indirilir . 


- **`preload`** --- Kritik kaynakların hemen indirilmesini talep eder (yükleme sırasında yüksek öncelik).

**Dikkat** : **Prefetch**, kullanıcının muhtemel bir sonraki adımında iş görür.
**Preload**'u yalnızca gerçekten kritik kaynaklar için kullanmaya dikkat edilmelidir; aşırı preload ağ rekabeti yaratır. <br/>