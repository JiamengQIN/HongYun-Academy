<template>
  <div class="auth-page">
    <div class="auth-brand">
      <canvas ref="canvasRef" class="brand-canvas"></canvas>
      <div class="brand-content">
        <router-link to="/" class="brand-logo">
          <img src="@/assets/logos/logo.svg" alt="" class="logo-icon" />
          <span>红韵学堂</span>
        </router-link>
        <h1 class="brand-title">开启你的红色学习之旅</h1>
        <p class="brand-sub">传承红色基因 · 赓续精神血脉</p>
        <div class="brand-steps">
          <div class="step" v-for="(s, i) in steps" :key="i" :class="{ active: currentStep >= i }">
            <div class="step-num">{{ i + 1 }}</div>
            <div class="step-info">
              <span class="step-title">{{ s.title }}</span>
              <span class="step-desc">{{ s.desc }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="auth-form-side">
      <div class="auth-form-wrap">
        <div class="form-header">
          <h2>创建账号</h2>
          <p>注册红韵学堂，开始学习</p>
        </div>

        <el-form :model="form" :rules="rules" ref="formRef" class="auth-form">
          <el-form-item prop="phone">
            <label class="form-label">手机号</label>
            <el-input v-model="form.phone" placeholder="请输入手机号" size="large" prefix-icon="Iphone" />
          </el-form-item>
          <el-form-item prop="code">
            <label class="form-label">验证码</label>
            <div class="code-row">
              <el-input v-model="form.code" placeholder="请输入验证码" size="large" prefix-icon="Message" />
              <button class="btn-secondary btn-sm code-btn" :disabled="codeCooldown > 0" @click.prevent="sendCode">
                {{ codeCooldown > 0 ? codeCooldown + 's' : '获取验证码' }}
              </button>
            </div>
          </el-form-item>
          <el-form-item prop="password">
            <label class="form-label">密码</label>
            <el-input v-model="form.password" placeholder="至少6位密码" type="password" size="large" prefix-icon="Lock" show-password />
            <div class="password-strength" v-if="form.password">
              <div class="strength-bars">
                <div class="strength-bar" :class="{ active: pwStrength >= 1, weak: pwStrength === 1, mid: pwStrength === 2, strong: pwStrength >= 3 }"></div>
                <div class="strength-bar" :class="{ active: pwStrength >= 2, mid: pwStrength === 2, strong: pwStrength >= 3 }"></div>
                <div class="strength-bar" :class="{ active: pwStrength >= 3, strong: pwStrength >= 3 }"></div>
              </div>
              <span class="strength-text" :class="{ weak: pwStrength === 1, mid: pwStrength === 2, strong: pwStrength >= 3 }">
                {{ ['', '弱', '中', '强'][pwStrength] }}
              </span>
            </div>
          </el-form-item>
          <el-form-item prop="confirmPassword">
            <label class="form-label">确认密码</label>
            <el-input v-model="form.confirmPassword" placeholder="再次输入密码" type="password" size="large" prefix-icon="Lock" show-password />
          </el-form-item>
          <el-form-item>
            <el-checkbox v-model="form.agree">
              我已阅读并同意 <a href="#" class="link">服务条款</a> 和 <a href="#" class="link">隐私政策</a>
            </el-checkbox>
          </el-form-item>
          <el-form-item>
            <button class="btn-primary btn-lg" style="width:100%" @click.prevent="handleRegister" :disabled="loading">
              {{ loading ? '注册中...' : '注册' }}
            </button>
          </el-form-item>
        </el-form>

        <p class="auth-switch">
          已有账号？<router-link to="/login" class="link">立即登录</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const canvasRef = ref(null)
const codeCooldown = ref(0)

const form = reactive({ phone: '', code: '', password: '', confirmPassword: '', agree: false })

const rules = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码至少6位', trigger: 'blur' }],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: (r, v, cb) => v === form.password ? cb() : cb(new Error('两次密码不一致')), trigger: 'blur' }
  ]
}

const steps = [
  { title: '填写信息', desc: '手机号与密码' },
  { title: '验证身份', desc: '短信验证码' },
  { title: '开始学习', desc: '探索红色文化' },
]

const currentStep = computed(() => {
  if (!form.phone) return 0
  if (!form.code) return 1
  return 2
})

const pwStrength = computed(() => {
  const p = form.password
  if (!p) return 0
  let s = 0
  if (p.length >= 6) s++
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++
  if (/[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p)) s++
  return Math.max(1, s)
})

const sendCode = () => {
  if (!form.phone) { ElMessage.warning('请先输入手机号'); return }
  codeCooldown.value = 60
  const timer = setInterval(() => { codeCooldown.value--; if (codeCooldown.value <= 0) clearInterval(timer) }, 1000)
  ElMessage.success('验证码已发送')
}

