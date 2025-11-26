---
id: how-it-works
title: 🧠 Module Federation Temel Kavramlar ve Çalışma Mantığı
---
---------------------------
| Kavram | Açıklama |
|--------|----------|
| **Host / Container** | Diğer uygulamalardan modül tüketen uygulama. |
| **Remote / Expose** | Kendi modülünü dışa açan uygulama. Dışa açılan uygulama veya parçası. |
| **Shared** | Ortak bağımlılıklar (örneğin react, lodash) — tekil olarak yüklenip, tekrar yüklenmesi engellenir. |
| **Manifest / Runtime / Plugin System (v2.0)** | Yeni nesil Module Federation sürümleri, tip-yardımcıları, manifest yapılarını, runtime plugin sistemlerini içeriyor. |

---
## ⚙️ Basit Yapı
```plaintext
microfrontends/
├── host/        → Ana uygulama (Dashboard)
├── marketing/   → Remote 1
└── auth/        → Remote 2

```
## Webpack Konfigürasyonu

Bu konfigürasyonda `host` uygulamasının `marketing` ve `auth` uygulamarından modül tüketmek üzere yapılandırıldığını görmekteyiz.
# 🏠 host/module-federation.config.js
```js
new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    marketing: 'marketing@http://localhost:3001/remoteEntry.js',
    auth: 'auth@http://localhost:3002/remoteEntry.js',
  },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
});
```
# 🌍 marketing/webpack.config.js
```js
new ModuleFederationPlugin({
  name: 'marketing',
  filename: 'remoteEntry.js',
  exposes: {
    './MarketingApp': './src/bootstrap',
  },
  shared: ['react', 'react-dom'],
});
```