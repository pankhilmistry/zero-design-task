import { CoachLoader } from "@/components/CoachLoader"
import { DocumentCanvas } from "@/components/DocumentCanvas"
import { RightPane } from "@/components/RightPane"
import { Card } from "@/components/ui/card"
import type { GlobalAppState, Version } from "@/types"
import type { FeedbackCard, RightTab } from "@/types"
import { useEffect, useRef } from "react"

interface WorkspaceLayoutProps {
  state: GlobalAppState
  scrollspyVersion: Version | null
  canSubmitRevision: boolean
  canSubmitFirstDraft: boolean
  onUploadV1: () => void
  onUploadV2: () => void
  onInitiateV3: () => void
  onUploadV3: () => void
  onReplaceFile: () => void
  onDeleteFile: () => void
  onTabChange: (tab: RightTab) => void
  onToggleFeedback: (id: string) => void
  onFeedbackHover: (card: FeedbackCard | null) => void
  onSetActiveHighlight: (highlightKey: string | null) => void
  onSubmitFirstDraft: () => void
  onSubmitRevision: () => void
  onFastForwardCoachReview: () => void
  onVersionSelect: (version: Version) => void
}

export function WorkspaceLayout({
  state,
  scrollspyVersion,
  canSubmitRevision,
  canSubmitFirstDraft,
  onUploadV1,
  onUploadV2,
  onInitiateV3,
  onUploadV3,
  onReplaceFile,
  onDeleteFile,
  onTabChange,
  onToggleFeedback,
  onFeedbackHover,
  onSetActiveHighlight,
  onSubmitFirstDraft,
  onSubmitRevision,
  onFastForwardCoachReview,
  onVersionSelect,
}: WorkspaceLayoutProps) {
  const showCoachLoader = state.awaitingCoachReview || state.isLoading
  const leftPaneScrollRef = useRef<HTMLDivElement>(null)
  const rightPaneScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (leftPaneScrollRef.current) {
      leftPaneScrollRef.current.scrollTop = 0
    }
  }, [state.currentPhase, state.activeVersionView])

  useEffect(() => {
    if (rightPaneScrollRef.current) {
      rightPaneScrollRef.current.scrollTop = 0
    }
  }, [state.currentPhase])

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-zinc-950 text-zinc-50">
      <CoachLoader
        visible={showCoachLoader}
        awaitingReview={state.awaitingCoachReview}
        onFastForward={
          state.awaitingCoachReview ? onFastForwardCoachReview : undefined
        }
      />

      <header className="flex h-10 shrink-0 items-center justify-center gap-3 border-b border-zinc-800/80 bg-zinc-950/80 px-6 backdrop-blur-xl">
        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
          ZERO DESIGN TASK
        </span>
        <span className="text-sm text-zinc-600">|</span>
        <span className="text-sm font-bold text-zinc-100">
          Host Cancellation Rate Reduction
        </span>
      </header>

      <div className="mx-auto flex min-h-0 flex-1 w-full max-w-7xl gap-6 overflow-hidden px-6 py-2">
        <div className="h-full w-[60%] min-w-0">
          <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border-zinc-800/80 bg-zinc-900/60 py-0 shadow-xl shadow-black/20">
            <DocumentCanvas
              state={state}
              scrollContainerRef={leftPaneScrollRef}
              onUploadV1={onUploadV1}
              onUploadV2={onUploadV2}
              onInitiateV3={onInitiateV3}
              onUploadV3={onUploadV3}
              onReplaceFile={onReplaceFile}
              onDeleteFile={onDeleteFile}
              onVersionSelect={onVersionSelect}
            />
          </Card>
        </div>

        <div className="h-full w-[40%] min-w-0">
          <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border-zinc-800/80 bg-zinc-900/60 py-0 shadow-xl shadow-black/20">
            <RightPane
              state={state}
              scrollContainerRef={rightPaneScrollRef}
              onTabChange={onTabChange}
              onToggleFeedback={onToggleFeedback}
              onFeedbackHover={onFeedbackHover}
              onSetActiveHighlight={onSetActiveHighlight}
              onSubmitFirstDraft={onSubmitFirstDraft}
              onSubmitRevision={onSubmitRevision}
              canSubmitRevision={canSubmitRevision}
              canSubmitFirstDraft={canSubmitFirstDraft}
              scrollspyVersion={scrollspyVersion}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}
