import React, { useEffect, useState } from "react";
import { analyzeSiteData, askConstructionAssistant } from "./api";

const COMMAND_STYLES = `
  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.85); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hud-root {
    min-height: 100vh;
    background:
      radial-gradient(circle at 12% 8%, rgba(245, 158, 11, 0.14), transparent 36%),
      radial-gradient(circle at 88% 14%, rgba(20, 184, 166, 0.14), transparent 40%),
      radial-gradient(circle at 50% 92%, rgba(99, 102, 241, 0.09), transparent 45%),
      linear-gradient(180deg, #07090f 0%, #0d111d 55%, #080b12 100%);
    color: #e6edf7;
    font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
    padding: 28px 18px 76px;
    box-sizing: border-box;
  }
  .hud-container {
    max-width: 1160px;
    margin: 0 auto;
  }
  .hud-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    padding: 24px 26px;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(17, 23, 38, 0.92), rgba(12, 17, 29, 0.88));
    border: 1px solid rgba(245, 158, 11, 0.24);
    box-shadow: 0 24px 58px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.06);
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
    color: #fbbf24;
    margin-bottom: 8px;
  }
  .hud-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: #2dd4bf;
    box-shadow: 0 0 12px #2dd4bf;
    animation: pulseGlow 2s infinite;
  }
  .hud-title {
    margin: 0;
    font-size: clamp(22px, 3.2vw, 32px);
    font-weight: 800;
    letter-spacing: -0.02em;
    background: linear-gradient(90deg, #fffbeb 0%, #fde68a 45%, #5eead4 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .hud-subtitle {
    margin: 6px 0 0;
    font-size: 14px;
    color: #9aa7bd;
    max-width: 700px;
    line-height: 1.55;
  }
  .hud-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .hud-pill {
    font-size: 12px;
    font-weight: 600;
    color: #fef3c7;
    background: rgba(245, 158, 11, 0.12);
    border: 1px solid rgba(251, 191, 36, 0.28);
    padding: 6px 12px;
    border-radius: 999px;
  }
  .hud-card {
    background: rgba(15, 21, 36, 0.86);
    border: 1px solid rgba(148, 163, 184, 0.15);
    border-radius: 16px;
    padding: 22px;
    margin-bottom: 18px;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.38);
    backdrop-filter: blur(10px);
    transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    animation: fadeSlideUp 0.3s ease;
  }
  .hud-card:hover {
    border-color: rgba(251, 191, 36, 0.30);
    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.46);
  }
  .hud-accent-safety {
    border-top: 3px solid #f59e0b;
  }
  .hud-accent-crack {
    border-top: 3px solid #2dd4bf;
  }
  .hud-accent-plan {
    border-top: 3px solid #818cf8;
  }
  .hud-accent-weather {
    border-top: 3px solid #34d399;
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
  .hud-card-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: #f8fafc;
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
    color: #141005;
    background: linear-gradient(135deg, #fbbf24, #2dd4bf);
    box-shadow: 0 0 16px rgba(251, 191, 36, 0.28);
  }
  .hud-preset-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(7, 10, 18, 0.62);
    border: 1px solid rgba(148, 163, 184, 0.14);
  }
  .hud-preset-chip {
    background: rgba(20, 184, 166, 0.11);
    color: #99f6e4;
    border: 1px solid rgba(45, 212, 191, 0.28);
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .hud-preset-chip:hover {
    background: rgba(245, 158, 11, 0.18);
    border-color: #fbbf24;
    color: #fef3c7;
    transform: translateY(-1px);
  }
  .hud-preset-chip.active {
    background: rgba(251, 191, 36, 0.22);
    border-color: #fbbf24;
    color: #fffbeb;
  }
  .hud-mode-tag {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    background: rgba(45, 212, 191, 0.14);
    color: #99f6e4;
    border: 1px solid rgba(45, 212, 191, 0.35);
  }
  .hud-grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
  }
  .hud-grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 14px;
    margin-top: 14px;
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
    color: #9aa7bd;
    margin-bottom: 6px;
  }
  .hud-sublabel {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    color: #9aa7bd;
    letter-spacing: 0.05em;
  }
  .hud-summary-text {
    margin: 0;
    line-height: 1.65;
    color: #cbd5e1;
    font-size: 14.5px;
  }
  .hud-input, .hud-textarea {
    width: 100%;
    padding: 11px 13px;
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.22);
    background: rgba(6, 9, 17, 0.75);
    color: #f8fafc;
    font-size: 14px;
    font-family: inherit;
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .hud-input:focus, .hud-textarea:focus {
    border-color: #fbbf24;
    box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.15);
  }
  .hud-dropzone {
    margin-top: 6px;
    border: 1.5px dashed rgba(45, 212, 191, 0.34);
    border-radius: 12px;
    padding: 16px;
    background: rgba(6, 9, 17, 0.56);
    transition: border-color 0.2s, background 0.2s;
  }
  .hud-dropzone.drag-active {
    border-color: #fbbf24;
    background: rgba(245, 158, 11, 0.09);
  }
  .hud-btn-primary {
    background: linear-gradient(135deg, #f59e0b 0%, #0d9488 100%);
    color: #ffffff;
    border: 1px solid rgba(253, 230, 138, 0.32);
    border-radius: 10px;
    padding: 11px 22px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(13, 148, 136, 0.28);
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
    background: rgba(26, 35, 56, 0.92);
    color: #e6edf7;
    border: 1px solid rgba(148, 163, 184, 0.28);
    border-radius: 10px;
    padding: 11px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, transform 0.15s;
  }
  .hud-btn-secondary:hover:not(:disabled) {
    border-color: #fbbf24;
    background: rgba(15, 21, 36, 0.96);
    transform: translateY(-1px);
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
    margin-bottom: 6px;
  }
  .hud-metric-box {
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(6, 9, 17, 0.68);
    border: 1px solid rgba(148, 163, 184, 0.15);
    margin-bottom: 12px;
    font-size: 13.5px;
    color: #e6edf7;
  }
  .hud-metric-label {
    color: #9aa7bd;
    font-weight: 700;
  }
  .hud-valuation-value {
    font-weight: 700;
    color: #fde68a;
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
    padding: 16px 18px;
    border-radius: 12px;
    background: rgba(6, 9, 17, 0.82);
    border: 1px solid rgba(251, 191, 36, 0.28);
    color: #e6edf7;
    line-height: 1.65;
    font-size: 14px;
  }
  @media print {
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .hud-root {
      background: linear-gradient(180deg, #f8fafc 0%, #fffbeb 100%) !important;
      color: #0f172a !important;
      padding: 14px !important;
    }
    .no-print {
      display: none !important;
    }
    .hud-title {
      background: none !important;
      -webkit-text-fill-color: #92400e !important;
      color: #92400e !important;
    }
    .hud-subtitle, .hud-sublabel {
      color: #334155 !important;
    }
    .hud-section-title, .hud-card-title, .hud-summary-text, .hud-list, .hud-list li {
      color: #0f172a !important;
    }
    .hud-metric-box, .hud-metric-box div, .hud-metric-box span {
      color: #0f172a !important;
    }
    .hud-metric-label {
      color: #1e293b !important;
    }
    .hud-valuation-value {
      color: #92400e !important;
    }
    .hud-header {
      background: linear-gradient(135deg, #fffbeb 0%, #f0fdfa 100%) !important;
      border: 1.5px solid #f59e0b !important;
      box-shadow: none !important;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .hud-pill, .hud-mode-tag {
      background: #fef3c7 !important;
      color: #78350f !important;
      border: 1px solid #f59e0b !important;
    }
    .hud-badge-high {
      background: #fee2e2 !important;
      color: #991b1b !important;
      border: 1px solid #ef4444 !important;
    }
    .hud-badge-med {
      background: #fef3c7 !important;
      color: #92400e !important;
      border: 1px solid #f59e0b !important;
    }
    .hud-badge-low {
      background: #d1fae5 !important;
      color: #065f46 !important;
      border: 1px solid #10b981 !important;
    }
    .hud-card {
      background: #ffffff !important;
      color: #0f172a !important;
      border: 1px solid #cbd5e1 !important;
      box-shadow: none !important;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .hud-accent-safety {
      background: #fffbeb !important;
      border-top: 4px solid #f59e0b !important;
    }
    .hud-accent-crack {
      background: #f0fdfa !important;
      border-top: 4px solid #0d9488 !important;
    }
    .hud-accent-plan {
      background: #eef2ff !important;
      border-top: 4px solid #4f46e5 !important;
    }
    .hud-accent-weather {
      background: #ecfdf5 !important;
      border-top: 4px solid #059669 !important;
    }
    .hud-metric-box {
      background: #ffffff !important;
      border: 1px solid #cbd5e1 !important;
    }
  }
`;

