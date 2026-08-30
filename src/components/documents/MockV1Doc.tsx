import {
  DocHeading,
  DocSection,
  DocSubheading,
  DocumentFillerSections,
  DocumentPage,
  HighlightAnchor,
  Metric,
} from "@/components/documents/DocumentPage"

interface MockV1DocProps {
  activeHighlight?: string | null
  showMistakeHighlights?: boolean
}

export function MockV1Doc({
  activeHighlight,
  showMistakeHighlights = false,
}: MockV1DocProps) {
  return (
    <DocumentPage>
      <DocHeading>Host Reliability Program</DocHeading>
      <DocSubheading>Learner Submission · Version 1</DocSubheading>

      <DocSection title="Executive Summary">
        <p className="text-sm leading-relaxed text-zinc-700">
          Proposal to reduce host cancellation rate from{" "}
          <Metric>14%</Metric> to <Metric>10%</Metric> within 12 months,
          claiming <Metric>$3.40M</Metric> total savings across operational
          and retention categories.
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
            <tr>
              <td className="py-3 pr-4 font-medium text-zinc-800">
                Annual bookings (est.)
              </td>
              <td className="py-3 font-mono text-zinc-700" colSpan={2}>
                400K / year
              </td>
            </tr>
          </tbody>
        </table>
      </DocSection>

      <DocumentFillerSections />

      <DocSection title="Proposed Intervention">
        <HighlightAnchor
          anchorId="anchor-multiple-interventions"
          highlightKey="multiple-interventions"
          activeHighlight={activeHighlight}
          showStaticMistake={showMistakeHighlights}
          className="p-3 -mx-3"
        >
          <p className="text-sm leading-relaxed text-zinc-700">
            A three-part Host Reliability Program combining:
          </p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-700">
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500">1.</span>
              Automated cancellation reminders sent 48 hours before check-in
            </li>
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500">2.</span>
              Financial penalties for hosts who cancel within 7 days of arrival
            </li>
            <li className="flex gap-2">
              <span className="font-mono text-zinc-500">3.</span>
              Mandatory host training modules on booking commitment
            </li>
          </ul>
        </HighlightAnchor>
      </DocSection>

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

          <div className="border-b border-zinc-100 py-3 pr-4 text-zinc-700">
            Support efficiency savings
          </div>
          <div className="border-b border-zinc-100 py-3 pl-4 text-right font-mono text-zinc-900">
            $0.45M
          </div>

          <div className="col-span-2">
            <HighlightAnchor
              anchorId="anchor-retention-value"
              highlightKey="retention"
              activeHighlight={activeHighlight}
              showStaticMistake={showMistakeHighlights}
              className="grid grid-cols-[1fr_7.5rem] items-start border-b border-zinc-100"
            >
              <div className="py-3 pr-4">
                <span className="text-zinc-700">Retention value</span>
                <p className="mt-1 text-xs text-zinc-500">
                  Improved host retention from training engagement
                </p>
              </div>
              <div className="py-3 pl-4 text-right font-mono text-zinc-900">
                $0.30M
              </div>
            </HighlightAnchor>
          </div>

          <div className="border-t border-zinc-300 py-3 pr-4 font-semibold text-zinc-900">
            Total
          </div>
          <div className="border-t border-zinc-300 py-3 pl-4 text-right font-mono font-semibold text-zinc-900">
            $3.40M
          </div>
        </div>
      </DocSection>

      <DocSection title="Expected Outcome">
        <p className="text-sm text-zinc-700">
          Cancellation rate reduction from <Metric>14%</Metric> to{" "}
          <Metric>10%</Metric> within 12 months.
        </p>
      </DocSection>
    </DocumentPage>
  )
}
