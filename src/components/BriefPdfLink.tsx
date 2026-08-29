import { cn } from "@/lib/utils"
import { FileText } from "lucide-react"

interface BriefPdfLinkProps {
  className?: string
}

export function BriefPdfLink({ className }: BriefPdfLinkProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        window.open("/airbnb-scenario-brief.pdf", "_blank")
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-4 py-2 text-sm font-medium text-zinc-300 transition-colors",
        "hover:bg-zinc-800/60 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500",
        className
      )}
    >
      <FileText className="size-4 shrink-0" />
      View Original Assignment Brief (PDF)
    </button>
  )
}
