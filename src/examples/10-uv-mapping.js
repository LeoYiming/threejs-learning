
import * as THREE from 'three'

// 创建场景
const scene = new THREE.Scene()

// 创建相机
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.set(0, 0, 5)
camera.lookAt(0, 0, 0)

// 创建渲染器
const renderer = new THREE.WebGLRenderer()

//开启阴影计算
renderer.shadowMap.enabled = true

//设置 PCF 阴影过滤
renderer.shadowMap.type = THREE.PCFShadowMap

renderer.setSize(window.innerWidth, window.innerHeight)

document.querySelector('#app').appendChild(renderer.domElement)


// 创建自定义缓冲几何体
const geometry = new THREE.BufferGeometry()

// 定义四个顶点的坐标
const positions = new Float32Array([
  -1,  1, 0,  // 顶点 0
  -1, -1, 0,  // 顶点 1
   1, -1, 0,  // 顶点 2
   1,  1, 0   // 顶点 3
])

// 定义两个三角形的顶点索引
const indices = [
  0, 1, 2,
  0, 2, 3
]

// 设置顶点位置属性
geometry.setAttribute(
  'position',
  new THREE.BufferAttribute(positions, 3)
)

// 设置顶点索引
geometry.setIndex(indices)

// 定义纹理坐标
const uvs = new Float32Array([
  0, 0,  // 顶点 0: 左上角
  0, 2,  // 顶点 1: 左下角
  2, 2,  // 顶点 2: 右下角
  2, 0   // 顶点 3: 右上角
])

// 设置 UV 属性
geometry.setAttribute(
  'uv',
  new THREE.BufferAttribute(uvs, 2)
)

// 计算顶点法线
geometry.computeVertexNormals()

//创建纹理加载器
const textureLoader = new THREE.TextureLoader()

//加载纹理图片
const texture = textureLoader.load(
  `${import.meta.env.BASE_URL}textures/test.jpg`
)

// 设置水平方向的纹理重复方式
texture.wrapS = THREE.RepeatWrapping

// 设置垂直方向的纹理重复方式
texture.wrapT = THREE.RepeatWrapping

//设置纹理的色彩空间
texture.colorSpace = THREE.SRGBColorSpace

// 创建带有纹理的材质
const material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  map: texture,
  roughness: 0.5,
  metalness: 0.1,
  side: THREE.DoubleSide
})

// 创建网格对象
const mesh = new THREE.Mesh(geometry, material)

//允许立方体投射阴影
mesh.castShadow = true

mesh.position.set(0, 0, 0)
mesh.rotation.x = Math.PI
mesh.rotation.y = Math.PI

mesh.scale.set(1, 1, 1)

// 将立方体添加到场景中
scene.add(mesh)


// 创建环境光
const light = new THREE.AmbientLight(0xffffff, 1)
scene.add(light)

//创建方向光
const directionalLight = new THREE.DirectionalLight(0xffffff, 2)
directionalLight.position.set(5, 5, 5)

//允许方向光投射阴影
directionalLight.castShadow = true

//设置阴影贴图分辨率
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 1024

//设置阴影相机范围
directionalLight.shadow.camera.left = -5
directionalLight.shadow.camera.right = 5
directionalLight.shadow.camera.top = 5
directionalLight.shadow.camera.bottom = -5

//调整阴影偏移
directionalLight.shadow.bias = -0.0001

scene.add(directionalLight)


// 创建地面几何体
const groundGeometry = new THREE.PlaneGeometry(10, 10)

// 创建地面材质
const groundMaterial = new THREE.MeshStandardMaterial({
  color: 0x808080,
  roughness: 0.8,
  metalness: 0,
})

// 创建地面网格对象
const ground = new THREE.Mesh(
  groundGeometry,
  groundMaterial
)

//将地面旋转为水平面
ground.rotation.x = -Math.PI / 2

//设置地面高度
ground.position.y = -1.5

//允许地面接收阴影
ground.receiveShadow = true

//将地面添加到场景中
scene.add(ground)

// 创建时钟，用于计算动画时间差
const timer = new THREE.Timer()
timer.connect(document)

// 创建动画循环
function animate() {
  requestAnimationFrame(animate)

  //更新计时器
  timer.update()

  // 获取两帧之间经过的时间（秒）
  const deltaTime = timer.getDelta()

  // 设置每秒旋转速度 
  const rotationSpeed = 1

  // 根据时间差更新旋转角度
  //mesh.rotation.x += rotationSpeed * deltaTime
  mesh.rotation.y += rotationSpeed * deltaTime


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
