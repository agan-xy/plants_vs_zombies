import { BaseClass } from './base'
import { BulletFactory } from './factory'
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
  createCount = 0
  cacheImg: string[] = []
  constructor(plantsAttr: Plant) {
    const { imageKey } = pick(plantsAttr, 'imageKey')
    const animations = mapAniations[imageKey]
    super(Object.assign({}, { speed: 0, role: 'plant', w: 80, h: 80, animations }, omit(plantsAttr, 'imageKey')))
  }

  draw() {
    if (this.imgI < this.images.length - 1) {
      this.imgI += 1
    }
    else {
      this.imgI = 0
      this.createCount++
    }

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
      this.ctx.drawImage(image, x - w / 2, y - h / 2, w, h)
    }
  }

  die() {
    this.status = 'die'
    this.setImage()
  }

  async createAttack() {
    const date = Date.now()
    if (this.createCount - date < -2000) {
      this.createCount = date
      const { ctx, col, row, x, y, damage, speedX, speedY, bulletType } = this
      const bullet = await BulletFactory.peaBullet({ col, row, x, y, damage, speedX, speedY, bulletType, w: 40, h: 40, attack: false, ctx, role: 'bullet', power: 10, isDie: false })
      this.createCount = date
      return bullet
    }
  }

  private async initializeImages() {
    this.images = await Promise.all(this.animations[this.status].map(item => getUrlBase64(item)))
  }

  static async createInstance(plantsAttr: Plant): Promise<Plants> {
    const instance = new Plants(plantsAttr)
    await instance.initializeImages()
    return instance
  }

  async hitTarget(target: Zombies) {
    // console.log(`Bullet hit the target, causing ${this.damage} damage.`)
    // 在这里可以添加更多逻辑，如目标受伤、子弹销毁等
    this.speed = 0
    const isDie = target.reduceHp(this.power)
    target.isDie = !!isDie
    // await this.initializeImages()
  }
}

export class Zombies extends BaseClass {
  isShow = false
  cacheImg: string[] = []
  constructor(zombiesAttr: Zombie) {
    const { imageKey } = pick(zombiesAttr, 'imageKey')
    const animations = mapAniations[imageKey]
    super(Object.assign({}, { speed: 0, role: 'zombie', w: 83, h: 100, animations }, omit(zombiesAttr, 'imageKey', 'isShow')))
  }

  draw() {
    this.moveX()
    if (this.x - this.w / 2 > 800)
      this.isShow = false

    else
      this.isShow = true

    if (this.imgI < this.images.length - 1)
      this.imgI += 1
    else
      this.imgI = 0
    if (!this.isDie)
      this.isShow && this.create()
    else
      this.die()
  }

  async create() {
    this.currentImage = this.images[this.imgI]
    const { currentImage: url, w, h, x, y } = this
    const image = new Image()

    image.src = url
    image.onload = () => {
      this.ctx.drawImage(image, x - w / 2, y - h / 2, w, h)
    }
  }

  die() {
    this.status = 'die'
    this.setImage()
  }

  private async initializeImages() {
    this.images = await Promise.all(this.animations[this.status].map(item => getUrlBase64(item)))
  }

  static async createInstance(plantsAttr: Zombie): Promise<Zombies> {
    const instance = new Zombies(plantsAttr)
    await instance.initializeImages()
    return instance
  }

  async hitTarget(target: Plants) {
    // console.log(`Bullet hit the target, causing ${this.damage} damage.`)
    // 在这里可以添加更多逻辑，如目标受伤、子弹销毁等
    this.speed = 0
    const isDie = target.reduceHp(this.power)
    target.isDie = !!isDie
    // await this.initializeImages()
  }

  // 有错误 只为 animation 对象不报错而添加
  createAttack() {
    // this.status = 'attack'
    // const { ctx, col, row, x, y, damage, speedX, speedY, bulletType } = this
    // return new Bullet({ col, row, x, y, damage, speedX, speedY, bulletType, w: 40, h: 20, attack: false, ctx, role: 'bullet', power: 10, isDie: false })
    // this.speed = 0
  }
}
