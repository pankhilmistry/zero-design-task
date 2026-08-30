import { getVideoProgressGroup, type VideoProgressGroup } from "@/lib/video-progress"
import {
  clearAllVideoProgress,
  getVideoPercent,
  lockVideoProgressWrites,
  unlockVideoProgressWrites,
  videoProgressPhaseKey,
} from "@/lib/session-persistence"
import type { Phase, WorkspaceState } from "@/types"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

function initialPercentForGroup(group: VideoProgressGroup): number {
  const key = group === "f1" ? "f1" : group === "f2" ? "f2" : "success"
  return getVideoPercent(key)
}

interface VideoProgressState {
  f1Progress: number
  f2Progress: number
  successProgress: number
}

interface VideoProgressContextValue extends VideoProgressState {
  getProgress: (videoKey: string) => number
  setProgress: (videoKey: string, percent: number) => void
  resetAllProgress: () => void
}

const VideoProgressContext = createContext<VideoProgressContextValue | null>(
  null
)

export function VideoProgressProvider({
  currentPhase,
  workspaceState,
  children,
}: {
  currentPhase: Phase
  workspaceState: WorkspaceState
  children: ReactNode
}) {
  const phaseKey = videoProgressPhaseKey(currentPhase, workspaceState)
  const [f1Progress, setF1Progress] = useState(() => initialPercentForGroup("f1"))
  const [f2Progress, setF2Progress] = useState(() => initialPercentForGroup("f2"))
  const [successProgress, setSuccessProgress] = useState(() =>
    initialPercentForGroup("success")
  )
  const prevPhaseKeyRef = useRef<string | null>(null)
  const persistEnabledRef = useRef(true)

  const resetAllProgress = useCallback(() => {
    persistEnabledRef.current = false
    lockVideoProgressWrites()
    clearAllVideoProgress()
    setF1Progress(0)
    setF2Progress(0)
    setSuccessProgress(0)
  }, [])

  useLayoutEffect(() => {
    if (prevPhaseKeyRef.current === null) {
      prevPhaseKeyRef.current = phaseKey
      persistEnabledRef.current = true
      unlockVideoProgressWrites()
      return
    }
    if (prevPhaseKeyRef.current === phaseKey) return
    prevPhaseKeyRef.current = phaseKey
    persistEnabledRef.current = false
    lockVideoProgressWrites()
    clearAllVideoProgress()
    setF1Progress(0)
    setF2Progress(0)
    setSuccessProgress(0)
  }, [phaseKey])

  useEffect(() => {
    persistEnabledRef.current = true
    unlockVideoProgressWrites()
  }, [phaseKey])

  const progress: VideoProgressState = {
    f1Progress,
    f2Progress,
    successProgress,
  }

  const getProgress = useCallback(
    (videoKey: string) => {
      const group = getVideoProgressGroup(videoKey)
      const key = `${group}Progress` as keyof VideoProgressState
      return progress[key]
    },
    [f1Progress, f2Progress, successProgress]
  )

  const setProgress = useCallback((videoKey: string, percent: number) => {
    if (!persistEnabledRef.current) return
    const group = getVideoProgressGroup(videoKey)
    const clamped = Math.min(100, Math.max(0, percent))
    if (group === "f1") setF1Progress(clamped)
    else if (group === "f2") setF2Progress(clamped)
    else setSuccessProgress(clamped)
  }, [])

  return (
    <VideoProgressContext.Provider
      value={{
        ...progress,
        getProgress,
        setProgress,
        resetAllProgress,
      }}
    >
      {children}
    </VideoProgressContext.Provider>
  )
}

export function useVideoProgress() {
  const context = useContext(VideoProgressContext)
  if (!context) {
    throw new Error("useVideoProgress must be used within VideoProgressProvider")
  }
  return context
}

export type { VideoProgressGroup }
