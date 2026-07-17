<template>
  <div class="mistakes-page">
    <div class="container-narrow">
      <button class="back-btn" @click="$router.push('/exam')">
        <el-icon><ArrowLeft /></el-icon> 返回学习中心
      </button>

      <div class="page-header">
        <h1>错题本</h1>
        <p>共 {{ examStore.mistakes.length }} 道错题待巩固</p>
      </div>

      <!-- 空状态 -->
      <div v-if="examStore.mistakes.length === 0" class="empty-state">
        <div class="empty-icon">🎉</div>
        <h3>暂无错题</h3>
        <p>继续保持，你很棒！</p>
        <button class="btn-primary" @click="$router.push('/exam/quiz')">去刷题</button>
      </div>

      <!-- 错题列表 -->
      <div class="mistakes-list" v-else>
        <div v-for="item in examStore.mistakes" :key="item.id" class="mistake-card">
          <div class="mistake-header">
            <span class="mistake-cat">{{ item.category }}</span>
            <button class="remove-btn" @click="examStore.removeMistake(item.id)">
              <el-icon><Close /></el-icon> 移除
            </button>
          </div>

          <h3 class="mistake-question">{{ item.question }}</h3>

          <div class="mistake-options">
            <div
              v-for="(opt, idx) in item.options"
              :key="idx"
              class="mistake-opt"
              :class="{ correct: idx === item.answer, wrong: idx === item.userAnswer }"
            >
              <span class="opt-letter">{{ ['A', 'B', 'C', 'D'][idx] }}</span>
              <span>{{ opt }}</span>
            </div>
          </div>

          <div class="mistake-explanation">
            <el-icon><InfoFilled /></el-icon>
            <span>{{ item.explanation }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft, Close, InfoFilled } from '@element-plus/icons-vue'
import { useExamStore } from '@/stores'

const examStore = useExamStore()
</script>

<style scoped>
.mistakes-page { padding: var(--space-6) 0 var(--space-16); }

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

.page-header { margin-bottom: var(--space-6); }
.page-header h1 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-1); }
.page-header p { font-size: 0.875rem; color: var(--text-secondary); }

/* Empty */
.empty-state {
  text-align: center;
  padding: var(--space-20) 0;
}

.empty-icon { font-size: 3.5rem; margin-bottom: var(--space-4); }
.empty-state h3 { font-size: 1.375rem; font-weight: 800; margin-bottom: var(--space-2); }
.empty-state p { color: var(--text-secondary); margin-bottom: var(--space-6); }

/* List */
.mistakes-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.mistake-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.mistake-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.mistake-cat {
  padding: 4px 12px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}

.remove-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color var(--duration-fast);
}

.remove-btn:hover { color: var(--error); }

.mistake-question {
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.6;
  margin-bottom: var(--space-5);
}

.mistake-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
}

.mistake-opt {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--border-default);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
}

.mistake-opt.correct {
  border-color: var(--success);
  background: rgba(16,185,129,0.06);
  color: #166534;
}

.mistake-opt.wrong {
  border-color: var(--error);
  background: var(--red-50);
  color: #991B1B;
}

.opt-letter {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-xs);
  background: var(--surface-sunken);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.mistake-opt.correct .opt-letter { background: var(--success); color: white; }
.mistake-opt.wrong .opt-letter { background: var(--error); color: white; }

.mistake-explanation {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--surface-sunken);
  border-left: 3px solid var(--gold-500);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.mistake-explanation .el-icon {
  color: var(--gold-600);
  flex-shrink: 0;
  margin-top: 2px;
}
</style>
