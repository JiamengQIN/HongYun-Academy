<template>
  <Teleport to="body">
    <div v-if="active" class="confetti-container">
      <div
        v-for="i in pieces"
        :key="i"
        class="confetti-piece"
        :style="getPieceStyle(i)"
      ></div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  count: { type: Number, default: 40 }
})

const active = ref(false)
const pieces = ref([])

const colors = ['#E53935', '#FF6F60', '#FFB300', '#FFD54F', '#C62828', '#F44336']

const getPieceStyle = (i) => {
  const color = colors[i % colors.length]
  const left = Math.random() * 100
  const delay = Math.random() * 0.5
  const duration = 1.5 + Math.random() * 1.5
  const rotation = Math.random() * 720 - 360
  const size = 6 + Math.random() * 8
  const isCircle = Math.random() > 0.5

  return {
    left: left + '%',
    width: size + 'px',
    height: isCircle ? size + 'px' : size * 0.6 + 'px',
    background: color,
    borderRadius: isCircle ? '50%' : '2px',
    animationDelay: delay + 's',
    animationDuration: duration + 's',
    '--rotation': rotation + 'deg'
  }
}

const fire = () => {
  pieces.value = Array.from({ length: props.count }, (_, i) => i)
  active.value = true
  setTimeout(() => { active.value = false }, 3500)
}

defineExpose({ fire })
</script>

<style scoped>
.confetti-container {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 99999;
  overflow: hidden;
}

.confetti-piece {
  position: absolute;
  top: -20px;
  animation: confetti-fall linear forwards;
}

@keyframes confetti-fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(var(--rotation, 720deg));
    opacity: 0;
  }
}
</style>
