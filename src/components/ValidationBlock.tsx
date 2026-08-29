import { cn } from "@/lib/utils"
import { Check, CheckCheck } from "lucide-react"

interface ValidationBlockProps {
  uploadLabel: string
  uploadComplete: boolean
  acknowledgeLabel: string
  acknowledgeComplete: boolean
  allComplete?: boolean
  className?: string
}

export function ValidationBlock({
  uploadLabel,
  uploadComplete,
  acknowledgeLabel,
  acknowledgeComplete,
  allComplete = false,
  className,
}: ValidationBlockProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4 transition-colors duration-200",
        allComplete
          ? "border-emerald-500/30 bg-emerald-500/10"
          : "border-zinc-800/80 bg-zinc-800/30",
        className
      )}
    >
      <ul className="space-y-2">
        <ValidationItem complete={uploadComplete} label={uploadLabel} />
        <ValidationItem
          complete={acknowledgeComplete}
          label={acknowledgeLabel}
        />
      </ul>
    </div>
  )
}

function ValidationItem({
  complete,
  label,
}: {
  complete: boolean
  label: string
}) {
  return (
    <li className="flex items-center gap-2.5 text-sm">
      {complete ? (
        <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <Check className="size-3" />
        </span>
      ) : (
        <span className="font-mono text-zinc-500">◯</span>
      )}
      <span
        className={cn(
          complete ? "text-emerald-300" : "text-zinc-400"
        )}
      >
        {label}
      </span>
    </li>
  )
}

export function ResolvedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-zinc-700/60 bg-zinc-800/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500",
        className
      )}
    >
      <CheckCheck className="mr-1.5 h-3.5 w-3.5" />
      Resolved
    </span>
  )
}
