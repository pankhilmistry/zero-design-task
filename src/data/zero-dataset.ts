import type {
  FeedbackRound,
  TaskMetadata,
  Version,
  WorkspaceState,
} from "@/types"

export const SIMULATED_TIMELINE = {
  V1_SUBMITTED: "Oct 12, 10:00 AM",
  F1_REVIEWED: "Oct 14, 2:30 PM",
  V2_SUBMITTED: "Oct 15, 11:00 AM",
  F2_REVIEWED: "Oct 16, 4:15 PM",
  V3_SUBMITTED: "Oct 17, 9:00 AM",
  V3_APPROVED: "Oct 18, 11:30 AM",
} as const

export const TASK_BRIEF: TaskMetadata = {
  title: "Host Cancellation Rate Reduction",
  role: "Product Manager, Host Experience",
  objective:
    "Reduce host cancellation rate from 14% to 10% and achieve $3M+ in operational savings within 12 months.",
  keyConstraints: [
    "Count only operational savings — exclude any retention or long-term revenue value.",
    "Design a single intervention, not a bundle of multiple programs.",
    "All savings claims must be backed by explicit calculations with documented methodology.",
    "Savings must come from measurable operational cost reduction (rebooking, compensation, support).",
  ],
  background: [
    "Host cancellations create guest disruption, rebooking costs, compensation payouts, and support escalations.",
    "Current host cancellation rate sits at 14% across active listings, above the 10% operational target.",
    "Leadership has committed to $3M+ in operational savings — not retention or LTV projections.",
    "You are proposing one focused intervention with a reconciled cost model.",
  ],
  deliverables: [
    "A single intervention proposal with clear scope and rationale.",
    "Operational savings breakdown with line-item calculations.",
    "Expected cancellation rate impact with supporting assumptions.",
    "No inclusion of retention value, host LTV, or long-term revenue upside.",
  ],
}

export const F1_FEEDBACK: FeedbackRound = {
  round: "F1",
  state: "Needs Revision",
  focus: "Constraint Violations",
  coachComment:
    "Your submission identifies strong thinking on the cancellation problem, but violates two core constraints. First, you've proposed three interventions when the brief requires a single intervention — pick the strongest one and build your case around it. Second, you've included $0.30M in retention value, which explicitly violates the operational-savings-only constraint.",
  cards: [
    {
      id: "single-intervention",
      title: "Multiple Interventions Bundled",
      body: "The brief requires a single intervention. Your proposal combines reminders, penalties, and training — consolidate to one program.",
      anchorId: "anchor-multiple-interventions",
      highlightKey: "multiple-interventions",
      targetVersion: "V1",
    },
    {
      id: "no-retention",
      title: "Retention Value Included",
      body: "Operational savings only. Remove the $0.30M retention line from your savings claim and recalculate the total.",
      anchorId: "anchor-retention-value",
      highlightKey: "retention",
      targetVersion: "V1",
      metric: "$0.30M",
    },
  ],
}

export const F2_FEEDBACK: FeedbackRound = {
  round: "F2",
  state: "Needs Revision",
  focus: "Support Efficiency Justification",
  coachComment:
    "Good progress — you've correctly narrowed to a single intervention (Training) and removed the retention value. However, the $0.45M support efficiency claim lacks a documented calculation. Provide baseline ticket volume, expected reduction percentage, and per-ticket cost.",
  cards: [
    {
      id: "support-calculation",
      title: "Support Efficiency Calculation Missing",
      body: "Document how you arrived at the support efficiency savings: baseline tickets, reduction %, and per-ticket handle cost. Show your calculation methodology.",
      anchorId: "anchor-support-efficiency",
      highlightKey: "support-efficiency",
      targetVersion: "V2",
      metric: "$0.45M",
    },
  ],
}

export const FEEDBACK_CHECKBOX_LABELS: Record<string, string> = {
  "single-intervention":
    "Acknowledged: Reduce to a single intervention (not three bundled programs)",
  "no-retention":
    "Acknowledged: Remove $0.30M retention value from savings claim",
  "support-calculation":
    "Acknowledged: Add documented calculation for support efficiency savings",
}

export const VERSION_ORDER: Version[] = ["V1", "V2", "V3"]

export const COACH_LOADING_DURATION_MS = 1500

export function isVersionReadOnly(
  version: Version,
  workspaceState: WorkspaceState,
  v1Uploaded: boolean,
  v2Uploaded: boolean,
  v3Uploaded: boolean
): boolean {
  return getVersionLabel(
    version,
    workspaceState,
    v1Uploaded,
    v2Uploaded,
    v3Uploaded
  ).includes("(Read-Only)")
}

export function getSubmittedDate(version: Version): string | null {
  switch (version) {
    case "V1":
      return SIMULATED_TIMELINE.V1_SUBMITTED
    case "V2":
      return SIMULATED_TIMELINE.V2_SUBMITTED
    case "V3":
      return SIMULATED_TIMELINE.V3_SUBMITTED
    default:
      return null
  }
}

export function getVersionLabel(
  version: Version,
  workspaceState: WorkspaceState,
  v1Uploaded: boolean,
  v2Uploaded: boolean,
  v3Uploaded: boolean
): string {
  if (workspaceState === "STATE_5_SUCCESS") {
    return `${version} (Read-Only)`
  }
  if (workspaceState === "STATE_1_V1_FIRST" && version === "V1") {
    return v1Uploaded ? "V1 (Editing)" : "V1 (Awaiting Upload)"
  }
  if (workspaceState === "STATE_2_F1_DROPZONE" && version === "V1") {
    return "V1 (Read-Only)"
  }
  if (workspaceState === "STATE_3_V2_EDITING") {
    if (version === "V2") {
      return v2Uploaded ? "V2 (Editing)" : "V2 (Awaiting Upload)"
    }
    if (version === "V1") return "V1 (Read-Only)"
  }
  if (workspaceState === "STATE_4_F2_DROPZONE") {
    if (version === "V3") {
      return v3Uploaded ? "V3 (Editing)" : "V3 (Awaiting Upload)"
    }
    if (version === "V2") return "V2 (Read-Only)"
    if (version === "V1") return "V1 (Read-Only)"
  }
  if (version === "V2" && v2Uploaded) return "V2 (Editing)"
  if (version === "V3" && v3Uploaded) return "V3 (Editing)"
  return `${version} (Read-Only)`
}
