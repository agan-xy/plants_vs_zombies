import { BaseClass } from './base'
import { Bullet } from './bullet'
import { mapAniations } from './mappingAninationPaths'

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

// 订阅者
export class Plants extends BaseClass {
  constructor(plantsAttr: Plant) {
    const { imageKey } = pick(plantsAttr, 'imageKey')
    const animations = mapAniations[imageKey]
    super(Object.assign({}, { speed: 0, role: 'plant', w: 80, h: 80, animations }, omit(plantsAttr, 'imageKey')))
  }

  draw() {
    if (this.imgI < this.images.length - 1)
      this.imgI += 1
    else
      this.imgI = 0
    if (!this.isDie)
      this.create()
    else
      this.die()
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
    this.status = 'die'
    this.setImage()
    // 执行死亡动画
    this.clearRect()
  }

  createAttack() {
    this.status = 'attack'
    const { ctx, col, row, x, y, damage, speedX, speedY, bulletType } = this
    return new Bullet({ col, row, x, y, damage, speedX, speedY, bulletType, w: 40, h: 40, attack: false, ctx, role: 'bullet' })
  }
}

export class Zombies extends BaseClass {
  constructor(zombiesAttr: Zombie) {
    const { imageKey } = pick(zombiesAttr, 'imageKey')
    const animations = mapAniations[imageKey]
    super(Object.assign({}, { speed: -10, role: 'zombie', w: 83, h: 130, animations }, omit(zombiesAttr, 'imageKey')))
  }

  draw() {
    if (this.imgI < this.images.length - 1)
      this.imgI += 1
    else
      this.imgI = 0
    if (!this.isDie)
      this.create()
    else
      this.die()
  }

  create() {
    this.moveX()
    this.currentImage = this.images[this.imgI]
    const { currentImage: url, w, h, x, y } = this
    const image = new Image()
    image.src = url
    image.onload = () => {
      this.clearRect()
      this.ctx.drawImage(image, x - w / 2, y - h / 4 * 3, w, h)
    }
  }

  die() {
    this.status = 'die'
    this.setImage()
    // 执行死亡动画
    this.clearRect()
  }

  clearRect() {
    const { x, y, w, h } = this
    this.ctx.clearRect(x - w / 2 + 20, y - h / 4 * 3, w + 20, h)
  }

  // 有错误 只为 animation 对象不报错而添加
  createAttack() {
    this.status = 'attack'
    const { ctx, col, row, x, y, damage, speedX, speedY, bulletType } = this
    return new Bullet({ col, row, x, y, damage, speedX, speedY, bulletType, w: 40, h: 20, attack: false, ctx, role: 'bullet' })
  }
}
