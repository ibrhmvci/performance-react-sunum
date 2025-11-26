---
id: samples
title: Örnekler
---
-------------------------------

## Route odaklı Lazy-loading

```jsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading page…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
```


**Tavsiye**: rota bazlı `lazy loading`, genelde uygulama için en etkili ilk adımdır.
İlk aşamada sadece ilgili sayfaların yüklenmesi proje bundle size üzerinde 
yüksek bir kazanç sağlayacaktır.
## Basit Örnek: Component-level (React.lazy + Suspense)

```jsx
// components/ChartWrapper.jsx
import React, { Suspense, lazy } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));

export default function ChartWrapper() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Suspense fallback={<div>Loading chart…</div>}>
        <HeavyChart />
      </Suspense>
    </div>
  );
}
```
**Not:** `React.lazy` yalnızca client-side component lazy-loading içindir. SSR kullanıyorsanız (Next.js veya custom SSR) `@loadable/component` veya `next/dynamic` tercih edilmelidir.


