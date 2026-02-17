import { isDrivingKey, type Key } from './keymap'

export type InputState = {
  accelerate: number // 0..1
  brake: number // 0..1
  steer: number // -1..1
  restartPressed: boolean
}

export function createInput() {
  const down = new Set<Key>()
  let restartPressed = false

  const onKeyDown = (e: KeyboardEvent) => {
    if (!isDrivingKey(e.code)) return
    down.add(e.code)
    if (e.code === 'KeyR') restartPressed = true
  }

  const onKeyUp = (e: KeyboardEvent) => {
    if (!isDrivingKey(e.code)) return
    down.delete(e.code)
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  function read(): InputState {
    const accelerate = down.has('ArrowUp') || down.has('KeyW') || down.has('KeyZ') ? 1 : 0
    const brake = down.has('ArrowDown') || down.has('KeyS') ? 1 : 0

    const left = down.has('ArrowLeft') || down.has('KeyA') || down.has('KeyQ') ? 1 : 0
    const right = down.has('ArrowRight') || down.has('KeyD') ? 1 : 0
    const steer = right - left

    const snapshot: InputState = {
      accelerate,
      brake,
      steer,
      restartPressed,
    }
    restartPressed = false
    return snapshot
  }

  function dispose() {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
  }

  return { read, dispose }
}

