import * as THREE from 'three'

export function createLighting(scene: THREE.Scene) {
  const ambient = new THREE.AmbientLight(0xffffff, 0.35)
  scene.add(ambient)

  const dir = new THREE.DirectionalLight(0xffffff, 1.1)
  dir.position.set(20, 30, 10)
  scene.add(dir)
}
