/**
 * hp:血量
 * speed:移速
 * attack: 攻击
 * x: x坐标点
 * y：y坐标点
 * role: 角色(植物，僵尸)
 * images: 动画数组
 * imgI：当前执行动画的索引
 * destoryImages：销毁动画数组
 * destoryI：当前执行销毁动画的索引
 * check： 碰撞检测
 */
function getRowAndCol(x: number, y: number) {
  const ceil = Math.ceil
  return { row: ceil(x / 100) - 1, col: ceil(y / 100) - 1 }
}
class BaseClass {
  ctx!: CanvasRenderingContext2D
  hp!: number
  speed!: number
  attack!: number
  w!: number
  h!: number
  x!: number
  y!: number
  role!: 'plant' | 'zombie'
  id!: string
  isDie!: boolean
  row!: number
  col!: number
  images!: string[]
  imgI!: number
  destoryImages!: string[]
  destoryI!: number
  currentImage?: string
  animationId?: number
  constructor(baseAttr: BaseAttr) {
    const { row, col } = getRowAndCol(baseAttr.x, baseAttr.y)
    Object.assign(this, baseAttr, { isDie: false, id: Math.random().toFixed(6) * 10 ** 6 }, { x: row * 100 + 50, y: col * 100 + 50, row, col })
    this.draw()
  }

  moveX() {
    this.x += this.speed
  }

  moveY() {
    this.y += this.speed
  }

  draw() {
    if (!this.isDie) {
      if (this.imgI < this.images.length - 1)
        this.imgI += 1
      else
        this.imgI = 0
      this.create()
    }
    else {
      if (this.destoryI < this.destoryImages.length - 1)
        this.destoryI += 1
      else
        this.destoryI = 0
      this.die()
    }
    // this.animationId = requestAnimationFrame(this.draw.bind(this))
  }

  create() {
    this.currentImage = this.images[this.imgI]
    const { currentImage: url, w, h, x, y } = this
    const image = new Image()
    image.src = url
    image.onload = () => {
      this.clearRect()
      this.ctx.drawImage(image, x - w / 2, y - h / 2, w, h)
    }
  }

  die() {
    if (this.destoryImages.length)
      this.currentImage = this.destoryImages[this.destoryI]
    else
      this.clearRect()
  }

  private clearRect() {
    if (this.animationId) {
      // cancelAnimationFrame(this.animationId)
      this.animationId = undefined
    }
    const { x, y, w, h } = this
    this.ctx.clearRect(x - w / 2, y - h / 2, w, h)
  }

  getRect() {
    const { x, y, w, h } = this
    return { x, y, w, h }
  }

  reduceHp(hp: number) {
    if (this.hp <= hp)
      return this.die()
    this.hp -= hp
  }
}

export class Plants extends BaseClass {
  constructor(plantsAttr: BaseAttr) {
    super(Object.assign({}, plantsAttr, { speed: 0, role: 'plant' }))
  }
}

export class Zombie extends BaseClass {
  constructor(zombiesAttr: BaseAttr) {
    super(Object.assign({}, zombiesAttr, { role: 'zombie' }))
  }
}
