import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface DocumentPageProps {
  children: ReactNode
  className?: string
}

export function DocumentPage({ children, className }: DocumentPageProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[640px] rounded-sm bg-white px-10 py-12 shadow-2xl shadow-black/40 text-zinc-900",
        className
      )}
    >
      {children}
    </div>
  )
}

export function DocHeading({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
      {children}
    </h1>
  )
}

export function DocSubheading({ children }: { children: ReactNode }) {
  return (
    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
      {children}
    </p>
  )
}

export function DocSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export function Metric({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className={cn("font-mono text-zinc-900", className)}>{children}</span>
  )
}

export function SuccessHighlightAnchor({
  highlightKey,
  activeHighlight,
  isSuccessPhase = false,
  children,
  className,
}: {
  highlightKey: string
  activeHighlight?: string | null
  isSuccessPhase?: boolean
  children: ReactNode
  className?: string
}) {
  const highlighted = isSuccessPhase && activeHighlight === highlightKey

  return (
    <div
      data-highlight={highlightKey}
      className={cn(
        "transition-all duration-300",
        highlighted &&
          "bg-emerald-500/15 text-emerald-300 rounded px-1 transition-colors",
        className
      )}
    >
      {children}
    </div>
  )
}

export function HighlightAnchor({
  anchorId,
  highlightKey,
  activeHighlight,
  showStaticMistake = false,
  children,
  className,
}: {
  anchorId: string
  highlightKey: string
  activeHighlight?: string | null
  showStaticMistake?: boolean
  children: ReactNode
  className?: string
}) {
  const highlighted = activeHighlight === highlightKey

  return (
    <div
      id={anchorId}
      data-anchor={anchorId}
      data-highlight={highlightKey}
      className={cn(
        "transition-all duration-300",
        showStaticMistake &&
          !highlighted &&
          "rounded-md bg-red-500/10 px-2 py-2 [&_li]:text-red-400 [&_p]:text-red-400 [&_span]:text-red-400",
        highlighted && "rounded-md bg-yellow-500/30 px-2 py-2",
        className
      )}
    >
      {children}
    </div>
  )
}
