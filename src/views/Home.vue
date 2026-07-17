<template>
  <div class="home-page">
    <div class="container">

      <!-- ===== GREETING STRIP ===== -->
      <div class="greeting">
        <div class="greeting-text">
          <h1>{{ greeting }}，学者</h1>
          <p>继续你的红色学习之旅</p>
        </div>
        <div class="greeting-right">
          <div class="greeting-stats">
            <div class="g-stat">
              <span class="g-stat-num">{{ todayStudy }}</span>
              <span class="g-stat-label">今日学习(分钟)</span>
            </div>
            <div class="g-stat">
              <span class="g-stat-num">{{ streak }}</span>
              <span class="g-stat-label">连续打卡(天)</span>
            </div>
          </div>
          <LunarAlmanac />
        </div>
      </div>

      <!-- ===== STATS ROW ===== -->
      <div class="stats-row">
        <div class="stat-card" v-for="s in stats" :key="s.label">
          <span class="stat-value">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
          <span class="stat-trend" :class="s.trend > 0 ? 'up' : 'down'">
            {{ s.trend > 0 ? '+' : '' }}{{ s.trend }}%
          </span>
        </div>
      </div>

      <!-- ===== BENTO GRID ===== -->
      <div class="bento-grid">

        <!-- 大卡片：热门新闻 -->
        <div class="bento-card card-news" @click="$router.push('/news')">
          <div class="card-header">
            <h2>热门资讯</h2>
            <span class="card-link">查看全部 →</span>
          </div>
          <div class="news-list">
            <div
              v-for="item in latestNews"
              :key="item.id"
              class="news-item"
              @click.stop="$router.push(`/news/${item.id}`)"
            >
              <img :src="item.cover" :alt="item.title" class="news-thumb" />
              <div class="news-info">
                <span class="news-tag">{{ item.category }}</span>
                <h4>{{ item.title }}</h4>
                <span class="news-meta">{{ item.date }} · {{ formatViews(item.views) }}阅读</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 论坛热帖 -->
        <div class="bento-card card-forum" @click="$router.push('/forum')">
          <div class="card-header">
            <h2>论坛热议</h2>
            <span class="card-link">进入论坛 →</span>
          </div>
          <div class="forum-list">
            <div
              v-for="post in hotPosts"
              :key="post.id"
              class="forum-item"
              @click.stop="$router.push(`/forum/${post.id}`)"
            >
              <div class="forum-rank" :class="'rank-' + post.rank">{{ post.rank }}</div>
              <div class="forum-info">
                <h4>{{ post.title }}</h4>
                <span class="forum-meta">{{ post.author }} · {{ post.likes }}赞</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 考公入口 -->
        <div class="bento-card card-exam" @click="$router.push('/exam')">
          <div class="card-header">
            <h2>考公学习</h2>
            <span class="card-link">进入学习 →</span>
          </div>
          <div class="exam-content">
            <div class="exam-progress">
              <div class="exam-progress-bar">
                <div class="exam-progress-fill" :style="{ width: examProgress + '%' }"></div>
              </div>
              <span class="exam-progress-text">今日进度 {{ examProgress }}%</span>
            </div>
            <div class="exam-actions">
              <button class="exam-btn" @click.stop="$router.push('/exam/quiz')">
                <span class="exam-btn-icon">刷题</span>
                <span>{{ questionCount }}题待练</span>
              </button>
              <button class="exam-btn" @click.stop="$router.push('/exam/mistakes')">
                <span class="exam-btn-icon">错题</span>
                <span>{{ mistakeCount }}题待巩固</span>
              </button>
            </div>
          </div>
        </div>

        <!-- 红色地标 -->
        <div class="bento-card card-landmark" @click="$router.push('/landmarks')">
          <div class="card-header">
            <h2>红色地标</h2>
            <span class="card-link">探索地图 →</span>
          </div>
          <div class="landmark-grid">
            <div
              v-for="lm in topLandmarks"
              :key="lm.id"
              class="landmark-mini"
              @click.stop="$router.push(`/landmarks/${lm.id}`)"
            >
              <img :src="lm.cover" :alt="lm.name" />
              <span>{{ lm.shortName }}</span>
            </div>
          </div>
        </div>

        <!-- 快捷入口 -->
        <div class="bento-card card-quick">
          <div class="card-header">
            <h2>快捷入口</h2>
          </div>
          <div class="quick-grid">
            <button v-for="q in quickLinks" :key="q.label" class="quick-item" @click="$router.push(q.to)">
              <div class="quick-icon" :style="{ background: q.bg }">
                <el-icon :size="20" color="white"><component :is="q.icon" /></el-icon>
              </div>
              <span>{{ q.label }}</span>
            </button>
          </div>
        </div>

        <!-- 刮刮乐：今日红色运势 -->
        <div class="bento-card card-scratch">
          <ScratchCard title="今日红色运势" :results="scratchResults" />
        </div>

        <ConfettiEffect ref="confettiRef" />

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useNewsStore, useForumStore, useLandmarkStore, useExamStore } from '@/stores'
import ScratchCard from '@/components/games/ScratchCard.vue'
import ConfettiEffect from '@/components/games/ConfettiEffect.vue'
import LunarAlmanac from '@/components/common/LunarAlmanac.vue'

