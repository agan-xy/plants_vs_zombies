/*
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2023-11-19 18:01:07
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @LastEditTime: 2023-12-08 17:28:24
 * @FilePath: /plants_vs_zombies/class/animation.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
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
            const isNextStack = !this.clearStack.includes(item.id)
            // if (isNextStack)
            // Attack.getInstance().addEntity(item)

            return isNextStack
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