const DEMO_PRESETS = [
  {
    label: "Rainy Slab Crack",
    projectName: "Metro Heights Block B",
    phase: "Structural Slab & Masonry",
    areaSqft: "2400",
    budgetInr: "₹45,00,000",
    weatherInfo: "Rainy 28°C with wet slab surface",
    notes: "Hairline-to-moderate crack noticed across slab section; checking wet work safety and schedule impact.",
  },
  {
    label: "High-Heat Curing",
    projectName: "Skyline Commercial Wing A",
    phase: "RCC Casting & Curing",
    areaSqft: "4200",
    budgetInr: "₹82,00,000",
    weatherInfo: "Hot & dry 36°C with afternoon breeze",
    notes: "Fresh concrete pour curing today; monitoring shrinkage risk, hydration schedule, and crew heat safety.",
  },
  {
    label: "Masonry & Scaffolding",
    projectName: "Greenfield Residency Phase 2",
    phase: "External Plaster & Scaffolding",
    areaSqft: "3100",
    budgetInr: "₹54,00,000",
    weatherInfo: "Overcast 26°C with moderate wind gusts",
    notes: "Scaffold work ongoing on upper levels; checking fall protection, wind safety, and material valuation.",
  },
];

const QUICK_QUESTIONS = [
  "Hi! Give a quick, friendly summary of this site's current status.",
  "Hello, what should we prioritize first on site today?",
  "What steps should we take right now to resolve these issues?",
  "How should we sequence work safely given today's weather?",
  "What checks are needed before resuming structural/masonry work?",
];

