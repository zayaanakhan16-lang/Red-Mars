```markdown
<div align="center">

<img src="StockSense-Main/public/stocksense-logo.png" alt="StockSense" width="160" height="160">

# 🐄 StockSense

### De-Risking Global Livestock Credit — from orbit.

**Satellite telemetry, 5-layer herd fusion, and climate analytics turned into pre-sanction credit intelligence for livestock finance.**

[![Road to DevFest Karachi 2026](https://img.shields.io/badge/Road_to_DevFest-Karachi_2026-4285F4?style=for-the-badge&logo=google&logoColor=white&labelColor=202124)](https://gdg.community.dev/events/details/google-gdg-kolachi-presents-road-to-devfest-karachi-2026-buildathon-03-students/)

[![Buildathon 03: Students](https://img.shields.io/badge/Buildathon_03-Students-34A853?style=for-the-badge&logo=googledevelopers&logoColor=white&labelColor=202124)](https://gdg.community.dev/events/details/google-gdg-kolachi-presents-road-to-devfest-karachi-2026-buildathon-03-students/)

[![Build Secure Scale](https://img.shields.io/badge/Theme-Build_·_Secure_·_Scale-FBBC04?style=for-the-badge&labelColor=202124)](https://gdgkolachi.com/)

[![AI for Green Finance](https://img.shields.io/badge/AI_for_Green_Finance-Green_FinTech-A8E063?style=for-the-badge&labelColor=1C2A24)](#-gdg-devfest-kolachi-in-pakistan-karachi)
[![License: MIT](https://img.shields.io/badge/License-MIT-6FC78F?style=for-the-badge&labelColor=1C2A24)](StockSense-Main/LICENSE)

<br>

[![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Deno](https://img.shields.io/badge/Deno-Edge_Functions-000000?style=flat-square&logo=deno&logoColor=white)](https://deno.com)
[![Mapbox](https://img.shields.io/badge/Mapbox_GL-000000?style=flat-square&logo=mapbox&logoColor=white)](https://www.mapbox.com)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=black)](https://supabase.com)
[![Google Earth Engine](https://img.shields.io/badge/Earth_Engine-4285F4?style=flat-square&logo=googleearth&logoColor=white)](https://earthengine.google.com)
[![Groq](https://img.shields.io/badge/Groq-Llama_3.3_70B-F55036?style=flat-square&logo=meta&logoColor=white)](https://groq.com)
[![FAO GLW4](https://img.shields.io/badge/FAO_GLW4-1km_Baseline-6FC78F?style=flat-square&labelColor=1C2A24)](https://www.fao.org/livestock-systems/global-distributions/en/)
[![Sentinel-2](https://img.shields.io/badge/Sentinel--2_10m-6FC78F?style=flat-square&labelColor=1C2A24)](https://sentinels.copernicus.eu)

<br>

> 💡 **One idea:** *A bank should be able to draw a livestock farm or shed on a map anywhere on Earth and get a de-risked, audit-ready herd-loan decision in under three minutes.*

</div>

---

## 🎯 The Core Question

> **How can AI make climate-finance systems smarter and more predictive for livestock — the backbone of rural economies?**

Livestock contributes **40–60% of agricultural GDP** in developing economies and supports over **1.3 billion people** globally. Yet lenders have **no standardized, field-level data** to underwrite smallholder or commercial herds. StockSense closes that gap.

It converts a single farm polygon into the objective telemetry a credit officer needs before sanctioning a livestock loan:

| Question a lender must answer pre-sanction | StockSense answers it with |
|---|---|
| 🐄 How many animals are actually on this farm? | 5-layer fusion of FAO GLW4 baseline, national ID registries, VHR satellite counting, shed capacity, and milk records |
| 🌿 Is feed/fodder secure and climate-resilient? | Multi-year Sentinel-2 NDVI + rainfall + irrigation/water proxy |
| 🌡️ Will heat stress or floods wipe out milk yield? | Land Surface Temperature (LST) + Thermal Humidity Index (THI) + CHIRPS flood zones |
| 📈 Is the farm’s cash-flow enough to repay the loan? | Milk volume → herd-size proxy + species yield curves + alternative credit history |
| 🏚️ Can the shed/barn physically support the herd? | Rooftop/footprint segmentation + space-per-animal capacity upper bound |
| 📋 Is this a legitimate climate-smart/green loan? | Automated alignment with global green taxonomies & climate-risk frameworks |

---

## 🌍 The Problem — A Global Information Asymmetry in Livestock Lending

Livestock is one of the most climate-exposed assets on Earth. Heatwaves, droughts, and floods kill animals and collapse milk yields — transmitting straight into the financial system as surging Non-Performing Loans (NPLs).

- 💸 **Lenders must grow rural/livestock credit, blindfolded.** In Pakistan alone, the livestock financing gap is **PKR 4.0 trillion (50% unmet)**; sector NPLs have reached **8.7%–11.5%**. Globally, 500M+ smallholder livestock keepers lack formal credit histories.
- 🧾 **Underwriting is manual, slow, and unverifiable.** Bank officers must physically visit farms, count animals, check ear tags, and inspect sheds — costing **PKR 5,000–15,000 per visit** and taking **14–21 days**, with zero post-disbursement telemetry.
- 🐂 **Collateral is broken for smallholders.** Traditional banks demand **land mortgage** or **physical animal hypothecation via ear tags**. A smallholder with 5 cows has neither formal land title nor individual animal tracking.
- 🌊 **Climate shocks are correlated.** A heatwave or flood wipes out an entire cluster of borrowers together — social-collateral models collapse.
- 🛰️ **The data exists — but not where lenders can use it.** National registries, milk-cooperative ledgers, IoT collars, and satellite imagery live in fragmented silos, not inside a loan-origination system.

> Without automated pre-sanction telemetry, financial institutions cannot scale livestock lending without absorbing unquantified default risk.

---

## 💡 The Solution — Satellite + Data-Fusion Credit Intelligence

**StockSense is a globally scalable, automated livestock underwriting engine.** A credit officer or field agent draws the farm/shed polygon on a satellite map; within seconds the platform fuses **space, state, and supply-chain signals** to return a **livestock-loan suitability package**.

<table>
<tr>
<td width="50%">

### 🛰️ What it does

- 🗺️ Draw the farm/shed polygon on a live global satellite map
- 🐄 Fuse **5 layers of herd count**: FAO GLW4 + national traceability registries + VHR satellite counting + shed capacity + milk records/IoT
- 🌿 Verify fodder security with Sentinel-2 NDVI (grazing & feed biomass)
- 🌡️ Quantify heat stress via Land Surface Temperature & Thermal Humidity Index
- 🌊 Assess climate exposure with CHIRPS flood zones + SRTM elevation + water bodies
- 🏚️ Verify shed/barn capacity with footprint segmentation & space standards
- 🥛 Calculate repayment capacity via milk-volume proxies & vet records
- 🧠 Score **150+ livestock/dairy profiles** with a deterministic rules engine
- 🤖 Let **Groq (`llama-3.3-70b-versatile`)** plan only *after* rules decide what is plausible
- 📄 Export an audit-ready credit pack as a PDF

</td>
<td width="50%">

### 🏆 Why it wins this track

- 🎯 **Financial target system** — every output is a credit metric (herd count, yield, PD, LGD)
- ⚡ **Under 3 minutes** vs. 14–21 days manual field underwriting
- 🔍 **Explainable by design** — deterministic fusion first, AI narration second
- 🛡️ **Audit-ready** — maps to climate-risk frameworks & green taxonomies
- 📉 **Directly lowers Expected Loss** (PD × LGD × EAD)
- 🌐 **Global coverage** — works anywhere on Earth (not country-locked)
- 📱 **Mobile-first** — built for field agents and smallholder cooperatives, not just head-office analysts
- 🐄 **Replaces animal/land collateral with verifiable data collateral**

</td>
</tr>
</table>

---

## ⚙️ The Dual Engine — Explainable AI for Credit Decisions

A credit decision cannot be a hallucination. StockSense separates **deterministic fusion & rules** from **generative explanation** — the AI is only allowed to speak once the livestock rules have approved what is sensible.

```mermaid
flowchart LR
    A["🛰️ Multi-layer signals<br/>GLW4 · VHR · IDs · milk records · IoT · NDVI · LST · CHIRPS"]
    B["🧠 Tier 1 — Deterministic<br/>Herd Fusion + Livestock Rules Engine<br/>150+ profiles scored"]
    C["✅ Approved herd & risk set<br/>(edge cases & mismatches rejected)"]
    D["🤖 Tier 2 — Generative<br/>Groq Llama 3.3 70B<br/>herd plan · climate flags · covenants · tips"]
    E["🛡️ Guardrails re-check<br/>reject invented counts or species"]
    F["📊 Credit intelligence package<br/>herd count · milk proxy · climate risk · grade"]

    A --> B --> C --> D --> E --> F

    style A fill:#E8F5E9,stroke:#6FC78F,color:#1C2A24
    style B fill:#A8E063,stroke:#1C2A24,color:#1C2A24
    style C fill:#E8F5E9,stroke:#6FC78F,color:#1C2A24
    style D fill:#D9B84C,stroke:#1C2A24,color:#1C2A24
    style E fill:#A8E063,stroke:#1C2A24,color:#1C2A24
    style F fill:#6FC78F,stroke:#1C2A24,color:#1C2A24
