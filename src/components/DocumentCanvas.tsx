import { DocumentDropzone } from "@/components/DocumentDropzone"
import { MockV1Doc } from "@/components/documents/MockV1Doc"
import { MockV2Doc } from "@/components/documents/MockV2Doc"
import { MockV3Doc } from "@/components/documents/MockV3Doc"
import { Button } from "@/components/ui/button"
import {
  getSubmittedDate,
  getVersionLabel,
  isVersionReadOnly,
} from "@/data/zero-dataset"
import { cn } from "@/lib/utils"
import type { GlobalAppState, Version } from "@/types"
import { ChevronDown, FileText, Trash2, Upload } from "lucide-react"
import { useEffect, type RefObject } from "react"

interface DocumentCanvasProps {
  state: GlobalAppState
  scrollContainerRef: RefObject<HTMLDivElement | null>
  onUploadV1: () => void
  onUploadV2: () => void
  onInitiateV3: () => void
  onUploadV3: () => void
  onReplaceFile: () => void
  onDeleteFile: () => void
  onVersionSelect: (version: Version) => void
}

/** Effective document version — strict state overrides before activeVersionView. */
function getEffectiveVersionView(state: GlobalAppState): Version {
  if (
    state.workspaceState === "STATE_1_V1_FIRST" ||
    state.workspaceState === "STATE_2_F1_DROPZONE"
  ) {
    return "V1"
  }
  if (state.workspaceState === "STATE_5_SUCCESS") {
    return state.activeVersionView
  }
  return state.activeVersionView
}

function isVersionDropdownDisabled(state: GlobalAppState): boolean {
  return (
    state.workspaceState === "STATE_1_V1_FIRST" ||
    state.workspaceState === "STATE_2_F1_DROPZONE"
  )
}

function getVersionDropdownOptions(state: GlobalAppState): Version[] {
  switch (state.workspaceState) {
    case "STATE_1_V1_FIRST":
    case "STATE_2_F1_DROPZONE":
      return ["V1"]
    case "STATE_3_V2_EDITING":
      return ["V2", "V1"]
    case "STATE_4_F2_DROPZONE":
      if (state.hasInitiatedV3) {
        return ["V3", "V2", "V1"]
      }
      return ["V2", "V1"]
    case "STATE_5_SUCCESS":
      return ["V3", "V2", "V1"]
    default:
      return ["V1"]
  }
}

function shouldShowMistakeHighlights(state: GlobalAppState): boolean {
  if (state.workspaceState === "STATE_2_F1_DROPZONE") return true
  if (
    state.workspaceState === "STATE_3_V2_EDITING" &&
    state.activeVersionView === "V1"
  ) {
    return true
  }
  if (
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    state.activeVersionView === "V1"
  ) {
    return true
  }
  if (
    state.workspaceState === "STATE_5_SUCCESS" &&
    state.activeVersionView === "V1"
  ) {
    return true
  }
  return false
}

function shouldShowV2MistakeHighlights(state: GlobalAppState): boolean {
  if (
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    state.activeVersionView === "V2"
  ) {
    return true
  }
  if (
    state.workspaceState === "STATE_5_SUCCESS" &&
    state.activeVersionView === "V2"
  ) {
    return true
  }
  return false
}

function getDocumentFileName(version: Version): string {
  switch (version) {
    case "V1":
      return "Host Reliability Program"
    case "V2":
      return "Host Reliability Program — Training Intervention"
    case "V3":
      return "Host Reliability Program — Final Submission"
    default:
      return "Untitled Document"
  }
}

function getSplitDropzoneLayout(state: GlobalAppState): boolean {
  if (state.workspaceState === "STATE_2_F1_DROPZONE") return true
  if (
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    !state.v3Uploaded &&
    !state.hasInitiatedV3
  ) {
    return true
  }
  return false
}

function isV2FullDropzone(state: GlobalAppState): boolean {
  return (
    state.workspaceState === "STATE_3_V2_EDITING" &&
    state.activeVersionView === "V2" &&
    !state.v2Uploaded
  )
}

function isV3FullDropzone(state: GlobalAppState): boolean {
  return (
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    state.activeVersionView === "V3" &&
    !state.v3Uploaded
  )
}

