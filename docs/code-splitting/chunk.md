---
id: chunk
title: Chunking Stratejileri (Webpack SplitChunks)
---
-------------------------------

`SplitChunksPlugin` ile vendor/commons ayırma kuralları belirlenir. Örnek temel config:
```jsx
optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: 'vendors',
        chunks: 'all',
      },
      common: {
        minChunks: 2,
        name: 'common',
        priority: 10,
      },
    },
  },
},

```
**İpuçları**

- `minSize` ve `minChunks` ile küçük gereksiz chunk’ların oluşmasını engelleyin.
- Büyük third-party kütüphaneleri (örn. `chart.js`, `mapbox`) ayrı vendor chunk’ına almak, giriş bundle’ını hafifletir.