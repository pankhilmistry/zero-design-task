import type { Version } from "@/types"

export interface SavingsRow {
  id: string
  category: string
  amount: string
  description: string
  indent?: boolean
  flagged?: boolean
}

export interface ProposalStructured {
  programTitle: string
  interventionSummary: string
  interventionBullets: string[]
  totalSavingsAmount: string
  savingsRows: SavingsRow[]
  footerNotes: string[]
  cancellationFrom: string
  cancellationTo: string
  timeline: string
}

export interface ProposalContext {
  version: Version
  data: ProposalStructured
}
