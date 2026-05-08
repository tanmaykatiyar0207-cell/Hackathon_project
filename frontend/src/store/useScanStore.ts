import { create } from "zustand"

import type { AnalysisResult } from "@/types"

type ScanState = {
  result: AnalysisResult | null
  setResult: (result: AnalysisResult) => void
  clearResult: () => void
}

export const useScanStore = create<ScanState>((set) => ({
  result: null,
  setResult: (result) => set({ result }),
  clearResult: () => set({ result: null }),
}))
