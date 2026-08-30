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

const COST_BREAKDOWN = [
  { label: "Customer support", amount: "$8" },
  { label: "Guest relocation", amount: "$9" },
  { label: "Refund processing", amount: "$5" },
  { label: "Payment ops", amount: "$3" },
  { label: "Trust recovery", amount: "$3" },
] as const

const ROLLOUT_PHASES = [
  {
    month: "Month 1",
    body: "Pilot training with a matched host cohort. Instrument cancellation reason codes and confirm calendar-conflict tagging is complete.",
  },
  {
    month: "Month 2",
    body: "Expand to hosts under 18 months tenure — the segment driving 31% of cancellation volume. Publish weekly ops dashboards.",
  },
  {
    month: "Month 3",
    body: "Full rollout with a go/no-go gate. Target: host cancellation rate from 14% to 10%, with operational cost per incident held at $28.",
  },
] as const

/** Tall filler used in V1–V3 so highlight targets sit below the fold for scrollspy. */
export function DocumentFillerSections() {
  return (
    <>
      <DocSection title="Root Cause & Data Analysis">
        <p className="text-sm leading-relaxed text-zinc-700">
          Cancellation tickets were coded against a 90-day ops sample. Calendar
          conflicts — double bookings, blocked dates, and last-minute
          availability edits — account for{" "}
          <Metric>46%</Metric> of host-initiated cancellations. This is the
          dominant driver, ahead of maintenance issues, personal emergencies,
          and listing quality disputes.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">
          Tenure mix matters. Hosts active for under{" "}
          <Metric>18 months</Metric> represent a minority of listings but drive{" "}
          <Metric>31%</Metric> of cancellation volume. Newer hosts are less
          consistent with calendar hygiene and less familiar with the
          cancellation policy they accepted at onboarding.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">
          The remaining volume is fragmented: property readiness gaps, guest
          communication breakdowns, and policy misunderstandings. A single
          intervention should therefore concentrate on calendar reliability and
          commitment awareness for the newer-host cohort, rather than spreading
          effort across a bundle of unrelated programs.
        </p>
      </DocSection>

      <DocSection title="Financial Cost Breakdown">
        <p className="text-sm leading-relaxed text-zinc-700">
          Each host cancellation currently costs the platform{" "}
          <Metric>$28</Metric> in fully loaded operational expense. The figure
          is a unit cost, not a savings claim — it is the basis for later
          operational-savings math.
        </p>
        <div className="mt-3 space-y-0">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 py-2">
            <span className="text-xs font-medium text-zinc-500">
              Cost component
            </span>
            <span className="text-xs font-medium text-zinc-500">Per incident</span>
          </div>
          {COST_BREAKDOWN.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4 border-b border-zinc-100 py-2.5"
            >
              <span className="text-sm text-zinc-700">{row.label}</span>
              <span className="font-mono text-sm text-zinc-900">{row.amount}</span>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 border-t border-zinc-300 py-3">
            <span className="text-sm font-semibold text-zinc-900">
              Cost per cancellation
            </span>
            <span className="font-mono text-sm font-semibold text-zinc-900">
              $28
            </span>
          </div>
        </div>
      </DocSection>

      <DocSection title="Rollout Timeline & Measurement">
        <p className="text-sm leading-relaxed text-zinc-700">
          A three-month sequence moves from instrumented pilot to scaled
          rollout, with the explicit goal of reducing cancellation rate from{" "}
          <Metric>14%</Metric> to <Metric>10%</Metric>.
        </p>
        <div className="mt-3 space-y-3">
          {ROLLOUT_PHASES.map((phase) => (
            <div
              key={phase.month}
              className="flex gap-4 border-b border-zinc-100 pb-3 last:border-b-0 last:pb-0"
            >
              <span className="w-20 shrink-0 font-mono text-xs font-medium text-zinc-500">
                {phase.month}
              </span>
              <p className="text-sm leading-relaxed text-zinc-700">
                {phase.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">
          Success is measured on the cancellation rate series and on unit
          operational cost. Retention, LTV, and long-term revenue are out of
          scope for this scorecard.
        </p>
      </DocSection>
    </>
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
      id={highlightKey}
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
      id={highlightKey}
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
