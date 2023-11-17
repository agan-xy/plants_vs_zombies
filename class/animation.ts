import type { Bullet } from './bullet'
import type { Plants, Zombies } from '.'

// 控制中心
export class Animation {
  private stack: (Plants | Zombies | Bullet)[] = []
  private animationId: number | null = null

  pushToStack(item: Plants | Zombies | Bullet) {
    this.stack.push(item)
  }

  popFromStack(): Plants | Zombies | Bullet | undefined {
    return this.stack.pop()
  }

  getStackContents(): (Plants | Zombies | Bullet)[] {
    return this.stack
  }

  run() {
    this.stack.forEach((item) => {
      item.draw()
    })
    this.stop()
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  attack(item: Plants | Zombies) {
    this.pushToStack(item.createAttack())
  }

  stop() {
    cancelAnimationFrame(this.animationId!)
    this.animationId = null
  }
}
