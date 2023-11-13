interface BaseAttr {
  ctx: CanvasRenderingContext2D
  hp: number
  speed: number
  w: number
  h: number
  attack: number
  x: number
  y:number
  role: 'plant' | 'zombie'
  id: string
  isDie: boolean
  row: number
  col: number
  images: string[]
  imgI: number
  destoryImages: string[]
  destoryI: number
  currentImage: string
}
interface Plant extends BaseAttr{
  imageDir: string
}