function getToneBadgeClass(value = "") {
  const v = String(value).toLowerCase();
  if (
    v.includes("high") ||
    v.includes("severe") ||
    v.includes("critical") ||
    v.includes("at risk") ||
    v.includes("delayed") ||
    v.includes("restricted")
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

function renderInlineBold(text = "") {
  const parts = String(text).split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} style={{ color: "#fef3c7", fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function FormattedAssistantReply({ text = "" }) {
  const lines = String(text).split("\n");
  const blocks = [];
  let currentList = [];

  function flushList(keyPrefix) {
    if (currentList.length > 0) {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="hud-list" style={{ margin: "6px 0 12px" }}>
          {currentList.map((item, idx) => (
            <li key={idx}>{renderInlineBold(item)}</li>
          ))}
        </ul>
      );
      currentList = [];
    }
  }

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }
    if (line.startsWith("* ") || line.startsWith("- ")) {
      currentList.push(line.slice(2).trim());
    } else {
      flushList(`pre-${idx}`);
      blocks.push(
        <p key={`p-${idx}`} style={{ margin: "0 0 10px" }}>
          {renderInlineBold(line)}
        </p>
      );
    }
  });

  flushList("end");
  return <div className="hud-reply">{blocks}</div>;
}

export default function App() {
  const [projectName, setProjectName] = useState("Metro Heights Block B");
  const [phase, setPhase] = useState("Structural Slab & Masonry");
  const [areaSqft, setAreaSqft] = useState("2400");
  const [budgetInr, setBudgetInr] = useState("₹45,00,000");
  const [weatherInfo, setWeatherInfo] = useState("");
  const [notes, setNotes] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [activeModeLabel, setActiveModeLabel] = useState("");
  const [recentScans, setRecentScans] = useState([]);
  const [copied, setCopied] = useState(false);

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

  function applyPreset(preset) {
    setProjectName(preset.projectName);
    setPhase(preset.phase);
    setAreaSqft(preset.areaSqft);
    setBudgetInr(preset.budgetInr);
    setWeatherInfo(preset.weatherInfo);
    setNotes(preset.notes);
    setError("");
  }

  function handleClearInputs() {
    setProjectName("");
    setPhase("");
    setAreaSqft("");
    setBudgetInr("");
    setWeatherInfo("");
    setNotes("");
    applySelectedFile(null);
    setError("");
  }

  async function handleCopyReport() {
    if (!result) return;
    const summaryText = [
      `Report of Site Intelligence Work — ${result.project_name} (${result.phase})`,
      activeModeLabel ? `Mode: ${activeModeLabel}` : "",
      `Summary: ${result.executive_summary}`,
      `Safety (${result.safety.risk_level}): ${result.safety.hazards.join("; ")}`,
      `Cracks (${result.crack_assessment.crack_detected ? "Detected" : "None"} - ${result.crack_assessment.severity}): ${result.crack_assessment.likely_cause}`,
      `Planning & Valuation (${result.planning_and_valuation.schedule_status}): ${result.planning_and_valuation.estimated_valuation_inr}`,
      result.weather_advisory
        ? `Weather (${result.weather_advisory.advisory_level}): ${result.weather_advisory.condition_summary}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handlePrintReport() {
    window.print();
  }

  async function handleAnalyze(e) {
    e.preventDefault();
    setError("");

    const hasAnyInput =
      projectName.trim() ||
      phase.trim() ||
      areaSqft.trim() ||
      budgetInr.trim() ||
      weatherInfo.trim() ||
      notes.trim() ||
      Boolean(imageFile);

    if (!hasAnyInput) {
      setError(
        "Please enter site details, weather/notes, or upload a site image before running analysis."
      );
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("project_name", projectName);
      fd.append("phase", phase);
      fd.append("area_sqft", areaSqft);
      fd.append("budget_inr", budgetInr);
      fd.append("weather_info", weatherInfo);
      fd.append("notes", notes);
      if (imageFile) fd.append("image", imageFile);

      const data = await analyzeSiteData(fd);
      const modeText = imageFile
        ? weatherInfo.trim()
          ? "Multimodal: Image + Weather + Text"
          : "Multimodal: Image + Text"
        : weatherInfo.trim()
          ? "Text + Weather Baseline"
          : "Text-Only Baseline";

      setResult(data);
      setActiveModeLabel(modeText);
      setAssistantReply("");

      const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setRecentScans((prev) => [
        {
          id: entryId,
          label: `${data.project_name || "Site"} • ${data.phase || "General"}`,
          modeLabel: modeText,
          data,
        },
        ...prev.slice(0, 2),
      ]);
    } catch (err) {
      setError(
        err?.response?.data?.detail || err.message || "Failed to analyze site."
      );
    } finally {
      setLoading(false);
    }
  }

  async function runAssistantQuestion(qText) {
    const trimmed = qText.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const isPureGreeting = ["hi", "hi!", "hello", "hello!", "hey", "hey!"].includes(lower);
    const effectiveQuestion = isPureGreeting
      ? `${trimmed} Please greet me briefly and give a quick, helpful overview of our active site status.`
      : trimmed;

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
            weather_advisory: result.weather_advisory,
          })
        : `${projectName} | ${phase} | ${weatherInfo} | ${notes}`;

      const data = await askConstructionAssistant(effectiveQuestion, contextText);
      setAssistantReply(data.reply);
    } catch (err) {
      setError(
        err?.response?.data?.detail || err.message || "Assistant request failed."
      );
    } finally {
      setAsking(false);
    }
  }

  async function handleAskAssistant(e) {
    e.preventDefault();
    await runAssistantQuestion(question);
  }

  return (
    <div className="hud-root">
      <style>{COMMAND_STYLES}</style>
      <div className="hud-container">
        <header className="hud-header">
          <div>
            <div className="hud-eyebrow">
              <span className="hud-dot" />
              SITE INTELLIGENCE WORKSPACE
            </div>
            <h1 className="hud-title">
              Multimodal Construction Intelligence Platform
            </h1>
            <p className="hud-subtitle">
              Site text, project parameters, weather conditions, and structural/site
              imagery analyzed for safety, cracks, planning, valuation, and site advisory.
            </p>
          </div>
          <div className="hud-pills">
            <span className="hud-pill">Safety &amp; Hazards</span>
            <span className="hud-pill">Crack Diagnostics</span>
            <span className="hud-pill">Schedule &amp; Valuation</span>
            <span className="hud-pill">Weather Advisory</span>
          </div>
        </header>

        <form onSubmit={handleAnalyze} className="hud-card no-print">
          <div className="hud-section-head">
            <h2 className="hud-section-title">
              <span className="hud-step-badge">1</span>
              Site &amp; Project Input
            </h2>
            <span className="hud-sublabel">
              Preliminary decision-support workspace
            </span>
          </div>

          <div className="hud-preset-bar">
            <span className="hud-sublabel">
              Quick Demo Presets:
            </span>
            {DEMO_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="hud-preset-chip"
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {recentScans.length > 0 && (
            <div className="hud-preset-bar">
              <span className="hud-sublabel">
                Recent Scans:
              </span>
              {recentScans.map((scan) => (
                <button
                  key={scan.id}
                  type="button"
                  className={`hud-preset-chip ${result === scan.data ? "active" : ""}`}
                  onClick={() => {
                    setResult(scan.data);
                    setActiveModeLabel(scan.modeLabel);
                    setAssistantReply("");
                  }}
                >
                  {scan.label}
                </button>
              ))}
            </div>
          )}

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

          <div className="hud-grid-2">
            <div>
              <label className="hud-label">
                Site Weather / Conditions (Optional)
              </label>
              <input
                className="hud-input"
                placeholder="e.g., Clear & 31°C, light afternoon breeze, or overcast / light rain..."
                value={weatherInfo}
                onChange={(e) => setWeatherInfo(e.target.value)}
              />
            </div>
            <div>
              <label className="hud-label">
                Site Observations / Text Notes
              </label>
              <textarea
                rows={2}
                className="hud-textarea"
                placeholder="Describe observed cracks, safety conditions, delays, or site work..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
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
                  <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#e6edf7" }}>
                    Drop a concrete/site photo here or browse from device
                  </div>
                  <div style={{ fontSize: "12px", color: "#9aa7bd", marginTop: "2px" }}>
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
                      border: "1px solid rgba(251, 191, 36, 0.35)",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              marginTop: "18px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <button type="submit" className="hud-btn-primary" disabled={loading}>
              {loading ? "Running Multimodal Scan..." : "Run Multimodal Analysis"}
            </button>
            <button
              type="button"
              className="hud-btn-secondary"
              disabled={loading}
              onClick={handleClearInputs}
            >
              Reset Fields
            </button>
          </div>
        </form>

        {error && <div className="hud-error">{error}</div>}

        {result && (
          <div>
            <div className="hud-card" style={{ borderColor: "rgba(251, 191, 36, 0.32)" }}>
              <div className="hud-section-head">
                <h2 className="hud-section-title">
                  <span className="hud-step-badge">2</span>
                  Report of Site Intelligence Work — {result.project_name} ({result.phase})
                </h2>
                <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                  {activeModeLabel && (
                    <span className="hud-mode-tag">{activeModeLabel}</span>
                  )}
                  <span className={getToneBadgeClass(result.planning_and_valuation.schedule_status)}>
                    Schedule: {result.planning_and_valuation.schedule_status}
                  </span>
                  <button
                    type="button"
                    className="hud-btn-secondary no-print"
                    style={{ padding: "6px 12px", fontSize: "12px" }}
                    onClick={handleCopyReport}
                  >
                    {copied ? "Copied!" : "Copy Summary"}
                  </button>
                  <button
                    type="button"
                    className="hud-btn-secondary no-print"
                    style={{ padding: "6px 12px", fontSize: "12px" }}
                    onClick={handlePrintReport}
                  >
                    Print / Save PDF
                  </button>
                </div>
              </div>
              <p className="hud-summary-text">
                {result.executive_summary}
              </p>
            </div>

            <div className="hud-grid-3">
              <div className="hud-card hud-accent-safety" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 className="hud-card-title">
                    Safety Analysis
                  </h3>
                  <span className={getToneBadgeClass(result.safety.risk_level)}>
                    Risk: {result.safety.risk_level}
                  </span>
                </div>
                <strong className="hud-sublabel">
                  Hazards
                </strong>
                <ul className="hud-list">
                  {result.safety.hazards.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <strong className="hud-sublabel">
                  Immediate Actions
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.safety.immediate_actions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hud-card hud-accent-crack" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 className="hud-card-title">
                    Crack Assessment
                  </h3>
                  <span className={getToneBadgeClass(result.crack_assessment.severity)}>
                    Severity: {result.crack_assessment.severity}
                  </span>
                </div>
                <div className="hud-metric-box">
                  <div>
                    <strong className="hud-metric-label">Cracks Detected:</strong>{" "}
                    <span style={{ fontWeight: 700, color: result.crack_assessment.crack_detected ? "#fcd34d" : "#6ee7b7" }}>
                      {result.crack_assessment.crack_detected ? "Yes" : "No"}
                    </span>
                  </div>
                  <div style={{ marginTop: "6px" }}>
                    <strong className="hud-metric-label">Likely Cause:</strong>{" "}
                    {result.crack_assessment.likely_cause}
                  </div>
                </div>
                <strong className="hud-sublabel">
                  Inspection Steps
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.crack_assessment.inspection_steps.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hud-card hud-accent-plan" style={{ marginBottom: 0 }}>
                <div className="hud-section-head">
                  <h3 className="hud-card-title">
                    Planning &amp; Valuation
                  </h3>
                  <span className={getToneBadgeClass(result.planning_and_valuation.schedule_status)}>
                    {result.planning_and_valuation.schedule_status}
                  </span>
                </div>
                <div className="hud-metric-box">
                  <strong className="hud-metric-label">Valuation Estimate:</strong>{" "}
                  <span className="hud-valuation-value">
                    {result.planning_and_valuation.estimated_valuation_inr}
                  </span>
                </div>
                <strong className="hud-sublabel">
                  Planning Actions
                </strong>
                <ul className="hud-list">
                  {result.planning_and_valuation.planning_actions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <strong className="hud-sublabel">
                  Valuation Notes
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.planning_and_valuation.valuation_notes.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {result.weather_advisory && (
              <div className="hud-card hud-accent-weather">
                <div className="hud-section-head">
                  <h3 className="hud-card-title">
                    Weather &amp; Daily Site Advisory
                  </h3>
                  <span className={getToneBadgeClass(result.weather_advisory.advisory_level)}>
                    {result.weather_advisory.advisory_level}
                  </span>
                </div>
                <div className="hud-metric-box">
                  <strong className="hud-metric-label">Conditions:</strong>{" "}
                  <span>
                    {result.weather_advisory.condition_summary}
                  </span>
                </div>
                <strong className="hud-sublabel">
                  Site &amp; Curing Precautions
                </strong>
                <ul className="hud-list" style={{ marginBottom: 0 }}>
                  {result.weather_advisory.work_precautions.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleAskAssistant} className="hud-card no-print">
          <div className="hud-section-head">
            <h2 className="hud-section-title">
              <span className="hud-step-badge">3</span>
              Construction Assistant
            </h2>
            <span className="hud-sublabel">
              Context-aware follow-up Q&amp;A
            </span>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="hud-preset-chip"
                disabled={asking}
                onClick={() => {
                  setQuestion(q);
                  runAssistantQuestion(q);
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input
              className="hud-input"
              style={{ flex: "1 1 320px" }}
              placeholder="Say hi/hello or ask about safety checks, crack monitoring, weather, or sequencing..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button type="submit" className="hud-btn-secondary" disabled={asking}>
              {asking ? "Asking..." : "Ask Assistant"}
            </button>
          </div>
          {assistantReply && <FormattedAssistantReply text={assistantReply} />}
        </form>
      </div>
    </div>
  );
}