const handleRegister = async () => {
  if (!formRef.value) return
  if (!form.agree) { ElMessage.warning('请同意服务条款'); return }
  try {
    await formRef.value.validate()
    loading.value = true
    setTimeout(() => { loading.value = false; ElMessage.success('注册成功！'); window.location.href = '/home' }, 1000)
  } catch {}
}

// Particles (shared logic)
let animId = null
const initParticles = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1
  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect()
    canvas.width = rect.width * dpr; canvas.height = rect.height * dpr
    canvas.style.width = rect.width + 'px'; canvas.style.height = rect.height + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  const w = () => canvas.width / dpr, h = () => canvas.height / dpr
  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * w(), y: Math.random() * h(),
    r: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
    alpha: Math.random() * 0.4 + 0.15, isGold: Math.random() > 0.75
  }))
  const draw = () => {
    ctx.clearRect(0, 0, w(), h())
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = w(); if (p.x > w()) p.x = 0
      if (p.y < 0) p.y = h(); if (p.y > h()) p.y = 0
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.isGold ? `rgba(255,213,79,${p.alpha})` : `rgba(229,57,53,${p.alpha})`
      ctx.fill()
    }
    animId = requestAnimationFrame(draw)
  }
  draw()
  window.addEventListener('resize', resize)
}

onMounted(() => nextTick(initParticles))
onUnmounted(() => { if (animId) cancelAnimationFrame(animId) })
</script>

<style scoped>
.auth-page { display: flex; min-height: 100vh; }

.auth-brand {
  flex: 1; background: #0a0a0f; display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden; padding: var(--space-10);
}

.brand-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }

.brand-content { position: relative; z-index: 2; max-width: 420px; }

.brand-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; margin-bottom: var(--space-10); }
.brand-logo .logo-icon { width: 36px; height: 36px; border-radius: 10px; }
.brand-logo span { font-size: 1.25rem; font-weight: 800; color: white; letter-spacing: 0.05em; }

.brand-title { font-size: clamp(1.5rem, 2.5vw, 2rem); font-weight: 900; color: white; line-height: 1.3; margin-bottom: var(--space-3); }
.brand-sub { font-size: 0.875rem; color: rgba(255,255,255,0.4); letter-spacing: 0.2em; margin-bottom: var(--space-10); }

.brand-steps { display: flex; flex-direction: column; gap: var(--space-5); }

.step { display: flex; align-items: center; gap: var(--space-4); opacity: 0.35; transition: opacity 0.4s var(--ease-out-expo); }
.step.active { opacity: 1; }

.step-num {
  width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2);
  display: flex; align-items: center; justify-content: center; font-family: var(--font-mono);
  font-size: 0.8125rem; font-weight: 700; color: rgba(255,255,255,0.5); flex-shrink: 0;
  transition: all 0.3s;
}

.step.active .step-num { border-color: var(--accent); color: var(--accent); background: rgba(229,57,53,0.15); }

.step-title { display: block; font-size: 0.875rem; font-weight: 600; color: rgba(255,255,255,0.8); }
.step-desc { font-size: 0.75rem; color: rgba(255,255,255,0.35); }

/* Form Side */
.auth-form-side { flex: 1; display: flex; align-items: center; justify-content: center; padding: var(--space-10); background: var(--surface-card); }
.auth-form-wrap { width: 100%; max-width: 380px; }

.form-header { margin-bottom: var(--space-8); }
.form-header h2 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-2); }
.form-header p { font-size: 0.875rem; color: var(--text-secondary); }

.form-label { display: block; font-size: 0.8125rem; font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1); }

.code-row { display: flex; gap: var(--space-2); }
.code-row .el-input { flex: 1; }
.code-btn { white-space: nowrap; }

.password-strength { display: flex; align-items: center; gap: var(--space-2); margin-top: var(--space-1); }

.strength-bars { display: flex; gap: 3px; }

.strength-bar {
  width: 40px; height: 4px; border-radius: 2px; background: var(--surface-sunken);
  transition: background 0.3s;
}

.strength-bar.active.weak { background: var(--error); }
.strength-bar.active.mid { background: var(--gold-500); }
.strength-bar.active.strong { background: var(--success); }

.strength-text { font-size: 0.6875rem; font-weight: 600; }
.strength-text.weak { color: var(--error); }
.strength-text.mid { color: var(--gold-600); }
.strength-text.strong { color: var(--success); }

.link { color: var(--accent); font-weight: 600; text-decoration: none; font-size: 0.8125rem; }
.link:hover { color: var(--accent-hover); }

.auth-switch { text-align: center; margin-top: var(--space-5); font-size: 0.875rem; color: var(--text-secondary); }

@media (max-width: 768px) {
  .auth-page { flex-direction: column; }
  .auth-brand { min-height: 240px; padding: var(--space-6); }
  .brand-steps { display: none; }
  .auth-form-side { padding: var(--space-6); }
}
</style>
