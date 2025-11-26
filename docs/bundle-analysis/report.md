---
id: report
title: 🔬 Rapor Nasıl Okunur ?
---
---------------------------------------
### 📊 Rapor

Derleme tamamlandığında, tarayıcıda etkileşimli bir treemap görünür:

- **Büyük dikdörtgenler** → büyük dosyaları

- **Renkler** → modül kümelerini

- **Hover** → modül boyutu + içeriğini gösterir


| 📊 Gözlem | 💡 Yorum |
|-----------|----------|
| **react-dom** veya **moment** çok büyük | Alternatif hafif kütüphaneler (**dayjs**, **preact**) değerlendirilebilir. |
| Çok sayıda tekrar eden **node_modules** | Lazy loading veya dynamic import eksikliği olabilir. |
| **icons** veya **images** fazla yer kaplıyor | Tree-shaking destekli ikon kütüphaneler (**lucide-react**, **heroicons**) tercih edin. |
| **lodash** tek parça olarak import edilmiş | `import get from 'lodash/get'` gibi seçici importlar kullanın. |
