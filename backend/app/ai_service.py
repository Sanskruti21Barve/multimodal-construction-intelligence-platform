import os
from google import genai
from google.genai import types
from .schemas import ConstructionAnalysisResponse, WeatherAdvisory


def _fallback_weather_advisory(phase: str, weather_info: str) -> WeatherAdvisory:
    cleaned_weather = weather_info.strip()
    lower_w = cleaned_weather.lower()

    if any(word in lower_w for word in ["rain", "storm", "thunder", "flood", "heavy wind", "gust"]):
        level = "Restricted"
    elif cleaned_weather:
        level = "Caution"
    else:
        level = "Caution"

    return WeatherAdvisory(
        condition_summary=(
            cleaned_weather
            if cleaned_weather
            else f"General site conditions for '{phase or 'active construction'}' (no specific forecast entered)"
        ),
        advisory_level=level,
        work_precautions=[
            "Protect freshly poured concrete, exposed reinforcement, and moisture-sensitive materials from rain or dew",
            "Pause high-elevation or crane/scaffold work if wind gusts or wet surfaces create slip/fall risks",
        ],
    )


def _fallback_analysis(
    project_name: str,
    phase: str,
    notes: str,
    area_sqft: str,
    budget_inr: str,
    weather_info: str,
    has_image: bool,
) -> ConstructionAnalysisResponse:
    return ConstructionAnalysisResponse(
        project_name=project_name or "Untitled Site",
        phase=phase or "Execution",
        executive_summary=(
            f"Preliminary MVP assessment for '{project_name or 'Untitled Site'}' during the "
            f"'{phase or 'Execution'}' phase based on site notes and "
            f"{'uploaded visual evidence' if has_image else 'text/project parameters'}."
        ),
        safety={
            "risk_level": "Medium",
            "hazards": [
                "Unverified fall/trip zones or active material movement near work area",
                notes.strip() if notes.strip() else "General active construction site hazards requiring daily toolbox check",
            ],
            "immediate_actions": [
                "Verify helmets, safety footwear, and high-visibility vests for all workers on site",
                "Barricade open edges or active inspection zones before continuing work",
            ],
        },
        crack_assessment={
            "crack_detected": has_image,
            "severity": "Moderate" if has_image else "None",
            "likely_cause": "Surface curing stress, minor settlement, or load variation (verify visually)",
            "inspection_steps": [
                "Mark crack tips with date/width gauge and monitor progression over 7 days",
                "Engage a qualified structural engineer if crack width exceeds hairline/non-structural limits",
            ],
        },
        planning_and_valuation={
            "schedule_status": "At Risk" if has_image else "On Track",
            "planning_actions": [
                "Complete safety and defect check before starting the next concrete/finishing activity",
                "Log daily progress and material delivery status in the site tracker",
            ],
            "estimated_valuation_inr": budget_inr or f"Rough baseline for {area_sqft or '1,000'} sq.ft — set GEMINI_API_KEY for AI estimate",
            "valuation_notes": [
                "Preliminary decision-support estimate only; confirm BOQ rates and measurements with quantity surveyor",
                "Account for rework/remediation buffer if defects or schedule delays are confirmed",
            ],
        },
        weather_advisory=_fallback_weather_advisory(phase, weather_info),
    )


def _get_client(api_key: str) -> genai.Client:
    return genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(api_version="v1beta"),
    )


def analyze_construction_site(
    project_name: str,
    phase: str,
    area_sqft: str,
    budget_inr: str,
    notes: str,
    weather_info: str = "",
    image_bytes: bytes | None = None,
    mime_type: str | None = None,
) -> ConstructionAnalysisResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_analysis(
            project_name,
            phase,
            notes,
            area_sqft,
            budget_inr,
            weather_info,
            bool(image_bytes),
        )

    client = _get_client(api_key)
    prompt = f"""
You are a Construction Intelligence Assistant for preliminary site decision support.
Analyze the following project data, site observations, weather/site conditions, and optional image.
Provide practical, clear, structured insights across safety, crack/defect assessment, planning, valuation, and weather/site advisory.
Note that outputs are preliminary decision support and do not replace licensed engineering sign-off.

Project Name: {project_name or "Not specified"}
Current Phase: {phase or "Not specified"}
Approximate Area (sq.ft): {area_sqft or "Not specified"}
Target / Reference Budget (INR): {budget_inr or "Not specified"}
Site Weather / Conditions: {weather_info or "Not specified"}
Site Notes / Observations: {notes or "No additional text notes provided"}
"""
    contents: list = [prompt]
    if image_bytes and mime_type:
        contents.append(types.Part.from_bytes(data=image_bytes, mime_type=mime_type))

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=contents,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ConstructionAnalysisResponse,
            temperature=0.2,
        ),
    )

    if response.parsed:
        return response.parsed
    return ConstructionAnalysisResponse.model_validate_json(response.text)


def answer_construction_assistant(question: str, project_context: str = "") -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return (
            "GEMINI_API_KEY is not set yet. Once added, I can answer follow-up questions using your "
            f"active site context ({project_context[:180] if project_context else 'no context provided'})."
        )

    client = _get_client(api_key)
    prompt = f"""
You are a helpful Construction Intelligence Assistant.
Answer the user's follow-up question concisely and practically using the project context below.

Project Context:
{project_context or "None provided"}

User Question:
{question}
"""
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(temperature=0.3),
    )
    return (response.text or "").strip()