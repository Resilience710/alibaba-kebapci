# Firebase Database Structure

## 🔥 Firestore Collections

### restaurants
- id
- name
- description
- location (lat, lng)
- phone
- whatsapp
- instagram

---

### gallery
- id
- type (image / video)
- url
- order

---

### menu
- id
- title
- description
- price
- image
- category

---

### reviews (opsiyonel cache)
- id
- name
- rating
- comment
- date

---

## 📁 Storage
- /images/gallery/
- /images/menu/
- /videos/

---

## ⚡ Notlar
- Menü API yerine QR redirect olabilir (phase 1)
- Google Reviews API yerine embed + link önerilir