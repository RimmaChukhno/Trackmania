import type { Track } from './trackTypes'

export type CheckpointState = {
  state: 'idle' | 'running' | 'finished'
  nextCheckpointIndex: number // 0..track.checkpointsZ.length
}

export function createCheckpointSystem(track: Track) {
  const state: CheckpointState = {
    state: 'idle',
    nextCheckpointIndex: 0,
  }

  let inCheckpointZone = false
  let inFinishZone = false

  const cpWindowZ = 2.5
  const finishWindowZ = 3.0

  function reset() {
    state.state = 'idle'
    state.nextCheckpointIndex = 0
    inCheckpointZone = false
    inFinishZone = false
  }

  function update(params: {
    x: number
    z: number
  }) {
    const onTrack = Math.abs(params.x) <= track.width / 2 + 0.5 && params.z >= track.startZ - 30 && params.z <= track.finishZ + 30

    if (!onTrack) {
      inCheckpointZone = false
      inFinishZone = false
      return
    }

    state.state = 'running'

    if (state.nextCheckpointIndex < track.checkpointsZ.length) {
      const targetZ = track.checkpointsZ[state.nextCheckpointIndex]
      const inCpNow = Math.abs(params.z - targetZ) <= cpWindowZ
      if (inCpNow && !inCheckpointZone) {
        state.nextCheckpointIndex += 1
      }
      inCheckpointZone = inCpNow
    } else {
      const inFinishNow = Math.abs(params.z - track.finishZ) <= finishWindowZ
      if (inFinishNow && !inFinishZone) {
        state.state = 'finished'
      }
      inFinishZone = inFinishNow
    }
  }

  return { state, reset, update }
}

