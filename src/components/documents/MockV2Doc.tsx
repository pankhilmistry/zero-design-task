import {
  DocHeading,
  DocSection,
  DocSubheading,
  DocumentFillerSections,
  DocumentPage,
  HighlightAnchor,
  Metric,
} from "@/components/documents/DocumentPage"

interface MockV2DocProps {
  activeHighlight?: string | null
  showMistakeHighlights?: boolean
}

export function MockV2Doc({
  activeHighlight,
  showMistakeHighlights = false,
}: MockV2DocProps) {
  return (
    <DocumentPage>
      <DocHeading>Host Reliability Program — Training Intervention</DocHeading>
      <DocSubheading>Learner Submission · Version 2</DocSubheading>

      <DocSection title="Executive Summary">
        <p className="text-sm leading-relaxed text-zinc-700">
          Revised proposal: single training intervention targeting booking
          commitment. Total operational savings claim of{" "}
          <Metric>$3.10M</Metric>. Retention value removed per coach feedback.
        </p>
      </DocSection>

      <DocSection title="Cancellation Rate Comparison">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-xs text-zinc-500">
              <th className="py-2 pr-4 font-medium">Metric</th>
              <th className="py-2 pr-4 font-medium">Baseline</th>
              <th className="py-2 font-medium">Target</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-zinc-100">
              <td className="py-3 pr-4 font-medium text-zinc-800">
                Host cancellation rate
              </td>
              <td className="py-3 pr-4 font-mono text-zinc-700">14%</td>
              <td className="py-3 font-mono text-zinc-700">10%</td>
            </tr>
          </tbody>
        </table>
      </DocSection>

      <DocSection title="Proposed Intervention">
        <p className="text-sm leading-relaxed text-zinc-700">
          <strong className="text-zinc-900">Single intervention:</strong>{" "}
          Mandatory host training modules focused on booking commitment and
          cancellation policy awareness. Reminders and penalties removed per
          coach feedback.
        </p>
      </DocSection>

      <DocumentFillerSections />

      <DocSection title="Savings Breakdown">
        <div className="grid grid-cols-[1fr_7.5rem] text-sm">
          <div className="border-b border-zinc-200 py-2 pr-4 text-xs font-medium text-zinc-500">
            Line Item
          </div>
          <div className="border-b border-zinc-200 py-2 pl-4 text-right text-xs font-medium text-zinc-500">
            Amount
          </div>

          <div className="border-b border-zinc-100 py-3 pr-4 text-zinc-700">
            Direct operational savings
          </div>
          <div className="border-b border-zinc-100 py-3 pl-4 text-right font-mono text-zinc-900">
            $2.65M
          </div>

          <div className="col-span-2">
            <HighlightAnchor
              anchorId="anchor-support-efficiency"
              highlightKey="support-efficiency"
              activeHighlight={activeHighlight}
              showStaticMistake={showMistakeHighlights}
              className="grid grid-cols-[1fr_7.5rem] items-start border-b border-zinc-100"
            >
              <div className="py-3 pr-4">
                <span>Support efficiency savings</span>
                <p className="mt-1 text-xs opacity-80">
                  baseline tickets, reduction %, and per-ticket handle cost.
                </p>
              </div>
              <div className="py-3 pl-4 text-right font-mono">$0.45M</div>
            </HighlightAnchor>
          </div>

          <div className="border-t border-zinc-300 py-3 pr-4 font-semibold text-zinc-900">
            Total
          </div>
          <div className="border-t border-zinc-300 py-3 pl-4 text-right font-mono font-semibold text-zinc-900">
            $3.10M
          </div>
        </div>
      </DocSection>

      <DocSection title="Notes">
        <p className="text-sm text-zinc-600">
          Retention value removed per constraint. Support efficiency figure
          needs documented calculation methodology.
        </p>
      </DocSection>
    </DocumentPage>
  )
}
