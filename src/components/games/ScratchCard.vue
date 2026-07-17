<template>
  <div class="gacha-card-wrap">
    <div class="gacha-header">
      <span class="gacha-title">{{ title }}</span>
      <span class="gacha-streak" v-if="streak > 0">连续 {{ streak }} 天</span>
    </div>

    <!-- 卡牌区域 -->
    <div class="gacha-stage">
      <!-- 粒子爆发层 -->
      <div class="particle-layer" v-if="bursting">
        <span
          v-for="p in particles"
          :key="p.id"
          class="particle"
          :style="p.style"
        >{{ p.char }}</span>
      </div>

      <!-- 光环层 -->
      <div class="glow-ring" :class="[rarityClass, { active: revealed }]"></div>

      <!-- 卡牌 -->
      <div
        class="card-flip"
        :class="{ flipped: revealed }"
        @click="pull"
      >
        <!-- 卡背 -->
        <div class="card-face card-back">
          <div class="back-pattern">
            <div class="back-icon">
              <span class="back-star">★</span>
            </div>
            <span class="back-text">点击翻牌</span>
          </div>
          <div class="back-border-glow"></div>
        </div>

        <!-- 卡面 -->
        <div class="card-face card-front" :class="rarityClass">
          <div class="front-shine"></div>
          <div class="front-rarity">{{ rarityLabel }}</div>
          <div class="front-icon">{{ currentResult.icon }}</div>
          <div class="front-text">{{ currentResult.text }}</div>
          <div class="front-sub">{{ currentResult.sub }}</div>
          <div class="front-stars">
            <span v-for="i in rarityStars" :key="i" class="star-pip">★</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="gacha-actions">
      <button v-if="revealed" class="btn-secondary btn-sm" @click="reset">
        再来一次
      </button>
      <span v-else class="gacha-hint">点击卡牌翻开</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '每日运势' },
  results: { type: Array, required: true },
  streak: { type: Number, default: 0 }
})

const revealed = ref(false)
const bursting = ref(false)
const particles = ref([])
const currentResult = ref(null)

// Rarity system
const rarities = {
  common:    { label: '普通', stars: 1, weight: 50 },
  rare:      { label: '稀有', stars: 2, weight: 30 },
  epic:      { label: '史诗', stars: 3, weight: 15 },
  legendary: { label: '传说', stars: 4, weight: 5 }
}

const pickRarity = () => {
  const roll = Math.random() * 100
  let sum = 0
  for (const [key, r] of Object.entries(rarities)) {
    sum += r.weight
    if (roll < sum) return key
  }
  return 'common'
}

const currentRarity = ref('common')
const rarityClass = computed(() => currentRarity.value)
const rarityLabel = computed(() => rarities[currentRarity.value].label)
const rarityStars = computed(() => rarities[currentRarity.value].stars)

// Particle burst
const burstChars = ['✦', '✧', '★', '☆', '⚡', '✨', '🔴', '🟡']

const fireBurst = () => {
  bursting.value = true
  const count = currentRarity.value === 'legendary' ? 30 : currentRarity.value === 'epic' ? 20 : 12
  particles.value = Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5
    const dist = 80 + Math.random() * 120
    return {
      id: Date.now() + i,
      char: burstChars[Math.floor(Math.random() * burstChars.length)],
      style: {
        '--tx': Math.cos(angle) * dist + 'px',
        '--ty': Math.sin(angle) * dist + 'px',
        animationDelay: Math.random() * 0.2 + 's',
        animationDuration: (0.6 + Math.random() * 0.4) + 's'
      }
    }
  })
  setTimeout(() => { bursting.value = false }, 1200)
}

const pull = () => {
  if (revealed.value) return
  currentRarity.value = pickRarity()
  // Filter results by rarity if they have rarity field, otherwise pick random
  const pool = props.results.filter(r => !r.rarity || r.rarity === currentRarity.value)
  currentResult.value = pool.length > 0
    ? pool[Math.floor(Math.random() * pool.length)]
    : props.results[Math.floor(Math.random() * props.results.length)]

  revealed.value = true
  setTimeout(fireBurst, 400)
}

const reset = () => {
  revealed.value = false
  bursting.value = false
  particles.value = []
  currentResult.value = null
}
</script>

<style scoped>
.gacha-card-wrap {
  text-align: center;
}

.gacha-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.gacha-title {
  font-size: 0.9375rem;
  font-weight: 800;
  color: var(--text-primary);
}

.gacha-streak {
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--gold-600);
  padding: 2px 10px;
  background: rgba(255,179,0,0.1);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
}

