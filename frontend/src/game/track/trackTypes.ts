export type Track = {
  // Route centrée sur X=0, direction principale +Z
  width: number
  length: number
  startZ: number
  finishZ: number
  checkpointsZ: number[] // positions Z des checkpoints, dans l'ordre
}

