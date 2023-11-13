<script setup lang='ts'>
import { Plants } from '~/class/index'
import { Animation } from '~/class/animation'

const canvasRef = ref<HTMLCanvasElement>()
const animation = new Animation()
onMounted(() => {
  console.log(canvasRef.value)
  animation.run()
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
  const plan = new Plants({ ctx: canvasRef.value!.getContext('2d'), hp: 200, speed: 0, w: 80, x: e.offsetX, y: e.offsetY, h: 80, attack: 0, images: ['/plants/peaShooter/idle_00.png', '/plants/peaShooter/idle_01.png', '/plants/peaShooter/idle_02.png', '/plants/peaShooter/idle_03.png', '/plants/peaShooter/idle_04.png', '/plants/peaShooter/idle_05.png', '/plants/peaShooter/idle_06.png', '/plants/peaShooter/idle_07.png'], imgI: 0, destoryImages: [], destoryI: 0, currentImage: '' })
  animation.pushToStack(plan)
}
</script>

<template>
  <div class="canvasRef">
    <canvas ref="canvasRef" style="background-color: #fff;" width="800px" height="500px" @click="handleClick">您的浏览器暂不支持canvas</canvas>
  </div>
</template>

<style scoped lang="scss">
.canvasRef {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #000;
}
</style>
