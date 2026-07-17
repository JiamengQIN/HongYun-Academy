import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'

const appRoutes = [
  { path: '/home', name: 'Home', component: () => import('@/views/Home.vue') },
  { path: '/profile', name: 'Profile', component: () => import('@/views/Profile.vue') },
  { path: '/news', name: 'NewsList', component: () => import('@/views/NewsList.vue') },
  { path: '/news/:id', name: 'NewsDetail', component: () => import('@/views/NewsDetail.vue') },
  { path: '/exam', name: 'ExamStudy', component: () => import('@/views/ExamStudy.vue') },
  { path: '/exam/quiz', name: 'ExamQuiz', component: () => import('@/views/ExamQuiz.vue') },
  { path: '/exam/mistakes', name: 'ExamMistakes', component: () => import('@/views/ExamMistakes.vue') },
  { path: '/forum', name: 'ForumList', component: () => import('@/views/ForumList.vue') },
  { path: '/forum/create', name: 'ForumCreate', component: () => import('@/views/ForumCreate.vue') },
  { path: '/forum/:id', name: 'ForumPost', component: () => import('@/views/ForumPost.vue') },
  { path: '/landmarks', name: 'LandmarkMap', component: () => import('@/views/LandmarkMap.vue') },
  { path: '/landmarks/:id', name: 'LandmarkDetail', component: () => import('@/views/LandmarkDetail.vue') },
  { path: '/landmarks/:id/vr', name: 'LandmarkVR', component: () => import('@/views/LandmarkVR.vue') },
]

const layoutRoutes = appRoutes.map(r => ({
  path: r.path,
  component: AppLayout,
  children: [{ path: '', name: r.name, component: r.component }]
}))

const routes = [
  { path: '/', name: 'Landing', component: () => import('@/views/Landing.vue') },
  { path: '/login', name: 'Login', component: () => import('@/views/Login.vue') },
  { path: '/register', name: 'Register', component: () => import('@/views/Register.vue') },
  { path: '/forgot-password', name: 'ForgotPassword', component: () => import('@/views/ForgotPassword.vue') },
  ...layoutRoutes
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
