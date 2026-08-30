import {
  DocHeading,
  DocSection,
  DocSubheading,
  DocumentFillerSections,
  DocumentPage,
  Metric,
  SuccessHighlightAnchor,
} from "@/components/documents/DocumentPage"
import { cn } from "@/lib/utils"

interface MockV3DocProps {
  activeHighlight?: string | null
  isSuccessPhase?: boolean
}

export function MockV3Doc({
  activeHighlight,
  isSuccessPhase = false,
}: MockV3DocProps) {
  const approvedMetric = isSuccessPhase
    ? "font-mono text-emerald-400 font-semibold"
    : "font-mono text-zinc-900"

  const hoverHighlight =
    "bg-emerald-500/15 text-emerald-300 rounded px-1 transition-colors"

  return (
    <DocumentPage>
      <DocHeading>Host Reliability Program — Training Intervention</DocHeading>
      <DocSubheading>Learner Submission · Version 3 · Final</DocSubheading>

      <DocSection title="Executive Summary">
        <p className="text-sm leading-relaxed text-zinc-700">
          Single, focused training intervention. Total operational savings:{" "}
          <Metric>$3.05M</Metric> — exceeds <Metric>$3M</Metric> target. Zero
          retention value included.
        </p>
      </DocSection>

      <DocSection title="Proposed Intervention">
        <p className="text-sm leading-relaxed text-zinc-700">
          Mandatory host training modules on booking commitment and cancellation
          policy awareness. Single intervention targeting root cause — lack of
          policy understanding and commitment awareness.
        </p>
      </DocSection>

      <DocumentFillerSections />

      <DocSection title="Savings Breakdown">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-xs text-zinc-500">
              <th className="py-2 pr-4 font-medium">Line Item</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-zinc-100">
              <td className="py-3 pr-4 text-zinc-700">
                Direct operational savings
              </td>
              <td className="py-3 text-right font-mono text-zinc-900">
                $2.65M
              </td>
            </tr>
            <tr className="border-b border-zinc-50">
              <td className="py-2 pl-4 pr-4 text-xs text-zinc-500">
                Rebooking cost reduction
              </td>
              <td className="py-2 text-right font-mono text-xs text-zinc-600">
                $1.40M
              </td>
            </tr>
            <tr className="border-b border-zinc-50">
              <td className="py-2 pl-4 pr-4 text-xs text-zinc-500">
                Guest compensation reduction
              </td>
              <td className="py-2 text-right font-mono text-xs text-zinc-600">
                $0.85M
              </td>
            </tr>
            <tr className="border-b border-zinc-100">
              <td className="py-2 pl-4 pr-4 text-xs text-zinc-500">
                Escalation cost reduction
              </td>
              <td className="py-2 text-right font-mono text-xs text-zinc-600">
                $0.10M
              </td>
            </tr>
            <tr className="border-b border-zinc-100">
              <td className="py-3 pr-4 text-zinc-700">
                Support efficiency savings
              </td>
              <td className="py-3 text-right font-mono text-zinc-900">
                $0.40M
              </td>
            </tr>
            <tr className="border-b border-zinc-50">
              <td className="py-2 pl-4 pr-4 text-xs text-zinc-500">
                Baseline: 120K tickets × $8.50 handle cost
              </td>
              <td className="py-2 text-right font-mono text-xs text-zinc-600">
                $1.02M
              </td>
            </tr>
            <tr>
              <td className="py-2 pl-4 pr-4 text-xs text-zinc-500">
                40% ticket reduction post-intervention
              </td>
              <td className="py-2 text-right font-mono text-xs text-zinc-600">
                $0.40M net
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr
              id="success-savings"
              data-highlight="success-savings"
              className="border-t border-zinc-300 transition-all duration-300"
            >
              <td
                className={cn(
                  "py-3 pr-4 font-semibold",
                  isSuccessPhase && approvedMetric,
                  isSuccessPhase &&
                    activeHighlight === "success-savings" &&
                    hoverHighlight
                )}
              >
                Total operational savings
              </td>
              <td
                className={cn(
                  "py-3 text-right font-semibold",
                  isSuccessPhase && approvedMetric,
                  isSuccessPhase &&
                    activeHighlight === "success-savings" &&
                    hoverHighlight
                )}
              >
                $3.05M
              </td>
            </tr>
          </tfoot>
        </table>
      </DocSection>

      <DocSection title="Expected Outcome">
        <SuccessHighlightAnchor
          highlightKey="success-rate"
          activeHighlight={activeHighlight}
          isSuccessPhase={isSuccessPhase}
        >
          <p className="text-sm text-zinc-700">
            Cancellation rate: <Metric>14%</Metric> →{" "}
            <Metric className={approvedMetric}>10%</Metric> within 12 months.
            Calculation validated against Q3 support ops data.
          </p>
        </SuccessHighlightAnchor>
      </DocSection>
    </DocumentPage>
  )
}