/* Stage */
.gacha-stage {
  position: relative;
  width: 200px;
  height: 280px;
  margin: 0 auto var(--space-4);
  perspective: 800px;
}

/* Glow ring */
.glow-ring {
  position: absolute;
  inset: -16px;
  border-radius: 28px;
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}

.glow-ring.active { opacity: 1; }

.glow-ring.common { box-shadow: 0 0 30px rgba(161,161,170,0.2); }
.glow-ring.rare { box-shadow: 0 0 40px rgba(59,130,246,0.3); animation: glow-pulse 2s ease-in-out infinite; }
.glow-ring.epic { box-shadow: 0 0 50px rgba(168,85,247,0.35); animation: glow-pulse 1.5s ease-in-out infinite; }
.glow-ring.legendary { box-shadow: 0 0 60px rgba(255,179,0,0.4), 0 0 100px rgba(229,57,53,0.2); animation: glow-pulse 1s ease-in-out infinite; }

@keyframes glow-pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.03); }
}

/* Card flip */
.card-flip {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
}

.card-flip.flipped {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Card Back */
.card-back {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border: 2px solid rgba(229,57,53,0.3);
}

.card-flip:hover .card-back {
  border-color: rgba(229,57,53,0.6);
}

.back-pattern {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

.back-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--red-600), var(--gold-500));
  display: flex;
  align-items: center;
  justify-content: center;
  animation: back-float 3s ease-in-out infinite;
}

@keyframes back-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.back-star {
  font-size: 1.75rem;
  color: white;
}

.back-text {
  font-size: 0.8125rem;
  font-weight: 600;
  color: rgba(255,255,255,0.4);
  letter-spacing: 0.1em;
}

.back-border-glow {
  position: absolute;
  inset: -2px;
  border-radius: 22px;
  background: conic-gradient(from 0deg, var(--red-600), var(--gold-500), var(--red-600));
  opacity: 0.15;
  animation: border-spin 4s linear infinite;
  z-index: 0;
}

@keyframes border-spin {
  to { transform: rotate(360deg); }
}

/* Card Front */
.card-front {
  transform: rotateY(180deg);
  padding: var(--space-5);
  gap: var(--space-2);
}

.card-front.common {
  background: linear-gradient(135deg, #374151, #4B5563);
  border: 2px solid rgba(161,161,170,0.3);
}

.card-front.rare {
  background: linear-gradient(135deg, #1E3A5F, #2563EB);
  border: 2px solid rgba(59,130,246,0.4);
}

.card-front.epic {
  background: linear-gradient(135deg, #3B0764, #7C3AED);
  border: 2px solid rgba(168,85,247,0.4);
}

.card-front.legendary {
  background: linear-gradient(135deg, #78350F, #D97706, #F59E0B, #D97706, #78350F);
  background-size: 200% 200%;
  animation: legendary-bg 3s ease infinite;
  border: 2px solid rgba(255,179,0,0.5);
}

@keyframes legendary-bg {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* Shine sweep */
.front-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transform: skewX(-20deg);
  animation: shine-sweep 2s ease-in-out 0.5s infinite;
}

@keyframes shine-sweep {
  0% { left: -100%; }
  50% { left: 150%; }
  100% { left: 150%; }
}

.front-rarity {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.common .front-rarity { background: rgba(161,161,170,0.2); color: rgba(255,255,255,0.7); }
.rare .front-rarity { background: rgba(59,130,246,0.3); color: #93C5FD; }
.epic .front-rarity { background: rgba(168,85,247,0.3); color: #C4B5FD; }
.legendary .front-rarity { background: rgba(255,179,0,0.3); color: #FCD34D; }

.front-icon {
  font-size: 3rem;
  margin-bottom: var(--space-2);
}

.front-text {
  font-size: 1.125rem;
  font-weight: 800;
  color: white;
}

.front-sub {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.65);
  line-height: 1.5;
  max-width: 160px;
}

.front-stars {
  display: flex;
  gap: 4px;
  margin-top: var(--space-2);
}

.star-pip {
  font-size: 0.875rem;
  color: var(--gold-400);
}

.common .star-pip { color: rgba(255,255,255,0.4); }

/* Particles */
.particle-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
}

.particle {
  position: absolute;
  font-size: 1rem;
  animation: particle-burst ease-out forwards;
}

@keyframes particle-burst {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--tx), var(--ty)) scale(0);
    opacity: 0;
  }
}

/* Actions */
.gacha-actions {
  min-height: 32px;
}

.gacha-hint {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  animation: hint-pulse 2s ease-in-out infinite;
}

@keyframes hint-pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
