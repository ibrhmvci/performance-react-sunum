---
id: tips
title: Tips & Tricks
---
-------------------------------

1. **Önce ölç, sonra böl**: Profiler + bundle analizinden başlayın. (Önemsiz splitting, ters etki yapabilir.)

2. **Rota bazlı splitting ile başlayın**. Kullanıcıların ilk gördüğü sayfalar önceliklendirilir.

3. **Büyük kütüphaneleri `dinamik import` ile izole et**. Örn. const Chart = lazy(() => import('./heavy-chart'));

4. **Vendor chunk’ı düzgün yapılandır**. Sık değişmeyen paketlar varsa ana bundle’dan ayrılmalı. 

5. **Prefetch ile kullanıcı akışını öngörün**. Ör: “Kullanıcı profili sayfasına ulaştığında büyük bir editor yükleniyorsa” — profile link hover’ında prefetch tetikleyin. 

6. **SSR için `@loadable/component` veya `Next.js dynamic` kullanın**. React.lazy SSR’de doğru çalışmaz. 

7. **Chunk sayısını dengede tutun**. Çok fazla küçük chunk oluşturmaktan kaçının — HTTP/2 olsa bile overhead vardır.
