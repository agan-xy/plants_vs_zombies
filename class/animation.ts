import type { Plants, Zombie } from '.'

export class Animation {
  private stack: (Plants | Zombie)[] = []
  private animationId: number | null = null

  pushToStack(item: Plants | Zombie) {
    this.stack.push(item)
  }

  popFromStack(): Plants | Zombie | undefined {
    return this.stack.pop()
  }

  getStackContents(): (Plants | Zombie)[] {
    return this.stack
  }

  run() {
    this.stack.forEach((item) => {
      item.draw()
    })
    this.animationId = requestAnimationFrame(this.run.bind(this))
  }

  stop() {
    cancelAnimationFrame(this.animationId!)
    this.animationId = null
  }
}
