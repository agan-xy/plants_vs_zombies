<script setup lang='ts'>
import { Animation } from '~/class/animation'
import { Process } from '~/class/process'
import { PlantFactory, ZombieFactory } from '~/class/factory'

const canvasRef = ref<HTMLCanvasElement>()
const canvasRef2 = ref<HTMLCanvasElement>()
const animation = new Animation()
onMounted(async () => {
  // 设置上下文
  ZombieFactory.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)
  // 设置上下文
  PlantFactory.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)
  const allzombie = await Process.createZombie()

  Process.getInstance().pushToExecutionStack(...allzombie)
  Animation.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)
  animation.pushToStack(...Process.getInstance().getExecutionStack())

  animation.run()
  runZombie()
})
async function createZombie() {
  const allzombie = await Process.createZombie()
  return allzombie
}
function runZombie() {
  let i = 0
  let timer: NodeJS.Timeout | null = null
  timer = setInterval(() => {
    if (i < Process.getInstance().getExecutionStack().length) {
      Process.getInstance().getExecutionStack()[i].speed = -0.5
      i++
    }
    else {
      clearInterval(timer!)
      timer = null
    }
  }, 2000)
}

const handleClick = async (e: MouseEvent) => {
  const plan = await PlantFactory.peaShooter(e)
  animation.pushToStack(plan)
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
~/class/process
