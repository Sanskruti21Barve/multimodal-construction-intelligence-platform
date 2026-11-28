from pydantic import BaseModel, Field


class SafetyAnalysis(BaseModel):
    risk_level: str = Field(description="Low, Medium, or High")
    hazards: list[str] = Field(description="Identified site safety hazards")
    immediate_actions: list[str] = Field(description="Recommended safety controls and PPE checks")


class CrackAssessment(BaseModel):
    crack_detected: bool = Field(description="Whether structural or surface cracks are visible or reported")
    severity: str = Field(description="None, Minor, Moderate, or Severe")
    likely_cause: str = Field(description="Probable cause such as thermal shrinkage, settlement, or moisture")
    inspection_steps: list[str] = Field(description="Recommended follow-up checks")


class PlanningAndValuation(BaseModel):
    schedule_status: str = Field(description="On Track, At Risk, or Delayed")
    planning_actions: list[str] = Field(description="Next steps for scheduling and site coordination")
    estimated_valuation_inr: str = Field(description="Rough cost or valuation estimate in INR with brief basis")
    valuation_notes: list[str] = Field(description="Key cost drivers or budget risks")


class ConstructionAnalysisResponse(BaseModel):
    project_name: str
    phase: str
    executive_summary: str
    safety: SafetyAnalysis
    crack_assessment: CrackAssessment
    planning_and_valuation: PlanningAndValuation


class AssistantRequest(BaseModel):
    question: str
    project_context: str = ""


class AssistantResponse(BaseModel):
    reply: str