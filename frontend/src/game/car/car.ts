import * as THREE from 'three'

export type CarState = {
  position: THREE.Vector3
  velocity: THREE.Vector3
  yaw: number
}

export type CarConfig = {
  halfExtents: THREE.Vector3
  collisionRadius: number
}

export function createCarMesh(config: CarConfig) {
  const geometry = new THREE.BoxGeometry(
    config.halfExtents.x * 2,
    config.halfExtents.y * 2,
    config.halfExtents.z * 2,
  )
  const material = new THREE.MeshStandardMaterial({ color: 0x4be3a8, metalness: 0.15, roughness: 0.35 })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow = false
  mesh.receiveShadow = true
  return mesh
}

export function createCar(config: CarConfig) {
  const mesh = createCarMesh(config)

  const state: CarState = {
    position: new THREE.Vector3(),
    velocity: new THREE.Vector3(),
    yaw: 0,
  }

  function syncMesh() {
    mesh.position.copy(state.position)
    mesh.rotation.set(0, state.yaw, 0)
  }

  return { config, state, mesh, syncMesh }
}

