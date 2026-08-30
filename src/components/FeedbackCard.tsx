import { Checkbox } from "@/components/ui/checkbox"
import { ResolvedBadge } from "@/components/ValidationBlock"
import { cn } from "@/lib/utils"
import type { FeedbackCard } from "@/types"
import { AlertTriangle } from "lucide-react"

interface FeedbackCardItemProps {
  card: FeedbackCard
  checked: boolean
  locked: boolean
  muted?: boolean
  onToggle?: (id: string) => void
  onHover?: (card: FeedbackCard | null) => void
  scrollspyEnabled?: boolean
}

export function FeedbackCardItem({
  card,
  checked,
  locked,
  muted = false,
  onToggle,
  onHover,
  scrollspyEnabled = true,
}: FeedbackCardItemProps) {
  const isInteractive = !locked && onToggle
  const hoverEnabled = scrollspyEnabled && !!onHover

  return (
    <div
      className={cn(
        "relative rounded-xl border p-4 transition-all duration-200",
        muted
          ? "cursor-pointer border-zinc-700 bg-zinc-800/20 opacity-80 transition-colors hover:border-zinc-600 hover:bg-zinc-800/40"
          : checked
            ? "border-emerald-500/30 bg-emerald-500/10"
            : "border-zinc-800/80 bg-zinc-800/30",
        hoverEnabled && "hover:border-zinc-600",
        isInteractive && "cursor-pointer"
      )}
      onMouseEnter={() => {
        if (!hoverEnabled) return
        onHover(card)
      }}
      onMouseLeave={() => {
        if (onHover) onHover(null)
      }}
      onClick={() => {
        if (isInteractive) onToggle(card.id)
      }}
    >
      {muted && locked && (
        <div className="min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-base font-semibold text-zinc-400">
              {card.title}
            </h3>
            <ResolvedBadge className="shrink-0" />
          </div>
          {card.metric && (
            <div className="mb-2 mt-1 w-fit rounded bg-zinc-800/50 px-2 py-0.5 text-xs text-zinc-500">
              Flagged Claim: {card.metric}
            </div>
          )}
          <p className="text-sm leading-relaxed text-zinc-300">
            {card.body}
          </p>
        </div>
      )}

      {!(muted && locked) && (
        <div className="flex items-start gap-3">
          {!locked && onToggle ? (
            <Checkbox
              checked={checked}
              onCheckedChange={() => onToggle(card.id)}
              className="mt-0.5 border-zinc-600 data-checked:bg-emerald-500 data-checked:border-emerald-500"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            !muted && (
              <div className="mt-0.5 flex size-4 items-center justify-center" />
            )
          )}

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {!muted && (
                <AlertTriangle className="size-3.5 shrink-0 text-amber-400" />
              )}
              <h3
                className={cn(
                  "text-base font-semibold",
                  muted ? "text-zinc-400" : "text-zinc-100"
                )}
              >
                {card.title}
              </h3>
            </div>
            {card.metric && (
              <div
                className={cn(
                  "mb-2 mt-1 w-fit rounded px-2 py-0.5 text-xs",
                  muted
                    ? "bg-zinc-800/50 text-zinc-500"
                    : "bg-yellow-500/10 text-yellow-500/80"
                )}
              >
                Flagged Claim: {card.metric}
              </div>
            )}
            <p className="text-sm leading-relaxed text-zinc-300">
              {card.body}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
