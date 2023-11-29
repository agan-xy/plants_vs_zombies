import type { Bullet } from './bullet'
import { Attack } from './attack'
import type { Plants, Zombies } from '.'

// 控制中心
export class Animation {
  private static ctx: CanvasRenderingContext2D
  private stack: (Plants | Zombies | Bullet)[] = []
  private animationId: number | null = null
  private clearId: NodeJS.Timeout | null = null

  async pushToStack(...item: Plants[] | Zombies[] | Bullet[]) {
    this.stack.push(...item)
    item.forEach((instance) => {
      Attack.getInstance().addEntity(instance)
    })
  }

  popFromStack(): Plants | Zombies | Bullet | undefined {
    return this.stack.pop()
  }

  getStackContents(): (Plants | Zombies | Bullet)[] {
    return this.stack
  }

  run() {
    this.clearRect()
    // 攻击检测
    Attack.getInstance().processAttacks()
    this.stack.forEach((item) => {
      item.draw()
      item.attack && this.attack(item as Plants | Zombies)
    })
    // this.stop()
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  async attack(item: Plants | Zombies) {
    const bullet = await item.createAttack()
    bullet && this.pushToStack(bullet)
  }

  clearRect() {
    if (this.stack.length) {
      this.clearTime()
      this.clearId = setTimeout(() => {
        Animation.ctx.clearRect(0, 0, 800, 500)
      }, 0)
    }
    return this
  }

  clearTime() {
    if (this.clearId) {
      clearTimeout(this.clearId)
      this.animationId = null
    }
  }

  stop() {
    this.clearTime()
    cancelAnimationFrame(this.animationId!)
    this.animationId = null
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
