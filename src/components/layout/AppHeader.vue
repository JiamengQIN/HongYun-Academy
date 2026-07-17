<template>
  <header class="app-header" :class="{ scrolled: isScrolled }">
    <div class="header-inner">
      <router-link to="/" class="header-logo">
        <img src="@/assets/logos/logo.svg" alt="" class="logo-icon" />
        <span class="logo-text">红韵学堂</span>
      </router-link>

      <nav class="header-nav" :class="{ open: menuOpen }">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: isActive(item.path) }"
          @click="menuOpen = false"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="header-actions">
        <!-- 搜索 -->
        <div class="search-wrap" :class="{ expanded: searchOpen }">
          <button class="icon-btn" @click="toggleSearch" title="搜索">
            <el-icon :size="17"><Search /></el-icon>
          </button>
          <div class="search-input-wrap">
            <el-input
              ref="searchInputRef"
              v-model="searchQuery"
              placeholder="搜索新闻、帖子、地标..."
              size="small"
              clearable
              @keyup.enter="doSearch"
              @keyup.escape="searchOpen = false"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>
        </div>

        <!-- 消息通知 -->
        <div class="dropdown-wrap" v-click-outside="() => notifOpen = false">
          <button class="icon-btn" :class="{ active: notifOpen }" @click="notifOpen = !notifOpen" title="消息通知">
            <el-icon :size="17"><Bell /></el-icon>
            <span class="badge" v-if="unreadCount > 0">{{ unreadCount }}</span>
          </button>
          <transition name="dropdown">
            <div v-if="notifOpen" class="dropdown-panel notif-panel">
              <div class="dropdown-header">
                <span>消息通知</span>
                <button class="link-btn" @click="markAllRead">全部已读</button>
              </div>
              <div class="notif-list">
                <div
                  v-for="n in notifications"
                  :key="n.id"
                  class="notif-item"
                  :class="{ unread: !n.read }"
                  @click="goNotif(n)"
                >
                  <div class="notif-dot" v-if="!n.read"></div>
                  <div class="notif-content">
                    <p>{{ n.text }}</p>
                    <span>{{ n.time }}</span>
                  </div>
                </div>
              </div>
              <router-link to="/profile?tab=notifications" class="dropdown-footer" @click="notifOpen = false">
                查看全部通知
              </router-link>
            </div>
          </transition>
        </div>

        <div class="action-divider"></div>

        <!-- 用户菜单 -->
        <div class="dropdown-wrap" v-click-outside="() => userOpen = false">
          <button class="user-avatar-btn" @click="userOpen = !userOpen">
            <img src="https://api.dicebear.com/7.x/thumbs/svg?seed=guest" alt="用户" />
          </button>
          <transition name="dropdown">
            <div v-if="userOpen" class="dropdown-panel user-panel">
              <div class="user-panel-header">
                <img src="https://api.dicebear.com/7.x/thumbs/svg?seed=guest" alt="" class="user-panel-avatar" />
                <div>
                  <span class="user-panel-name">红色学者</span>
                  <span class="user-panel-role">勤奋学习者</span>
                </div>
              </div>
              <div class="user-menu-list">
                <router-link to="/profile" class="user-menu-item" @click="userOpen = false">
                  <el-icon><User /></el-icon> 个人中心
                </router-link>
                <router-link to="/profile?tab=favorites" class="user-menu-item" @click="userOpen = false">
                  <el-icon><Star /></el-icon> 我的收藏
                </router-link>
                <router-link to="/profile?tab=settings" class="user-menu-item" @click="userOpen = false">
                  <el-icon><Setting /></el-icon> 账号设置
                </router-link>
              </div>
              <div class="user-menu-divider"></div>
              <button class="user-menu-item logout" @click="handleLogout">
                <el-icon><SwitchButton /></el-icon> 退出登录
              </button>
            </div>
          </transition>
        </div>
      </div>

      <button class="mobile-toggle" @click="menuOpen = !menuOpen" aria-label="菜单">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const isScrolled = ref(false)
const menuOpen = ref(false)

// Search
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInputRef = ref(null)

const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    setTimeout(() => searchInputRef.value?.focus(), 100)
  }
}

const doSearch = () => {
  if (searchQuery.value.trim()) {
    ElMessage.info(`搜索：${searchQuery.value}`)
    searchOpen.value = false
    searchQuery.value = ''
  }
}

// Notifications
const notifOpen = ref(false)
const notifications = ref([
  { id: 1, text: '爱国青年 赞了你的帖子「打卡周邓纪念馆」', time: '10分钟前', read: false, postId: 1 },
  { id: 2, text: '学习委员 回复了你的帖子', time: '1小时前', read: false, postId: 1 },
  { id: 3, text: '恭喜你完成连续7天学习打卡！', time: '今天 09:00', read: false, postId: null },
  { id: 4, text: '奋斗的蜗牛 赞了你的回复', time: '昨天', read: true, postId: 2 },
  { id: 5, text: '2026年天津市公务员考试公告已发布', time: '昨天', read: true, postId: null },
])

const unreadCount = ref(3)

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
  unreadCount.value = 0
}

const goNotif = (n) => {
  n.read = true
  unreadCount.value = Math.max(0, unreadCount.value - 1)
  notifOpen.value = false
  if (n.postId) router.push(`/forum/${n.postId}`)
}

// User menu
const userOpen = ref(false)

