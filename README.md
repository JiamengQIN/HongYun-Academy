# 红韵学堂 — 红色地标学习讨论平台（前端）

> 传承红色基因，赓续精神血脉

红韵学堂是一个集红色文化学习、考公辅助、互动交流于一体的综合平台，以天津红色地标为核心，融合 VR 全景、智能推送、论坛讨论等功能，为用户提供沉浸式的红色学习体验。

> **说明**：本仓库为前端代码，基于 Vue 3 + Vite 构建，位于 `frontend` 分支。后端服务由团队其他成员负责。

## 功能特色

### 星火燎原 · 着陆页
- Canvas 粒子系统，鼠标交互吸引星火，点击收集并解锁成就徽章
- 打字机效果品牌标语，磁吸按钮，滚动渐显动画

### 新闻资讯
- 双列混排布局：大图热门 + 列表式普通新闻
- 分类筛选，图文+视频内容，图片灯箱放大，文章目录导航
- 红色文化知识气泡随机弹出

### 考公学习
- 学习中心：统计卡片 + 智能内容推送
- 模拟刷题：选择题 + 即时反馈 + 解析 + 成绩评定
- 错题本：自动记录错题，支持复习与移除
- 速答挑战：限时抢答小游戏

### 论坛讨论
- 侧边筛选（文字/图片/视频帖）+ 卡片流列表
- 气泡对话式楼中楼嵌套回复
- 底部固定回复输入框
- 点赞触发表情雨庆祝动画

### 红色地标系统
- 交互式地图 + 可收起侧边面板（搜索/列表/详情切换）
- 8 处天津红色地标：周邓纪念馆、吉鸿昌旧居、平津战役纪念馆等
- 地标详情：基础信息 + 历史沿革 + 参观亮点 + 图片展廊 + 相关新闻
- VR 全景查看：拖拽旋转 + 热点标记 + 控制栏

### 个人中心
- 学习数据看板（趋势图表）
- 个人信息编辑
- 收藏管理（新闻/帖子/地标）
- 考公学习记录
- 地标打卡记录
- 论坛动态
- 消息通知中心
- 账号设置

### 趣味互动
| 页面 | 互动 |
|------|------|
| 着陆页 | 星火收集 + 成就系统 |
| 首页 | 洛谷风格抽卡（四级稀有度 + 粒子爆发） |
| 新闻页 | 红色文化知识气泡 |
| 考公页 | 限时速答挑战 |
| 论坛页 | 点赞表情雨 |
| 地标页 | 红色打卡地抽卡 |

### 首页特色
- Dashboard 式 Bento 网格布局
- 中国农历黄历（日期 + 宜忌 + 运势）
- 热门资讯 + 论坛热帖 + 考公入口 + 地标预览

## 技术栈

| 技术 | 说明 |
|------|------|
| Vue 3 | Composition API + `<script setup>` |
| Vite 8 | 构建工具 |
| Vue Router 4 | 路由管理 |
| Pinia | 状态管理 |
| Element Plus | UI 组件库 |
| Canvas API | 粒子系统 / 刮刮乐 / VR 全景 |
| CSS Design Tokens | 完整的设计令牌系统 |

## 设计规范

- **配色**：中国红 + 金色辅色 + 暖灰中性色
- **字体**：Inter + Noto Sans SC + JetBrains Mono
- **圆角**：最大 16px
- **间距**：4px 网格系统
- **缓动**：ease-out-expo / ease-out-quart
- **可访问性**：focus-visible、4.5:1 对比度、prefers-reduced-motion

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── assets/
│   ├── logos/          # 品牌 Logo（SVG）
│   └── styles/         # 设计令牌 + 按钮系统
├── components/
│   ├── common/         # 通用组件（Banner、ModuleCard、LunarAlmanac）
│   ├── games/          # 互动游戏组件（抽卡、碎纸、知识气泡、速答、表情雨）
│   └── layout/         # 布局组件（Header、Footer）
├── mock/               # Mock 数据
├── router/             # 路由配置
├── stores/             # Pinia 状态管理
└── views/              # 页面视图
    ├── Landing.vue     # 着陆页（星火燎原）
    ├── Home.vue        # Dashboard 首页
    ├── Login.vue       # 登录页
    ├── Register.vue    # 注册页
    ├── ForgotPassword.vue
    ├── NewsList.vue    # 新闻列表
    ├── NewsDetail.vue  # 新闻详情
    ├── ExamStudy.vue   # 考公学习中心
    ├── ExamQuiz.vue    # 刷题页
    ├── ExamMistakes.vue # 错题本
    ├── ForumList.vue   # 论坛列表
    ├── ForumPost.vue   # 帖子详情
    ├── ForumCreate.vue # 发帖页
    ├── LandmarkMap.vue # 地标地图
    ├── LandmarkDetail.vue # 地标详情
    ├── LandmarkVR.vue  # VR 全景
    └── Profile.vue     # 个人中心
```

## License

MIT

---

**Author**: JiamengQIN
