<template>
  <div class="quiz-page">
    <div class="container-narrow">
      <button class="back-btn" @click="$router.push('/exam')">
        <el-icon><ArrowLeft /></el-icon> 返回学习中心
      </button>

      <!-- 进度 -->
      <div class="quiz-progress" v-if="!examStore.showResult">
        <div class="progress-info">
          <span>第 {{ examStore.currentIndex + 1 }} / {{ examStore.questions.length }} 题</span>
          <span class="progress-cat">{{ examStore.currentQuestion?.category }}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: ((examStore.currentIndex + 1) / examStore.questions.length * 100) + '%' }"></div>
        </div>
      </div>

      <!-- 答题卡 -->
      <div class="quiz-card" v-if="!examStore.showResult && examStore.currentQuestion">
        <h2 class="question-text">{{ examStore.currentQuestion.question }}</h2>

        <div class="options-list">
          <div
            v-for="(opt, idx) in examStore.currentQuestion.options"
            :key="idx"
            class="option-item"
            :class="{
              selected: selectedAnswer === idx,
              correct: showAnswer && idx === examStore.currentQuestion.answer,
              wrong: showAnswer && selectedAnswer === idx && idx !== examStore.currentQuestion.answer
            }"
            @click="selectOption(idx)"
          >
            <span class="option-letter">{{ ['A', 'B', 'C', 'D'][idx] }}</span>
            <span class="option-text">{{ opt }}</span>
            <el-icon v-if="showAnswer && idx === examStore.currentQuestion.answer" class="result-icon correct-icon"><CircleCheck /></el-icon>
            <el-icon v-if="showAnswer && selectedAnswer === idx && idx !== examStore.currentQuestion.answer" class="result-icon wrong-icon"><CircleClose /></el-icon>
          </div>
        </div>

        <!-- 解析 -->
        <div class="explanation" v-if="showAnswer">
          <div class="explanation-header">
            <el-icon><InfoFilled /></el-icon> 解析
          </div>
          <p>{{ examStore.currentQuestion.explanation }}</p>
        </div>

        <!-- 操作 -->
        <div class="quiz-actions">
          <button v-if="!showAnswer" class="btn-primary btn-lg" :disabled="selectedAnswer === null" @click="confirmAnswer">确认答案</button>
          <button v-else-if="examStore.currentIndex < examStore.questions.length - 1" class="btn-primary btn-lg" @click="goNext">下一题 <el-icon><ArrowRight /></el-icon></button>
          <button v-else class="btn-primary btn-lg" @click="examStore.finishQuiz()">查看成绩 <el-icon><Trophy /></el-icon></button>
        </div>
      </div>

      <!-- 成绩页 -->
      <div class="result-card" v-if="examStore.showResult">
        <div class="result-emoji">{{ examStore.score >= 8 ? '🎉' : examStore.score >= 6 ? '💪' : '📚' }}</div>
        <h2>练习完成！</h2>
        <p class="result-sub">{{ examStore.score >= 8 ? '表现优秀，继续保持！' : examStore.score >= 6 ? '还不错，再接再厉！' : '需要加油，多做练习！' }}</p>

        <div class="score-display">
          <span class="score-num">{{ examStore.score }}</span>
          <span class="score-total">/ {{ examStore.questions.length }}</span>
        </div>
        <div class="score-rate">正确率 {{ Math.round(examStore.score / examStore.questions.length * 100) }}%</div>

        <div class="result-actions">
          <button class="btn-primary btn-lg" @click="examStore.resetQuiz()">
            <el-icon><RefreshRight /></el-icon> 再来一次
          </button>
          <button class="btn-secondary btn-lg" @click="$router.push('/exam/mistakes')">
            <el-icon><Notebook /></el-icon> 查看错题
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowLeft, ArrowRight, CircleCheck, CircleClose, InfoFilled, Trophy, RefreshRight, Notebook } from '@element-plus/icons-vue'
import { useExamStore } from '@/stores'

const examStore = useExamStore()
const selectedAnswer = ref(null)
const showAnswer = ref(false)

const selectOption = (idx) => { if (!showAnswer.value) selectedAnswer.value = idx }

const confirmAnswer = () => {
  showAnswer.value = true
  examStore.submitAnswer(examStore.currentIndex, selectedAnswer.value)
}

const goNext = () => {
  selectedAnswer.value = null
  showAnswer.value = false
  examStore.nextQuestion()
}
</script>

<style scoped>
.quiz-page { padding: var(--space-6) 0 var(--space-16); }

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--space-5);
}

.back-btn:hover { color: var(--text-primary); }

/* Progress */
.quiz-progress { margin-bottom: var(--space-5); }

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-2);
  font-size: 0.8125rem;
  color: var(--text-secondary);
}

.progress-cat {
  padding: 2px 10px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}

.progress-bar {
  height: 6px;
  background: var(--surface-sunken);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--gold-500));
  border-radius: 3px;
  transition: width 0.4s var(--ease-out-expo);
}

/* Quiz Card */
.quiz-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-10);
}

.question-text {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.6;
  margin-bottom: var(--space-8);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.option-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
  border: 2px solid var(--border-default);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast);
  font-size: 0.9375rem;
}

.option-item:hover:not(.correct):not(.wrong) {
  border-color: var(--accent);
  background: var(--red-50);
}

.option-item.selected {
  border-color: var(--accent);
  background: var(--red-50);
}

.option-item.correct {
  border-color: var(--success);
  background: rgba(16,185,129,0.06);
  cursor: default;
}

.option-item.wrong {
  border-color: var(--error);
  background: var(--red-50);
  cursor: default;
}

.option-letter {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8125rem;
  flex-shrink: 0;
  transition: all var(--duration-fast);
}

.option-item.selected .option-letter { background: var(--accent); color: white; }
.option-item.correct .option-letter { background: var(--success); color: white; }
.option-item.wrong .option-letter { background: var(--error); color: white; }

.result-icon { margin-left: auto; font-size: 20px; flex-shrink: 0; }
.correct-icon { color: var(--success); }
.wrong-icon { color: var(--error); }

/* Explanation */
.explanation {
  background: var(--surface-sunken);
  border-left: 3px solid var(--gold-500);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  padding: var(--space-5);
  margin-bottom: var(--space-6);
}

.explanation-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: 700;
  color: var(--gold-600);
  margin-bottom: var(--space-2);
}

.explanation p { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.7; }

.quiz-actions { text-align: center; }

.quiz-actions .btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Result */
.result-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-16) var(--space-10);
  text-align: center;
}

.result-emoji { font-size: 3.5rem; margin-bottom: var(--space-4); }

.result-card h2 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-2); }
.result-sub { font-size: 1rem; color: var(--text-secondary); margin-bottom: var(--space-8); }

.score-display { margin-bottom: var(--space-2); }

.score-num {
  font-family: var(--font-mono);
  font-size: 4.5rem;
  font-weight: 900;
  color: var(--accent);
  line-height: 1;
}

.score-total { font-family: var(--font-mono); font-size: 1.5rem; color: var(--text-tertiary); }

.score-rate {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: var(--space-10);
}

.result-actions {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
}

@media (max-width: 640px) {
  .quiz-card { padding: var(--space-6); }
  .result-card { padding: var(--space-10) var(--space-6); }
  .score-num { font-size: 3rem; }
  .result-actions { flex-direction: column; align-items: center; }
}
</style>
