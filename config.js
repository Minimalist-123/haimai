/* ============================================================================
 *  义乌市海麦进出口有限公司 — 主页配置文件
 *  ---------------------------------------------------------------------------
 *  ★ 这是全站唯一需要修改内容的文件。改完保存，刷新浏览器即可生效。
 *  ★ 所有文本字段均支持简单的 HTML 标签，例如：
 *      '这是 <strong>加粗</strong> 文本'，'这是 <em class="quote-mark">引用</em>'
 *  ★ 修改规则：
 *      - 只改引号 '' 里面的文字，不要改动外面的符号（逗号、方括号、花括号）
 *      - 数组项之间用英文逗号 , 分隔，最后一项后面不要加逗号
 *      - 不需要的板块，把它的 show 改成 false 即可隐藏
 * ========================================================================== */

window.SITE_CONFIG = {

  /* ==========================================================================
   * 一、站点基础信息
   * ======================================================================== */
  site: {
    name: '义乌市海麦进出口有限公司',                  // 公司全称（导航栏 + 页脚）
    nameEn: 'YIWU HAIMAI IMPORT & EXPORT CO., LTD.',  // 英文名
    logo: 'logo.png',                       // logo 路径（文件名含空格请写成 %20）
    favicon: 'logo.png',                    // 浏览器标签页小图标
    slogan: '让世界乐享中国智造',            // 公司使命
    description: '义乌市海麦进出口有限公司成立于2020年，主营跨境电商本土化运营，依托中国供应链，服务中国品牌出海与自有品牌经营，业务覆盖东南亚、中亚、俄语区及全球市场。',
    keywords: '义乌海麦,海麦进出口,跨境电商,本土化运营,海外仓,品牌出海,中国智造'
  },


  /* ==========================================================================
   * 二、主题配色（全局生效）
   *      颜色可用 #xxxxxx 十六进制，也可用 rgba() / 颜色英文单词
   * ======================================================================== */
  theme: {

    /* 默认主题：'dark' 暗色  /  'light' 亮色
       访客手动切换后，若 rememberChoice 为 true，则以其选择为准 */
    defaultTheme: 'light',

    /* 是否记住访客手动切换的主题（存于浏览器本地，下次访问自动沿用） */
    rememberChoice: true,

    /* 导航栏右侧的主题切换按钮 */
    toggleButton: { show: true },

    /* ---- 亮色主题配色 ---- */
    light: {
      green:      '#0f9d6e',
      greenDeep:  '#0b6b4c',
      greenLight: '#3ec48d',
      blue:       '#1a6fa8',
      blueDeep:   '#0f4a73',
      gold:       '#c9a227',
      goldLight:  '#e5c465',
      goldDeep:   '#8a6a10',
      bg:         '#ffffff',
      bgTint:     '#f4faf7',
      card:       '#ffffff',
      ink:        '#0d2b22',
      text:       '#4a6058',
      muted:      '#7d918a',
      line:       '#e2ece8'
    },

    /* ---- 暗色主题配色 ---- */
    dark: {
      green:      '#34d399',
      greenDeep:  '#10b981',
      greenLight: '#6ee7b7',
      blue:       '#38bdf8',
      blueDeep:   '#0ea5e9',
      gold:       '#e5c465',
      goldLight:  '#f7e3a1',
      goldDeep:   '#e5c465',
      bg:         '#0b1a15',
      bgTint:     '#10241e',
      card:       '#132b24',
      ink:        '#ffffff',
      text:       '#b9cec7',
      muted:      '#7f9c92',
      line:       '#1f3a32'
    },

    /* ---- 首屏背景遮罩：分别控制两种主题下背景图的明暗 ----
       color       遮罩颜色（RGB 三个数字）
       vertical    上 / 中 / 下 的遮挡强度
       horizontal  左 / 中 / 右 的遮挡强度
       数值 0 ~ 1：越大遮挡越强、背景越接近纯色 */
    scrim: {
      light: {
        color:      '255,255,255',
        vertical:   [0.5, 0.3, 0.5],
        horizontal: [0.7, 0.5, 0.00]
      },
      dark: {
        color:      '6,32,24',
        vertical:   [0.74, 0.44, 0.84],
        horizontal: [0.80, 0.22, 0.00]
      }
    }
  },


  /* ==========================================================================
   * 三、导航栏
   * ======================================================================== */
  nav: {
    cta: null,   // 右侧按钮；不需要则设 cta: null
    items: [
      { text: '首页',     href: '#home' },
      { text: '关于海麦', href: '#about' },
      { text: '精彩瞬间', href: '#gallery' },
      { text: '联系我们', href: '#contact' }
    ]
  },


  /* ==========================================================================
   * 四、首屏（页面顶部大图区）
   * ======================================================================== */
  hero: {

    /* ---- 背景图片设置 ---- */
    bg: {
      dir:        'home-bg',
      prefix:     'hero-bg-',
      extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'bmp'],
      maxCount:      20,
      maxMisses:     3,
      probeTimeout:  8000,

      /* 首屏沿用渐进加载：只先加载第一张，显示后再补相邻图片 */
      files:        [
        'home-bg/hero-bg-1.webp',
        'home-bg/hero-bg-2.webp',
        'home-bg/hero-bg-3.webp',
        'home-bg/hero-bg-4.webp',
        'home-bg/hero-bg-5.webp'
      ],
      lazyLoad:     true,
      preloadCount: 2,
      preloadWait:  0,

      interval:    3000,
      autoplay:    true,
      pauseOnHover: false,
      showArrows:  true,   // 首屏左右两端显示上一张 / 下一张按钮
      showDots:    true,

      transition:         'zoom',
      transitionDuration: 1000,
      transitionEasing:   'cubic-bezier(.2,.7,.3,1)',
      kenBurns:    true,
      respectReducedMotion: false,

      defaultGradient: 'linear-gradient(135deg, #e8f5ef 0%, #f4faf7 45%, #e9f1f9 100%)'
    },

    badge: '跨境电商本土化运营 · 助力中国品牌出海',

    title: ['让世界乐享', '中国智造'],

    /* ---- 主标题文字样式 ---- */
    titleStyle: {
      fontFamily:    '',
      color:         '',
      gradient:      'auto',
      fontSize:      '',
      fontWeight:    '',
      letterSpacing: '6px',
      lineHeight:    '',
      textShadow:    '',
      enableShadow:  true,
      strokeColor:   '',
      strokeWidth:   ''
    },
    titleLines: [
      { fontFamily: '', color: '', strokeColor: '', strokeWidth: '' },
      { fontFamily: '', color: '', strokeColor: '', strokeWidth: '' }
    ],

    sub: '跨境电商本土化运营 · 助力中国品牌出海',

    buttons: [
      { text: '了解海麦', href: '#about',   style: 'primary' },
      { text: '联系我们', href: '#contact', style: 'outline' }
    ],

    /* ---- 首屏数据条 ---- */
    stats: [
      { value: 2020, suffix: '',  label: '公司成立',     plain: true },
      { value: 80,   suffix: '+', label: '国内团队' },
      { value: 100,  suffix: '+', label: '海外本土团队' },
      { value: 6,    suffix: '',  label: '自建海外仓' }
    ],

    showScrollHint: true
  },


  /* ==========================================================================
   * 五、内容板块
   *      sectionOrder 决定板块顺序；把某项的 show 改成 false 即可隐藏该板块
   * ======================================================================== */
  sectionOrder: ['about', 'market', 'gallery', 'contact'],

  sections: {

    /* ---------------------------------------------------------------- 关于海麦 */
    about: {
      show: true,
      id: 'about',
      variant: 'tint',
      eyebrow: 'ABOUT HAIMAI',
      title: ['关于', '海麦'],
      desc: '依托中国供应链，服务中国品牌出海与自有品牌经营',
      video: '视频素材/关于海麦.mp4',
      moreLink: { text: '了解更多', href: 'about.html' },

      paragraphs: [
        '义乌市海麦进出口有限公司成立于 <strong>2020 年 2 月</strong>，总部位于浙江义乌，在杭州设有分公司。公司主营<strong>跨境电商本土化运营</strong>，依托中国供应链，服务中国品牌出海与自有品牌经营，业务覆盖东南亚、中亚、俄语区及全球市场。',
        '成立六年来，公司从 <strong>4 人创业团队</strong>发展为国内团队 <strong>80 余人</strong>、海外本土团队超百人的组织，设有 <strong>9 个市场部</strong>、<strong>6 个自建海外仓</strong>（含印尼双仓），本土仓储面积 <strong>10000 平方米以上</strong>，年订单处理量超过 <strong>400 万单</strong>。'
      ],

      statCards: [
        { icon: 'team',  value: '80+',      label: '创业团队' },
        { icon: 'org',   value: '100+',     label: '超百人组织' },
        { icon: 'dept',  value: '9',        label: '市场部' },
        { icon: 'store', value: '6',        label: '自建海外仓' },
        { icon: 'area',  value: '10000㎡+', label: '本土仓储面积' },
        { icon: 'order', value: '400万+',   label: '年订单处理量' }
      ]
    },

    /* ---------------------------------------------------------------- 全球市场布局 */
    market: {
      show: true,
      id: 'market',
      variant: 'plain',
      eyebrow: 'GLOBAL PRESENCE',
      title: ['全球市场布局'],
      desc: '平台与站点：东南亚布局 Shopee / TikTok / Lazada，中亚与俄语区布局 Ozon / Wildberries / Kaspi，并探索 SHEIN / Temu 全球渠道；业务覆盖马来西亚、菲律宾、印尼、泰国、哈萨克斯坦、俄罗斯 6 国及跨境全球站。',
      map: '图片素材/全球市场布局地图.png',
      cards: [
        { icon: '🌏', title: '东南亚平台', text: 'Shopee / TikTok / Lazada' },
        { icon: '🌐', title: '中亚与俄语区', text: 'Ozon / Wildberries / Kaspi' },
        { icon: '🚀', title: '全球渠道', text: '探索 SHEIN / Temu 全球渠道' },
        { icon: '📍', title: '覆盖 6 国', text: '马来西亚、菲律宾、印尼、泰国、哈萨克斯坦、俄罗斯' }
      ],
      /* 坐标对应地图原图 2048 × 1152，origin 为东南亚多国中点 */
      origin: { x: 1000, y: 500 },
      markers: [
        { name: '马来西亚', x: 890, y: 835, dx: -18, dy: 46 },
        { name: '菲律宾',   x: 1120, y: 749, dx: 22,  dy: -34 },
        { name: '印尼',     x: 1050, y: 933, dx: -10, dy: 46 },
        { name: '泰国',     x: 875, y: 700, dx: -22, dy: -40 },
        { name: '哈萨克斯坦', x: 581, y: 326, dx: -24, dy: -38 },
        { name: '俄罗斯',   x: 956, y: 207, dx: 24,  dy: -34 }
      ]
    },

    /* ---------------------------------------------------------------- 主营业务与产品 */
    business: {
      show: true,
      id: 'business',
      variant: 'plain',
      eyebrow: 'OUR BUSINESS',
      title: ['主营业务', '与产品'],
      desc: '从产业带到海外仓，从自有品牌到全球渠道，构建本土化运营闭环',
      items: [
        {
          index: '01',
          icon: '📦',
          title: '本土化运营',
          subtitle: '商品前置，本地交付',
          text: '将商品提前备至海外本土仓，由本地团队完成交付与售后，让中国品牌更贴近当地消费者。',
          flow: ['产业带采购', '义乌集货', '海运出口', '海外仓备货', '本地化交付']
        },
        {
          index: '02',
          icon: '🏷️',
          title: '品牌经营',
          subtitle: '自有品牌与代理品牌双线并行',
          text: '自有品牌与代理品牌双线经营，覆盖家居、宠物、文创、建材四大跨境高频品类。',
          tags: ['家居', '宠物', '文创', '建材']
        },
        {
          index: '03',
          icon: '🌏',
          title: '平台与站点',
          subtitle: '多区域渠道协同布局',
          text: '东南亚布局 Shopee / TikTok / Lazada，中亚与俄语区布局 Ozon / Wildberries / Kaspi，并探索 SHEIN / Temu 全球渠道。',
          tags: ['马来西亚', '菲律宾', '印尼', '泰国', '哈萨克斯坦', '俄罗斯', '跨境全球站']
        }
      ]
    },

    /* ---------------------------------------------------------------- 核心优势 */
    advantage: {
      show: true,
      id: 'advantage',
      variant: 'tint',
      eyebrow: 'CORE ADVANTAGES',
      title: ['核心', '优势'],
      desc: '五大能力支撑，让中国品牌更稳地走向全球市场',
      items: [
        {
          index: '01',
          icon: '🏬',
          title: '本地履约',
          subtitle: '货物前置到当地',
          text: '6 个自建海外仓、10000 平方米以上本土仓，货物前置到当地，改善时效与退换货体验。'
        },
        {
          index: '02',
          icon: '🔗',
          title: '全链路能力',
          subtitle: '一站式运营闭环',
          text: '从采购、集货、海运到仓储、运营、交付，形成一站式运营闭环。'
        },
        {
          index: '03',
          icon: '🌐',
          title: '多市场布局',
          subtitle: '9 个市场部 · 6 个国家',
          text: '9 个市场部分布于 6 个国家，分散单一市场风险。'
        },
        {
          index: '04',
          icon: '📊',
          title: '数据驱动',
          subtitle: '市场调研指导经营',
          text: '以市场调研指导选品与备货，数字化中台支撑经营决策。'
        },
        {
          index: '05',
          icon: '📜',
          title: '知识产权',
          subtitle: '持续积累产品壁垒',
          text: '代理品牌拥有 200 余款宠物用品，累计 5 项发明专利、8 项实用新型专利、100 余项外观专利。'
        }
      ]
    },

    /* ---------------------------------------------------------------- 团队与文化 */
    culture: {
      show: true,
      id: 'culture',
      variant: 'soft',
      eyebrow: 'TEAM & CULTURE',
      title: ['团队与', '文化'],
      desc: '以 97 后为主的年轻团队，扁平化管理，一线意见直达决策层',
      intro: '国内团队 80 余人，以 97 后为主，实行扁平化管理，一线意见可直达决策层；海外另有本土团队，分布在菲律宾、马来西亚、印尼、泰国、哈萨克斯坦、俄罗斯的直播与仓储岗位。',
      items: [
        {
          label: '使命 · MISSION',
          title: '让世界乐享中国智造',
          text: '依托中国供应链与本土化运营能力，把中国智造带到全球消费者身边。'
        },
        {
          label: '愿景 · VISION',
          title: '2036 年进入浙江跨境领域前十',
          text: '以长期主义深耕跨境电商，稳步迈向区域领先。'
        },
        {
          label: '价值观 · VALUES',
          title: '',
          values: ['进取', '团结', '卓越', '共赢'],
          text: '以进取的姿态前行，以团结的力量成就，以卓越的标准要求，以共赢的格局共享成果。'
        }
      ],
      talent: {
        title: '人才培养',
        text: '设系统课程孵化体系，由站点讲师授课；合伙人一对一带教，配套运营 → 合伙人 → 类目 / 项目负责人晋升通道。',
        steps: [
          { num: '01', title: '系统课程孵化', text: '体系化课程，帮助新人快速上手跨境业务' },
          { num: '02', title: '站点讲师授课', text: '一线实战经验，沉淀为可复制的方法' },
          { num: '03', title: '合伙人一对一带教', text: '成长路上有人带、有人教、有人托底' },
          { num: '04', title: '清晰晋升通道', text: '运营 → 合伙人 → 类目 / 项目负责人' }
        ]
      }
    },

    /* ---------------------------------------------------------------- 发展历程与成果 */
    milestones: {
      show: true,
      id: 'milestones',
      variant: 'tint',
      eyebrow: 'MILESTONES',
      title: ['发展历程', '与成果'],
      desc: '从 4 人起步，到覆盖多国的本土化运营网络',
      items: [
        { year: '2020', title: '从义乌出发', text: '4 人团队起步，从义乌进入跨境电商赛道。' },
        { year: '2024', title: '国内团队突破 30 人', text: '国内团队突破 30 人，业务规模稳步扩大。' },
        { year: '2025', title: '海外仓网络加速落地', text: '国内团队超 50 人；7 月完成泰国乌隆他尼仓（2500 ㎡），11 月启用哈萨克斯坦阿拉木图中亚首仓。' },
        { year: '2026', title: '高峰期 80 人以上', text: '国内团队高峰期 80 人以上，海外本土团队超百人。' }
      ]
    },

    /* ---------------------------------------------------------------- 精彩瞬间（图片素材） */
    gallery: {
      show: true,
      id: 'gallery',
      variant: 'plain',
      eyebrow: 'MOMENTS',
      title: ['精彩', '瞬间'],
      desc: '培训、团建、节日、校招……记录海麦人的日常',
      /* 每个子目录展示为一个模块。
         加载策略：模块进入视口后先加载第一张，第一张加载完成后再逐张加载其余图片。 */
      modules: [
        {
          title: '新人培训',
          excerpt: '从产品知识到业务流程，帮助每一位新伙伴快速融入团队。',
          dir: '图片素材/01 - 新人培训',
          images: [
            '微信图片_2026-12-08_161648_759.jpg',
            '微信图片_2026-12-08_161652_806.jpg',
            '微信图片_2026-12-08_161654_926.jpg'
          ]
        },
        {
          title: '莫干山团建',
          excerpt: '走出办公室，在山野间凝聚共识，遇见更有默契的彼此。',
          dir: '图片素材/02 - 莫干山团建',
          images: [
            '微信图片_2026-12-08_161656_607.jpg',
            '微信图片_2026-12-08_161658_136.jpg',
            '微信图片_2026-12-08_161659_471.jpg'
          ]
        },
        {
          title: '趣味运动会',
          excerpt: '在欢笑与协作中释放活力，让团队凝聚力悄悄升温。',
          dir: '图片素材/03 - 趣味运动会',
          images: [
            '微信图片_2026-12-08_161701_127.jpg',
            '微信图片_2026-12-08_161702_655.jpg',
            '微信图片_2026-12-08_161704_159.jpg'
          ]
        },
        {
          title: '中秋节',
          excerpt: '一轮明月，一份心意，节日里的陪伴让海麦更有温度。',
          dir: '图片素材/04 - 中秋节',
          images: [
            '微信图片_2026-12-08_161705_597.jpg',
            '微信图片_2026-12-08_161706_982.jpg',
            '微信图片_2026-12-08_161725_694.jpg'
          ]
        },
        {
          title: '湖南女院领导参观公司',
          excerpt: '交流人才培养与产业实践，在沟通中探索更多合作可能。',
          dir: '图片素材/05 - 湖南女院领导参观公司',
          images: [
            '微信图片_2026-12-08_161708_495.jpg',
            '微信图片_2026-12-08_161709_951.jpg',
            '微信图片_2026-12-08_161711_358.jpg'
          ]
        },
        {
          title: '爆品启动会',
          excerpt: '聚焦新品与增长目标，共同见证每一个爆品的诞生时刻。',
          dir: '图片素材/06 - 爆品启动会',
          images: [
            '微信图片_2026-12-08_161712_783.jpg',
            '微信图片_2026-12-08_161714_159.jpg'
          ]
        },
        {
          title: '运营培训',
          excerpt: '沉淀一线实战经验，让方法论在分享中不断迭代。',
          dir: '图片素材/07 - 运营培训',
          images: [
            '微信图片_2026-12-08_161715_655.jpg',
            '微信图片_2026-12-08_161717_062.jpg'
          ]
        },
        {
          title: '校招',
          excerpt: '走进校园遇见年轻力量，为梦想开启新的起点。',
          dir: '图片素材/08 - 校招',
          images: [
            '微信图片_2026-12-08_161718_719.jpg',
            '微信图片_2026-12-08_161720_287.jpg',
            '微信图片_2026-12-08_161721_623.jpg',
            '微信图片_2026-12-08_161723_072.jpg',
            '微信图片_2026-12-08_161724_390.jpg'
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- 联系我们 */
    contact: {
      show: true,
      id: 'contact',
      variant: 'plain',
      eyebrow: 'CONTACT US',
      title: ['联系', '我们'],
      desc: '期待与你相遇，一起把中国智造带向更广阔的市场',

      cards: [
        { icon: '📍', title: '义乌总部',   text: '浙江省义乌市陆港国际电商城二期 21 座 612', main: true },
        { icon: '🏢', title: '杭州分公司', text: '浙江省杭州市滨江区聚才大厦 1002' },
        { icon: '✉️', title: '简历投递',   text: '<a href="mailto:yiwuhaimai1@163.com">yiwuhaimai1@163.com</a>' },
        { icon: '📞', title: '招聘咨询',   text: '周先生<br><a href="tel:15164400968">151-6440-0968</a>' }
      ],

      banner: {
        show: true,
        title: '与海麦一起出发',
        text: '如果你也相信中国品牌出海的力量，欢迎加入我们。',
        button: { text: '返回顶部', href: '#home' }
      }
    }
  },


  /* ==========================================================================
   * 六、页脚
   * ======================================================================== */
  footer: {
    showLogo: true,
    slogan: '让世界乐享中国智造',
    navTitle: '快速导航',
    navLinks: 'auto',
    contactTitle: '联系我们',
    contacts: [
      '义乌总部：浙江省义乌市陆港国际电商城二期 21 座 612',
      '杭州分公司：浙江省杭州市滨江区聚才大厦 1002',
      '简历投递：yiwuhaimai1@163.com'
    ],
    copyright: '义乌市海麦进出口有限公司 版权所有',
    extra: ''
  },


  /* ==========================================================================
   * 七、交互行为设置
   * ======================================================================== */
  behavior: {
    floatButtons: {
      show: true,
      showAfter: 260,
      toTop: true,
      toBottom: true
    },
    navScrolledAt: 60,
    navProgress: false,
    revealAnimation: true,
    countAnimation: true,
    mobileBreakpoint: 900
  }
};
