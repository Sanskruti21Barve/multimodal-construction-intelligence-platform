import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
});

export async function analyzeSiteData(formData) {
  const response = await apiClient.post("/api/analyze", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function askConstructionAssistant(question, projectContext) {
  const response = await apiClient.post("/api/assistant", {
    question,
    project_context: projectContext,
  });
  return response.data;
}
