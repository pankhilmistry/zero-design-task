import { CoachVideoEmbed } from "@/components/CoachVideoEmbed"
import { FeedbackCardItem } from "@/components/FeedbackCard"
import { FeedbackHistory } from "@/components/FeedbackHistory"
import { SuccessPanel } from "@/components/SuccessPanel"
import { TaskBrief } from "@/components/TaskBrief"
import { ValidationBlock } from "@/components/ValidationBlock"
import { Button } from "@/components/ui/button"
import { F1_FEEDBACK, F2_FEEDBACK, SIMULATED_TIMELINE } from "@/data/zero-dataset"
import { useVideoProgress } from "@/hooks/useVideoProgress"
import { lockSessionWrites, lockVideoProgressWrites } from "@/lib/session-persistence"
import { cn } from "@/lib/utils"
import type { FeedbackCard, GlobalAppState, RightTab, Version } from "@/types"
import { Send } from "lucide-react"
import type { RefObject } from "react"

interface RightPaneProps {
  state: GlobalAppState
  scrollContainerRef: RefObject<HTMLDivElement | null>
  onTabChange: (tab: RightTab) => void
  onToggleFeedback: (id: string) => void
  onFeedbackHover: (card: FeedbackCard | null) => void
  onSetActiveHighlight: (highlightKey: string | null) => void
  onSubmitFirstDraft: () => void
  onSubmitRevision: () => void
  canSubmitRevision: boolean
  canSubmitFirstDraft: boolean
  scrollspyVersion: Version | null
}

function PillTabs({
  activeTab,
  onTabChange,
  showFeedback,
}: {
  activeTab: RightTab
  onTabChange: (tab: RightTab) => void
  showFeedback: boolean
}) {
  return (
    <div className="inline-flex rounded-full border border-zinc-800/80 bg-zinc-900/80 p-1">
      {showFeedback && (
        <button
          type="button"
          onClick={() => onTabChange("feedback")}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
            activeTab === "feedback"
              ? "bg-zinc-100/10 text-zinc-100 ring-1 ring-zinc-700/50"
              : "text-zinc-500 hover:text-zinc-300"
          )}
        >
          Coach Feedback
        </button>
      )}
      <button
        type="button"
        onClick={() => onTabChange("brief")}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
          activeTab === "brief"
            ? "bg-zinc-100/10 text-zinc-100 ring-1 ring-zinc-700/50"
            : "text-zinc-500 hover:text-zinc-300"
        )}
      >
        Task Brief
      </button>
    </div>
  )
}

