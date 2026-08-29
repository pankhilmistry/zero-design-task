import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { VERSION_ORDER } from "@/data/zero-dataset"
import { cn } from "@/lib/utils"
import type { Phase, Version, WorkspaceState } from "@/types"
import { RotateCcw } from "lucide-react"

const PHASES: { id: Phase; label: string }[] = [
  { id: "INGESTION", label: "Ingestion" },
  { id: "FIRST_DRAFT", label: "First Draft" },
  { id: "ITERATIVE_LOOP", label: "Iterative Loop" },
  { id: "SUCCESS", label: "Success" },
]

const WORKSPACE_STATES: { id: WorkspaceState; label: string }[] = [
  { id: "STATE_1_V1_FIRST", label: "S1: V1 First" },
  { id: "STATE_2_F1_DROPZONE", label: "S2: F1 Dropzone" },
  { id: "STATE_3_V2_EDITING", label: "S3: V2 Editing" },
  { id: "STATE_4_F2_DROPZONE", label: "S4: F2 Dropzone" },
  { id: "STATE_5_SUCCESS", label: "S5: Success" },
]

interface EvaluatorBarProps {
  currentPhase: Phase
  workspaceState: WorkspaceState
  onJumpToPhase: (phase: Phase) => void
  onJumpToWorkspaceState: (state: WorkspaceState) => void
  onJumpToVersion: (version: Version) => void
  onReset: () => void
}

export function EvaluatorBar({
  currentPhase,
  workspaceState,
  onJumpToPhase,
  onJumpToWorkspaceState,
  onJumpToVersion,
  onReset,
}: EvaluatorBarProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-zinc-950/95 py-2.5 shadow-lg shadow-black/40 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-600 shrink-0">
            Evaluator
          </span>
          <Separator orientation="vertical" className="h-5 bg-zinc-800 shrink-0" />
          <div className="flex items-center gap-1">
            {PHASES.map((phase) => (
              <Button
                key={phase.id}
                variant="ghost"
                size="xs"
                onClick={() => onJumpToPhase(phase.id)}
                className={cn(
                  "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200",
                  currentPhase === phase.id &&
                    "bg-zinc-800 text-zinc-100 hover:bg-zinc-800"
                )}
              >
                {phase.label}
              </Button>
            ))}
          </div>
          <Separator orientation="vertical" className="h-5 bg-zinc-800 shrink-0" />
          <div className="flex items-center gap-1">
            {WORKSPACE_STATES.map((ws) => (
              <Button
                key={ws.id}
                variant="ghost"
                size="xs"
                onClick={() => onJumpToWorkspaceState(ws.id)}
                className={cn(
                  "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200",
                  workspaceState === ws.id &&
                    "bg-zinc-800 text-zinc-100 hover:bg-zinc-800"
                )}
              >
                {ws.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-zinc-600">Version:</span>
          {VERSION_ORDER.map((v) => (
            <Button
              key={v}
              variant="ghost"
              size="xs"
              onClick={() => onJumpToVersion(v)}
              className="text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
            >
              {v}
            </Button>
          ))}
          <Separator orientation="vertical" className="h-5 bg-zinc-800" />
          <Button
            variant="ghost"
            size="xs"
            onClick={onReset}
            className="gap-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
          >
            <RotateCcw className="size-3" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  )
}
