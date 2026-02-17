import * as THREE from 'three'

export function createCamera() {
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 500)
  camera.position.set(0, 10, 18)
  return camera
}
