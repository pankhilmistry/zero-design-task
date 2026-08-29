import { useCallback, useMemo, useState } from "react"
import {
  F1_FEEDBACK,
  F2_FEEDBACK,
  VERSION_ORDER,
} from "@/data/zero-dataset"
import type {
  FeedbackCard,
  GlobalAppState,
  Phase,
  Version,
  WorkspaceState,
} from "@/types"

function createInitialState(): GlobalAppState {
  return {
    currentPhase: "INGESTION",
    workspaceState: "STATE_1_V1_FIRST",
    activeVersionView: "V1",
    highestVersionReached: "V1",
    submissions: {
      V1: { version: "V1", isSubmitted: false },
      V2: { version: "V2", isSubmitted: false },
      V3: { version: "V3", isSubmitted: false },
    },
    v1Uploaded: false,
    v2Uploaded: false,
    v3Uploaded: false,
    hasInitiatedV3: false,
    isLoading: false,
    awaitingCoachReview: false,
    rightTab: "brief",
    f1ResolvedItems: [],
    f2ResolvedItems: [],
    activeHighlight: null,
    fullRevisionDropzone: false,
  }
}

function workspaceToPhase(ws: WorkspaceState): Phase {
  if (ws === "STATE_1_V1_FIRST") return "FIRST_DRAFT"
  if (ws === "STATE_5_SUCCESS") return "SUCCESS"
  return "ITERATIVE_LOOP"
}

