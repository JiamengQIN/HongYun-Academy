<template>
  <div class="auth-page">
    <div class="auth-brand">
      <canvas ref="canvasRef" class="brand-canvas"></canvas>
      <div class="brand-content">
        <router-link to="/" class="brand-logo">
          <img src="@/assets/logos/logo.svg" alt="" class="logo-icon" />
          <span>红韵学堂</span>
        </router-link>
        <h1 class="brand-title">找回你的密码</h1>
        <p class="brand-sub">别担心，我们帮你找回</p>
        <div class="brand-illustration">
          <div class="lock-icon">
            <el-icon :size="48"><Lock /></el-icon>
          </div>
        </div>
      </div>
    </div>

    <div class="auth-form-side">
      <div class="auth-form-wrap">
        <!-- Step 1: 输入手机号 -->
        <div v-if="step === 1">
          <div class="form-header">
            <h2>忘记密码</h2>
            <p>输入你的手机号，我们将发送验证码</p>
          </div>
          <el-form :model="form" :rules="rules1" ref="form1Ref" class="auth-form">
            <el-form-item prop="phone">
              <label class="form-label">手机号</label>
              <el-input v-model="form.phone" placeholder="请输入注册时的手机号" size="large" prefix-icon="Iphone" />
            </el-form-item>
            <el-form-item>
              <button class="btn-primary btn-lg" style="width:100%" @click.prevent="sendCode" :disabled="loading">
                {{ loading ? '发送中...' : '发送验证码' }}
              </button>
            </el-form-item>
          </el-form>
        </div>

        <!-- Step 2: 输入验证码 -->
        <div v-if="step === 2">
          <div class="form-header">
            <h2>验证身份</h2>
            <p>验证码已发送至 {{ form.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') }}</p>
          </div>
          <div class="code-input-group">
            <input
              v-for="(_, i) in 6"
              :key="i"
              type="text"
              maxlength="1"
              class="code-input"
              :class="{ active: codeFocus === i, filled: form.code[i] }"
              :ref="el => codeRefs[i] = el"
              v-model="form.code[i]"
              @input="onCodeInput(i)"
              @keydown.backspace="onCodeBackspace(i)"
              @focus="codeFocus = i"
              @blur="codeFocus = -1"
            />
          </div>
          <div class="resend-row">
            <span v-if="codeCooldown > 0" class="cooldown">{{ codeCooldown }}s 后可重发</span>
            <button v-else class="link-btn" @click="sendCode">重新发送验证码</button>
          </div>
          <button class="btn-primary btn-lg" style="width:100%;margin-top:var(--space-5)" @click.prevent="verifyCode">
            验证
          </button>
        </div>

        <!-- Step 3: 设置新密码 -->
        <div v-if="step === 3">
          <div class="form-header">
            <h2>设置新密码</h2>
            <p>请设置一个安全的新密码</p>
          </div>
          <el-form :model="form" :rules="rules3" ref="form3Ref" class="auth-form">
            <el-form-item prop="newPassword">
              <label class="form-label">新密码</label>
              <el-input v-model="form.newPassword" placeholder="至少6位密码" type="password" size="large" prefix-icon="Lock" show-password />
            </el-form-item>
            <el-form-item prop="confirmPassword">
              <label class="form-label">确认新密码</label>
              <el-input v-model="form.confirmPassword" placeholder="再次输入新密码" type="password" size="large" prefix-icon="Lock" show-password />
            </el-form-item>
            <el-form-item>
              <button class="btn-primary btn-lg" style="width:100%" @click.prevent="resetPassword" :disabled="loading">
                {{ loading ? '重置中...' : '重置密码' }}
              </button>
            </el-form-item>
          </el-form>
        </div>

        <!-- Step 4: 成功 -->
        <div v-if="step === 4" class="success-state">
          <div class="success-icon">
            <el-icon :size="56"><CircleCheck /></el-icon>
          </div>
          <h2>密码重置成功！</h2>
          <p>你的密码已更新，请使用新密码登录</p>
          <button class="btn-primary btn-lg" style="width:100%;margin-top:var(--space-6)" @click="window.location.href='/login'">
            去登录
          </button>
        </div>

        <p class="auth-switch" v-if="step < 4">
          <router-link to="/login" class="link">
            <el-icon><ArrowLeft /></el-icon> 返回登录
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
import { Lock, ArrowLeft, CircleCheck } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const step = ref(1)
const loading = ref(false)
const canvasRef = ref(null)
const form1Ref = ref(null)
const form3Ref = ref(null)
const codeFocus = ref(-1)
const codeCooldown = ref(0)
const codeRefs = ref([])

const form = reactive({
  phone: '',
  code: Array(6).fill(''),
  newPassword: '',
  confirmPassword: ''
})

const rules1 = { phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }] }
const rules3 = {
  newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }, { min: 6, message: '密码至少6位', trigger: 'blur' }],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: (r, v, cb) => v === form.newPassword ? cb() : cb(new Error('两次密码不一致')), trigger: 'blur' }
  ]
}

