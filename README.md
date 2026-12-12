# 🏗️ Multimodal Construction Intelligence Platform

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-OPEN_LIVE_APP-2ea44f?style=for-the-badge)](https://construction-ai-frontend.onrender.com/)
[![Demo Video](https://img.shields.io/badge/🎬_DEMO_VIDEO-WATCH_ON_DRIVE-0e7490?style=for-the-badge)](https://drive.google.com/file/d/1G363mBtg8YSmkQ8JbquYqUs2c5FogB7c/view?usp=sharing)
[![Documentation](https://img.shields.io/badge/📄_DOCUMENTATION-READ_DOCX-0f294a?style=for-the-badge)](./Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx)

> 🌐 **Live Application:** **[https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)**

> 🎬 **Explainable Demo Video:** **[https://drive.google.com/file/d/1G363mBtg8YSmkQ8JbquYqUs2c5FogB7c/view?usp=sharing](https://drive.google.com/file/d/1G363mBtg8YSmkQ8JbquYqUs2c5FogB7c/view?usp=sharing)**

> 📄 **Project Documentation:** **[Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx](./Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx)**

An AI-powered full-stack web platform designed to analyze construction site parameters, weather conditions, field notes, and site photos—pairing **multimodal visual + weather + text evaluation** with a **context-aware construction engineering AI assistant**.

---

## 📋 Table of Contents

- [🚀 Live Demo](#-live-demo)
- [🎬 Explainable Demo Video](#-explainable-demo-video)
- [📄 Project Documentation](#-project-documentation)
- [🏗️ About the Project](#️-about-the-project)
- [⚡ What the Platform Can Do](#-what-the-platform-can-do)
- [🤖 What the AI Assistant Can Do](#-what-the-ai-assistant-can-do)
- [✅ Domain & Topic Requirements Satisfied](#-domain--topic-requirements-satisfied)
- [🧠 Key Concepts & Keywords](#-key-concepts--keywords)
- [💻 Languages & Tech Stack](#-languages--tech-stack)
- [📁 Repository Structure](#-repository-structure)
- [🗺️ System Architecture & API Endpoints](#️-system-architecture--api-endpoints)
- [🧪 Sample Test Cases (What to Try on the App)](#-sample-test-cases-what-to-try-on-the-app)
- [⚙️ Setup, Commands & Deployment](#️-setup-commands--deployment)

---

## 🚀 Live Demo

- **🌍 Live Frontend App:** [https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)
- **⚙️ Backend API:** Hosted on Render (`FastAPI` + `Uvicorn`)

> ⏳ **Free Tier Wake-Up Note:** Because the backend runs on Render's free tier, it can sleep after periods of inactivity. The **very first request** after a break may take around **30–60 seconds** while the server wakes up.

---

## 🎬 Explainable Demo Video

- **🎥 Watch Walkthrough Video:** [https://drive.google.com/file/d/1G363mBtg8YSmkQ8JbquYqUs2c5FogB7c/view?usp=sharing](https://drive.google.com/file/d/1G363mBtg8YSmkQ8JbquYqUs2c5FogB7c/view?usp=sharing)
- Demonstrates end-to-end multimodal crack & weather inspection, context-aware Construction Assistant follow-up Q&A, PDF report export, and baseline evaluation.

---

## 📄 Project Documentation

- **📘 Full Technical Documentation (Word / `.docx`):** [`Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx`](./Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx)
  - Contains the complete project overview, application scenarios, 4-tier system architecture & flow diagram, REST API specifications (`GET /health`, `POST /api/analyze`, `POST /api/assistant`), local setup commands, frontend UI walkthrough, Render deployment guide, and end-to-end verification test matrix.

---

## 🏗️ About the Project

Construction site engineering and project management require combining structured project parameters—such as project name, active construction phase, total area in square feet, and reference budget in Indian Rupees (`₹` INR)—with site weather conditions, unstructured field observations, site notes, and photographic evidence. Reviewing these streams separately or manually can delay spotting safety risks, cracks, weather-driven curing issues, or schedule/cost overruns.

**Multimodal Construction Intelligence Platform** brings site metadata, weather conditions, optional site imagery, quick presets, report export, and a context-aware AI assistant into one interface so users can run structured site evaluations and ask follow-up questions grounded in their active project context.

---

## ⚡ What the Platform Can Do

- 📸 **Multimodal Site Analysis (`/api/analyze`):** Evaluates project details (`project_name`, `phase`, `area_sqft`, `budget_inr`, `weather/conditions`, `notes`) along with an optional uploaded image (`JPG`, `PNG`, `WEBP` via `multipart/form-data`), supported by Quick Demo Presets (*Rainy Slab Crack*, *High-Heat Curing*, *Masonry & Scaffolding*) and **Reset Fields**.
- 🛡️ **Safety & Hazard Assessment:** Identifies phase-specific, weather-linked, and image-observed workplace hazards (such as wet slab slip hazards, rain-exposed electrical lines, or heat stress) and recommends immediate safety actions.
- 🧱 **Crack & Surface Condition Diagnostics:** Inspects concrete/masonry photos paired with weather and field notes to detect cracks, estimate severity, identify likely causes (such as thermal shrinkage with early moisture exposure or plastic shrinkage under high heat), and suggest inspection steps.
- 📐 **Phase Planning & INR Budget Valuation:** Connects the active construction phase, site area (`sq. ft.`), and site/weather conditions with the reference budget (`₹`) to flag schedule status (`ON TRACK` or `AT RISK`) and outline planning/valuation actions.
- 🌦️ **Weather & Daily Site Advisory:** Evaluates weather and surface conditions (such as `Rainy 28°C with wet slab surface` or `36°C` hot/dry curing), displays an advisory badge (such as `CAUTION`), and provides daily site and curing precautions.
- 📄 **Report Export (`Copy Summary` & `Print / Save PDF`):** Lets users copy a quick summary or print/save a clean report layout directly from the workspace.
- 📋 **Structured Schema Output:** Uses Pydantic models so responses follow a consistent, validated schema.

---

## 🤖 What the AI Assistant Can Do

- 💬 **Context-Aware Q&A (`/api/assistant`):** Answers follow-up construction questions while receiving `project_context` together with `question`.
- ⚡ **Quick Prompt Chips & Custom Questions:** Supports one-click follow-up prompts (such as site status summaries, priorities, resolution steps, weather sequencing, and pre-resumption checks) as well as custom questions.
- 🛡️ **Validation & Error Handling:** Rejects empty questions (`HTTP 400`) and reports server/API issues cleanly (`HTTP 500`).

---

## ✅ Domain & Topic Requirements Satisfied

| 🎯 Requirement Area | ✅ How This Project Satisfies It |
| :--- | :--- |
| **Multimodal Input Processing** | Accepts project/text/weather fields plus optional image uploads (`JPG`, `PNG`, `WEBP`) in `/api/analyze`. |
| **Construction Domain Focus** | Built for construction workflows—safety hazards, crack diagnostics, weather/curing advisory, phase planning, and INR budget valuation. |
| **Interactive AI Assistant** | Dedicated `/api/assistant` endpoint takes `project_context` and `question` for contextual follow-up answers. |
| **Structured API Contracts** | Uses FastAPI and Pydantic schemas for request validation and structured JSON responses. |
| **Cloud Deployment & Secret Safety** | Deployed on Render with `GEMINI_API_KEY` and `VITE_API_URL` configured via environment variables (no hardcoded keys). |

---

## 🧠 Key Concepts & Keywords

- **🏷️ Domain Keywords:** Multimodal Construction Intelligence, Site Safety Analysis, Crack Assessment, Weather & Curing Advisory, Construction Planning, Project Budget (`INR`), Site Inspection, Construction Engineering Assistant.
- **🔧 Technical Keywords:** Multimodal LLM, RESTful API, FastAPI, Uvicorn, React, Vite, Axios, Pydantic Validation, CORS Middleware, Environment Variables, Decoupled Deployment, Free-Tier Cold Start.

---

## 💻 Languages & Tech Stack

- **Languages:** Python 3.10+, JavaScript (ES6+), HTML5, CSS3
- **Frontend:** React, Vite, Axios
- **Backend:** FastAPI, Uvicorn, Pydantic, `python-multipart`, Google GenAI SDK (`google-genai`)
- **Deployment:** Render (Web Service for Backend + Static Site for Frontend)

---

## 📁 Repository Structure

```text
multimodal-construction-intelligence-platform/
├── backend/
│   ├── app/
│   │   └── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx
├── Multimodal_System_Architecture.jpeg
└── README.md
