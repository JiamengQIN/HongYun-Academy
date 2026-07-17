<template>
  <div class="speed-quiz">
    <div class="sq-header">
      <h3>速答挑战</h3>
      <span class="sq-subtitle">限时{{ timeLeft }}秒，看你能答对几题</span>
    </div>

    <!-- 未开始 -->
    <div v-if="state === 'idle'" class="sq-start">
      <div class="sq-preview">
        <span class="sq-icon">⚡</span>
        <p>随机抽取5道题，每题限时10秒</p>
      </div>
      <button class="btn-primary" @click="start">开始挑战</button>
    </div>

    <!-- 进行中 -->
    <div v-if="state === 'playing'" class="sq-play">
      <div class="sq-timer">
        <div class="timer-bar">
          <div class="timer-fill" :style="{ width: (timeLeft / 10 * 100) + '%' }" :class="{ urgent: timeLeft <= 3 }"></div>
        </div>
        <span class="timer-num" :class="{ urgent: timeLeft <= 3 }">{{ timeLeft }}s</span>
      </div>
      <div class="sq-progress">{{ currentIndex + 1 }} / {{ questions.length }}</div>
      <h4 class="sq-question">{{ currentQ.question }}</h4>
      <div class="sq-options">
        <button
          v-for="(opt, i) in currentQ.options"
          :key="i"
          class="sq-option"
          :class="{
            selected: selected === i,
            correct: answered && i === currentQ.answer,
            wrong: answered && selected === i && i !== currentQ.answer
          }"
          @click="selectAnswer(i)"
          :disabled="answered"
        >
          {{ ['A','B','C','D'][i] }}. {{ opt }}
        </button>
      </div>
    </div>

    <!-- 结果 -->
    <div v-if="state === 'result'" class="sq-result">
      <div class="result-emoji">{{ score >= 4 ? '🎉' : score >= 2 ? '💪' : '📚' }}</div>
      <div class="result-score">{{ score }} / {{ questions.length }}</div>
      <p class="result-text">{{ score >= 4 ? '太厉害了！' : score >= 2 ? '还不错，继续加油！' : '多加练习哦！' }}</p>
      <button class="btn-primary btn-sm" @click="start">再来一次</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'

const allQuestions = [
  { question: '中国共产党成立于哪一年？', options: ['1919年', '1921年', '1927年', '1949年'], answer: 1 },
  { question: '五四运动爆发于哪一年？', options: ['1915年', '1917年', '1919年', '1921年'], answer: 2 },
  { question: '"为中华之崛起而读书"是谁说的？', options: ['毛泽东', '周恩来', '邓小平', '朱德'], answer: 1 },
  { question: '平津战役发生在哪一年？', options: ['1946年', '1947年', '1948年', '1949年'], answer: 2 },
  { question: '天津条约签订于哪一年？', options: ['1842年', '1856年', '1858年', '1860年'], answer: 2 },
  { question: '觉悟社成立于哪一年？', options: ['1917年', '1919年', '1921年', '1925年'], answer: 1 },
  { question: '新质生产力的核心要素是？', options: ['资本', '劳动力', '创新', '土地'], answer: 2 },
  { question: '吉鸿昌是哪里人？', options: ['天津', '河南', '河北', '山东'], answer: 1 },
]

const state = ref('idle')
const questions = ref([])
const currentIndex = ref(0)
const selected = ref(null)
const answered = ref(false)
const score = ref(0)
const timeLeft = ref(10)
let timer = null

const currentQ = computed(() => questions.value[currentIndex.value])

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5)

const start = () => {
  questions.value = shuffle(allQuestions).slice(0, 5)
  currentIndex.value = 0
  selected.value = null
  answered.value = false
  score.value = 0
  timeLeft.value = 10
  state.value = 'playing'
  startTimer()
}

const startTimer = () => {
  clearInterval(timer)
  timeLeft.value = 10
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      clearInterval(timer)
      answered.value = true
      setTimeout(nextQuestion, 1200)
    }
  }, 1000)
}

const selectAnswer = (i) => {
  if (answered.value) return
  selected.value = i
  answered.value = true
  clearInterval(timer)
  if (i === currentQ.value.answer) score.value++
  setTimeout(nextQuestion, 1000)
}

const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
    selected.value = null
    answered.value = false
    startTimer()
  } else {
    state.value = 'result'
  }
}

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.speed-quiz {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.sq-header { margin-bottom: var(--space-4); }
.sq-header h3 { font-size: 1rem; font-weight: 800; margin-bottom: 2px; }
.sq-subtitle { font-size: 0.75rem; color: var(--text-tertiary); }

/* Start */
.sq-start { text-align: center; padding: var(--space-4) 0; }
.sq-icon { font-size: 2.5rem; display: block; margin-bottom: var(--space-2); }
.sq-preview p { font-size: 0.8125rem; color: var(--text-secondary); margin-bottom: var(--space-4); }

/* Playing */
.sq-timer {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.timer-bar {
  flex: 1;
  height: 6px;
  background: var(--surface-sunken);
  border-radius: 3px;
  overflow: hidden;
}

.timer-fill {
  height: 100%;
  background: var(--success);
  border-radius: 3px;
  transition: width 1s linear, background 0.3s;
}

.timer-fill.urgent { background: var(--error); }

.timer-num {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  min-width: 30px;
  text-align: right;
}

.timer-num.urgent { color: var(--error); }

.sq-progress {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  margin-bottom: var(--space-2);
  font-family: var(--font-mono);
}

.sq-question {
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.5;
  margin-bottom: var(--space-4);
}

.sq-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.sq-option {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-primary);
  background: var(--surface-sunken);
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-align: left;
  transition: all 0.15s;
}

.sq-option:hover:not(:disabled) { border-color: var(--border-default); }

.sq-option.selected { border-color: var(--accent); background: var(--red-50); }
.sq-option.correct { border-color: var(--success); background: rgba(16,185,129,0.08); color: #166534; }
.sq-option.wrong { border-color: var(--error); background: var(--red-50); color: #991B1B; }

/* Result */
.sq-result { text-align: center; padding: var(--space-4) 0; }
.result-emoji { font-size: 2.5rem; margin-bottom: var(--space-2); }
.result-score {
  font-family: var(--font-mono);
  font-size: 2rem;
  font-weight: 900;
  color: var(--accent);
  margin-bottom: var(--space-1);
}
.result-text { font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--space-4); }
</style>