const handleLogout = () => {
  userOpen.value = false
  ElMessage.success('已退出登录')
  router.push('/')
}

// Nav
const navItems = [
  { path: '/home', label: '首页', icon: 'HomeFilled' },
  { path: '/news', label: '新闻资讯', icon: 'Document' },
  { path: '/exam', label: '考公学习', icon: 'Reading' },
  { path: '/forum', label: '论坛讨论', icon: 'ChatDotRound' },
  { path: '/landmarks', label: '红色地标', icon: 'MapLocation' },
]

const isActive = (path) => {
  if (path === '/home') return route.path === '/home'
  return route.path.startsWith(path)
}

// Scroll
const onScroll = () => { isScrolled.value = window.scrollY > 10 }

// Click outside directive
const vClickOutside = {
  mounted(el, binding) {
    el._clickOutside = (e) => {
      if (!el.contains(e.target)) binding.value()
    }
    document.addEventListener('click', el._clickOutside)
  },
  unmounted(el) {
    document.removeEventListener('click', el._clickOutside)
  }
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--nav-height);
  background: rgba(250, 250, 250, 0.82);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  transition: box-shadow var(--duration-normal) var(--ease-out-expo);
}

.app-header.scrolled {
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--border-subtle);
}

.header-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--space-6);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
}

/* Logo */
.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon { width: 32px; height: 32px; border-radius: 8px; }

.logo-text {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: 0.05em;
}

/* Nav */
.header-nav {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: color var(--duration-fast), background var(--duration-fast);
}

.nav-link:hover { color: var(--text-primary); background: var(--surface-sunken); }
.nav-link.active { color: var(--accent); background: var(--red-50); font-weight: 600; }
.nav-link .el-icon { font-size: 16px; }

/* ===== ACTIONS ===== */
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
}

/* Icon Button */
.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.icon-btn:hover, .icon-btn.active {
  color: var(--text-primary);
  background: var(--surface-sunken);
  border-color: var(--border-subtle);
}

/* Badge */
.badge {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: var(--accent);
  color: white;
  font-size: 0.5625rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--surface-card);
  line-height: 1;
}

/* Search */
.search-wrap {
  display: flex;
  align-items: center;
  position: relative;
}

.search-input-wrap {
  width: 0;
  overflow: hidden;
  transition: width 0.3s var(--ease-out-expo), opacity 0.2s;
  opacity: 0;
}

.search-wrap.expanded .search-input-wrap {
  width: 220px;
  opacity: 1;
  margin-left: var(--space-2);
}

.search-wrap.expanded .icon-btn {
  color: var(--accent);
  background: var(--red-50);
  border-color: var(--red-200);
}

:deep(.search-input-wrap .el-input__wrapper) {
  border-radius: var(--radius-sm);
  box-shadow: 0 0 0 1px var(--border-default);
}

/* Divider */
.action-divider {
  width: 1px;
  height: 24px;
  background: var(--border-default);
  margin: 0 var(--space-1);
}

/* User Avatar Button */
.user-avatar-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--border-default);
  cursor: pointer;
  transition: border-color var(--duration-fast);
  background: none;
  padding: 0;
}

.user-avatar-btn:hover { border-color: var(--accent); }

.user-avatar-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ===== DROPDOWN ===== */
.dropdown-wrap {
  position: relative;
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  z-index: 100;
  min-width: 280px;
}

.dropdown-enter-active { transition: all 0.2s var(--ease-out-expo); }
.dropdown-leave-active { transition: all 0.15s ease-in; }
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.96);
}

/* Notification Panel */
.dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-subtle);
}

.dropdown-header span {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}

.link-btn {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
}

.link-btn:hover { color: var(--accent-hover); }

.notif-list {
  max-height: 320px;
  overflow-y: auto;
}

.notif-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-5);
  cursor: pointer;
  transition: background var(--duration-fast);
}

.notif-item:hover { background: var(--surface-sunken); }

.notif-item.unread { background: var(--red-50); }
.notif-item.unread:hover { background: var(--red-100); }

.notif-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
  margin-top: 6px;
}

.notif-content p {
  font-size: 0.8125rem;
  color: var(--text-primary);
  line-height: 1.5;
  margin-bottom: 2px;
}

.notif-content span {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.dropdown-footer {
  display: block;
  text-align: center;
  padding: var(--space-3);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  border-top: 1px solid var(--border-subtle);
  transition: background var(--duration-fast);
}

.dropdown-footer:hover { background: var(--surface-sunken); }

/* User Menu Panel */
.notif-panel { min-width: 300px; }
.user-panel { min-width: 220px; }

.user-panel-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-subtle);
}

.user-panel-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
}

.user-panel-name {
  display: block;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}

.user-panel-role {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.user-menu-list {
  padding: var(--space-2) 0;
}

.user-menu-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-5);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  cursor: pointer;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  transition: all var(--duration-fast);
}

.user-menu-item:hover {
  color: var(--text-primary);
  background: var(--surface-sunken);
}

.user-menu-item.logout { color: var(--error); }
.user-menu-item.logout:hover { background: var(--red-50); }

.user-menu-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: var(--space-1) 0;
}

/* Mobile */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
}

.mobile-toggle span {
  width: 22px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 1px;
}

@media (max-width: 768px) {
  .header-nav, .header-actions { display: none; }
  .mobile-toggle { display: flex; }
}
</style>
