# 🚛 CargoGuard AI

> **Track Every Mile. Detect Every Threat. Protect Every Shipment.**

CargoGuard AI is a real-time intelligent cargo-security and theft-prevention platform designed for transportation and logistics. It tracks goods in real time, monitors vehicle IoT sensors, evaluates telemetry using an **AI Anomaly & Theft Risk Engine**, provides **AI Safe Route recommendations**, maintains a **Blockchain Custody Ledger**, and alerts fleet managers and security officers instantly upon suspicious activity.

---

## 🎯 Key Features

- **🚛 Live Fleet Telemetry Dashboard:** Real-time tracking of active vehicles, shipments, speeds, status badges (Safe, Warning, Critical), and telemetry cards.
- **🗺️ Live GPS & Geofence Corridor Map:** Interactive dark Leaflet map showing planned routes, actual travel paths, and spatial crime geofence blackspots.
- **🤖 AI Theft Anomaly Engine:** Dynamic risk calculation (Route deviation, door tamper, unusual stop, GPS jamming, night driving anomaly).
- **⚡ AI Attack & Threat Simulator:** Interactive demo panel to simulate live attacks (Door breach at 2 AM, route detour, GPS signal drop, cabin panic SOS).
- **🚨 Emergency SOS & Incident Dispatch:** Synthesized audio alarm sirens, 1-click police dispatch, and remote engine lock triggers.
- **🛣️ AI Safe Route Recommendation:** Evaluates highways based on crime heatmaps to recommend safer alternative corridors.
- **👨✈️ Driver Safety & Behavior Scorecards:** Monitors speed control, route compliance, braking, and stopping patterns.
- **📦 Blockchain Chain-of-Custody Ledger:** Immutable SHA-256 block ledger for shipment handovers, lock seals, and milestone checks.
- **📱 Driver Mobile App Simulator:** Smartphone interface preview with Smart Lock seal status and physical panic SOS switch.

---

## 🏗️ Complete System Architecture

```text
                    ┌──────────────────────┐
                    │      CARGO / GOODS   │
                    └──────────┬───────────┘
                               │
                    IoT Sensors + GPS
                               │
                               ▼
                 ┌─────────────────────────┐
                 │      ESP32 / IoT        │
                 │ GPS • Door • Tamper     │
                 │ Temp • Humidity • Lock  │
                 └────────────┬────────────┘
                              │
                         MQTT / HTTPS
                              │
                              ▼
                 ┌─────────────────────────┐
                 │      FastAPI Backend    │
                 └────────────┬────────────┘
                              │
              ┌───────────────┼────────────────┐
              ▼               ▼                ▼
        ┌───────────┐   ┌────────────┐   ┌─────────────┐
        │ PostgreSQL│   │ AI Engine  │   │ Alert Engine│
        └───────────┘   └─────┬──────┘   └──────┬──────┘
                              │                 │
                              ▼                 ▼
                    ┌─────────────────┐   SMS / Push
                    │  Risk Detection │   Email / SOS
                    └────────┬────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │   CargoGuard Web App │
                  │ React Dashboard      │
                  └──────────────────────┘
```

---

## 🛠️ Technology Stack

- **Frontend:** React 18 + Vite + Tailwind CSS + Lucide Icons + Leaflet Maps + Recharts + Canvas Confetti
- **Simulation Layer:** Real-Time IoT Streamer + AI Anomaly Evaluator + Blockchain SHA-256 Ledger
- **Styling:** Custom Glassmorphism UI + Cyberpunk Sci-Fi Badges + Dark Mode Design Tokens

---

## 🚀 Quick Start & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GNBharath2606/CargoGuard-AI.git
   cd CargoGuard-AI
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Build production bundle:**
   ```bash
   npm run build
   ```

---

## 🏆 Hackathon Value Proposition

Traditional tracking answers: *"Where is my truck?"*  
**CargoGuard AI** answers: *"Where is my truck, is the cargo safe, is the driver behaving normally, is the route suspicious, and should I intervene right now?"*
