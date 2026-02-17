import * as THREE from 'three'
import { createHUD } from '../ui/hud'
import { createFixedStepper } from './physics/fixedTimestep'
import { createInput } from './input/input'
import { createRunTimer } from './time'
import { createCar } from './car/car'
import { createCarController } from './car/carController'
import { createDefaultTrack } from './track/trackGenerator'
import { createTrackObjects } from './track/trackMesh'
import { createCheckpointSystem } from './track/checkpoints'
import { resolveStraightCollision } from './physics/collision'
import { loadBestMs, saveBestMs } from '../utils/storage'
import { clamp } from '../utils/clamp'

type HUD = ReturnType<typeof createHUD>

export function createEngine(params: {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  hud: HUD
}) {
  const { scene, camera, renderer, hud } = params

  // Track
  const track = createDefaultTrack()
  const trackObjects = createTrackObjects(track)
  scene.add(trackObjects.group)

  // Car
  const car = createCar({
    halfExtents: new THREE.Vector3(0.7, 0.35, 1.2),
    collisionRadius: 0.85,
  })
  scene.add(car.mesh)

  const carController = createCarController({
    accel: 28,
    brake: 40,
    maxSpeed: 28,
    maxReverseSpeed: 10,
    steerRate: 2.5,
    lateralGrip: 10,
    rollingResistance: 0.65,
  })

  // Input + time
  const input = createInput()
  const timer = createRunTimer()
  const checkpoints = createCheckpointSystem(track)

  let bestMs = loadBestMs()

  const fixed = createFixedStepper({
    stepSeconds: 1 / 120,
    maxStepsPerFrame: 8,
    maxDeltaSeconds: 1 / 20,
  })

  // Camera chase
  const cameraOffsetBack = 7.5
  const cameraOffsetUp = 3.2
  const cameraLookUp = 1.2
  const cameraSmooth = 10

  // Départ : countdown 3..2..1..GO
  const countdownSeconds = 3
  let countdownStartMs = performance.now()
  let racePhase: 'countdown' | 'running' | 'finished' = 'countdown'

  // Loop state
  let running = false
  let lastNow = performance.now()

  // Cache de vecteurs (évite allocations)
  const tmpForward = new THREE.Vector3()
  const tmpDesiredCam = new THREE.Vector3()

  function setSpawn() {
    car.state.position.set(0, car.config.halfExtents.y, track.startZ - 18)
    car.state.velocity.set(0, 0, 0)
    // Dans notre convention, yaw=PI/2 => forward en +Z
    car.state.yaw = Math.PI / 2
    car.syncMesh()

    timer.reset()
    checkpoints.reset()
    fixed.reset()

    racePhase = 'countdown'
    countdownStartMs = performance.now()
  }

  setSpawn()

  function updateHUD() {
    hud.model.state = timer.getState()
    hud.model.timeMs = timer.elapsedMs()
    hud.model.bestMs = bestMs
    hud.model.checkpointsText = `${Math.min(checkpoints.state.nextCheckpointIndex, track.checkpointsZ.length)}/${track.checkpointsZ.length}`
    hud.model.speedText = `${Math.round(car.state.velocity.length() * 3.6)} km/h`
    hud.model.altitudeText = `${car.state.position.y.toFixed(1)} m`

    const nextIdx = checkpoints.state.nextCheckpointIndex
    if (timer.getState() === 'running' && nextIdx < track.checkpointsZ.length) {
      const dz = Math.max(0, track.checkpointsZ[nextIdx] - car.state.position.z)
      hud.model.nextCheckpointText = `Prochain checkpoint à ${Math.round(dz)} m`
    } else if (timer.getState() === 'running') {
      const dz = Math.max(0, track.finishZ - car.state.position.z)
      hud.model.nextCheckpointText = `Arrivée à ${Math.round(dz)} m`
    } else if (timer.getState() === 'finished') {
      hud.model.nextCheckpointText = `Terminé — appuie sur R pour recommencer`
    } else {
      hud.model.nextCheckpointText = `Départ dans ${countdownSeconds}…`
    }

    // Countdown visuel
    if (racePhase === 'countdown') {
      const t = (performance.now() - countdownStartMs) / 1000
      const remaining = Math.ceil(countdownSeconds - t)
      hud.model.countdownText = remaining > 0 ? String(remaining) : 'GO'
    } else {
      hud.model.countdownText = ''
    }

    hud.render()
  }

  function stepPhysics(h: number) {
    const inp = input.read()
    if (inp.restartPressed) restart()

    // Countdown -> lancement du timer à GO
    if (racePhase === 'countdown') {
      const t = (performance.now() - countdownStartMs) / 1000
      if (t >= countdownSeconds + 0.25) {
        racePhase = 'running'
        timer.start()
      } else {
        // On garde la voiture immobile pendant le countdown
        car.state.velocity.set(0, 0, 0)
        car.state.position.y = car.config.halfExtents.y
        car.syncMesh()
        return
      }
    }

    if (racePhase === 'running') {
      checkpoints.update({ x: car.state.position.x, z: car.state.position.z })
      carController.step(car.state, inp, h)
    }

    car.state.position.y = car.config.halfExtents.y
    car.state.velocity.y = 0

    resolveStraightCollision({
      position: car.state.position,
      velocity: car.state.velocity,
      track,
      radius: car.config.collisionRadius,
      wallBounciness: 0.05,
    })

    // Stop timer if finished
    if (timer.getState() === 'running' && checkpoints.state.state === 'finished') {
      timer.stop()
      racePhase = 'finished'
      const lap = timer.elapsedMs()
      if (bestMs == null || lap < bestMs) {
        bestMs = lap
        saveBestMs(bestMs)
      }
    }

    // Sync mesh
    car.syncMesh()

    // Camera smoothing
    tmpForward.set(Math.cos(car.state.yaw), 0, Math.sin(car.state.yaw))
    tmpDesiredCam.copy(car.state.position).addScaledVector(tmpForward, -cameraOffsetBack)
    tmpDesiredCam.y += cameraOffsetUp

    const alpha = 1 - Math.exp(-cameraSmooth * h)
    camera.position.lerp(tmpDesiredCam, alpha)
    camera.lookAt(
      car.state.position.x,
      car.state.position.y + cameraLookUp,
      car.state.position.z,
    )

    // Petit effet de vitesse (FOV)
    const speed = car.state.velocity.length()
    camera.fov = clamp(60 + (speed / 28) * 10, 60, 72)
    camera.updateProjectionMatrix()
  }

  function frame(now: number) {
    if (!running) return

    const dt = (now - lastNow) / 1000
    lastNow = now

    fixed.step(dt, stepPhysics)
    updateHUD()
    renderer.render(scene, camera)

    requestAnimationFrame(frame)
  }

  function start() {
    if (running) return
    running = true
    lastNow = performance.now()
    requestAnimationFrame(frame)
  }

  function stop() {
    running = false
  }

  function restart() {
    setSpawn()
    updateHUD()
  }

  function dispose() {
    stop()
    input.dispose()
  }

  return { start, stop, restart, dispose }
}

