# 🛒 Multi-Step Checkout Form

A multi-step checkout flow built with React, React Hook Form, Yup, and React Router v6. Simulates a real-world e-commerce order process — personal information on step one, delivery details on step two, and a confirmation screen on completion. Designed to practice form state persistence across routes, schema-based validation, and progress-aware UI.

🇹🇷 Türkçe açıklama aşağıda / Turkish description below

---

## 🚀 Features

- 🪜 Two-step checkout flow with a shared progress indicator
- 💾 Step one form data persisted in state — going back does not reset the form
- ✅ Per-step Yup schema validation with `onTouched` mode for clean UX
- 🔒 Next/Submit buttons disabled until all fields in the current step are valid
- 🧭 React Router v6 — each step has its own URL (`/`, `/steptwo`, `/success`)
- 📦 Order summary with itemized pricing on the delivery step
- 🎉 Success screen with a randomly generated order number
- 📱 Responsive layout — works on mobile and desktop
- 🧩 Shared `Header` component with dynamic step indicators across all pages

---

## 🛠️ Tech Stack

- **React** — UI library
- **React Router v6** — Client-side routing and navigation
- **React Hook Form** — Form state management and validation
- **Yup** — Schema-based validation
- **@hookform/resolvers** — Yup integration for React Hook Form
- **Tailwind CSS** — Utility-first styling
- **Vite** — Build tool and development server

---

## 🧠 Architecture & Design Decisions

### Separate Yup Schemas Per Step

Both validation schemas (`stepOneSchema`, `stepTwoSchema`) are co-located in a single `schemas/schema.js` file. This keeps validation logic out of the components and makes each schema easy to modify independently without touching any UI code.

### Form Data Persistence Across Steps

`stepOneData` is stored in `App.jsx` state and passed down to `StepOne` as `defaultValues`. This means if a user navigates back from step two, their previously entered data is preserved in the form — a critical UX detail that's easy to overlook.

### `onTouched` Validation Mode

Both forms use `mode: "onTouched"` — validation runs after the user has interacted with a field and moved away from it. This prevents showing errors before the user has had a chance to type, which feels more natural than `onChange` or `onBlur` alone.

### `isCompleted` State for Progress Tracking

A shared `isCompleted` object (`{ stepone: boolean, steptwo: boolean }`) is lifted to `App.jsx` and passed to every route. The `Header` component reads this state to render the correct visual step — filled circle, checkmark, or inactive — without any duplicated logic.

### Header as a Shared, Stateless Component

The `Header` component is purely presentational. It receives `isCompleted` as a prop and derives everything it needs to display — current step, completed steps, and styling — from that single object. It doesn't own any state of its own.

### URL-Driven Navigation

Each step lives at its own URL (`/`, `/steptwo`, `/success`). Navigation between steps is handled by React Router's `useNavigate`. This means users can use the browser back button naturally, and the URL always reflects where they are in the flow.

### Random Order Number on Success

The success screen generates a random 6-digit order number using `Math.floor(Math.random() * 900000) + 100000`. While not production-grade, it gives the confirmation screen a realistic feel during development and practice.

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/mertkaya20/multi-step-checkout.git
cd multi-step-checkout

# Install dependencies
npm install

# Start the development server
npm run dev
```

App will be running at `http://localhost:5173`

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx      # Shared progress indicator shown on all steps
│   ├── StepOne.jsx     # Step 1 — Personal information form
│   ├── StepTwo.jsx     # Step 2 — Delivery details + order summary
│   └── Success.jsx     # Order confirmation screen
├── schemas/
│   └── schema.js       # Yup validation schemas for step 1 and step 2
└── App.jsx             # Root component — routing, shared state
```

---

## 🔄 Application Flow

```
App loads → Step 1 (/)
    │
    ▼
User fills name, email, phone → isValid = true
    │
    ▼
Click "İleri" → stepOneData saved → isCompleted.stepone = true → navigate("/steptwo")
    │
    ▼
Step 2 (/steptwo) — address, city, postcode + order summary
    │
    ▼
Click "Siparişi Tamamla" → isCompleted.steptwo = true → navigate("/success")
    │
    ▼
