import * as THREE from 'three'
import { createRenderer } from './createRenderer'
import { createCamera } from './createCamera'
import { createLighting } from './createLighting'

export function setupScene(mountEl: HTMLDivElement) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x4aa3ff)
  scene.fog = new THREE.Fog(0x4aa3ff, 90, 520)

  const camera = createCamera()
  const renderer = createRenderer(mountEl)

  createLighting(scene)

  const handleResize = () => {
    const { clientWidth: w, clientHeight: h } = mountEl
    camera.aspect = Math.max(1e-6, w / Math.max(1, h))
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }

  window.addEventListener('resize', handleResize)
  handleResize()

  return { scene, camera, renderer }
}
