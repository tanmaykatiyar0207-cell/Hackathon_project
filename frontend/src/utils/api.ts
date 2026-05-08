import axios from "axios"

import type { AnalysisResult, ScanHistoryItem } from "@/types"

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

const api = axios.create({
  baseURL,
})

export async function analyzeDocument(file: File): Promise<AnalysisResult> {
  const formData = new FormData()
  formData.append("file", file)
  const response = await api.post<AnalysisResult>("/api/analyze", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  return response.data
}

export async function loadDemoResult(): Promise<AnalysisResult> {
  const response = await api.post<AnalysisResult>("/api/demo-result")
  return response.data
}

export async function fetchRecentScans(): Promise<ScanHistoryItem[]> {
  const response = await api.get<{ scans: ScanHistoryItem[] }>("/api/recent-scans")
  return response.data.scans || []
}
