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
  images!: string[]
  imgI!: number
  destoryImages!: string[]
  destoryI!: number
  currentImage?: string
  animationId?: number
  constructor(baseAttr: BaseAttr) {
    Object.assign(this, baseAttr)
  }

  moveX() {
    this.x += this.speed
  }

  moveY() {
    this.y += this.speed
  }

  draw(createOrDie: boolean) {
    // createOrDie: true 存活 false 死亡
    if (createOrDie) {
      if (this.imgI < this.images.length)
        this.imgI += 1
      else
        this.imgI = 0
      this.create()
    }
    else {
      if (this.destoryI < this.destoryImages.length)
        this.destoryI += 1
      else
        this.destoryI = 0
      this.die()
    }
    this.animationId = requestAnimationFrame(() => this.draw(createOrDie))
  }

  create() {
    this.currentImage = this.images[this.imgI]
  }

  die() {
    if (this.destoryImages.length)
      this.currentImage = this.destoryImages[this.destoryI]
    else
      this.clearRect()
  }

  private clearRect() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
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
