<template>
  <div class="vr-page" v-if="landmark">
    <div class="vr-header">
      <button class="back-btn" @click="$router.back()">
        <el-icon><ArrowLeft /></el-icon> 返回
      </button>
      <h1>{{ landmark.name }} — VR全景</h1>
      <div class="vr-controls">
        <button class="ctrl-btn" @click="zoomIn" title="放大"><el-icon><ZoomIn /></el-icon></button>
        <button class="ctrl-btn" @click="zoomOut" title="缩小"><el-icon><ZoomOut /></el-icon></button>
        <button class="ctrl-btn" @click="resetView" title="重置"><el-icon><RefreshRight /></el-icon></button>
        <button class="ctrl-btn" :class="{ active: autoRotate }" @click="toggleAutoRotate" title="自动旋转"><el-icon><Refresh /></el-icon></button>
        <button class="ctrl-btn" @click="toggleFullscreen" title="全屏"><el-icon><FullScreen /></el-icon></button>
      </div>
    </div>

    <!-- VR 画布 -->
    <div class="vr-canvas" ref="vrCanvasRef" @mousedown="startDrag" @mousemove="onDrag" @mouseup="endDrag" @mouseleave="endDrag" @wheel.prevent="onWheel">
      <img :src="landmark.vrImage" :style="vrImageStyle" class="vr-img" draggable="false" />

      <!-- 热点标记 -->
      <div
        v-for="(hs, i) in hotspots"
        :key="i"
        class="hotspot"
        :style="{ left: hs.x + '%', top: hs.y + '%' }"
        @click.stop="showHotspot(hs)"
      >
        <div class="hs-pulse"></div>
        <div class="hs-dot"></div>
      </div>
    </div>

    <!-- 底部信息栏 -->
    <div class="vr-info-bar">
      <span class="vr-hint">拖拽旋转 · 滚轮缩放 · 点击热点查看详情</span>
      <span class="vr-zoom">缩放: {{ Math.round(scale * 100) }}%</span>
    </div>

    <!-- 升级提示 -->
    <div class="upgrade-hint">
      后续版本将升级为VR虚拟展厅，敬请期待
    </div>

    <!-- 热点弹窗 -->
    <el-dialog v-model="hotspotDialog" :title="activeHotspot?.title" width="400px" center destroy-on-close>
      <p style="font-size: 0.9375rem; line-height: 1.7; color: var(--text-secondary);">{{ activeHotspot?.description }}</p>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ZoomIn, ZoomOut, RefreshRight, Refresh, FullScreen } from '@element-plus/icons-vue'
import { useLandmarkStore } from '@/stores'

const route = useRoute()
const landmarkStore = useLandmarkStore()
const landmark = computed(() => landmarkStore.getLandmarkById(route.params.id))

// VR State
const scale = ref(1)
const rotateX = ref(0)
const rotateY = ref(0)
const isDragging = ref(false)
const lastX = ref(0)
const lastY = ref(0)
const autoRotate = ref(false)
let autoTimer = null
const vrCanvasRef = ref(null)

const hotspots = [
  { x: 25, y: 40, title: '主展厅', description: '这里是主展厅入口，展示了丰富的历史文物和珍贵照片资料。' },
  { x: 60, y: 35, title: '纪念墙', description: '纪念墙上镌刻着革命先烈的光辉事迹和历史年表。' },
  { x: 45, y: 65, title: '文物展区', description: '展出了多件珍贵的革命历史文物和文献资料。' },
]

const hotspotDialog = ref(false)
const activeHotspot = ref(null)

const vrImageStyle = computed(() => ({
  transform: `perspective(1000px) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) scale(${scale.value})`,
  transition: isDragging.value ? 'none' : 'transform 0.3s ease'
}))

// Drag
const startDrag = (e) => { isDragging.value = true; lastX.value = e.clientX; lastY.value = e.clientY }
const onDrag = (e) => {
  if (!isDragging.value) return
  rotateY.value += (e.clientX - lastX.value) * 0.3
  rotateX.value -= (e.clientY - lastY.value) * 0.3
  rotateX.value = Math.max(-30, Math.min(30, rotateX.value))
  lastX.value = e.clientX
  lastY.value = e.clientY
}
const endDrag = () => { isDragging.value = false }

// Zoom
const onWheel = (e) => {
  scale.value = Math.max(0.5, Math.min(3, scale.value - e.deltaY * 0.001))
}
const zoomIn = () => { scale.value = Math.min(3, scale.value + 0.2) }
const zoomOut = () => { scale.value = Math.max(0.5, scale.value - 0.2) }
const resetView = () => { scale.value = 1; rotateX.value = 0; rotateY.value = 0 }

// Auto rotate
const toggleAutoRotate = () => {
  autoRotate.value = !autoRotate.value
  if (autoRotate.value) {
    autoTimer = setInterval(() => { rotateY.value += 0.3 }, 50)
  } else {
    clearInterval(autoTimer)
  }
}

// Fullscreen
const toggleFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen()
  else vrCanvasRef.value?.requestFullscreen()
}

const showHotspot = (hs) => { activeHotspot.value = hs; hotspotDialog.value = true }

onUnmounted(() => { if (autoTimer) clearInterval(autoTimer) })
</script>

<style scoped>
.vr-page {
  height: calc(100vh - var(--nav-height));
  display: flex;
  flex-direction: column;
  background: #0a0a0f;
  color: white;
}

/* Header */
.vr-header {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-6);
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.6);
  background: none;
  border: none;
  cursor: pointer;
}

.back-btn:hover { color: white; }

.vr-header h1 {
  font-size: 1rem;
  font-weight: 700;
  flex: 1;
}

.vr-controls {
  display: flex;
  gap: var(--space-1);
}

.ctrl-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--duration-fast);
}

.ctrl-btn:hover { background: rgba(255,255,255,0.12); color: white; }
.ctrl-btn.active { background: var(--accent); border-color: var(--accent); color: white; }

/* Canvas */
.vr-canvas {
  flex: 1;
  overflow: hidden;
  cursor: grab;
  position: relative;
}

.vr-canvas:active { cursor: grabbing; }

.vr-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

/* Hotspots */
.hotspot {
  position: absolute;
  cursor: pointer;
  transform: translate(-50%, -50%);
  z-index: 10;
}

.hs-dot {
  width: 18px;
  height: 18px;
  background: var(--accent);
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 2px 10px rgba(229,57,53,0.5);
  position: relative;
  z-index: 2;
}

.hs-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(229,57,53,0.25);
  animation: hs-pulse-anim 2s ease-out infinite;
}

@keyframes hs-pulse-anim {
  0% { transform: translate(-50%,-50%) scale(0.6); opacity: 1; }
  100% { transform: translate(-50%,-50%) scale(2); opacity: 0; }
}

/* Info Bar */
.vr-info-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-6);
  background: rgba(0,0,0,0.5);
  border-top: 1px solid rgba(255,255,255,0.06);
  font-size: 0.6875rem;
  color: rgba(255,255,255,0.35);
}

.vr-zoom {
  font-family: var(--font-mono);
}

/* Upgrade Hint */
.upgrade-hint {
  text-align: center;
  padding: var(--space-2);
  font-size: 0.6875rem;
  color: rgba(255,255,255,0.2);
  background: rgba(0,0,0,0.3);
}

@media (max-width: 640px) {
  .vr-controls { display: none; }
}
</style>
