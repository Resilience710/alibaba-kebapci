# System Architecture

## 🌐 Genel Mimari

[ User ]
   ↓
[ Frontend (Next.js) ]
   ↓
[ Firebase ]
   ├── Firestore (data)
   ├── Storage (media)
   ↓
[ External Services ]
   ├── Google Maps
   ├── WhatsApp
   ├── Instagram

---

## 🔄 Data Flow

User → Website →
- Menü → Firebase / QR
- Galeri → Firebase Storage
- Konum → Google Maps
- Mesaj → WhatsApp redirect

---

## ⚡ CDN
- Vercel Edge Network

---

## 🔐 Güvenlik
- Firebase rules
- API key restriction

---

## 🚀 Ölçeklenebilirlik
- Stateless frontend
- Serverless backend
- Kolay SaaS dönüşümü

---

## 🔮 Future Expansion

- Online sipariş sistemi
- Reservation system
- Admin dashboard
- Multi-restaurant SaaS