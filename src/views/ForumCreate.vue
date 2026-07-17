<template>
  <div class="create-page">
    <div class="container-narrow">
      <button class="back-btn" @click="$router.push('/forum')">
        <el-icon><ArrowLeft /></el-icon> 返回论坛
      </button>

      <div class="form-card">
        <h1 class="form-title">发表新帖</h1>

        <el-form :model="form" label-position="top" class="post-form">
          <el-form-item label="帖子类型">
            <div class="type-selector">
              <button
                v-for="t in postTypes"
                :key="t.value"
                class="type-btn"
                :class="{ active: form.type === t.value }"
                @click="form.type = t.value"
              >
                <el-icon><component :is="t.icon" /></el-icon>
                {{ t.label }}
              </button>
            </div>
          </el-form-item>

          <el-form-item label="标题">
            <el-input v-model="form.title" placeholder="请输入帖子标题" maxlength="50" show-word-limit />
          </el-form-item>

          <el-form-item label="内容">
            <el-input v-model="form.content" type="textarea" :rows="8" placeholder="分享你的想法..." maxlength="2000" show-word-limit />
          </el-form-item>

          <el-form-item v-if="form.type === 'image'" label="上传图片">
            <el-upload action="#" list-type="picture-card" :auto-upload="false" :limit="9">
              <el-icon><Plus /></el-icon>
            </el-upload>
            <p class="upload-hint">最多上传9张图片</p>
          </el-form-item>

          <el-form-item v-if="form.type === 'video'" label="视频链接">
            <el-input v-model="form.videoUrl" placeholder="请输入视频链接" />
          </el-form-item>

          <el-form-item label="标签">
            <div class="tag-input-area">
              <el-tag
                v-for="tag in form.tags"
                :key="tag"
                closable
                @close="removeTag(tag)"
                class="tag-item"
              >
                {{ tag }}
              </el-tag>
              <el-input
                v-if="tagInputVisible"
                ref="tagInputRef"
                v-model="tagInputValue"
                size="small"
                style="width: 120px;"
                @keyup.enter="addTag"
                @blur="addTag"
              />
              <button v-else class="add-tag-btn" @click="showTagInput">+ 添加标签</button>
            </div>
          </el-form-item>

          <el-form-item>
            <button class="btn-primary btn-lg" @click="handleSubmit">
              <el-icon><Promotion /></el-icon> 发表帖子
            </button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Plus, Promotion, ChatDotRound, Picture, VideoPlay } from '@element-plus/icons-vue'
import { useForumStore } from '@/stores'
import { ElMessage } from 'element-plus'

const router = useRouter()
const forumStore = useForumStore()

const form = reactive({
  type: 'text',
  title: '',
  content: '',
  videoUrl: '',
  tags: ['红色文化']
})

const postTypes = [
  { value: 'text', label: '文字帖', icon: 'ChatDotRound' },
  { value: 'image', label: '图片帖', icon: 'Picture' },
  { value: 'video', label: '视频帖', icon: 'VideoPlay' },
]

const tagInputVisible = ref(false)
const tagInputValue = ref('')
const tagInputRef = ref(null)

const showTagInput = () => {
  tagInputVisible.value = true
  nextTick(() => tagInputRef.value?.focus())
}

const addTag = () => {
  if (tagInputValue.value && !form.tags.includes(tagInputValue.value)) {
    form.tags.push(tagInputValue.value)
  }
  tagInputVisible.value = false
  tagInputValue.value = ''
}

const removeTag = (tag) => { form.tags = form.tags.filter(t => t !== tag) }

const handleSubmit = () => {
  if (!form.title.trim() || !form.content.trim()) {
    ElMessage.warning('请填写标题和内容')
    return
  }
  forumStore.posts.unshift({
    id: Date.now(),
    title: form.title,
    type: form.type,
    author: '游客用户',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=guest',
    date: new Date().toLocaleString('zh-CN'),
    content: form.content,
    images: [],
    likes: 0,
    liked: false,
    favorited: false,
    views: 0,
    tags: form.tags,
    replies: []
  })
  ElMessage.success('发帖成功！')
  router.push('/forum')
}
</script>

<style scoped>
.create-page { padding: var(--space-6) 0 var(--space-16); }

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--space-5);
}

.back-btn:hover { color: var(--text-primary); }

.form-card {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-10);
}

.form-title {
  font-size: 1.5rem;
  font-weight: 900;
  margin-bottom: var(--space-8);
}

/* Type Selector */
.type-selector {
  display: flex;
  gap: var(--space-2);
}

.type-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 18px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--surface-sunken);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.type-btn:hover { border-color: var(--border-default); }

.type-btn.active {
  color: var(--accent);
  background: var(--red-50);
  border-color: var(--accent);
  font-weight: 600;
}

/* Upload */
.upload-hint {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-top: var(--space-2);
}

/* Tags */
.tag-input-area {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}

.tag-item { border-radius: var(--radius-sm); }

.add-tag-btn {
  padding: 4px 12px;
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  background: var(--surface-sunken);
  border: 1px dashed var(--border-default);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.add-tag-btn:hover { color: var(--accent); border-color: var(--accent); }

@media (max-width: 640px) {
  .form-card { padding: var(--space-6); }
}
</style>
