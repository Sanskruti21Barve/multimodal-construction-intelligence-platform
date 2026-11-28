import React, { useState } from "react";
import { analyzeSiteData, askConstructionAssistant } from "./api";

const pageStyle = {
  fontFamily: "system-ui, -apple-system, sans-serif",
  maxWidth: "1040px",
  margin: "0 auto",
  padding: "24px 16px 60px",
  color: "#0f172a",
  backgroundColor: "#f8fafc",
  minHeight: "100vh",
};

const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "10px",
  padding: "18px",
  marginBottom: "16px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
};

const inputStyle = {
  width: "100%",
  padding: "9px 11px",
  borderRadius: "7px",
  border: "1px solid #cbd5e1",
  fontSize: "14px",
  boxSizing: "border-box",
};

const btnStyle = {
  backgroundColor: "#0f172a",
  color: "#ffffff",
  border: "none",
  borderRadius: "7px",
  padding: "10px 18px",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
};

export default function App() {
  const [projectName, setProjectName] = useState("Metro Heights Block B");
  const [phase, setPhase] = useState("Structural Slab & Masonry");
  const [areaSqft, setAreaSqft] = useState("2400");
  const [budgetInr, setBudgetInr] = useState("₹45,00,000");
  const [notes, setNotes] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const [question, setQuestion] = useState("");
  const [assistantReply, setAssistantReply] = useState("");
  const [asking, setAsking] = useState(false);

  function handleFileChange(e) {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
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
    <div style={pageStyle}>
      <h1 style={{ marginBottom: "6px" }}>
        Multimodal Construction Intelligence Platform
      </h1>
      <p style={{ color: "#475569", marginTop: 0, marginBottom: "20px" }}>
        Site text, project parameters, and structural/site imagery analyzed for
        safety, cracks, planning, and valuation.
      </p>

      <form onSubmit={handleAnalyze} style={cardStyle}>
        <h2 style={{ marginTop: 0, fontSize: "18px" }}>
          1. Site &amp; Project Input
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              Project Name
            </label>
            <input
              style={inputStyle}
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              Construction Phase
            </label>
            <input
              style={inputStyle}
              value={phase}
              onChange={(e) => setPhase(e.target.value)}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              Area (sq.ft)
            </label>
            <input
              style={inputStyle}
              value={areaSqft}
              onChange={(e) => setAreaSqft(e.target.value)}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              Reference Budget / Valuation
            </label>
            <input
              style={inputStyle}
              value={budgetInr}
              onChange={(e) => setBudgetInr(e.target.value)}
            />
          </div>
        </div>

        <div style={{ marginTop: "12px" }}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              marginBottom: "4px",
            }}
          >
            Site Observations / Text Notes
          </label>
          <textarea
            rows={3}
            style={inputStyle}
            placeholder="Describe observed cracks, safety conditions, delays, or site work..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "12px" }}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              marginBottom: "4px",
            }}
          >
            Upload Site / Crack Photo (Optional)
          </label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {previewUrl && (
            <div style={{ marginTop: "10px" }}>
              <img
                src={previewUrl}
                alt="Site preview"
                style={{
                  maxHeight: "200px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                }}
              />
            </div>
          )}
        </div>

        <div style={{ marginTop: "16px" }}>
          <button type="submit" style={btnStyle} disabled={loading}>
            {loading ? "Analyzing..." : "Run Multimodal Analysis"}
          </button>
        </div>
      </form>

      {error && (
        <div
          style={{
            ...cardStyle,
            backgroundColor: "#fef2f2",
            borderColor: "#fecaca",
            color: "#991b1b",
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div>
          <div style={cardStyle}>
            <h2 style={{ marginTop: 0, fontSize: "18px" }}>
              2. Intelligence Report — {result.project_name} ({result.phase})
            </h2>
            <p style={{ lineHeight: 1.5 }}>{result.executive_summary}</p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "16px",
            }}
          >
            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>
                Safety Analysis (Risk: {result.safety.risk_level})
              </h3>
              <strong>Hazards:</strong>
              <ul>
                {result.safety.hazards.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <strong>Immediate Actions:</strong>
              <ul>
                {result.safety.immediate_actions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>
                Crack Assessment (Severity: {result.crack_assessment.severity})
              </h3>
              <p>
                <strong>Cracks Detected:</strong>{" "}
                {result.crack_assessment.crack_detected ? "Yes" : "No"}
              </p>
              <p>
                <strong>Likely Cause:</strong>{" "}
                {result.crack_assessment.likely_cause}
              </p>
              <strong>Inspection Steps:</strong>
              <ul>
                {result.crack_assessment.inspection_steps.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>
                Planning &amp; Valuation (
                {result.planning_and_valuation.schedule_status})
              </h3>
              <p>
                <strong>Valuation Estimate:</strong>{" "}
                {result.planning_and_valuation.estimated_valuation_inr}
              </p>
              <strong>Planning Actions:</strong>
              <ul>
                {result.planning_and_valuation.planning_actions.map(
                  (item, idx) => (
                    <li key={idx}>{item}</li>
                  )
                )}
              </ul>
              <strong>Valuation Notes:</strong>
              <ul>
                {result.planning_and_valuation.valuation_notes.map(
                  (item, idx) => (
                    <li key={idx}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleAskAssistant} style={cardStyle}>
        <h2 style={{ marginTop: 0, fontSize: "18px" }}>
          3. Construction Assistant
        </h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            style={{ ...inputStyle, flex: "1 1 320px" }}
            placeholder="Ask a follow-up question about safety checks, crack monitoring, or sequencing..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button type="submit" style={btnStyle} disabled={asking}>
            {asking ? "Asking..." : "Ask Assistant"}
          </button>
        </div>
        {assistantReply && (
          <div
            style={{
              marginTop: "14px",
              padding: "12px",
              backgroundColor: "#f1f5f9",
              borderRadius: "8px",
              whiteSpace: "pre-wrap",
            }}
          >
            {assistantReply}
          </div>
        )}
      </form>
    </div>
  );
}