function CoachActionItemsHeader({
  reviewedDate,
  pendingCount,
}: {
  reviewedDate: string
  pendingCount: number
}) {
  return (
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-zinc-100">
          Coach Action Items
        </h2>
        <span className="mb-2 block font-mono text-xs tracking-tight text-zinc-500">
          Reviewed {reviewedDate}
        </span>
      </div>
      <div className="flex flex-col items-end justify-start pt-1">
        <span
          className={`text-2xl font-mono font-normal leading-none ${pendingCount > 0 ? "text-amber-500" : "text-zinc-400"}`}
        >
          {pendingCount.toString().padStart(2, "0")}
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-widest ${pendingCount > 0 ? "text-amber-500/70" : "text-zinc-500"}`}
        >
          PENDING
        </span>
      </div>
    </div>
  )
}

function CoachActionIntro() {
  return (
    <p className="text-sm text-zinc-500">
      Acknowledge and apply these changes in your revised document.
    </p>
  )
}

function CoachFeedbackSummary({ comment }: { comment: string }) {
  return (
    <p className="text-sm leading-relaxed text-zinc-400">{comment}</p>
  )
}

export function RightPane({
  state,
  scrollContainerRef,
  onTabChange,
  onToggleFeedback,
  onFeedbackHover,
  onSetActiveHighlight,
  onSubmitFirstDraft,
  onSubmitRevision,
  canSubmitRevision,
  canSubmitFirstDraft,
  scrollspyVersion,
}: RightPaneProps) {
  const { f1Progress, f2Progress, successProgress } = useVideoProgress()
  const isState1 = state.workspaceState === "STATE_1_V1_FIRST"
  const isSuccess = state.workspaceState === "STATE_5_SUCCESS"
  const showFeedbackTab = !isState1 && !state.awaitingCoachReview
  const activeTab = isState1 ? "brief" : state.rightTab

  const f1Resolved = F1_FEEDBACK.cards.every((c) =>
    state.f1ResolvedItems.includes(c.id)
  )
  const f2Resolved = F2_FEEDBACK.cards.every((c) =>
    state.f2ResolvedItems.includes(c.id)
  )

  const isF1FeedbackPhase =
    state.workspaceState === "STATE_2_F1_DROPZONE" ||
    state.workspaceState === "STATE_3_V2_EDITING"

  const isF2FeedbackPhase = state.workspaceState === "STATE_4_F2_DROPZONE"

  const uploadComplete = (() => {
    if (isF1FeedbackPhase) return state.v2Uploaded
    if (isF2FeedbackPhase) return state.v3Uploaded
    return false
  })()

  const acknowledgeComplete = (() => {
    if (isF1FeedbackPhase) return f1Resolved
    if (isF2FeedbackPhase) return f2Resolved
    return false
  })()

  const validationAllComplete = uploadComplete && acknowledgeComplete

  const showValidationFooter = isF1FeedbackPhase || isF2FeedbackPhase

  const f2Scrollspy =
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    state.activeVersionView === "V2"

  const activeF1Scrollspy =
    scrollspyVersion === "V1" &&
    (state.workspaceState === "STATE_2_F1_DROPZONE" ||
      (state.workspaceState === "STATE_3_V2_EDITING" &&
        state.activeVersionView === "V1"))

  const pendingCount = (() => {
    if (isF1FeedbackPhase) {
      return F1_FEEDBACK.cards.filter(
        (c) => !state.f1ResolvedItems.includes(c.id)
      ).length
    }
    if (isF2FeedbackPhase) {
      return F2_FEEDBACK.cards.filter(
        (c) => !state.f2ResolvedItems.includes(c.id)
      ).length
    }
    return 0
  })()

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="shrink-0 border-b border-zinc-800/80 px-4 py-4">
        <PillTabs
          activeTab={activeTab}
          onTabChange={onTabChange}
          showFeedback={showFeedbackTab}
        />
      </div>

      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4"
      >
        <div className={cn(activeTab !== "brief" && "hidden")}>
          <TaskBrief showPdfLink />
        </div>

        <div
          className={cn(
            "space-y-6",
            (activeTab !== "feedback" || !showFeedbackTab) && "hidden"
          )}
        >
            {isSuccess && (
              <>
                <SuccessPanel
                  onSavingsHover={() => {
                    onSetActiveHighlight("success-savings")
                  }}
                  onRateHover={() => {
                    onSetActiveHighlight("success-rate")
                  }}
                  onMetricHoverEnd={() => onSetActiveHighlight(null)}
                />
                <CoachVideoEmbed
                  key={state.workspaceState}
                  videoKey="success"
                  phase={state.workspaceState}
                  progress={successProgress}
                  title="Final Review & Approval"
                  timestamp={`Approved ${SIMULATED_TIMELINE.V3_APPROVED}`}
                />
                <FeedbackHistory
                  onFeedbackHover={onFeedbackHover}
                  activeVersionView={state.activeVersionView}
                  phase={state.workspaceState}
                  f1Progress={f1Progress}
                  f2Progress={f2Progress}
                />
              </>
            )}

            {state.workspaceState === "STATE_4_F2_DROPZONE" && (
              <>
                <CoachActionItemsHeader
                  reviewedDate={SIMULATED_TIMELINE.F2_REVIEWED}
                  pendingCount={pendingCount}
                />
                <CoachVideoEmbed
                  key={state.workspaceState}
                  videoKey="f2"
                  phase={state.workspaceState}
                  progress={f2Progress}
                  timestamp={`Reviewed ${SIMULATED_TIMELINE.F2_REVIEWED}`}
                />
                <CoachFeedbackSummary comment={F2_FEEDBACK.coachComment} />
                <hr className="my-6 border-zinc-800/50" />
                <CoachActionIntro />
                <div className="space-y-3">
                  {F2_FEEDBACK.cards.map((card) => (
                    <FeedbackCardItem
                      key={card.id}
                      card={card}
                      checked={state.f2ResolvedItems.includes(card.id)}
                      locked={false}
                      onToggle={onToggleFeedback}
                      onHover={onFeedbackHover}
                      scrollspyEnabled={f2Scrollspy}
                    />
                  ))}
                </div>

                <FeedbackHistory
                  variant="f1-only"
                  onFeedbackHover={onFeedbackHover}
                  activeVersionView={state.activeVersionView}
                  phase={state.workspaceState}
                  f1Progress={f1Progress}
                />
              </>
            )}

            {isF1FeedbackPhase && (
              <>
                <CoachActionItemsHeader
                  reviewedDate={SIMULATED_TIMELINE.F1_REVIEWED}
                  pendingCount={pendingCount}
                />
                <CoachVideoEmbed
                  key="f1-feedback"
                  videoKey="f1"
                  phase={state.workspaceState}
                  progress={f1Progress}
                  timestamp={`Reviewed ${SIMULATED_TIMELINE.F1_REVIEWED}`}
                />
                <CoachFeedbackSummary comment={F1_FEEDBACK.coachComment} />
                <hr className="my-6 border-zinc-800/50" />
                <CoachActionIntro />
                <div className="space-y-3">
                  {F1_FEEDBACK.cards.map((card) => (
                    <FeedbackCardItem
                      key={card.id}
                      card={card}
                      checked={state.f1ResolvedItems.includes(card.id)}
                      locked={false}
                      onToggle={onToggleFeedback}
                      onHover={onFeedbackHover}
                      scrollspyEnabled={activeF1Scrollspy}
                    />
                  ))}
                </div>
              </>
            )}
        </div>
      </div>

      {isSuccess ? (
        <div className="shrink-0 border-t border-zinc-800/50 bg-zinc-950 p-4">
          <button
            type="button"
            onClick={() => {
              // Stop React persistence from rewriting Success before the reload
              lockSessionWrites()
              lockVideoProgressWrites()

              // 1. Completely clear the persisted phase and video progress
              localStorage.clear()

              // 2. Force a hard reload from the root to initialize the default starting state
              window.location.href = "/"
              window.location.reload()
            }}
            className="w-full py-3.5 px-6 text-base font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors rounded-lg flex items-center justify-center gap-2"
          >
            Finish & Return to Start
          </button>
        </div>
      ) : (
        <div className="shrink-0 space-y-3 border-t border-zinc-800/50 bg-zinc-950 p-4">
          {showValidationFooter && (
            <ValidationBlock
              uploadLabel="Upload revised document"
              uploadComplete={uploadComplete}
              acknowledgeLabel="Acknowledge coach feedback"
              acknowledgeComplete={acknowledgeComplete}
              allComplete={validationAllComplete}
            />
          )}

          {isState1 && !state.awaitingCoachReview && (
            <Button
              type="button"
              onClick={onSubmitFirstDraft}
              disabled={!canSubmitFirstDraft || !state.v1Uploaded}
              className="h-auto w-full gap-2 bg-zinc-100 py-3.5 px-6 text-base font-semibold text-zinc-900 hover:bg-white disabled:opacity-40"
            >
              <Send className="size-4" />
              Submit Assignment
            </Button>
          )}

          {showValidationFooter && (
            <Button
              onClick={onSubmitRevision}
              disabled={!canSubmitRevision || state.isLoading || state.awaitingCoachReview}
              className="h-auto w-full gap-2 bg-zinc-100 py-3.5 px-6 text-base font-semibold text-zinc-900 hover:bg-white disabled:opacity-40"
            >
              <Send className="size-4" />
              Submit Revision
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
