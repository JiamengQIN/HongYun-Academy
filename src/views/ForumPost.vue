<template>
  <div class="post-page" v-if="post">
    <div class="container-narrow">
      <button class="back-btn" @click="$router.push('/forum')">
        <el-icon><ArrowLeft /></el-icon> 返回论坛
      </button>

      <!-- 帖子主体 -->
      <div class="post-main">
        <div class="post-header">
          <img :src="post.avatar" class="post-avatar" />
          <div class="post-author-info">
            <span class="post-author">{{ post.author }}</span>
            <span class="post-date">{{ post.date }}</span>
          </div>
          <span class="post-type-tag" :class="post.type">{{ typeLabels[post.type] }}</span>
        </div>

        <h1 class="post-title">{{ post.title }}</h1>
        <div class="post-content">{{ post.content }}</div>

        <div v-if="post.images.length > 0" class="post-images">
          <img v-for="(img, i) in post.images" :key="i" :src="img" class="content-img" @click="openLightbox(img)" />
        </div>

        <div class="post-tags">
          <span v-for="tag in post.tags" :key="tag" class="tag"># {{ tag }}</span>
        </div>

        <!-- 互动按钮 -->
        <div class="interaction-bar">
          <button class="interact-pill" :class="{ active: post.liked }" @click="forumStore.toggleLike(post.id)">
            <el-icon><Pointer /></el-icon> {{ post.likes }}
          </button>
          <button class="interact-pill" :class="{ active: post.favorited }" @click="forumStore.toggleFavorite(post.id)">
            <el-icon><Star /></el-icon> {{ post.favorited ? '已收藏' : '收藏' }}
          </button>
          <button class="interact-pill" @click="focusReply">
            <el-icon><ChatDotRound /></el-icon> {{ totalReplies }}
          </button>
        </div>
      </div>

      <!-- 回复区 -->
      <div class="replies-section">
        <h2 class="replies-title">回复 ({{ totalReplies }})</h2>

        <!-- 气泡回复列表 -->
        <div class="replies-list">
          <div v-for="reply in post.replies" :key="reply.id" class="reply-bubble">
            <img :src="reply.avatar" class="reply-avatar" />
            <div class="reply-body">
              <div class="reply-header">
                <span class="reply-author">{{ reply.author }}</span>
                <span class="reply-time">{{ reply.time }}</span>
              </div>
              <div class="reply-content-box">
                <p>{{ reply.content }}</p>
              </div>
              <div class="reply-actions">
                <button class="reply-action" :class="{ active: reply.liked }" @click="toggleReplyLike(reply)">
                  <el-icon><Pointer /></el-icon> {{ reply.likes }}
                </button>
                <button class="reply-action" @click="startSubReply(reply)">
                  <el-icon><ChatDotRound /></el-icon> 回复
                </button>
              </div>

              <!-- 子回复 -->
              <div v-if="reply.children?.length" class="sub-replies">
                <div v-for="sub in reply.children" :key="sub.id" class="sub-reply-bubble">
                  <img :src="sub.avatar" class="sub-avatar" />
                  <div class="sub-body">
                    <div class="reply-header">
                      <span class="reply-author">{{ sub.author }}</span>
                      <span class="reply-time">{{ sub.time }}</span>
                    </div>
                    <div class="reply-content-box sub-box">
                      <p>{{ sub.content }}</p>
                    </div>
                    <div class="reply-actions">
                      <button class="reply-action" :class="{ active: sub.liked }" @click="toggleReplyLike(sub)">
                        <el-icon><Pointer /></el-icon> {{ sub.likes }}
                      </button>
                      <button class="reply-action" @click="startSubReply(reply, sub)">
                        <el-icon><ChatDotRound /></el-icon> 回复
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 子回复输入框 -->
              <div v-if="replyingTo?.parent?.id === reply.id" class="sub-reply-input">
                <el-input
                  v-model="subReplyText"
                  :placeholder="`回复 @${replyingTo.target}...`"
                  type="textarea"
                  :rows="2"
                  resize="none"
                />
                <div class="sub-reply-actions">
                  <button class="btn-sm" style="background:var(--surface-sunken);border:1px solid var(--border-default);border-radius:var(--radius-sm);padding:4px 14px;cursor:pointer;font-size:0.75rem;" @click="replyingTo = null">取消</button>
                  <button class="btn-primary btn-sm" @click="submitSubReply(reply.id)">发送</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部固定回复框 -->
      <div class="reply-input-bar">
        <el-input
          ref="replyInputRef"
          v-model="replyText"
          placeholder="说说你的想法..."
          size="large"
          @keyup.enter="submitReply"
        >
          <template #append>
            <button class="send-btn" @click="submitReply" :disabled="!replyText.trim()">发送</button>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 图片灯箱 -->
    <el-dialog v-model="lightboxVisible" width="80%" center destroy-on-close>
      <img :src="lightboxSrc" style="width:100%;border-radius:var(--radius-md);" />
    </el-dialog>

    <EmojiRain ref="emojiRainRef" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, Pointer, Star, ChatDotRound } from '@element-plus/icons-vue'
import { useForumStore } from '@/stores'
import { ElMessage } from 'element-plus'
import EmojiRain from '@/components/games/EmojiRain.vue'

const route = useRoute()
const forumStore = useForumStore()

const post = computed(() => forumStore.getPostById(route.params.id))
const typeLabels = { text: '文字', image: '图文', video: '视频' }

const replyText = ref('')
const subReplyText = ref('')
const replyingTo = ref(null)
const replyInputRef = ref(null)
const lightboxVisible = ref(false)
const lightboxSrc = ref('')

