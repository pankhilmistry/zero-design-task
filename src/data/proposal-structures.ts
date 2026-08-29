import type { ProposalStructured } from "@/types/proposal"
import type { Version } from "@/types"

export const PROPOSAL_BY_VERSION: Record<Version, ProposalStructured> = {
  V1: {
    programTitle: "Host Reliability Program",
    interventionSummary:
      "A three-part Host Reliability Program combining (1) automated cancellation reminders sent 48 hours before check-in, (2) financial penalties for hosts who cancel within 7 days of arrival, and (3) mandatory host training modules on booking commitment.",
    interventionBullets: [
      "Automated cancellation reminders — 48hr pre-check-in nudges",
      "Financial penalties — hosts cancelling within 7 days of arrival",
      "Mandatory training modules — booking commitment & policy awareness",
    ],
    totalSavingsAmount: "$3.40M total",
    cancellationFrom: "14%",
    cancellationTo: "10%",
    timeline: "12 months",
    savingsRows: [
      {
        id: "direct",
        category: "Direct operational savings",
        amount: "$2.65M",
        description:
          "reduced rebooking costs, guest compensation, and support escalations",
      },
      {
        id: "support",
        category: "Support efficiency savings",
        amount: "$0.45M",
        description: "fewer cancellation-related support tickets",
      },
      {
        id: "retention",
        category: "Retention value",
        amount: "$0.30M",
        description: "improved host retention from training engagement",
        flagged: true,
      },
    ],
    footerNotes: [],
  },
  V2: {
    programTitle: "Host Reliability Program — Training Intervention",
    interventionSummary:
      "Mandatory host training modules focused on booking commitment and cancellation policy awareness. Single intervention — reminders and penalties removed per coach feedback.",
    interventionBullets: [
      "Single intervention: mandatory host training modules",
      "Reminders and penalties removed per coach feedback",
      "Focus on booking commitment and cancellation policy awareness",
    ],
    totalSavingsAmount: "$3.10M total",
    cancellationFrom: "14%",
    cancellationTo: "10%",
    timeline: "12 months",
    savingsRows: [
      {
        id: "direct",
        category: "Direct operational savings",
        amount: "$2.65M",
        description:
          "reduced rebooking costs, guest compensation, and support escalations from improved host behavior",
      },
      {
        id: "support",
        category: "Support efficiency savings",
        amount: "$0.45M",
        description: "fewer cancellation-related support tickets",
        flagged: true,
      },
    ],
    footerNotes: [
      "Retention value removed per constraint.",
      "Support efficiency figure needs documented calculation methodology.",
    ],
  },
  V3: {
    programTitle: "Host Reliability Program — Training Intervention",
    interventionSummary:
      "Mandatory host training modules on booking commitment and cancellation policy awareness. Single, focused intervention targeting the root cause of host cancellations — lack of policy understanding and commitment awareness.",
    interventionBullets: [
      "Single intervention targeting root cause: policy understanding gaps",
      "Mandatory modules on booking commitment & cancellation policy",
      "Fully documented operational savings model — zero retention value",
    ],
    totalSavingsAmount: "$3.05M operational savings",
    cancellationFrom: "14%",
    cancellationTo: "10%",
    timeline: "12 months",
    savingsRows: [
      {
        id: "direct",
        category: "Direct operational savings",
        amount: "$2.65M",
        description: "validated direct cost reductions",
      },
      {
        id: "rebooking",
        category: "Rebooking cost reduction",
        amount: "$1.40M",
        description:
          "14% → 10% cancellation rate × $35 avg rebooking cost × 400K annual bookings",
        indent: true,
      },
      {
        id: "compensation",
        category: "Guest compensation reduction",
        amount: "$0.85M",
        description: "fewer goodwill credits for cancelled stays",
        indent: true,
      },
      {
        id: "escalation",
        category: "Escalation cost reduction",
        amount: "$0.10M",
        description: "reduced supervisor involvement",
        indent: true,
      },
      {
        id: "support",
        category: "Support efficiency savings",
        amount: "$0.40M",
        description: "40% ticket reduction with documented baseline",
      },
      {
        id: "support-detail",
        category: "Baseline",
        amount: "$1.02M",
        description:
          "120K cancellation tickets/year × $8.50 avg handle time cost",
        indent: true,
      },
    ],
    footerNotes: [
      "Total operational savings: $3.05M — exceeds $3M target.",
      "Zero retention value included.",
    ],
  },
}
