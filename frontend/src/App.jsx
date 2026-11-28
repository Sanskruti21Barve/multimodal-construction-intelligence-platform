import React, { useEffect, useState } from "react";
import { analyzeSiteData, askConstructionAssistant } from "./api";

const COMMAND_STYLES = `
  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.85); }
  }
  .hud-root {
    min-height: 100vh;
    background:
      radial-gradient(circle at 12% 8%, rgba(34, 211, 238, 0.12), transparent 36%),
      radial-gradient(circle at 88% 14%, rgba(245, 158, 11, 0.10), transparent 38%),
      linear-gradient(180deg, #060a13 0%, #0b1120 55%, #070c16 100%);
    color: #e2e8f0;
    font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
    padding: 28px 18px 72px;
    box-sizing: border-box;
  }
  .hud-container {
    max-width: 1120px;
    margin: 0 auto;
  }
  .hud-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    padding: 22px 24px;
    border-radius: 16px;
    background: rgba(15, 23, 42, 0.78);
    border: 1px solid rgba(56, 189, 248, 0.22);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(12px);
    margin-bottom: 20px;
  }
  .hud-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #22d3ee;
    margin-bottom: 8px;
  }
  .hud-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: #22d3ee;
    box-shadow: 0 0 12px #22d3ee;
    animation: pulseGlow 2s infinite;
  }
  .hud-title {
    margin: 0;
    font-size: clamp(22px, 3.2vw, 32px);
    font-weight: 800;
    letter-spacing: -0.02em;
    background: linear-gradient(90deg, #f8fafc 0%, #7dd3fc 55%, #22d3ee 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .hud-subtitle {
    margin: 6px 0 0;
    font-size: 14px;
    color: #94a3b8;
    max-width: 680px;
    line-height: 1.5;
  }
  .hud-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .hud-pill {
    font-size: 12px;
    font-weight: 600;
    color: #bae6fd;
    background: rgba(14, 165, 233, 0.12);
    border: 1px solid rgba(56, 189, 248, 0.28);
    padding: 6px 12px;
    border-radius: 999px;
  }
  .hud-card {
    background: rgba(15, 23, 42, 0.82);
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 16px;
    padding: 22px;
    margin-bottom: 18px;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(10px);
  }
  .hud-section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 16px;
  }
  .hud-section-title {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #f8fafc;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .hud-step-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 800;
    color: #041019;
    background: linear-gradient(135deg, #22d3ee, #38bdf8);
    box-shadow: 0 0 16px rgba(34, 211, 238, 0.35);
  }
  .hud-grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
  }
  .hud-grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
    margin-bottom: 18px;
  }
  .hud-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 6px;
  }
  .hud-input, .hud-textarea {
    width: 100%;
    padding: 11px 13px;
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.24);
    background: rgba(2, 6, 23, 0.72);
    color: #f8fafc;
    font-size: 14px;
    font-family: inherit;
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .hud-input:focus, .hud-textarea:focus {
    border-color: #22d3ee;
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.16);
  }
  .hud-dropzone {
    margin-top: 6px;
    border: 1.5px dashed rgba(56, 189, 248, 0.35);
    border-radius: 12px;
    padding: 16px;
    background: rgba(2, 6, 23, 0.52);
    transition: border-color 0.2s, background 0.2s;
  }
  .hud-dropzone.drag-active {
    border-color: #22d3ee;
    background: rgba(34, 211, 238, 0.08);
  }
  .hud-btn-primary {
    background: linear-gradient(135deg, #06b6d4 0%, #2563eb 100%);
    color: #ffffff;
    border: 1px solid rgba(125, 211, 252, 0.35);
    border-radius: 10px;
    padding: 11px 22px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.3);
    transition: transform 0.15s, filter 0.15s, opacity 0.15s;
  }
  .hud-btn-primary:hover:not(:disabled) {
    transform: translateY(-1px);
    filter: brightness(1.08);
  }
  .hud-btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .hud-btn-secondary {
    background: rgba(30, 41, 59, 0.9);
    color: #e2e8f0;
    border: 1px solid rgba(148, 163, 184, 0.3);
    border-radius: 10px;
    padding: 11px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
  }
  .hud-btn-secondary:hover:not(:disabled) {
    border-color: #22d3ee;
    background: rgba(15, 23, 42, 0.95);
  }
  .hud-btn-secondary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .hud-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .hud-badge-high {
    background: rgba(239, 68, 68, 0.16);
    color: #fca5a5;
    border: 1px solid rgba(248, 113, 113, 0.4);
  }
  .hud-badge-med {
    background: rgba(245, 158, 11, 0.16);
    color: #fcd34d;
    border: 1px solid rgba(251, 191, 36, 0.4);
  }
  .hud-badge-low {
    background: rgba(16, 185, 129, 0.16);
    color: #6ee7b7;
    border: 1px solid rgba(52, 211, 153, 0.4);
  }
  .hud-list {
    margin: 6px 0 14px;
    padding-left: 18px;
    color: #cbd5e1;
    line-height: 1.55;
    font-size: 14px;
  }
  .hud-list li {
    margin-bottom: 5px;
  }
  .hud-metric-box {
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(2, 6, 23, 0.65);
    border: 1px solid rgba(148, 163, 184, 0.14);
    margin-bottom: 12px;
    font-size: 13.5px;
    color: #e2e8f0;
  }
  .hud-error {
    background: rgba(127, 29, 29, 0.35);
    border: 1px solid rgba(248, 113, 113, 0.5);
    color: #fecaca;
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 18px;
    font-size: 14px;
  }
  .hud-reply {
    margin-top: 14px;
    padding: 14px 16px;
    border-radius: 12px;
    background: rgba(2, 6, 23, 0.78);
    border: 1px solid rgba(34, 211, 238, 0.28);
    color: #e2e8f0;
    line-height: 1.6;
    font-size: 14px;
    white-space: pre-wrap;
  }
`;