const newsStore = useNewsStore()
const forumStore = useForumStore()
const landmarkStore = useLandmarkStore()
const examStore = useExamStore()

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜深了'
  if (h < 12) return '早上好'
  if (h < 18) return '下午好'
  return '晚上好'
})

const todayStudy = 42
const streak = 7

const stats = [
  { label: '累计阅读', value: '328', trend: 12 },
  { label: '刷题数量', value: '156', trend: 8 },
  { label: '论坛发帖', value: '23', trend: -3 },
  { label: '地标打卡', value: '5/8', trend: 25 },
]

const latestNews = computed(() => newsStore.newsList.slice(0, 4))
const formatViews = (v) => v >= 10000 ? (v / 10000).toFixed(1) + '万' : v

const hotPosts = computed(() =>
  forumStore.posts
    .slice()
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 4)
    .map((p, i) => ({ ...p, rank: i + 1 }))
)

const examProgress = 65
const questionCount = computed(() => examStore.questions.length)
const mistakeCount = computed(() => examStore.mistakes.length)

const topLandmarks = computed(() => landmarkStore.landmarks.slice(0, 4))

const confettiRef = ref(null)

const scratchResults = [
  { icon: '📖', text: '博闻强识', sub: '适合刷题练习，正确率将大幅提升', rarity: 'common' },
  { icon: '💡', text: '灵感涌现', sub: '适合在论坛分享你的学习心得', rarity: 'common' },
  { icon: '🎯', text: '精准突破', sub: '攻克薄弱知识点的最佳时机', rarity: 'common' },
  { icon: '⭐', text: '星火燎原', sub: '今日宜学习新知识，保持好奇心', rarity: 'rare' },
  { icon: '🏛️', text: '红色之旅', sub: '今日宜出门参观红色地标', rarity: 'rare' },
  { icon: '🔥', text: '斗志昂扬', sub: '今日状态极佳，适合挑战高难度题目', rarity: 'epic' },
  { icon: '🌟', text: '紫气东来', sub: '大吉！一切顺利，万事如意', rarity: 'legendary' },
]

const quickLinks = [
  { label: '发帖子', icon: 'EditPen', to: '/forum/create', bg: 'linear-gradient(135deg, #10B981, #34D399)' },
  { label: '看新闻', icon: 'Document', to: '/news', bg: 'linear-gradient(135deg, #E53935, #FF6F60)' },
  { label: '去刷题', icon: 'Reading', to: '/exam/quiz', bg: 'linear-gradient(135deg, #F59E0B, #FBBF24)' },
  { label: '探地标', icon: 'MapLocation', to: '/landmarks', bg: 'linear-gradient(135deg, #5C6BC0, #7986CB)' },
]
</script>

<style scoped>
.home-page {
  padding: var(--space-6) 0 var(--space-16);
}

/* ===== GREETING ===== */
.greeting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  margin-bottom: var(--space-6);
  padding: var(--space-6) var(--space-8);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
}