```

| Engine | Job | Why a lender cares |
|:------:|-----|--------------------|
| 🧠 **Rules first** | Fuses 5 herd-count layers & scores 150+ livestock profiles against fodder, water, heat, shed capacity, market & vet access | Fast, explainable, hard to fool — no black box in underwriting |
| 🤖 **AI second** | Groq (`llama-3.3-70b-versatile`) turns approved candidates into herd plan, climate flags, covenants & field tips | Human-readable planning a credit officer can act on |
| 🛡️ **Guardrails always** | Rejects wrong species, impossible stocking density, invented counts, or contradictory advice | Trust is a product feature in financial decisioning |

> **The wow factor isn't "we used AI."** It's AI that must pass livestock physics and credit rules before it is allowed to speak.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U["👨‍💼 Credit Officer /<br/>Field Agent"] --> FE

    subgraph FE["🖥️ Frontend — React 18 + TypeScript"]
        MAP["🗺️ Mapbox GL<br/>global satellite map + polygon drawing"]
        UI["📊 Credit Dashboard<br/>Recharts · Tailwind · shadcn"]
        LOCAL["🧠 Local Livestock Rules Engine<br/>150+ species/dairy profiles"]
    end

    FE --> SB

    subgraph SB["⚡ Supabase Edge Functions — Deno (11 functions)"]
        A1["analyze-site"]
        A2["glw4-baseline"]
        A3["gee-fodder-ndvi"]
        A4["gee-climate-risk"]
        A5["herd-count-fusion"]
        A6["capacity-model"]
        A7["repayment-model"]
        A8["calendar-rules"]
        A9["taxonomy-tag"]
        A10["groq-narrative"]
        A11["export-pdf"]
    end

    SB --> EXT

    subgraph EXT["🌐 Earth Observation · Identity · Value Chain · AI"]
        GEE["🛰️ Google Earth Engine<br/>Sentinel-2 · SRTM · CHIRPS · VHR"]
        GLW["🌍 FAO GLW4<br/>global 1 km livestock baseline"]
        ID["🆔 LITS / ICAR ADE /<br/>national registries"]
        OM["🌦️ Open-Meteo<br/>weather + air quality + LST proxy"]
        IQ["🤖 Groq API<br/>llama-3.3-70b-versatile"]
    end

    A2 --> GLW
    A3 --> GEE
    A4 --> GEE
    A5 --> GLW
    A5 --> ID
    A5 --> GEE
    A10 --> IQ
    UI --> OM

    style U fill:#E8F5E9,stroke:#6FC78F,color:#1C2A24
    style FE fill:#F1F8E9,stroke:#A8E063,color:#1C2A24
    style SB fill:#E8F5E9,stroke:#6FC78F,color:#1C2A24
    style EXT fill:#F9FBE7,stroke:#A8E063,color:#1C2A24
```

