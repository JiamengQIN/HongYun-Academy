<template>
  <Teleport to="body">
    <div v-if="active" class="emoji-rain">
      <span
        v-for="i in emojis"
        :key="i.id"
        class="rain-emoji"
        :style="i.style"
      >{{ i.char }}</span>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(false)
const emojis = ref([])

const emojiChars = ['⭐', '❤️', '🔥', '👍', '🎉', '💪', '🌟', '✨']

const rain = () => {
  emojis.value = Array.from({ length: 25 }, (_, i) => ({
    id: Date.now() + i,
    char: emojiChars[Math.floor(Math.random() * emojiChars.length)],
    style: {
      left: Math.random() * 100 + '%',
      animationDelay: Math.random() * 0.8 + 's',
      animationDuration: (1.5 + Math.random() * 1.5) + 's',
      fontSize: (1 + Math.random() * 1) + 'rem'
    }
  }))
  active.value = true
  setTimeout(() => { active.value = false }, 3500)
}

defineExpose({ rain })
</script>

<style scoped>
.emoji-rain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 99999;
  overflow: hidden;
}

.rain-emoji {
  position: absolute;
  top: -40px;
  animation: emoji-fall linear forwards;
}

@keyframes emoji-fall {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}
</style>
