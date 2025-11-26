---
id: summary
title: 🔧 Tree Shaking Özet ve İpuçları
---
-----------------------------------

✅ **ESM kullanın**  
**`import` / `export` sözdizimi tree-shaking için zorunludur**.  
CommonJS (`require`) yapısı tree-shaking’i desteklemez.

---

✅ **Yan etkileri doğru yönetin (Side Effects)**  
Tree-shaking’in yanlışlıkla CSS veya polyfill dosyalarını atmasını önlemek için `package.json` içinde şu yapı kullanılmalıdır:

```json
"sideEffects": ["*.css", "*.scss"]
```

✅ **Modüler import kullanın**

Kütüphaneleri bütün olarak değil, sadece gereken parçayı import edin:
```js
import get from 'lodash/get';
```

Bu yaklaşım, gereksiz kodun bundle’a dahil olmasını engeller.

✅ **Barrel dosyalardan kaçının**

Çok sayıda **`export *`** from içeren dosyalar tree-shaking’in etkinliğini düşürür.
Her bileşeni doğrudan import etmek daha verimlidir.

✅ **Bundle analiz araçlarını kullanın**

**Webpack Bundle Analyzer** veya **Vite Visualizer** gibi araçlarla hangi modüllerin büyük yer kapladığını tespit edin.
Bu analiz, optimizasyon stratejilerinizi belirlemede kritik öneme sahiptir.