const sendCode = async () => {
  if (step.value === 1 && form1Ref.value) {
    try { await form1Ref.value.validate() } catch { return }
  }
  codeCooldown.value = 60
  const timer = setInterval(() => { codeCooldown.value--; if (codeCooldown.value <= 0) clearInterval(timer) }, 1000)
  if (step.value === 1) step.value = 2
  ElMessage.success('验证码已发送')
  nextTick(() => codeRefs.value[0]?.focus())
}

const onCodeInput = (i) => {
  if (form.code[i] && i < 5) codeRefs.value[i + 1]?.focus()
}

const onCodeBackspace = (i) => {
  if (!form.code[i] && i > 0) codeRefs.value[i - 1]?.focus()
}

const verifyCode = () => {
  const code = form.code.join('')
  if (code.length < 6) { ElMessage.warning('请输入完整验证码'); return }
  step.value = 3
}

const resetPassword = async () => {
  if (!form3Ref.value) return
  try {
    await form3Ref.value.validate()
    loading.value = true
    setTimeout(() => { loading.value = false; step.value = 4; ElMessage.success('密码重置成功！') }, 1000)
  } catch {}
}

// Particles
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
  const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * w(), y: Math.random() * h(),
    r: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
    alpha: Math.random() * 0.3 + 0.1, isGold: Math.random() > 0.7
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
.brand-content { position: relative; z-index: 2; max-width: 420px; text-align: center; }

.brand-logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; margin-bottom: var(--space-10); }
.brand-logo .logo-icon { width: 36px; height: 36px; border-radius: 10px; }
.brand-logo span { font-size: 1.25rem; font-weight: 800; color: white; }

.brand-title { font-size: clamp(1.5rem, 2.5vw, 2rem); font-weight: 900; color: white; margin-bottom: var(--space-3); }
.brand-sub { font-size: 0.875rem; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; margin-bottom: var(--space-10); }

.lock-icon {
  width: 80px; height: 80px; border-radius: 50%; margin: 0 auto;
  background: rgba(229,57,53,0.1); border: 2px solid rgba(229,57,53,0.2);
  display: flex; align-items: center; justify-content: center; color: var(--red-400);
  animation: float 4s ease-in-out infinite;
}

@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

/* Form Side */
.auth-form-side { flex: 1; display: flex; align-items: center; justify-content: center; padding: var(--space-10); background: var(--surface-card); }
.auth-form-wrap { width: 100%; max-width: 380px; }

.form-header { margin-bottom: var(--space-8); }
.form-header h2 { font-size: 1.75rem; font-weight: 900; margin-bottom: var(--space-2); }
.form-header p { font-size: 0.875rem; color: var(--text-secondary); }

.form-label { display: block; font-size: 0.8125rem; font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-1); }

/* Code Input */
.code-input-group {
  display: flex; gap: var(--space-2); justify-content: center; margin-bottom: var(--space-4); margin-top: var(--space-4);
}

.code-input {
  width: 48px; height: 56px; text-align: center; font-size: 1.375rem; font-weight: 700;
  font-family: var(--font-mono); border: 2px solid var(--border-default); border-radius: var(--radius-md);
  background: var(--surface-card); color: var(--text-primary); outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.code-input.active { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(229,57,53,0.1); }
.code-input.filled { border-color: var(--accent); background: var(--red-50); }

.resend-row { text-align: center; margin-bottom: var(--space-4); }
.cooldown { font-size: 0.8125rem; color: var(--text-tertiary); font-family: var(--font-mono); }

.link-btn {
  font-size: 0.8125rem; font-weight: 600; color: var(--accent); background: none;
  border: none; cursor: pointer;
}

/* Success */
.success-state { text-align: center; padding: var(--space-8) 0; }

.success-icon {
  width: 80px; height: 80px; border-radius: 50%; margin: 0 auto var(--space-6);
  background: rgba(16,185,129,0.1); display: flex; align-items: center; justify-content: center;
  color: var(--success); animation: scale-in 0.5s var(--ease-spring);
}

@keyframes scale-in { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.success-state h2 { font-size: 1.5rem; font-weight: 900; margin-bottom: var(--space-2); }
.success-state p { font-size: 0.875rem; color: var(--text-secondary); }

.link { color: var(--accent); font-weight: 600; text-decoration: none; font-size: 0.875rem; display: inline-flex; align-items: center; gap: 4px; }
.link:hover { color: var(--accent-hover); }

.auth-switch { text-align: center; margin-top: var(--space-6); }

@media (max-width: 768px) {
  .auth-page { flex-direction: column; }
  .auth-brand { min-height: 240px; padding: var(--space-6); }
  .lock-icon { display: none; }
  .auth-form-side { padding: var(--space-6); }
}
</style>
