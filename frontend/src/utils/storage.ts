const BEST_KEY = 'trackmania_mvp_best_ms'

export function loadBestMs(): number | null {
  try {
    const raw = localStorage.getItem(BEST_KEY)
    if (!raw) return null
    const v = Number(raw)
    return Number.isFinite(v) ? v : null
  } catch {
    return null
  }
}

export function saveBestMs(ms: number) {
  try {
    localStorage.setItem(BEST_KEY, String(Math.floor(ms)))
  } catch {
    // ignore
  }
}