### 🔄 From farm polygon to credit decision

```mermaid
sequenceDiagram
    autonumber
    actor O as 👨‍💼 Credit Officer
    participant M as 🗺️ StockSense Map
    participant E as ⚡ Edge Functions
    participant G as 🛰️ GEE / GLW4 / IDs / Open-Meteo
    participant R as 🧠 Rules + 🤖 Groq
    participant P as 📊 Credit Package

    O->>M: Draw farm / shed polygon
    M->>E: Send coordinates + save modal input
    E->>G: GLW4 baseline + NDVI + climate + ID/milk fusion
    G-->>E: Objective herd telemetry
    E->>R: Fuse herd count + score 150+ profiles
    R->>R: Tier 1 rules → Tier 2 guarded Groq memo
    R-->>P: Herd count + milk proxy + heat/flood risk + grade
    P-->>O: Audit-ready livestock-loan decision + PDF
```

---

## 📸 Demo — One Real Herd

> A walkthrough on a **9.1-acre mixed dairy farm in Sheikhupura, Pakistan** — works identically for São Paulo, Nairobi, or New South Wales.

<table>
<tr>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20draw-farm.png" alt="Draw the farm"></td>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20climate.png" alt="Climate analytics"></td>
</tr>
<tr>
<td align="center"><b>🖊️ Draw the farm</b><br>One polygon. Save modal opens. That's all it takes.</td>
<td align="center"><b>🌦️ Herd environment, instantly</b><br>Rainfall, temperature range, THI heat stress, air quality — full year.</td>
</tr>
<tr>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20analytics.png" alt="Analytics dashboard"></td>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20herd-map.png" alt="Herd plan on map"></td>
</tr>
<tr>
<td align="center"><b>📊 Full analytics dashboard</b><br>AQI, PM2.5, fodder NDVI, moisture, temp, rain + Herd Suitability radar.</td>
<td align="center"><b>🐄 Realistic herd plan, on the map</b><br>Pens, sheds, water troughs, cattle/buffalo/goats silhouettes — placed by rules.</td>
</tr>
<tr>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20pen-allocation.png" alt="Pen allocation"></td>
<td width="50%"><img src="StockSense-Main/public/Screenshot%20calendar.png" alt="Herd calendar"></td>
</tr>
<tr>
<td align="center"><b>🥧 Pen & species allocation + impact</b><br>Dairy cattle 45% · Buffalo 35% · Goats/sheep 20% → −12% mortality risk, +18% milk yield.</td>
<td align="center"><b>📅 Herd & feed calendar + tips</b><br>Breeding, vaccination, fodder harvest, heat-stress management, milk collection.</td>
</tr>
</table>

