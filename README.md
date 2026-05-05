# HireNFix Frontend

A React + Vite frontend for the [HireNFix backend](https://github.com/Govind-yada/hire-and-fix-backend) — a platform that connects users with verified local workers for on-demand home services.

---

## 🗂 Project Structure

```
src/
├── api/                        # All backend API calls (one file per domain)
│   ├── apiClient.js            # Base fetch wrapper (credentials, headers)
│   ├── authApi.js              # /auth endpoints
│   ├── userApi.js              # /user endpoints
│   ├── workerApi.js            # /worker endpoints
│   ├── bookingApi.js           # /booking endpoints
│   ├── notificationApi.js      # /notification endpoints
│   └── index.js                # Barrel export
│
├── assets/                     # Static files (images, fonts, SVGs)
│
├── components/
│   ├── common/                 # Shared, reusable UI components
│   │   ├── Avatar.jsx
│   │   ├── FormField.jsx
│   │   ├── Icons.jsx
│   │   ├── Modal.jsx
│   │   ├── Spinner.jsx
│   │   ├── Toast.jsx
│   │   ├── Toggle.jsx
│   │   └── index.js            # Barrel export
│   └── layout/                 # App-level layout components
│       ├── Sidebar.jsx
│       └── index.js
│
├── context/
│   └── AuthContext.jsx         # Global auth state (user, login, logout)
│
├── hooks/                      # Custom React hooks
│   ├── useToast.js
│   └── useBookings.js
│
├── pages/                      # One folder per route/feature
│   ├── auth/
│   │   └── AuthPage.jsx        # Login, Signup, OTP, Forgot/Reset password
│   ├── bookings/
│   │   └── BookingsPage.jsx
│   ├── home/
│   │   └── HomePage.jsx
│   ├── notifications/
│   │   └── NotificationsPage.jsx
│   ├── profile/
│   │   └── ProfilePage.jsx
│   ├── search/
│   │   └── SearchPage.jsx
│   ├── worker/
│   │   └── WorkerPanelPage.jsx
│   └── index.js                # Barrel export for all pages
│
├── styles/
│   └── global.css              # CSS variables, resets, utility classes
│
├── utils/                      # Pure helper functions (formatters, validators)
│
├── App.jsx                     # Root component, page routing
└── main.jsx                    # ReactDOM entry point
```

---

## 🚀 Getting Started

### 1. Clone and install

```bash
git clone <your-fork-url>
cd hirenfix-frontend
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env and set VITE_API_BASE_URL to your backend URL
```

### 3. Run dev server

```bash
npm run dev
# App runs at http://localhost:3000
```

### 4. Build for production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## ✨ Features

| Feature | Description |
|---|---|
| Auth | Signup / Login / Email OTP verification / Forgot & Reset password |
| Worker Search | Filter by skill & location, quick-select chips |
| Booking | Book a worker with date range & description |
| Booking Management | Filter by status; workers Accept/Reject; users Mark Complete |
| Notifications | Real-time list with unread badge, mark read / mark all read |
| Profile | Edit name, phone, address; change password; QR code display |
| Worker Panel | Update skills, daily rate, availability toggle; respond to pending requests |

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **CSS Variables** (no CSS framework – all styles in `global.css`)
- **Google Fonts** – Fraunces (display) + DM Sans (body)
- Zero external UI libraries — fully custom components

---

## 📡 Backend

Powered by [hire-and-fix-backend](https://github.com/Govind-yada/hire-and-fix-backend) — Node.js / Express / MongoDB Atlas.
