export type Phase = "INGESTION" | "FIRST_DRAFT" | "ITERATIVE_LOOP" | "SUCCESS"

export type Version = "V1" | "V2" | "V3"

/** Exact 5 core workspace states from the learning loop spec */
export type WorkspaceState =
  | "STATE_1_V1_FIRST"
  | "STATE_2_F1_DROPZONE"
  | "STATE_3_V2_EDITING"
  | "STATE_4_F2_DROPZONE"
  | "STATE_5_SUCCESS"

export type RightTab = "feedback" | "brief"

export interface TaskMetadata {
  title: string
  role: string
  objective: string
  keyConstraints: string[]
  background: string[]
  deliverables: string[]
}

export interface FeedbackCard {
  id: string
  title: string
  body: string
  anchorId: string
  highlightKey: string
  targetVersion: Version
  metric?: string
}

export interface FeedbackRound {
  round: "F1" | "F2"
  state: string
  focus: string
  coachComment: string
  cards: FeedbackCard[]
}

export interface VersionSubmission {
  version: Version
  isSubmitted: boolean
}

export interface GlobalAppState {
  currentPhase: Phase
  workspaceState: WorkspaceState
  activeVersionView: Version
  highestVersionReached: Version
  submissions: Record<Version, VersionSubmission>
  v1Uploaded: boolean
  v2Uploaded: boolean
  v3Uploaded: boolean
  /** Latched true once the learner opens the V3 revision flow; never reset */
  hasInitiatedV3: boolean
  isLoading: boolean
  awaitingCoachReview: boolean
  rightTab: RightTab
  /** F1 coach feedback acknowledgements — persisted across document replace/delete */
  f1ResolvedItems: string[]
  /** F2 coach feedback acknowledgements — persisted across document replace/delete */
  f2ResolvedItems: string[]
  activeHighlight: string | null
  /** True when Replace/Delete opened a full-height revision dropzone (not 80/20 split) */
  fullRevisionDropzone: boolean
}
