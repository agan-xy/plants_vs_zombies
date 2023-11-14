import type { Bullet } from './bullte'
import type { Plants, Zombie } from '.'

export class Animation {
  private stack: (Plants | Zombie | Bullet)[] = []
  private animationId: number | null = null

  pushToStack(item: Plants | Zombie | Bullet) {
    this.stack.push(item)
  }

  popFromStack(): Plants | Zombie | Bullet | undefined {
    return this.stack.pop()
  }

  getStackContents(): (Plants | Zombie | Bullet)[] {
    return this.stack
  }

  run() {
    this.stack.forEach((item) => {
      item.draw()
    })
    this.stop()
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  attack(item: Plants | Zombie) {
    this.pushToStack(item.createAttack())
  }

  stop() {
    cancelAnimationFrame(this.animationId!)
    this.animationId = null
  }
}
