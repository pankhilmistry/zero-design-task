import {
  clearAllStoredProgress,
  getVideoProgressGroup,
  type VideoProgressGroup,
} from "@/lib/video-progress"
import type { WorkspaceState } from "@/types"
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

/** F1 coach recording stays on screen through compact V2 upload (S2 → S3). */
export function getVideoProgressScope(workspaceState: WorkspaceState): string {
  if (
    workspaceState === "STATE_2_F1_DROPZONE" ||
    workspaceState === "STATE_3_V2_EDITING"
  ) {
    return "f1-feedback"
  }
  return workspaceState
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
  phase,
  children,
}: {
  phase: WorkspaceState
  children: ReactNode
}) {
  const [f1Progress, setF1Progress] = useState(0)
  const [f2Progress, setF2Progress] = useState(0)
  const [successProgress, setSuccessProgress] = useState(0)

  const scope = getVideoProgressScope(phase)
  const prevScopeRef = useRef(scope)
  const persistEnabledRef = useRef(true)

  const resetAllProgress = useCallback(() => {
    clearAllStoredProgress()
    setF1Progress(0)
    setF2Progress(0)
    setSuccessProgress(0)
  }, [])

  // Zero before paint so historic pills never flash the previous phase.
  // S2 and S3 share a scope so compact V2 upload does not wipe F1 watch progress.
  useLayoutEffect(() => {
    if (prevScopeRef.current === scope) return
    prevScopeRef.current = scope
    persistEnabledRef.current = false
    clearAllStoredProgress()
    setF1Progress(0)
    setF2Progress(0)
    setSuccessProgress(0)
  }, [scope])

  // Re-enable writes after VideoModal's useEffect unmount flush has run
  // (that flush would otherwise overwrite the zeros).
  useEffect(() => {
    persistEnabledRef.current = true
  }, [scope])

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
