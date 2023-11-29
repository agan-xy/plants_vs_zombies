import type { Bullet } from './bullet'
import { BaseClass } from './base'
import type { Plants, Zombies } from '.'

// 观察者
export class Attack {
  private rowEntities: Record<number, (Plants | Zombies | Bullet)[]> = {}
  private static instance: Attack | null = null

  private constructor() {}

  static getInstance(): Attack {
    if (!Attack.instance)
      Attack.instance = new Attack()
    return Attack.instance
  }

  addEntity(entity: Plants | Zombies | Bullet) {
    const row = entity.row
    if (!this.rowEntities[row])
      this.rowEntities[row] = []

    this.rowEntities[row].push(entity)
  }

  getRowEntities() {
    return this.rowEntities
  }

  processAttacks() {
    for (const row in this.rowEntities) {
      const entities = this.rowEntities[row]
      const plantsInRow = entities.filter(entity => entity.role === 'plant') as Plants[]
      const bulletInRow = entities.filter(entity => entity.role === 'bullet') as Bullet[]
      const zombiesInRow = entities.filter(entity => entity.role === 'zombie' && entity.col <= 8) as Zombies[]
      if (plantsInRow.length > 0 && zombiesInRow.length > 0) {
        // 触发植物发动子弹攻击的逻辑
        plantsInRow.forEach((plant) => {
          plant.attack = true // 根据实际情况修改攻击状态
        })
      }
      else {
        plantsInRow.forEach((plant) => {
          plant.attack = false // 根据实际情况修改攻击状态
        })
      }
      if ((zombiesInRow.length > 0 && bulletInRow.length) || (zombiesInRow.length > 0 && plantsInRow.length))
        this.detectCollisions(entities)
    }
  }

  detectCollisions(entities: (Plants | Zombies | Bullet)[]) {
    for (let i = 0; i < entities.length; i++) {
      for (let j = i + 1; j < entities.length; j++) {
        const entityA = entities[i]
        const entityB = entities[j]
        // 不同种类
        if (entityA.role !== entityB.role && BaseClass.isColliding(entityA, entityB))
          this.handleCollision(entityA, entityB)
      }
    }
  }

  handleCollision(entityA: Plants | Zombies | Bullet, entityB: Plants | Zombies | Bullet) {
    // 处理碰撞的逻辑，可以根据具体情况来实现
    console.log(`Collision between ${entityA.role} and ${entityB.role}`)
    // 这里可以调用相应的处理函数，比如造成伤害、移除实体等
  }
}
