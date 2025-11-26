---
id: advanced
title: Advanced Webpack Magic Comments
---
-------------------------------

Webpack, import() içinde magic comment’leri destekler. Bunlar chunk isimlendirme, fetch önceliği gibi kontroller sağlar:

```jsx
// chunk name + prefetch (tarayıcı idle olduğu zaman fetch edilir)
const LazyComp = lazy(() => import(
  /* webpackChunkName: "checkout" */
  /* webpackPrefetch: true */
  './Checkout'
));
```

**webpackChunkName**: üretimde daha okunabilir dosya isimleri sağlar.

**webpackPrefetch**: true: tarayıcı idle olduğunda indirebilir (fırsat halinde).

**webpackPreload**: true: kritik kaynaklar için hemen preload talebi yaratır (yüklemenin önceliği artar).

**Uyarı & Not**: Magic comment kullanımı, bundler varyasyonlarına ve sürüm farklılıklarına bağlı olarak değişebilir. (Bazı Webpack sürüm/konfigürasyonlarında davranış değişebilir).