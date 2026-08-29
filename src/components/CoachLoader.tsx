import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FastForward, Loader2 } from "lucide-react"

interface CoachLoaderProps {
  visible: boolean
  awaitingReview?: boolean
  onFastForward?: () => void
}

export function CoachLoader({
  visible,
  awaitingReview = false,
  onFastForward,
}: CoachLoaderProps) {
  if (!visible) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center",
        "bg-zinc-950/80 backdrop-blur-md transition-all duration-200 ease-in-out animate-in fade-in"
      )}
    >
      <div className="flex max-w-lg flex-col items-center justify-center gap-8 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-10 text-center shadow-2xl md:p-12">
        <Loader2 className="size-10 animate-spin text-zinc-200" />

        <div className="max-w-sm space-y-2">
          <p className="text-sm font-medium text-zinc-100">
            Coach is reviewing your submission
            {awaitingReview ? "." : ""}
          </p>
          <p className="text-sm text-zinc-400">
            {awaitingReview
              ? "This usually takes 1-2 days."
              : "This usually takes a moment..."}
          </p>
        </div>

        {awaitingReview && onFastForward && (
          <Button
            type="button"
            onClick={onFastForward}
            variant="outline"
            className="mx-auto h-auto w-full max-w-md gap-2 border border-amber-500/40 bg-amber-500/10 py-3.5 px-8 text-sm font-semibold text-amber-200 hover:bg-amber-500/20 hover:text-amber-100"
          >
            <FastForward className="size-4" />
            Prototype Mode: Fast-Forward to Coach Feedback
          </Button>
        )}
      </div>
    </div>
  )
}
