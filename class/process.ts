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

  static createZombie() {
    // 获取关卡信息 僵尸
    const map: Record<ZombieFactoryMethods, number> = {
      commonZombie: 20,
    }
    let result: Zombies[] = []
    function generateRandomNumbers(count: number, key: ZombieFactoryMethods): Zombies[] {
      const randomNumbers: Zombies[] = []

      for (let i = 0; i < count; i++)
        randomNumbers.push(ZombieFactory[key]())
      return randomNumbers
    }
    Object.keys(map).forEach((item) => {
      result = generateRandomNumbers(map[item as ZombieFactoryMethods], item as ZombieFactoryMethods)
    })
    return result
  }
}
