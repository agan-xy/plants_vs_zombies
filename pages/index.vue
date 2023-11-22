<script setup lang='ts'>
// import { Plants, Zombies } from '~/class/index'
// import { Bullet } from '~/class/bullet'
import { Animation } from '~/class/animation'
import { Process } from '~/class/process'
import { PlantFactory, ZombieFactory } from '~/class/factory'

const canvasRef = ref<HTMLCanvasElement>()
const canvasRef2 = ref<HTMLCanvasElement>()
const animation = new Animation()
onMounted(() => {
  // 设置上下文
  ZombieFactory.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)
  // 设置上下文
  PlantFactory.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)

  Process.getInstance().pushToExecutionStack(...Process.createZombie())
  Animation.setCtx(canvasRef.value!.getContext('2d') as CanvasRenderingContext2D)
  animation.pushToStack(...Process.getInstance().getExecutionStack())
  animation.run()
  runZombie()
  // Bullet.setCtx(canvasRef2.value!.getContext('2d') as CanvasRenderingContext2D)
})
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

const handleClick = (e: MouseEvent) => {
  const plan = PlantFactory.peaShooter(e)
  animation.pushToStack(plan)
  animation.attack(plan)
  // animation.run()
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