function getToneBadgeClass(value = "") {
  const v = String(value).toLowerCase();
  if (
    v.includes("high") ||
    v.includes("severe") ||
    v.includes("critical") ||
    v.includes("at risk") ||
    v.includes("delayed")
  ) {
    return "hud-badge hud-badge-high";
  }
  if (
    v.includes("med") ||
    v.includes("mod") ||
    v.includes("watch") ||
    v.includes("caution")
  ) {
    return "hud-badge hud-badge-med";
  }
  return "hud-badge hud-badge-low";
}

export default function App() {
  const [projectName, setProjectName] = useState("Metro Heights Block B");
  const [phase, setPhase] = useState("Structural Slab & Masonry");
  const [areaSqft, setAreaSqft] = useState("2400");
  const [budgetInr, setBudgetInr] = useState("₹45,00,000");
  const [notes, setNotes] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const [question, setQuestion] = useState("");
  const [assistantReply, setAssistantReply] = useState("");
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function applySelectedFile(file) {
    const chosen = file || null;
    setImageFile(chosen);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(chosen ? URL.createObjectURL(chosen) : "");
  }

  function handleFileChange(e) {
    applySelectedFile(e.target.files?.[0] || null);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped && dropped.type.startsWith("image/")) {
      applySelectedFile(dropped);
    }
  }

  async function handleAnalyze(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("project_name", projectName);
      fd.append("phase", phase);
      fd.append("area_sqft", areaSqft);
      fd.append("budget_inr", budgetInr);
      fd.append("notes", notes);
      if (imageFile) fd.append("image", imageFile);

      const data = await analyzeSiteData(fd);
      setResult(data);
      setAssistantReply("");
    } catch (err) {
      setError(
        err?.response?.data?.detail || err.message || "Failed to analyze site."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleAskAssistant(e) {
    e.preventDefault();
    if (!question.trim()) return;
    setAsking(true);
    setError("");
    try {
      const contextText = result
        ? JSON.stringify({
            project: result.project_name,
            phase: result.phase,
            summary: result.executive_summary,
            safety: result.safety,
            cracks: result.crack_assessment,
            planning_valuation: result.planning_and_valuation,
          })
        : `${projectName} | ${phase} | ${notes}`;

      const data = await askConstructionAssistant(question, contextText);
      setAssistantReply(data.reply);
    } catch (err) {
      setError(
        err?.response?.data?.detail || err.message || "Assistant request failed."
      );
    } finally {
      setAsking(false);
    }
  }

  return (
    <div className="hud-root">
      <style>{COMMAND_STYLES}</style>
      <div className="hud-container">
        <header className="hud-header">
          <div>
            <div className="hud-eyebrow">
              <span className="hud-dot" />
              GEMINI MULTIMODAL SITE TELEMETRY
            </div>
            <h1 className="hud-title">
              Multimodal Construction Intelligence Platform
            </h1>
            <p className="hud-subtitle">
              Site text, project parameters, and structural/site imagery
              analyzed for safety, cracks, planning, and valuation.
            </p>
          </div>
          <div className="hud-pills">
            <span className="hud-pill">Safety &amp; Hazards</span>
            <span className="hud-pill">Crack Diagnostics</span>
            <span className="hud-pill">Schedule &amp; Valuation</span>
          </div>
        </header>

        <form onSubmit={handleAnalyze} className="hud-card">
          <div className="hud-section-head">
            <h2 className="hud-section-title">
              <span className="hud-step-badge">1</span>
              Site &amp; Project Input
            </h2>
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              Preliminary decision-support telemetry
            </span>
          </div>

          <div className="hud-grid-4">
            <div>
              <label className="hud-label">Project Name</label>
              <input
                className="hud-input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>
            <div>
              <label className="hud-label">Construction Phase</label>
              <input
                className="hud-input"
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
              />
            </div>
            <div>
              <label className="hud-label">Area (sq.ft)</label>
              <input
                className="hud-input"
                value={areaSqft}
                onChange={(e) => setAreaSqft(e.target.value)}
              />
            </div>
            <div>
              <label className="hud-label">Reference Budget / Valuation</label>
              <input
                className="hud-input"
                value={budgetInr}
                onChange={(e) => setBudgetInr(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: "14px" }}>
            <label className="hud-label">
              Site Observations / Text Notes
            </label>
            <textarea
              rows={3}
              className="hud-textarea"
              placeholder="Describe observed cracks, safety conditions, delays, or site work..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ marginTop: "14px" }}>
            <label className="hud-label">
              Upload Site / Crack Photo (Optional)
            </label>
            <div
              className={`hud-dropzone ${dragActive ? "drag-active" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <div>
                  <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#e2e8f0" }}>
                    Drop a concrete/site photo here or browse from device
                  </div>
                  <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>
                    {imageFile
                      ? `Selected: ${imageFile.name}`
                      : "Supports JPG, PNG, WEBP — optional text-only baseline supported"}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ color: "#cbd5e1", fontSize: "13px", maxWidth: "240px" }}
                  />
                  {imageFile && (
                    <button
                      type="button"
                      className="hud-btn-secondary"
                      style={{ padding: "7px 12px", fontSize: "12px" }}
                      onClick={() => applySelectedFile(null)}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {previewUrl && (
                <div style={{ marginTop: "14px" }}>
                  <img
                    src={previewUrl}
                    alt="Site preview"
                    style={{
                      maxHeight: "220px",
                      borderRadius: "10px",
                      border: "1px solid rgba(56, 189, 248, 0.35)",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: "18px", display: "flex", gap: "12px", alignItems: "center" }}>
            <button type="submit" className="hud-btn-primary" disabled={loading}>
              {loading ? "Running Multimodal Scan..." : "Run Multimodal Analysis"}
            </button>
          </div>
        </form>

        {error && <div className="hud-error">{error}</div>}

        {result && (
          <div>
            <div className="hud-card" style={{ borderColor: "rgba(34, 211, 238, 0.3)" }}>
              <div className="hud-section-head">
                <h2 className="hud-section-title">
                  <span className="hud-step-badge">2</span>
                  Intelligence Report — {result.project_name} ({result.phase})
                </h2>
                <span className={getToneBadgeClass(result.planning_and_valuation.schedule_status)}>
                  Schedule: {result.planning_and_valuation.schedule_status}
                </span>
              </div>
              <p style={{ margin: 0, lineHeight: 1.65, color: "#cbd5e1", fontSize: "14.5px" }}>
                {result.executive_summary}
              </p>
            </div>

            <div className="hud-grid-3">
              <div className="hud-card" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 style={{ margin: 0, fontSize: "16px", color: "#f8fafc" }}>
                    Safety Analysis
                  </h3>
                  <span className={getToneBadgeClass(result.safety.risk_level)}>
                    Risk: {result.safety.risk_level}
                  </span>
                </div>
                <strong style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.05em" }}>
                  Hazards
                </strong>
                <ul className="hud-list">
                  {result.safety.hazards.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <strong style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.05em" }}>
                  Immediate Actions
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.safety.immediate_actions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hud-card" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 style={{ margin: 0, fontSize: "16px", color: "#f8fafc" }}>
                    Crack Assessment
                  </h3>
                  <span className={getToneBadgeClass(result.crack_assessment.severity)}>
                    Severity: {result.crack_assessment.severity}
                  </span>
                </div>
                <div className="hud-metric-box">
                  <div>
                    <strong style={{ color: "#94a3b8" }}>Cracks Detected:</strong>{" "}
                    <span style={{ fontWeight: 700, color: result.crack_assessment.crack_detected ? "#fcd34d" : "#6ee7b7" }}>
                      {result.crack_assessment.crack_detected ? "Yes" : "No"}
                    </span>
                  </div>
                  <div style={{ marginTop: "6px" }}>
                    <strong style={{ color: "#94a3b8" }}>Likely Cause:</strong>{" "}
                    {result.crack_assessment.likely_cause}
                  </div>
                </div>
                <strong style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.05em" }}>
                  Inspection Steps
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.crack_assessment.inspection_steps.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hud-card" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 style={{ margin: 0, fontSize: "16px", color: "#f8fafc" }}>
                    Planning &amp; Valuation
                  </h3>
                  <span className={getToneBadgeClass(result.planning_and_valuation.schedule_status)}>
                    {result.planning_and_valuation.schedule_status}
                  </span>
                </div>
                <div className="hud-metric-box">
                  <strong style={{ color: "#94a3b8" }}>Valuation Estimate:</strong>{" "}
                  <span style={{ fontWeight: 700, color: "#7dd3fc" }}>
                    {result.planning_and_valuation.estimated_valuation_inr}
                  </span>
                </div>
                <strong style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.05em" }}>
                  Planning Actions
                </strong>
                <ul className="hud-list">
                  {result.planning_and_valuation.planning_actions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <strong style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.05em" }}>
                  Valuation Notes
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.planning_and_valuation.valuation_notes.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleAskAssistant} className="hud-card">
          <div className="hud-section-head">
            <h2 className="hud-section-title">
              <span className="hud-step-badge">3</span>
              Construction Assistant
            </h2>
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>
              Context-aware follow-up Q&amp;A
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input
              className="hud-input"
              style={{ flex: "1 1 320px" }}
              placeholder="Ask a follow-up question about safety checks, crack monitoring, or sequencing..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button type="submit" className="hud-btn-secondary" disabled={asking}>
              {asking ? "Asking..." : "Ask Assistant"}
            </button>
          </div>
          {assistantReply && <div className="hud-reply">{assistantReply}</div>}
        </form>
      </div>
    </div>
  );
}