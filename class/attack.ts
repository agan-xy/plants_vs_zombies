import type { Plants, Zombie } from '.'

export class Attack {
  private rowEntities: Record<number, (Plants | Zombie)[]> = {}

  addEntity(entity: Plants | Zombie) {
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
