import type { Bullet } from './bullet'
import type { Plants, Zombies } from '.'

// 控制中心
export class Animation {
  private static ctx: CanvasRenderingContext2D
  private stack: (Plants | Zombies | Bullet)[] = []
  private animationId: number | null = null

  pushToStack(...item: Plants[] | Zombies[] | Bullet[]) {
    this.stack.push(...item)
  }

  popFromStack(): Plants | Zombies | Bullet | undefined {
    return this.stack.pop()
  }

  getStackContents(): (Plants | Zombies | Bullet)[] {
    return this.stack
  }

  run() {
    this.clearRect()
    this.stack.forEach((item) => {
      item.draw()
    })
    this.stop()
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  attack(item: Plants | Zombies) {
    this.pushToStack(item.createAttack())
  }

  clearRect() {
    if (this.stack.length)
      Animation.ctx.clearRect(0, 0, 800, 500)

    return this
  }

  stop() {
    cancelAnimationFrame(this.animationId!)
    this.animationId = null
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
