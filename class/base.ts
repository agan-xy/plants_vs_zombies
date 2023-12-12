import { getRowAndCol } from '~/utils'

// 抽象工厂
export abstract class BaseClass implements BaseAttr {
  ctx!: CanvasRenderingContext2D
  hp!: number
  // 自身移动
  speed = 0
  speedX = 0
  speedY = 0
  attack = false
  power = 10
  hide = true
  damage!: number
  bulletSpeed!: number
  bulletType = 'peaBullet'
  w!: number
  h!: number
  x!: number
  y!: number
  role: 'plant' | 'zombie' | 'bullet' = 'plant'
  id = (Math.random() * 10 ** 6).toFixed(6)
  isDie = false
  row!: number
  col!: number
  images: string[] = []
  imgI = 0
  animations: Record<keyof AnimationPath, string[]> = { idle: [], die: [], attack: [], injuried: [] }
  currentImage?: string
  status: keyof AnimationPath = 'idle'
  constructor(baseAttr: BaseAttr) {
    const { row, col } = getRowAndCol(baseAttr.x, baseAttr.y)
    Object.assign(this, baseAttr, { x: col * 100 + 50, y: row * 100 + 50, row, col })
    // this.setImage()
  }

  async setImage() {
    this.images = await Promise.all(this.animations[this.status].map(item => getUrlBase64(item)))
  }

  moveX() {
    if (this.role === 'bullet') {
      this.x += this.speedX
      this.speedX && (this.col = getRowAndCol(this.x, this.y).col)
    }
    else {
      this.x += this.speed
      this.speed && (this.col = getRowAndCol(this.x, this.y).col)
    }
  }

  moveY() {
    if (this.role === 'bullet')
      this.y += this.speed

    else
      this.y += this.speed
  }

  getBaseClass() {
    const { x, y, w, h } = this
    return { x, y, w, h }
  }

  reduceHp(hp: number) {
    if (this.hp <= hp)
      return true

    this.hp -= hp
  }

  hitTarget(target: any) {

  }

  // 分离轴定理
  private getNormals(): Vector[] {
    const halfW = this.w / 2
    const halfH = this.h / 2
    // 计算法线，考虑矩形的实际位置
    const normals: Vector[] = [
      { x: 0, y: 1 }, // 上边的法线
      { x: 1 / Math.sqrt(2), y: 1 / Math.sqrt(2) }, // 右上边的法线
      { x: 1, y: 0 }, // 右边的法线
      { x: 1 / Math.sqrt(2), y: -1 / Math.sqrt(2) }, // 右下边的法线
      { x: 0, y: -1 }, // 下边的法线
      { x: -1 / Math.sqrt(2), y: -1 / Math.sqrt(2) }, // 左下边的法线
      { x: -1, y: 0 }, // 左边的法线
      { x: -1 / Math.sqrt(2), y: 1 / Math.sqrt(2) }, // 左上边的法线
    ]
    // 缩放法线到矩形的实际大小，同时考虑矩形的位置
    return normals.map((normal) => {
      return { x: normal.x * halfW, y: normal.y * halfH }
    })
  }

  // 判断两个矩形是否相交
  static isColliding(rect1: BaseClass, rect2: BaseClass): boolean {
    const normals1 = rect1.getNormals()
    const normals2 = rect2.getNormals()

    // 合并法线
    const allNormals: Vector[] = [...normals1, ...normals2]

    // 判断是否有分离轴，如果有则说明矩形不相交
    for (const normal of allNormals) {
      const proj1 = BaseClass.project(rect1, normal)
      const proj2 = BaseClass.project(rect2, normal)

      if (!BaseClass.overlaps(proj1, proj2))
        return false
    }

    return true
  }

  // 在指定分离轴上投影矩形
  private static project(rect: BaseClass, axis: Vector): Projection {
    const vertices: Vector[] = [
      { x: rect.x - rect.w / 2, y: rect.y - rect.h / 2 },
      { x: rect.x + rect.w / 2, y: rect.y - rect.h / 2 },
      { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 },
      { x: rect.x - rect.w / 2, y: rect.y + rect.h / 2 },
    ]

    let min = Number.MAX_SAFE_INTEGER
    let max = Number.MIN_SAFE_INTEGER

    for (const vertex of vertices) {
      const dotProduct = vertex.x * axis.x + vertex.y * axis.y
      min = Math.min(min, dotProduct)
      max = Math.max(max, dotProduct)
    }

    return { min, max }
  }

  // 判断两个投影是否重叠
  private static overlaps(proj1: Projection, proj2: Projection): boolean {
    return proj1.max >= proj2.min && proj2.max >= proj1.min
  }
}