function canShowReplaceDelete(state: GlobalAppState): boolean {
  if (state.workspaceState === "STATE_1_V1_FIRST" && state.v1Uploaded) {
    return true
  }
  if (
    state.workspaceState === "STATE_3_V2_EDITING" &&
    state.v2Uploaded &&
    state.activeVersionView === "V2"
  ) {
    return true
  }
  if (
    state.workspaceState === "STATE_4_F2_DROPZONE" &&
    state.v3Uploaded &&
    state.activeVersionView === "V3"
  ) {
    return true
  }
  return false
}

/** Native `scrollIntoView` / `behavior: "smooth"` is snappy on nested overflow panes. */
const PANE_SCROLL_MS = 720
let paneScrollRaf = 0

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function animatePaneScroll(el: HTMLElement, targetTop: number) {
  cancelAnimationFrame(paneScrollRaf)
  const startTop = el.scrollTop
  const maxTop = Math.max(0, el.scrollHeight - el.clientHeight)
  const endTop = Math.max(0, Math.min(targetTop, maxTop))
  const distance = endTop - startTop
  if (Math.abs(distance) < 2) return

  const startedAt = performance.now()
  const tick = (now: number) => {
    const progress = Math.min(1, (now - startedAt) / PANE_SCROLL_MS)
    el.scrollTop = startTop + distance * easeInOutCubic(progress)
    if (progress < 1) paneScrollRaf = requestAnimationFrame(tick)
  }
  paneScrollRaf = requestAnimationFrame(tick)
}

function scrollHighlightIntoPane(
  scrollRoot: HTMLDivElement,
  highlightKey: string
) {
  const el = scrollRoot.querySelector(
    `[data-highlight="${highlightKey}"]`
  ) as HTMLElement | null
  if (!el) return

  const elRect = el.getBoundingClientRect()
  const vpRect = scrollRoot.getBoundingClientRect()
  const relativeTop = elRect.top - vpRect.top + scrollRoot.scrollTop
  const targetScroll =
    relativeTop - scrollRoot.clientHeight / 2 + elRect.height / 2
  animatePaneScroll(scrollRoot, targetScroll)
}

