import * as THREE from 'three'
import type { Track } from './trackTypes'

export function createTrackObjects(track: Track) {
  const group = new THREE.Group()

  // Terrain (herbe)
  const groundGeo = new THREE.PlaneGeometry(1200, 1200, 1, 1)
  groundGeo.rotateX(-Math.PI / 2)
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x2f8a3a, roughness: 0.95, metalness: 0 })
  const ground = new THREE.Mesh(groundGeo, groundMat)
  ground.position.y = -0.05
  ground.receiveShadow = true
  group.add(ground)

  // Ciel “flat” type Trackmania
  // (le background est défini dans setupScene, mais on garde un horizon clair via fog)

  // Route (piste droite)
  const roadGeo = new THREE.PlaneGeometry(track.width, track.length, 1, 1)
  roadGeo.rotateX(-Math.PI / 2)
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x1f2635, roughness: 0.65, metalness: 0.05 })
  const road = new THREE.Mesh(roadGeo, roadMat)
  road.position.set(0, 0, track.length / 2)
  road.receiveShadow = true
  group.add(road)

  // Ligne centrale jaune
  const lineGeo = new THREE.PlaneGeometry(0.12, track.length, 1, 1)
  lineGeo.rotateX(-Math.PI / 2)
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xffd54a, roughness: 0.5, metalness: 0 })
  const centerLine = new THREE.Mesh(lineGeo, lineMat)
  centerLine.position.set(0, 0.01, track.length / 2)
  group.add(centerLine)

  // Ligne de départ / arrivée
  const stripeGeo = new THREE.PlaneGeometry(track.width + 1.2, 0.6, 1, 1)
  stripeGeo.rotateX(-Math.PI / 2)
  const startMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0 })
  const startLine = new THREE.Mesh(stripeGeo, startMat)
  startLine.position.set(0, 0.02, track.startZ)
  group.add(startLine)

  const finishMat = new THREE.MeshStandardMaterial({ color: 0xe7e9ff, roughness: 0.35, metalness: 0 })
  const finishLine = new THREE.Mesh(stripeGeo, finishMat)
  finishLine.position.set(0, 0.02, track.finishZ)
  group.add(finishLine)

  // “Pneus” sur les côtés (instanced)
  const tireGeo = new THREE.TorusGeometry(0.42, 0.14, 10, 18)
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9, metalness: 0.05 })
  const step = 4
  const count = Math.floor(track.length / step) + 2
  const total = count * 2
  const tires = new THREE.InstancedMesh(tireGeo, tireMat, total)
  tires.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))
  const s = new THREE.Vector3(1, 1, 1)
  let idx = 0
  const xEdge = track.width / 2 + 0.7
  for (let i = 0; i < count; i++) {
    const z = i * step
    for (const side of [-1, 1] as const) {
      m.compose(new THREE.Vector3(side * xEdge, 0.45, z), q, s)
      tires.setMatrixAt(idx++, m)
    }
  }
  group.add(tires)

  // Portiques de checkpoints (très simples)
  const gateGroup = new THREE.Group()
  const postGeo = new THREE.BoxGeometry(0.25, 2.2, 0.25)
  const barGeo = new THREE.BoxGeometry(track.width + 1.5, 0.25, 0.25)
  const gateMat = new THREE.MeshStandardMaterial({ color: 0x6ea8ff, roughness: 0.35, metalness: 0.15, opacity: 0.8, transparent: true })

  for (const z of track.checkpointsZ) {
    const left = new THREE.Mesh(postGeo, gateMat)
    left.position.set(-(track.width / 2 + 0.2), 1.1, z)
    const right = new THREE.Mesh(postGeo, gateMat)
    right.position.set(track.width / 2 + 0.2, 1.1, z)
    const top = new THREE.Mesh(barGeo, gateMat)
    top.position.set(0, 2.2, z)
    gateGroup.add(left, right, top)
  }
  group.add(gateGroup)

  return { group, road, ground, startLine, finishLine, centerLine, tires, gateGroup }
}

