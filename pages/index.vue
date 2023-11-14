<script setup lang='ts'>
import { Plants } from '~/class/index'
import { Bullet } from '~/class/bullet'
import { Animation } from '~/class/animation'

const canvasRef = ref<HTMLCanvasElement>()
const canvasRef2 = ref<HTMLCanvasElement>()
const animation = new Animation()
onMounted(() => {
  console.log(canvasRef.value)
  animation.run()
  Bullet.setCtx(canvasRef2.value!.getContext('2d') as CanvasRenderingContext2D)
})

const handleClick = (e: MouseEvent) => {
  const plan = new Plants({ ctx: canvasRef.value!.getContext('2d') as CanvasRenderingContext2D, hp: 200, x: e.offsetX, y: e.offsetY, damage: 10, speedX: 10, bulletType: 'peaBullet', imageKey: 'peaShooter', imgI: 0 } as Plant)
  animation.pushToStack(plan)
  animation.attack(plan)
}
</script>

<template>
  <div class="canvasRef">
    <canvas ref="canvasRef" class="canvas1" width="800px" height="500px" @click="handleClick">您的浏览器暂不支持canvas</canvas>
    <canvas ref="canvasRef2" class="canvas2" width="800px" height="500px">您的浏览器暂不支持canvas</canvas>
  </div>
</template>

<style scoped lang="scss">
.canvasRef {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #000;
}
.canvas1 {
  background-color: #fff;
  position: absolute;
  z-index: 1;
}
.canvas2 {
  position: absolute;
  z-index: 0;
}
</style>