---

## 💰 Financial Impact — De-Risked Underwriting

Credit risk is quantified through the **Expected Loss** formula:

```
EL = PD × LGD × EAD
```

- 📉 **Lowers PD** — satellite fodder/water/heat data + milk records verify real herd productivity and repayment capacity.
- 🐄 **Lowers PD further** — accurate 5-layer herd count prevents over-lending and under-insuring.
- 🛡️ **Lowers LGD** — continuous monitoring + insurance linkage enables early intervention before total animal loss.
- ⚡ **Cuts origination cost** — physical visits become near-zero marginal cost after origination.

### Manual vs. Telemetry-Backed Livestock Underwriting

| Underwriting metric | 🧾 Traditional | 🐄 StockSense | 📈 Portfolio impact |
|---|---|---|---|
| Pre-sanction processing time | 14–21 days | **< 3 minutes** | ~98% faster origination |
| Field verification cost | PKR 5,000–15,000 / visit | Near-zero marginal cost | Lower operating expenditure |
| Animal count verification | Manual eye-count / ear-tag check | **5-layer data fusion** | Fraud & over-reporting reduction |
| Climate risk assessment | Subjective self-reporting | **LST + CHIRPS + NDVI + THI** | Lower Portfolio-at-Risk |
| Collateral requirement | Land mortgage / animal hypothecation | **Data collateral** | Financial inclusion |
| Regulatory alignment | Manual reporting | Automated taxonomy & climate mapping | Audit-ready |
| Expected Loss (EL) | Unmitigated baseline | De-risked baseline | Stronger Capital Adequacy |

