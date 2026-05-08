import { jsPDF } from "jspdf"

export function downloadLetterPdf(title: string, letterText: string) {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  })
  const safeTitle = title.replace(/[^a-zA-Z0-9-_ ]/g, "").slice(0, 50) || "correction-letter"

  doc.setFont("times", "normal")
  doc.setFontSize(12)
  const wrapped = doc.splitTextToSize(letterText, 520)
  doc.text(wrapped, 40, 60)
  doc.save(`${safeTitle}.pdf`)
}
