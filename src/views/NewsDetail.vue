<template>
  <div class="detail-page" v-if="news">
    <div class="container">
      <div class="detail-layout">
        <!-- 主内容区 -->
        <article class="article-main">
          <button class="back-btn" @click="$router.push('/news')">
            <el-icon><ArrowLeft /></el-icon> 返回列表
          </button>

          <header class="article-header">
            <span class="news-cat">{{ news.category }}</span>
            <h1>{{ news.title }}</h1>
            <div class="article-meta">
              <span>{{ news.date }}</span>
              <span>{{ news.views }} 次阅读</span>
              <span v-if="news.isHot" class="meta-hot">热门</span>
            </div>
          </header>

          <div class="article-cover">
            <img :src="news.cover" :alt="news.title" />
          </div>

          <!-- 视频区 -->
          <div v-if="news.hasVideo" class="video-section">
            <div class="video-player">
              <div class="video-placeholder">
                <el-icon :size="48"><VideoPlay /></el-icon>
                <p>视频内容</p>
              </div>
            </div>
          </div>

          <!-- 文章正文 -->
          <div class="article-content" ref="contentRef" v-html="news.content"></div>

          <!-- 互动操作栏 -->
          <div class="interaction-bar">
            <button class="interact-btn" :class="{ active: liked }" @click="liked = !liked">
              <el-icon><Pointer /></el-icon>
              <span>{{ liked ? '已点赞' : '点赞' }}</span>
            </button>
            <button class="interact-btn" :class="{ active: favorited }" @click="favorited = !favorited">
              <el-icon><Star /></el-icon>
              <span>{{ favorited ? '已收藏' : '收藏' }}</span>
            </button>
            <button class="interact-btn" @click="handleShare">
              <el-icon><Share /></el-icon>
              <span>分享</span>
            </button>
          </div>
        </article>

        <!-- 右侧目录导航 -->
        <aside class="article-aside">
          <div class="toc-card" :class="{ sticky: true }">
            <h3>文章目录</h3>
            <nav class="toc-nav">
              <a
                v-for="(h, i) in tocItems"
                :key="i"
                class="toc-item"
                :class="{ active: activeToc === i }"
                @click="scrollToHeading(i)"
              >
                {{ h.text }}
              </a>
              <a v-if="tocItems.length === 0" class="toc-item active">正文内容</a>
            </nav>
          </div>
        </aside>
      </div>

      <!-- 相关推荐 -->
      <section class="related-section">
        <h2 class="section-title">相关推荐</h2>
        <div class="related-grid">
          <div
            v-for="item in relatedNews"
            :key="item.id"
            class="related-card"
            @click="$router.push(`/news/${item.id}`)"
          >
            <img :src="item.cover" :alt="item.title" class="related-img" />
            <div class="related-body">
              <span class="news-cat">{{ item.category }}</span>
              <h3>{{ item.title }}</h3>
              <span class="related-meta">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- 图片灯箱 -->
    <el-dialog v-model="lightboxVisible" width="80%" center destroy-on-close>
      <img :src="lightboxSrc" style="width: 100%; border-radius: var(--radius-md);" />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, VideoPlay, Pointer, Star, Share } from '@element-plus/icons-vue'
import { useNewsStore } from '@/stores'
import { ElMessage } from 'element-plus'

const route = useRoute()
const newsStore = useNewsStore()

const news = computed(() => newsStore.getNewsById(route.params.id))
const relatedNews = computed(() =>
  newsStore.newsList.filter(n => n.id !== news.value?.id).slice(0, 3)
)

const liked = ref(false)
const favorited = ref(false)
const contentRef = ref(null)

// Lightbox
const lightboxVisible = ref(false)
const lightboxSrc = ref('')

// TOC
const tocItems = ref([])
const activeToc = ref(0)

const buildToc = () => {
  nextTick(() => {
    if (!contentRef.value) return
    const headings = contentRef.value.querySelectorAll('h2, h3, p')
    tocItems.value = Array.from(headings).slice(0, 5).map((el, i) => ({
      text: el.textContent.slice(0, 20) + (el.textContent.length > 20 ? '...' : ''),
      el
    }))
  })
}