export function DocumentCanvas({
  state,
  scrollContainerRef,
  onUploadV1,
  onUploadV2,
  onInitiateV3,
  onUploadV3,
  onReplaceFile,
  onDeleteFile,
  onVersionSelect,
}: DocumentCanvasProps) {
  const effectiveVersion = getEffectiveVersionView(state)
  const showSplitDropzone = getSplitDropzoneLayout(state)
  const showReplaceDelete = canShowReplaceDelete(state)
  const versionDropdownDisabled = isVersionDropdownDisabled(state)
  const versionOptions = getVersionDropdownOptions(state)
  const showMistakeHighlights = shouldShowMistakeHighlights(state)
  const showV2MistakeHighlights = shouldShowV2MistakeHighlights(state)

  const isV1UploadPending =
    state.workspaceState === "STATE_1_V1_FIRST" && !state.v1Uploaded

  const showV2FullDropzoneView = isV2FullDropzone(state)
  const showV3FullDropzoneView = isV3FullDropzone(state)
  const isFullRevisionDropzone =
    showV2FullDropzoneView || showV3FullDropzoneView

  const dropdownValue = versionDropdownDisabled
    ? "V1"
    : state.activeVersionView

  const dropdownLabel = getVersionLabel(
    versionDropdownDisabled ? "V1" : state.activeVersionView,
    state.workspaceState,
    state.v1Uploaded,
    state.v2Uploaded,
    state.v3Uploaded
  )

  const fileName =
    isV1UploadPending || showV3FullDropzoneView || showV2FullDropzoneView
      ? "No document uploaded"
      : getDocumentFileName(effectiveVersion)

  const showSubmittedDate =
    !isV1UploadPending &&
    !showV3FullDropzoneView &&
    !showV2FullDropzoneView &&
    isVersionReadOnly(
      effectiveVersion,
      state.workspaceState,
      state.v1Uploaded,
      state.v2Uploaded,
      state.v3Uploaded
    )

  const submittedDate = showSubmittedDate
    ? getSubmittedDate(effectiveVersion)
    : null

  useEffect(() => {
    if (!state.activeHighlight || !scrollContainerRef.current) return
    const root = scrollContainerRef.current
    const key = state.activeHighlight
    let nestedRaf = 0
    const paintRaf = requestAnimationFrame(() => {
      nestedRaf = requestAnimationFrame(() => {
        scrollHighlightIntoPane(root, key)
      })
    })
    return () => {
      cancelAnimationFrame(paintRaf)
      cancelAnimationFrame(nestedRaf)
    }
  }, [state.activeHighlight, scrollContainerRef])

  const renderDoc = (version: Version) => {
    switch (version) {
      case "V1":
        return (
          <MockV1Doc
            activeHighlight={state.activeHighlight}
            showMistakeHighlights={showMistakeHighlights}
          />
        )
      case "V2":
        return (
          <MockV2Doc
            activeHighlight={state.activeHighlight}
            showMistakeHighlights={showV2MistakeHighlights}
          />
        )
      case "V3":
        return (
          <MockV3Doc
            activeHighlight={state.activeHighlight}
            isSuccessPhase={state.workspaceState === "STATE_5_SUCCESS"}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="size-4 shrink-0 text-zinc-500" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium text-zinc-100">
              {fileName}
            </span>
            {submittedDate && (
              <span className="font-mono text-xs tracking-tight text-zinc-500 mt-0.5">
                Submitted {submittedDate}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {showReplaceDelete && (
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onReplaceFile}
                className="h-8 gap-1.5 text-zinc-400 hover:text-zinc-100"
                aria-label="Replace file"
              >
                <Upload className="size-3.5" />
                Replace
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onDeleteFile}
                className="h-8 gap-1.5 text-zinc-400 hover:text-red-400"
                aria-label="Delete file"
              >
                <Trash2 className="size-3.5" />
                Delete
              </Button>
            </div>
          )}

          <div className="relative">
            <select
              value={dropdownValue}
              disabled={versionDropdownDisabled}
              onChange={(e) => onVersionSelect(e.target.value as Version)}
              className={cn(
                "appearance-none rounded-lg border border-zinc-700/80 bg-zinc-800/60 py-1.5 pl-3 pr-8 text-sm font-medium text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600",
                versionDropdownDisabled &&
                  "cursor-not-allowed opacity-60 focus:ring-0"
              )}
              aria-label="Document version"
            >
              {versionOptions.map((v) => (
                <option key={v} value={v}>
                  {getVersionLabel(
                    v,
                    state.workspaceState,
                    state.v1Uploaded,
                    state.v2Uploaded,
                    state.v3Uploaded
                  )}
                </option>
              ))}
            </select>
            <ChevronDown
              className={cn(
                "pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-zinc-500",
                versionDropdownDisabled && "opacity-60"
              )}
            />
            {versionDropdownDisabled && (
              <span className="sr-only">{dropdownLabel}</span>
            )}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-hidden",
          showSplitDropzone && "gap-0"
        )}
      >
        {isV1UploadPending || isFullRevisionDropzone ? (
          <div className="flex flex-1 min-h-0 items-center justify-center overflow-y-auto overflow-x-hidden bg-zinc-950/50 p-8">
            <div className="w-full max-w-lg">
              <DocumentDropzone
                variant={isV1UploadPending ? "initial" : "revision"}
                onUpload={
                  isV1UploadPending
                    ? onUploadV1
                    : showV3FullDropzoneView
                      ? onUploadV3
                      : onUploadV2
                }
              />
            </div>
          </div>
        ) : (
          <>
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overflow-x-hidden bg-zinc-950/50"
            >
              <div className="p-6">{renderDoc(effectiveVersion)}</div>
            </div>

            {showSplitDropzone && (
              <div className="h-[20%] min-h-[120px] shrink-0 border-t border-zinc-800/50 bg-zinc-950 p-4">
                <DocumentDropzone
                  onUpload={
                    state.workspaceState === "STATE_2_F1_DROPZONE"
                      ? onUploadV2
                      : onInitiateV3
                  }
                  className="h-full"
                  compact
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
