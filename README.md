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
