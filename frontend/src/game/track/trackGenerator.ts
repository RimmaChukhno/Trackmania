import type { Track } from './trackTypes'

export function createDefaultTrack(): Track {
  const width = 12
  const length = 700
  const startZ = 0
  const finishZ = length

  // 11 checkpoints sur la ligne (comme sur la référence)
  const checkpointsZ: number[] = []
  const count = 11
  for (let i = 1; i <= count; i++) {
    checkpointsZ.push(startZ + (i * (finishZ - startZ)) / (count + 1))
  }

  return { width, length, startZ, finishZ, checkpointsZ }
}

