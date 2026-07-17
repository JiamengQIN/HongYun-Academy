<template>
  <footer class="app-footer">
    <div class="footer-inner container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="@/assets/logos/logo-horizontal.svg" alt="红韵学堂" class="footer-logo" />
          <p class="footer-desc">传承红色基因，赓续精神血脉。<br/>红色地标学习讨论平台。</p>
        </div>
        <div class="footer-col">
          <h4>快速导航</h4>
          <router-link to="/news">新闻资讯</router-link>
          <router-link to="/exam">考公学习</router-link>
          <router-link to="/forum">论坛讨论</router-link>
          <router-link to="/landmarks">红色地标</router-link>
        </div>
        <div class="footer-col">
          <h4>关于我们</h4>
          <a href="#">平台介绍</a>
          <a href="#">使用指南</a>
          <a href="#">意见反馈</a>
          <a href="#">联系我们</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 红韵学堂 · 红色地标学习讨论平台</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.app-footer {
  background: var(--zinc-900);
  color: rgba(255,255,255,0.7);
  padding: var(--space-16) 0 0;
  margin-top: var(--space-20);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-12);
  margin-bottom: var(--space-12);
}

.footer-logo {
  height: 32px;
  width: auto;
  margin-bottom: var(--space-4);
  filter: brightness(0) invert(1);
  opacity: 0.85;
}

.footer-desc {
  font-size: 0.8125rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.45);
}

.footer-col h4 {
  font-size: 0.875rem;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  margin-bottom: var(--space-4);
}

.footer-col a {
  display: block;
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.45);
  text-decoration: none;
  padding: var(--space-1) 0;
  transition: color var(--duration-fast);
}

.footer-col a:hover {
  color: var(--red-400);
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: var(--space-5) 0;
  text-align: center;
}

.footer-bottom p {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.3);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }
}
</style>
