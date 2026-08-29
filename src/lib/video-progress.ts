const STORAGE_PREFIX = "coach-video-progress-"
const PERCENT_PREFIX = "coach-video-percent-"

export type VideoKey = "f1" | "f2" | "success" | "historic-f1" | "historic-f2"

export type VideoProgressGroup = "f1" | "f2" | "success"

const VIDEO_IDS: Record<VideoProgressGroup, string> = {
  f1: "AWfo9DtMzSM",
  f2: "MCaD2mb0x2w",
  success: "YD0x1HBaxZc",
}

const VIDEO_KEY_TO_GROUP: Record<VideoKey, VideoProgressGroup> = {
  f1: "f1",
  "historic-f1": "f1",
  f2: "f2",
  "historic-f2": "f2",
  success: "success",
}

export function getVideoProgressGroup(key: string): VideoProgressGroup {
  return VIDEO_KEY_TO_GROUP[key as VideoKey] ?? "f1"
}

export function getVideoId(key: string): string {
  const group = getVideoProgressGroup(key)
  return VIDEO_IDS[group]
}

export function getVideoEmbedUrl(key: string, startSeconds = 0): string {
  const start = Math.floor(startSeconds)
  return `https://www.youtube.com/embed/${getVideoId(key)}?enablejsapi=1&controls=1&start=${start}&rel=0&autoplay=1`
}

export function getVideoThumbnail(key: string): string {
  const group = getVideoProgressGroup(key)
  return `https://img.youtube.com/vi/${VIDEO_IDS[group]}/maxresdefault.jpg`
}

export function getStoredProgress(key: string): number {
  const group = getVideoProgressGroup(key)
  try {
    const value = localStorage.getItem(STORAGE_PREFIX + group)
    return value ? parseFloat(value) : 0
  } catch {
    return 0
  }
}

export function setStoredProgress(key: string, time: number) {
  const group = getVideoProgressGroup(key)
  try {
    localStorage.setItem(STORAGE_PREFIX + group, String(time))
  } catch {
    // ignore quota errors
  }
}

export function getStoredProgressPercent(key: string): number {
  const group = getVideoProgressGroup(key)
  try {
    const value = localStorage.getItem(PERCENT_PREFIX + group)
    return value ? parseFloat(value) : 0
  } catch {
    return 0
  }
}

export function setStoredProgressPercent(key: string, percent: number) {
  const group = getVideoProgressGroup(key)
  try {
    localStorage.setItem(PERCENT_PREFIX + group, String(percent))
  } catch {
    // ignore quota errors
  }
}

export function clearStoredProgress(key: string) {
  const group = getVideoProgressGroup(key)
  try {
    localStorage.removeItem(STORAGE_PREFIX + group)
    localStorage.removeItem(PERCENT_PREFIX + group)
  } catch {
    // ignore
  }
}

export function clearAllStoredProgress() {
  const groups: VideoProgressGroup[] = ["f1", "f2", "success"]
  groups.forEach((group) => {
    try {
      localStorage.removeItem(STORAGE_PREFIX + group)
      localStorage.removeItem(PERCENT_PREFIX + group)
    } catch {
      // ignore
    }
  })
}

export function pauseYouTubeIframe(iframe: HTMLIFrameElement | null) {
  iframe?.contentWindow?.postMessage(
    '{"event":"command","func":"pauseVideo","args":""}',
    "*"
  )
}

export function playYouTubeIframe(iframe: HTMLIFrameElement | null) {
  iframe?.contentWindow?.postMessage(
    '{"event":"command","func":"playVideo","args":""}',
    "*"
  )
}

export function seekYouTubeIframe(
  iframe: HTMLIFrameElement | null,
  seconds: number
) {
  iframe?.contentWindow?.postMessage(
    JSON.stringify({
      event: "command",
      func: "seekTo",
      args: [seconds, true],
    }),
    "*"
  )
}
