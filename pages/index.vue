<script setup lang='ts'>
import { Plants } from '~/class/index'

const canvasRef = ref<HTMLCanvasElement>()
onMounted(() => {
  console.log(canvasRef.value)
})
// ctx: CanvasRenderingContext2D
//   hp: number
//   speed: number
//   w: number
//   h: number
//   attack: number
//   x: number
//   y:number
//   role: 'plant' | 'zombie'
//   images: string[]
//   imgI: number
//   destoryImages: string[]
//   destoryI: number
//   currentImage: string

const handleClick = (e: MouseEvent) => {
  const plan = new Plants({ ctx: canvasRef.value.getContext('2d'), hp: 200, speed: 0, w: 50, x: e.offsetX, y: e.offsetY, h: 50, attack: 0, images: ['~/assets/images/peaShooter/peaShooter.png'], imgI: 0, destoryImages: [], destoryI: 0, currentImage: '' })
  console.log(plan)
}
</script>

<template>
  <canvas ref="canvasRef" class="canvasRef" @click="handleClick">您的浏览器暂不支持canvas</canvas>
  <img :src="url" alt="">
</template>

<style scoped lang="scss">
.canvasRef {
  width: 100%;
}
</style>
