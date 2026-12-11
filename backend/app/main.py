import os
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from .ai_service import answer_construction_assistant, analyze_construction_site
from .schemas import AssistantRequest, AssistantResponse, ConstructionAnalysisResponse

app = FastAPI(
    title="Multimodal Construction Intelligence Platform API",
    version="1.0.0",
)

allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "*")
allow_origins = (
    ["*"]
    if allowed_origins_env.strip() == "*"
    else [origin.strip() for origin in allowed_origins_env.split(",") if origin.strip()]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "multimodal-construction-intelligence"}


@app.post("/api/analyze", response_model=ConstructionAnalysisResponse)
async def analyze_site(
    project_name: str = Form(""),
    phase: str = Form(""),
    area_sqft: str = Form(""),
    budget_inr: str = Form(""),
    notes: str = Form(""),
    weather_info: str = Form(""),
    image: UploadFile | None = File(default=None),
):
    image_bytes: bytes | None = None
    mime_type: str | None = None

    if image is not None and image.filename:
        mime_type = image.content_type or "image/jpeg"
        if not mime_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Uploaded file must be an image.")
        image_bytes = await image.read()

    try:
        return analyze_construction_site(
            project_name=project_name,
            phase=phase,
            area_sqft=area_sqft,
            budget_inr=budget_inr,
            notes=notes,
            weather_info=weather_info,
            image_bytes=image_bytes,
            mime_type=mime_type,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {exc}") from exc


@app.post("/api/assistant", response_model=AssistantResponse)
def construction_assistant(payload: AssistantRequest):
    if not payload.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")
    try:
        reply = answer_construction_assistant(payload.question, payload.project_context)
        return AssistantResponse(reply=reply)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Assistant failed: {exc}") from exc