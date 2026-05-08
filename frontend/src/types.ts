export type ParsedPahani = {
  owner_name: string
  survey_number: string
  village: string
  taluk: string
  total_land_area: string
  land_type: string
  crop_details: string
  encumbrances: string
  document_date?: string
}

export type Explanation = {
  english: string
  kannada: string
}

export type IssueItem = {
  severity: "HIGH" | "MEDIUM" | "LOW"
  title: string
  description: string
}

export type LetterItem = {
  issue_title: string
  letter_text: string
}

export type AnalysisResult = {
  parsed: ParsedPahani
  explanation: Explanation
  issues: IssueItem[]
  letters: LetterItem[]
}

export type ScanHistoryItem = {
  id: string
  created_at: string
  owner_name: string
  survey_number: string
  village: string
  issues_count: number
  summary: string
}