---

## 📋 Regulatory & Market Alignment — Built for Global + Green-Finance Mandates

StockSense is engineered to plug into **global standards** and **national green-finance directives** without being locked to a single country:

| Framework / Directive | What it requires / offers | How StockSense delivers |
|---|---|---|
| 🌍 **FAO GLW4** | Global 1 km gridded livestock baseline | Day-one global coverage anywhere on Earth |
| 🆔 **LITS / ICAR ADE** | Open, sovereign animal traceability APIs | One adapter across multiple national registries |
| 🟢 **Green Banking / Sustainable Finance Guidelines** | Environmental & climate risk in credit underwriting | Telemetry-based pre-sanction assessment |
| 🧾 **ESRM / ESDD Frameworks** | Quantitative risk ratings & due diligence | Automated farm-level risk scoring |
| 🌿 **Green Taxonomies (EU / National / Pakistan PGT)** | Science-based classification, anti-greenwashing | Objective fodder, climate & stocking classification |
| 🌡️ **Climate Risk Management & Stress Testing** | Physical & transition risk scenarios | Farm-level heat, flood & drought exposure signals |
| 🛡️ **Livestock Insurance & First-Loss Schemes** | Risk cover for borrowers (e.g., Pakistan LISB / Risk Coverage, Africa index insurance) | Better underwriting + lower LGD + insurance linkage |

---

## ✨ Core Capabilities

### 🛰️ Global Satellite Farm Mapping
- Interactive Mapbox GL satellite map with polygon drawing — **works anywhere on Earth**
- Global geocoding search + currency selector (no Pakistan-only lock-in)
- Auto-detection of open pasture vs. built-up shed vs. mixed farm
- Fly-to animations, region search, side-by-side farm comparison
- Save Site modal after drawing (Farm Name, Herd Type, Country/Currency, optional count & milk volume)

### 🐄 Multi-Layer Herd Count & Verification (The Moat)

No single satellite counts every animal globally — StockSense fuses **five layers**:

| Layer | Global Source | What it gives | Smallholder | Commercial |
|---|---|---|---|---|
| **Baseline** | FAO GLW4 (1 km) | Regional density & plausibility bounds | ✅ Always | ✅ Always |
| **Identity** | LITS / ICAR ADE / national registries | Registered animals, species, vet history | ✅ Where available | ✅ Strong |
| **Satellite** | VHR (0.3 m) deep-learning CSR models | Direct count in open pasture + occlusion scaling | ⚠️ Proxy + field check | ✅ Direct count |
| **Capacity** | Shed footprint + space-per-animal standard | Upper bound on plausible herd size | ✅ Works | ✅ Works |
| **Value chain / IoT** | Milk-cooperative ledgers / wearables | Herd-size proxy via daily milk volume | ✅ Common | ✅ API |

**Deterministic count formula:**
1. Registered count = baseline
2. Milk volume ÷ species yield per animal = operational count estimate
3. Shed footprint ÷ space standard = capacity upper bound
4. VHR / field CV count = ground-truth correction
5. **Mismatch beyond threshold → flag for manual review / fraud check**

### 🌿 Fodder & Feed Security (Sentinel-2 NDVI @ 10m)

```
NDVI = (NIR − Red) / (NIR + Red)
```

| NDVI | Fodder / Grazing Meaning | Status |
|-----:|--------------------------|:------:|
| `< 0.2` | Bare soil / no grazing / critical feed deficit | 🔴 |
| `0.2 – 0.4` | Stressed / sparse pasture | 🟠 |
| `0.4 – 0.6` | Moderate fodder / crop-residue mix | 🟡 |
| `> 0.6` | Dense fodder / healthy grazing | 🟢 |

### 🌡️ Heat Stress & Climate Risk (LST + THI + CHIRPS)
- Land Surface Temperature anomaly → thermal stress proxy
- Temperature-Humidity Index (THI) → milk-yield drop & mortality risk
- CHIRPS rainfall/flood + SRTM elevation → flood & drought exposure
- Water-body proximity → drinking/cooling water security

