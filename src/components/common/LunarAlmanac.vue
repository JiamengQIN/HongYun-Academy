<template>
  <div class="lunar-card">
    <div class="lunar-date">
      <span class="lunar-day">{{ lunar.day }}</span>
      <div class="lunar-info">
        <span class="lunar-month">{{ lunar.month }}月</span>
        <span class="lunar-year">{{ lunar.year }}年</span>
      </div>
    </div>
    <div class="lunar-detail">
      <div class="lunar-row">
        <span class="lunar-label">农历</span>
        <span class="lunar-value">{{ lunar.chineseMonth }}月{{ lunar.chineseDay }}</span>
      </div>
      <div class="lunar-row">
        <span class="lunar-label">节气</span>
        <span class="lunar-value">{{ lunar.solarTerm || '无' }}</span>
      </div>
      <div class="lunar-row">
        <span class="lunar-label">宜</span>
        <span class="lunar-value good">{{ almanac.good.join('  ') }}</span>
      </div>
      <div class="lunar-row">
        <span class="lunar-label bad-label">忌</span>
        <span class="lunar-value bad">{{ almanac.bad.join('  ') }}</span>
      </div>
    </div>
    <div class="lunar-fortune">
      <span class="fortune-label">今日运势</span>
      <span class="fortune-text">{{ almanac.fortune }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// 天干地支
const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
const chineseMonths = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']
const chineseDays = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
]
const weekDays = ['日', '一', '二', '三', '四', '五', '六']

// 简化的农历计算（基于已知的2026年农历数据）
// 实际项目中应使用 lunar-javascript 等库
const lunarData = {
  2026: {
    // 农历月数据：[闰月标志, 每月天数]
    months: [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30], // 2026年农历各月天数
    leapMonth: 0, // 0=无闰月
    springFestival: { month: 2, day: 17 } // 2026年春节: 公历2月17日
  }
}

const getLunarDate = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  // 简化算法：基于春节日期推算
  // 2026年春节是2月17日（农历正月初一）
  const spring = new Date(2026, 1, 17) // Feb 17
  const target = new Date(year, month - 1, day)
  const diffDays = Math.floor((target - spring) / (1000 * 60 * 60 * 24))

  let lunarMonth, lunarDay
  if (diffDays < 0) {
    // 春节之前属于2025农历年
    lunarMonth = 12
    lunarDay = 30 + diffDays + 1
    if (lunarDay <= 0) { lunarMonth = 11; lunarDay += 30 }
  } else {
    const monthLengths = [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30]
    let remaining = diffDays
    lunarMonth = 1
    for (let i = 0; i < 12; i++) {
      if (remaining < monthLengths[i]) {
        lunarDay = remaining + 1
        break
      }
      remaining -= monthLengths[i]
      lunarMonth++
    }
    if (lunarMonth > 12) { lunarMonth = 12; lunarDay = 30 }
  }

  return {
    year: year,
    month,
    day,
    weekDay: weekDays[date.getDay()],
    lunarMonth: lunarMonth - 1,
    lunarDay: lunarDay - 1,
    chineseMonth: chineseMonths[Math.max(0, Math.min(11, lunarMonth - 1))],
    chineseDay: chineseDays[Math.max(0, Math.min(29, lunarDay - 1))],
    ganZhi: tianGan[(year - 4) % 10] + diZhi[(year - 4) % 12],
    solarTerm: getSolarTerm(month, day)
  }
}

const getSolarTerm = (m, d) => {
  const terms = {
    '1-5': '小寒', '1-20': '大寒', '2-3': '立春', '2-18': '雨水',
    '3-5': '惊蛰', '3-20': '春分', '4-4': '清明', '4-20': '谷雨',
    '5-5': '立夏', '5-21': '小满', '6-5': '芒种', '6-21': '夏至',
    '7-7': '小暑', '7-22': '大暑', '8-7': '立秋', '8-22': '处暑',
    '9-7': '白露', '9-22': '秋分', '10-8': '寒露', '10-23': '霜降',
    '11-7': '立冬', '11-22': '小雪', '12-7': '大雪', '12-21': '冬至'
  }
  return terms[`${m}-${d}`] || ''
}

// 黄历数据（基于日期生成）
const getAlmanac = (date) => {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  const hash = (seed * 9301 + 49297) % 233280
  const rand = (n) => {
    const h = (hash * n * 9301 + 49297) % 233280
    return h / 233280
  }

  const goodPool = ['学习', '读书', '考试', '出行', '祭祀', '祈福', '求嗣', '开光', '出行', '会友', '求职', '面试', '签约', '搬迁']
  const badPool = ['动土', '破土', '安葬', '远行', '诉讼', '搬家', '开业', '手术']

  const goodCount = 2 + Math.floor(rand(1) * 3)
  const badCount = 2 + Math.floor(rand(2) * 2)

  const pick = (pool, count, seed) => {
    const result = []
    const used = new Set()
    for (let i = 0; i < count; i++) {
      let idx = Math.floor(rand(seed + i * 7) * pool.length)
      while (used.has(idx)) idx = (idx + 1) % pool.length
      used.add(idx)
      result.push(pool[idx])
    }
    return result
  }

  const fortunes = [
    '诸事顺利，宜把握机遇',
    '稳中求进，不宜冒进',
    '贵人相助，逢凶化吉',
    '静待时机，蓄势待发',
    '事半功倍，适合行动',
    '小有波折，谨慎为上'
  ]

  return {
    good: pick(goodPool, goodCount, 3),
    bad: pick(badPool, badCount, 5),
    fortune: fortunes[Math.floor(rand(7) * fortunes.length)]
  }
}

const now = new Date()
const lunar = getLunarDate(now)
const almanac = getAlmanac(now)
</script>

<style scoped>
.lunar-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-5);
  min-width: 200px;
}

.lunar-date {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--border-subtle);
}

.lunar-day {
  font-family: var(--font-mono);
  font-size: 2rem;
  font-weight: 900;
  color: var(--accent);
  line-height: 1;
}

.lunar-info {
  display: flex;
  flex-direction: column;
}

.lunar-month {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}

.lunar-year {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.lunar-detail {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-bottom: var(--space-3);
}

.lunar-row {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-size: 0.75rem;
}

.lunar-label {
  flex-shrink: 0;
  width: 24px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background: rgba(16,185,129,0.1);
  color: var(--success);
  font-weight: 700;
  font-size: 0.6875rem;
}

.lunar-label.bad-label {
  background: var(--red-50);
  color: var(--accent);
}

.lunar-value {
  flex: 1;
  color: var(--text-secondary);
  line-height: 1.5;
}

.lunar-value.good { color: var(--success); }
.lunar-value.bad { color: var(--accent); }

.lunar-fortune {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background: var(--surface-sunken);
  border-radius: var(--radius-sm);
}

.fortune-label {
  font-size: 0.625rem;
  font-weight: 700;
  color: var(--gold-600);
  flex-shrink: 0;
  padding: 1px 6px;
  background: rgba(255,179,0,0.1);
  border-radius: 3px;
}

.fortune-text {
  font-size: 0.75rem;
  color: var(--text-secondary);
}
</style>
