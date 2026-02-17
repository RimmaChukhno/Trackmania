import { clamp } from '../../utils/clamp'

export type FixedStepConfig = {
  stepSeconds: number
  maxStepsPerFrame: number
  maxDeltaSeconds: number
}

export function createFixedStepper(config: FixedStepConfig) {
  let accumulator = 0

  return {
    step(deltaSecondsRaw: number, stepFn: (stepSeconds: number) => void) {
      const deltaSeconds = clamp(deltaSecondsRaw, 0, config.maxDeltaSeconds)
      accumulator += deltaSeconds

      const h = config.stepSeconds
      const maxSteps = config.maxStepsPerFrame

      let steps = 0
      while (accumulator >= h && steps < maxSteps) {
        stepFn(h)
        accumulator -= h
        steps++
      }
    },
    reset() {
      accumulator = 0
    },
  }
}

