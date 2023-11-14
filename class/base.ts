function getRowAndCol(x: number, y: number) {
  const ceil = Math.ceil
  return { row: ceil(x / 100) - 1, col: ceil(y / 100) - 1 }
}
export class BaseClass implements BaseAttr {
  ctx!: CanvasRenderingContext2D
  hp!: number
  // 自身移动
  speed = 0
  speedX = 0
  speedY = 0
  attack = false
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
  animationId?: number
  status: keyof AnimationPath = 'idle'
  constructor(baseAttr: BaseAttr) {
    const { row, col } = getRowAndCol(baseAttr.x, baseAttr.y)
    Object.assign(this, baseAttr, { x: row * 100 + 50, y: col * 100 + 50, row, col })
    this.setImage()
  }

  setImage() {
    this.images = this.animations[this.status]
  }

  clearRect() {
    if (this.animationId) {
      // cancelAnimationFrame(this.animationId)
      this.animationId = undefined
    }
    const { x, y, w, h } = this
    this.ctx.clearRect(x - w / 2, y - h / 2, w, h)
  }

  moveX() {
    if (this.role === 'bullet')
      this.x += this.speedX

    else
      this.x += this.speed
  }

  moveY() {
    if (this.role === 'bullet')
      this.y += this.speed

    else
      this.y += this.speed
  }

  getRect() {
    const { x, y, w, h } = this
    return { x, y, w, h }
  }

  reduceHp(hp: number) {
    if (this.hp <= hp)
      return true
    this.hp -= hp
  }
}