export function useWorkspaceState() {
  const [state, setState] = useState<GlobalAppState>(createInitialState)

  const scrollspyVersion = useMemo((): Version | null => {
    switch (state.workspaceState) {
      case "STATE_2_F1_DROPZONE":
        return "V1"
      case "STATE_3_V2_EDITING":
        return state.activeVersionView === "V1" ? "V1" : null
      case "STATE_4_F2_DROPZONE":
        if (state.activeVersionView === "V1") return "V1"
        if (state.activeVersionView === "V2") return "V2"
        return null
      case "STATE_5_SUCCESS":
        return state.activeVersionView
      default:
        return null
    }
  }, [state.workspaceState, state.activeVersionView])

  const pendingCheckboxIds = useMemo(() => {
    if (state.workspaceState === "STATE_2_F1_DROPZONE" ||
        state.workspaceState === "STATE_3_V2_EDITING") {
      return F1_FEEDBACK.cards.map((c) => c.id)
    }
    if (state.workspaceState === "STATE_4_F2_DROPZONE") {
      return F2_FEEDBACK.cards.map((c) => c.id)
    }
    return []
  }, [state.workspaceState])

  const allCheckboxesResolved = useMemo(() => {
    return pendingCheckboxIds.every((id) => {
      if (
        state.workspaceState === "STATE_2_F1_DROPZONE" ||
        state.workspaceState === "STATE_3_V2_EDITING"
      ) {
        return state.f1ResolvedItems.includes(id)
      }
      if (state.workspaceState === "STATE_4_F2_DROPZONE") {
        return state.f2ResolvedItems.includes(id)
      }
      return false
    })
  }, [pendingCheckboxIds, state.workspaceState, state.f1ResolvedItems, state.f2ResolvedItems])

  const canSubmitRevision = useMemo(() => {
    if (state.isLoading || state.awaitingCoachReview) return false
    if (state.workspaceState === "STATE_3_V2_EDITING") {
      return state.v2Uploaded && allCheckboxesResolved
    }
    if (state.workspaceState === "STATE_4_F2_DROPZONE") {
      return state.v3Uploaded && allCheckboxesResolved
    }
    return false
  }, [state, allCheckboxesResolved])

  const canSubmitFirstDraft = useMemo(() => {
    return (
      state.workspaceState === "STATE_1_V1_FIRST" &&
      state.v1Uploaded &&
      !state.awaitingCoachReview &&
      !state.isLoading
    )
  }, [state.workspaceState, state.v1Uploaded, state.awaitingCoachReview, state.isLoading])

  const startAssignment = useCallback(() => {
    setState((s) => ({
      ...s,
      currentPhase: "FIRST_DRAFT",
      workspaceState: "STATE_1_V1_FIRST",
      rightTab: "brief",
      v1Uploaded: false,
      awaitingCoachReview: false,
      isLoading: false,
    }))
  }, [])

  const uploadV1 = useCallback(() => {
    setState((s) => {
      if (s.workspaceState !== "STATE_1_V1_FIRST" || s.v1Uploaded) return s
      return { ...s, v1Uploaded: true }
    })
  }, [])

  const submitFirstDraft = useCallback(() => {
    setState((s) => {
      if (
        s.workspaceState !== "STATE_1_V1_FIRST" ||
        !s.v1Uploaded ||
        s.awaitingCoachReview
      ) {
        return s
      }
      return { ...s, awaitingCoachReview: true }
    })
  }, [])

  const fastForwardCoachReview = useCallback(() => {
    setState((s) => {
      if (s.workspaceState === "STATE_1_V1_FIRST" && s.awaitingCoachReview) {
        return {
          ...s,
          awaitingCoachReview: false,
          currentPhase: "ITERATIVE_LOOP",
          workspaceState: "STATE_2_F1_DROPZONE",
          rightTab: "feedback",
          activeVersionView: "V1",
          f1ResolvedItems: [],
          f2ResolvedItems: [],
          fullRevisionDropzone: false,
          submissions: {
            ...s.submissions,
            V1: { ...s.submissions.V1, isSubmitted: true },
          },
        }
      }

      if (s.workspaceState === "STATE_3_V2_EDITING" && s.awaitingCoachReview) {
        return {
          ...s,
          awaitingCoachReview: false,
          workspaceState: "STATE_4_F2_DROPZONE",
          highestVersionReached: "V2",
          rightTab: "feedback",
          f2ResolvedItems: [],
          v2Uploaded: true,
          fullRevisionDropzone: false,
          activeVersionView: "V2",
          activeHighlight: null,
          submissions: {
            ...s.submissions,
            V2: { ...s.submissions.V2, isSubmitted: true },
          },
        }
      }

      if (s.workspaceState === "STATE_4_F2_DROPZONE" && s.awaitingCoachReview) {
        return {
          ...s,
          awaitingCoachReview: false,
          currentPhase: "SUCCESS",
          workspaceState: "STATE_5_SUCCESS",
          activeVersionView: "V3",
          highestVersionReached: "V3",
          rightTab: "feedback",
          activeHighlight: null,
          submissions: {
            ...s.submissions,
            V3: { ...s.submissions.V3, isSubmitted: true },
          },
        }
      }

      return s
    })
  }, [])

  const uploadV2 = useCallback(() => {
    setState((s) => ({
      ...s,
      v2Uploaded: true,
      fullRevisionDropzone: false,
      workspaceState: "STATE_3_V2_EDITING",
      activeVersionView: "V2",
      highestVersionReached: "V2",
    }))
  }, [])

  const initiateV3 = useCallback(() => {
    setState((s) => {
      if (s.workspaceState !== "STATE_4_F2_DROPZONE" || s.v3Uploaded) return s
      return {
        ...s,
        hasInitiatedV3: true,
        v3Uploaded: true,
        fullRevisionDropzone: false,
        activeVersionView: "V3",
        highestVersionReached: "V3",
        activeHighlight: null,
      }
    })
  }, [])

  const uploadV3 = useCallback(() => {
    setState((s) => ({
      ...s,
      v3Uploaded: true,
      hasInitiatedV3: true,
      fullRevisionDropzone: false,
      activeVersionView: "V3",
      highestVersionReached: "V3",
    }))
  }, [])

  const replaceFile = useCallback(() => {
    setState((s) => {
      if (s.workspaceState === "STATE_1_V1_FIRST" && s.v1Uploaded) {
        return { ...s, v1Uploaded: false, awaitingCoachReview: false }
      }
      if (s.workspaceState === "STATE_3_V2_EDITING") {
        return {
          ...s,
          v2Uploaded: false,
          fullRevisionDropzone: true,
          activeVersionView: "V2",
          activeHighlight: null,
        }
      }
      if (s.workspaceState === "STATE_4_F2_DROPZONE" && s.v3Uploaded) {
        return {
          ...s,
          v3Uploaded: false,
          hasInitiatedV3: true,
          fullRevisionDropzone: true,
          activeVersionView: "V3",
          activeHighlight: null,
        }
      }
      return s
    })
  }, [])

  const deleteFile = useCallback(() => {
    setState((s) => {
      if (s.workspaceState === "STATE_1_V1_FIRST" && s.v1Uploaded) {
        return {
          ...s,
          v1Uploaded: false,
          awaitingCoachReview: false,
        }
      }
      if (s.workspaceState === "STATE_3_V2_EDITING") {
        return {
          ...s,
          v2Uploaded: false,
          fullRevisionDropzone: true,
          activeVersionView: "V2",
          activeHighlight: null,
        }
      }
      if (s.workspaceState === "STATE_4_F2_DROPZONE" && s.v3Uploaded) {
        return {
          ...s,
          v3Uploaded: false,
          hasInitiatedV3: true,
          fullRevisionDropzone: true,
          activeVersionView: "V3",
          activeHighlight: null,
        }
      }
      return s
    })
  }, [])

  const submitRevision = useCallback(() => {
    setState((s) => {
      if (s.workspaceState === "STATE_3_V2_EDITING") {
        if (!s.v2Uploaded || s.awaitingCoachReview) return s
        const f1Done = F1_FEEDBACK.cards.every((c) =>
          s.f1ResolvedItems.includes(c.id)
        )
        if (!f1Done) return s
        return { ...s, awaitingCoachReview: true }
      }

      if (s.workspaceState === "STATE_4_F2_DROPZONE") {
        if (!s.v3Uploaded || s.awaitingCoachReview) return s
        const f2Done = F2_FEEDBACK.cards.every((c) =>
          s.f2ResolvedItems.includes(c.id)
        )
        if (!f2Done) return s
        return { ...s, awaitingCoachReview: true }
      }

      return s
    })
  }, [])

  const toggleFeedbackItem = useCallback((id: string) => {
    setState((s) => {
      if (
        s.workspaceState === "STATE_2_F1_DROPZONE" ||
        s.workspaceState === "STATE_3_V2_EDITING"
      ) {
        const resolved = s.f1ResolvedItems.includes(id)
          ? s.f1ResolvedItems.filter((i) => i !== id)
          : [...s.f1ResolvedItems, id]
        return { ...s, f1ResolvedItems: resolved }
      }

      if (s.workspaceState === "STATE_4_F2_DROPZONE") {
        const resolved = s.f2ResolvedItems.includes(id)
          ? s.f2ResolvedItems.filter((i) => i !== id)
          : [...s.f2ResolvedItems, id]
        return { ...s, f2ResolvedItems: resolved }
      }

      return s
    })
  }, [])

  const setRightTab = useCallback((tab: GlobalAppState["rightTab"]) => {
    setState((s) => ({ ...s, rightTab: tab }))
  }, [])

  const setFeedbackHover = useCallback((card: FeedbackCard | null) => {
    setState((s) => {
      let spyVersion: Version | null = null
      switch (s.workspaceState) {
        case "STATE_2_F1_DROPZONE":
          spyVersion = "V1"
          break
        case "STATE_3_V2_EDITING":
          spyVersion = s.activeVersionView === "V1" ? "V1" : null
          break
        case "STATE_4_F2_DROPZONE":
          if (s.activeVersionView === "V1") {
            spyVersion = "V1"
          } else if (s.activeVersionView === "V2") {
            spyVersion = "V2"
          } else {
            spyVersion = null
          }
          break
        case "STATE_5_SUCCESS":
          spyVersion = s.activeVersionView
          break
      }
      if (!card || !spyVersion || card.targetVersion !== spyVersion) {
        return { ...s, activeHighlight: null }
      }
      return {
        ...s,
        activeHighlight: card.highlightKey,
      }
    })
  }, [])

  const setActiveHighlight = useCallback((highlightKey: string | null) => {
    setState((s) => ({ ...s, activeHighlight: highlightKey }))
  }, [])

  const setActiveVersionView = useCallback((version: Version) => {
    setState((s) => {
      if (
        s.workspaceState === "STATE_1_V1_FIRST" ||
        s.workspaceState === "STATE_2_F1_DROPZONE"
      ) {
        return s
      }

      if (s.workspaceState === "STATE_3_V2_EDITING") {
        if (version !== "V1" && version !== "V2") return s
        return { ...s, activeVersionView: version, activeHighlight: null }
      }

      if (s.workspaceState === "STATE_4_F2_DROPZONE") {
        if (version !== "V1" && version !== "V2" && version !== "V3") return s
        return { ...s, activeVersionView: version, activeHighlight: null }
      }

      if (s.workspaceState === "STATE_5_SUCCESS") {
        return { ...s, activeVersionView: version, activeHighlight: null }
      }

      const idx = VERSION_ORDER.indexOf(s.highestVersionReached)
      const reachable = VERSION_ORDER.slice(0, idx + 1)
      if (!reachable.includes(version)) return s
      return { ...s, activeVersionView: version, activeHighlight: null }
    })
  }, [])

  const resetFlow = useCallback(() => {
    setState(createInitialState())
  }, [])

  const jumpToPhase = useCallback((phase: Phase) => {
    setState(() => {
      const base = createInitialState()
      switch (phase) {
        case "INGESTION":
          return base
        case "FIRST_DRAFT":
          return {
            ...base,
            currentPhase: "FIRST_DRAFT",
            workspaceState: "STATE_1_V1_FIRST",
            v1Uploaded: false,
          }
        case "ITERATIVE_LOOP":
          return {
            ...base,
            currentPhase: "ITERATIVE_LOOP",
            workspaceState: "STATE_2_F1_DROPZONE",
            activeVersionView: "V1",
            rightTab: "feedback",
            v1Uploaded: true,
            submissions: {
              ...base.submissions,
              V1: { ...base.submissions.V1, isSubmitted: true },
            },
          }
        case "SUCCESS":
          return {
            ...base,
            currentPhase: "SUCCESS",
            workspaceState: "STATE_5_SUCCESS",
            activeVersionView: "V3",
            highestVersionReached: "V3",
            v2Uploaded: true,
            v3Uploaded: true,
            hasInitiatedV3: true,
            v1Uploaded: true,
            rightTab: "feedback",
            f1ResolvedItems: F1_FEEDBACK.cards.map((c) => c.id),
            f2ResolvedItems: F2_FEEDBACK.cards.map((c) => c.id),
            submissions: {
              V1: { ...base.submissions.V1, isSubmitted: true },
              V2: { ...base.submissions.V2, isSubmitted: true },
              V3: { ...base.submissions.V3, isSubmitted: true },
            },
          }
        default:
          return base
      }
    })
  }, [])

  const jumpToWorkspaceState = useCallback((ws: WorkspaceState) => {
    setState(() => {
      const base = createInitialState()
      const phase = workspaceToPhase(ws)

      const presets: Record<WorkspaceState, Partial<GlobalAppState>> = {
        STATE_1_V1_FIRST: {
          workspaceState: "STATE_1_V1_FIRST",
          currentPhase: "FIRST_DRAFT",
          rightTab: "brief",
          v1Uploaded: false,
        },
        STATE_2_F1_DROPZONE: {
          workspaceState: "STATE_2_F1_DROPZONE",
          currentPhase: "ITERATIVE_LOOP",
          activeVersionView: "V1",
          rightTab: "feedback",
          v1Uploaded: true,
          v2Uploaded: false,
          v3Uploaded: false,
          submissions: {
            ...base.submissions,
            V1: { ...base.submissions.V1, isSubmitted: true },
          },
        },
        STATE_3_V2_EDITING: {
          workspaceState: "STATE_3_V2_EDITING",
          currentPhase: "ITERATIVE_LOOP",
          rightTab: "feedback",
          v1Uploaded: true,
          v2Uploaded: true,
          activeVersionView: "V2",
          highestVersionReached: "V2",
          submissions: {
            ...base.submissions,
            V1: { ...base.submissions.V1, isSubmitted: true },
          },
        },
        STATE_4_F2_DROPZONE: {
          workspaceState: "STATE_4_F2_DROPZONE",
          currentPhase: "ITERATIVE_LOOP",
          activeVersionView: "V2",
          highestVersionReached: "V2",
          rightTab: "feedback",
          v1Uploaded: true,
          v2Uploaded: true,
          v3Uploaded: false,
          submissions: {
            ...base.submissions,
            V1: { ...base.submissions.V1, isSubmitted: true },
            V2: { ...base.submissions.V2, isSubmitted: true },
          },
        },
        STATE_5_SUCCESS: {
          workspaceState: "STATE_5_SUCCESS",
          currentPhase: "SUCCESS",
          activeVersionView: "V3",
          highestVersionReached: "V3",
          v1Uploaded: true,
          v2Uploaded: true,
          v3Uploaded: true,
          hasInitiatedV3: true,
          rightTab: "feedback",
          f1ResolvedItems: F1_FEEDBACK.cards.map((c) => c.id),
          f2ResolvedItems: F2_FEEDBACK.cards.map((c) => c.id),
          submissions: {
            V1: { ...base.submissions.V1, isSubmitted: true },
            V2: { ...base.submissions.V2, isSubmitted: true },
            V3: { ...base.submissions.V3, isSubmitted: true },
          },
        },
      }

      return { ...base, ...presets[ws], currentPhase: phase }
    })
  }, [])

  const jumpToVersion = useCallback((version: Version) => {
    const wsMap: Record<Version, WorkspaceState> = {
      V1: "STATE_2_F1_DROPZONE",
      V2: "STATE_4_F2_DROPZONE",
      V3: "STATE_5_SUCCESS",
    }
    jumpToWorkspaceState(wsMap[version])
  }, [jumpToWorkspaceState])

  return {
    state,
    scrollspyVersion,
    pendingCheckboxIds,
    allCheckboxesResolved,
    canSubmitRevision,
    canSubmitFirstDraft,
    startAssignment,
    submitFirstDraft,
    fastForwardCoachReview,
    uploadV1,
    submitRevision,
    uploadV2,
    initiateV3,
    uploadV3,
    replaceFile,
    deleteFile,
    toggleFeedbackItem,
    setRightTab,
    setFeedbackHover,
    setActiveHighlight,
    setActiveVersionView,
    resetFlow,
    jumpToPhase,
    jumpToWorkspaceState,
    jumpToVersion,
  }
}
