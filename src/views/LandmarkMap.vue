<template>
  <div class="map-page">
    <div class="map-layout">
      <!-- 左侧地图区 -->
      <div class="map-area">
        <div class="map-container" ref="mapRef">
          <!-- 模拟地图背景 -->
          <div class="map-bg">
            <div class="map-grid"></div>
            <div class="map-label">天津市红色地标分布图</div>
            <!-- 地标标记点 -->
            <div
              v-for="lm in landmarks"
              :key="lm.id"
              class="map-marker"
              :class="{ active: selected?.id === lm.id }"
              :style="getMarkerPos(lm)"
              @click="selectLandmark(lm)"
            >
              <div class="marker-pulse"></div>
              <div class="marker-dot"></div>
              <div class="marker-label">{{ lm.shortName }}</div>
            </div>
          </div>
          <div class="map-hint">
            <el-icon><InfoFilled /></el-icon>
            点击标记查看详情（正式版接入天地图API）
          </div>
        </div>
      </div>

      <!-- 右侧边面板 -->
      <div class="side-panel" :class="{ expanded: panelExpanded }">
        <button class="panel-toggle" @click="panelExpanded = !panelExpanded">
          <el-icon><component :is="panelExpanded ? 'ArrowRight' : 'ArrowLeft'" /></el-icon>
        </button>

        <div class="panel-content" v-show="panelExpanded">
          <!-- 列表模式 -->
          <div v-if="!selected" class="panel-list">
            <div class="panel-header">
              <h2>红色地标</h2>
              <span class="panel-count">{{ landmarks.length }} 个</span>
            </div>
            <div class="search-box">
              <el-input v-model="searchQuery" placeholder="搜索地标..." size="small" clearable>
                <template #prefix><el-icon><Search /></el-icon></template>
              </el-input>
            </div>
            <div class="landmark-list">
              <div
                v-for="lm in filteredLandmarks"
                :key="lm.id"
                class="landmark-item"
                :class="{ active: selected?.id === lm.id }"
                @click="selectLandmark(lm)"
              >
                <img :src="lm.cover" class="item-thumb" />
                <div class="item-info">
                  <h4>{{ lm.shortName }}</h4>
                  <span class="item-cat">{{ lm.category }}</span>
                </div>
              </div>
            </div>
            <!-- 刮刮乐 -->
            <div style="margin-top: var(--space-4);">
              <ScratchCard title="刮出你的红色打卡地" :results="landmarkScratchResults" />
            </div>
          </div>

          <!-- 详情模式 -->
          <div v-else class="panel-detail">
            <button class="back-to-list" @click="selected = null">
              <el-icon><ArrowLeft /></el-icon> 返回列表
            </button>
            <div class="detail-cover">
              <img :src="selected.cover" :alt="selected.name" />
              <span class="detail-cat">{{ selected.category }}</span>
            </div>
            <div class="detail-body">
              <h2>{{ selected.name }}</h2>
              <p class="detail-addr">
                <el-icon><Location /></el-icon> {{ selected.address }}
              </p>
              <p class="detail-desc">{{ selected.description }}</p>
              <div class="detail-actions">
                <button class="btn-primary" @click="goDetail(selected)">查看详情</button>
                <button class="btn-secondary" @click="goVR(selected)">VR</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Search, InfoFilled, Location, ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
import { useLandmarkStore } from '@/stores'
import ScratchCard from '@/components/games/ScratchCard.vue'

const landmarkScratchResults = [
  { icon: '📜', text: '觉悟社旧址', sub: '追溯五四运动的天津记忆', rarity: 'common' },
  { icon: '🏠', text: '吉鸿昌旧居', sub: '缅怀抗日英雄的最后岁月', rarity: 'common' },
  { icon: '📖', text: '梁启超纪念馆', sub: '品读饮冰室的思想光芒', rarity: 'common' },
  { icon: '🔬', text: '北疆博物院', sub: '探索中国最早的自然博物馆', rarity: 'rare' },
  { icon: '⚔️', text: '平津战役纪念馆', sub: '重温三大战役的壮阔历史', rarity: 'rare' },
  { icon: '🏛️', text: '周邓纪念馆', sub: '感受伟人的朴素作风与革命精神', rarity: 'epic' },
  { icon: '🌟', text: '天津红色全景', sub: '一天走遍天津八大红色地标！', rarity: 'legendary' },
]

const landmarkStore = useLandmarkStore()
const router = useRouter()
const landmarks = landmarkStore.landmarks
const selected = ref(null)
const searchQuery = ref('')
const panelExpanded = ref(true)