const totalReplies = computed(() => {
  if (!post.value) return 0
  let c = post.value.replies.length
  post.value.replies.forEach(r => { c += r.children?.length || 0 })
  return c
})

const emojiRainRef = ref(null)

const toggleReplyLike = (r) => {
  r.liked = !r.liked
  r.likes += r.liked ? 1 : -1
  if (r.liked && emojiRainRef.value) emojiRainRef.value.rain()
}

const startSubReply = (parent, sub) => {
  replyingTo.value = { parent, target: sub?.author || parent.author }
}

const submitReply = () => {
  if (!replyText.value.trim()) return
  forumStore.addReply(post.value.id, {
    author: '游客用户',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=guest',
    content: replyText.value
  })
  replyText.value = ''
  ElMessage.success('回复成功！')
}

const submitSubReply = (parentId) => {
  if (!subReplyText.value.trim()) return
  forumStore.addSubReply(post.value.id, parentId, {
    author: '游客用户',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=guest',
    content: subReplyText.value
  })
  subReplyText.value = ''
  replyingTo.value = null
  ElMessage.success('回复成功！')
}

const focusReply = () => { replyInputRef.value?.focus() }
const openLightbox = (src) => { lightboxSrc.value = src; lightboxVisible.value = true }
</script>

<style scoped>
.post-page { padding: var(--space-6) 0 calc(var(--space-16) + 60px); }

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

/* Post Main */
.post-main {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  margin-bottom: var(--space-6);
}

.post-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.post-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--surface-sunken); flex-shrink: 0; }
.post-author-info { flex: 1; }
.post-author { display: block; font-size: 0.9375rem; font-weight: 700; }
.post-date { font-size: 0.75rem; color: var(--text-tertiary); }

.post-type-tag {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 600;
}

.post-type-tag.text { background: rgba(16,185,129,0.1); color: var(--success); }
.post-type-tag.image { background: rgba(92,107,192,0.1); color: #5C6BC0; }
.post-type-tag.video { background: var(--red-50); color: var(--accent); }

.post-title { font-size: 1.5rem; font-weight: 900; line-height: 1.4; margin-bottom: var(--space-4); }

.post-content {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.8;
  white-space: pre-line;
  margin-bottom: var(--space-5);
}

.post-images {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.content-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: transform 0.3s;
}

.content-img:hover { transform: scale(1.02); }

.post-tags { display: flex; gap: var(--space-2); margin-bottom: var(--space-5); flex-wrap: wrap; }
.tag { font-size: 0.75rem; font-weight: 500; color: var(--success); }

/* Interaction Bar */
.interaction-bar {
  display: flex;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-subtle);
}

.interact-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--surface-sunken);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: color var(--duration-fast), background var(--duration-fast), border-color var(--duration-fast), transform var(--duration-fast) var(--ease-out-quart);
}

.interact-pill:hover { border-color: var(--border-default); color: var(--text-primary); }

.interact-pill.active {
  color: var(--accent);
  background: var(--red-50);
  border-color: var(--red-200);
}

/* Replies */
.replies-section { margin-bottom: var(--space-6); }

.replies-title {
  font-size: 1.125rem;
  font-weight: 800;
  margin-bottom: var(--space-5);
}

.replies-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.reply-bubble {
  display: flex;
  gap: var(--space-3);
}

.reply-avatar { width: 38px; height: 38px; border-radius: 50%; background: var(--surface-sunken); flex-shrink: 0; }

.reply-body { flex: 1; min-width: 0; }

.reply-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-2);
}

.reply-author { font-size: 0.8125rem; font-weight: 700; color: var(--text-primary); }
.reply-time { font-size: 0.6875rem; color: var(--text-tertiary); }

.reply-content-box {
  background: var(--surface-sunken);
  border-radius: var(--radius-md);
  border-top-left-radius: 2px;
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-2);
  display: inline-block;
  max-width: 100%;
}

.reply-content-box p {
  font-size: 0.875rem;
  color: var(--text-primary);
  line-height: 1.6;
}

.reply-actions {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-2);
}

.reply-action {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color var(--duration-fast);
  padding: 0;
}

.reply-action:hover { color: var(--accent); }
.reply-action.active { color: var(--accent); }

/* Sub Replies */
.sub-replies {
  margin-top: var(--space-3);
  padding: var(--space-4);
  background: var(--surface-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.sub-reply-bubble {
  display: flex;
  gap: var(--space-2);
}

.sub-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--surface-sunken); flex-shrink: 0; }
.sub-body { flex: 1; min-width: 0; }

.sub-box {
  background: var(--surface-page);
  border-top-left-radius: 2px;
}

/* Sub Reply Input */
.sub-reply-input {
  margin-top: var(--space-3);
  padding: var(--space-3);
  background: var(--surface-sunken);
  border-radius: var(--radius-md);
}

.sub-reply-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

/* Bottom Reply Bar */
.reply-input-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-3) var(--space-6);
  background: var(--surface-card);
  border-top: 1px solid var(--border-default);
  z-index: 100;
  box-shadow: 0 -4px 16px rgba(0,0,0,0.04);
}

.reply-input-bar .container-narrow {
  max-width: var(--container-narrow);
  margin: 0 auto;
}

.send-btn {
  background: var(--accent);
  color: var(--text-on-dark);
  border: none;
  padding: 0 20px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  transition: background var(--duration-fast);
  height: 100%;
}

.send-btn:hover { background: var(--accent-hover); }
.send-btn:disabled { opacity: 0.5; cursor: not-allowed; }

@media (max-width: 640px) {
  .post-main { padding: var(--space-5); }
  .post-images { grid-template-columns: 1fr 1fr; }
  .interaction-bar { flex-wrap: wrap; }
}
</style>
