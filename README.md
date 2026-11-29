# 🏗️ Multimodal Construction Intelligence Platform

**🌐 Live Demo:** [https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)

A full-stack web application built to help analyze construction site details, field notes, and site photos—combining multimodal AI analysis with an interactive construction assistant.

---

## 📌 Contents

- [🚀 Live Demo](#-live-demo)
- [🏗️ About the Project](#️-about-the-project)
- [⚡ What the Platform Can Do](#-what-the-platform-can-do)
- [🤖 What the AI Assistant Can Do](#-what-the-ai-assistant-can-do)
- [✅ Topic Requirements Satisfied](#-topic-requirements-satisfied)
- [🧠 Key Concepts & Keywords](#-key-concepts--keywords)
- [💻 Languages & Tech Stack](#-languages--tech-stack)
- [🔄 System Flow & API Routes](#-system-flow--api-routes)
- [☁️ Deployment & Environment Setup](#️-deployment--environment-setup)

---

## 🚀 Live Demo

Open the live application here: **[https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/)**

> ⏳ **Free Hosting Note:** The backend runs on Render's free tier and sleeps when idle. The first request after a break can take around 30–60 seconds to wake up.

---

## 🏗️ About the Project

Construction projects involve both structured details (such as project name, construction phase, area in sq. ft., and budget in `₹` INR) and unstructured field information (such as site notes and photographs). Reviewing everything manually can slow down early hazard or defect checks.

This platform brings project details, optional site images, and an AI assistant together in one web interface so users can inspect site conditions and ask follow-up questions easily.

---

## ⚡ What the Platform Can Do

- 📸 **Site & Image Analysis (`/api/analyze`):** Takes project details (`project_name`, `phase`, `area_sqft`, `budget_inr`, `notes`) and an optional uploaded image, then sends them for multimodal analysis.
- 🛡️ **Safety Checks:** Helps spot potential site hazards and safety concerns early.
- 🧱 **Crack & Surface Review:** Supports reviewing visible cracks or site conditions from uploaded photos and notes.
- 📐 **Planning & Budget Context:** Uses construction phase, area (`sq. ft.`), and budget (`INR`) together so responses fit the project context.
- 📋 **Structured Responses:** Uses Pydantic schemas (`ConstructionAnalysisResponse`) to keep API responses consistent.

---

## 🤖 What the AI Assistant Can Do

- 💬 **Follow-Up Questions (`/api/assistant`):** Answers construction-related questions while receiving `project_context` along with the user's `question`.
- 🛠️ **Practical Guidance:** Helps clarify next steps, inspection points, and general construction questions tied to the active project.
- ⚠️ **Basic Input Checks:** Catches empty questions (`HTTP 400`) and handles server/model errors (`HTTP 500`).

---

## ✅ Topic Requirements Satisfied

| Requirement | How It Is Covered |
| :--- | :--- |
| **Multimodal Input** | Handles text/project fields plus optional image uploads in `/api/analyze`. |
| **Construction Domain Use** | Focuses on safety, crack/condition review, planning, and INR budget context. |
| **AI Assistant** | Provides `/api/assistant` with `project_context` for follow-up questions. |
| **Validated Data Contracts** | Uses FastAPI and Pydantic models for structured inputs and outputs. |
| **Live Cloud Deployment** | Hosted on Render with environment variables instead of hardcoded keys. |

---

## 🧠 Key Concepts & Keywords

- **Domain Keywords:** Multimodal Construction Intelligence, Site Safety Analysis, Crack Assessment, Construction Planning, Budget (`INR`), Site Inspection, Construction Assistant.
- **Technical Keywords:** Multimodal LLM, REST API, FastAPI, React, Vite, Axios, Pydantic, CORS, Environment Variables, Render Deployment, Free-Tier Cold Start.

---

## 💻 Languages & Tech Stack

- **Languages:** Python, JavaScript, HTML, CSS
- **Frontend:** React, Vite, Axios
- **Backend:** FastAPI, Uvicorn, Pydantic, Google Gemini API
- **Hosting:** Render (Backend Web Service + Frontend Static Site)

---

## 🔄 System Flow & API Routes

1. **User Browser (`React + Vite`):** Opens [https://construction-ai-frontend.onrender.com/](https://construction-ai-frontend.onrender.com/) and sends requests using Axios (`VITE_API_URL`).
2. **Backend API (`FastAPI` on Render):** Receives requests and calls the Gemini service using `GEMINI_API_KEY`.
3. **Google Gemini API:** Generates the multimodal analysis or assistant reply.

### API Routes

- `GET /health` — Checks whether the backend service is up and running.
- `POST /api/analyze` — Accepts project fields and an optional image file to return a structured analysis.
- `POST /api/assistant` — Accepts a `question` and `project_context` and returns an assistant `reply`.

---

## ☁️ Deployment & Environment Setup

This project uses **only one API key** (`GEMINI_API_KEY` from Google AI Studio) on the backend. Never put your real API key inside your code or commit it to GitHub.

### Environment Variables

- **Backend (`GEMINI_API_KEY`):** Your Google AI Studio API key set in Render's backend environment variables.
- **Frontend (`VITE_API_URL`):** Your live backend URL (for example `https://construction-ai-backend.onrender.com`), which is not an API key—it just tells the frontend which backend URL to call.

### Render Configuration Used

- **Backend (Web Service):** Root directory `backend`, build command `pip install -r requirements.txt`, start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, and `GEMINI_API_KEY` set in Environment.
- **Frontend (Static Site):** Root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`, and `VITE_API_URL` set to the live backend URL.
