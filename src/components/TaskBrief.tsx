import { Badge } from "@/components/ui/badge"
import { BriefPdfLink } from "@/components/BriefPdfLink"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { TASK_BRIEF } from "@/data/zero-dataset"
import { cn } from "@/lib/utils"
import { AlertCircle, FileText, Target } from "lucide-react"

interface TaskBriefProps {
  compact?: boolean
  className?: string
  showPdfLink?: boolean
}

export function TaskBrief({
  compact = false,
  className,
  showPdfLink = false,
}: TaskBriefProps) {
  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-center gap-2">
        <Badge className="border-zinc-700 bg-zinc-800 text-zinc-300">
          Case Study
        </Badge>
        <Badge variant="outline" className="border-zinc-700 text-zinc-400">
          Airbnb
        </Badge>
      </div>

      <div>
        <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
          {TASK_BRIEF.title}
        </h2>
        <p className="mt-1 text-sm text-zinc-500">{TASK_BRIEF.role}</p>
        {showPdfLink && <BriefPdfLink className="mt-4 w-full sm:w-auto" />}
      </div>

      <ScrollArea className={cn(compact ? "max-h-[calc(100vh-320px)]" : "max-h-none")}>
        <div className="space-y-5 pr-3">
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-800/30 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
              <Target className="size-4 text-zinc-500" />
              Objective
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              {TASK_BRIEF.objective}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800/80 bg-zinc-800/30 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
              <FileText className="size-4 text-zinc-500" />
              Background
            </div>
            <ul className="space-y-2">
              {TASK_BRIEF.background.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-zinc-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Separator className="bg-zinc-800/80" />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
              <AlertCircle className="size-4 text-zinc-500" />
              Key Constraints
            </div>
            <ul className="space-y-2">
              {TASK_BRIEF.keyConstraints.map((constraint) => (
                <li
                  key={constraint}
                  className="flex gap-2.5 rounded-lg border border-zinc-800/60 bg-zinc-800/20 px-3 py-2.5 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-600" />
                  {constraint}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-300">Deliverables</p>
            <ul className="space-y-2">
              {TASK_BRIEF.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="font-mono text-zinc-600">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
