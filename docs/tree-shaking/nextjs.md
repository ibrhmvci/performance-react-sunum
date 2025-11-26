---
id: nextjs
title: Next.js ve Turbopack İyileştirmeleri
---

-----------------------------------

Next.js ekibi, **Turbopack** ile birlikte gelen paketleme (bundling) geliştirmelerine ek olarak, hem **Pages Router** hem de **App Router** yapısında genel **derleme (build)** ve **üretim (production)** performansını önemli ölçüde iyileştirdi.

---
### ⚙️ Tree-Shaking Optimizasyonu

Yeni sürümlerde, **Server** ve **Client Components** arasındaki sınırda yapılan bir optimizasyon sayesinde, **kullanılmayan export’lar otomatik olarak tree-shake** ediliyor.

Bu sayede:

> Artık bir `Icon` bileşenini `use client` etiketi olan bir dosyadan import ettiğinizde, aynı dosyada tanımlı olan diğer ikonlar bundle’a dahil edilmiyor.

---
### 📉 Gerçek Dünya Testi

> Örnek: [react-aria-components](https://react-spectrum.adobe.com/react-aria-components/) kütüphanesi üzerinde yapılan testlerde, bu yeni tree-shaking optimizasyonu ile **üretim bundle boyutu %51.3 oranında azaldı.**

---

### ⚠️ Dikkat Edilmesi Gereken Nokta

Bu optimizasyon **barrel files** ile henüz çalışmamaktadır.<br/>
Barrel file:
> “Bir klasördeki tüm export’ları tek bir dosyada toplamak için oluşturulan ara dosyadır.”

```js
// components/index.ts (barrel file)
export * from './Button';
export * from './Card';
export * from './Modal';

```

**Barrel file kullanıldığında**:

Bundler (webpack, vite, rollup) çoğu zaman **“hangi export’un gerçekten kullanıldığını”** anlayamaz.

Çünkü <b>export *</b> ifadesi tüm modülleri **tek bir namespace** altında birleştirir.

**Sorun**:

Sen sadece Button’ı kullansan bile, Card ve Modal da bundle’a girer.

**Çözüm:**

Ancak geçici bir çözüm olarak, **`optimizePackageImports`** konfigürasyonu ile bu davranışı elle yönetebilirsiniz.

```ts title="next.config.ts"
module.exports = {
  experimental: {
    optimizePackageImports: ['package-name'],
  },
};