### 🏚️ Infrastructure & Capacity Verification
- Shed/barn rooftop and footprint segmentation
- Space-per-animal standard → maximum plausible herd size
- Road/market access + milk-collection route viability

### 🥛 Repayment Capacity & Alternative Credit
- Milk volume → herd size → monthly cash-flow proxy
- Vet / vaccination history → mortality risk reduction
- Utility / mobile-money records → alternative creditworthiness

### 🤖 Guarded Herd Planning (Groq `llama-3.3-70b-versatile`)
- **Deterministic engine** — **150+ livestock/dairy profiles** (cattle, buffalo, goats, sheep, camels, mixed) scored instantly
- **Groq planner** — herd plan, pen/species allocation, climate advisories, covenants, expert tips, constrained by Tier-1 rules
- **Visual plan** — realistic animal silhouettes inside pens on the real satellite map; filter by species; hover for LSU & stocking density
- **Guardrails** — Groq never invents counts, yields, loan amounts, rates, or species outside the approved set

### 🛡️ Smart Edge-Case Detection
We don't underwrite cattle on a lake. Or a glacier. Or an empty city plot.

| Blocked / Flagged When | Threshold |
|------------------------|-----------|
| 🌊 Water bodies | ≥ 80% water in polygon |
| 🏜️ Extreme aridity | < 50 mm annual rain and no water source |
| ❄️ Polar regions | > 66° latitude |
| ⛰️ High altitude | > 4,500–5,000 m elevation |
| 🏙️ Urban core | ≥ 30% built-up with no shed/pasture |
| 🐄 Implausible density | Count exceeds shed/pasture capacity upper bound |
| 📉 Data mismatch | Registry vs. milk proxy vs. satellite count diverge beyond tolerance |

---

## 🧰 Tech Stack

| Layer | Tech | Why |
|------|------|-----|
| 🖥️ **Frontend** | React 18 · TypeScript 5 · Vite 5 | Type-safe and fast |
| 🎨 **UI** | Tailwind CSS 3 · shadcn/ui · Radix | Beautiful + accessible dark SaaS |
| 🗺️ **Mapping** | Mapbox GL JS 3 | Global satellite rendering + polygon drawing |
| 📊 **Charts** | Recharts | NDVI, rainfall, heat-stress, suitability visuals |
| 🔄 **State** | TanStack React Query 5 | Smart caching, offline-friendly |
| ⚡ **Backend** | Supabase Edge Functions (Deno) | Serverless, low latency |
| 🛰️ **Satellite** | Google Earth Engine | Sentinel-2 · SRTM · CHIRPS · VHR |
| 🌍 **Baseline** | FAO GLW4 | Global 1 km livestock density |
| 🆔 **Identity** | LITS / ICAR ADE / national registries | Interoperable animal traceability |
| 🤖 **AI** | Groq API · `llama-3.3-70b-versatile` | Guarded, low-latency, JSON-mode planning |
| 🌦️ **Weather** | Open-Meteo | Forecast + archive + air quality |
| 📄 **Export** | jsPDF | One-click audit-ready PDF |

---

## 📁 Project Structure

```
StockSense/
├── 🖥️ src/
│   ├── components/        # MapView · FarmDetailView · HerdPlanningSection · ClimateRiskView
│   │   └── ui/            # shadcn/ui primitives
│   ├── data/              # 150+ livestock profiles · species yield curves · space standards
│   ├── hooks/             # mobile · swipe · toast
│   ├── lib/               # herd fusion · backend callers · cache · guardrails
│   ├── pages/             # Index · NotFound
│   └── integrations/      # supabase client
├── ⚡ supabase/functions/ # 11 Deno edge functions
├── 🌐 api/                # global data adapters (GLW4 · LITS · ICAR · Open-Meteo)
├── 🎨 public/             # logo · favicons · demo screenshots
└── 🗄️ supabase/migrations/# database schema
```

---

## 🚀 Getting Started

### 1️⃣ Clone & install

```bash
git clone https://github.com/your-org/StockSense.git
cd StockSense
npm install
```

