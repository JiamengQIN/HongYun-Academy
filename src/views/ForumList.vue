<template>
  <div class="forum-page">
    <div class="container">
      <div class="page-header">
        <div>
          <h1>论坛讨论</h1>
          <p>与志同道合的朋友交流学习心得</p>
        </div>
        <button class="btn-primary" @click="$router.push('/forum/create')">
          <el-icon><EditPen /></el-icon> 发帖
        </button>
      </div>

      <div class="forum-layout">
        <!-- 侧边筛选 -->
        <aside class="forum-sidebar">
          <div class="filter-group">
            <h3>帖子类型</h3>
            <button
              v-for="tab in typeTabs"
              :key="tab.value"
              class="filter-btn"
              :class="{ active: activeType === tab.value }"
              @click="activeType = tab.value"
            >
              {{ tab.label }}
              <span class="filter-count">{{ tab.count }}</span>
            </button>
          </div>
          <div class="filter-group">
            <h3>热门标签</h3>
            <div class="tag-cloud">
              <span v-for="tag in hotTags" :key="tag" class="tag-item" @click="filterByTag(tag)"># {{ tag }}</span>
            </div>
          </div>
        </aside>

        <!-- 帖子列表 -->
        <div class="forum-posts">
          <div
            v-for="post in filteredPosts"
            :key="post.id"
            class="post-card"
            @click="$router.push(`/forum/${post.id}`)"
          >
            <div class="post-header">
              <img :src="post.avatar" :alt="post.author" class="post-avatar" />
              <div class="post-author-info">
                <span class="post-author">{{ post.author }}</span>
                <span class="post-date">{{ post.date }}</span>
              </div>
              <span class="post-type-tag" :class="post.type">{{ typeLabels[post.type] }}</span>
            </div>

            <h3 class="post-title">{{ post.title }}</h3>
            <p class="post-preview">{{ post.content }}</p>

            <div v-if="post.images.length > 0" class="post-thumbs">
              <img v-for="(img, i) in post.images.slice(0, 3)" :key="i" :src="img" class="thumb" />
              <span v-if="post.images.length > 3" class="thumb-more">+{{ post.images.length - 3 }}</span>
            </div>

            <div class="post-tags">
              <span v-for="tag in post.tags" :key="tag" class="tag"># {{ tag }}</span>
            </div>

            <div class="post-footer">
              <span class="footer-stat"><el-icon><Pointer /></el-icon> {{ post.likes }}</span>
              <span class="footer-stat"><el-icon><ChatDotRound /></el-icon> {{ post.replies.length }}</span>
              <span class="footer-stat"><el-icon><View /></el-icon> {{ post.views }}</span>
            </div>
          </div>

          <el-empty v-if="filteredPosts.length === 0" description="暂无帖子" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { EditPen, Pointer, ChatDotRound, View } from '@element-plus/icons-vue'
import { useForumStore } from '@/stores'

const forumStore = useForumStore()
const activeType = ref('all')

const typeTabs = computed(() => [
  { value: 'all', label: '全部', count: forumStore.posts.length },
  { value: 'text', label: '文字帖', count: forumStore.posts.filter(p => p.type === 'text').length },
  { value: 'image', label: '图片帖', count: forumStore.posts.filter(p => p.type === 'image').length },
  { value: 'video', label: '视频帖', count: forumStore.posts.filter(p => p.type === 'video').length },
])

const typeLabels = { text: '文字', image: '图文', video: '视频' }

const filteredPosts = computed(() => {
  if (activeType.value === 'all') return forumStore.posts
  return forumStore.posts.filter(p => p.type === activeType.value)
})

const hotTags = ['红色文化', '考公经验', '天津地标', '时政热点', '学习方法']

const filterByTag = (tag) => {
  // Simple filter - could be enhanced
  activeType.value = 'all'
}
</script>

<style scoped>
.forum-page { padding: var(--space-6) 0 var(--space-16); }

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-6);
}

.page-header h1 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-1); }
.page-header p { font-size: 0.875rem; color: var(--text-secondary); }

/* Layout */
.forum-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--space-6);
}

/* Sidebar */
.forum-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.filter-group h3 {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-3);
}

.filter-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 12px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--duration-fast);
  margin-bottom: 2px;
}

.filter-btn:hover { color: var(--text-primary); background: var(--surface-sunken); }

.filter-btn.active {
  color: var(--accent);
  background: var(--red-50);
  font-weight: 600;
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tag-item {
  padding: 4px 10px;
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--text-tertiary);
  background: var(--surface-sunken);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.tag-item:hover { color: var(--accent); background: var(--red-50); }

/* Posts */
.forum-posts {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.post-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.post-card:hover {
  border-color: var(--red-200);
  box-shadow: var(--shadow-sm);
}

.post-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.post-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--surface-sunken);
  flex-shrink: 0;
}

.post-author-info { flex: 1; }

.post-author {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.post-date {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.post-type-tag {
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.625rem;
  font-weight: 600;
}

.post-type-tag.text { background: rgba(16,185,129,0.1); color: var(--success); }
.post-type-tag.image { background: rgba(92,107,192,0.1); color: #5C6BC0; }
.post-type-tag.video { background: var(--red-50); color: var(--accent); }

.post-title {
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: var(--space-2);
}

.post-preview {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: var(--space-3);
  white-space: pre-line;
}

.post-thumbs {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.thumb {
  width: 100px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.thumb-more {
  width: 100px;
  height: 72px;
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-tertiary);
}

.post-tags {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  flex-wrap: wrap;
}

.tag {
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--success);
}

.post-footer {
  display: flex;
  gap: var(--space-5);
  padding-top: var(--space-3);
  border-top: 1px solid var(--border-subtle);
}

.footer-stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

@media (max-width: 768px) {
  .forum-layout { grid-template-columns: 1fr; }
  .forum-sidebar { display: none; }
}
</style>