Success (/success) — checkmark + random order number shown
```

---

## ✅ Validation Rules

### Step 1 — Personal Information

| Field     | Validation                                |
| --------- | ----------------------------------------- |
| Full Name | Required                                  |
| Email     | Required, valid email format              |
| Phone     | Required, must match `05XXXXXXXXX` format |

### Step 2 — Delivery Details

| Field    | Validation                                     |
| -------- | ---------------------------------------------- |
| Address  | Required, min 5 characters, max 200 characters |
| City     | Required                                       |
| Postcode | Required, must be exactly 5 digits             |

---

## 👤 Author

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)

---

# 🛒 Çok Adımlı Ödeme Formu (Türkçe)

React, React Hook Form, Yup ve React Router v6 ile geliştirilmiş çok adımlı bir ödeme akışı. Gerçek dünya e-ticaret sipariş sürecini simüle eder — birinci adımda kişisel bilgiler, ikinci adımda teslimat detayları ve tamamlanınca onay ekranı. Rotalar arası form state kalıcılığı, şema tabanlı doğrulama ve ilerleme farkında UI pratiği yapmak için tasarlandı.

---

## 🚀 Özellikler

- 🪜 Paylaşımlı ilerleme göstergesiyle iki adımlı ödeme akışı
- 💾 Birinci adım form verisi state'te saklanır — geri dönmek formu sıfırlamaz
- ✅ Temiz UX için `onTouched` moduyla adım bazlı Yup şema doğrulaması
- 🔒 Mevcut adımdaki tüm alanlar geçerli olana kadar İleri/Gönder butonu devre dışı
- 🧭 React Router v6 — her adımın kendi URL'si var (`/`, `/steptwo`, `/success`)
- 📦 Teslimat adımında kalemler ve fiyatlarla sipariş özeti
- 🎉 Rastgele oluşturulan sipariş numarasıyla başarı ekranı
- 📱 Responsive tasarım — mobil ve masaüstünde çalışır
- 🧩 Tüm sayfalarda dinamik adım göstergeleriyle paylaşılan `Header` bileşeni

---

## 🛠️ Kullanılan Teknolojiler

- **React** — UI kütüphanesi
- **React Router v6** — Client-side yönlendirme ve navigasyon
- **React Hook Form** — Form state yönetimi ve doğrulama
- **Yup** — Şema tabanlı doğrulama
- **@hookform/resolvers** — React Hook Form için Yup entegrasyonu
- **Tailwind CSS** — Utility-first stil sistemi
- **Vite** — Build aracı ve geliştirme sunucusu

---

## 🧠 Mimari ve Tasarım Kararları

### Adım Başına Ayrı Yup Şemaları

Her iki doğrulama şeması (`stepOneSchema`, `stepTwoSchema`) tek bir `schemas/schema.js` dosyasında bir arada tutuldu. Bu, doğrulama mantığını bileşenlerden uzak tutar ve her şemanın UI koduna dokunmadan bağımsız olarak değiştirilebilmesini sağlar.

### Adımlar Arası Form Verisi Kalıcılığı

`stepOneData`, `App.jsx` state'inde saklanır ve `StepOne`'a `defaultValues` olarak geçirilir. Bu, kullanıcı ikinci adımdan geri döndüğünde önceden girdiği verilerin formda korunması anlamına gelir — gözden kaçırılması kolay ama kritik bir UX detayı.

### `onTouched` Doğrulama Modu

Her iki form da `mode: "onTouched"` kullanır — doğrulama, kullanıcı bir alanla etkileşime girip oradan ayrıldıktan sonra çalışır. Bu, kullanıcı henüz yazmaya başlamadan hata göstermeyi engeller ve `onChange` veya `onBlur`'dan daha doğal hissettirir.

### İlerleme Takibi için `isCompleted` State'i

Paylaşılan bir `isCompleted` nesnesi (`{ stepone: boolean, steptwo: boolean }`) `App.jsx`'e taşındı ve her rotaya geçirildi. `Header` bileşeni bu state'i okuyarak doğru görsel adımı render eder — dolu daire, tik işareti veya pasif — herhangi bir mantık tekrarı olmadan.

### Paylaşılan, State'siz Header Bileşeni

`Header` bileşeni tamamen sunumsal. `isCompleted`'ı prop olarak alır ve göstermesi gereken her şeyi — mevcut adım, tamamlanan adımlar ve stil — bu tek nesneden türetir. Kendine ait hiçbir state tutmaz.

### URL Tabanlı Navigasyon

Her adım kendi URL'inde yaşar (`/`, `/steptwo`, `/success`). Adımlar arası navigasyon React Router'ın `useNavigate` hook'uyla yönetilir. Bu, kullanıcıların tarayıcı geri butonunu doğal şekilde kullanabilmesi ve URL'nin her zaman akıştaki konumu yansıtması anlamına gelir.

### Başarı Ekranında Rastgele Sipariş Numarası

Başarı ekranı `Math.floor(Math.random() * 900000) + 100000` kullanarak rastgele 6 haneli bir sipariş numarası üretir. Production kalitesinde olmasa da geliştirme ve pratik sürecinde onay ekranına gerçekçi bir his katar.

---

## 📦 Kurulum

```bash
# Repoyu klonla
git clone https://github.com/mertkaya20/multi-step-checkout.git
cd multi-step-checkout

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacak

---

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── Header.jsx      # Tüm adımlarda gösterilen paylaşımlı ilerleme göstergesi
│   ├── StepOne.jsx     # Adım 1 — Kişisel bilgiler formu
│   ├── StepTwo.jsx     # Adım 2 — Teslimat detayları + sipariş özeti
│   └── Success.jsx     # Sipariş onay ekranı
├── schemas/
│   └── schema.js       # Adım 1 ve adım 2 için Yup doğrulama şemaları
└── App.jsx             # Kök bileşen — yönlendirme, paylaşılan state
```

---

## 🔄 Uygulama Akışı

```
Uygulama yüklenir → Adım 1 (/)
    │
    ▼
Kullanıcı ad, email, telefon doldurur → isValid = true
    │
    ▼
"İleri" tıklanır → stepOneData kaydedilir → isCompleted.stepone = true → navigate("/steptwo")
    │
    ▼
Adım 2 (/steptwo) — adres, şehir, posta kodu + sipariş özeti
    │
    ▼
"Siparişi Tamamla" tıklanır → isCompleted.steptwo = true → navigate("/success")
    │
    ▼
Başarı (/success) — tik işareti + rastgele sipariş numarası gösterilir
```

---

## ✅ Doğrulama Kuralları

### Adım 1 — Kişisel Bilgiler

| Alan     | Doğrulama                                |
| -------- | ---------------------------------------- |
| Ad Soyad | Zorunlu                                  |
| E-posta  | Zorunlu, geçerli email formatı           |
| Telefon  | Zorunlu, `05XXXXXXXXX` formatında olmalı |

### Adım 2 — Teslimat Detayları

| Alan       | Doğrulama                                 |
| ---------- | ----------------------------------------- |
| Adres      | Zorunlu, min 5 karakter, max 200 karakter |
| Şehir      | Zorunlu                                   |
| Posta Kodu | Zorunlu, tam 5 rakam olmalı               |

---

## 👤 Geliştirici

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)
