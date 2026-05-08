import { AlertCircle, ArrowUpFromLine, Clock3, FlaskConical, Leaf } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AxiosError } from "axios"

import type { ScanHistoryItem } from "@/types"
import { useScanStore } from "@/store/useScanStore"
import { analyzeDocument, fetchRecentScans, loadDemoResult } from "@/utils/api"

export default function Home() {
  const navigate = useNavigate()
  const { setResult } = useScanStore()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDemoLoading, setIsDemoLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [recentScans, setRecentScans] = useState<ScanHistoryItem[]>([])

  useEffect(() => {
    fetchRecentScans()
      .then(setRecentScans)
      .catch(() => setRecentScans([]))
  }, [])

  async function handleAnalyze() {
    if (!selectedFile) {
      setErrorMessage("Please select a JPG, PNG, or PDF Pahani document.")
      return
    }
    setErrorMessage("")
    setIsUploading(true)
    try {
      const data = await analyzeDocument(selectedFile)
      setResult(data)
      navigate("/results")
    } catch (error: unknown) {
      const backendError = error instanceof AxiosError ? (error.response?.data as { error?: string } | undefined)?.error : undefined
      setErrorMessage(backendError || "Unable to analyze document. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  async function handleDemoMode() {
    setErrorMessage("")
    setIsDemoLoading(true)
    try {
      const demoData = await loadDemoResult()
      setResult(demoData)
      navigate("/results")
    } catch {
      setErrorMessage("Unable to load demo mode right now. Please retry.")
    } finally {
      setIsDemoLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-amber-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-emerald-600 p-3 text-white">
              <Leaf size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-zinc-900 md:text-3xl">LandMark AI</h1>
              <p className="mt-2 max-w-3xl text-sm text-zinc-700 md:text-base">
                AI assistant for Karnataka farmers to understand and verify Pahani (RTC) records.
                Upload your document, detect possible errors, and generate correction letters.
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold text-zinc-900">Upload Pahani Document</h2>
            <p className="mt-1 text-sm text-zinc-600">Accepted formats: JPG, PNG, PDF</p>

            <label className="mt-4 flex h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-4 text-center transition hover:bg-emerald-50">
              <ArrowUpFromLine className="mb-2 text-emerald-700" size={22} />
              <span className="text-sm font-medium text-zinc-800">
                {selectedFile ? selectedFile.name : "Click to choose a Pahani file"}
              </span>
              <span className="mt-1 text-xs text-zinc-600">High-resolution scans work best</span>
              <input
                className="hidden"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(event) => {
                  const file = event.target.files?.[0] || null
                  setSelectedFile(file)
                }}
              />
            </label>

            {errorMessage ? (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={18} className="mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleAnalyze}
                disabled={isUploading}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUploading ? "Analyzing..." : "Analyze Document"}
              </button>
              <button
                onClick={handleDemoMode}
                disabled={isDemoLoading}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FlaskConical size={16} />
                {isDemoLoading ? "Loading Demo..." : "Demo Mode"}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-zinc-900">Recent Scans</h2>
            <p className="mt-1 text-xs text-zinc-600">Latest 5 entries from Supabase</p>
            <div className="mt-4 space-y-3">
              {recentScans.length === 0 ? (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-600">
                  No recent scans available yet.
                </div>
              ) : (
                recentScans.map((scan) => (
                  <article key={scan.id} className="rounded-lg border border-zinc-200 p-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <Clock3 size={14} />
                      <span>{new Date(scan.created_at).toLocaleString()}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-zinc-900">{scan.owner_name || "Unknown owner"}</p>
                    <p className="text-xs text-zinc-700">
                      Survey: {scan.survey_number || "Unknown"} | Village: {scan.village || "Unknown"}
                    </p>
                    <p className="mt-1 text-xs text-zinc-700">Issues: {scan.issues_count}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
