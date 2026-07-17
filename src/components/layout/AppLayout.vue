<template>
  <div class="app-layout">
    <AppHeader />
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import AppHeader from './AppHeader.vue'
</script>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
  padding-top: var(--nav-height);
}

.page-enter-active {
  animation: fade-in-up var(--duration-slow) var(--ease-out-expo);
}
.page-leave-active {
  animation: fade-in var(--duration-fast) var(--ease-out-expo) reverse;
}
</style>
