import type { InputState } from '../input/input'
import type { CarPhysicsConfig } from './carPhysics'
import { stepCarPhysics } from './carPhysics'
import type { CarState } from './car'

export function createCarController(config: CarPhysicsConfig) {
  return {
    step(car: CarState, input: InputState, dt: number) {
      stepCarPhysics(car, input, dt, config)
    },
  }
}

