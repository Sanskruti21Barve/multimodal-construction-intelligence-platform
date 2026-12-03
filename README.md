# 🏗️ Multimodal Construction Intelligence Platform

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Live_App-2ea44f?style=for-the-badge)](https://construction-ai-frontend.onrender.com/)
[![Demo Video](https://img.shields.io/badge/🎬_Demo_Video-Watch_on_Drive-0e7490?style=for-the-badge)](https://drive.google.com/file/d/1buOJVT4x4RitRR3r7KoutXX5OyV-ViNo/view?usp=sharing)
[![Documentation](https://img.shields.io/badge/📄_Documentation-Read_DOCX-0f294a?style=for-the-badge)](./Documentation.docx)

> **🌐 Live Application:** **[https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)**

> **🎬 Explainable Demo Video:** **[https://drive.google.com/file/d/1buOJVT4x4RitRR3r7KoutXX5OyV-ViNo/view?usp=sharing](https://drive.google.com/file/d/1buOJVT4x4RitRR3r7KoutXX5OyV-ViNo/view?usp=sharing)**

> **📄 Project Documentation:** **[Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx](./Documentation.docx)**

An AI-powered full-stack web platform designed to analyze construction site parameters, field notes, and site photos—pairing **multimodal visual + text evaluation** with an interactive **construction engineering AI assistant**.

---

## 📑 Table of Contents

- [🚀 Live Demo](#-live-demo)
- [🎬 Explainable Demo Video](#-explainable-demo-video)
- [📄 Project Documentation](#-project-documentation)
- [🏗️ About the Project](#️-about-the-project)
- [⚡ What the Platform Can Do](#-what-the-platform-can-do)
- [🤖 What the AI Assistant Can Do](#-what-the-ai-assistant-can-do)
- [✅ Domain & Topic Requirements Satisfied](#-domain--topic-requirements-satisfied)
- [🧠 Key Concepts & Keywords](#-key-concepts--keywords)
- [💻 Languages & Tech Stack](#-languages--tech-stack)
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

- **🎥 Watch Walkthrough Video:** [https://drive.google.com/file/d/1buOJVT4x4RitRR3r7KoutXX5OyV-ViNo/view?usp=sharing](https://drive.google.com/file/d/1buOJVT4x4RitRR3r7KoutXX5OyV-ViNo/view?usp=sharing)
- Demonstrates end-to-end multimodal crack & site inspection, context-aware Construction Assistant follow-up Q&A, and text-only baseline evaluation.

---

## 📄 Project Documentation

- **📘 Full Technical Documentation (Word / `.docx`):** [`Multimodal_Construction_Intelligence_Platform_Documentation-v3_2.docx`](./Documentation.docx)
  - Contains the complete project overview, real-world scenarios, 4-layer system architecture & flowchart, REST API specifications (`GET /health`, `POST /api/analyze`, `POST /api/assistant`), local setup steps, UI walkthrough, Render deployment guide, and verification test matrix.

---

## 🏗️ About the Project

Construction projects combine structured inputs (such as project name, current phase, area in sq. ft., and budget in `₹` INR) with unstructured field inputs (such as site notes and photographs). Reviewing these pieces separately or manually can delay spotting safety risks, cracks, or planning issues early.

**Multimodal Construction Intelligence Platform** brings site metadata, optional site imagery, and an AI assistant into one interface so users can run a structured analysis and ask follow-up questions grounded in their project context.

---

## ⚡ What the Platform Can Do

- 📸 **Multimodal Site Analysis (`/api/analyze`):** Evaluates project details (`project_name`, `phase`, `area_sqft`, `budget_inr`, `notes`) along with an optional uploaded image (`multipart/form-data`).
- 🛡️ **Safety & Hazard Assessment:** Identifies potential on-site safety hazards and operational precautions.
- 🧱 **Crack & Surface Condition Review:** Examines visible surface cracks or site conditions from uploaded images and notes.
- 📐 **Phase & Planning Insights:** Connects the current construction phase and site area (`sq. ft.`) with practical execution and planning considerations.
- 💰 **Budget Awareness (`INR`):** Considers project budget (`₹`) and area alongside site inputs.
- 📋 **Structured Output:** Uses Pydantic models (`ConstructionAnalysisResponse`) so responses follow a consistent schema.

---

## 🤖 What the AI Assistant Can Do

- 💬 **Context-Aware Q&A (`/api/assistant`):** Answers follow-up construction questions while receiving `project_context` together with `question`.
- 🔍 **Targeted Follow-Ups:** Helps clarify site inspection points, next steps, and construction questions based on the active project.
- 🛡️ **Validation & Error Handling:** Checks for empty questions (`HTTP 400`) and reports errors cleanly (`HTTP 500`).

---

## ✅ Domain & Topic Requirements Satisfied

| 🎯 Requirement Area | ✅ How This Project Satisfies It |
| :--- | :--- |
| **Multimodal Input Processing** | Accepts project/text fields plus optional image uploads (`image/*`) in `/api/analyze`. |
| **Construction Domain Focus** | Built for construction workflows—safety, crack/condition review, phase planning, and INR budget context. |
| **Interactive AI Assistant** | Dedicated `/api/assistant` endpoint takes `project_context` and `question` for contextual follow-up answers. |
| **Structured API Contracts** | Uses FastAPI and Pydantic schemas (`AssistantRequest`, `AssistantResponse`, `ConstructionAnalysisResponse`). |
| **Cloud Deployment & Secret Safety** | Deployed on Render with `GEMINI_API_KEY` and `VITE_API_URL` configured via environment variables (no hardcoded keys). |

---

## 🧠 Key Concepts & Keywords

- **🏷️ Domain Keywords:** Multimodal Construction Intelligence, Site Safety Analysis, Crack Assessment, Construction Planning, Project Budget (`INR`), Site Inspection, Construction Engineering Assistant.
- **🔧 Technical Keywords:** Multimodal LLM, RESTful API, FastAPI, React, Vite, Axios, Pydantic Validation, CORS Middleware, Environment Variables, Decoupled Deployment, Free-Tier Cold Start.

---

## 💻 Languages & Tech Stack

- **Languages:** Python, JavaScript, HTML, CSS
- **Frontend:** React, Vite, Axios
- **Backend:** FastAPI, Uvicorn, Pydantic, Google Gemini API
- **Deployment:** Render (Web Service for Backend + Static Site for Frontend)

---

## 🗺️ System Architecture & API Endpoints

### System Architecture

![Multimodal Construction Intelligence Platform System Architecture](./assets/system-architecture.png)

### API Endpoints Overview

- `GET /health` — Confirms the backend service is running (`status: "ok"`).
- `POST /api/analyze` — Accepts `project_name`, `phase`, `area_sqft`, `budget_inr`, `notes`, and an optional `image` file (`image/*`), returning `ConstructionAnalysisResponse`.
- `POST /api/assistant` — Accepts `question` and `project_context` in JSON and returns `AssistantResponse` (`reply`).

---

## 🧪 Sample Test Cases (What to Try on the App)

Open **[https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)** and try these test scenarios:

1. **Test Case 1 — Foundation / Structural Phase Analysis (Text + Numbers)**
  - **Inputs:** Project Name: `Greenfield Residential Block A`, Phase: `Foundation`, Area: `2400` sq. ft., Budget: `3500000` (`₹35,00,000`), Notes: `Checking excavation safety, drainage, and concrete curing readiness.`
  - **What to Check:** Confirm the platform returns structured safety, planning, and budget-aware insights.
2. **Test Case 2 — Multimodal Crack & Site Photo Inspection (Image + Notes)**
  - **Inputs:** Upload a construction or wall/surface photo (such as a concrete/plaster surface or crack image) along with phase and notes.
  - **What to Check:** Verify the image is accepted without MIME-type errors and the analysis references visible site/surface details.
3. **Test Case 3 — Context-Aware AI Assistant Follow-Up**
  - **Inputs:** After running a site analysis, ask a follow-up question in the assistant such as: `"What safety checks should we prioritize before moving to the next phase within this budget?"`
  - **What to Check:** Confirm the assistant responds using the active project context rather than giving a generic unrelated reply.
4. **Test Case 4 — Cold-Start & Empty Input Check**
  - **Inputs:** If the backend was idle, allow up to ~30–60 seconds on the first request; also test submitting an empty assistant prompt to verify validation handling.

---

## ⚙️ Setup, Commands & Deployment

> **Note on API Keys:** Only **one** API key is used in this project (`GEMINI_API_KEY` from Google AI Studio) on the backend. `VITE_API_URL` on the frontend is simply the backend URL (not a second API key). Do **not** commit real API keys to GitHub.

### 1. Clone the Repository

```bash
git clone [https://github.com/Sanskruti21Barve/multimodal-construction-intelligence-platform.git](https://github.com/Sanskruti21Barve/multimodal-construction-intelligence-platform.git)
cd multimodal-construction-intelligence-platform
```

### 2. Local Backend Commands (FastAPI)

```powershell
# Windows (PowerShell):
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:GEMINI_API_KEY="your_gemini_api_key_here"
uvicorn app.main:app --reload --port 8000
```

```cmd
# Windows (CMD):
cd backend
python -m venv .venv
.venv\Scripts\activate.bat
pip install -r requirements.txt
set GEMINI_API_KEY=your_gemini_api_key_here
uvicorn app.main:app --reload --port 8000
```

```bash
# macOS / Linux (Bash):
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export GEMINI_API_KEY="your_gemini_api_key_here"
uvicorn app.main:app --reload --port 8000
```

### 3. Local Frontend Commands (React + Vite)

```bash
# Open a second terminal from the repository root (Windows / macOS / Linux):
cd frontend
npm install
npm run dev

# Optional local frontend/.env configuration:
# Windows (PowerShell): "VITE_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)" | Out-File -FilePath .env -Encoding utf8
# macOS / Linux (Bash): printf "VITE_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)\n" > .env
```

### 4. Render Deployment Commands & Settings

- **Backend (`Web Service`):**
  - **Root Directory:** `backend`
  - **Build Command:** `pip install -r requirements.txt`
  - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
  - **Environment Variable:** `GEMINI_API_KEY` = *(your Google AI Studio API key)*
- **Frontend (`Static Site`):**
  - **Root Directory:** `frontend`
  - **Build Command:** `npm install && npm run build`
  - **Publish Directory:** `dist`
  - **Environment Variable:** `VITE_API_URL` = *(your live backend URL, e.g., `https://construction-ai-backend.onrender.com`)*
