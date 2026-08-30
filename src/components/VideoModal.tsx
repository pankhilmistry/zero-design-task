import { useVideoProgress } from "@/hooks/useVideoProgress"
import {
  getStoredProgress,
  getVideoId,
  setStoredProgress,
} from "@/lib/video-progress"
import { Video as VideoIcon, X } from "lucide-react"
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react"

interface VideoModalProps {
  onClose: () => void
  videoKey: string
  initialProgress?: number
  title?: string
  timestamp?: string
}

type YTPlayerLike = {
  getCurrentTime: () => number
  getDuration: () => number
  getPlayerState?: () => number
  pauseVideo?: () => void
  playVideo?: () => void
  seekTo?: (seconds: number, allowSeekAhead: boolean) => void
}

type YTNamespace = {
  Player: new (
    element: string | HTMLElement,
    options: {
      events?: {
        onReady?: (event: { target: YTPlayerLike }) => void
        onStateChange?: (event: { data: number; target: YTPlayerLike }) => void
      }
    }
  ) => YTPlayerLike
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const YT_ENDED = 0

function loadYouTubeIframeAPI(onReady: () => void) {
  if (window.YT?.Player) {
    onReady()
    return
  }

  const previous = window.onYouTubeIframeAPIReady
  window.onYouTubeIframeAPIReady = () => {
    previous?.()
    onReady()
  }

  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    document.head.appendChild(tag)
  }
}

export function VideoModal({
  onClose,
  videoKey,
  initialProgress = 0,
  title = "Coach Recording",
  timestamp,
}: VideoModalProps) {
  const { setProgress } = useVideoProgress()
  const videoId = getVideoId(videoKey)
  const startSecondsRef = useRef(Math.floor(initialProgress || 0))
  const embedUrl = useMemo(
    () =>
      `https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=1&start=${startSecondsRef.current}&rel=0&autoplay=1&origin=${encodeURIComponent(window.location.origin)}`,
    [videoId]
  )
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const ytPlayerRef = useRef<YTPlayerLike | null>(null)
  const attachedRef = useRef(false)
  const latestPlaybackRef = useRef({ currentTime: 0, duration: 0 })
  const persistNowRef = useRef<() => void>(() => {})
  const setProgressRef = useRef(setProgress)
  const videoKeyRef = useRef(videoKey)
  setProgressRef.current = setProgress
  videoKeyRef.current = videoKey

  persistNowRef.current = () => {
    let currentTime = latestPlaybackRef.current.currentTime
    let duration = latestPlaybackRef.current.duration
    let ended = false

    const player = ytPlayerRef.current
    if (player && typeof player.getCurrentTime === "function") {
      try {
        currentTime = player.getCurrentTime()
        duration = player.getDuration()
        ended = player.getPlayerState?.() === YT_ENDED
      } catch {
        // Player already torn down; fall back to last polled values.
      }
    }

    if (duration <= 0) return
    if (!ended && currentTime <= 0) return

    const percent = ended
      ? 100
      : Math.min(100, (currentTime / duration) * 100)
    latestPlaybackRef.current = { currentTime, duration }
    setStoredProgress(videoKeyRef.current, currentTime, percent)
    setProgressRef.current(videoKeyRef.current, percent >= 100 ? 100 : percent)
  }

  const handleClose = useCallback(() => {
    try {
      ytPlayerRef.current?.pauseVideo?.()
    } catch {
      iframeRef.current?.contentWindow?.postMessage(
        '{"event":"command","func":"pauseVideo","args":""}',
        "*"
      )
    }
    persistNowRef.current()
    onClose()
  }, [onClose])

  useLayoutEffect(() => {
    return () => {
      persistNowRef.current()
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    const persistFromPlayer = (player: YTPlayerLike) => {
      try {
        const currentTime = player.getCurrentTime()
        const duration = player.getDuration()
        if (!Number.isFinite(currentTime) || !Number.isFinite(duration)) return
        latestPlaybackRef.current = {
          currentTime,
          duration: duration > 0 ? duration : latestPlaybackRef.current.duration,
        }
        if (duration <= 0 || currentTime <= 0) return
        const percent = Math.min(100, (currentTime / duration) * 100)
        setStoredProgress(videoKeyRef.current, currentTime, percent)
        setProgressRef.current(videoKeyRef.current, percent)
      } catch {
        // ignore until the player is ready
      }
    }

    const attachPlayer = () => {
      const iframe = iframeRef.current
      if (cancelled || attachedRef.current || !iframe || !window.YT?.Player) return
      attachedRef.current = true

      const player = new window.YT.Player(iframe, {
        events: {
          onReady: (event) => {
            ytPlayerRef.current = event.target
            const saved = getStoredProgress(videoKeyRef.current)
            const duration = event.target.getDuration()
            const start =
              saved > 0 && duration > 0 && duration - saved <= 2
                ? 0
                : saved > 0
                  ? saved
                  : startSecondsRef.current
            if (start > 0) event.target.seekTo?.(start, true)
            event.target.playVideo?.()
          },
          onStateChange: (event) => {
            ytPlayerRef.current = event.target
            if (event.data === YT_ENDED) {
              const duration = event.target.getDuration()
              latestPlaybackRef.current = { currentTime: duration, duration }
              setStoredProgress(videoKeyRef.current, duration, 100)
              setProgressRef.current(videoKeyRef.current, 100)
            }
          },
        },
      })
      ytPlayerRef.current = player
    }

    loadYouTubeIframeAPI(attachPlayer)

    const progressInterval = setInterval(() => {
      const player = ytPlayerRef.current
      if (player && typeof player.getCurrentTime === "function") {
        persistFromPlayer(player)
      }
    }, 1000)

    return () => {
      cancelled = true
      clearInterval(progressInterval)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose()
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [handleClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 backdrop-blur-sm">
      <div className="relative mx-4 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 px-6 py-4">
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center gap-2 text-base font-semibold text-zinc-200">
              <VideoIcon className="size-4 text-emerald-500" />
              {title}
            </span>
            {timestamp && (
              <span className="font-mono text-[11px] tracking-tight text-zinc-500">
                {timestamp}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
            aria-label="Close video"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            ref={iframeRef}
            id="yt-player"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    </div>
  )
}
