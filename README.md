# 🛡️ SafeHer — Women's Safety App

> A high-fidelity Android-style mobile prototype for a women's personal safety application focused on **Chhattisgarh, India**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-6D2E46?style=for-the-badge&logo=github)](https://adilquraishi.github.io/Safe_Her)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](/)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](/)
[![Leaflet](https://img.shields.io/badge/Leaflet.js-199900?style=for-the-badge&logo=leaflet&logoColor=white)](/)

---

## 📱 Screenshots

| Home Dashboard | SOS Alert | Live Tracking |
|---|---|---|
| Hero with Safety Score Ring | Full-screen emergency alert | Real-time Leaflet map |

| Safe Routes | Driver Verify | Nearby Help |
|---|---|---|
| 3 color-coded routes on Raipur map | CG vehicle plate verification | Police, Hospital & Volunteer pins |

---

## ✨ Features

### 🏠 Screen 1 — Home Dashboard
- Gradient hero with **Safety Score Ring** (85/100)
- **Live status pill** — sharing location with 3 contacts
- Mini **Leaflet.js map** centered on Raipur, Chhattisgarh
- 4 quick-action buttons: Safe Route · Verify Driver · Nearby Help · Live Track
- Animated **SOS button** with progress ring (hold 3 seconds to trigger)

### 🚨 Screen 2 — SOS Alert
- Full-screen red emergency view with orbit animations
- **Countdown timer** (3…2…1 → 🚨)
- Glassmorphism card showing contacts (Mom, Priya, Emergency 112)
- Cancel button to dismiss

### 📡 Screen 3 — Live Location Tracking
- Full interactive **Leaflet map** of Raipur with drifting live marker
- Sharing toggle with 3 contact avatars (Mom · Priya · Riya)
- Live update timer badge

### 🗺️ Screen 4 — Safe Routes
- Half-map view with **3 polylines** (green/orange/red safety scores)
- Route cards with safety score badges (94% · 78% · 61%)
- Tags: 💡 Well-lit · 📷 CCTV · 👮 Police patrol
- Tap to select route

### 🚗 Screen 5 — Driver Verification
- Enter any **Chhattisgarh vehicle plate** (CG XX XX XXXX format)
- Driver result card: name, rating, license number, trip count
- Verified badge from SafeHer database
- Report issue button

### 🏥 Screen 6 — Nearby Help
- Filter chips: All · 👮 Police · 🏥 Hospital · 🤝 Volunteer
- **Leaflet map** with pins for Civil Lines Police Station, AIIMS Raipur, SafeHer Volunteer
- One-tap **Call 112** emergency FAB button

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary (Berry) | `#6D2E46` |
| SOS Accent (Coral) | `#F96167` |
| Background | `#FAF5F7` |
| Font | Poppins (Google Fonts) |
| Maps | Leaflet.js + OpenStreetMap |
| Icons | Material Icons Round |

- **Glassmorphism** cards on SOS screen
- **Animated SVG rings** for safety score and SOS hold progress
- **Micro-animations**: pulsing dots, orbit rings, drifting map marker
- Mobile-first layout (max-width: 430px)

---

## 🚀 Getting Started

### Run locally
```bash
git clone https://github.com/adilquraishi/Safe_Her.git
cd Safe_Her
python3 -m http.server 5173
# Open http://localhost:5173
```

### Or just open `index.html` directly in any browser — no build step needed!

---

## 📁 Project Structure

```
Safe_Her/
├── index.html      # All 6 screens + app shell
├── styles.css      # Full design system & component styles
└── app.js          # Navigation, SOS logic, Leaflet maps
```

---

## 🗺️ Map Data

All maps are centered on **Raipur, Chhattisgarh** (21.2514°N, 81.6296°E) using:
- [Leaflet.js](https://leafletjs.com/) v1.9.4
- [OpenStreetMap](https://www.openstreetmap.org/) tiles (free, no API key needed)

---

## 📄 License

MIT — free to use, modify, and share.

---

<div align="center">
  <p>Made with ❤️ for the safety of women in Chhattisgarh 🛡️</p>
</div>
