import type { Bullet } from './bullet'
import { BaseClass } from './base'
import type { Plants, Zombies } from '.'

interface AttackEvent {
  source: Plants | Zombies | Bullet
  target: Plants | Zombies
}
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

  clearAttack() {
    this.rowEntities = {}
  }

  processAttacks() {
    const collisions: AttackEvent[] = []
    for (const row in this.rowEntities) {
      const entities = this.rowEntities[row]
      const plantsInRow = entities.filter(entity => entity.role === 'plant') as Plants[]
      const bulletInRow = entities.filter(entity => entity.role === 'bullet') as Bullet[]
      const zombiesInRow = entities.filter(entity => entity.role === 'zombie' && entity.col <= 7) as Zombies[]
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
      if ((zombiesInRow.length > 0 && bulletInRow.length) || (zombiesInRow.length > 0 && plantsInRow.length)) {
        const result = this.detectCollisions(entities)

        if (result)
          collisions.push(...result)
      }
    }
    return collisions
  }

  detectCollisions(entities: (Plants | Zombies | Bullet)[]) {
    const collisions: AttackEvent[] = []

    for (let i = 0; i < entities.length; i++) {
      for (let j = i + 1; j < entities.length; j++) {
        const entityA = entities[i]
        const entityB = entities[j]
        // 不同种类
        if (entityA.role !== entityB.role && BaseClass.isColliding(entityA, entityB)) {
          const result = this.handleCollision(entityA, entityB)
          if (result)
            collisions.push(result)
        }
      }
    }

    return collisions
  }

  handleCollision(entityA: Plants | Zombies | Bullet, entityB: Plants | Zombies | Bullet): AttackEvent | undefined {
    // 处理碰撞的逻辑，可以根据具体情况来实现
    // console.log(`Collision between ${entityA.role} and ${entityB.role}`)
    // 这里可以调用相应的处理函数，比如造成伤害、移除实体等
    // 子弹碰撞僵尸
    if (entityA.role === 'bullet' && entityB.role === 'zombie') {
      entityA.attack = true
      entityA.status = 'attack'
      entityA.speedX = 0
      return { source: entityA, target: entityB as Zombies }
    }
    else if (entityB.role === 'bullet' && entityA.role === 'zombie') {
      entityB.attack = true
      entityB.status = 'attack'
      entityB.speedX = 0
      return { source: entityB, target: entityA as Zombies }
    }
    // 僵尸碰到植物
    // else if (entityA.role === 'zombie' && entityB.role === 'plant') {
    //   entityA.speed = 0
    //   entityA.attack = true
    //   return { source: entityA, target: entityB }
    // }
    // else if (entityB.role === 'plant' && entityA.role === 'zombie') {
    //   entityB.attack = true
    //   entityB.speed = 0
    //   return { source: entityB, target: entityA }
    // }
  }
}
