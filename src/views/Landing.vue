<template>
  <div class="landing">
    <!-- ===== HERO: 星火燎原 ===== -->
    <section class="hero" ref="heroRef">
      <canvas ref="canvasRef" class="hero-canvas"></canvas>

      <!-- 内容叠加层 -->
      <div class="hero-overlay">
        <!-- 导航 -->
        <nav class="nav" :class="{ scrolled: navScrolled }">
          <div class="nav-inner">
            <div class="nav-logo" @click="scrollToTop">
              <img src="@/assets/logos/logo.svg" alt="" class="nav-logo-icon" />
              <span class="nav-logo-text">红韵学堂</span>
            </div>
            <div class="nav-links">
              <a href="#features" @click.prevent="scrollTo('features')">特色功能</a>
              <a href="#modules" @click.prevent="scrollTo('modules')">核心模块</a>
              <a href="#stats" @click.prevent="scrollTo('stats')">数据展示</a>
            </div>
            <div class="nav-actions">
              <button class="btn-ghost btn-sm" @click="goLogin">登录</button>
              <button class="btn-primary btn-sm" @click="goLogin">开始学习</button>
            </div>
            <button class="mobile-menu-btn" @click="mobileOpen = !mobileOpen">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>

        <!-- Hero 文字 -->
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="tw-text">{{ displayedTitle }}</span>
            <span class="tw-cursor" :class="{ blink: titleDone }">|</span>
          </h1>
          <p class="hero-sub">星星之火 · 可以燎原</p>
          <p class="hero-desc">学习红色文化 · 探索红色地标 · 交流心得体会</p>
          <div class="hero-cta">
            <button class="btn-primary btn-lg magnetic" @click="goLogin">
              立即加入
              <el-icon class="btn-arrow"><ArrowRight /></el-icon>
            </button>
            <button class="btn-secondary btn-lg" @click="goHome">
              游客浏览
            </button>
          </div>
          <div class="hero-hint">
            <span class="hint-dot"></span>
            移动鼠标点燃星火，点击收集
          </div>
        </div>

        <!-- 星星收集计数 -->
        <div class="star-counter" :class="{ show: starCount > 0 }">
          <span class="star-icon">⭐</span>
          <span class="star-num">{{ starCount }}</span>
          <span class="star-label">星火</span>
        </div>

        <!-- 成就弹窗 -->
        <transition name="achievement">
          <div v-if="showAchievement" class="achievement-popup">
            <div class="achievement-icon">{{ achievement.icon }}</div>
            <div class="achievement-text">
              <span class="achievement-title">{{ achievement.title }}</span>
              <span class="achievement-desc">{{ achievement.desc }}</span>
            </div>
          </div>
        </transition>

        <!-- 滚动提示 -->
        <div class="scroll-cue">
          <div class="scroll-mouse">
            <div class="scroll-wheel"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== FEATURES (Bento) ===== -->
    <section class="features" id="features">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">WHY US</span>
          <h2 class="section-title">为什么选择红韵学堂</h2>
          <p class="section-desc">融合现代科技与红色文化，打造沉浸式学习体验</p>
        </div>
        <div class="bento-grid">
          <div
            v-for="(f, i) in features"
            :key="f.title"
            class="bento-card reveal"
            :class="f.size"
            :data-delay="i * 80"
            @mousemove="onSpotlight($event)"
            @mouseleave="offSpotlight($event)"
          >
            <div class="bento-accent" :style="{ background: f.color }"></div>
            <div class="bento-shape" :style="{ background: f.color, borderRadius: f.shape }"></div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== MODULES ===== -->
    <section class="modules" id="modules">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">MODULES</span>
          <h2 class="section-title">四大核心模块</h2>
          <p class="section-desc">全方位覆盖红色学习需求</p>
        </div>
        <div class="modules-grid">
          <div
            v-for="(m, i) in modules"
            :key="m.title"
            class="module-card reveal"
            :data-delay="i * 100"
            :style="{ borderLeftColor: m.borderColor, background: m.tintColor }"
            @click="goHome"
          >
            <div class="module-card-content">
              <div class="module-icon" :style="{ color: m.borderColor, background: m.borderColor + '12' }">
                <el-icon :size="24"><component :is="m.icon" /></el-icon>
              </div>
              <h3 :style="{ color: 'var(--text-primary)' }">{{ m.title }}</h3>
              <p :style="{ color: 'var(--text-secondary)' }">{{ m.desc }}</p>
              <ul>
                <li v-for="feat in m.features" :key="feat" :style="{ color: 'var(--text-secondary)' }">{{ feat }}</li>
              </ul>
              <span class="module-cta" :style="{ color: m.borderColor }">进入探索 <el-icon><ArrowRight /></el-icon></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== STATS ===== -->
    <section class="stats" id="stats">
      <div class="container">
        <div class="stats-card reveal">
          <div class="stats-grid">
            <div class="stat-block" v-for="(s, i) in realStats" :key="s.label" :data-delay="i * 100">
              <span class="stat-value">{{ animated[s.key] }}{{ s.suffix }}</span>
              <span class="stat-name">{{ s.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== REVIEWS ===== -->
    <section class="reviews">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">REVIEWS</span>
          <h2 class="section-title">用户评价</h2>
        </div>
        <div class="reviews-grid">
          <div v-for="(r, i) in reviews" :key="i" class="review-card reveal" :data-delay="i * 100">
            <div class="review-stars">★★★★★</div>
            <p>"{{ r.text }}"</p>
            <div class="review-author">
              <img :src="r.avatar" :alt="r.name" />
              <div>
                <span class="review-name">{{ r.name }}</span>
                <span class="review-role">{{ r.role }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== FINAL CTA ===== -->
    <section class="final-cta">
      <div class="container">
        <div class="cta-card reveal">
          <div class="cta-glow"></div>
          <h2>准备好开始你的红色学习之旅了吗？</h2>
          <p>加入红韵学堂，与万千学子一起传承红色基因</p>
          <button class="btn-primary btn-lg magnetic" @click="goLogin">
            免费注册
            <el-icon class="btn-arrow"><ArrowRight /></el-icon>
          </button>
        </div>
      </div>
    </section>

    <!-- ===== FOOTER ===== -->
    <footer class="landing-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <img src="@/assets/logos/logo.svg" alt="" class="footer-logo-icon" />
              <span class="footer-logo-text">红韵学堂</span>
            </div>
            <p>传承红色基因，赓续精神血脉。<br/>红色地标学习讨论平台。</p>
          </div>
          <div class="footer-col">
            <h4>快速导航</h4>
            <a href="/news">新闻资讯</a>
            <a href="/exam">考公学习</a>
            <a href="/forum">论坛讨论</a>
            <a href="/landmarks">红色地标</a>
          </div>
          <div class="footer-col">
            <h4>关于我们</h4>
            <a href="#">平台介绍</a>
            <a href="#">使用指南</a>
            <a href="#">意见反馈</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 红韵学堂 · 红色地标学习讨论平台</p>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()

// ============ STATE ============
const navScrolled = ref(false)
const mobileOpen = ref(false)
const heroRef = ref(null)
const canvasRef = ref(null)

// ============ STAR COLLECTION ============
const starCount = ref(0)
const showAchievement = ref(false)
const achievement = ref({ icon: '', title: '', desc: '' })
const achievements = [
  { threshold: 5, icon: '🔥', title: '初燃星火', desc: '收集了5颗星火' },
  { threshold: 15, icon: '⭐', title: '星光璀璨', desc: '收集了15颗星火' },
  { threshold: 30, icon: '🌟', title: '燎原之火', desc: '收集了30颗星火，星星之火可以燎原！' },
]
let shownAchievements = new Set()

const onCanvasClick = (e) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  const cx = e.clientX - rect.left
  const cy = e.clientY - rect.top

  for (const p of particles) {
    const dx = p.x - cx, dy = p.y - cy
    if (Math.sqrt(dx * dx + dy * dy) < 25) {
      starCount.value++
      // Burst effect
      p.r = 6
      p.alpha = 1
      setTimeout(() => { p.r = p.baseR; p.alpha = p.baseAlpha }, 300)

      // Check achievements
      for (const a of achievements) {
        if (starCount.value >= a.threshold && !shownAchievements.has(a.threshold)) {
          shownAchievements.add(a.threshold)
          achievement.value = a
          showAchievement.value = true
          setTimeout(() => { showAchievement.value = false }, 3000)
        }
      }
      break
    }
  }
}

// ============ TYPEWRITER ============
const fullTitle = '红韵学堂'
const displayedTitle = ref('')
const titleDone = ref(false)
let twIdx = 0
const typewrite = () => {
  if (twIdx < fullTitle.length) {
    displayedTitle.value += fullTitle[twIdx]
    twIdx++
    setTimeout(typewrite, 180)
  } else {
    titleDone.value = true
  }
}

// ============ PARTICLE SYSTEM: 星火燎原 ============
let animId = null
let particles = []
let mouse = { x: -9999, y: -9999, active: false }
const PARTICLE_COUNT = 180
const CONNECTION_DIST = 140
const ATTRACT_DIST = 200
const ATTRACT_FORCE = 0.08

class Particle {
  constructor(w, h) {
    this.reset(w, h)
    this.x = Math.random() * w
    this.y = Math.random() * h
  }
  reset(w, h) {
    this.x = Math.random() * w
    this.y = Math.random() * h
    this.baseR = Math.random() * 2.5 + 0.8
    this.r = this.baseR
    this.vx = (Math.random() - 0.5) * 0.3
    this.vy = (Math.random() - 0.5) * 0.3
    this.alpha = Math.random() * 0.6 + 0.2
    this.baseAlpha = this.alpha
    // 大部分红色，少部分金色
    this.isGold = Math.random() > 0.75
    this.phase = Math.random() * Math.PI * 2
    this.twinkleSpeed = Math.random() * 0.02 + 0.008
    this.flareTimer = 0
  }
  update(w, h, time) {
    // 鼠标吸引
    if (mouse.active) {
      const dx = mouse.x - this.x
      const dy = mouse.y - this.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < ATTRACT_DIST && dist > 5) {
        const force = (1 - dist / ATTRACT_DIST) * ATTRACT_FORCE
        this.vx += (dx / dist) * force
        this.vy += (dy / dist) * force
        // 靠近鼠标时变亮变大
        const proximity = 1 - dist / ATTRACT_DIST
        this.alpha = Math.min(1, this.baseAlpha + proximity * 0.5)
        this.r = this.baseR + proximity * 2
      } else {
        this.alpha += (this.baseAlpha - this.alpha) * 0.02
        this.r += (this.baseR - this.r) * 0.02
      }
    } else {
      this.alpha += (this.baseAlpha - this.alpha) * 0.02
      this.r += (this.baseR - this.r) * 0.02
    }

    // 阻尼
    this.vx *= 0.98
    this.vy *= 0.98

    // 漂浮
    this.vx += Math.sin(time * this.twinkleSpeed + this.phase) * 0.01
    this.vy += Math.cos(time * this.twinkleSpeed * 0.7 + this.phase) * 0.01

    this.x += this.vx
    this.y += this.vy

    // 边界
    if (this.x < -20) this.x = w + 20
    if (this.x > w + 20) this.x = -20
    if (this.y < -20) this.y = h + 20
    if (this.y > h + 20) this.y = -20

    // 随机闪烁
    if (this.flareTimer > 0) {
      this.flareTimer--
      this.r = this.baseR + 3 * (this.flareTimer / 30)
      this.alpha = 1
    } else if (Math.random() < 0.001) {
      this.flareTimer = 30
    }
  }
  draw(ctx) {
    const twinkle = Math.sin(Date.now() * this.twinkleSpeed + this.phase) * 0.15 + 0.85
    const a = this.alpha * twinkle

    // 外发光
    if (this.r > this.baseR + 0.5 || this.flareTimer > 0) {
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 4)
      if (this.isGold) {
        grad.addColorStop(0, `rgba(255, 179, 0, ${a * 0.3})`)
      } else {
        grad.addColorStop(0, `rgba(229, 57, 53, ${a * 0.3})`)
      }
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.r * 4, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    // 核心
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    if (this.isGold) {
      ctx.fillStyle = `rgba(255, 213, 79, ${a})`
    } else {
      ctx.fillStyle = `rgba(229, 57, 53, ${a})`
    }
    ctx.fill()
  }
}

const initParticles = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = rect.width + 'px'
    canvas.style.height = rect.height + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()

  const w = () => canvas.width / (window.devicePixelRatio || 1)
  const h = () => canvas.height / (window.devicePixelRatio || 1)

  particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(w(), h()))

  let time = 0
  const draw = () => {
    const cw = w(), ch = h()
    ctx.clearRect(0, 0, cw, ch)
    time++

    // 更新
    for (const p of particles) {
      p.update(cw, ch, time)
    }

    // 连线（鼠标附近的粒子互相连接）
    ctx.lineWidth = 0.6
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < CONNECTION_DIST) {
          // 只有鼠标附近的粒子才连线
          const mi = Math.sqrt((particles[i].x - mouse.x) ** 2 + (particles[i].y - mouse.y) ** 2)
          const mj = Math.sqrt((particles[j].x - mouse.x) ** 2 + (particles[j].y - mouse.y) ** 2)
          if (mi > ATTRACT_DIST && mj > ATTRACT_DIST) continue

          const alpha = (1 - dist / CONNECTION_DIST) * 0.4
          const color = particles[i].isGold || particles[j].isGold
            ? `rgba(255, 179, 0, ${alpha})`
            : `rgba(229, 57, 53, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = color
          ctx.stroke()
        }
      }
    }

    // 绘制
    for (const p of particles) {
      p.draw(ctx)
    }

    animId = requestAnimationFrame(draw)
  }
  draw()

  window.addEventListener('resize', resize)
}

// ============ MOUSE ============
const handleMouseMove = (e) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
  mouse.active = true
}

const handleMouseLeave = () => {
  mouse.active = false
  mouse.x = -9999
  mouse.y = -9999
}

// ============ SPOTLIGHT (Bento cards) ============
const onSpotlight = (e) => {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--spot-x', (e.clientX - rect.left) + 'px')
  el.style.setProperty('--spot-y', (e.clientY - rect.top) + 'px')
  el.classList.add('spotlight')
}
const offSpotlight = (e) => { e.currentTarget.classList.remove('spotlight') }

// ============ MAGNETIC BUTTONS ============
const setupMagnetic = () => {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * 0.15
      const y = (e.clientY - rect.top - rect.height / 2) * 0.15
      btn.style.transform = `translate(${x}px, ${y}px)`
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = ''
      btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
      setTimeout(() => { btn.style.transition = '' }, 400)
    })
  })
}

// ============ SCROLL REVEAL ============
let observer = null
const setupReveal = () => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      const el = entry.target
      const delay = parseInt(el.dataset.delay || '0')
      setTimeout(() => el.classList.add('is-visible'), delay)
      if (el.closest('.stats')) animateStats()
      observer.unobserve(el)
    })
  }, { threshold: 0.1 })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
}

// ============ STATS ============
const realStats = [
  { key: 'landmarks', value: 128, suffix: '+', label: '红色地标' },
  { key: 'articles', value: 5000, suffix: '+', label: '学习资料' },
  { key: 'users', value: 28000, suffix: '+', label: '注册用户' },
  { key: 'reads', value: 100000, suffix: '+', label: '文章阅读' },
]
const animated = reactive({ landmarks: 0, articles: 0, users: 0, reads: 0 })
let statsAnimated = false
const animateStats = () => {
  if (statsAnimated) return
  statsAnimated = true
  const dur = 2000, start = performance.now()
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1)
    const e = 1 - Math.pow(1 - t, 4)
    animated.landmarks = Math.round(128 * e)
    animated.articles = Math.round(5000 * e)
    animated.users = Math.round(28000 * e)
    animated.reads = Math.round(100000 * e)
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// ============ DATA ============
const features = [
  { title: 'VR全景漫游', desc: '沉浸式体验红色地标，足不出户感受革命圣地的魅力。', color: 'linear-gradient(135deg, #E53935, #FF6F60)', shape: '50%', size: 'large' },
  { title: '智能考公推送', desc: 'AI驱动的学习内容推荐，时政热点一网打尽。', color: 'linear-gradient(135deg, #FFB300, #FFD54F)', shape: '50%', size: '' },
  { title: '互动论坛社区', desc: '楼中楼深度讨论，分享学习心得。', color: 'linear-gradient(135deg, #10b981, #34d399)', shape: '30%', size: '' },
  { title: '多媒体资讯', desc: '图文视频全方位覆盖，多模态内容让学习更生动。', color: 'linear-gradient(135deg, #3b82f6, #60a5fa)', shape: '4px', size: 'wide' },
  { title: '红色地标地图', desc: '天津百处红色地标一图掌握。', color: 'linear-gradient(135deg, #5C6BC0, #7986CB)', shape: '4px', size: '' },
  { title: '错题智能分析', desc: '自动记录错题，精准提升备考效率。', color: 'linear-gradient(135deg, #f97316, #fb923c)', shape: '50%', size: '' },
]

const modules = [
  { title: '新闻资讯', icon: 'Document', desc: '实时推送时政要闻、红色历史、党建动态。', features: ['图文+视频资讯', '分类智能筛选', '热门话题追踪'], borderColor: '#E53935', tintColor: 'rgba(229,57,53,0.04)' },
  { title: '考公学习', icon: 'Reading', desc: '智能推送考公内容，刷题巩固，错题回顾。', features: ['模拟刷题练习', '错题智能分析', '时政热点推送'], borderColor: '#F59E0B', tintColor: 'rgba(245,158,11,0.04)' },
  { title: '论坛讨论', icon: 'ChatDotRound', desc: '气泡对话式楼中楼，多形式发帖互动。', features: ['气泡对话式回复', '多形式发帖', '点赞收藏互动'], borderColor: '#10B981', tintColor: 'rgba(16,185,129,0.04)' },
  { title: '红色地标', icon: 'MapLocation', desc: '天地图红色地标系统，VR全景漫游。', features: ['交互式地图', 'VR全景查看', '地标详情介绍'], borderColor: '#5C6BC0', tintColor: 'rgba(92,107,192,0.04)' },
]

const reviews = [
  { text: 'VR全景功能太棒了！在家就能参观周邓纪念馆。', name: '张同学', role: '考公备考生', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=zhang' },
  { text: '考公刷题模块的错题分析帮了大忙，时政推送很及时。', name: '李同学', role: '在职备考', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=li' },
  { text: '论坛学习氛围很好，大家一起讨论红色文化。', name: '王同学', role: '大学生', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=wang' },
]

// ============ NAV & ACTIONS ============
const onScroll = () => { navScrolled.value = window.scrollY > 30 }
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const goLogin = () => { window.location.href = '/login' }
const goHome = () => { window.location.href = '/home' }

// ============ LIFECYCLE ============
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  heroRef.value?.addEventListener('mouseleave', handleMouseLeave)
  canvasRef.value?.addEventListener('click', onCanvasClick)
  nextTick(() => {
    initParticles()
    setupReveal()
    setupMagnetic()
    setTimeout(typewrite, 600)
  })
})

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  if (observer) observer.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
/* ============ HERO ============ */
.hero {
  position: relative;
  height: 100vh;
  min-height: 700px;
  background: #0a0a0f;
  overflow: hidden;
}

.hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: crosshair;
}

.hero-overlay {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  pointer-events: none;
}

.hero-overlay > * {
  pointer-events: auto;
}

/* NAV */
.nav {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  transition: background 0.3s;
}

.nav.scrolled {
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.nav-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--space-6);
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.nav-logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.nav-logo-text {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text-on-dark);
  letter-spacing: 0.05em;
}

.nav-links {
  display: flex;
  gap: var(--space-8);
}

.nav-links a {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255,255,255,0.5);
  transition: color 0.2s;
}

.nav-links a:hover { color: rgba(255,255,255,0.9); }

.nav-actions {
  display: flex;
  gap: var(--space-3);
}

.nav-actions .btn-ghost {
  color: rgba(255,255,255,0.6);
  border-color: rgba(255,255,255,0.15);
}

.nav-actions .btn-ghost:hover {
  color: var(--text-on-dark);
  border-color: rgba(255,255,255,0.3);
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  padding: 4px;
}

.mobile-menu-btn span {
  width: 22px;
  height: 2px;
  background: white;
  border-radius: 1px;
}

@media (max-width: 768px) {
  .nav-links, .nav-actions { display: none; }
  .mobile-menu-btn { display: flex; }
}

/* HERO CONTENT */
.hero-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 var(--space-6);
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--text-on-dark);
  margin-bottom: var(--space-4);
  min-height: 1.2em;
}

.tw-cursor {
  color: var(--red-500);
  font-weight: 200;
}

.tw-cursor.blink {
  animation: cursor-blink 1s step-end infinite;
}

@keyframes cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.hero-sub {
  font-size: clamp(1.125rem, 2vw, 1.5rem);
  font-weight: 500;
  color: rgba(255,255,255,0.4);
  letter-spacing: 0.4em;
  margin-bottom: var(--space-3);
}

.hero-desc {
  font-size: 1rem;
  color: rgba(255,255,255,0.3);
  letter-spacing: 0.15em;
  margin-bottom: var(--space-10);
}

.hero-cta {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-16);
}

.hero-hint {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.75rem;
  color: rgba(255,255,255,0.2);
  letter-spacing: 0.1em;
}

.hint-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red-500);
  animation: breathe 2s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(229,57,53,0.3); }
  50% { opacity: 0.6; box-shadow: 0 0 0 6px rgba(229,57,53,0); }
}

/* STAR COUNTER */
.star-counter {
  position: absolute;
  top: 80px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 8px 16px;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-full);
  border: 1px solid rgba(255,255,255,0.1);
  z-index: 10;
  opacity: 0;
  transform: translateX(20px);
  transition: all 0.4s var(--ease-out-expo);
  pointer-events: none;
}

.star-counter.show {
  opacity: 1;
  transform: translateX(0);
}

.star-icon { font-size: 1rem; }
.star-num {
  font-family: var(--font-mono);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--gold-400);
}
.star-label {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.5);
}

/* ACHIEVEMENT POPUP */
.achievement-popup {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 16px 28px;
  background: rgba(0,0,0,0.75);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,213,79,0.3);
  border-radius: var(--radius-lg);
  z-index: 20;
  pointer-events: none;
}

.achievement-icon { font-size: 2rem; }
.achievement-title {
  display: block;
  font-size: 1rem;
  font-weight: 800;
  color: var(--gold-400);
}
.achievement-desc {
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.7);
}

.achievement-enter-active { animation: achievement-in 0.5s var(--ease-spring); }
.achievement-leave-active { animation: achievement-out 0.3s ease-in; }

@keyframes achievement-in {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
@keyframes achievement-out {
  from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  to { opacity: 0; transform: translate(-50%, -50%) scale(0.8) translateY(-20px); }
}

/* SCROLL CUE */
.scroll-cue {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
}

.scroll-mouse {
  width: 22px;
  height: 34px;
  border: 2px solid rgba(255,255,255,0.15);
  border-radius: 11px;
  display: flex;
  justify-content: center;
  padding-top: 7px;
}

.scroll-wheel {
  width: 3px;
  height: 7px;
  background: rgba(229, 57, 53, 0.6);
  border-radius: 2px;
  animation: scroll-anim 2s ease-in-out infinite;
}

@keyframes scroll-anim {
  0% { transform: translateY(0); opacity: 1; }
  50% { transform: translateY(7px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}

@media (max-width: 640px) {
  .hero-cta { flex-direction: column; align-items: center; }
}

/* ============ SECTION HEADERS ============ */
.section-header {
  text-align: center;
  margin-bottom: var(--space-14);
}

.section-tag {
  display: inline-block;
  padding: 4px 14px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--accent);
  margin-bottom: var(--space-4);
  background: var(--surface-card);
}

.section-title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 900;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  margin-bottom: var(--space-3);
}

.section-desc {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 480px;
  margin: 0 auto;
}

/* ============ BENTO FEATURES ============ */
.features { padding: clamp(80px, 12vw, 140px) 0; }

.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

.bento-card {
  position: relative;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  overflow: hidden;
  transition: transform var(--duration-normal) var(--ease-spring), box-shadow var(--duration-normal);
}

.bento-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(229,57,53,0.06), transparent 100%);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.bento-card.spotlight::before { opacity: 1; }

.bento-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.bento-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.bento-shape {
  width: 32px;
  height: 32px;
  margin-bottom: var(--space-5);
  position: relative;
  z-index: 1;
  opacity: 0.8;
}
.bento-card h3 { font-size: 1.125rem; font-weight: 700; margin-bottom: var(--space-2); position: relative; z-index: 1; }
.bento-card p { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.6; position: relative; z-index: 1; }

.bento-card.large { grid-row: span 2; }
.bento-card.wide { grid-column: span 2; }

@media (max-width: 768px) {
  .bento-grid { grid-template-columns: 1fr; }
  .bento-card.large, .bento-card.wide { grid-column: span 1; grid-row: span 1; }
}

/* ============ MODULES ============ */
.modules {
  padding: clamp(80px, 12vw, 140px) 0;
  background: var(--surface-sunken);
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-5);
}

.module-card {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: pointer;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-left: 4px solid;
  transition: transform var(--duration-normal) var(--ease-spring), box-shadow var(--duration-normal);
}

.module-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.module-card:hover .module-cta { opacity: 1; transform: translateX(0); }

.module-card-content {
  padding: var(--space-8);
}

.module-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-5);
}

.module-card h3 { font-size: 1.125rem; font-weight: 700; margin-bottom: var(--space-2); }
.module-card p { font-size: 0.8125rem; line-height: 1.6; margin-bottom: var(--space-4); }
.module-card ul { list-style: none; padding: 0; margin-bottom: var(--space-5); }
.module-card li { font-size: 0.75rem; padding: 3px 0 3px 16px; position: relative; }
.module-card li::before { content: '—'; position: absolute; left: 0; opacity: 0.4; }

.module-cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8125rem;
  font-weight: 700;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s var(--ease-out-expo);
}

@media (max-width: 1024px) { .modules-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) { .modules-grid { grid-template-columns: 1fr; } }

/* ============ STATS ============ */
.stats { padding: clamp(60px, 10vw, 100px) 0; }

.stats-card {
  background: linear-gradient(135deg, var(--red-700), var(--red-500), var(--gold-500));
  border-radius: var(--radius-2xl);
  padding: var(--space-16) var(--space-10);
  position: relative;
  overflow: hidden;
}

.stats-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
}

.stats-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
  text-align: center;
}

.stat-block { padding: var(--space-4) 0; }

.stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-on-dark);
  letter-spacing: -0.03em;
}

.stat-name { font-size: 0.875rem; color: rgba(255,255,255,0.7); }

@media (max-width: 768px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-value { font-size: 1.75rem; }
}

/* ============ REVIEWS ============ */
.reviews { padding: clamp(80px, 12vw, 140px) 0; }

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-5);
}

.review-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  transition: transform var(--duration-normal) var(--ease-spring), border-color var(--duration-normal);
}

.review-card:hover { transform: translateY(-3px); border-color: var(--red-200); }

.review-stars { color: var(--gold-500); font-size: 0.875rem; letter-spacing: 2px; margin-bottom: var(--space-4); }
.review-card p { font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: var(--space-5); }

.review-author { display: flex; align-items: center; gap: var(--space-3); }
.review-author img { width: 40px; height: 40px; border-radius: var(--radius-md); background: var(--surface-sunken); }
.review-name { display: block; font-size: 0.875rem; font-weight: 700; }
.review-role { font-size: 0.75rem; color: var(--text-tertiary); }

@media (max-width: 1024px) { .reviews-grid { grid-template-columns: 1fr; } }

/* ============ FINAL CTA ============ */
.final-cta { padding: clamp(80px, 12vw, 120px) 0; }

.cta-card {
  position: relative;
  text-align: center;
  padding: var(--space-20) var(--space-10);
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-2xl);
  overflow: hidden;
}

.cta-glow {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(229,57,53,0.08), transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.cta-card h2 { position: relative; font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 900; margin-bottom: var(--space-4); }
.cta-card p { position: relative; font-size: 1rem; color: var(--text-secondary); margin-bottom: var(--space-8); }
.cta-card .btn-primary { position: relative; }

/* ============ FOOTER ============ */
.landing-footer { background: var(--zinc-900); padding: var(--space-16) 0 0; }

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-12);
  margin-bottom: var(--space-12);
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: var(--space-4);
}

.footer-logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.footer-logo-text {
  font-size: 1.125rem;
  font-weight: 800;
  color: rgba(255,255,255,0.85);
  letter-spacing: 0.05em;
}
.footer-brand p { font-size: 0.8125rem; color: rgba(255,255,255,0.4); line-height: 1.7; }
.footer-col h4 { font-size: 0.875rem; font-weight: 700; color: rgba(255,255,255,0.8); margin-bottom: var(--space-4); }
.footer-col a { display: block; font-size: 0.8125rem; color: rgba(255,255,255,0.4); padding: var(--space-1) 0; transition: color var(--duration-fast); cursor: pointer; }
.footer-col a:hover { color: var(--red-400); }

.footer-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding: var(--space-5) 0; text-align: center; }
.footer-bottom p { font-size: 0.75rem; color: rgba(255,255,255,0.25); }

@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; gap: var(--space-8); } }

/* ============ REVEAL ============ */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity var(--duration-slow) var(--ease-out-expo), transform var(--duration-slow) var(--ease-out-expo);
}
.reveal.is-visible { opacity: 1; transform: translateY(0); }
</style>
