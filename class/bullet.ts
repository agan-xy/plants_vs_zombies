import { BaseClass } from './base'
import { mapAniations } from './mappingAninationPaths'

export class Bullet extends BaseClass {
  private static ctx: CanvasRenderingContext2D
  constructor(bullet: Bullets) {
    const { bulletType } = pick(bullet, 'bulletType')
    const animations = mapAniations[bulletType]
    super(Object.assign({}, { animations, hp: 0, id: (Math.random() * 10 ** 6).toFixed(6), isDie: false }, bullet))
    console.log(this.ctx, 123123123)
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
    console.log(this.ctx)

    image.onload = () => {
      this.clearRect()
      this.ctx.drawImage(image, x + w / 2 + 10, y - h / 2, w, h)
    }
  }

  clearRect() {
    if (this.animationId) {
      // cancelAnimationFrame(this.animationId)
      this.animationId = undefined
    }
    const { x, y, w, h } = this
    this.ctx.clearRect(x + w / 2, y - h / 2, w, h)
  }

  // 方法：触发子弹命中目标
  hitTarget(target: any) {
    console.log(`Bullet hit the target, causing ${this.damage} damage.`)
    // 在这里可以添加更多逻辑，如目标受伤、子弹销毁等
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
