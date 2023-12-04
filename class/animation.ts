import type { Bullet } from './bullet'
import { Attack } from './attack'
import type { Plants, Zombies } from '.'

// 控制中心
export class Animation {
  private static ctx: CanvasRenderingContext2D
  private stack: (Plants | Zombies | Bullet)[] = []
  private animationId: number | null = null
  private clearId: NodeJS.Timeout | null = null
  private clearStack: string[] = []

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
    this.stack.forEach(async (item) => {
      await item.draw()
      item.attack && this.attack(item)
      if (item.isDie || (item.role !== 'zombie' && item.row > 7))
        this.clearStack.push(item.id)
    })
    // 攻击检测
    const sourceTaget = Attack.getInstance().processAttacks()

    if (sourceTaget.length) {
      sourceTaget.forEach((item) => {
        const { source, target } = item
        source && target && this.hitTarget(source, target)
      })
    }
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  async attack(item: Plants | Zombies | Bullet) {
    const bullet = await item.createAttack()
    bullet && this.pushToStack(bullet)
  }

  hitTarget(source: Bullet | Zombies | Plants, target: Zombies | Plants) {
    source.hitTarget(target)
  }

  clearRect() {
    if (this.stack.length) {
      this.clearTime()
      this.clearId = setTimeout(() => {
        Animation.ctx.clearRect(0, 0, 800, 500)
        if (this.clearStack.length) {
          this.stack = this.stack.filter((item) => {
            return !this.clearStack.includes(item.id)
          })
        }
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
