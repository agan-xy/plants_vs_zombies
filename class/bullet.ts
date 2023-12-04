import { BaseClass } from './base'
import { mapAniations } from './mappingAninationPaths'
import type { Plants, Zombies } from '.'

export class Bullet extends BaseClass {
  private static ctx: CanvasRenderingContext2D
  constructor(bullet: Bullets) {
    const { bulletType } = pick(bullet, 'bulletType')
    const animations = mapAniations[bulletType]
    super(Object.assign({}, { animations, hp: 0, id: (Math.random() * 10 ** 6).toFixed(6), isDie: false }, bullet))
  }

  draw() {
    this.moveX()
    this.moveY()
    this.create()
  }

  create() {
    this.currentImage = this.images[this.imgI]
    const { currentImage: url, w, h, x, y } = this
    const image = new Image()
    image.src = url
    image.onload = () => {
      this.ctx.drawImage(image, x + w / 2 + 10, y - h / 2, w, h)
    }
  }

  // 方法：触发子弹命中目标
  async hitTarget(target: Zombies | Plants) {
    // console.log(`Bullet hit the target, causing ${this.damage} damage.`)
    // 在这里可以添加更多逻辑，如目标受伤、子弹销毁等
    target.reduceHp(this.power)
    await this.initializeImages()
    this.isDie = true
  }

  private async initializeImages() {
    this.images = await Promise.all(this.animations[this.status].map(item => getUrlBase64(item)))
  }

  static async createInstance(Bullets: Bullets): Promise<Bullet> {
    const instance = new Bullet(Bullets)
    await instance.initializeImages()
    return instance
  }

  createAttack() {}

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
