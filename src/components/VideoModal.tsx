import { useVideoProgress } from "@/hooks/useVideoProgress"
import {
  getStoredProgressPercent,
  getVideoId,
  playYouTubeIframe,
  seekYouTubeIframe,
  setStoredProgress,
  setStoredProgressPercent,
} from "@/lib/video-progress"
import { Video as VideoIcon, X } from "lucide-react"
import { useCallback, useEffect, useRef } from "react"

interface VideoModalProps {
  onClose: () => void
  videoKey: string
  initialProgress?: number
  title?: string
  timestamp?: string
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
  const embedUrl = `https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=1&start=${Math.floor(initialProgress || 0)}&rel=0&autoplay=1&origin=${encodeURIComponent(window.location.origin)}`
  const latestPlaybackRef = useRef({ currentTime: 0, duration: 0 })

  const persistPlayback = useCallback(
    (currentTime: number, duration: number) => {
      latestPlaybackRef.current = { currentTime, duration }
      if (duration <= 0 || currentTime <= 0) return
      const percent = Math.min(100, (currentTime / duration) * 100)
      setStoredProgress(videoKey, currentTime)
      setStoredProgressPercent(videoKey, percent)
      setProgress(videoKey, percent)
    },
    [videoKey, setProgress]
  )

  const flushProgressOnClose = useCallback(() => {
    const { currentTime, duration } = latestPlaybackRef.current
    if (duration > 0 && currentTime > 0) {
      const percent = Math.min(100, (currentTime / duration) * 100)
      setStoredProgress(videoKey, currentTime)
      setStoredProgressPercent(videoKey, percent)
      setProgress(videoKey, percent >= 100 ? 100 : percent)
      return
    }
    const percent = getStoredProgressPercent(videoKey)
    setProgress(videoKey, percent >= 100 ? 100 : percent)
  }, [videoKey, setProgress])

  const handleClose = useCallback(() => {
    const iframe = document.getElementById("yt-player") as HTMLIFrameElement | null
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage(
        '{"event":"command","func":"pauseVideo","args":""}',
        "*"
      )
      iframe.contentWindow.postMessage(
        '{"event":"command","func":"getCurrentTime","args":""}',
        "*"
      )
      iframe.contentWindow.postMessage(
        '{"event":"command","func":"getDuration","args":""}',
        "*"
      )
    }
    flushProgressOnClose()
    onClose()
  }, [flushProgressOnClose, onClose])

  useEffect(() => {
    const storedPercent = getStoredProgressPercent(videoKey)
    const shouldRestart = storedPercent >= 100

    if (shouldRestart) {
      setProgress(videoKey, 0)
      setStoredProgress(videoKey, 0)
      setStoredProgressPercent(videoKey, 0)
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://www.youtube.com") return

      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data

        if (data?.event === "onReady") {
          const player = document.getElementById(
            "yt-player"
          ) as HTMLIFrameElement | null
          seekYouTubeIframe(player, initialProgress || 0)
          playYouTubeIframe(player)
          return
        }

        if (data?.event === "onStateChange" && data.info === 0) {
          setProgress(videoKey, 100)
          setStoredProgressPercent(videoKey, 100)
          return
        }

        if (
          data?.event === "infoDelivery" &&
          data.info?.playerState === 0
        ) {
          setProgress(videoKey, 100)
          setStoredProgressPercent(videoKey, 100)
          return
        }

        if (
          data?.event === "infoDelivery" &&
          typeof data.info?.currentTime === "number" &&
          typeof data.info?.duration === "number" &&
          data.info.duration > 0
        ) {
          persistPlayback(data.info.currentTime, data.info.duration)
        }
      } catch {
        // ignore non-JSON messages
      }
    }

    window.addEventListener("message", handleMessage)

    const iframe = document.getElementById("yt-player") as HTMLIFrameElement | null
    iframe?.contentWindow?.postMessage('{"event":"listening"}', "*")

    const pollProgress = () => {
      const player = document.getElementById("yt-player") as HTMLIFrameElement | null
      player?.contentWindow?.postMessage(
        '{"event":"command","func":"getCurrentTime","args":""}',
        "*"
      )
      player?.contentWindow?.postMessage(
        '{"event":"command","func":"getDuration","args":""}',
        "*"
      )
      player?.contentWindow?.postMessage(
        '{"event":"command","func":"getPlayerState","args":""}',
        "*"
      )
    }

    const progressInterval = setInterval(pollProgress, 1000)

    return () => {
      clearInterval(progressInterval)
      window.removeEventListener("message", handleMessage)
      const player = document.getElementById("yt-player") as HTMLIFrameElement | null
      if (player?.contentWindow) {
        player.contentWindow.postMessage(
          '{"event":"command","func":"pauseVideo","args":""}',
          "*"
        )
      }
      const { currentTime, duration } = latestPlaybackRef.current
      if (duration > 0 && currentTime > 0) {
        const percent = Math.min(100, (currentTime / duration) * 100)
        setStoredProgress(videoKey, currentTime)
        setStoredProgressPercent(videoKey, percent)
        setProgress(videoKey, percent >= 100 ? 100 : percent)
      }
    }
  }, [videoKey, initialProgress, setProgress, persistPlayback])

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
