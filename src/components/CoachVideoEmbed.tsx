import { VideoModal } from "@/components/VideoModal"
import {
  getStoredProgress,
  getStoredProgressPercent,
  getVideoThumbnail,
} from "@/lib/video-progress"
import { cn } from "@/lib/utils"
import type { WorkspaceState } from "@/types"
import { Play, RotateCcw, Video as VideoIcon } from "lucide-react"
import { useState } from "react"

interface CoachVideoEmbedProps {
  videoKey: string
  phase: WorkspaceState
  progress: number
  title?: string
  timestamp?: string
  className?: string
}

function getEmbedLabel(progressPercent: number): string {
  if (progressPercent >= 100) return "Re-watch"
  if (progressPercent > 0) return "Resume Feedback"
  return "Watch Feedback"
}

export function CoachVideoEmbed({
  videoKey,
  phase,
  progress,
  title,
  timestamp,
  className,
}: CoachVideoEmbedProps) {
  const [open, setOpen] = useState(false)
  const isSuccess = videoKey === "success"
  const displayTitle = isSuccess ? "Final Review & Approval" : "Coach Recording"
  const modalTitle = title ?? displayTitle
  const progressPercent = Math.min(
    100,
    Math.max(0, progress, getStoredProgressPercent(videoKey))
  )
  const isComplete = progressPercent >= 100
  const initialProgress =
    progressPercent <= 0 || isComplete ? 0 : getStoredProgress(videoKey)

  return (
    <>
      <div className="mb-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
          <VideoIcon className="size-4 text-emerald-500" />
          {displayTitle}
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "group relative w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-lg",
            className
          )}
        >
          <div className="relative aspect-video w-full">
            <img
              src={getVideoThumbnail(videoKey)}
              alt={modalTitle}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 transition-colors group-hover:bg-black/50">
              <div className="flex size-14 items-center justify-center rounded-full bg-zinc-900/70 backdrop-blur-sm transition-transform group-hover:scale-105">
                {isComplete ? (
                  <RotateCcw className="h-8 w-8 text-zinc-100" />
                ) : (
                  <Play className="size-6 fill-zinc-100 text-zinc-100" />
                )}
              </div>
              <span className="text-xs font-semibold tracking-wide text-zinc-100">
                {getEmbedLabel(progressPercent)}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 z-10 h-1.5 bg-emerald-500" style={{ width: `${progressPercent}%` }} />
          </div>
        </button>
      </div>

      {open && (
        <VideoModal
          key={`modal-${phase}`}
          onClose={() => setOpen(false)}
          videoKey={videoKey}
          initialProgress={initialProgress}
          title={modalTitle}
          timestamp={timestamp}
        />
      )}
    </>
  )
}
