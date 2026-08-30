import type { Phase, WorkspaceState } from "@/types"

export const LS_CURRENT_PHASE = "currentPhase"
export const LS_VIDEO_PROGRESS = "videoProgress"

export type VideoProgressSlot = "S2_F1" | "S4_F2" | "S5_SUCCESS"

export interface VideoProgressEntry {
  time: number
  percent: number
}

export type VideoProgressMap = Partial<Record<VideoProgressSlot, VideoProgressEntry>>

const WORKSPACE_STATES: WorkspaceState[] = [
  "STATE_1_V1_FIRST",
  "STATE_2_F1_DROPZONE",
  "STATE_3_V2_EDITING",
  "STATE_4_F2_DROPZONE",
  "STATE_5_SUCCESS",
]

const PHASES: Phase[] = [
  "INGESTION",
  "FIRST_DRAFT",
  "ITERATIVE_LOOP",
  "SUCCESS",
]

const VIDEO_KEY_TO_SLOT: Record<string, VideoProgressSlot> = {
  f1: "S2_F1",
  "historic-f1": "S2_F1",
  f2: "S4_F2",
  "historic-f2": "S4_F2",
  success: "S5_SUCCESS",
}

export function slotForVideoKey(videoKey: string): VideoProgressSlot {
  return VIDEO_KEY_TO_SLOT[videoKey] ?? "S2_F1"
}

/** Upload-derived S3 does not survive refresh; restore the S2 80/20 baseline. */
export function persistableWorkspace(ws: WorkspaceState): WorkspaceState {
  if (ws === "STATE_3_V2_EDITING") return "STATE_2_F1_DROPZONE"
  return ws
}

/** Screen identity used to wipe all video progress. S2 and S3 share F1. */
export function videoProgressPhaseKey(
  currentPhase: Phase,
  workspaceState: WorkspaceState
): string {
  if (currentPhase === "INGESTION") return "INGESTION"
  return persistableWorkspace(workspaceState)
}

export function readCurrentPhase(): string | null {
  try {
    return localStorage.getItem(LS_CURRENT_PHASE)
  } catch {
    return null
  }
}

let sessionWritesLocked = false

export function lockSessionWrites() {
  sessionWritesLocked = true
}

export function writeCurrentPhase(value: string) {
  if (sessionWritesLocked) return
  try {
    localStorage.setItem(LS_CURRENT_PHASE, value)
  } catch {
    // ignore quota / private-mode errors
  }
}

export function isWorkspaceState(value: string): value is WorkspaceState {
  return WORKSPACE_STATES.includes(value as WorkspaceState)
}

export function isPhase(value: string): value is Phase {
  return PHASES.includes(value as Phase)
}

function parseEntry(value: unknown): VideoProgressEntry | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return { time: value, percent: value > 0 ? 1 : 0 }
  }
  if (!value || typeof value !== "object") return null
  const record = value as { time?: unknown; percent?: number }
  const time = typeof record.time === "number" ? record.time : NaN
  const percent = typeof record.percent === "number" ? record.percent : 0
  if (!Number.isFinite(time) || time < 0) return null
  return {
    time,
    percent: Math.min(100, Math.max(0, percent)),
  }
}

export function readVideoProgress(): VideoProgressMap {
  try {
    const raw = localStorage.getItem(LS_VIDEO_PROGRESS)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== "object") return {}
    const result: VideoProgressMap = {}
    for (const [key, value] of Object.entries(parsed)) {
      const entry = parseEntry(value)
      if (entry) result[key as VideoProgressSlot] = entry
    }
    return result
  } catch {
    return {}
  }
}

export function writeVideoProgress(map: VideoProgressMap) {
  if (sessionWritesLocked) return
  try {
    localStorage.setItem(LS_VIDEO_PROGRESS, JSON.stringify(map))
  } catch {
    // ignore quota / private-mode errors
  }
}

let progressWritesLocked = false

export function lockVideoProgressWrites() {
  progressWritesLocked = true
}

export function unlockVideoProgressWrites() {
  progressWritesLocked = false
}

export function getVideoTimestamp(videoKey: string): number {
  return readVideoProgress()[slotForVideoKey(videoKey)]?.time ?? 0
}

export function getVideoPercent(videoKey: string): number {
  return readVideoProgress()[slotForVideoKey(videoKey)]?.percent ?? 0
}

export function setVideoProgressEntry(
  videoKey: string,
  time: number,
  percent?: number
) {
  if (progressWritesLocked) return
  if (!Number.isFinite(time) || time < 0) return
  const slot = slotForVideoKey(videoKey)
  const current = readVideoProgress()
  const prev = current[slot]
  const nextPercent =
    percent === undefined
      ? (prev?.percent ?? 0)
      : Math.min(100, Math.max(0, percent))
  writeVideoProgress({
    ...current,
    [slot]: { time, percent: nextPercent },
  })
}

export function setVideoTimestamp(videoKey: string, time: number) {
  setVideoProgressEntry(videoKey, time)
}

export function clearAllVideoProgress() {
  writeVideoProgress({})
}

export function resetPrototypeStorage() {
  lockSessionWrites()
  lockVideoProgressWrites()
  try {
    localStorage.clear()
  } catch {
    // ignore
  }
  window.location.href = "/"
  window.location.reload()
}
