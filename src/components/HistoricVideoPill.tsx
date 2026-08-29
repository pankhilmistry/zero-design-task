import { VideoModal } from "@/components/VideoModal"
import { SIMULATED_TIMELINE } from "@/data/zero-dataset"
import {
  getStoredProgress,
  getStoredProgressPercent,
} from "@/lib/video-progress"
import type { WorkspaceState } from "@/types"
import { Play, RotateCcw } from "lucide-react"
import { useState } from "react"

interface HistoricVideoPillProps {
  videoKey: string
  phase: WorkspaceState
  progress: number
}

function getHistoricModalMeta(videoKey: string): {
  title: string
  timestamp: string
} {
  if (videoKey === "historic-f2") {
    return {
      title: "Coach Recording",
      timestamp: `Reviewed ${SIMULATED_TIMELINE.F2_REVIEWED}`,
    }
  }
  return {
    title: "Coach Recording",
    timestamp: `Reviewed ${SIMULATED_TIMELINE.F1_REVIEWED}`,
  }
}

function getPillLabel(progress: number): string {
  if (progress >= 100) return "Re-watch Feedback"
  if (progress > 0) return "Resume Feedback"
  return "Watch Feedback"
}

export function HistoricVideoPill({
  videoKey,
  phase,
  progress,
}: HistoricVideoPillProps) {
  const [open, setOpen] = useState(false)
  const { title, timestamp } = getHistoricModalMeta(videoKey)

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative mb-4 mt-3 flex w-fit items-center gap-2 overflow-hidden rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold tracking-wide text-zinc-300 transition-colors hover:bg-zinc-700"
      >
        {progress >= 100 ? (
          <RotateCcw className="size-3 shrink-0" />
        ) : (
          <Play className="size-3 shrink-0" />
        )}
        {getPillLabel(progress)}
        <div
          className="absolute bottom-0 left-0 z-10 h-0.5 bg-emerald-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </button>

      {open && (
        <VideoModal
          key={`modal-${phase}`}
          onClose={handleClose}
          videoKey={videoKey}
          initialProgress={
            getStoredProgressPercent(videoKey) >= 100
              ? 0
              : getStoredProgress(videoKey)
          }
          title={title}
          timestamp={timestamp}
        />
      )}
    </>
  )
}