### 2️⃣ Configure secrets

```env
MAPBOX_TOKEN=               # Mapbox map + global geocoding
GEE_SERVICE_ACCOUNT_JSON=   # Google Earth Engine service-account key
GEE_PROJECT_ID=             # GCP project with Earth Engine enabled
GROQ_API_KEY=               # Groq API key
GROQ_MODEL=llama-3.3-70b-versatile
SUPABASE_URL=               # Supabase project URL
SUPABASE_ANON_KEY=          # Supabase anon key
```

> 🆓 **FAO GLW4**, **Open-Meteo**, and open **LITS / ICAR ADE** registries are free/public — no paid license needed for baseline coverage.

### 3️⃣ Run

```bash
npm run dev                # frontend
supabase functions serve   # edge functions
```

Open `http://localhost:5173` → draw a farm polygon anywhere on Earth → save → get your livestock credit intelligence package.

---

## 🌱 Impact — Green Finance Meets the Earth

| UN SDG | How StockSense helps |
|--------|----------------------|
| 🎯 **SDG 1 — No Poverty** | Unlocks collateral-free credit for smallholder livestock keepers |
| 🍖 **SDG 2 — Zero Hunger** | Better herd management, feed security, and milk/meat productivity |
| 🌍 **SDG 13 — Climate Action** | Heat-stress and flood risk integrated into lending decisions |
| ♻️ **SDG 12 — Responsible Production** | Right stocking density, better animal welfare, less waste |
| 🏦 **SDG 8 — Decent Work & Growth** | Formalizes rural livestock finance and value-chain inclusion |

StockSense directs capital toward genuinely sustainable livestock systems — and gives lenders the proof to back it.

---

## 🏆 GDG DevFest Kolachi in Pakistan, Karachi

StockSense is an **enterprise credit-decisioning engine** for commercial banks, microfinance banks, and livestock lenders globally, directly fulfilling two core missions:

| Mission | How StockSense delivers |
|---|---|
| 🔮 **Climate Finance Predictor** | Forecasts climate-linked financial outcomes — herd mortality risk (**−12%**), milk yield uplift (**+18%**), heat/flood exposure — for livestock loan portfolios |
| 🟢 **Green Investment Intelligence** | Automated scoring against global green taxonomies and climate-risk frameworks with audit-ready evidence |

**Institutional integration workflow:**

```mermaid
flowchart LR
    S1["1️⃣ Field agent draws<br/>farm/shed polygon on mobile"]
    S2["2️⃣ StockSense fuses<br/>GLW4 · IDs · VHR · NDVI · Open-Meteo"]
    S3["3️⃣ Rules + Groq<br/>produce herd count + credit score"]
    S4["4️⃣ Bank sanctions<br/>data-collateral livestock loan"]

    S1 --> S2 --> S3 --> S4

    style S1 fill:#E8F5E9,stroke:#6FC78F,color:#1C2A24
    style S2 fill:#F1F8E9,stroke:#A8E063,color:#1C2A24
    style S3 fill:#A8E063,stroke:#1C2A24,color:#1C2A24
    style S4 fill:#6FC78F,stroke:#1C2A24,color:#1C2A24
```

### 🗺️ Operational Roadmap

| Phase | Window | Milestone |
|:-----:|:------:|-----------|
| **1** | Months 1–3 | Global prototype: GLW4 + Sentinel-2 + open LITS/ICAR adapters + deterministic rules engine |
| **2** | Months 4–6 | Pilot with dairy cooperatives & MFBs using milk-record herd proxies (Pakistan & East Africa) |
| **3** | Months 7–12 | VHR satellite counting integration + IoT collar/API partners + bank LOS integration |
| **4** | Months 13–24 | Multi-country expansion (South Asia, Africa, Latin America) + portfolio climate stress-testing API |

---

## 📜 License

[MIT](StockSense-Main/LICENSE) — free to use, learn from, and build on.

<div align="center">

**StockSense** — because every livestock loan deserves proof, not a guess. 🐄

<sub>Satellite telemetry · 5-layer herd fusion · Guarded Groq AI · Built for Global Green FinTech.</sub>

</div>
```
