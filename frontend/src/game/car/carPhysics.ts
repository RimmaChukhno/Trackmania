import * as THREE from 'three'
import { clamp } from '../../utils/clamp'
import type { InputState } from '../input/input'
import type { CarState } from './car'

export type CarPhysicsConfig = {
  accel: number
  brake: number
  maxSpeed: number
  maxReverseSpeed: number
  steerRate: number // rad/s
  lateralGrip: number // 1/s
  rollingResistance: number // 1/s
}

export function stepCarPhysics(
  car: CarState,
  input: InputState,
  dt: number,
  config: CarPhysicsConfig,
) {
  // Vecteurs avant/droite en XZ
  const c = Math.cos(car.yaw)
  const s = Math.sin(car.yaw)
  const forward = new THREE.Vector3(c, 0, s)
  const right = new THREE.Vector3(-s, 0, c)

  // Vitesse locale (frame voiture)
  const vF = car.velocity.dot(forward)
  const vR = car.velocity.dot(right)

  let newVF = vF
  let newVR = vR

  // Accélération / freinage
  newVF += input.accelerate * config.accel * dt
  newVF -= input.brake * config.brake * dt
  newVF = clamp(newVF, -config.maxReverseSpeed, config.maxSpeed)

  // Grip latéral + résistance au roulement (damping exponentiel)
  newVR *= Math.exp(-config.lateralGrip * dt)
  newVF *= Math.exp(-config.rollingResistance * dt)

  // Direction (plus efficace quand on roule)
  const speed01 = clamp(Math.abs(newVF) / config.maxSpeed, 0, 1)
  const steerFactor = 0.35 + 0.65 * speed01
  car.yaw += input.steer * config.steerRate * steerFactor * dt

  // Reconstruire vitesse monde
  car.velocity.copy(forward).multiplyScalar(newVF).addScaledVector(right, newVR)
  car.position.addScaledVector(car.velocity, dt)
}

