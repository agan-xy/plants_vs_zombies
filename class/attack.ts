import type { Bullet } from './bullet'
import type { Plants, Zombies } from '.'

// 观察者
export class Attack {
  private rowEntities: Record<number, (Plants | Zombies | Bullet)[]> = {}

  addEntity(entity: Plants | Zombies | Bullet) {
    const row = entity.row
    if (!this.rowEntities[row])
      this.rowEntities[row] = []

    this.rowEntities[row].push(entity)
  }

  processAttacks() {
    Object.keys(this.rowEntities).forEach((row) => {
      const entitiesInRow = this.rowEntities[parseInt(row, 10)]
      if (entitiesInRow.length > 1)
        console.log(`Entities in row ${row} can attack each other.`)
        // 处理攻击逻辑
    })
  }
}
