import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TaskBrief } from "@/components/TaskBrief"
import { ArrowRight } from "lucide-react"

interface IngestionViewProps {
  onStart: () => void
}

export function IngestionView({ onStart }: IngestionViewProps) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-50">
      <div className="flex-1 overflow-y-auto w-full h-full pb-10 px-6">
        <div className="mx-auto w-full max-w-2xl space-y-8 py-12 transition-all duration-200 ease-in-out animate-in fade-in slide-in-from-bottom-4">
        <div className="text-center space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
            Zero Learning Loop
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
            Assignment Brief
          </h1>
          <p className="text-sm text-zinc-500">
            Review the case study below, then begin your submission.
          </p>
        </div>

        <Card className="rounded-2xl border-zinc-800/80 bg-zinc-900/60 shadow-xl shadow-black/20 ring-0">
          <CardContent className="p-6">
            <TaskBrief showPdfLink />
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={onStart}
            className="gap-2 bg-zinc-100 text-zinc-900 hover:bg-white transition-all duration-200 ease-in-out"
          >
            Start Assignment
            <ArrowRight className="size-4" />
          </Button>
        </div>
        </div>
      </div>
    </div>
  )
}
