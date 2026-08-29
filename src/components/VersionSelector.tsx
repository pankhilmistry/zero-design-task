import { VERSION_ORDER } from "@/data/zero-dataset"
import { cn } from "@/lib/utils"
import type { Version } from "@/types"
import { Check } from "lucide-react"

interface VersionSelectorProps {
  activeVersion: Version
  highestReached: Version
  submissions: Record<Version, { isSubmitted: boolean }>
  workingVersion: Version
  onSelect: (version: Version) => void
  className?: string
}

export function VersionSelector({
  activeVersion,
  highestReached,
  submissions,
  workingVersion,
  onSelect,
  className,
}: VersionSelectorProps) {
  const highestIdx = VERSION_ORDER.indexOf(highestReached)

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-zinc-800/80 bg-zinc-900/80 p-1 backdrop-blur-md",
        className
      )}
    >
      {VERSION_ORDER.map((version, idx) => {
        const isSubmitted = submissions[version].isSubmitted
        const isWorking = version === workingVersion && !isSubmitted
        const isActive = activeVersion === version
        const isReachable =
          idx <= highestIdx || isSubmitted || isWorking

        return (
          <button
            key={version}
            type="button"
            disabled={!isReachable}
            onClick={() => onSelect(version)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ease-in-out",
              "disabled:pointer-events-none disabled:opacity-30",
              isActive
                ? "bg-zinc-100/10 text-zinc-100 shadow-inner ring-1 ring-zinc-700/50 backdrop-blur-sm"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
            )}
          >
            {version}
            {isSubmitted && (
              <Check className="size-3 text-emerald-400" />
            )}
            {isWorking && (
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                Editing
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
