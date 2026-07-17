<template>
  <div class="news-page">
    <div class="container">
      <div class="page-header">
        <h1>新闻资讯</h1>
        <p>了解时事热点，传承红色基因</p>
      </div>

      <div class="category-bar">
        <button
          v-for="cat in newsStore.categories"
          :key="cat"
          class="cat-btn"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="news-layout">
        <div class="news-featured">
          <div
            v-for="item in featuredNews"
            :key="item.id"
            class="featured-card"
            @click="$router.push(`/news/${item.id}`)"
          >
            <div class="featured-img">
              <img :src="item.cover" :alt="item.title" />
              <span v-if="item.isHot" class="tag-hot">热门</span>
              <span v-if="item.hasVideo" class="tag-video"><el-icon><VideoPlay /></el-icon> 视频</span>
            </div>
            <div class="featured-body">
              <span class="news-cat">{{ item.category }}</span>
              <h2>{{ item.title }}</h2>
              <p>{{ item.summary }}</p>
              <div class="news-meta">
                <span>{{ item.date }}</span>
                <span>{{ formatViews(item.views) }} 阅读</span>
              </div>
            </div>
          </div>
        </div>

        <div class="news-list">
          <div
            v-for="item in listNews"
            :key="item.id"
            class="list-card"
            @click="$router.push(`/news/${item.id}`)"
          >
            <img :src="item.cover" :alt="item.title" class="list-thumb" />
            <div class="list-body">
              <span class="news-cat">{{ item.category }}</span>
              <h3>{{ item.title }}</h3>
              <div class="news-meta">
                <span>{{ item.date }}</span>
                <span>{{ formatViews(item.views) }} 阅读</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <el-empty v-if="filteredNews.length === 0" description="暂无相关新闻" />
    </div>

    <KnowledgeBubble :facts="newsFacts" :interval="20000" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { VideoPlay } from '@element-plus/icons-vue'
import { useNewsStore } from '@/stores'
import KnowledgeBubble from '@/components/games/KnowledgeBubble.vue'

const newsStore = useNewsStore()
const activeCategory = ref('全部')

const filteredNews = computed(() => {
  if (activeCategory.value === '全部') return newsStore.newsList
  return newsStore.newsList.filter(n => n.category === activeCategory.value)
})

const featuredNews = computed(() => filteredNews.value.slice(0, 2))
const listNews = computed(() => filteredNews.value.slice(2))
const formatViews = (v) => v >= 10000 ? (v / 10000).toFixed(1) + '万' : v

const newsFacts = [
  { icon: '📖', title: '历史上的今天', short: '1921年7月，中国共产党第一次全国代表大会在上海召开...', detail: '1921年7月23日，中国共产党第一次全国代表大会在上海法租界望志路106号开幕，标志着中国共产党的正式成立。' },
  { icon: '🏛️', title: '天津红色地标', short: '天津共有128处红色地标，其中全国重点文物保护单位...', detail: '天津是中国共产党开展革命活动的重要城市之一，拥有丰富的红色文化资源。' },
  { icon: '⭐', title: '红色精神', short: '"为中华之崛起而读书"——周恩来', detail: '周恩来12岁时在沈阳东关模范学校读书，当被问到为什么读书时，他坚定地回答："为中华之崛起而读书。"' },
]
</script>

<style scoped>
.news-page { padding: var(--space-6) 0 var(--space-16); }

.page-header { margin-bottom: var(--space-6); }
.page-header h1 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-1); }
.page-header p { font-size: 0.875rem; color: var(--text-secondary); }

.category-bar { display: flex; gap: var(--space-2); margin-bottom: var(--space-6); flex-wrap: wrap; }

.cat-btn {
  padding: 6px 18px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--surface-sunken);
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.cat-btn:hover { color: var(--text-primary); background: var(--surface-card); }

.cat-btn.active {
  color: var(--accent);
  background: var(--surface-card);
  border-color: var(--border-default);
  font-weight: 600;
  box-shadow: var(--shadow-xs);
}

.news-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: var(--space-6);
}

.news-featured { display: flex; flex-direction: column; gap: var(--space-5); }

.featured-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--duration-normal);
}

.featured-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }
.featured-card:hover .featured-img img { transform: scale(1.03); }

.featured-img { height: 280px; overflow: hidden; position: relative; }
.featured-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }

.tag-hot, .tag-video {
  position: absolute;
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.6875rem;
  font-weight: 600;
}

.tag-hot { top: 12px; left: 12px; background: var(--accent); color: white; }
.tag-video { bottom: 12px; right: 12px; background: rgba(0,0,0,0.65); color: white; display: flex; align-items: center; gap: 4px; }

.featured-body { padding: var(--space-6); }

.news-cat {
  display: inline-block;
  padding: 3px 10px;
  background: var(--red-50);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-xs);
  margin-bottom: var(--space-3);
}

.featured-body h2 { font-size: 1.25rem; font-weight: 800; line-height: 1.4; margin-bottom: var(--space-2); }
.featured-body p { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-3); }

.news-meta { display: flex; gap: var(--space-4); font-size: 0.75rem; color: var(--text-tertiary); }

.news-list { display: flex; flex-direction: column; gap: var(--space-3); }

.list-card {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.list-card:hover { border-color: var(--red-200); box-shadow: var(--shadow-xs); }
.list-card:hover .list-thumb { transform: scale(1.05); }

.list-thumb {
  width: 100px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
  transition: transform 0.3s;
}

.list-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.list-body .news-cat { margin-bottom: var(--space-1); }

.list-body h3 {
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: auto;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 1024px) {
  .news-layout { grid-template-columns: 1fr; }
  .news-list { display: grid; grid-template-columns: 1fr 1fr; }
}

@media (max-width: 640px) {
  .featured-img { height: 200px; }
  .news-list { grid-template-columns: 1fr; }
}
</style>
