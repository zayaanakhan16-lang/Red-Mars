<div align="center">

<img src="public/solarsense-logo.png" alt="SolarSense" width="160" height="160">

# ☀️ SolarSense

### De-Risking Green Solar Credit — from orbit.

**Satellite telemetry, 3D shading analysis, and climate analytics turned into pre-sanction yield intelligence for global solar financing.**

[![AI for Green Finance](https://img.shields.io/badge/AI_for_Green_Finance-Solar_Underwriting-F4B400?style=for-the-badge&labelColor=202124)](#-gdg-devfest-kolachi-in-pakistan-karachi)
[![License: MIT](https://img.shields.io/badge/License-MIT-6FC78F?style=for-the-badge&labelColor=1C2A24)](LICENSE)

<br>

[![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Deno](https://img.shields.io/badge/Deno-Edge_Functions-000000?style=flat-square&logo=deno&logoColor=white)](https://deno.com)
[![Mapbox](https://img.shields.io/badge/Mapbox_GL-000000?style=flat-square&logo=mapbox&logoColor=white)](https://www.mapbox.com)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=black)](https://supabase.com)
[![Google Earth Engine](https://img.shields.io/badge/Earth_Engine-4285F4?style=flat-square&logo=googleearth&logoColor=white)](https://earthengine.google.com)
[![Gemini](https://img.shields.io/badge/Gemini_2.5_Pro-1A73E8?style=flat-square&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini)
[![NASA POWER](https://img.shields.io/badge/NASA_POWER-Irradiance-0B3D91?style=flat-square&labelColor=1C2A24)](https://power.larc.nasa.gov/)
[![PVGIS](https://img.shields.io/badge/PVGIS-TMY_Data-F4B400?style=flat-square&labelColor=1C2A24)](https://re.jrc.ec.europa.eu/pvg_tools/en/)

<br>

> 💡 **One idea:** *A bank or solar installer should be able to draw a rooftop on a map and get a de-risked, audit-ready solar yield decision in under three minutes.*

</div>

---

## 🎯 The Core Question

> **How can AI make solar-finance systems smarter and more predictive?**

Global lenders and solar installers are facing a massive market shift. The era of lucrative **net metering** is ending globally (NEPRA's 2026 net billing shift, California's NEM 3.0, Europe's phase-outs). To finance a solar loan safely, banks need to know the system is optimized for **self-consumption**, not grid export. Yet they have **no field-level data** to underwrite it. SolarSense closes that gap.

It converts a single rooftop polygon into the objective telemetry an installer needs to close a sale, and a credit officer needs before sanctioning a green loan:

| Question a lender/installer must answer pre-sale | SolarSense answers it with |
|---|---|
| 🏠 Is this roof viable for solar? | Deterministic segmentation & super-resolution satellite imagery |
| 🌳 Will trees or buildings cast shadows? | 3D Digital Surface Model (DSM) shading analysis |
| 🔋 How many panels maximize self-consumption? | Genetic Algorithm layout optimization |
| 📈 What is the projected financial yield? | NASA POWER & PVGIS-backed revenue model |
| ⚠️ What is the climate risk over the loan tenure? | Multi-year irradiance & weather baselines |
| 📋 Does it meet SBP / Global Green rules? | Automated Net Billing & Taxonomy alignment |

---

## 🌍 The Problem — An Information Asymmetry in Solar Lending

The global energy transition is hitting a financial bottleneck. As subsidies drop and net billing takes over, solar ROI is no longer a simple calculation—it requires precise consumption-aware planning.

- 💸 **Lenders must grow green credit, blindfolded.** Central banks push for expanded green portfolios, but loan officers have no empirical data to verify if a solar system will generate enough electricity to pay back the loan.
- 🧾 **Underwriting is manual, slow, and unverifiable.** Site visits and 3D modeling take days and cost thousands. There is zero post-disbursement telemetry to track system health.
- 🌊 **Climate shocks and shading are correlated.** When heavy monsoon clouds or new construction hits a neighborhood, generation drops, and borrowers default together.
- 🛰️ **The data exists — but not where lenders can use it.** Irradiance, super-resolution imagery, and elevation data live in scientist-grade tools, not in a bank's loan-origination system.

> Without automated pre-sanction telemetry, financial institutions cannot scale green solar lending without absorbing unquantified default risk.

---

## 💡 The Solution — Satellite-Powered Solar Intelligence

**SolarSense is an automated, satellite-powered yield and underwriting engine.** A solar EPC (Engineering, Procurement, Construction) installer or bank field agent draws the applicant's rooftop polygon on a mobile device; within seconds, the platform returns a **bankable solar yield package**.

<table>
<tr>
<td width="50%">

### ☀️ What it does

- 🗺️ Draw the rooftop polygon on a live satellite map
- 🛰️ Enhance Sentinel-2 imagery (2.5m resolution) for precise roof mapping
- 🌳 Analyze 3D shading masks from surrounding structures (DSM)
- 🌦️ Rebuild the season — GHI, DNI, temperature, precipitation
- 🧠 Score roof orientation and tilt angles
- 🤖 Use a Genetic Algorithm to optimize panel placement
- 📄 Export an audit-ready yield report as a PDF

</td>
<td width="50%">

### 🏆 Why it wins this track

- 🎯 **Financial target system** — every output is a credit metric
- ⚡ **Under 3 minutes** vs. days of manual surveying
- 🔍 **Explainable by design** — rules first, AI second
- 🛡️ **Audit-ready** — maps to NEPRA Net Billing & SBP Green rules
- 📉 **Directly lowers Expected Loss** (PD & LGD)
- 🌐 **Global coverage** — works anywhere on Earth
- 📱 **B2B2C focus** — built for the installer and the bank

</td>
</tr>
</table>

---

## ⚙️ The Dual Engine — Explainable AI for Solar Decisions

A credit decision cannot be a hallucination. SolarSense separates **deterministic physics** from **generative explanation** — the AI is only allowed to speak once the solar math and physics rules have approved what is sensible.

```mermaid
flowchart LR
    A["🛰️ Site signals<br/>Irradiance · DSM · Weather · Super-Res Imagery"]
    B["🧠 Tier 1 — Deterministic<br/>Solar Physics & Shading Engine<br/>Panel limits & roof masks"]
    C["✅ Valid System Size<br/>(edge cases rejected)"]
    D["🤖 Tier 2 — Generative<br/>Gemini 2.5 Pro<br/>ROI summary · Proposal narrative"]
    E["🛡️ Guardrails re-check<br/>reject hallucinated financials"]
    F["📊 Solar yield package<br/>Layout · ROI · Yield · Risk"]

    A --> B --> C --> D --> E --> F

    style A fill:#FFF8E1,stroke:#F4B400,color:#1C2A24
    style B fill:#FFCA28,stroke:#1C2A24,color:#1C2A24
    style C fill:#FFF8E1,stroke:#F4B400,color:#1C2A24
    style D fill:#42A5F5,stroke:#1C2A24,color:#1C2A24
    style E fill:#FFCA28,stroke:#1C2A24,color:#1C2A24
    style F fill:#F4B400,stroke:#1C2A24,color:#1C2A24
```

| Engine | Job | Why a lender cares |
|:------:|-----|--------------------|
| 🧠 **Rules first** | Calculates solar geometry, shading loss, and inverter clipping against physical limits | Fast, explainable, hard to fool — no black box in underwriting |
| 🤖 **AI second** | Gemini 2.5 Pro turns approved numbers into a human-readable proposal and ROI summary | Human-readable planning an installer can show a customer |
| 🛡️ **Guardrails always** | Rejects impossible ROI claims or invalid roof types | Trust is a product feature in financial decisioning |

> **The wow factor isn't "we used AI."** It's AI that must pass solar physics and financial rules before it is allowed to speak.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U["👨‍💼 Installer /<br/>Credit Officer"] --> FE

    subgraph FE["🖥️ Frontend — React 18 + TypeScript"]
        MAP["🗺️ Mapbox GL<br/>satellite map + polygon drawing"]
        UI["📊 Solar Dashboard<br/>Recharts · Tailwind · shadcn"]
        LOCAL["🧠 Local Solar Physics Engine<br/>Tilt/Azimuth rules"]
    end

    FE --> SB

    subgraph SB["⚡ Supabase Edge Functions — Deno"]
        A1["analyze-roof"]
        A2["gee-dsm-shading"]
        A3["solar-irradiance"]
        A4["panel-optimization"]
        A5["financial-modeling"]
        A6["generate-proposal"]
        A7["mapbox-geocode"]
    end

    SB --> EXT

    subgraph EXT["🌐 Earth Observation · Science · AI"]
        GEE["🛰️ Google Earth Engine<br/>Sentinel-2 · SRTM/DSM · ESA WorldCover"]
        GM["🤖 Gemini 2.5 Pro<br/>guarded proposal planner"]
        OM["🌦️ Open-Meteo<br/>weather + air quality"]
        NP["☀️ NASA POWER<br/>GHI · DNI · DHI"]
        PV["📈 PVGIS<br/>TMY data"]
    end

    A1 --> GEE
    A2 --> GEE
    A3 --> NP
    A3 --> PV
    A4 --> GM
    A5 --> GM
    A6 --> GM
    A7 --> EXT

    style U fill:#FFF8E1,stroke:#F4B400,color:#1C2A24
    style FE fill:#FFFDE7,stroke:#FFCA28,color:#1C2A24
    style SB fill:#FFF8E1,stroke:#F4B400,color:#1C2A24
    style EXT fill:#FFFDE7,stroke:#FFCA28,color:#1C2A24
```

### 🔄 From rooftop polygon to credit decision

```mermaid
sequenceDiagram
    autonumber
    actor O as 👨‍💼 Installer / Loan Officer
    participant M as 🗺️ SolarSense Map
    participant E as ⚡ Edge Functions
    participant G as 🛰️ GEE / NASA / PVGIS
    participant R as 🧠 Rules + 🤖 Gemini
    participant P as 📊 Solar Yield Package

    O->>M: Draw applicant's rooftop polygon
    M->>E: Send coordinates
    E->>G: Shading + Irradiance + Weather + DSM
    G-->>E: Objective site telemetry
    E->>R: Genetic Algorithm panel layout & ROI
    R->>R: Tier 1 rules → Tier 2 guarded narrative
    R-->>P: Layout + Yield + Financial ROI
    P-->>O: Audit-ready solar proposal + PDF
```

---

## 📸 Demo — One Real Rooftop

> A walkthrough on a **residential rooftop in Lahore, Pakistan** (operating under new NEPRA Net Billing rules).

<table>
<tr>
<td width="50%"><img src="public/screenshot-1.png" alt="Draw the roof"></td>
<td width="50%"><img src="public/screenshot-2.png" alt="Shading mask"></td>
</tr>
<tr>
<td align="center"><b>🖊️ Draw the rooftop</b><br>One polygon. That's all it takes.</td>
<td align="center"><b>🌳 3D Shading Analysis</b><br>DSM identifies trees and adjacent buildings.</td>
</tr>
<tr>
<td width="50%"><img src="public/screenshot-3.png" alt="Panel layout"></td>
<td width="50%"><img src="public/screenshot-4.png" alt="Financial Dashboard"></td>
</tr>
<tr>
<td align="center"><b>🤖 Optimized Panel Layout</b><br>Genetic algorithm places panels for max self-consumption.</td>
<td align="center"><b>📊 Full financial dashboard</b><br>Monthly yield, ROI, and Net Billing export penalties.</td>
</tr>
</table>

---

## 💰 Financial Impact — De-Risked Underwriting

Credit risk is quantified through the **Expected Loss** formula:

```
EL = PD × LGD × EAD
```

- 📉 **Lowers PD** — replacing guessed system sizes with algorithmically optimized layouts increases projected savings by **+30%**, strengthening repayment capacity.
- 💧 **Lowers PD further** — optimizing for **self-consumption** under net billing protects the borrower from low export tariffs, preserving cash flow.
- 🛡️ **Lowers LGD** — verifiable satellite asset proof enables early intervention (yield alerts) before total system failure.

### Manual vs. Telemetry-Backed Underwriting

| Underwriting metric | 🧾 Traditional | ☀️ SolarSense | 📈 Portfolio impact |
|---|---|---|---|
| Pre-sanction processing time | 7–14 days | **< 3 minutes** | ~99% faster origination |
| Site survey cost | PKR 10,000+ / visit | Near-zero marginal cost | Lower operating expenditure |
| Shading risk assessment | Subjective / manual | **Objective DSM shading** | NEPRA / Global compliant |
| Net Billing optimization | Guesswork | **Algorithmic self-consumption** | Lower Portfolio-at-Risk |
| Regulatory alignment | Manual reporting | **Automated Yield Audits** | Audit-ready |
| Expected Loss (EL) | Unmitigated baseline | De-risked baseline | Stronger Capital Adequacy |

---

## 📋 Regulatory Alignment — Built for the Global Green-Finance Mandate

SolarSense is engineered against the new financial realities of solar deployment:

| Directive / Trend | What it requires | How SolarSense delivers |
|---|---|---|
| 🟢 **NEPRA Net Billing (2026)** | Maximize self-consumption, reduce cheap exports | Algorithm calculates optimal battery/system size to offset consumption |
| 🧾 **SBP Green Banking Guidelines** | Environmental risk in credit underwriting | Telemetry-based pre-sanction assessment |
| 🌿 **Global Net Metering Phase-outs** | ROI must be calculated locally (CA NEM 3.0, EU) | Modular "Regulatory Engine" adapts to any country's tariff rules |
| 🌡️ **Climate Risk Management** | Climate risk integration, time-bound plans | Multi-year irradiance & weather baselines |

---

## ✨ Core Capabilities

### 🛰️ Satellite Rooftop Mapping
- Interactive Mapbox GL satellite map with polygon drawing
- **Super-Resolution Techniques** enhance Sentinel-2 (10m) to 2.5m resolution
- Auto-detection of valid roof structures vs. obstacles

### 🌳 3D Shading (Digital Surface Model)
- Uses SRTM and high-resolution DSM to calculate horizon shading
- Identifies shadow cast by trees, chimneys, and adjacent buildings
- Generates a pixel-by-pixel **Solar Access Mask**

### 🤖 Genetic Algorithm Panel Optimization
- **Deterministic engine** — calculates panel spacing, tilt, and azimuth based on latitude.
- **Optimization** — places panels to maximize kWp while avoiding shading and roof edges.
- **Visual plan** — every panel is a rectangle on the real roof; inverter location marked.

### 📈 Financial & Yield Modeling
- **NASA POWER & PVGIS** integration for exact GHI/DNI data.
- **Net Billing logic** — calculates savings from self-consumption vs. export.
- **Monthly Yield forecast** — shows best and worst months for solar generation.

### 🛡️ Smart Edge-Case Detection
We don't plan solar panels on a lake. Or a forest.

| Blocked when | Threshold |
|--------------|-----------|
| 🌊 Water bodies | ≥ 80% water (WorldCover) |
| 🏜️ Extreme terrain | Slope > 20 degrees (SRTM) |
| 🏙️ Invalid roof type | Industrial heavy shading / no solar access |
| 🌲 Dense canopy | Tree cover > 50% (WorldCover) |

---

## 🧰 Tech Stack

| Layer | Tech | Why |
|------|------|-----|
| 🖥️ **Frontend** | React 18 · TypeScript 5 · Vite 5 | Type-safe and fast |
| 🎨 **UI** | Tailwind CSS 3 · shadcn/ui · Radix | Beautiful + accessible |
| 🗺️ **Mapping** | Mapbox GL JS 3 | Smooth satellite rendering |
| 📊 **Charts** | Recharts | Monthly yield and ROI visuals |
| 🔄 **State** | TanStack React Query 5 | Smart caching, offline-friendly |
| ⚡ **Backend** | Supabase Edge Functions (Deno) | Serverless, low latency |
| 🛰️ **Satellite** | Google Earth Engine | Sentinel-2 · SRTM · ESA WorldCover |
| 🤖 **AI** | Gemini 2.5 Pro | Guarded, context-aware proposal planning |
| 🌦️ **Weather** | Open-Meteo | Forecast + 1-year archive |
| ☀️ **Solar Data** | NASA POWER & PVGIS | Global Irradiance & TMY data |
| 📄 **Export** | jsPDF | One-click audit-ready PDF |

---

## 📁 Project Structure

```
SolarSense/
├── 🖥️ src/
│   ├── components/        # MapView · RoofDetailView · LayoutOptimizer · WeatherView
│   │   └── ui/            # shadcn/ui primitives
│   ├── data/              # Solar panel specs · inverter limits
│   ├── hooks/             # mobile · swipe · toast
│   ├── lib/               # language · backend callers · cache
│   ├── pages/             # Index · NotFound
│   └── integrations/      # supabase client
├── ⚡ supabase/functions/ # Deno edge functions
├── 🌐 api/                # serverless API endpoints
├── 🎨 public/             # logo · favicons · demo screenshots
└── 🗄️ supabase/migrations/# database schema
```

---

## 🚀 Getting Started

### 1️⃣ Clone & install

```bash
git clone https://github.com/solarsense-dev/SolarSense.git
cd SolarSense
npm install
```

### 2️⃣ Configure secrets

```env
MAPBOX_TOKEN=               # Mapbox map + geocoding
GEE_SERVICE_ACCOUNT_JSON=   # Google Earth Engine service-account key
GEE_PROJECT_ID=             # GCP project with Earth Engine enabled
GEMINI_API_KEY=             # Gemini 2.5 Pro
```

> 🆓 **Open-Meteo**, **NASA POWER**, and **PVGIS** are free public APIs — no key needed.

### 3️⃣ Run

```bash
npm run dev                # frontend
supabase functions serve   # edge functions
```

Open `http://localhost:5173` → draw a roof → get your solar yield package.

---

## 🌱 Impact — Green Finance Meets the Earth

| UN SDG | How SolarSense helps |
|--------|---------------------|
| ⚡ **SDG 7** — Affordable Clean Energy | Accelerates solar adoption by de-risking financing |
| 🏙️ **SDG 11** — Sustainable Cities | Optimizes distributed rooftop generation |
| 🌍 **SDG 13** — Climate Action | Directly displaces fossil-fuel grid reliance |
| 💼 **SDG 8** — Decent Work | Empowers local solar installers with enterprise tools |

SolarSense directs capital toward genuinely sustainable energy — and gives lenders the proof to back it.

---

## 🏆 GDG DevFest Kolachi in Pakistan, Karachi

SolarSense is an **enterprise credit-decisioning and sales acceleration engine** for solar EPCs, commercial banks, and micro-lenders, directly fulfilling two core missions:

| Mission | How SolarSense delivers |
|---|---|
| 🔮 **Climate Finance Predictor** | Forecasts climate-linked financial outcomes — projected annual savings (**+30%**) and carbon offset — for solar loan portfolios |
| 🟢 **Green Investment Intelligence** | An automated scoring engine that evaluates sustainable investment against **Net Billing rules** and generates populated **SBP ESRM ESDD** assessments |

**Institutional integration workflow:**

```mermaid
flowchart LR
    S1["1️⃣ Installer draws<br/>rooftop polygon on mobile"]
    S2["2️⃣ SolarSense queries<br/>GEE · NASA POWER · PVGIS"]
    S3["3️⃣ Rules + Gemini<br/>produce yield score + layout"]
    S4["4️⃣ Bank sanctions<br/>de-risked green loan"]

    S1 --> S2 --> S3 --> S4

    style S1 fill:#FFF8E1,stroke:#F4B400,color:#1C2A24
    style S2 fill:#FFFDE7,stroke:#FFCA28,color:#1C2A24
    style S3 fill:#FFCA28,stroke:#1C2A24,color:#1C2A24
    style S4 fill:#F4B400,stroke:#1C2A24,color:#1C2A24
```

### 🗺️ Operational Roadmap

| Phase | Window | Milestone |
|:-----:|:------:|-----------|
| **1** | Months 1–6 | Pilot API integration with solar installers and partner microfinance banks across urban centers |
| **2** | Months 7–12 | Global Regulatory Engine expansion — adding net billing logic for US, EU, and Asian markets |
| **3** | Months 13–24 | National scale-up across the microfinance sector's green energy portfolio |

---

## 📜 License

[MIT](LICENSE) — free to use, learn from, and build on.

<div align="center">

**SolarSense** — because every solar loan deserves proof, not a guess. ☀️

<sub>Satellite telemetry · Deterministic solar physics · Guarded AI · Built for Green FinTech.</sub>

</div>
```
