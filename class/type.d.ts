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
  images: string[]
  imgI: number
  destoryImages: string[]
  destoryI: number
  currentImage: string
}

