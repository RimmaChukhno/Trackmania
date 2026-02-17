export type TimerState = 'idle' | 'running' | 'finished'

export function createRunTimer() {
  let state: TimerState = 'idle'
  let startAt = 0
  let stopAt = 0

  function nowMs() {
    return performance.now()
  }

  return {
    getState(): TimerState {
      return state
    },
    start() {
      if (state === 'running') return
      const n = nowMs()
      state = 'running'
      startAt = n
      stopAt = n
    },
    stop() {
      if (state !== 'running') return
      stopAt = nowMs()
      state = 'finished'
    },
    reset() {
      state = 'idle'
      startAt = 0
      stopAt = 0
    },
    elapsedMs(): number {
      if (state === 'idle') return 0
      const n = nowMs()
      return state === 'running' ? n - startAt : stopAt - startAt
    },
    lapStartMs(): number {
      return startAt
    },
  }
}

