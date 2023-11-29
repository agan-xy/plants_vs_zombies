import { ZombieFactory, type ZombieFactoryMethods } from './factory'
import type { Zombies } from '.'

export class Process {
  private static instance: Process | null = null
  private executionStack: Zombies[] = []

  private constructor() {
  }

  static getInstance(): Process {
    if (!Process.instance)
      Process.instance = new Process()
    return Process.instance
  }

  pushToExecutionStack(...item: Zombies[]): void {
    this.executionStack.push(...item)
  }

  popFromExecutionStack(): Zombies | undefined {
    return this.executionStack.pop()
  }

  getExecutionStack(): Zombies[] {
    return this.executionStack
  }

  static async createZombie() {
    // 获取关卡信息 僵尸
    const map: Record<ZombieFactoryMethods, number> = {
      commonZombie: 20,
    }
    const result: Zombies[] = []
    async function generateRandomNumbers(count: number, key: ZombieFactoryMethods) {
      const randomNumbers: Zombies[] = []
      for (let i = 0; i < count; i++)
        randomNumbers.push(await ZombieFactory[key]())
      return randomNumbers
    }
    // 使用 Promise.all 等待所有异步操作完成
    await Promise.all(Object.keys(map).map(async (item) => {
      const zombies = await generateRandomNumbers(map[item as ZombieFactoryMethods], item as ZombieFactoryMethods)
      result.push(...zombies)
    }))
    return result
  }
}
