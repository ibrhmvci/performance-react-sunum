---
id: webpack-setup
title:  Webpack ile Bundle Analizi
---
---------------------------------------

### 🔧 Kurulum
```bash
npm install --save-dev webpack-bundle-analyzer
```

### ⚙️ Kullanım
`webpack.config.js` dosyanıza eklenecek yapı:

```jsx

const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = {
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: 'server',   // 'static' seçeneğiyle HTML raporu oluşturabilirsiniz
      openAnalyzer: true,       // Tarayıcıda otomatik aç
      generateStatsFile: true,  // İstatistik JSON'u oluştur
    }),
  ],
};
```
