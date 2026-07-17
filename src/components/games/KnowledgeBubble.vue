<template>
  <div class="knowledge-bubble" v-if="visible" :class="{ show: animIn }" @click="expand">
    <div class="bubble-icon">{{ currentFact.icon }}</div>
    <div class="bubble-text" v-if="!expanded">{{ currentFact.short }}</div>
    <div class="bubble-expanded" v-else>
      <h4>{{ currentFact.title }}</h4>
      <p>{{ currentFact.detail }}</p>
      <button class="bubble-close" @click.stop="dismiss">知道了</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  facts: { type: Array, required: true },
  interval: { type: Number, default: 15000 }
})

const visible = ref(false)
const animIn = ref(false)
const expanded = ref(false)
const currentFact = ref(props.facts[0])
let timer = null
let shownIndex = -1

const show = () => {
  shownIndex = (shownIndex + 1) % props.facts.length
  currentFact.value = props.facts[shownIndex]
  visible.value = true
  expanded.value = false
  setTimeout(() => { animIn.value = true }, 50)
  setTimeout(() => { dismiss() }, 8000)
}

const expand = () => { expanded.value = true }

const dismiss = () => {
  animIn.value = false
  setTimeout(() => { visible.value = false }, 300)
}

onMounted(() => { setTimeout(show, 5000); timer = setInterval(show, props.interval) })
onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<style scoped>
.knowledge-bubble {
  position: fixed;
  bottom: 24px;
  right: 24px;
  max-width: 300px;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  cursor: pointer;
  opacity: 0;
  transform: translateY(16px) scale(0.95);
  transition: opacity 0.3s var(--ease-out-expo), transform 0.3s var(--ease-out-expo);
}

.knowledge-bubble.show {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.bubble-icon {
  font-size: 1.25rem;
  margin-bottom: var(--space-1);
}

.bubble-text {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.bubble-expanded h4 {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: var(--space-2);
}

.bubble-expanded p {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-3);
}

.bubble-close {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
}
</style>
