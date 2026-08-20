# 🚛 CargoGuard AI

> **Real-Time Intelligent Cargo Tracking & Theft Prevention Platform**
> *Track Every Mile. Detect Every Threat. Protect Every Shipment.*

---

## 📌 Problem Statement

Traditional fleet systems only answer **"Where is my truck?"** but fail to answer **"Is the cargo safe?"**

Supply chains lose billions annually to cargo theft, route hijacking, insider compromises, and organized tampering in network blind spots. **CargoGuard AI** shifts logistics security from reactive recovery to proactive prevention by fusing real-time IoT telemetry, AI anomaly detection, and automated threat response.

```
Traditional:  [ GPS Location ] ─────────────────────────► "Truck is on Highway 48"
CargoGuard:   [ Telemetry + Behavior + Route + Vision ] ──► "Door breach detected in high-risk zone (Risk: 94%) ➔ Alert Dispatched"

```

---

## ⚡ Key Features

* **Multi-Modal Risk Engine:** Evaluates route deviations, unauthorized door breaches, sudden stops, night driving, and GPS tampering into a live 0–100% Risk Score.
* **IoT Sensor Fusion:** Monitored via ESP32 microcontrollers—door state, tamper circuits, accelerometers, temperature, and humidity.
* **Offline Resilient Logging:** Stores telemetry on local flash memory during cellular dead zones and synchronizes instantly upon reconnection.
* **Dynamic Safe-Routing:** Suggests the safest routes based on historical crime heatmaps rather than just the shortest path.
* **Driver Behavior Analytics:** Evaluates driving patterns (harsh braking, rapid acceleration, unauthorized idling) to generate a Driver Safety Score.
* **Immutable Audit Trail:** High-value asset handoffs and state changes are permanently logged to Hyperledger/Polygon.

---

## 🏗️ System Architecture

```
                    ┌────────────────────────┐
                    │  IoT SENSORS & ESP32   │
                    │ GPS • Tamper • Door    │
                    └───────────┬────────────┘
                                │ MQTT / HTTPS
                                ▼
                    ┌────────────────────────┐
                    │     FastAPI Core       │
                    └─────┬────────────┬─────┘
                          │            │
             ┌────────────┘            └────────────┐
             ▼                                      ▼
    ┌─────────────────┐                    ┌─────────────────┐
    │ PostGIS / SQL   │                    │ AI Engine (ML)  │
    └─────────────────┘                    └────────┬────────┘
                                                    │
                                     ┌──────────────┴──────────────┐
                                     ▼                             ▼
                           ┌──────────────────┐          ┌──────────────────┐
                           │ React Dashboard  │          │  Alert Pipeline  │
                           │  Live Map + KPIs │          │ SMS / Push / SOS │
                           └──────────────────┘          └──────────────────┘

```

---

## 🧮 AI Risk Calculation Model

The risk engine computes a continuous composite score ($R_t$) for every active vehicle:

$$R_t = w_1 D_{route} + w_2 S_{stop} + w_3 A_{door} + w_4 L_{zone} + w_5 B_{driver} + w_6 T_{anomaly}$$

| Signal | Factor Weight | Threshold Trigger | Action |
| --- | --- | --- | --- |
| **Route Deviation ($D_{route}$)** | $25\%$ | $> 500\text{m}$ off corridor | Route recalc & Warning |
| **Unexpected Stop ($S_{stop}$)** | $15\%$ | Stop $> 5\text{ mins}$ in unverified zone | Geofence alert |
| **Door Sensor Breach ($A_{door}$)** | $30\%$ | Unscheduled open state | **CRITICAL LOCKDOWN** |
| **High-Risk Zone ($L_{zone}$)** | $10\%$ | Proximity to crime hotspot | Telemetry frequency $2\times$ |
| **Time/Driver Anomaly ($B_{driver}, T_{anomaly}$)** | $20\%$ | Night drive + harsh braking | Driver score penalty |

```
Risk < 50%  ➔  🟢 Normal    (Telemetry standard: 30s)
Risk 50-79% ➔  🟡 Warning   (Telemetry high-rate: 5s, Fleet manager notified)
Risk ≥ 80%  ➔  🔴 Critical  (Instant SOS, automated alert to security & dispatch)

```

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Tailwind CSS, Mapbox GL / Google Maps API, Lucide Icons
* **Backend:** FastAPI (Python 3.11+), WebSockets, Pydantic, Celery, Redis
* **AI/ML:** PyTorch, Scikit-learn (Isolation Forests & XGBoost for anomaly detection)
* **IoT & Hardware:** ESP32, SIM800L/A7670C (GSM/GPS), Reed Door Switch, MPU6050, DHT22
* **Database & Ledger:** PostgreSQL with PostGIS, Polygon / Hyperledger Fabric
* **DevOps:** Docker, Docker Compose, Nginx, GitHub Actions

---

## 📁 Repository Structure

```text
CargoGuard-AI/
├── backend/                  # FastAPI Application & WebSocket Hub
│   ├── app/
│   │   ├── api/              # REST Endpoints (Vehicles, Trips, Alerts)
│   │   ├── core/             # Config, security, and DB sessions
│   │   ├── models/           # SQLAlchemy models
│   │   └── services/         # Alert dispatch & event listeners
│   └── main.py
├── ai-engine/                # Risk scoring and predictive pipelines
│   ├── anomaly_detection/    # Unsupervised stop/deviation detection
│   └── route_risk/           # Crime heatmap and safe path routing
├── frontend/                 # React Dashboard
│   ├── src/
│   │   ├── components/       # Map, Live KPIs, Alert Modals
│   │   ├── hooks/            # WebSocket live telemetry subscriptions
│   │   └── pages/            # Fleet Overview, Shipment Manager, Risk Analytics
├── iot/                      # Microcontroller Firmware
│   ├── esp32_firmware/       # C++ / Arduino sketch for sensors & GPS
│   └── offline_buffer/       # Flash SPIFFS storage driver
├── docker-compose.yml        # Multi-container orchestration
└── README.md

```

---

## 🚀 Quick Start (Local Setup)

### 1. Prerequisites

* Docker & Docker Compose installed
* Node.js v18+ & Python 3.11+

### 2. Clone the Repository

```bash
git clone https://github.com/your-username/CargoGuard-AI.git
cd CargoGuard-AI

```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://cargoguard:password@localhost:5432/cargoguard_db
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your_jwt_secret_key
MAPBOX_ACCESS_TOKEN=your_mapbox_token

```

### 4. Run via Docker Compose

```bash
docker-compose up --build -d

```

* **Dashboard:** `http://localhost:3000`
* **API Documentation:** `http://localhost:8000/docs`

---

## 👥 User Roles & Access Control

| Role | Dashboard | Real-Time Control | SOS Dispatch | Audit Logs |
| --- | --- | --- | --- | --- |
| **System Admin** | ✅ | ✅ | ✅ | ✅ |
| **Fleet Dispatcher** | ✅ | ✅ | ❌ | ❌ |
| **Security Team** | ✅ | ❌ | ✅ | ✅ |
| **Driver / Crew** | Mobile View | ❌ | Physical Button | ❌ |

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://www.google.com/search?q=LICENSE) file for details.
