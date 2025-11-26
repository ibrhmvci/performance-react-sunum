---
id: sample
title: Örnek Bundle Analizi
---
---------------------------------------------

🎯 Hedefimiz

Docusaurus projesinin build çıktısını analiz edip hangi paketlerin ne kadar yer kapladığını görsel olarak görmek.

### 🔧 Adım 1: Paket Kurulumu

Terminalde proje dizinine geçip:

```bash
npm i --save-dev @types/webpack-bundle-analyzer
```

### ⚙️ Adım 2: Webpack Konfigürasyonuna Ekleme
Proje kökünde `plugins` klasörü oluşturuldu.Aşağıdaki bundleAnalyzerPlugin.js ile ön ayarlar tanımlandı.(docusaurus plugin ekleme yöntemi adımları izlendi.)
```jsx
// plugins/bundleAnalyzerPlugin.js
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

function bundleAnalyzerPlugin(context:any, options:any) {
  return {
    name: 'docusaurus-bundle-analyzer',
    configureWebpack(config:any, isServer:boolean) {
      if (!isServer) {
        return {
          plugins: [
            new BundleAnalyzerPlugin({
              analyzerMode: 'static',
              reportFilename: 'bundle-report.html',
              openAnalyzer: true, // build sonrasında otomarik olarak rapor açılacak
              generateStatsFile: true,
              statsFilename: 'bundle-stats.json'
            }),
          ],
        };
      }
      return {};
    },
  };
}

module.exports = bundleAnalyzerPlugin;
``` 
Ardından `docusaurus.config` dosyasında oluşturduğumuz dosyayı tanıttık.
```jsx
 plugins: [
    require.resolve('./plugins/bundleAnalyzerPlugin'),
  ],
```