import { Plants, Zombies } from '.'

export class ZombieFactory {
  private static ctx: CanvasRenderingContext2D
  static commonZombie(): Zombies {
    return new Zombies({ ctx: ZombieFactory.ctx, hp: 200, x: Math.ceil(Math.random() * 500) + 800, y: Math.ceil(Math.random() * 500), damage: 10, speedX: 10, bulletType: 'peaBullet', imageKey: 'commonZombie', imgI: 0 } as Zombie)
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}
export class PlantFactory {
  private static ctx: CanvasRenderingContext2D
  static peaShooter(e: MouseEvent): Plants {
    return new Plants({ ctx: PlantFactory.ctx, hp: 200, x: e.offsetX, y: e.offsetY, damage: 10, speedX: 10, bulletType: 'peaBullet', imageKey: 'peaShooter', imgI: 0 } as Plant)
  }

  static setCtx(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
  }
}

export type ZombieFactoryMethods = {
  [K in keyof typeof ZombieFactory]: K extends 'prototype' | 'setCtx' ? never : K;
}[keyof typeof ZombieFactory]