.greeting-right {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.greeting-text h1 {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.greeting-text p {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.greeting-stats {
  display: flex;
  gap: var(--space-8);
}

.g-stat { text-align: right; }

.g-stat-num {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.03em;
}

.g-stat-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* ===== STATS ROW ===== */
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
  padding: var(--space-5) var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.stat-value {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.03em;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.stat-trend {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
}

.stat-trend.up { color: var(--success); }
.stat-trend.down { color: var(--error); }

/* ===== BENTO GRID ===== */
.bento-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  grid-template-rows: auto auto auto;
  gap: var(--space-5);
}

.bento-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: box-shadow var(--duration-normal);
  cursor: pointer;
}

.bento-card:hover {
  box-shadow: var(--shadow-md);
}

.card-news { grid-column: 1; grid-row: 1 / 3; }
.card-forum { grid-column: 2; grid-row: 1; }
.card-exam { grid-column: 2; grid-row: 2; }
.card-landmark { grid-column: 1; grid-row: 3; }
.card-quick { grid-column: 2; grid-row: 3; }
.card-scratch { grid-column: 1 / 3; grid-row: 4; }

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}

.card-header h2 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.card-link {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--accent);
  transition: color var(--duration-fast);
}

.card-link:hover { color: var(--accent-hover); }

/* ===== NEWS LIST ===== */
.news-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.news-item {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  transition: background var(--duration-fast);
}

.news-item:hover {
  background: var(--surface-sunken);
}

.news-thumb {
  width: 100px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.news-info {
  flex: 1;
  min-width: 0;
}

.news-tag {
  display: inline-block;
  padding: 2px 8px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-xs);
  margin-bottom: var(--space-1);
}

.news-info h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: var(--space-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.news-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* ===== FORUM LIST ===== */
.forum-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.forum-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--border-subtle);
}

.forum-item:last-child { border-bottom: none; }

.forum-rank {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
  background: var(--surface-sunken);
  color: var(--text-tertiary);
}

.forum-rank.rank-1 { background: var(--red-600); color: var(--text-on-dark); }
.forum-rank.rank-2 { background: var(--gold-500); color: var(--text-on-dark); }
.forum-rank.rank-3 { background: var(--red-200); color: var(--red-700); }

.forum-info { flex: 1; min-width: 0; }

.forum-info h4 {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
}

.forum-meta {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

/* ===== EXAM ===== */
.exam-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.exam-progress-bar {
  height: 8px;
  background: var(--surface-sunken);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: var(--space-2);
}

.exam-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--red-500), var(--gold-500));
  border-radius: 4px;
  transition: width 1s var(--ease-out-expo);
}

.exam-progress-text {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
}

.exam-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.exam-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-4);
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: color var(--duration-fast), background var(--duration-fast), border-color var(--duration-fast), transform var(--duration-fast) var(--ease-out-quart);
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.exam-btn:hover {
  background: var(--red-50);
  border-color: var(--red-200);
}

.exam-btn-icon {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}

/* ===== LANDMARKS ===== */
.landmark-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.landmark-mini {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 16/10;
}

.landmark-mini img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.landmark-mini:hover img {
  transform: scale(1.05);
}

.landmark-mini span {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-2) var(--space-3);
  background: linear-gradient(transparent, rgba(0,0,0,0.6));
  color: var(--text-on-dark);
  font-size: 0.75rem;
  font-weight: 600;
}

/* ===== QUICK LINKS ===== */
.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-5) var(--space-3);
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: color var(--duration-fast), background var(--duration-fast), border-color var(--duration-fast), transform var(--duration-fast) var(--ease-out-quart);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.quick-item:hover {
  background: var(--surface-card);
  border-color: var(--border-default);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.quick-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .card-news, .card-forum, .card-exam, .card-landmark, .card-quick {
    grid-column: 1;
    grid-row: auto;
  }
  .stats-row { grid-template-columns: repeat(2, 1fr); }
  .greeting { flex-direction: column; gap: var(--space-4); text-align: center; }
  .greeting-stats { justify-content: center; }
  .g-stat { text-align: center; }
}

@media (max-width: 640px) {
  .stats-row { grid-template-columns: 1fr 1fr; }
}
</style>