const filteredLandmarks = computed(() => {
  if (!searchQuery.value) return landmarks
  const q = searchQuery.value.toLowerCase()
  return landmarks.filter(l => l.name.includes(q) || l.shortName.includes(q) || l.category.includes(q))
})

const selectLandmark = (lm) => { selected.value = lm }

const goDetail = (lm) => { router.push('/landmarks/' + lm.id) }
const goVR = (lm) => { router.push('/landmarks/' + lm.id + '/vr') }

// Map marker positioning (based on lat/lng mapped to container %)
const getMarkerPos = (lm) => {
  const minLat = 39.07, maxLat = 39.18
  const minLng = 117.13, maxLng = 117.22
  const x = ((lm.lng - minLng) / (maxLng - minLng)) * 80 + 10
  const y = (1 - (lm.lat - minLat) / (maxLat - minLat)) * 75 + 10
  return { left: x + '%', top: y + '%' }
}
</script>

<style scoped>
.map-page { height: calc(100vh - var(--nav-height)); overflow: hidden; }

.map-layout {
  display: flex;
  height: 100%;
}

/* Map Area */
.map-area {
  flex: 1;
  position: relative;
  background: var(--surface-sunken);
}

.map-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.map-bg {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #E8F5E9, #E3F2FD, #FFF8E1);
  position: relative;
}

.map-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
  background-size: 40px 40px;
}

.map-label {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-sm);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
}

/* Markers */
.map-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 10;
  transition: z-index 0s;
}

.map-marker:hover, .map-marker.active { z-index: 20; }

.marker-dot {
  width: 14px;
  height: 14px;
  background: var(--accent);
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(229,57,53,0.4);
  position: relative;
  z-index: 2;
  transition: all 0.25s;
}

.map-marker:hover .marker-dot, .map-marker.active .marker-dot {
  transform: scale(1.3);
  box-shadow: 0 0 0 6px rgba(229,57,53,0.15);
}

.marker-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(229,57,53,0.2);
  animation: pulse-ring 2s ease-out infinite;
  z-index: 1;
}

@keyframes pulse-ring {
  0% { transform: translate(-50%,-50%) scale(0.5); opacity: 1; }
  100% { transform: translate(-50%,-50%) scale(2); opacity: 0; }
}

.marker-label {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 6px;
  padding: 3px 8px;
  background: var(--zinc-800);
  color: white;
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: var(--radius-xs);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}

.map-marker:hover .marker-label, .map-marker.active .marker-label { opacity: 1; }

.map-hint {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  border: 1px solid var(--border-subtle);
}

/* Side Panel */
.side-panel {
  width: 48px;
  background: var(--surface-card);
  border-left: 1px solid var(--border-default);
  display: flex;
  transition: width 0.3s var(--ease-out-expo);
  position: relative;
  overflow: hidden;
}

.side-panel.expanded { width: 340px; }

.panel-toggle {
  position: absolute;
  top: 50%;
  left: 8px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  color: var(--text-tertiary);
  transition: all var(--duration-fast);
  box-shadow: var(--shadow-sm);
}

.panel-toggle:hover { color: var(--accent); border-color: var(--accent); }

.expanded .panel-toggle { left: auto; right: 8px; }

.panel-content {
  width: 340px;
  height: 100%;
  overflow-y: auto;
  padding: var(--space-5);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.panel-header h2 { font-size: 1.125rem; font-weight: 800; }
.panel-count { font-size: 0.75rem; color: var(--text-tertiary); font-family: var(--font-mono); }

.search-box { margin-bottom: var(--space-4); }

/* Landmark List */
.landmark-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.landmark-item {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--duration-fast);
}

.landmark-item:hover { background: var(--surface-sunken); }
.landmark-item.active { background: var(--red-50); }

.item-thumb {
  width: 52px;
  height: 40px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.item-info h4 { font-size: 0.8125rem; font-weight: 600; margin-bottom: 2px; }
.item-cat { font-size: 0.6875rem; color: var(--text-tertiary); }

/* Panel Detail */
.back-to-list {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--space-3);
}

.back-to-list:hover { color: var(--text-primary); }

.detail-cover {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: var(--space-4);
}

.detail-cover img { width: 100%; height: 160px; object-fit: cover; }

.detail-cat {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 10px;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(4px);
  border-radius: var(--radius-full);
  font-size: 0.625rem;
  font-weight: 600;
  color: var(--accent);
}

.detail-body h2 { font-size: 1.125rem; font-weight: 800; margin-bottom: var(--space-2); }

.detail-addr {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-bottom: var(--space-3);
}

.detail-desc {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-5);
}

.detail-actions {
  display: flex;
  gap: var(--space-2);
}

.detail-actions button { flex: 1; }

@media (max-width: 768px) {
  .side-panel { display: none; }
}
</style>
