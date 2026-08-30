import { EvaluatorBar } from "@/components/EvaluatorBar"
import { IngestionView } from "@/components/IngestionView"
import { WorkspaceLayout } from "@/components/WorkspaceLayout"
import {
  getVideoProgressScope,
  VideoProgressProvider,
} from "@/hooks/useVideoProgress"
import { useWorkspaceState } from "@/hooks/useWorkspaceState"

function App() {
  const {
    state,
    scrollspyVersion,
    canSubmitRevision,
    canSubmitFirstDraft,
    startAssignment,
    submitFirstDraft,
    fastForwardCoachReview,
    submitRevision,
    uploadV1,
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
  } = useWorkspaceState()

  return (
    <VideoProgressProvider
      key={getVideoProgressScope(state.workspaceState)}
      phase={state.workspaceState}
    >
      <div className="flex h-screen flex-col overflow-hidden bg-zinc-950 font-sans text-zinc-50">
        {state.currentPhase === "INGESTION" ? (
          <IngestionView onStart={startAssignment} />
        ) : (
          <WorkspaceLayout
            state={state}
            scrollspyVersion={scrollspyVersion}
            canSubmitRevision={canSubmitRevision}
            canSubmitFirstDraft={canSubmitFirstDraft}
            onUploadV1={uploadV1}
            onUploadV2={uploadV2}
            onInitiateV3={initiateV3}
            onUploadV3={uploadV3}
            onReplaceFile={replaceFile}
            onDeleteFile={deleteFile}
            onTabChange={setRightTab}
            onToggleFeedback={toggleFeedbackItem}
            onFeedbackHover={setFeedbackHover}
            onSetActiveHighlight={setActiveHighlight}
            onSubmitFirstDraft={submitFirstDraft}
            onSubmitRevision={submitRevision}
            onFastForwardCoachReview={fastForwardCoachReview}
            onVersionSelect={setActiveVersionView}
          />
        )}

        <EvaluatorBar
          currentPhase={state.currentPhase}
          workspaceState={state.workspaceState}
          onJumpToPhase={jumpToPhase}
          onJumpToWorkspaceState={jumpToWorkspaceState}
          onJumpToVersion={jumpToVersion}
          onReset={resetFlow}
        />
      </div>
    </VideoProgressProvider>
  )
}

export default App