const scrollToHeading = (i) => {
  activeToc.value = i
  const el = tocItems.value[i]?.el
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const handleShare = () => {
  ElMessage.success('链接已复制到剪贴板')
}

// Image click handler for lightbox
const setupImageLightbox = () => {
  nextTick(() => {
    if (!contentRef.value) return
    contentRef.value.addEventListener('click', (e) => {
      if (e.target.tagName === 'IMG') {
        lightboxSrc.value = e.target.src
        lightboxVisible.value = true
      }
    })
  })
}

onMounted(() => {
  buildToc()
  setupImageLightbox()
})
</script>

<style scoped>
.detail-page { padding: var(--space-6) 0 var(--space-16); }

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: var(--space-8);
  margin-bottom: var(--space-12);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--space-6);
  transition: color var(--duration-fast);
}

.back-btn:hover { color: var(--text-primary); }

/* Article Header */
.article-header { margin-bottom: var(--space-6); }

.news-cat {
  display: inline-block;
  padding: 4px 12px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-xs);
  margin-bottom: var(--space-3);
}

.article-header h1 {
  font-size: 1.75rem;
  font-weight: 900;
  line-height: 1.4;
  margin-bottom: var(--space-3);
}

.article-meta {
  display: flex;
  gap: var(--space-4);
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

.meta-hot { color: var(--accent); font-weight: 600; }

/* Cover */
.article-cover {
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-8);
}

.article-cover img { width: 100%; height: 360px; object-fit: cover; }

/* Video */
.video-section { margin-bottom: var(--space-8); }

.video-player {
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.video-placeholder {
  background: var(--zinc-900);
  height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  color: rgba(255,255,255,0.5);
}

.video-placeholder p { font-size: 1rem; }

/* Content */
.article-content {
  font-size: 1.0625rem;
  line-height: 1.9;
  color: var(--text-primary);
  margin-bottom: var(--space-8);
}

.article-content :deep(p) { margin-bottom: var(--space-5); }

.article-content :deep(img) {
  border-radius: var(--radius-md);
  margin: var(--space-4) 0;
  cursor: pointer;
  transition: opacity var(--duration-fast);
}

.article-content :deep(img:hover) { opacity: 0.9; }

/* Interaction Bar */
.interaction-bar {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-5) 0;
  border-top: 1px solid var(--border-default);
}

.interact-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.interact-btn:hover { color: var(--text-primary); border-color: var(--border-default); }

.interact-btn.active {
  color: var(--accent);
  background: var(--red-50);
  border-color: var(--red-200);
}

/* TOC Sidebar */
.article-aside { position: relative; }

.toc-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.toc-card.sticky {
  position: sticky;
  top: calc(var(--nav-height) + var(--space-6));
}

.toc-card h3 {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-3);
}

.toc-nav { display: flex; flex-direction: column; gap: 2px; }

.toc-item {
  display: block;
  padding: 6px 10px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  border-left: 2px solid transparent;
  cursor: pointer;
  transition: all var(--duration-fast);
  text-decoration: none;
}

.toc-item:hover { color: var(--text-primary); }

.toc-item.active {
  color: var(--accent);
  border-left-color: var(--accent);
  background: var(--red-50);
  font-weight: 500;
}

/* Related Section */
.related-section {
  padding-top: var(--space-8);
  border-top: 1px solid var(--border-default);
}

.section-title {
  font-size: 1.375rem;
  font-weight: 800;
  margin-bottom: var(--space-6);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

.related-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--duration-normal);
}

.related-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
.related-card:hover .related-img { transform: scale(1.05); }

.related-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  transition: transform 0.4s;
}

.related-body { padding: var(--space-4) var(--space-5); }
.related-body .news-cat { margin-bottom: var(--space-2); }

.related-body h3 {
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: var(--space-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-meta { font-size: 0.75rem; color: var(--text-tertiary); }

@media (max-width: 1024px) {
  .detail-layout { grid-template-columns: 1fr; }
  .article-aside { display: none; }
  .related-grid { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .article-cover img, .video-placeholder { height: 220px; }
  .interaction-bar { flex-wrap: wrap; }
}
</style>
