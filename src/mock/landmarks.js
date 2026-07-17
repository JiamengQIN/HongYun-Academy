/**
 * Mock Tianjin red landmark data for Red Culture Learning Platform
 * 8 major red landmarks in Tianjin
 */
export const mockLandmarks = [
  {
    id: 1,
    name: '周恩来邓颖超纪念馆',
    shortName: '周邓纪念馆',
    address: '天津市南开区水上公园西路9号',
    lat: 39.0842,
    lng: 117.1568,
    category: '纪念馆',
    cover: 'https://picsum.photos/seed/zhou-enlai-deng-yingchao/800/450',
    images: [
      'https://picsum.photos/seed/zhou-deng-1/600/400',
      'https://picsum.photos/seed/zhou-deng-2/600/400',
      'https://picsum.photos/seed/zhou-deng-3/600/400',
      'https://picsum.photos/seed/zhou-deng-4/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/zhou-deng-vr/1920/1080',
    description: '周恩来邓颖超纪念馆是全国爱国主义教育示范基地，馆内展示了周恩来、邓颖超两位伟人光辉灿烂的一生，以及他们为中国人民解放事业和社会主义建设事业作出的卓越贡献。',
    history: '纪念馆于1998年2月28日建成开放，占地面积约70000平方米，建筑面积约13000平方米。馆内设有瞻仰厅、周恩来生平展厅、邓颖超专题展厅等。馆藏文物、文献、照片及其他资料达万余件，其中国家级文物百余件。纪念馆先后被评为全国爱国主义教育示范基地、全国廉政教育基地、国家一级博物馆。',
    relatedNews: [1, 3],
    highlights: ['周恩来生平展厅', '邓颖超专题展厅', '仿西花厅建筑', '周恩来专机陈列', '樱花大道'],
    openTime: '周二至周日 9:00-16:30（16:00停止入馆），周一闭馆',
    ticketInfo: '免费参观，需提前在官方微信公众号预约'
  },
  {
    id: 2,
    name: '吉鸿昌旧居',
    shortName: '吉鸿昌旧居',
    address: '天津市和平区花园路4号',
    lat: 39.1235,
    lng: 117.1945,
    category: '故居旧址',
    cover: 'https://picsum.photos/seed/ji-hongchang-residence/800/450',
    images: [
      'https://picsum.photos/seed/ji-hongchang-1/600/400',
      'https://picsum.photos/seed/ji-hongchang-2/600/400',
      'https://picsum.photos/seed/ji-hongchang-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/ji-hongchang-vr/1920/1080',
    description: '吉鸿昌旧居是抗日民族英雄吉鸿昌将军在天津的住所，也是一座具有重要历史价值的红色遗址。旧居展示了吉鸿昌将军从投身军旅到英勇抗日的光辉一生。',
    history: '吉鸿昌（1895-1934），河南扶沟人，著名抗日民族英雄。1932年加入中国共产党，积极从事抗日救亡活动。1933年参与组织察哈尔民众抗日同盟军。1934年11月24日在北平英勇就义，年仅39岁。吉鸿昌旧居位于天津市和平区花园路4号，是一栋三层英式小楼，吉鸿昌在此居住期间，秘密开展抗日活动，联络各方抗日力量。',
    relatedNews: [3],
    highlights: ['吉鸿昌将军卧室', '抗日活动密室', '将军遗物展厅', '花园路历史街区'],
    openTime: '周二至周日 9:00-17:00（16:30停止入馆），周一闭馆',
    ticketInfo: '免费参观，团体参观需提前预约'
  },
  {
    id: 3,
    name: '中共天津历史纪念馆',
    shortName: '天津党史馆',
    address: '天津市和平区长春道与承德道交口',
    lat: 39.1268,
    lng: 117.1892,
    category: '纪念馆',
    cover: 'https://picsum.photos/seed/tj-party-history/800/450',
    images: [
      'https://picsum.photos/seed/tj-party-1/600/400',
      'https://picsum.photos/seed/tj-party-2/600/400',
      'https://picsum.photos/seed/tj-party-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/tj-party-vr/1920/1080',
    description: '中共天津历史纪念馆是展示天津地方党史的综合性纪念馆，全面系统地展示了天津党组织从1920年建立以来的光辉历程，是了解天津红色历史的重要窗口。',
    history: '纪念馆前身为天津建党纪念馆，始建于1961年。馆内陈列分为"天津地方党组织的创建""抗日战争中的天津党组织""解放战争中的天津党组织""社会主义建设时期的天津""改革开放新时期的天津"等篇章，通过大量珍贵的历史文物、图片和文献资料，全面展示了天津党组织90多年的光辉历程。',
    relatedNews: [3, 5],
    highlights: ['建党初期展区', '抗日战争展区', '天津解放展区', '改革开放展区', '珍贵文献展厅'],
    openTime: '周二至周日 9:00-16:30（16:00停止入馆），周一闭馆',
    ticketInfo: '免费参观，凭身份证入馆'
  },
  {
    id: 4,
    name: '平津战役纪念馆',
    shortName: '平津馆',
    address: '天津市红桥区平津道8号',
    lat: 39.1612,
    lng: 117.1523,
    category: '纪念馆',
    cover: 'https://picsum.photos/seed/pingjin-campaign/800/450',
    images: [
      'https://picsum.photos/seed/pingjin-1/600/400',
      'https://picsum.photos/seed/pingjin-2/600/400',
      'https://picsum.photos/seed/pingjin-3/600/400',
      'https://picsum.photos/seed/pingjin-4/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/pingjin-vr/1920/1080',
    description: '平津战役纪念馆是全面展现平津战役伟大胜利的专题纪念馆，是全国爱国主义教育示范基地和国家AAAA级旅游景区。馆内运用声光电等现代技术，生动再现了平津战役的壮阔场景。',
    history: '平津战役是解放战争时期三大战役之一，发生在1948年11月29日至1949年1月31日。由林彪、罗荣桓、聂荣臻指挥的东北野战军和华北军区部队，共歼灭和改编国民党军队52万余人，解放了天津、北平（今北京）等大城市。纪念馆于1997年建成开放，占地面积约4.7万平方米，建筑面积约1.4万平方米。',
    relatedNews: [2],
    highlights: ['战役全景画馆', '武器装备展区', '战役场景还原区', '英烈事迹展区', '多媒体互动区'],
    openTime: '周二至周日 9:00-16:30（16:00停止入馆），周一闭馆',
    ticketInfo: '免费参观，需提前预约'
  },
  {
    id: 5,
    name: '觉悟社旧址',
    shortName: '觉悟社',
    address: '天津市河北区三马路三戒里4号',
    lat: 39.1456,
    lng: 117.1789,
    category: '旧址',
    cover: 'https://picsum.photos/seed/juewushe-site/800/450',
    images: [
      'https://picsum.photos/seed/juewushe-1/600/400',
      'https://picsum.photos/seed/juewushe-2/600/400',
      'https://picsum.photos/seed/juewushe-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/juewushe-vr/1920/1080',
    description: '觉悟社旧址是1919年五四运动时期由周恩来、邓颖超等在天津创立的觉悟社活动地点，是中国近代史上具有重要影响的革命遗址。2026年经过修缮后重新对外开放，新增VR体验区。',
    history: '觉悟社成立于1919年9月16日，由周恩来、邓颖超、马骏、郭隆真等20名进步青年发起成立，是五四运动时期天津学生爱国运动的核心组织。社址设在河北区三马路三戒里4号。觉悟社以"革心""革新"为宗旨，出版了《觉悟》社刊，对传播马克思主义、推动天津乃至北方地区革命运动的发展产生了重要影响。',
    relatedNews: [7],
    highlights: ['觉悟社会议室', '《觉悟》社刊展区', 'VR历史体验区', '周恩来与邓颖超展区', '三戒里历史街区'],
    openTime: '周二至周日 9:00-17:00（16:30停止入馆），周一闭馆',
    ticketInfo: '免费参观，VR体验需提前在小程序预约'
  },
  {
    id: 6,
    name: '北疆博物院',
    shortName: '北疆博物院',
    address: '天津市河西区马场道117号（天津外国语大学院内）',
    lat: 39.1012,
    lng: 117.2056,
    category: '纪念馆',
    cover: 'https://picsum.photos/seed/peichiang-museum/800/450',
    images: [
      'https://picsum.photos/seed/peichiang-1/600/400',
      'https://picsum.photos/seed/peichiang-2/600/400',
      'https://picsum.photos/seed/peichiang-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/peichiang-vr/1920/1080',
    description: '北疆博物院（原名黄河白河博物院）是中国最早的自然历史博物馆之一，由法国博物学家桑志华于1914年创建。馆内收藏了大量珍贵的古生物化石和自然标本，同时也记录了中国近代科学发展的历史。',
    history: '北疆博物院由法国耶稣会士桑志华（Emile Licent）于1914年创建，1922年正式向公众开放。桑志华在中国北方进行了长达25年的科学考察，采集了大量古生物化石、动植物标本和古人类遗物。馆内收藏标本达20余万件，其中许多具有重要的科学研究价值。博物院建筑本身就是珍贵的历史建筑，融合了中西方建筑风格。2016年经过全面修缮后重新对外开放。',
    relatedNews: [],
    highlights: ['古生物化石展厅', '桑志华科考展区', '自然标本库房', '历史建筑群', '马场道历史风貌区'],
    openTime: '周二至周日 9:00-16:30（16:00停止入馆），周一闭馆',
    ticketInfo: '免费参观，需提前预约'
  },
  {
    id: 7,
    name: '梁启超纪念馆',
    shortName: '梁启超纪念馆',
    address: '天津市河北区民族路44号',
    lat: 39.1389,
    lng: 117.1912,
    category: '故居旧址',
    cover: 'https://picsum.photos/seed/liang-qichao/800/450',
    images: [
      'https://picsum.photos/seed/liang-qichao-1/600/400',
      'https://picsum.photos/seed/liang-qichao-2/600/400',
      'https://picsum.photos/seed/liang-qichao-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/liang-qichao-vr/1920/1080',
    description: '梁启超纪念馆位于天津市河北区民族路，由梁启超故居和饮冰室书斋两部分组成，是展示中国近代思想启蒙家梁启超先生生平事迹和学术成就的重要场所。',
    history: '梁启超（1873-1929），广东新会人，中国近代著名的政治活动家、启蒙思想家、教育家和学者。1915年定居天津，先后居住在意租界和民族路寓所。饮冰室是梁启超的书斋名，取自《庄子》"今吾朝受命而夕饮冰"之意。梁启超在此撰写了大量政论文章和学术著作，对中国近代思想文化产生了深远影响。纪念馆于2003年正式对外开放。',
    relatedNews: [3, 5],
    highlights: ['饮冰室书斋', '梁启超生平展', '家书手稿展', '意式风情建筑群', '民族路历史街区'],
    openTime: '周二至周日 9:00-17:00（16:30停止入馆），周一闭馆',
    ticketInfo: '门票10元，学生半价'
  },
  {
    id: 8,
    name: '一二·九纪念馆',
    shortName: '一二九纪念馆',
    address: '天津市南开区',
    lat: 39.1125,
    lng: 117.1645,
    category: '纪念馆',
    cover: 'https://picsum.photos/seed/yi-er-jiu-memorial/800/450',
    images: [
      'https://picsum.photos/seed/yi-er-jiu-1/600/400',
      'https://picsum.photos/seed/yi-er-jiu-2/600/400',
      'https://picsum.photos/seed/yi-er-jiu-3/600/400'
    ],
    vrImage: 'https://picsum.photos/seed/yi-er-jiu-vr/1920/1080',
    description: '一二·九纪念馆纪念的是1935年12月9日爆发的一二·九抗日救亡运动，展示了天津学生在这一伟大爱国运动中的重要作用和英勇事迹。',
    history: '一二·九运动是1935年12月9日在北平（今北京）爆发的学生抗日救亡运动。天津学生迅速响应，在天津发起了声势浩大的抗日救亡运动。南开大学、北洋大学等校学生纷纷走上街头，举行游行示威，抗议日本帝国主义的侵略和国民党政府的不抵抗政策。这场运动极大地促进了中华民族的觉醒，标志着中国人民抗日救亡运动新高潮的到来。',
    relatedNews: [7],
    highlights: ['一二·九运动史料展', '天津学生运动展区', '南开大学校史展区', '抗日救亡文献展', '多媒体教学区'],
    openTime: '周二至周日 9:00-16:30（16:00停止入馆），周一闭馆',
    ticketInfo: '免费参观，团体需提前3天预约'
  }
]
