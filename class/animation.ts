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

  // addEntity(entity: Plants | Zombies | Bullet) {
  //   const row = entity.row
  //   if (!this.rowEntities[row])
  //     this.rowEntities[row] = []

  //   this.rowEntities[row].push(entity)
  // }
  // 边距检测 只检测最左边和最右边实例
  processAttacks() {
    // const plantRowEn
    const rowEntities: Record<number, (Plants | Zombies | Bullet)[]> = {}
    // const
    Object.keys(rowEntities).forEach((row) => {
      const entitiesInRow = rowEntities[parseInt(row, 10)]
      if (entitiesInRow.length > 1)
        console.log(`Entities in row ${row} can attack each other.`)
        // 处理攻击逻辑
    })
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
