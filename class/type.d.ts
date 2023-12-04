interface Bullets {
  ctx?: CanvasRenderingContext2D
  row: number
  col: number
  x: number
  y: number
  damage: number
  speedX: number
  speedY: number
  images?: string[]
  imgI?: number
  currentImage?: string
  bulletType: string
  w: number
  h: number
  attack: boolean
  role: 'bullet'
  power: number
  isDie: boolean
}
interface BaseAttr extends Bullets {
  hp: number
  role: 'plant' | 'zombie' | 'bullet'
  id: string
  animations: Record<keyof AnimationPath, string[]>
}
interface Plant extends BaseAttr{
  imageKey: string
}

interface Zombie extends BaseAttr{
  imageKey: string
  isShow: boolean
}

interface AnimationPath {
  // 普通
  idle: string[]
  // 攻击
  attack: string[]
  // 受伤
  injuried: string[]
  // 死亡
  die: string[]
}

interface Vector {
  x: number;
  y: number;
}

interface Projection {
  min: number;
  max: number;
}
// export type const Animation
