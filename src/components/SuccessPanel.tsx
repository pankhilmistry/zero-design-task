import { SIMULATED_TIMELINE } from "@/data/zero-dataset"
import { cn } from "@/lib/utils"
import { CheckCircle2, Sparkles, Trophy } from "lucide-react"

interface SuccessPanelProps {
  className?: string
  onSavingsHover?: () => void
  onRateHover?: () => void
  onMetricHoverEnd?: () => void
}

export function SuccessPanel({
  className,
  onSavingsHover,
  onRateHover,
  onMetricHoverEnd,
}: SuccessPanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 transition-all duration-200 animate-in fade-in",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl" />
          <div className="relative flex size-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15">
            <CheckCircle2 className="size-7 text-emerald-400" />
            <Sparkles
              className="absolute -right-1 -top-1 size-4 text-emerald-300 animate-pulse"
            />
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
            <Trophy className="size-3.5" />
            Meets the Bar
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
            Submission Approved
          </h2>
          <span className="font-mono text-xs tracking-tight text-emerald-500/80 mb-3 block">
            Approved {SIMULATED_TIMELINE.V3_APPROVED}
          </span>
          <p className="text-sm leading-relaxed text-zinc-400">
            Outstanding work. Your reconciled operational cost model is clear,
            compliant, and definitively exceeds the{" "}
            <span className="font-mono text-emerald-400">$3M</span> target.
            Single intervention, operational savings only, fully documented
            calculations.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div
          className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 cursor-default"
          onMouseEnter={onSavingsHover}
          onMouseLeave={onMetricHoverEnd}
        >
          <p className="font-mono text-2xl font-bold tracking-tight text-emerald-400">
            $3.05M
          </p>
          <p className="mt-1 text-xs text-zinc-500">Operational Savings</p>
        </div>
        <div
          className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 cursor-default"
          onMouseEnter={onRateHover}
          onMouseLeave={onMetricHoverEnd}
        >
          <p className="font-mono text-2xl font-bold tracking-tight text-emerald-400">
            14% → 10%
          </p>
          <p className="mt-1 text-xs text-zinc-500">Cancellation Rate</p>
        </div>
      </div>
    </div>
  )
}
