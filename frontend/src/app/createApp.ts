import { createHUD } from '../ui/hud'
import { createEngine } from '../game/engine'
import { setupScene } from '../scene/setupScene'

export function createApp(root: HTMLDivElement) {
  root.innerHTML = `
    <div class="app">
      <div id="hud" class="hud"></div>
      <div id="mount" class="mount" aria-label="Jeu"></div>
    </div>
  `

  const hudEl = root.querySelector<HTMLDivElement>('#hud')
  const mountEl = root.querySelector<HTMLDivElement>('#mount')
  if (!hudEl || !mountEl) throw new Error('HUD ou mount introuvable')

  const hud = createHUD(hudEl)
  const { scene, camera, renderer } = setupScene(mountEl)
  const engine = createEngine({ scene, camera, renderer, hud })

  engine.start()

  return { engine }
}
