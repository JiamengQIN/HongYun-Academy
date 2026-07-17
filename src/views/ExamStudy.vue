<template>
  <div class="exam-page">
    <div class="container">
      <div class="page-header">
        <h1>考公学习</h1>
        <p>智能推送学习内容，助你高效备考</p>
      </div>

      <!-- 统计卡片 -->
      <div class="stats-row">
        <div class="stat-card" v-for="s in stats" :key="s.label">
          <span class="stat-value">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
          <div class="stat-bar">
            <div class="stat-bar-fill" :style="{ width: s.percent + '%', background: s.color }"></div>
          </div>
        </div>
      </div>

      <!-- 操作入口 -->
      <div class="action-grid">
        <div class="action-card quiz-card" @click="$router.push('/exam/quiz')">
          <div class="action-content">
            <h3>开始刷题</h3>
            <p>精选考公真题与模拟题，涵盖时政热点、常识判断、申论素材等</p>
            <span class="action-btn">开始练习 →</span>
          </div>
          <div class="action-deco">
            <div class="action-num">{{ questionCount }}</div>
            <span>道题目</span>
          </div>
        </div>
        <div class="action-card mistake-card" @click="$router.push('/exam/mistakes')">
          <div class="action-content">
            <h3>错题本</h3>
            <p>回顾做错的题目，查漏补缺，巩固薄弱知识点</p>
            <span class="action-btn">查看错题 →</span>
          </div>
          <div class="action-deco">
            <div class="action-num">{{ mistakeCount }}</div>
            <span>道错题</span>
          </div>
        </div>
      </div>

      <!-- 速答挑战 -->
      <section class="speed-quiz-section">
        <SpeedQuiz />
      </section>

      <!-- 智能推送 -->
      <section class="push-section">
        <div class="section-header">
          <h2>智能推送</h2>
          <span class="section-sub">根据你的学习情况推荐</span>
        </div>
        <div class="push-grid">
          <div
            v-for="item in pushItems"
            :key="item.id"
            class="push-card"
            @click="$router.push(`/news/${item.id}`)"
          >
            <img :src="item.cover" class="push-img" />
            <div class="push-body">
              <span class="push-tag">{{ item.category }}</span>
              <h4>{{ item.title }}</h4>
              <p>{{ item.summary }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 学习小贴士 -->
      <section class="tips-section">
        <h2 class="section-header-title">学习小贴士</h2>
        <div class="tips-grid">
          <div class="tip-card" v-for="(tip, i) in tips" :key="i">
            <div class="tip-num">{{ String(i + 1).padStart(2, '0') }}</div>
            <h4>{{ tip.title }}</h4>
            <p>{{ tip.desc }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useNewsStore, useExamStore } from '@/stores'
import SpeedQuiz from '@/components/games/SpeedQuiz.vue'

const newsStore = useNewsStore()
const examStore = useExamStore()

const questionCount = computed(() => examStore.questions.length)
const mistakeCount = computed(() => examStore.mistakes.length)

const stats = [
  { label: '题目总数', value: questionCount.value, percent: 100, color: 'var(--accent)' },
  { label: '错题数量', value: mistakeCount.value, percent: (mistakeCount.value / questionCount.value * 100) || 0, color: 'var(--gold-500)' },
  { label: '今日学习', value: '42min', percent: 70, color: 'var(--success)' },
  { label: '正确率', value: '78%', percent: 78, color: '#5C6BC0' },
]

const pushItems = computed(() => newsStore.newsList.slice(0, 4))

const tips = [
  { title: '每日一练', desc: '每天坚持练习10-20道题，保持做题手感和思维敏捷度。' },
  { title: '错题回顾', desc: '定期回顾错题本，分析错误原因，避免重复犯错。' },
  { title: '时政积累', desc: '每天阅读新闻资讯，关注重大政策和社会热点事件。' },
  { title: '专题突破', desc: '针对薄弱知识点进行专项训练，系统提升解题能力。' },
]
</script>

<style scoped>
.exam-page { padding: var(--space-6) 0 var(--space-16); }

.page-header { margin-bottom: var(--space-6); }
.page-header h1 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-1); }
.page-header p { font-size: 0.875rem; color: var(--text-secondary); }

/* Stats */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.stat-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--space-1);
}

.stat-label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-bottom: var(--space-3);
}

.stat-bar {
  height: 4px;
  background: var(--surface-sunken);
  border-radius: 2px;
  overflow: hidden;
}

.stat-bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 1s var(--ease-out-expo);
}

/* Action Cards */
.action-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
  margin-bottom: var(--space-10);
}

.action-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-8);
  border-radius: var(--radius-xl);
  cursor: pointer;
  transition: all var(--duration-normal);
  position: relative;
  overflow: hidden;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.quiz-card { background: linear-gradient(135deg, var(--red-600), var(--red-400)); color: white; }
.mistake-card { background: linear-gradient(135deg, #F59E0B, #FBBF24); color: white; }

.action-content { max-width: 60%; }

.action-content h3 { font-size: 1.375rem; font-weight: 800; margin-bottom: var(--space-2); }
.action-content p { font-size: 0.8125rem; opacity: 0.85; line-height: 1.6; margin-bottom: var(--space-4); }

.action-btn {
  font-size: 0.875rem;
  font-weight: 700;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s var(--ease-out-expo);
}

.action-card:hover .action-btn { opacity: 1; transform: translateX(0); }

.action-deco { text-align: center; }

.action-num {
  font-family: var(--font-mono);
  font-size: 3rem;
  font-weight: 900;
  opacity: 0.2;
  line-height: 1;
}

.action-deco span {
  font-size: 0.875rem;
  opacity: 0.5;
}

/* Push Section */
.push-section { margin-bottom: var(--space-10); }

.section-header { margin-bottom: var(--space-5); }
.section-header h2 { font-size: 1.25rem; font-weight: 800; margin-bottom: var(--space-1); }
.section-sub { font-size: 0.8125rem; color: var(--text-tertiary); }

.push-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.push-card {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.push-card:hover { border-color: var(--red-200); box-shadow: var(--shadow-xs); }

.push-img {
  width: 100px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.push-body { flex: 1; min-width: 0; }

.push-tag {
  display: inline-block;
  padding: 2px 8px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.625rem;
  font-weight: 600;
  border-radius: var(--radius-xs);
  margin-bottom: var(--space-1);
}

.push-body h4 {
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: var(--space-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.push-body p {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Tips */
.tips-section { margin-bottom: var(--space-8); }

.section-header-title {
  font-size: 1.25rem;
  font-weight: 800;
  margin-bottom: var(--space-5);
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}

.tip-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: transform var(--duration-normal) var(--ease-spring);
}

.tip-card:hover { transform: translateY(-3px); }

.tip-num {
  font-family: var(--font-mono);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--accent);
  opacity: 0.25;
  margin-bottom: var(--space-3);
}

.tip-card h4 { font-size: 0.9375rem; font-weight: 700; margin-bottom: var(--space-2); }
.tip-card p { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.6; }

@media (max-width: 1024px) {
  .stats-row { grid-template-columns: repeat(2, 1fr); }
  .tips-grid { grid-template-columns: repeat(2, 1fr); }
  .push-grid { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .action-grid { grid-template-columns: 1fr; }
  .tips-grid { grid-template-columns: 1fr; }
}
</style>
