
import './style.css'
import * as THREE from 'three'

// 1. 创建场景
const scene = new THREE.Scene()

// 2. 创建相机
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.z = 5

// 3. 创建渲染器
const renderer = new THREE.WebGLRenderer()

renderer.setSize(window.innerWidth, window.innerHeight)

document.querySelector('#app').appendChild(renderer.domElement)

// 4. 创建几何体
const geometry = new THREE.BoxGeometry(1, 1, 1)

// 5. 创建材质
const material = new THREE.MeshBasicMaterial({ 
  color: 0x008000 
})

// 6. 创建网格对象
const cube = new THREE.Mesh(geometry, material)

cube.position.set(1, 1, 1)
cube.rotation.x = Math.PI / 4
cube.rotation.y = Math.PI / 4

cube.scale.set(1.5, 1.5, 1.5)

// 7. 将立方体添加到场景中
scene.add(cube)

// 创建时钟，用于计算动画时间差
const timer = new THREE.Timer()
timer.connect(document)

// 8. 创建动画循环
function animate() {
  requestAnimationFrame(animate)

  //更新计时器
  timer.update()

  // 获取两帧之间经过的时间（秒）
  const deltaTime = timer.getDelta()

  // 设置每秒旋转速度（弧度/秒）
  const rotationSpeed = 1

  // 根据时间差更新旋转角度
  cube.rotation.x += rotationSpeed * deltaTime
  cube.rotation.y += rotationSpeed * deltaTime

  //根据相机角度重新渲染场景
  renderer.render(scene, camera)
}

animate()

// 窗口大小调整
window.addEventListener('resize', () => {
  // 更新相机宽高比
  camera.aspect = window.innerWidth / window.innerHeight
  // 更新相机投影矩阵
  camera.updateProjectionMatrix()
  // 更新渲染器宽高
  renderer.setSize(window.innerWidth, window.innerHeight)
})
