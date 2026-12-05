/* ============================================================================
 *  义乌市海麦进出口有限公司 — 主页配置文件
 *  ---------------------------------------------------------------------------
 *  ★ 这是全站唯一需要修改的文件。改完保存，刷新浏览器即可生效。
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
    slogan: '让世界乐享中国制造，让年轻人有一个创业平台', // 公司使命
    description: '义乌市海麦进出口有限公司是鑫美丞集团旗下子公司，专注海外仓本土店铺运营，在菲律宾、马来西亚、印尼、泰国、哈萨克斯坦设立海外仓与直播基地。',
    keywords: '义乌海麦,海麦进出口,海外仓,跨境电商,本土店铺运营,鑫美丞集团,创业孵化'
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

    /* ---- 亮色主题配色（颜色可用 #xxxxxx 或 rgba()） ---- */
    light: {
      green:      '#0f9d6e',   // 主色：生命绿（按钮、数字、图标）
      greenDeep:  '#0b6b4c',   // 深绿（渐变末端）
      greenLight: '#3ec48d',   // 浅绿（渐变起点、高亮）
      blue:       '#1a6fa8',   // 辅色：科技蓝
      blueDeep:   '#0f4a73',   // 深蓝
      gold:       '#c9a227',   // 强调色：品质金（按钮、标签）
      goldLight:  '#e5c465',   // 浅金
      goldDeep:   '#8a6a10',   // 深金（白底上的金色文字，保证可读）
      bg:         '#ffffff',   // 页面背景
      bgTint:     '#f4faf7',   // 浅色区块背景
      card:       '#ffffff',   // 卡片背景
      ink:        '#0d2b22',   // 标题文字色
      text:       '#4a6058',   // 正文文字色
      muted:      '#7d918a',   // 次要/辅助文字色
      line:       '#e2ece8'    // 分隔线、卡片边框
    },

    /* ---- 暗色主题配色（暗底上品牌色整体提亮） ---- */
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
       color       遮罩颜色（RGB 三个数字；255,255,255 为白，6,32,24 为深墨绿）
       vertical    上 / 中 / 下 的遮挡强度
       horizontal  左 / 中 / 右 的遮挡强度
       数值 0 ~ 1：越大遮挡越强、背景越接近纯色；越小越透出背景原图
       例：觉得暗色首屏太暗 → 把 dark.vertical 与 dark.horizontal 调小 */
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
    cta: { text: '加入我们', href: '#contact' },   // 右侧按钮；不需要则设 cta: null
    items: [
      { text: '首页',     href: '#home' },
      { text: '公司简介', href: '#about' },
      { text: '核心优势', href: '#advantage' },
      { text: '创业体系', href: '#support' },
      { text: '福利待遇', href: '#welfare' },
      { text: '企业文化', href: '#culture' },
      { text: '联系我们', href: '#contact' }
    ]
  },


  /* ==========================================================================
   * 四、首屏（页面顶部大图区）
   * ======================================================================== */
  hero: {

    /* ---- 背景图片设置 ---- */
    bg: {
      dir:        'home-bg',    // 背景图文件夹
      prefix:     'hero-bg-',   // 文件名前缀
      // 按序号命名即可：hero-bg-1.jpg、hero-bg-2.png、hero-bg-3.bmp ……
      // 各张图的后缀可以不同，序号建议从 1 开始连续
      //   · 文件夹里 0 张图 → 使用下面的 defaultGradient 默认背景
      //   · 1 张图           → 静态展示
      //   · 2 张及以上       → 自动轮播（带底部圆点与左右切换）
      extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'bmp'], // 支持的图片后缀
      maxCount:      20,  // 最多探测到第几个序号
      maxMisses:     3,   // 连续探测失败几个序号后停止（中间跳号不影响后续图片）
      probeTimeout:  8000,// 单张图探测超时（毫秒），超时视为不存在

      /* ---- 加载策略（图片较大时建议保持下面这套默认设置） ----

         files    可选：直接把图片路径写在这里，填了就跳过自动探测，首屏最快。
                  例：files: ['home-bg/hero-bg-1.png', 'home-bg/hero-bg-2.png']
                  留空数组 [] 则沿用下面的自动探测。

         lazyLoad true（默认）→ 首屏只加载第一张；第一张显示出来后，
                  再自动预加载它左右相邻的图，之后每切换一张就补一张。
                  好处：首屏最快出图，且永远不会同时下载 5 张大图。
                  false → 一次性加载全部（图很小、或希望切换零等待时可关）

         preloadCount  首图显示后，向两侧各预加载几张（默认 1）。
                  设 0 表示完全不预加载（切换时需现加载）；设 2 则左右各 2 张。

         preloadWait   点击圆点/箭头切到一张「还没加载好」的图时，
                  最多等它多少毫秒再切换（默认 0 = 立即切换，图好了自动显示）。 */
      files:        [],
      lazyLoad:     true,
      preloadCount: 1,
      preloadWait:  0,

      interval:    3000,  // 轮播间隔（毫秒，1000 = 1 秒）
      autoplay:    true,  // 是否自动轮播（false 则只能手动切换）
      pauseOnHover: false, // 鼠标停在首屏时暂停轮播
      showArrows:  false,  // 是否显示左右切换箭头
      showDots:    true,  // 是否显示底部圆点指示器

      /* ---- 图片切换动画 ----
         transition 可填：
           'slide'  平移（默认）—— 新图从右侧滑入、旧图向左滑出
           'fade'   淡入淡出
           'cover'  覆盖 —— 新图由一侧展开覆盖旧图
           'zoom'   缩放淡入
         说明：kenBurns 推镜仅在 'fade' 下生效，其余动画需要占用 transform */
      transition:         'zoom',
      transitionDuration: 1000,   // 动画时长（毫秒）
      transitionEasing:   'cubic-bezier(.2,.7,.3,1)', // 动画缓动曲线

      kenBurns:    true,  // 缓慢推镜效果（仅 fade 动画下生效）

      /* 系统开启「减少动效」时，是否连轮播切换动画一起关闭
         false（默认）→ 轮播动画照常播放；true → 遵循系统设置、不做动画 */
      respectReducedMotion: false,

      // 文件夹为空时使用的默认背景（可填渐变或纯色）
      defaultGradient: 'linear-gradient(135deg, #e8f5ef 0%, #f4faf7 45%, #e9f1f9 100%)'
    },

    // 首屏背景遮罩的明暗设置见上方 theme.scrim（按亮色 / 暗色分别配置）

    badge: '鑫美丞集团旗下子公司',      // 顶部小标签；不需要则设 badge: ''

    title: ['让世界乐享', '中国制造'],  // 主标题；数组最后一项显示为渐变强调色

    /* ---- 主标题文字样式（全部留空则跟随主题默认） ----
       下面 fontFamily 是「两行统一」的字体；两行要用不同字体请用下面的 titleLines */
    titleStyle: {
      fontFamily:    '',      // 字体，如 '思源黑体' / 'Microsoft YaHei'；留空用主题默认
      color:         '',      // 文字颜色，如 '#ffffff' / 'rgba(255,255,255,.95)'；留空跟随主题
      gradient:      'auto',  // 强调行（数组最后一项）渐变：
                              //   'auto'  → 使用品牌渐变
                              //   'none'  → 不用渐变，与整行同色
                              //   自定义  → 如 'linear-gradient(90deg, #0cb876ff, #eed33dff)'
      fontSize:      '',      // 如 '72px'；留空为响应式默认（随屏幕自适应）
      fontWeight:    '',      // 如 800；留空为默认
      letterSpacing: '10px',      // 字间距，如 '4px'；留空为默认 2px
      lineHeight:    '',      // 行高，如 1.2；留空为默认
      textShadow:    '0 10px 10px rgba(163, 163, 163, 0.5)',      // 自定义阴影，如 '0 6px 10px rgba(124, 124, 124, 0.7)'；留空用主题默认
      enableShadow:  true,    // false 则完全去掉阴影

      /* 文字描边（两行通用；两行要不同请用下面的 titleLines） */
      strokeColor:   '',      // 描边颜色，如 '#0b6b4c' / 'rgba(0,0,0,.55)'
      strokeWidth:   ''       // 描边粗细，如 '2px'
    },

    /* ---- 逐行文字样式：与 title 一一对应 ----
       留空的字段自动沿用上面 titleStyle 的全局值；填了则以本行为准
       可填：fontFamily（字体，两行可分别设置）/ color（文字颜色）
             strokeColor（描边颜色）/ strokeWidth（描边粗细）

       字体填写示例（可写多个，用逗号分隔，前面的优先、后面的作备胎）：
         '思源黑体'                → 系统已装的字体，直接写名字
         'Source Han Sans SC'      → 同上
         'Microsoft YaHei'         → 微软雅黑
         'KaiTi, STKaiti, serif'   → 楷体，装了就用，没装就用系统衬线体 */
    titleLines: [
      {   // 第 1 行「让世界乐享」
        fontFamily:  '',
        color:       '',
        strokeColor: '',
        strokeWidth: ''
      },
      {   // 第 2 行「中国制造」（渐变强调行）
        fontFamily:  '',
        color:       '',
        strokeColor: 'rgba(0, 0, 0, 1)',
        strokeWidth: '1px'
      }
    ],

    sub: '专注海外仓本土店铺运营 · 为全球消费者带来优质中国制造<br>为有理想的年轻人搭建实现事业梦想的舞台',

    buttons: [
      { text: '了解海麦', href: '#about',   style: 'primary' },  // style: primary / outline
      { text: '联系我们', href: '#contact', style: 'outline' }
    ],

    /* ---- 首屏数据条 ----
       value 为数字（会自动滚动计数）；plain: true 则不计数、直接显示原文 */
    stats: [
      { value: 2020, suffix: '',  label: '成立年份',     plain: true },
      { value: 70,   suffix: '+', label: '国内团队' },
      { value: 150,  suffix: '+', label: '海外本土团队' },
      { value: 5,    suffix: '',  label: '海外仓国家' }
    ],

    /* 是否显示首屏底部的"向下探索"图标与文字
       （设为 false 可避免它与数据条、轮播控件挤在一起） */
    showScrollHint: true
  },


  /* ==========================================================================
   * 五、内容板块
   *      sectionOrder 决定板块顺序；把某项的 show 改成 false 即可隐藏该板块
   * ======================================================================== */
  sectionOrder: ['about', 'global', 'advantage', 'support', 'welfare', 'culture', 'contact'],

  sections: {

    /* ---------------------------------------------------------------- 公司简介 */
    about: {
      show: true,
      id: 'about',
      variant: 'tint',                  // plain(白) / tint(浅色) / soft(彩色渐变)
      eyebrow: 'ABOUT US',              // 小标题
      title: ['关于', '海麦'],           // 数组最后一项为渐变强调色
      desc: '一家致力于通过跨境电商，将中国优质制造与全球消费者快乐连接的创业型平台',

      paragraphs: [
        '义乌海麦进出口有限公司是<strong>鑫美丞集团旗下子公司</strong>，专注海外仓本土店铺运营，始终以<em class="quote-mark">“让世界乐享中国制造，让年轻人有一个创业平台”</em>为使命。',
        '公司成立于 <strong>2020 年</strong>，总部坐落于义乌，并于杭州设立分公司。我们构建了 <strong>国内 70+、海外本土 150+</strong> 的全球化协作团队，在菲律宾、马来西亚、印尼、泰国、哈萨克斯坦设立海外仓与直播基地，实现真正的本土化运营。',
        '依托独特的<strong>“创业者支持体系”</strong>，我们提供从市场洞察、精选供应链、数据中台、运营 SOP 到财务后勤的全方位支持，晋升链路清晰，为创业清除障碍，让每一位伙伴都能拥有属于自己的事业。'
      ],

      highlights: [
        '业务部门人均薪资 <strong>10K+</strong>',
        '综合事务部人均薪资 <strong>8K</strong>',
        '总部义乌 · 分公司杭州，双核驱动',
        '海麦创业型组织 —— 与梦想者同行'
      ],

      statCards: [
        { value: 2020, suffix: '',  label: '公司成立',           plain: true },
        { value: 220,  suffix: '+', label: '全球协作伙伴' },
        { value: 5,    suffix: '',  label: '海外仓与直播基地' },
        { value: 100,  suffix: '+', label: '五年成就合伙人目标' }
      ]
    },

    /* ---------------------------------------------------------------- 全球化布局 */
    global: {
      show: true,
      id: 'global',
      variant: 'plain',
      eyebrow: 'GLOBAL PRESENCE',
      title: ['全球化', '布局'],
      desc: '深耕东南亚，辐射中亚，构建本土化运营网络',
      items: [
        { code: 'PH', name: '菲律宾',     desc: '海外仓 · 直播基地' },
        { code: 'MY', name: '马来西亚',   desc: '海外仓 · 直播基地' },
        { code: 'ID', name: '印度尼西亚', desc: '海外仓 · 直播基地' },
        { code: 'TH', name: '泰国',       desc: '海外仓 · 直播基地' },
        { code: 'KZ', name: '哈萨克斯坦', desc: '海外仓 · 直播基地' }
      ]
    },

    /* ---------------------------------------------------------------- 核心优势 */
    advantage: {
      show: true,
      id: 'advantage',
      variant: 'tint',
      eyebrow: 'CORE ADVANTAGES',
      title: ['实力与', '机遇并存'],
      desc: '全链路自营体系 + 创业孵化平台，让每一份努力都有确定的回报',
      items: [
        {
          index: '01',
          icon: '🏭',
          title: '全链路自营体系',
          subtitle: '保障高效运营',
          text: '我们自建东南亚四国海外仓，实现 <strong>“选品 — 备货 — 海运 — 入库 — 发货”</strong> 全流程无缝对接，从供应链源头到终端配送全程可控，有效降低运营成本、提升履约效率，为业务稳定开展筑牢坚实基础。',
          flow: ['选品', '备货', '海运', '入库', '发货']   // 流程标签；不需要则删掉此行
        },
        {
          index: '02',
          icon: '🚀',
          title: '创业孵化平台',
          subtitle: '助力事业成长',
          text: '我们为优秀人才提供全方位资源支持，助力孵化自有品牌 —— 不仅共享集团成熟的供应链与物流体系，更能依托公司海外仓与本土店铺运营经验，让你的创业想法从蓝图落地为现实，<strong>真正拥有属于自己的事业</strong>。',
          tags: ['品牌孵化', '供应链共享', '运营赋能']      // 标签；不需要则删掉此行
        }
      ]
    },

    /* ---------------------------------------------------------------- 创业者支持体系 */
    support: {
      show: true,
      id: 'support',
      variant: 'plain',
      eyebrow: 'SUPPORT SYSTEM',
      title: ['创业者', '支持体系'],
      desc: '晋升链路清晰，从市场洞察到财务后勤，全方位为创业清除障碍',
      items: [
        { num: '01', title: '市场洞察',   text: '精准捕捉海外消费趋势，让选品决策有据可依' },
        { num: '02', title: '精选供应链', text: '严选优质中国制造，源头把控品质与成本' },
        { num: '03', title: '数据中台',   text: '全链路数据可视化，驱动精细化运营决策' },
        { num: '04', title: '运营 SOP',   text: '标准化作业流程，让成功经验可复制可沉淀' },
        { num: '05', title: '财务后勤',   text: '资金结算与后勤保障，让创业者专注业务本身' }
      ]
    },

    /* ---------------------------------------------------------------- 福利待遇 */
    welfare: {
      show: true,
      id: 'welfare',
      variant: 'tint',
      eyebrow: 'WELFARE',
      title: ['工作与生活', '同频美好'],
      desc: '持续完善的福利体系，让你工作有动力、生活有温度',
      items: [
        { icon: '💰', title: '薪酬激励', text: '高提成机制 + 丰厚年终奖，你的付出与回报直接挂钩。' },
        { icon: '🍉', title: '日常关怀', text: '不定期水果下午茶，为工作注入满满活力。' },
        { icon: '🍻', title: '团队互动', text: '每月聚餐增进情谊，每年 2-3 次集体旅游放松身心。' },
        { icon: '🎁', title: '更多惊喜', text: '持续完善的福利体系，让每一份努力都被温柔以待。' }
      ],

      /* 工作氛围（显示在福利卡片下方）；不需要则设 show: false */
      atmosphere: {
        show: true,
        quote: '最棒的工作环境莫过于<br>与一群优秀的伙伴一起做有挑战的事',
        title: '纯粹向上 · 协作共赢',
        text: '在这里，没有复杂的职场关系，只有舒适友好的氛围 —— 同事之间真诚交流、愉快协作，大家目标一致、共同向上，让每一份努力都能聚焦在有价值的事上。',
        tags: ['真诚交流', '愉快协作', '目标一致', '共同向上']
      }
    },

    /* ---------------------------------------------------------------- 企业文化 */
    culture: {
      show: true,
      id: 'culture',
      variant: 'soft',
      eyebrow: 'OUR CULTURE',
      title: ['企业', '文化'],
      desc: '海麦创业型组织 —— 与梦想者同行，让世界乐享中国制造',
      items: [
        {
          label: '使命 · MISSION',
          title: '让世界乐享中国制造',
          text: '把中国优质制造，通过跨境电商快乐地连接到全球每一位消费者。'
        },
        {
          label: '愿景 · VISION',
          title: '5 年成就百位合伙人',
          text: '用五年时间，成就一百位事业合伙人，让更多人拥有自己的事业。'
        },
        {
          label: '价值观 · VALUES',
          title: '',                                        // 留空则用下面的 values 渲染关键词
          values: ['进取', '团结', '卓越', '共赢'],
          text: '以进取的姿态前行，以团结的力量成就，以卓越的标准要求，以共赢的格局共享成果。'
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
      desc: '期待与怀揣梦想的你相遇，一起在跨境电商领域创造更多可能',

      /* main: true 的卡片为高亮主卡片（仅建议设一张） */
      cards: [
        { icon: '📍', title: '公司地址',   text: '国际陆港电商城二期 21 座 612', main: true },
        { icon: '🏢', title: '义乌总部',   text: '金华义乌市义乌市海麦进出口有限公司<br>21 座 6 楼 612' },
        { icon: '🌆', title: '杭州分公司', text: '杭州滨江区 JWK 聚才大厦<br>10 楼 1002 室 美丞科技' }
      ],

      banner: {
        show: true,
        title: '与梦想者同行',
        text: '无论你是想深耕跨境电商，还是希望孵化属于自己的品牌 —— 海麦都欢迎你。',
        button: { text: '返回顶部', href: '#home' }
      }
    }
  },


  /* ==========================================================================
   * 六、页脚
   * ======================================================================== */
  footer: {
    showLogo: true,
    slogan: '海麦创业型组织 —— 与梦想者同行，让世界乐享中国制造',
    navTitle: '快速导航',
    navLinks: 'auto',           // 'auto' 沿用顶部导航；也可手动写 [{ text:'首页', href:'#home' }]
    contactTitle: '联系我们',
    contacts: [
      '义乌：国际陆港电商城二期 21 座 612',
      '杭州：滨江区 JWK 聚才大厦 10 楼 1002 室'
    ],
    copyright: '义乌市海麦进出口有限公司 版权所有',
    extra: '鑫美丞集团旗下子公司'   // 版权行右侧文字；不需要则设 extra: ''
  },


  /* ==========================================================================
   * 七、交互行为设置
   * ======================================================================== */
  behavior: {
    floatButtons: {
      show: true,
      showAfter: 260,   // 页面向下滚动多少像素后显示（0 表示始终显示）
      toTop: true,      // 回到顶部按钮
      toBottom: true    // 到达底部按钮
    },
    navScrolledAt: 60,      // 滚动多少像素后导航栏变为实心白底
    navProgress: false,      // 顶部阅读进度条
    revealAnimation: true,  // 滚动进入时的上浮淡入动画
    countAnimation: true,   // 数字滚动计数动画
    mobileBreakpoint: 900   // 移动端菜单断点（像素），一般无需修改
  }
};
