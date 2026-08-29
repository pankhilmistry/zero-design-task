import { FeedbackCardItem } from "@/components/FeedbackCard"
import { HistoricVideoPill } from "@/components/HistoricVideoPill"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { F1_FEEDBACK, F2_FEEDBACK, SIMULATED_TIMELINE } from "@/data/zero-dataset"
import type { FeedbackCard, Version, WorkspaceState } from "@/types"

interface FeedbackHistoryProps {
  onFeedbackHover: (card: FeedbackCard | null) => void
  activeVersionView: Version
  phase: WorkspaceState
  f1Progress: number
  f2Progress?: number
  /** F2 screen shows only the F1 accordion with subtext; Success shows both. */
  variant?: "full" | "f1-only"
}

export function FeedbackHistory({
  onFeedbackHover,
  activeVersionView,
  phase,
  f1Progress,
  f2Progress = 0,
  variant = "full",
}: FeedbackHistoryProps) {
  const f1Scrollspy = activeVersionView === "V1"
  const f2Scrollspy = activeVersionView === "V2"

  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-500">
          Feedback History
        </p>
        {variant === "full" && (
          <p className="text-xs text-zinc-400 mb-4">
            Feedback from your previous submissions. Switch to V1 or V2 to view
            highlights.
          </p>
        )}
        {variant === "f1-only" && (
          <p className="text-xs leading-relaxed text-zinc-500">
            Feedback from your first submission. Switch to V1 to view
            highlights.
          </p>
        )}
      </div>

      <Accordion type="multiple" className="space-y-2">
        {variant === "full" && (
          <AccordionItem
            value="review-2"
            className="rounded-xl border border-zinc-800/80 bg-zinc-800/20 px-3"
          >
            <AccordionTrigger className="text-sm font-medium text-zinc-300 hover:no-underline">
              <div className="flex items-center">
                Review 2
                <span className="bg-zinc-800 text-zinc-400 text-xs px-2 py-0.5 rounded-full ml-2">
                  V2
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pb-3">
              <span className="font-mono text-xs tracking-tight text-zinc-500 mb-3 block">
                Reviewed {SIMULATED_TIMELINE.F2_REVIEWED}
              </span>
              <HistoricVideoPill
                key={`${phase}-historic-f2`}
                videoKey="historic-f2"
                phase={phase}
                progress={f2Progress}
              />
              <p className="text-xs leading-relaxed text-zinc-500">
                {F2_FEEDBACK.coachComment}
              </p>
              {F2_FEEDBACK.cards.map((card) => (
                <FeedbackCardItem
                  key={card.id}
                  card={card}
                  checked={true}
                  locked={true}
                  muted={true}
                  onHover={onFeedbackHover}
                  scrollspyEnabled={f2Scrollspy}
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem
          value="initial-review"
          className="rounded-xl border border-zinc-800/80 bg-zinc-800/20 px-3"
        >
          <AccordionTrigger className="text-sm font-medium text-zinc-300 hover:no-underline">
            <div className="flex items-center">
              Initial Review
              <span className="bg-zinc-800 text-zinc-400 text-xs px-2 py-0.5 rounded-full ml-2">
                V1
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pb-3">
            <span className="font-mono text-xs tracking-tight text-zinc-500 mb-3 block">
              Reviewed {SIMULATED_TIMELINE.F1_REVIEWED}
            </span>
            <HistoricVideoPill
              key={`${phase}-historic-f1`}
              videoKey="historic-f1"
              phase={phase}
              progress={f1Progress}
            />
            <p className="text-xs leading-relaxed text-zinc-500">
              {F1_FEEDBACK.coachComment}
            </p>
            {F1_FEEDBACK.cards.map((card) => (
              <FeedbackCardItem
                key={card.id}
                card={card}
                checked={true}
                locked={true}
                muted={true}
                onHover={onFeedbackHover}
                scrollspyEnabled={f1Scrollspy}
              />
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
