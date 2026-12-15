
import './style.css'
import * as THREE from 'three'

// 1. Create Scene
const scene = new THREE.Scene()

// 2. Create Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.z = 5

// 3. Create Renderer
const renderer = new THREE.WebGLRenderer()

renderer.setSize(window.innerWidth, window.innerHeight)

document.querySelector('#app').appendChild(renderer.domElement)

// 4. Create Geometry
const geometry = new THREE.BoxGeometry(1, 1, 1)

// 5. Create Material
const material = new THREE.MeshBasicMaterial({ 
  color: 0x00ff00 
})

// 6. Create Mesh
const cube = new THREE.Mesh(geometry, material)

// 7. Add Mesh to Scene
scene.add(cube)

// 8. Render Scene
renderer.render(scene, camera)