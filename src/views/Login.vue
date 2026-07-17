<template>
  <div class="auth-page">
    <!-- 左侧品牌区 -->
    <div class="auth-brand">
      <canvas ref="canvasRef" class="brand-canvas"></canvas>
      <div class="brand-content">
        <router-link to="/" class="brand-logo">
          <img src="@/assets/logos/logo.svg" alt="" class="logo-icon" />
          <span>红韵学堂</span>
        </router-link>
        <h1 class="brand-title">
          <span class="tw-text">{{ displayedText }}</span>
          <span class="tw-cursor" :class="{ blink: typingDone }">|</span>
        </h1>
        <p class="brand-sub">传承红色基因 · 赓续精神血脉</p>
        <div class="brand-features">
          <div class="bf-item" v-for="f in features" :key="f">
            <span class="bf-dot"></span>
            {{ f }}
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧表单区 -->
    <div class="auth-form-side">
      <div class="auth-form-wrap">
        <div class="form-header">
          <h2>欢迎回来</h2>
          <p>登录你的红韵学堂账号</p>
        </div>

        <el-form :model="form" :rules="rules" ref="formRef" class="auth-form" @submit.prevent="handleLogin">
          <el-form-item prop="phone">
            <label class="form-label">手机号 / 邮箱</label>
            <el-input v-model="form.phone" placeholder="请输入手机号或邮箱" size="large" prefix-icon="User" />
          </el-form-item>
          <el-form-item prop="password">
            <label class="form-label">密码</label>
            <el-input v-model="form.password" placeholder="请输入密码" type="password" size="large" prefix-icon="Lock" show-password />
          </el-form-item>
          <div class="form-options">
            <el-checkbox v-model="form.remember">记住我</el-checkbox>
            <router-link to="/forgot-password" class="link">忘记密码？</router-link>
          </div>
          <el-form-item>
            <button class="btn-primary btn-lg" style="width:100%" type="submit" :disabled="loading">
              <span v-if="!loading">登录</span>
              <span v-else class="loading-dots">登录中<span>.</span><span>.</span><span>.</span></span>
            </button>
          </el-form-item>
        </el-form>

        <div class="auth-divider"><span>或</span></div>

        <button class="btn-secondary btn-lg" style="width:100%" @click="guestLogin">
          游客模式浏览
        </button>

        <p class="auth-switch">
          还没有账号？<router-link to="/register" class="link">立即注册</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const canvasRef = ref(null)

const form = reactive({ phone: '', password: '', remember: false })
const rules = {
  phone: [{ required: true, message: '请输入手机号或邮箱', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码至少6位', trigger: 'blur' }]
}

// Typewriter
const fullText = '为中华之崛起而读书'
const displayedText = ref('')
const typingDone = ref(false)
let twIdx = 0
const typewrite = () => {
  if (twIdx < fullText.length) {
    displayedText.value += fullText[twIdx]
    twIdx++
    setTimeout(typewrite, 120)
  } else { typingDone.value = true }
}

const features = ['红色地标VR全景漫游', '考公智能学习推送', '互动论坛深度交流']

// Particle canvas (reused from Landing)
let animId = null
let particles = []
let mouse = { x: -9999, y: -9999 }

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
  const w = () => canvas.width / dpr, h = () => canvas.height / dpr

  particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * w(), y: Math.random() * h(),
    r: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2,
    alpha: Math.random() * 0.5 + 0.2, isGold: Math.random() > 0.75
  }))

  const draw = () => {
    ctx.clearRect(0, 0, w(), h())
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = w(); if (p.x > w()) p.x = 0
      if (p.y < 0) p.y = h(); if (p.y > h()) p.y = 0

      // Mouse attract
      const dx = mouse.x - p.x, dy = mouse.y - p.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 150 && dist > 2) {
        const force = (1 - dist / 150) * 0.04
        p.vx += (dx / dist) * force; p.vy += (dy / dist) * force
        p.alpha = Math.min(0.9, p.alpha + 0.01)
      } else {
        p.alpha += (0.3 - p.alpha) * 0.01
      }
      p.vx *= 0.99; p.vy *= 0.99

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.isGold ? `rgba(255,213,79,${p.alpha})` : `rgba(229,57,53,${p.alpha})`
      ctx.fill()
    }

    // Connections near mouse
    ctx.lineWidth = 0.5
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          const mi = Math.sqrt((particles[i].x - mouse.x) ** 2 + (particles[i].y - mouse.y) ** 2)
          if (mi > 150) continue
          const a = (1 - dist / 100) * 0.3
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(229,57,53,${a})`
          ctx.stroke()
        }
      }
    }
    animId = requestAnimationFrame(draw)
  }
  draw()
  window.addEventListener('resize', resize)
}

const handleMouseMove = (e) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
}

const handleLogin = async () => {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
    loading.value = true
    setTimeout(() => {
      loading.value = false
      ElMessage.success('登录成功！')
      window.location.href = '/home'
    }, 800)
  } catch {}
}

const guestLogin = () => { window.location.href = '/home' }

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  nextTick(() => { initParticles(); setTimeout(typewrite, 400) })
})

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
.auth-page {
  display: flex;
  min-height: 100vh;
}

/* ===== BRAND SIDE ===== */
.auth-brand {
  flex: 1;
  background: #0a0a0f;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: var(--space-10);
}

.brand-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.brand-content {
  position: relative;
  z-index: 2;
  max-width: 420px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-bottom: var(--space-10);
}

.brand-logo .logo-icon { width: 36px; height: 36px; border-radius: 10px; }

.brand-logo span {
  font-size: 1.25rem;
  font-weight: 800;
  color: white;
  letter-spacing: 0.05em;
}

.brand-title {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 900;
  color: white;
  line-height: 1.3;
  margin-bottom: var(--space-4);
  min-height: 1.3em;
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

.brand-sub {
  font-size: 0.9375rem;
  color: rgba(255,255,255,0.4);
  letter-spacing: 0.2em;
  margin-bottom: var(--space-10);
}

.brand-features {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.bf-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.5);
}

.bf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

/* ===== FORM SIDE ===== */
.auth-form-side {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-10);
  background: var(--surface-card);
}

.auth-form-wrap {
  width: 100%;
  max-width: 380px;
}

.form-header {
  margin-bottom: var(--space-8);
}

.form-header h2 {
  font-size: 1.75rem;
  font-weight: 900;
  margin-bottom: var(--space-2);
}

.form-header p {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.form-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.auth-form {
  margin-bottom: var(--space-5);
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}

.link {
  color: var(--accent);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.8125rem;
  transition: color var(--duration-fast);
}

.link:hover { color: var(--accent-hover); }

.auth-divider {
  text-align: center;
  margin: var(--space-5) 0;
  position: relative;
}

.auth-divider::before {
  content: '';
  position: absolute;
  left: 0; right: 0; top: 50%;
  height: 1px;
  background: var(--border-default);
}

.auth-divider span {
  position: relative;
  background: var(--surface-card);
  padding: 0 var(--space-4);
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

.auth-switch {
  text-align: center;
  margin-top: var(--space-5);
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* Loading dots */
.loading-dots span {
  animation: dot-blink 1.4s infinite both;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-blink {
  0%, 80%, 100% { opacity: 0; }
  40% { opacity: 1; }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .auth-page { flex-direction: column; }
  .auth-brand {
    min-height: 280px;
    padding: var(--space-8) var(--space-6);
  }
  .brand-features { display: none; }
  .auth-form-side { padding: var(--space-6); }
}
</style>
