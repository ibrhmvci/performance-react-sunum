---
id: ssr
title: SSR(Server Side Rendering) Dikkat Noktaları
---
-------------------------------

- **`React.lazy`** SSR desteklemez; sunucu tarafında bir `Suspense` fallback ile birlikte kullanılamaz.

- SSR için **`@loadable/component`** veya framework-specific dinamik import çözümü  gereklidir.<br/> örnek: Next.js `next/dynamic`

- Server-side rendering + code splitting = doğru chunk haritalama gerektirir.<br/>

Bu iki tekniği bir araya getirdiğimizde, kritik bir problem ortaya çıkar 👇
>⚠️ Sunucu hangi kodun hangi bundle’a (chunk’a) ait olduğunu bilmek zorundadır,
aksi halde istemci (client) tarafında hydration süreci başarısız olur.

### 🧩 Çözüm: Chunk Haritalama (Chunk Mapping)

Webpack veya Next.js, SSR için **“hangi bileşen hangi bundle’da”** bilgisini içeren bir **harita** üretir.
Bu harita, **manifest.json** veya **react-loadable-manifest.json** gibi bir dosyada tutulur.
Bu nedenle SSR + Code Splitting kombinasyonu otomatik olarak güvenli çalışır,
ancak **custom SSR senaryolarında (express, react-loadable, vite-ssr vs.)
manifest eşlemesi elle yapılmalıdır**.
```js
{
  "./src/components/Chart.js": {
    "id": 12,
    "files": [
      "static/chunks/components_Chart.js"
    ]
  }
}
```
Bu dosya sayesinde SSR motoru (örneğin @loadable/server veya Next.js iç motoru)
render sırasında doğru JS dosyalarını `<script>` olarak HTML içine enjekte eder: