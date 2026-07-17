<template>
  <div class="profile-page">
    <div class="container">

      <!-- ===== PROFILE HEADER ===== -->
      <div class="profile-header">
        <div class="profile-avatar-wrap">
          <img src="https://api.dicebear.com/7.x/thumbs/svg?seed=guest" alt="头像" class="profile-avatar" />
          <button class="avatar-edit" title="更换头像">
            <el-icon :size="14"><Camera /></el-icon>
          </button>
        </div>
        <div class="profile-info">
          <h1 class="profile-name">
            <span v-if="!editingName">{{ user.name }}</span>
            <el-input v-else v-model="nameInput" size="small" style="width: 200px;" @keyup.enter="saveName" />
            <button class="edit-btn" @click="toggleEditName">
              <el-icon :size="14"><EditPen /></el-icon>
            </button>
          </h1>
          <p class="profile-signature">{{ user.signature }}</p>
          <div class="profile-meta">
            <span>注册于 {{ user.registerDate }}</span>
            <span>·</span>
            <span>已学习 {{ user.studyDays }} 天</span>
            <span>·</span>
            <span class="meta-badge">{{ user.badge }}</span>
          </div>
        </div>
        <div class="profile-stats-mini">
          <div class="ps-item" v-for="s in profileStats" :key="s.label">
            <span class="ps-num">{{ s.value }}</span>
            <span class="ps-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <!-- ===== TAB NAVIGATION ===== -->
      <div class="profile-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-btn"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          <el-icon :size="16"><component :is="tab.icon" /></el-icon>
          {{ tab.label }}
        </button>
      </div>

      <!-- ===== TAB CONTENT ===== -->
      <div class="tab-content">

        <!-- 学习数据看板 -->
        <div v-if="activeTab === 'dashboard'" class="tab-panel">
          <div class="dash-grid">
            <div class="dash-card" v-for="d in dashStats" :key="d.label">
              <span class="dash-value">{{ d.value }}</span>
              <span class="dash-label">{{ d.label }}</span>
              <div class="dash-bar">
                <div class="dash-bar-fill" :style="{ width: d.percent + '%', background: d.color }"></div>
              </div>
            </div>
          </div>
          <div class="dash-chart-card">
            <h3>近7天学习趋势</h3>
            <div class="mini-chart">
              <div v-for="(v, i) in weekData" :key="i" class="chart-bar-group">
                <div class="chart-bar" :style="{ height: (v / maxWeek * 100) + '%' }"></div>
                <span class="chart-label">{{ weekLabels[i] }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 个人信息编辑 -->
        <div v-if="activeTab === 'info'" class="tab-panel">
          <div class="form-card">
            <h3>基本信息</h3>
            <el-form label-width="80px" label-position="left">
              <el-form-item label="昵称">
                <el-input v-model="user.name" />
              </el-form-item>
              <el-form-item label="签名">
                <el-input v-model="user.signature" type="textarea" :rows="2" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="user.phone" placeholder="未绑定" />
              </el-form-item>
              <el-form-item label="邮箱">
                <el-input v-model="user.email" placeholder="未绑定" />
              </el-form-item>
              <el-form-item label="地区">
                <el-input v-model="user.location" placeholder="天津市" />
              </el-form-item>
              <el-form-item>
                <button class="btn-primary" @click="saveProfile">保存修改</button>
              </el-form-item>
            </el-form>
          </div>
        </div>

        <!-- 我的收藏 -->
        <div v-if="activeTab === 'favorites'" class="tab-panel">
          <div class="fav-tabs">
            <button v-for="ft in favTabs" :key="ft.key" class="btn-pill" :class="{ active: favType === ft.key }" @click="favType = ft.key">{{ ft.label }}</button>
          </div>
          <div v-if="favType === 'news'" class="fav-list">
            <div v-for="n in favNews" :key="n.id" class="fav-item" @click="$router.push(`/news/${n.id}`)">
              <img :src="n.cover" class="fav-thumb" />
              <div class="fav-info">
                <h4>{{ n.title }}</h4>
                <span>{{ n.category }} · {{ n.date }}</span>
              </div>
              <el-icon class="fav-arrow"><ArrowRight /></el-icon>
            </div>
          </div>
          <div v-if="favType === 'posts'" class="fav-list">
            <div v-for="p in favPosts" :key="p.id" class="fav-item" @click="$router.push(`/forum/${p.id}`)">
              <div class="fav-info">
                <h4>{{ p.title }}</h4>
                <span>{{ p.author }} · {{ p.likes }}赞</span>
              </div>
              <el-icon class="fav-arrow"><ArrowRight /></el-icon>
            </div>
          </div>
          <div v-if="favType === 'landmarks'" class="fav-list">
            <div v-for="lm in favLandmarks" :key="lm.id" class="fav-item" @click="$router.push(`/landmarks/${lm.id}`)">
              <img :src="lm.cover" class="fav-thumb" />
              <div class="fav-info">
                <h4>{{ lm.name }}</h4>
                <span>{{ lm.address }}</span>
              </div>
              <el-icon class="fav-arrow"><ArrowRight /></el-icon>
            </div>
          </div>
        </div>

        <!-- 考公学习记录 -->
        <div v-if="activeTab === 'exam'" class="tab-panel">
          <div class="exam-summary">
            <div class="exam-stat" v-for="es in examStats" :key="es.label">
              <span class="exam-stat-value">{{ es.value }}</span>
              <span class="exam-stat-label">{{ es.label }}</span>
            </div>
          </div>
          <div class="exam-history">
            <h3>最近练习记录</h3>
            <div class="history-list">
              <div v-for="h in examHistory" :key="h.date" class="history-item">
                <div class="history-score" :class="h.score >= 80 ? 'high' : h.score >= 60 ? 'mid' : 'low'">{{ h.score }}%</div>
                <div class="history-info">
                  <span class="history-cat">{{ h.category }}</span>
                  <span class="history-detail">{{ h.correct }}/{{ h.total }}题正确 · {{ h.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 地标打卡记录 -->
        <div v-if="activeTab === 'landmarks'" class="tab-panel">
          <div class="checkin-header">
            <span>已打卡 <strong>{{ checkins.length }}</strong> / {{ totalLandmarks }} 个地标</span>
            <div class="checkin-progress">
              <div class="checkin-bar"><div class="checkin-fill" :style="{ width: (checkins.length / totalLandmarks * 100) + '%' }"></div></div>
            </div>
          </div>
          <div class="checkin-grid">
            <div v-for="c in checkins" :key="c.id" class="checkin-card" @click="$router.push(`/landmarks/${c.id}`)">
              <img :src="c.cover" class="checkin-img" />
              <div class="checkin-info">
                <h4>{{ c.name }}</h4>
                <span>打卡于 {{ c.date }}</span>
              </div>
              <div class="checkin-badge">已打卡</div>
            </div>
          </div>
        </div>

        <!-- 我的论坛动态 -->
        <div v-if="activeTab === 'forum'" class="tab-panel">
          <div class="forum-activity">
            <div v-for="a in forumActivity" :key="a.id" class="activity-item">
              <div class="activity-type" :class="a.type">{{ a.typeLabel }}</div>
              <div class="activity-info">
                <h4 @click="$router.push(`/forum/${a.postId}`)">{{ a.title }}</h4>
                <span>{{ a.date }} · {{ a.likes }}赞 · {{ a.replies }}回复</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 消息通知中心 -->
        <div v-if="activeTab === 'notifications'" class="tab-panel">
          <div class="notif-list">
            <div v-for="n in notifications" :key="n.id" class="notif-item" :class="{ unread: !n.read }">
              <div class="notif-icon" :class="n.type">
                <el-icon :size="16"><component :is="n.icon" /></el-icon>
              </div>
              <div class="notif-content">
                <p>{{ n.text }}</p>
                <span>{{ n.time }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 账号设置 -->
        <div v-if="activeTab === 'settings'" class="tab-panel">
          <div class="settings-section">
            <h3>安全设置</h3>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">修改密码</span>
                <span class="setting-desc">定期更换密码以保障账号安全</span>
              </div>
              <button class="btn-secondary btn-sm">修改</button>
            </div>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">手机号绑定</span>
                <span class="setting-desc">当前：{{ user.phone || '未绑定' }}</span>
              </div>
              <button class="btn-secondary btn-sm">绑定</button>
            </div>
          </div>
          <div class="settings-section">
            <h3>偏好设置</h3>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">消息通知</span>
                <span class="setting-desc">接收回复、点赞等通知</span>
              </div>
              <el-switch v-model="settings.notify" />
            </div>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">邮件提醒</span>
                <span class="setting-desc">重要通知发送到邮箱</span>
              </div>
              <el-switch v-model="settings.email" />
            </div>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">深色模式</span>
                <span class="setting-desc">切换界面主题</span>
              </div>
              <el-switch v-model="settings.dark" />
            </div>
          </div>
          <div class="settings-section danger">
            <h3>危险操作</h3>
            <div class="setting-item">
              <div class="setting-info">
                <span class="setting-label">注销账号</span>
                <span class="setting-desc">永久删除账号及所有数据，不可恢复</span>
              </div>
              <button class="btn-sm" style="color: var(--error); border: 1px solid var(--error); background: transparent; border-radius: var(--radius-sm); padding: 0 16px; height: 32px; cursor: pointer; font-weight: 600; font-size: 0.8125rem;">注销</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ArrowRight, Camera, EditPen, DataAnalysis, User, Star, Reading, MapLocation, ChatDotRound, Bell, Setting } from '@element-plus/icons-vue'
import { useNewsStore, useForumStore, useLandmarkStore } from '@/stores'
import { ElMessage } from 'element-plus'

const newsStore = useNewsStore()
const forumStore = useForumStore()
const landmarkStore = useLandmarkStore()

// ---- User Data ----
const user = reactive({
  name: '红色学者',
  signature: '传承红色基因，赓续精神血脉',
  registerDate: '2026-01-15',
  studyDays: 184,
  badge: '勤奋学习者',
  phone: '',
  email: '',
  location: '天津市',
})

const editingName = ref(false)
const nameInput = ref('')
const toggleEditName = () => {
  if (editingName.value) { saveName() } else { nameInput.value = user.name; editingName.value = true }
}
const saveName = () => { if (nameInput.value.trim()) user.name = nameInput.value.trim(); editingName.value = false }
const saveProfile = () => { ElMessage.success('个人信息已保存') }

const profileStats = [
  { value: '328', label: '累计阅读' },
  { value: '156', label: '刷题数量' },
  { value: '5/8', label: '地标打卡' },
  { value: '23', label: '论坛发帖' },
]

// ---- Tabs ----
const activeTab = ref('dashboard')
const tabs = [
  { key: 'dashboard', label: '学习数据', icon: 'DataAnalysis' },
  { key: 'info', label: '个人信息', icon: 'User' },
  { key: 'favorites', label: '我的收藏', icon: 'Star' },
  { key: 'exam', label: '考公记录', icon: 'Reading' },
  { key: 'landmarks', label: '打卡记录', icon: 'MapLocation' },
  { key: 'forum', label: '论坛动态', icon: 'ChatDotRound' },
  { key: 'notifications', label: '消息通知', icon: 'Bell' },
  { key: 'settings', label: '账号设置', icon: 'Setting' },
]

// ---- Dashboard ----
const dashStats = [
  { label: '累计学习时长', value: '126小时', percent: 72, color: 'var(--accent)' },
  { label: '刷题正确率', value: '78%', percent: 78, color: 'var(--success)' },
  { label: '论坛活跃度', value: '高', percent: 85, color: 'var(--gold-500)' },
  { label: '地标完成度', value: '62.5%', percent: 62.5, color: '#5C6BC0' },
]

const weekData = [45, 62, 38, 75, 55, 80, 68]
const weekLabels = ['一', '二', '三', '四', '五', '六', '日']
const maxWeek = computed(() => Math.max(...weekData))

// ---- Favorites ----
const favType = ref('news')
const favTabs = [
  { key: 'news', label: '新闻' },
  { key: 'posts', label: '帖子' },
  { key: 'landmarks', label: '地标' },
]
const favNews = computed(() => newsStore.newsList.slice(0, 3))
const favPosts = computed(() => forumStore.posts.slice(0, 3))
const favLandmarks = computed(() => landmarkStore.landmarks.slice(0, 3))

// ---- Exam Records ----
const examStats = [
  { label: '总练习次数', value: '42' },
  { label: '总答题数', value: '420' },
  { label: '平均正确率', value: '78%' },
  { label: '最佳成绩', value: '95%' },
]

const examHistory = [
  { category: '时政热点专项', score: 90, correct: 9, total: 10, date: '2026-07-16' },
  { category: '常识判断综合', score: 75, correct: 15, total: 20, date: '2026-07-15' },
  { category: '申论素材练习', score: 85, correct: 17, total: 20, date: '2026-07-14' },
  { category: '判断推理专项', score: 60, correct: 6, total: 10, date: '2026-07-13' },
  { category: '言语理解综合', score: 80, correct: 16, total: 20, date: '2026-07-12' },
]

// ---- Landmark Check-ins ----
const totalLandmarks = 8
const checkins = computed(() =>
  landmarkStore.landmarks.slice(0, 5).map((lm, i) => ({
    ...lm,
    date: `2026-07-${12 + i}`
  }))
)

// ---- Forum Activity ----
const forumActivity = [
  { id: 1, type: 'post', typeLabel: '发帖', title: '打卡周邓纪念馆！强烈推荐大家去看看', postId: 1, date: '2026-07-15', likes: 128, replies: 5 },
  { id: 2, type: 'reply', typeLabel: '回复', title: '考公备考经验分享：时政热点怎么高效复习？', postId: 2, date: '2026-07-14', likes: 3, replies: 0 },
  { id: 3, type: 'post', typeLabel: '发帖', title: '吉鸿昌旧居参观记录', postId: 3, date: '2026-07-13', likes: 89, replies: 2 },
]

// ---- Notifications ----
const notifications = [
  { id: 1, type: 'like', icon: 'Pointer', text: '爱国青年 赞了你的帖子「打卡周邓纪念馆」', time: '10分钟前', read: false },
  { id: 2, type: 'reply', icon: 'ChatDotRound', text: '学习委员 回复了你的帖子「打卡周邓纪念馆」', time: '1小时前', read: false },
  { id: 3, type: 'system', icon: 'Bell', text: '恭喜你完成连续7天学习打卡！', time: '今天 09:00', read: true },
  { id: 4, type: 'like', icon: 'Pointer', text: '奋斗的蜗牛 赞了你的回复', time: '昨天', read: true },
  { id: 5, type: 'system', icon: 'Bell', text: '2026年天津市公务员考试公告已发布，快去看看吧！', time: '昨天', read: true },
]

// ---- Settings ----
const settings = reactive({
  notify: true,
  email: false,
  dark: false,
})
</script>

<style scoped>
.profile-page {
  padding: var(--space-6) 0 var(--space-16);
}

/* ===== PROFILE HEADER ===== */
.profile-header {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-8) var(--space-10);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
}

.profile-avatar-wrap {
  position: relative;
  flex-shrink: 0;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid var(--border-default);
}

.avatar-edit {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent);
  color: white;
  border: 2px solid var(--surface-card);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.profile-info { flex: 1; }

.profile-name {
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-1);
}

.edit-btn {
  background: none;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  padding: 4px;
  border-radius: var(--radius-xs);
  transition: color var(--duration-fast);
}

.edit-btn:hover { color: var(--accent); }

.profile-signature {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: var(--space-2);
}

.profile-meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.meta-badge {
  padding: 2px 8px;
  background: var(--red-50);
  color: var(--accent);
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.6875rem;
}

.profile-stats-mini {
  display: flex;
  gap: var(--space-8);
}

.ps-item { text-align: center; }

.ps-num {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.ps-label {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

/* ===== TABS ===== */
.profile-tabs {
  display: flex;
  gap: var(--space-1);
  padding: var(--space-1);
  background: var(--surface-sunken);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-6);
  overflow-x: auto;
  scrollbar-width: none;
}

.profile-tabs::-webkit-scrollbar { display: none; }

.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--duration-fast);
}

.tab-btn:hover { color: var(--text-primary); }

.tab-btn.active {
  background: var(--surface-card);
  color: var(--accent);
  font-weight: 600;
  box-shadow: var(--shadow-xs);
}

/* ===== TAB CONTENT ===== */
.tab-panel {
  animation: fade-in-up 0.3s var(--ease-out-expo);
}

/* Dashboard */
.dash-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.dash-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.dash-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.dash-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-bottom: var(--space-3);
  display: block;
}

.dash-bar {
  height: 4px;
  background: var(--surface-sunken);
  border-radius: 2px;
  overflow: hidden;
}

.dash-bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 1s var(--ease-out-expo);
}

.dash-chart-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.dash-chart-card h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: var(--space-5);
}

.mini-chart {
  display: flex;
  align-items: flex-end;
  gap: var(--space-4);
  height: 160px;
  padding-bottom: var(--space-5);
}

.chart-bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
}

.chart-bar {
  width: 100%;
  max-width: 40px;
  background: linear-gradient(180deg, var(--accent), var(--red-300));
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  transition: height 0.8s var(--ease-out-expo);
  min-height: 4px;
}

.chart-label {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  margin-top: var(--space-2);
}

/* Form Card */
.form-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  max-width: 560px;
}

.form-card h3 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: var(--space-6);
}

/* Favorites */
.fav-tabs {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
}

.fav-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.fav-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.fav-item:hover {
  border-color: var(--red-200);
  box-shadow: var(--shadow-sm);
}

.fav-thumb {
  width: 72px;
  height: 52px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.fav-info { flex: 1; min-width: 0; }

.fav-info h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fav-info span {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.fav-arrow {
  color: var(--text-tertiary);
  flex-shrink: 0;
}

/* Exam Records */
.exam-summary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.exam-stat {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  text-align: center;
}

.exam-stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.exam-stat-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.exam-history h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: var(--space-4);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.history-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
}

.history-score {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  flex-shrink: 0;
}

.history-score.high { background: rgba(16,185,129,0.1); color: var(--success); }
.history-score.mid { background: rgba(245,158,11,0.1); color: var(--gold-600); }
.history-score.low { background: var(--red-50); color: var(--error); }

.history-cat {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.history-detail {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* Landmark Check-ins */
.checkin-header {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.checkin-progress { flex: 1; max-width: 200px; }

.checkin-bar {
  height: 6px;
  background: var(--surface-sunken);
  border-radius: 3px;
  overflow: hidden;
}

.checkin-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--gold-500));
  border-radius: 3px;
}

.checkin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-4);
}

.checkin-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--duration-fast);
  position: relative;
}

