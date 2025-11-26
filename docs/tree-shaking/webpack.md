---
id: webpack
title: Webpack / Bundler Ayarları
---

-----------------------------------

Webpack config üzerinde :
```js
module.exports = {
  mode: 'production',              // üretim modunda build alınmalı
  optimization: {
    usedExports: true,            // kullanılmayan export’ları işaretle
    sideEffects: false,             // paket içerisindeki sideEffects ayarına bak
  },
};
```
ve package.json içinde : 
```js
{
  "sideEffects": false
}
```
Bu ifade, **“bu paket içindeki tüm modüller yan etkisizdir”** anlamına gelir bu yüzden dikkatli kullanılması gerekmektedir çünkü bazı kütüphaneler sayfa içerisinde aktif kullanılmamış olsa bile sadece import edilmesiyle sayfayı etkileyebilmektedir ve yanlış **sideEffects** kullanım sayfanın düzgün çalışmamasına sebep olacaktır.