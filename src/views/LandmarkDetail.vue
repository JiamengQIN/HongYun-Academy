<template>
  <div class="detail-page" v-if="landmark">
    <div class="container">
      <button class="back-btn" @click="$router.push('/landmarks')">
        <el-icon><ArrowLeft /></el-icon> 返回地图
      </button>

      <!-- 封面+基础信息 -->
      <div class="hero-section">
        <div class="hero-cover">
          <img :src="landmark.cover" :alt="landmark.name" />
          <div class="hero-overlay">
            <span class="hero-cat">{{ landmark.category }}</span>
            <h1>{{ landmark.name }}</h1>
            <p class="hero-addr"><el-icon><Location /></el-icon> {{ landmark.address }}</p>
          </div>
        </div>
        <div class="hero-actions">
          <button class="btn-primary btn-lg" @click="$router.push(`/landmarks/${landmark.id}/vr`)">
            VR全景漫游
          </button>
          <button class="btn-secondary btn-lg" @click="toggleFav">
            {{ favorited ? '已收藏' : '收藏' }}
          </button>
        </div>
      </div>

      <!-- 信息卡片 -->
      <div class="info-cards">
        <div class="info-card">
          <el-icon><Clock /></el-icon>
          <div>
            <span class="info-label">开放时间</span>
            <span class="info-value">{{ landmark.openTime }}</span>
          </div>
        </div>
        <div class="info-card">
          <el-icon><Ticket /></el-icon>
          <div>
            <span class="info-label">门票信息</span>
            <span class="info-value">{{ landmark.ticketInfo }}</span>
          </div>
        </div>
        <div class="info-card">
          <el-icon><Location /></el-icon>
          <div>
            <span class="info-label">地址</span>
            <span class="info-value">{{ landmark.address }}</span>
          </div>
        </div>
      </div>

      <!-- 简介 -->
      <div class="section-card">
        <h2 class="section-title"><span class="title-bar"></span>地标简介</h2>
        <p class="section-text">{{ landmark.description }}</p>
      </div>

      <!-- 历史 -->
      <div class="section-card">
        <h2 class="section-title"><span class="title-bar"></span>历史沿革</h2>
        <p class="section-text">{{ landmark.history }}</p>
      </div>

      <!-- 亮点 -->
      <div class="section-card">
        <h2 class="section-title"><span class="title-bar"></span>参观亮点</h2>
        <div class="highlights-grid">
          <div v-for="(h, i) in landmark.highlights" :key="i" class="highlight-item">
            <span class="highlight-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span>{{ h }}</span>
          </div>
        </div>
      </div>

      <!-- 图片展廊 -->
      <div class="section-card">
        <h2 class="section-title"><span class="title-bar"></span>图片展廊</h2>
        <div class="gallery-grid">
          <img v-for="(img, i) in landmark.images" :key="i" :src="img" class="gallery-img" @click="openLightbox(img)" />
        </div>
      </div>

      <!-- 相关新闻 -->
      <div class="section-card" v-if="relatedNews.length > 0">
        <h2 class="section-title"><span class="title-bar"></span>相关新闻</h2>
        <div class="related-grid">
          <div v-for="n in relatedNews" :key="n.id" class="related-card" @click="$router.push(`/news/${n.id}`)">
            <img :src="n.cover" class="related-img" />
            <div class="related-body">
              <h4>{{ n.title }}</h4>
              <span>{{ n.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="lightboxVisible" width="80%" center destroy-on-close>
      <img :src="lightboxSrc" style="width:100%;border-radius:var(--radius-md);" />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, Location, Clock, Ticket } from '@element-plus/icons-vue'
import { useLandmarkStore, useNewsStore } from '@/stores'
import { ElMessage } from 'element-plus'

const route = useRoute()
const landmarkStore = useLandmarkStore()
const newsStore = useNewsStore()

const landmark = computed(() => landmarkStore.getLandmarkById(route.params.id))
const relatedNews = computed(() => {
  if (!landmark.value) return []
  return landmark.value.relatedNews.map(id => newsStore.getNewsById(id)).filter(Boolean)
})

const favorited = ref(false)
const lightboxVisible = ref(false)
const lightboxSrc = ref('')

const toggleFav = () => { favorited.value = !favorited.value; ElMessage.success(favorited.value ? '已收藏' : '已取消') }
const openLightbox = (src) => { lightboxSrc.value = src; lightboxVisible.value = true }
</script>

<style scoped>
.detail-page { padding: var(--space-6) 0 var(--space-16); }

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

/* Hero */
.hero-section { margin-bottom: var(--space-6); }

.hero-cover {
  position: relative;
  height: 360px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  margin-bottom: var(--space-5);
}

.hero-cover img { width: 100%; height: 100%; object-fit: cover; }

.hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 48px 32px 28px;
  background: linear-gradient(transparent, rgba(0,0,0,0.75));
  color: white;
}

.hero-cat {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(4px);
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.hero-overlay h1 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-2); }
.hero-addr { display: flex; align-items: center; gap: 4px; font-size: 0.875rem; opacity: 0.8; }

.hero-actions { display: flex; gap: var(--space-3); }

/* Info Cards */
.info-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.info-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
}

.info-card .el-icon { font-size: 20px; color: var(--accent); flex-shrink: 0; }
.info-label { display: block; font-size: 0.6875rem; color: var(--text-tertiary); margin-bottom: 2px; }
.info-value { font-size: 0.8125rem; font-weight: 600; }

/* Section Cards */
.section-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  margin-bottom: var(--space-5);
}

.section-title {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 1.125rem;
  font-weight: 800;
  margin-bottom: var(--space-5);
}

.title-bar {
  width: 4px;
  height: 20px;
  background: var(--accent);
  border-radius: 2px;
}

.section-text { font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.9; }

/* Highlights */
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--surface-sunken);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
}

.highlight-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
  opacity: 0.5;
}

/* Gallery */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-3);
}

.gallery-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: transform 0.3s;
}

.gallery-img:hover { transform: scale(1.02); }

/* Related */
.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--space-4);
}

.related-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  background: var(--surface-sunken);
  transition: all 0.3s;
}

.related-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-sm); }

.related-img { width: 100%; height: 130px; object-fit: cover; }
.related-body { padding: var(--space-3) var(--space-4); }
.related-body h4 { font-size: 0.8125rem; font-weight: 600; line-height: 1.4; margin-bottom: 4px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.related-body span { font-size: 0.6875rem; color: var(--text-tertiary); }

@media (max-width: 768px) {
  .hero-cover { height: 220px; }
  .info-cards { grid-template-columns: 1fr; }
  .highlights-grid { grid-template-columns: 1fr; }
}
</style>
