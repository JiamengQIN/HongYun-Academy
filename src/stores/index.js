import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockNews } from '@/mock/news'
import { mockExamQuestions, mockMistakes } from '@/mock/exam'
import { mockPosts } from '@/mock/forum'
import { mockLandmarks } from '@/mock/landmarks'

export const useNewsStore = defineStore('news', () => {
  const newsList = ref(mockNews)
  const categories = ref(['全部', '时政要闻', '红色历史', '党建动态', '社会热点'])
  const getNewsById = (id) => newsList.value.find(n => n.id === Number(id))
  return { newsList, categories, getNewsById }
})

export const useExamStore = defineStore('exam', () => {
  const questions = ref(mockExamQuestions)
  const mistakes = ref(mockMistakes)
  const currentIndex = ref(0)
  const answers = ref({})
  const showResult = ref(false)

  const currentQuestion = computed(() => questions.value[currentIndex.value])
  const score = computed(() => {
    let c = 0
    questions.value.forEach((q, i) => { if (answers.value[i] === q.answer) c++ })
    return c
  })

  const submitAnswer = (i, a) => {
    answers.value[i] = a
    if (a !== questions.value[i].answer) {
      if (!mistakes.value.find(m => m.id === questions.value[i].id)) {
        mistakes.value.push({ ...questions.value[i], userAnswer: a })
      }
    }
  }
  const nextQuestion = () => { if (currentIndex.value < questions.value.length - 1) currentIndex.value++ }
  const finishQuiz = () => { showResult.value = true }
  const resetQuiz = () => { currentIndex.value = 0; answers.value = {}; showResult.value = false }
  const removeMistake = (id) => { mistakes.value = mistakes.value.filter(m => m.id !== id) }

  return { questions, mistakes, currentIndex, answers, showResult, currentQuestion, score, submitAnswer, nextQuestion, finishQuiz, resetQuiz, removeMistake }
})

export const useForumStore = defineStore('forum', () => {
  const posts = ref(mockPosts)
  const getPostById = (id) => posts.value.find(p => p.id === Number(id))
  const toggleLike = (pid) => { const p = getPostById(pid); if (p) { p.liked = !p.liked; p.likes += p.liked ? 1 : -1 } }
  const toggleFavorite = (pid) => { const p = getPostById(pid); if (p) p.favorited = !p.favorited }
  const addReply = (pid, r) => { const p = getPostById(pid); if (p) p.replies.push({ id: Date.now(), ...r, time: '刚刚', likes: 0, liked: false, children: [] }) }
  const addSubReply = (pid, parentId, r) => {
    const p = getPostById(pid); if (!p) return
    const parent = findReply(p.replies, parentId)
    if (parent) { if (!parent.children) parent.children = []; parent.children.push({ id: Date.now(), ...r, time: '刚刚', likes: 0, liked: false, children: [] }) }
  }
  const findReply = (replies, id) => { for (const r of replies) { if (r.id === id) return r; if (r.children) { const f = findReply(r.children, id); if (f) return f } } return null }
  return { posts, getPostById, toggleLike, toggleFavorite, addReply, addSubReply }
})

export const useLandmarkStore = defineStore('landmark', () => {
  const landmarks = ref(mockLandmarks)
  const getLandmarkById = (id) => landmarks.value.find(l => l.id === Number(id))
  return { landmarks, getLandmarkById }
})
