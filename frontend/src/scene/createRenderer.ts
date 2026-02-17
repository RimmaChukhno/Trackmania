import * as THREE from 'three'

export function createRenderer(mountEl: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  renderer.setSize(mountEl.clientWidth || 1, mountEl.clientHeight || 1, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  mountEl.innerHTML = ''
  mountEl.appendChild(renderer.domElement)

  return renderer
}