.checkin-card:hover { box-shadow: var(--shadow-sm); }

.checkin-img {
  width: 64px;
  height: 48px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.checkin-info h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.checkin-info span {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.checkin-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  background: rgba(16,185,129,0.1);
  color: var(--success);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}

/* Forum Activity */
.forum-activity {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.activity-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
}

.activity-type {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 600;
  flex-shrink: 0;
}

.activity-type.post { background: var(--red-50); color: var(--accent); }
.activity-type.reply { background: rgba(16,185,129,0.1); color: var(--success); }

.activity-info h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
  margin-bottom: 2px;
}

.activity-info h4:hover { color: var(--accent); }

.activity-info span {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* Notifications */
.notif-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.notif-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  transition: background var(--duration-fast);
}

.notif-item.unread { background: var(--red-50); }

.notif-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.notif-icon.like { background: var(--red-100); color: var(--accent); }
.notif-icon.reply { background: rgba(16,185,129,0.1); color: var(--success); }
.notif-icon.system { background: rgba(59,130,246,0.1); color: var(--info); }

.notif-content p {
  font-size: 0.875rem;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.notif-content span {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* Settings */
.settings-section {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  margin-bottom: var(--space-4);
}

.settings-section h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: var(--space-5);
}

.settings-section.danger h3 { color: var(--error); }

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border-subtle);
}

.setting-item:last-child { border-bottom: none; }

.setting-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.setting-desc {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .dash-grid, .exam-summary { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
    padding: var(--space-6);
  }
  .profile-meta { justify-content: center; flex-wrap: wrap; }
  .profile-stats-mini { justify-content: center; }
  .dash-grid, .exam-summary { grid-template-columns: 1fr 1fr; }
  .profile-tabs { border-radius: var(--radius-md); }
}
</style>
