import { AlertTriangle, FileText, Languages, ListChecks, Table2 } from "lucide-react"
import { useMemo, useState } from "react"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"

import { useScanStore } from "@/store/useScanStore"
import { downloadLetterPdf } from "@/utils/pdf"

type TabKey = "summary" | "explanation" | "issues" | "letters"

const tabs: Array<{ key: TabKey; label: string; icon: ReactNode }> = [
  { key: "summary", label: "Document Summary", icon: <Table2 size={16} /> },
  { key: "explanation", label: "Plain Language Explanation", icon: <Languages size={16} /> },
  { key: "issues", label: "Issues Found", icon: <ListChecks size={16} /> },
  { key: "letters", label: "Correction Letters", icon: <FileText size={16} /> },
]

export default function Results() {
  const [activeTab, setActiveTab] = useState<TabKey>("summary")
  const result = useScanStore((state) => state.result)

  const severityCounts = useMemo(() => {
    const counts = { HIGH: 0, MEDIUM: 0, LOW: 0 }
    result?.issues.forEach((item) => {
      counts[item.severity] += 1
    })
    return counts
  }, [result])

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-zinc-900">No scan data found</h1>
          <p className="mt-2 text-sm text-zinc-600">Upload a document or use demo mode to view analysis results.</p>
          <Link
            to="/"
            className="mt-5 inline-flex rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Go to Homepage
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-zinc-900">LandMark AI Analysis Results</h1>
          <Link to="/" className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-800 hover:bg-zinc-100">
            Analyze Another Document
          </Link>
        </div>

        <section className="mb-5 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm">
          <div className="grid gap-2 md:grid-cols-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                  activeTab === tab.key
                    ? "bg-emerald-700 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          {activeTab === "summary" ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <tbody>
                  {Object.entries(result.parsed).map(([key, value]) => (
                    <tr key={key} className="border-b border-zinc-200">
                      <td className="w-1/3 py-3 pr-3 font-medium capitalize text-zinc-700">{key.replace(/_/g, " ")}</td>
                      <td className="py-3 text-zinc-900">{value || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {activeTab === "explanation" ? (
            <div className="grid gap-4 lg:grid-cols-2">
              <article className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <h2 className="text-sm font-semibold text-zinc-900">English</h2>
                <p className="mt-2 whitespace-pre-line text-sm text-zinc-800">{result.explanation.english}</p>
              </article>
              <article className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <h2 className="text-sm font-semibold text-zinc-900">Kannada</h2>
                <p className="mt-2 whitespace-pre-line text-sm text-zinc-800">{result.explanation.kannada}</p>
              </article>
            </div>
          ) : null}

          {activeTab === "issues" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded bg-red-100 px-2 py-1 text-red-700">HIGH: {severityCounts.HIGH}</span>
                <span className="rounded bg-yellow-100 px-2 py-1 text-yellow-800">MEDIUM: {severityCounts.MEDIUM}</span>
                <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-800">LOW: {severityCounts.LOW}</span>
              </div>
              {result.issues.length === 0 ? (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  No issues flagged by the detector agent.
                </div>
              ) : (
                result.issues.map((issue, index) => {
                  const styles =
                    issue.severity === "HIGH"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : issue.severity === "MEDIUM"
                        ? "border-yellow-200 bg-yellow-50 text-yellow-900"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"

                  return (
                    <article key={`${issue.title}-${index}`} className={`rounded-xl border p-4 ${styles}`}>
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={16} />
                        <h3 className="text-sm font-semibold">
                          {issue.severity} - {issue.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm">{issue.description}</p>
                    </article>
                  )
                })
              )}
            </div>
          ) : null}

          {activeTab === "letters" ? (
            <div className="space-y-4">
              {result.letters.length === 0 ? (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700">
                  No correction letters needed. HIGH or MEDIUM severity issues were not found.
                </div>
              ) : (
                result.letters.map((letter, index) => (
                  <article key={`${letter.issue_title}-${index}`} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                    <h3 className="text-sm font-semibold text-zinc-900">{letter.issue_title}</h3>
                    <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-lg bg-white p-3 text-xs text-zinc-800">
                      {letter.letter_text}
                    </pre>
                    <button
                      onClick={() => downloadLetterPdf(letter.issue_title, letter.letter_text)}
                      className="mt-3 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                      Download as PDF
                    </button>
                  </article>
                ))
              )}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  )
}
