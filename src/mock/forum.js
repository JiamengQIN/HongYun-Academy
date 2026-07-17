/**
 * Mock forum posts for Red Culture Learning Platform
 * Topics: visiting Zhou Enlai museum, exam prep tips, landmark photos, etc.
 */
export const mockPosts = [
  {
    id: 1,
    title: '今天去参观了周恩来邓颖超纪念馆，深受感动！',
    type: 'image',
    author: '红色追梦人',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=red-dreamer',
    date: '2026-07-14',
    content: '今天趁着周末，和家人一起参观了周恩来邓颖超纪念馆。整个展馆设计得非常用心，从周恩来总理的少年时代到投身革命，再到为新中国鞠躬尽瘁，每一段历史都让人动容。\n\n最让我印象深刻的是总理的那句"为中华之崛起而读书"，站在展厅里，仿佛能感受到那个年代青年学子的满腔热血和报国之志。\n\n建议大家有空都去看看，真的是非常好的红色教育基地！',
    images: [
      'https://picsum.photos/seed/zhou-enlai-museum-1/600/400',
      'https://picsum.photos/seed/zhou-enlai-museum-2/600/400',
      'https://picsum.photos/seed/zhou-enlai-museum-3/600/400'
    ],
    likes: 236,
    liked: false,
    favorited: false,
    views: 1892,
    tags: ['周恩来邓颖超纪念馆', '红色教育', '参观打卡'],
    replies: [
      {
        id: 101,
        author: '津门学子',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=tjin-student',
        content: '我上周也去了！讲解员讲得特别好，推荐大家一定要跟着讲解员走一遍。',
        time: '2026-07-14 18:30',
        likes: 45,
        liked: false,
        children: [
          {
            id: 102,
            author: '红色追梦人',
            avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=red-dreamer',
            content: '是的！我们那天的讲解员是一位退休老教师，讲了很多书本上没有的历史细节。',
            time: '2026-07-14 19:15',
            likes: 12,
            liked: false,
            children: []
          }
        ]
      },
      {
        id: 103,
        author: '备考小王',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=exam-wang',
        content: '这个纪念馆的历史资料对写申论素材很有帮助，我收藏了不少！',
        time: '2026-07-15 09:00',
        likes: 28,
        liked: false,
        children: []
      }
    ]
  },
  {
    id: 2,
    title: '分享一下我的天津市考备考经验，希望能帮到大家',
    type: 'text',
    author: '上岸的鱼',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=success-fish',
    date: '2026-07-12',
    content: '去年成功上岸天津市某区机关，分享一下我的备考经验，希望对正在备考的小伙伴有所帮助。\n\n**行测备考：**\n1. 常识判断重点关注时政热点和天津地方知识，建议每天花30分钟积累\n2. 言语理解多做真题，培养语感\n3. 数量关系先掌握基础题型，再攻克难题\n4. 判断推理注重逻辑思维训练\n5. 资料分析要提高计算速度\n\n**申论备考：**\n1. 多关注人民日报、天津日报的评论文章\n2. 积累红色文化、京津冀协同发展等热点素材\n3. 练习概括归纳能力，注意字数控制\n4. 大作文要注重结构清晰、论点鲜明\n\n祝大家都能顺利上岸！有问题可以留言交流。',
    images: [],
    likes: 589,
    liked: false,
    favorited: false,
    views: 5672,
    tags: ['公务员考试', '备考经验', '天津市考'],
    replies: [
      {
        id: 201,
        author: '努力备考中',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=hardworking',
        content: '太感谢了！请问常识判断的时政热点有没有推荐的资料来源？',
        time: '2026-07-12 20:30',
        likes: 56,
        liked: false,
        children: [
          {
            id: 202,
            author: '上岸的鱼',
            avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=success-fish',
            content: '推荐"学习强国"APP，每天刷一刷，时政热点基本都能覆盖到。另外可以关注本平台的时政热点板块，我就是在这里积累了不少素材。',
            time: '2026-07-12 21:00',
            likes: 89,
            liked: false,
            children: []
          }
        ]
      },
      {
        id: 203,
        author: '2027考公人',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=exam-2027',
        content: '请问申论大作文有没有模板可以参考？感觉自己写的总是缺乏深度。',
        time: '2026-07-13 10:15',
        likes: 34,
        liked: false,
        children: []
      },
      {
        id: 204,
        author: '已上岸的老张',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=old-zhang',
        content: '同为上岸前辈，非常认同这些经验。补充一点：面试准备也很重要，建议提前开始练习结构化面试。',
        time: '2026-07-13 14:20',
        likes: 67,
        liked: false,
        children: []
      }
    ]
  },
  {
    id: 3,
    title: '平津战役纪念馆的光影效果太震撼了！附大量美图',
    type: 'image',
    author: '摄影爱好者小李',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=photo-li',
    date: '2026-07-10',
    content: '周末去了平津战役纪念馆，馆内的光影效果设计得太棒了！特别是战役场景还原区，配合声光电效果，让人仿佛身临其境。\n\n拍了很多照片，分享给大家。建议有条件的一定要去现场感受一下，照片真的拍不出那种震撼感。',
    images: [
      'https://picsum.photos/seed/pingjin-memorial-1/600/400',
      'https://picsum.photos/seed/pingjin-memorial-2/600/400',
      'https://picsum.photos/seed/pingjin-memorial-3/600/400',
      'https://picsum.photos/seed/pingjin-memorial-4/600/400',
      'https://picsum.photos/seed/pingjin-memorial-5/600/400',
      'https://picsum.photos/seed/pingjin-memorial-6/600/400'
    ],
    likes: 342,
    liked: false,
    favorited: false,
    views: 3215,
    tags: ['平津战役纪念馆', '红色地标', '摄影'],
    replies: [
      {
        id: 301,
        author: '历史系研究生',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=history-grad',
        content: '照片拍得很棒！平津战役是中国近代史上的重要转折点，值得每个人去了解。',
        time: '2026-07-10 16:45',
        likes: 23,
        liked: false,
        children: []
      },
      {
        id: 302,
        author: '天津本地人',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=tjin-local',
        content: '作为天津人竟然还没去过，看到这些照片决定这周末就去！',
        time: '2026-07-11 08:20',
        likes: 18,
        liked: false,
        children: [
          {
            id: 303,
            author: '摄影爱好者小李',
            avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=photo-li',
            content: '建议上午去，人少一些，拍照效果更好。记得带广角镜头！',
            time: '2026-07-11 09:30',
            likes: 15,
            liked: false,
            children: []
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: '觉悟社旧址重新开放了！新增VR体验区超酷',
    type: 'video',
    author: '津沽文化通',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=tjin-culture',
    date: '2026-07-05',
    content: '觉悟社旧址修缮完成后重新对外开放，新增的VR体验区真的太酷了！戴上VR眼镜，仿佛穿越回1919年，亲眼见证了觉悟社成立的历史时刻。\n\n现场还拍了一段视频，分享给大家感受一下。旧址的建筑修缮得很精致，既保留了历史风貌，又融入了现代科技元素，非常值得一去！\n\n温馨提示：VR体验区需要提前在小程序上预约，每人限体验15分钟。',
    images: [],
    likes: 198,
    liked: false,
    favorited: false,
    views: 2543,
    tags: ['觉悟社旧址', 'VR体验', '红色文化'],
    replies: [
      {
        id: 401,
        author: '科技与历史',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=tech-history',
        content: '用VR技术来呈现红色历史，这是很好的创新！让年轻人更容易接受和理解历史。',
        time: '2026-07-05 22:10',
        likes: 41,
        liked: false,
        children: [
          {
            id: 402,
            author: '津沽文化通',
            avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=tjin-culture',
            content: '是的，现场很多小朋友都排队体验，效果比传统讲解好太多了！',
            time: '2026-07-06 08:30',
            likes: 25,
            liked: false,
            children: []
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: '整理了一份天津红色地标攻略，收藏备用！',
    type: 'text',
    author: '旅行规划师小赵',
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=travel-zhao',
    date: '2026-07-08',
    content: '花了一周时间整理了天津市主要红色地标的信息，包括地址、开放时间、交通方式等，分享给大家收藏备用！\n\n**必去TOP5：**\n1. 周恩来邓颖超纪念馆 — 南开区水上公园西路\n2. 平津战役纪念馆 — 红桥区平津道\n3. 中共天津历史纪念馆 — 和平区长春道\n4. 觉悟社旧址 — 河北区三马路\n5. 吉鸿昌旧居 — 和平区花园路\n\n**推荐路线：**\n和平区一日游：中共天津历史纪念馆 → 吉鸿昌旧居 → 五大道（近代历史建筑群）\n\n每处地标都附有详细信息和参观建议，后续还会持续更新，欢迎关注！',
    images: [],
    likes: 456,
    liked: false,
    favorited: false,
    views: 4128,
    tags: ['红色地标', '旅游攻略', '天津'],
    replies: [
      {
        id: 501,
        author: '带娃旅行的妈妈',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=travel-mom',
        content: '太实用了！暑假正好带孩子去，这份攻略来得太及时了。请问带小朋友的话，哪个纪念馆最适合？',
        time: '2026-07-08 15:40',
        likes: 33,
        liked: false,
        children: [
          {
            id: 502,
            author: '旅行规划师小赵',
            avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=travel-zhao',
            content: '带小朋友的话推荐周恩来邓颖超纪念馆和觉悟社旧址，前者空间大、展品丰富，后者有VR体验区，小朋友会很喜欢！',
            time: '2026-07-08 16:20',
            likes: 27,
            liked: false,
            children: []
          }
        ]
      },
      {
        id: 503,
        author: '外地游客',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=visitor',
        content: '请问有推荐的住宿区域吗？想花两天时间把这些地方都走一遍。',
        time: '2026-07-09 11:00',
        likes: 15,
        liked: false,
        children: []
      },
      {
        id: 504,
        author: '历史老师老刘',
        avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher-liu',
        content: '作为历史老师，强烈推荐梁启超纪念馆！饮冰室的建筑本身就是一件艺术品，加上详尽的展览，非常值得细细品味。',
        time: '2026-07-09 14:30',
        likes: 42,
        liked: false,
        children: []
      }
    ]
  }
]
