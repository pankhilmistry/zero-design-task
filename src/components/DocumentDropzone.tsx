import { cn } from "@/lib/utils"
import { Upload } from "lucide-react"
import type { KeyboardEvent, MouseEvent } from "react"

type DropzoneVariant = "initial" | "revision"

interface DocumentDropzoneProps {
  onUpload: () => void
  className?: string
  variant?: DropzoneVariant
}

export function DocumentDropzone({
  onUpload,
  className,
  variant = "revision",
}: DocumentDropzoneProps) {
  const isInitial = variant === "initial"

  const handleActivate = (
    event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
    onUpload()
  }

  const primaryLabel = isInitial
    ? "Upload your draft"
    : "Upload revised document"

  return (
    <button
      type="button"
      onClick={handleActivate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          handleActivate(event)
        }
      }}
      aria-label={primaryLabel}
      className={cn(
        "group flex w-full flex-col items-center justify-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 px-8 py-10 transition-all duration-200 cursor-pointer",
        "hover:border-zinc-700 hover:bg-zinc-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600",
        className
      )}
    >
      <div className="flex size-11 items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-800/80 transition-colors group-hover:border-zinc-600">
        <Upload className="size-5 text-zinc-400 group-hover:text-zinc-200" />
      </div>
      <div className="text-center pointer-events-none">
        <p className="text-sm font-medium text-zinc-200">{primaryLabel}</p>
        <p className="mt-1 text-xs text-zinc-500">
          Click to simulate upload · PDF, DOCX
        </p>
      </div>
    </button>
  )
}
