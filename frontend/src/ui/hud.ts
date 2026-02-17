import { formatTimeMs } from '../utils/formatTime'

export type HUDModel = {
  state: 'idle' | 'running' | 'finished'
  timeMs: number
  bestMs: number | null
  checkpointsText: string
  speedText: string
  altitudeText: string
  countdownText: string
  nextCheckpointText: string
}

export function createHUD(el: HTMLDivElement) {
  el.classList.add('hud')

  el.innerHTML = `
    <div class="hud-left hud-panel">
      <div class="hud-label">VITESSE</div>
      <div class="hud-big" id="hudSpeed">0 km/h</div>
      <div class="hud-spacer"></div>
      <div class="hud-label">ALTITUDE</div>
      <div class="hud-mid" id="hudAlt">0.0 m</div>
    </div>

    <div class="hud-top hud-panel">
      <div class="hud-label">TEMPS</div>
      <div class="hud-big hud-accent" id="hudTime">00:00.000</div>
      <div class="hud-row hud-muted">
        <div>Meilleur</div>
        <div id="hudBest">—</div>
      </div>
    </div>

    <div class="hud-right hud-panel">
      <div class="hud-label">CHECKPOINT</div>
      <div class="hud-big" id="hudCP">0/0</div>
      <div class="hud-spacer"></div>
      <div class="hud-label">NITRO</div>
      <div class="hud-mid hud-muted">—</div>
    </div>

    <div class="hud-controls hud-panel hud-muted">
      <div class="hud-label">CONTRÔLES</div>
      <div>
        <span class="kbd">Z</span>/<span class="kbd">↑</span> accélérer<br/>
        <span class="kbd">S</span>/<span class="kbd">↓</span> freiner<br/>
        <span class="kbd">Q</span>/<span class="kbd">←</span> gauche<br/>
        <span class="kbd">D</span>/<span class="kbd">→</span> droite<br/>
        <span class="kbd">R</span> restart
      </div>
    </div>

    <div class="hud-next hud-muted" id="hudNext">—</div>

    <div class="hud-countdown" id="hudCountdown"></div>
  `

  const timeEl = el.querySelector<HTMLDivElement>('#hudTime')!
  const bestEl = el.querySelector<HTMLDivElement>('#hudBest')!
  const cpEl = el.querySelector<HTMLDivElement>('#hudCP')!
  const speedEl = el.querySelector<HTMLDivElement>('#hudSpeed')!
  const altEl = el.querySelector<HTMLDivElement>('#hudAlt')!
  const countdownEl = el.querySelector<HTMLDivElement>('#hudCountdown')!
  const nextEl = el.querySelector<HTMLDivElement>('#hudNext')!

  const model: HUDModel = {
    state: 'idle',
    timeMs: 0,
    bestMs: null,
    checkpointsText: '0/0',
    speedText: '0 km/h',
    altitudeText: '0.0 m',
    countdownText: '',
    nextCheckpointText: '',
  }

  function render() {
    timeEl.textContent = formatTimeMs(model.timeMs)
    bestEl.textContent = model.bestMs == null ? '—' : formatTimeMs(model.bestMs)
    cpEl.textContent = model.checkpointsText
    speedEl.textContent = model.speedText
    altEl.textContent = model.altitudeText
    nextEl.textContent = model.nextCheckpointText

    countdownEl.textContent = model.countdownText
    countdownEl.style.opacity = model.countdownText ? '1' : '0'
  }

  render()

  return {
    model,
    render,
  }
}
