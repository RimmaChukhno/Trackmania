import * as THREE from 'three'
import type { Track } from '../track/trackTypes'

export function resolveStraightCollision(params: {
  position: THREE.Vector3
  velocity: THREE.Vector3
  track: Track
  radius: number
  wallBounciness: number // 0..1
}) {
  const { position, velocity, track, radius } = params

  // Limites latérales (X) de la route
  const half = track.width / 2
  const minX = -half + radius
  const maxX = half - radius

  if (position.x < minX) {
    position.x = minX
    if (velocity.x < 0) velocity.x = -velocity.x * (1 - params.wallBounciness)
    velocity.multiplyScalar(0.99)
  } else if (position.x > maxX) {
    position.x = maxX
    if (velocity.x > 0) velocity.x = -velocity.x * (1 - params.wallBounciness)
    velocity.multiplyScalar(0.99)
  }

  // Garde-fou pour éviter de partir trop loin derrière le départ
  const minZ = track.startZ - 40
  if (position.z < minZ) {
    position.z = minZ
    if (velocity.z < 0) velocity.z = -velocity.z * 0.1
  }
}

