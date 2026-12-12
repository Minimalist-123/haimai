/* ============================================================================
 *  义乌市海麦进出口有限公司 — 主页渲染与交互
 *  ---------------------------------------------------------------------------
 *  本文件负责：读取 js/config.js 的配置 → 渲染页面 → 绑定交互
 *  日常改内容只需修改 js/config.js，无需改动本文件。
 * ========================================================================== */
(function () {
  'use strict';

  const CFG = window.SITE_CONFIG || {};
  const B   = CFG.behavior || {};

  /* ------------------------------------------------------ 工具 ---------- */
  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined && html !== null) node.innerHTML = html;
    return node;
  }

  function reveal(node) {
    if (B.revealAnimation !== false) node.setAttribute('data-reveal', '');
    return node;
  }

  function scrollToY(y) {
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }

  /* 数字节点：plain 为 true 时直接显示，否则带滚动计数 */
  function numberNode(item) {
    if (item.plain) return document.createTextNode(String(item.value) + (item.suffix || ''));

    const frag = document.createDocumentFragment();
    const span = el('span', '', '0');
    span.dataset.count = item.value;
    frag.appendChild(span);
    if (item.suffix) frag.appendChild(document.createTextNode(item.suffix));
    return frag;
  }

  /* ======================================================================
   *  一、主题：亮色 / 暗色切换
   * ==================================================================== */
  const STORAGE_KEY = 'haimai-theme';

  // config.js 中的键名 → CSS 变量名
  const THEME_VARS = {
    green: '--green', greenDeep: '--green-deep', greenLight: '--green-light',
    blue: '--blue', blueDeep: '--blue-deep',
    gold: '--gold', goldLight: '--gold-light', goldDeep: '--gold-deep',
    bg: '--bg', bgTint: '--bg-tint', card: '--card',
    ink: '--ink', text: '--text', muted: '--muted', line: '--line'
  };

  /* 关于海麦统计卡片的线性图标（与参考风格一致） */
  const STAT_ICONS = {
    team:  '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm7 .5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.8 18.5c0-2.6 2.4-4 4.7-4s4.7 1.4 4.7 4V20H3.8v-1.5zm11.1 1.5v-1.4c0-1.9 1.2-3.1 3-3.5a4.2 4.2 0 0 0-1.1-2.8c2.3.2 4.4 1.5 4.4 3.5V20h-6.3z"/>',
    org:   '<path fill="currentColor" d="M2 21V11l6 3.6V11l6 3.6V6h2V3h3v3h-2v15H2zm6.5-4h3v3h-3v-3zm7 0h3v3h-3v-3z"/>',
    dept:  '<path fill="currentColor" d="M3 17l6-6 4 4 6.5-6.5.9 1.4L13 16l-4-4-4.6 4.6L3 17zM3 20h18v2H3v-2z"/>',
    store: '<path fill="currentColor" d="M12 2 1 7l11 5 9-4.1V15h2V7L12 2zM5 11.6V16c0 1.7 3.1 3.5 7 3.5s7-1.8 7-3.5v-4.4l-7 3.2-7-3.2z"/>',
    area:  '<path fill="currentColor" d="M3 3h8v2H5v6H3V3zm10 0h8v8h-2V5h-6V3zM3 13h2v6h6v2H3v-8zm16 0h2v8h-8v-2h6v-6zM7 7h10v10H7V7z"/>',
    order: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.2 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };

  /* #rrggbb → "r,g,b"，供 rgba() 半透明场景使用 */
  function hexToRgbTriplet(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(hex).trim());
    if (!m) return null;
    return parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16);
  }

  /* 计算相对亮度，用于自动决定品牌底色上的文字用深色还是白色 */
  function relativeLuminance(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(hex).trim());
    if (!m) return 0;
    const lin = [1, 2, 3].map(function (i) {
      const c = parseInt(m[i], 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  /* 应用某个主题的配色 */
  function applyPalette(mode) {
    const root = document.documentElement;
    const palette = (CFG.theme && CFG.theme[mode]) || {};

    Object.keys(THEME_VARS).forEach(function (key) {
      if (palette[key]) root.style.setProperty(THEME_VARS[key], palette[key]);
    });

    const cardRgb = hexToRgbTriplet(palette.card);
    if (cardRgb) root.style.setProperty('--card-rgb', cardRgb);

    // 品牌色较亮时用深色文字，较暗时用白色文字
    if (palette.green && palette.greenDeep) {
      const lum = (relativeLuminance(palette.green) + relativeLuminance(palette.greenDeep)) / 2;
      root.style.setProperty('--on-brand', lum > 0.42 ? '#04231a' : '#ffffff');
    }
  }

  /* 应用某个主题的首屏遮罩 */
  function applyScrim(mode) {
    const root = document.documentElement;
    const s = ((CFG.theme && CFG.theme.scrim) || {})[mode] || {};

    if (s.color) root.style.setProperty('--scrim-rgb', s.color);

    const v = s.vertical;
    if (v && v.length >= 3) {
      ['--scrim-v1', '--scrim-v2', '--scrim-v3'].forEach(function (name, i) {
        root.style.setProperty(name, v[i]);
      });
    }

    const h = s.horizontal;
    if (h && h.length >= 3) {
      ['--scrim-h1', '--scrim-h2', '--scrim-h3'].forEach(function (name, i) {
        root.style.setProperty(name, h[i]);
      });
    }
  }

  function setTheme(mode) {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    applyPalette(mode);
    applyScrim(mode);

    const btn = $('#themeToggle');
    if (btn) {
      const next = mode === 'dark' ? '亮色' : '暗色';
      btn.setAttribute('aria-label', '切换到' + next + '主题');
      btn.setAttribute('title', '切换到' + next + '主题');
    }
  }

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function initTheme() {
    const t = CFG.theme || {};
    let saved = null;

    if (t.rememberChoice !== false) {
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    } else {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    }

    // 优先级：本地记住的选择 > config.js 的 defaultTheme
    const mode = (saved === 'dark' || saved === 'light')
      ? saved
      : (t.defaultTheme === 'light' ? 'light' : 'dark');

    setTheme(mode);

    const btn = $('#themeToggle');
    if (!btn) return;

    if (t.toggleButton && t.toggleButton.show === false) {
      btn.style.display = 'none';
      return;
    }

    btn.addEventListener('click', function () {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
      if (t.rememberChoice !== false) {
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      }
    });
  }

  function applyHeadMeta() {
    const site = CFG.site || {};
    const pageTitle = document.body.getAttribute('data-page-title');
    if (site.name) {
      document.title = pageTitle
        ? pageTitle + ' | ' + site.name
        : site.name + ' | ' + (site.slogan || '官网');
    }

    const setMeta = function (attr, key, value) {
      if (!value) return;
      let tag = document.querySelector('meta[' + attr + '="' + key + '"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };
    setMeta('name', 'description', site.description);
    setMeta('name', 'keywords', site.keywords);

    if (site.favicon) {
      const link = document.querySelector('link[rel="icon"]') || document.createElement('link');
      link.rel = 'icon';
      link.href = site.favicon;
      document.head.appendChild(link);
    }
  }

  /* ======================================================================
   *  二、渲染：导航栏
   * ==================================================================== */
  function renderNav() {
    const brand = $('#brand');
    const links = $('#navLinks');
    const cta   = $('#navCta');
    const site  = CFG.site || {};
    const nav   = CFG.nav || {};
    const subpage = document.body.getAttribute('data-page') === 'about';

    if (brand && site.logo) {
      brand.href = subpage ? 'index.html' : '#home';
      const img = new Image();
      img.src = site.logo;
      img.className = 'brand-logo';
      img.alt = (site.name || '') + ' logo';
      brand.appendChild(img);

      const text = el('span', 'brand-text');
      text.appendChild(el('strong', '', site.name || ''));
      text.appendChild(el('em', '', site.nameEn || ''));
      brand.appendChild(text);
    }

    if (links) {
      const items = subpage
        ? [
            { text: '首页',     href: 'index.html' },
            { text: '关于海麦', href: 'index.html#about' },
            { text: '精彩瞬间', href: 'index.html#gallery' },
            { text: '联系我们', href: 'index.html#contact' }
          ]
        : (nav.items || []);
      items.forEach(function (item) {
        const a = el('a', 'nav-link', item.text);
        a.href = item.href;
        links.appendChild(a);
      });
    }

    if (cta) {
      if (nav.cta) {
        cta.href = nav.cta.href;
        cta.textContent = nav.cta.text;
      } else {
        cta.style.display = 'none';
      }
    }
  }

  /* ======================================================================
   *  三、渲染：首屏
   * ==================================================================== */

  /* 文字描边 */
  function applyStroke(node, color, width) {
    if (!node) return;
    if (width) node.style.setProperty('-webkit-text-stroke-width', width);
    if (color) node.style.setProperty('-webkit-text-stroke-color', color);
  }

  /* 主标题自定义样式：config.js → hero.titleStyle
     （此处仅处理需要覆盖 CSS 的项，其余留空即沿用主题默认） */
  function applyTitleStyle(node, accentNode, style) {
    if (!node || !style) return;

    if (style.fontFamily)    node.style.fontFamily = style.fontFamily;
    if (style.color)         node.style.color = style.color;
    if (style.fontSize)      node.style.fontSize = style.fontSize;
    if (style.fontWeight)    node.style.fontWeight = style.fontWeight;
    if (style.letterSpacing) node.style.letterSpacing = style.letterSpacing;
    if (style.lineHeight)    node.style.lineHeight = style.lineHeight;

    if (style.textShadow) node.style.textShadow = style.textShadow;
    else if (style.enableShadow === false) node.style.textShadow = 'none';

    // 全局描边（描边属性可继承，逐行配置在 renderHero 中覆盖）
    applyStroke(node, style.strokeColor, style.strokeWidth);

    if (!accentNode) return;

    // 强调行（数组最后一项）的渐变处理
    if (style.gradient === 'none') {
      accentNode.classList.remove('accent');
      accentNode.style.background = '';
      accentNode.style.webkitBackgroundClip = '';
      accentNode.style.color = '';
    } else if (style.gradient && style.gradient !== 'auto') {
      accentNode.style.backgroundImage = style.gradient;
      accentNode.style.webkitBackgroundClip = 'text';
      accentNode.style.backgroundClip = 'text';
      accentNode.style.color = 'transparent';
    }
  }

  function renderHero() {
    const h = CFG.hero || {};
    const content = $('#heroContent');
    if (!content) return;

    if (h.badge) {
      const badge = el('div', 'hero-badge');
      badge.appendChild(el('span', 'dot'));
      badge.appendChild(document.createTextNode(h.badge));
      content.appendChild(badge);
    }

    if (h.title && h.title.length) {
      const h1 = el('h1', 'hero-title');
      let accentNode = null;

      const lineStyles = h.titleLines || [];

      h.title.forEach(function (line, i) {
        const isAccent = h.title.length > 1 && i === h.title.length - 1;
        const span = el('span', 'line' + (isAccent ? ' accent' : ''), line);
        const ls = lineStyles[i] || {};

        // 逐行覆盖：字体、文字颜色与描边（留空则沿用 titleStyle 的全局值）
        if (ls.fontFamily) span.style.fontFamily = ls.fontFamily;
        if (ls.color) span.style.color = ls.color;
        applyStroke(span,
          ls.strokeColor || (h.titleStyle && h.titleStyle.strokeColor),
          ls.strokeWidth || (h.titleStyle && h.titleStyle.strokeWidth));

        if (isAccent) accentNode = span;
        h1.appendChild(span);
      });

      applyTitleStyle(h1, accentNode, h.titleStyle || {});
      content.appendChild(h1);
    }

    if (h.sub) content.appendChild(el('p', 'hero-sub', h.sub));

    if (h.buttons && h.buttons.length) {
      const actions = el('div', 'hero-actions');
      h.buttons.forEach(function (b) {
        const a = el('a', 'btn btn-' + (b.style || 'primary'), b.text);
        a.href = b.href;
        actions.appendChild(a);
      });
      content.appendChild(actions);
    }

    if (h.stats && h.stats.length) {
      const stats = el('div', 'hero-stats');
      h.stats.forEach(function (s) {
        const item = el('div', 'hero-stat');
        if (s.plain) {
          item.appendChild(el('span', 'num', String(s.value)));
          if (s.suffix) item.appendChild(el('span', 'plus', s.suffix));
        } else {
          const num = el('span', 'num', '0');
          num.dataset.count = s.value;
          item.appendChild(num);
          if (s.suffix) item.appendChild(el('span', 'plus', s.suffix));
        }
        item.appendChild(el('span', 'label', s.label || ''));
        stats.appendChild(item);
      });
      content.appendChild(stats);
    }

    // 首屏底部"向下探索"提示开关
    const hint = $('#scrollHint');
    if (hint && h.showScrollHint === false) hint.style.display = 'none';
  }

  /* ======================================================================
   *  四、渲染：通用区块骨架
   * ==================================================================== */
  function makeSection(cfg) {
    const sec = el('section', 'section');
    sec.id = cfg.id;
    if (cfg.variant === 'tint') sec.classList.add('section-tint');
    if (cfg.variant === 'soft') sec.classList.add('section-soft');
    const container = el('div', 'container');
    sec.appendChild(container);
    return { section: sec, container: container };
  }

  function sectionHead(cfg) {
    const head = el('div', 'section-head');

    if (cfg.eyebrow) head.appendChild(el('span', 'eyebrow', cfg.eyebrow));

    if (cfg.title) {
      const h2 = el('h2', 'section-title');
      const parts = Array.isArray(cfg.title) ? cfg.title : [cfg.title];
      parts.forEach(function (part, i) {
        if (parts.length > 1 && i === parts.length - 1) h2.appendChild(el('span', 'accent', part));
        else h2.appendChild(document.createTextNode(part));
      });
      head.appendChild(h2);
    }

    head.appendChild(el('div', 'title-bar'));
    if (cfg.desc) head.appendChild(el('p', 'section-desc', cfg.desc));

    return reveal(head);
  }

  /* ======================================================================
   *  五、渲染：各内容板块
   * ==================================================================== */

  function renderAbout(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    /* 左侧介绍视频，右侧介绍文字 */
    const layout = el('div', 'about-layout');

    const media = el('div', 'about-media');
    if (cfg.video) {
      const video = document.createElement('video');
      video.className = 'about-video';
      video.controls = true;
      video.preload = 'metadata';
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('aria-label', '关于海麦介绍视频');
      video.src = imageUrl(cfg.video);
      media.appendChild(video);
    }
    layout.appendChild(reveal(media));

    const text = el('div', 'about-text');
    (cfg.paragraphs || []).forEach(function (p, i) {
      text.appendChild(el('p', i === 0 ? 'lead' : '', p));
    });
    if (cfg.moreLink) {
      const more = el('a', 'btn about-more', cfg.moreLink.text || '了解更多');
      more.href = cfg.moreLink.href || '#';
      text.appendChild(more);
    }
    layout.appendChild(reveal(text));
    box.container.appendChild(layout);

    /* 文字下方：图标 + 数字 + 标签的统计卡片 */
    if (cfg.statCards && cfg.statCards.length) {
      const cards = el('div', 'about-stats');
      cfg.statCards.forEach(function (item) {
        const card = el('div', 'about-stat');
        const icon = el('span', 'about-stat-icon');
        icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          (STAT_ICONS[item.icon] || STAT_ICONS.team) + '</svg>';
        card.appendChild(icon);
        card.appendChild(el('p', 'about-stat-v', item.value || ''));
        card.appendChild(el('p', 'about-stat-l', item.label || ''));
        cards.appendChild(reveal(card));
      });
      box.container.appendChild(cards);
    }

    return box.section;
  }

  function renderMarket(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const wrap = el('div', 'market-wrap');

    const cards = el('div', 'market-cards');
    (cfg.cards || []).forEach(function (item) {
      const card = el('div', 'market-card');
      card.appendChild(el('span', 'market-card-icon', item.icon || ''));
      card.appendChild(el('h3', '', item.title || ''));
      card.appendChild(el('p', '', item.text || ''));
      cards.appendChild(reveal(card));
    });
    wrap.appendChild(cards);

    const map = el('div', 'market-map');
    const canvas = el('div', 'market-map-canvas');
    const img = document.createElement('img');
    img.className = 'market-map-img';
    img.src = imageUrl(cfg.map);
    img.alt = '全球市场分布图';
    canvas.appendChild(img);

    const origin = cfg.origin || { x: 1126, y: 829 };
    const markers = cfg.markers || [];
    const W = 2048, H = 1152;

    let svg = '<svg class="market-arrows" viewBox="0 0 ' + W + ' ' + H + '" ' +
      'preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<defs><marker id="marketArrowHead" markerWidth="10" markerHeight="10" refX="8" refY="3" ' +
      'orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="currentColor"></path></marker></defs>' +
      '<circle class="market-origin-ring" cx="' + origin.x + '" cy="' + origin.y + '" r="16"></circle>' +
      '<circle class="market-origin-dot" cx="' + origin.x + '" cy="' + origin.y + '" r="6"></circle>';

    markers.forEach(function (m, i) {
      const len = Math.sqrt(Math.pow(m.x - origin.x, 2) + Math.pow(m.y - origin.y, 2));
      svg += '<line class="market-arrow" style="--len:' + len.toFixed(1) + ';--delay:' + (i * 0.16).toFixed(2) + 's" ' +
        'x1="' + origin.x + '" y1="' + origin.y + '" x2="' + m.x + '" y2="' + m.y + '" ' +
        'marker-end="url(#marketArrowHead)"></line>';
    });
    svg += '</svg>';

    const arrows = el('div', 'market-arrows-wrap');
    arrows.innerHTML = svg;
    canvas.appendChild(arrows);

    const originLabel = el('span', 'market-origin-label', '东南亚运营中枢');
    originLabel.style.left = (origin.x / W * 100) + '%';
    originLabel.style.top = (origin.y / H * 100) + '%';
    canvas.appendChild(originLabel);

    markers.forEach(function (m, i) {
      const dot = el('span', 'market-dot');
      dot.style.left = (m.x / W * 100) + '%';
      dot.style.top = (m.y / H * 100) + '%';
      dot.style.animationDelay = (0.2 + i * 0.16).toFixed(2) + 's';
      canvas.appendChild(dot);

      const label = el('div', 'market-label');
      label.innerHTML = '<strong>' + m.name + '</strong>';
      // label.innerHTML = '<strong>' + m.name + '</strong><em>业务覆盖</em>';
      label.style.left = ((m.x + (m.dx || 0)) / W * 100) + '%';
      label.style.top = ((m.y + (m.dy || 0)) / H * 100) + '%';
      label.style.animationDelay = (0.45 + i * 0.16).toFixed(2) + 's';
      canvas.appendChild(label);
    });

    map.appendChild(canvas);
    wrap.appendChild(map);
    box.container.appendChild(wrap);
    return box.section;
  }

  function renderBusiness(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'business-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('article', 'adv-card');

      card.appendChild(el('div', 'adv-index', item.index || ''));
      card.appendChild(el('div', 'adv-icon', item.icon || ''));

      const h3 = el('h3');
      h3.innerHTML = (item.title || '') + (item.subtitle ? '<br><span>' + item.subtitle + '</span>' : '');
      card.appendChild(h3);
      card.appendChild(el('p', '', item.text || ''));

      if (item.flow && item.flow.length) {
        const flow = el('div', 'adv-flow');
        item.flow.forEach(function (f, i) {
          if (i > 0) flow.appendChild(el('i'));
          flow.appendChild(el('span', '', f));
        });
        card.appendChild(flow);
      }

      if (item.tags && item.tags.length) {
        const tags = el('div', 'adv-tags');
        item.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
        card.appendChild(tags);
      }

      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);
    return box.section;
  }

  function renderGlobal(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'global-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('div', 'global-card');
      card.appendChild(el('div', 'global-flag', item.code || ''));
      card.appendChild(el('h3', '', item.name || ''));
      card.appendChild(el('p', '', item.desc || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);
    return box.section;
  }

  function renderAdvantage(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'adv-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('article', 'adv-card');

      card.appendChild(el('div', 'adv-index', item.index || ''));
      card.appendChild(el('div', 'adv-icon', item.icon || ''));

      const h3 = el('h3');
      h3.innerHTML = (item.title || '') + (item.subtitle ? '<br><span>' + item.subtitle + '</span>' : '');
      card.appendChild(h3);

      card.appendChild(el('p', '', item.text || ''));

      if (item.flow && item.flow.length) {
        const flow = el('div', 'adv-flow');
        item.flow.forEach(function (f, i) {
          if (i > 0) flow.appendChild(el('i'));
          flow.appendChild(el('span', '', f));
        });
        card.appendChild(flow);
      }

      if (item.tags && item.tags.length) {
        const tags = el('div', 'adv-tags');
        item.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
        card.appendChild(tags);
      }

      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);
    return box.section;
  }

  function renderSupport(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'support-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('div', 'support-item');
      card.appendChild(el('span', 'support-num', item.num || ''));
      card.appendChild(el('h4', '', item.title || ''));
      card.appendChild(el('p', '', item.text || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);
    return box.section;
  }

  function renderWelfare(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'welfare-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('div', 'welfare-card');
      card.appendChild(el('div', 'welfare-icon', item.icon || ''));
      card.appendChild(el('h3', '', item.title || ''));
      card.appendChild(el('p', '', item.text || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);

    // 工作氛围
    const atm = cfg.atmosphere;
    if (atm && atm.show !== false) {
      const wrap = el('div', 'atmosphere');

      const quote = el('div', 'atmosphere-quote');
      quote.appendChild(el('span', 'quote-symbol', '“'));
      quote.appendChild(el('p', '', atm.quote || ''));
      wrap.appendChild(quote);

      const info = el('div', 'atmosphere-text');
      info.appendChild(el('h3', '', atm.title || ''));
      info.appendChild(el('p', '', atm.text || ''));
      if (atm.tags && atm.tags.length) {
        const tags = el('div', 'atmosphere-tags');
        atm.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
        info.appendChild(tags);
      }
      wrap.appendChild(info);

      box.container.appendChild(reveal(wrap));
    }

    return box.section;
  }

  function renderCulture(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    if (cfg.intro) box.container.appendChild(reveal(el('p', 'culture-intro', cfg.intro)));

    const grid = el('div', 'culture-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('div', 'culture-card');

      card.appendChild(el('div', 'culture-label', item.label || ''));

      if (item.values && item.values.length) {
        const h3 = el('h3', 'values-line');
        item.values.forEach(function (v, i) {
          if (i > 0) h3.appendChild(el('i', '', '·'));
          h3.appendChild(el('span', '', v));
        });
        card.appendChild(h3);
      } else {
        card.appendChild(el('h3', '', item.title || ''));
      }

      card.appendChild(el('p', '', item.text || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);

    const talent = cfg.talent;
    if (talent) {
      const block = el('div', 'talent-block');
      const head = el('div', 'talent-head');
      head.appendChild(el('h3', '', talent.title || '人才培养'));
      if (talent.text) head.appendChild(el('p', '', talent.text));
      block.appendChild(reveal(head));

      const steps = el('div', 'talent-grid support-grid');
      (talent.steps || []).forEach(function (step) {
        const card = el('div', 'support-item');
        card.appendChild(el('span', 'support-num', step.num || ''));
        card.appendChild(el('h4', '', step.title || ''));
        card.appendChild(el('p', '', step.text || ''));
        steps.appendChild(reveal(card));
      });
      block.appendChild(steps);
      box.container.appendChild(block);
    }

    return box.section;
  }

  function renderMilestones(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'timeline-grid');
    (cfg.items || []).forEach(function (item) {
      const card = el('article', 'timeline-item');
      card.appendChild(el('span', 'timeline-year', item.year || ''));
      card.appendChild(el('h3', '', item.title || ''));
      card.appendChild(el('p', '', item.text || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);
    return box.section;
  }

  /* 图片素材路径含中文和空格，逐段编码后再交给浏览器请求 */
  function imageUrl(dir, name) {
    const base = String(dir).split('/').map(function (part) {
      return encodeURIComponent(part);
    }).join('/');
    return name === undefined ? base : base + '/' + encodeURIComponent(name);
  }

  function renderGallery(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const carousel = el('div', 'gallery-carousel');
    const viewport = el('div', 'gallery-carousel-viewport');
    const track = el('div', 'gallery-carousel-track');
    const modules = (cfg.modules || []).filter(function (m) { return (m.images || []).length; });

    modules.forEach(function (mod, mi) {
      const images = mod.images;
      const id = String(cfg.modules.indexOf(mod) + 1).padStart(2, '0');
      const card = el('a', 'gallery-card');
      card.href = 'gallery.html?id=' + encodeURIComponent(id);
      card.setAttribute('aria-label', '查看' + (mod.title || '活动') + '的全部图片');

      const media = el('div', 'gallery-card-media');
      const img = document.createElement('img');
      img.alt = mod.title || '';
      img.decoding = 'async';
      img.dataset.src = imageUrl(mod.dir, images[0]);
      media.appendChild(img);
      media.insertAdjacentHTML('beforeend',
        '<span class="gallery-card-ph"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 4v2h12V8H6zm0 4v2h8v-2H6z"></path>' +
        '</svg></span>');
      card.appendChild(media);

      const body = el('div', 'gallery-card-body');
      const meta = el('p', 'gallery-card-meta');
      meta.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"></circle>' +
        '<path d="M12 7v5l3.2 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>' +
        '<span>团队纪实</span>';
      body.appendChild(meta);
      body.appendChild(el('h3', 'gallery-card-name', mod.title || ''));
      body.appendChild(el('p', 'gallery-card-abs', mod.excerpt || '记录海麦人的日常，点击查看更多精彩图片。'));
      body.appendChild(el('span', 'gallery-card-read', '查看图集 →'));
      card.appendChild(body);
      track.appendChild(reveal(card));

      /* 首图先加载，其余图片等它加载完成后再逐张启用 */
      if (mi === 0) {
        img.dataset.first = '1';
      } else {
        img.dataset.lazy = '1';
        img.loading = 'lazy';
      }
    });

    viewport.appendChild(track);

    const arrowSvg = function (d) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
        'stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    };
    const prev = el('button', 'gallery-carousel-nav prev', arrowSvg('M15 18l-6-6 6-6'));
    prev.type = 'button';
    prev.setAttribute('aria-label', '上一组活动');
    const next = el('button', 'gallery-carousel-nav next', arrowSvg('M9 18l6-6-6-6'));
    next.type = 'button';
    next.setAttribute('aria-label', '下一组活动');

    carousel.appendChild(prev);
    carousel.appendChild(viewport);
    carousel.appendChild(next);
    box.container.appendChild(carousel);

    /* 第一张加载完成后，才让其余卡片图片开始加载 */
    const firstImg = $('img[data-first]', track);
    if (firstImg) {
      firstImg.onload = firstImg.onerror = function () {
        firstImg.parentNode.classList.add('loaded');
        $$('img[data-lazy]', track).forEach(function (img) {
          img.onload = function () { img.parentNode.classList.add('loaded'); };
          img.onerror = function () { img.parentNode.classList.add('loaded', 'failed'); };
          img.src = img.dataset.src;
          delete img.dataset.lazy;
        });
      };
      firstImg.src = firstImg.dataset.src;
    }

    /* 手动左右切换，默认不自动播放 */
    function step(dir) {
      const first = $('.gallery-card', track);
      if (!first) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 22;
      viewport.scrollBy({
        left: dir * (first.getBoundingClientRect().width + gap),
        behavior: reduced ? 'auto' : 'smooth'
      });
    }
    function updateNav() {
      const max = track.scrollWidth - viewport.clientWidth;
      prev.disabled = viewport.scrollLeft <= 2;
      next.disabled = viewport.scrollLeft >= max - 2;
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    viewport.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    requestAnimationFrame(updateNav);

    return box.section;
  }

  function renderContact(cfg) {
    const box = makeSection(cfg);
    box.container.appendChild(sectionHead(cfg));

    const grid = el('div', 'contact-grid');
    (cfg.cards || []).forEach(function (item) {
      const card = el('div', 'contact-card' + (item.main ? ' main' : ''));
      card.appendChild(el('div', 'contact-icon', item.icon || ''));
      card.appendChild(el('h3', '', item.title || ''));
      card.appendChild(el('p', '', item.text || ''));
      grid.appendChild(reveal(card));
    });
    box.container.appendChild(grid);

    const banner = cfg.banner;
    if (banner && banner.show !== false) {
      const bar = el('div', 'join-banner');

      const text = el('div', 'join-text');
      text.appendChild(el('h3', '', banner.title || ''));
      text.appendChild(el('p', '', banner.text || ''));
      bar.appendChild(text);

      if (banner.button) {
        const a = el('a', 'btn btn-gold', banner.button.text);
        a.href = banner.button.href;
        bar.appendChild(a);
      }
      box.container.appendChild(reveal(bar));
    }

    return box.section;
  }

  const RENDERERS = {
    about: renderAbout,
    market: renderMarket,
    business: renderBusiness,
    global: renderGlobal,
    advantage: renderAdvantage,
    support: renderSupport,
    welfare: renderWelfare,
    culture: renderCulture,
    milestones: renderMilestones,
    gallery: renderGallery,
    contact: renderContact
  };

  function renderSections(order) {
    const app = $('#app');
    if (!app) return;
    (order || CFG.sectionOrder || Object.keys(CFG.sections || {})).forEach(function (key) {
      const cfg = (CFG.sections || {})[key];
      if (!cfg || cfg.show === false) return;
      const fn = RENDERERS[key];
      if (fn) app.appendChild(fn(cfg));
    });
  }

  /* ======================================================================
   *  六、渲染：页脚
   * ==================================================================== */
  function renderFooter() {
    const footer = $('#footer');
    if (!footer || !CFG.footer) return;

    const f = CFG.footer;
    const site = CFG.site || {};
    const inner = el('div', 'container');
    const top = el('div', 'footer-top');

    // 品牌区
    const brandBox = el('div', 'footer-brand');
    if (f.showLogo !== false && site.logo) {
      const img = new Image();
      img.src = site.logo;
      img.className = 'footer-logo';
      img.alt = (site.name || '') + ' logo';
      brandBox.appendChild(img);
    }
    const brandText = el('div');
    brandText.appendChild(el('h3', '', site.name || ''));
    brandText.appendChild(el('p', '', site.nameEn || ''));
    if (f.slogan) brandText.appendChild(el('p', 'footer-slogan', f.slogan));
    brandBox.appendChild(brandText);
    top.appendChild(brandBox);

    // 快速导航
    const linkBox = el('div', 'footer-links');
    linkBox.appendChild(el('h4', '', f.navTitle || '快速导航'));
    let navItems = f.navLinks;
    if (navItems === 'auto' || !navItems) navItems = (CFG.nav && CFG.nav.items) || [];
    navItems.forEach(function (item) {
      const a = el('a', '', item.text);
      a.href = item.href;
      linkBox.appendChild(a);
    });
    top.appendChild(linkBox);

    // 联系信息
    const contactBox = el('div', 'footer-contact');
    contactBox.appendChild(el('h4', '', f.contactTitle || '联系我们'));
    (f.contacts || []).forEach(function (c) { contactBox.appendChild(el('p', '', c)); });
    top.appendChild(contactBox);

    inner.appendChild(top);

    // 版权行
    const bottom = el('div', 'footer-bottom');
    bottom.appendChild(el('p', '', '© <span id="year">' + new Date().getFullYear() + '</span> ' + (f.copyright || '')));
    if (f.extra) bottom.appendChild(el('p', '', f.extra));
    inner.appendChild(bottom);

    footer.appendChild(inner);
  }

  /* ======================================================================
   *  七、首屏背景图：自动探测 / 轮播
   * ==================================================================== */
  /* 探测图片是否可加载；带超时保护，避免个别图片卡住导致整个探测悬挂 */
  function probeImage(url, timeout) {
    return new Promise(function (resolve) {
      let settled = false;
      const img = new Image();

      function finish(ok) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        img.onload = img.onerror = null;
        resolve(ok);
      }

      const timer = setTimeout(function () { finish(false); }, timeout || 8000);
      img.onload = function () { finish(true); };
      img.onerror = function () { finish(false); };
      img.src = url;
    });
  }

  /* 用 HEAD 请求判断文件是否存在。
     相比 probeImage 只读取响应头、不下载图片本体，因此探测 5 张 4MB 的大图
     几乎不消耗带宽，首屏能立刻开始加载第一张。
       返回 true  → 文件存在
       返回 false → 确定不存在（404 / 403 / 410）
       返回 null  → 无法判断（服务器不支持 HEAD、或本地 file:// 打开），需退回图片探测 */
  function headExists(url, timeout) {
    if (typeof fetch !== 'function') return Promise.resolve(null);

    let timer = null;
    const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;

    return new Promise(function (resolve) {
      let settled = false;

      function finish(value) {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve(value);
      }

      timer = setTimeout(function () {
        if (ctrl) ctrl.abort();
        finish(null);
      }, timeout || 8000);

      fetch(url, {
        method: 'HEAD',
        cache: 'force-cache',
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        if (res.ok) finish(true);
        else if (res.status === 404 || res.status === 403 || res.status === 410) finish(false);
        else finish(null);            // 405 / 501 等 → 方法不被支持，退回图片探测
      }).catch(function () { finish(null); });
    });
  }

  /* 探测某个序号是否存在：先 HEAD 快速试一遍，无法判断的再退回图片探测 */
  async function probeIndex(dir, prefix, index, exts, timeout) {
    const candidates = [];

    exts.forEach(function (e) {
      const ext = String(e);
      const lower = dir + '/' + prefix + index + '.' + ext.toLowerCase();
      const upper = dir + '/' + prefix + index + '.' + ext.toUpperCase();
      candidates.push(lower);
      if (upper !== lower) candidates.push(upper);
    });

    // 第一轮：HEAD，几乎零成本
    const states = [];
    for (let i = 0; i < candidates.length; i++) {
      states[i] = await headExists(candidates[i], timeout);
      if (states[i] === true) return candidates[i];
    }

    // 第二轮：HEAD 无法判断的，才真正下载探测
    for (let i = 0; i < candidates.length; i++) {
      if (states[i] === false) continue;      // 已确定不存在，无需重复下载
      if (await probeImage(candidates[i], timeout)) return candidates[i];
    }

    return null;
  }

  /* 逐张探测背景图，每找到一张就立刻回调 onFound。
     ★ 关键：不能等全部探测完再统一处理。为了确认「后面确实没有了」，
       还要多发几轮探测请求；若把首图压在这些请求之后，首屏出图会白白
       慢上好几秒。这里改成找到第一张就马上开始下载。 */
  async function discoverBackgrounds(onFound) {
    const bg = (CFG.hero && CFG.hero.bg) || {};

    // 配置里已直接写好图片清单 → 跳过探测，首屏最快
    if (Array.isArray(bg.files) && bg.files.length) {
      bg.files.forEach(function (url) { onFound(url); });
      return bg.files.length;
    }

    const dir = bg.dir || 'home-bg';
    const prefix = bg.prefix || 'hero-bg-';
    const exts = bg.extensions || ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'bmp'];
    const max = bg.maxCount || 20;
    const maxMisses = bg.maxMisses || 3;      // 允许中间跳号或存在不支持的格式
    const timeout = bg.probeTimeout || 8000;
    let misses = 0;
    let count = 0;

    for (let i = 1; i <= max; i++) {
      const hit = await probeIndex(dir, prefix, i, exts, timeout);

      if (hit) {
        misses = 0;
        count++;
        onFound(hit);
      } else if (++misses >= maxMisses) {
        break;      // 连续多个序号都不存在，才认为后面没有了
      }
    }

    return count;
  }

  /* 每张背景图的加载状态（slide 元素 → Promise），保证同一张只加载一次 */
  const slideLoading = new WeakMap();

  /* 按需加载某一张背景图：先放进内存里的 Image 预载，
     加载完成后才把 background-image 写到幻灯片上，
     这样切换时不会出现「先白一下再出图」 */
  function loadSlide(slide) {
    if (!slide) return Promise.resolve(false);

    const existing = slideLoading.get(slide);
    if (existing) return existing;

    const src = slide.dataset.src;
    if (!src) return Promise.resolve(false);

    const task = new Promise(function (resolve) {
      const img = new Image();

      img.onload = function () {
        slide.style.backgroundImage = 'url("' + src + '")';
        slide.dataset.loaded = '1';
        resolve(true);
      };

      img.onerror = function () {
        slide.dataset.failed = '1';
        resolve(false);
      };

      img.src = src;
    });

    slideLoading.set(slide, task);
    return task;
  }

  function slideReady(slide) {
    return !!slide && (slide.dataset.loaded === '1' || slide.dataset.failed === '1');
  }

  function initHeroBackground() {
    const bgEl = $('#heroBg');
    if (!bgEl) return;

    const bg = (CFG.hero && CFG.hero.bg) || {};
    let slides = [];
    let carousel = null;

    /* 每探测到一张就加一个幻灯片。
       第一张单独处理、立刻开载；等第二张到达再升级成轮播 */
    function addSlide(src) {
      const slide = el('div', 'slide');
      slide.dataset.src = src;
      bgEl.appendChild(slide);
      slides.push(slide);

      if (slides.length === 1) {
        loadSlide(slide).then(function () { slide.classList.add('active'); });
      } else if (slides.length === 2) {
        carousel = buildCarousel(bgEl, slides, bg);
      } else if (carousel) {
        carousel.add(slide);
      }
    }

    discoverBackgrounds(addSlide)
      .then(function (count) {
        // 一张都没有 → 用默认背景
        if (!count) {
          bgEl.classList.add('is-default');
          if (bg.defaultGradient) bgEl.style.setProperty('--hero-default', bg.defaultGradient);
        }
      })
      .catch(function () { bgEl.classList.add('is-default'); });
  }

  function buildCarousel(bgEl, slides, bg) {
    const root = bgEl.closest ? bgEl.closest('.hero') : bgEl.parentNode;
    const anim = bg.transition || 'slide';

    // 动画时长与缓动曲线写入 CSS 变量
    bgEl.style.setProperty('--slide-dur', (bg.transitionDuration || 900) + 'ms');
    bgEl.style.setProperty('--slide-ease', bg.transitionEasing || 'cubic-bezier(.2,.7,.3,1)');
    bgEl.setAttribute('data-anim', anim);
    bgEl.setAttribute('data-dir', '1');

    // 推镜动画要占用 transform，因此仅在 fade 下启用
    if (anim === 'fade' && bg.kenBurns !== false && !reduced) bgEl.classList.add('carousel');
    if (root && root.classList) root.classList.add('has-carousel');

    // 系统开启「减少动效」且配置为遵循时，连切换动画一起关闭
    if (reduced && bg.respectReducedMotion === true) bgEl.classList.add('no-motion');

    const controls = $('#heroControls');
    const dotsBox = $('#heroDots');
    const prevBtn = $('#heroPrev');
    const nextBtn = $('#heroNext');
    let current = 0;
    let timer = null;
    let dots = [];

    /* index 为目标序号；dir 为 1(下一张) / -1(上一张)，决定动画从哪一侧进入 */
    function activate(index) {
      const previous = current;
      current = index;

      slides.forEach(function (slide, i) {
        if (i === index) {
          slide.classList.remove('prev');
          slide.classList.remove('active');
          void slide.offsetWidth;              // 强制重排，重启动画
          slide.classList.add('active');
        } else if (i === previous) {
          slide.classList.remove('active');
          slide.classList.add('prev');         // 旧图按反方向退出
        } else {
          slide.classList.remove('active', 'prev');
        }
      });

      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });

      // 当前图已显示 → 顺带把相邻的图补上，为下一次切换做准备
      preloadAround(index);
    }

    /* 预加载当前图左右相邻的几张，保证下一次切换时图已经就位。
       预加载是「一张一张排队」的，不会同时并发多张大图把带宽占满 */
    function preloadAround(index) {
      const total = slides.length;
      let count = parseInt(bg.preloadCount, 10);
      if (isNaN(count)) count = 1;
      if (count <= 0) return;

      for (let d = 1; d <= count; d++) {
        loadSlide(slides[(index + d) % total]);
        loadSlide(slides[(index - d + total) % total]);
      }
    }

    function goTo(index, dir) {
      const total = slides.length;
      const target = (index + total) % total;
      const d = (dir === undefined || dir === 0) ? (target >= current ? 1 : -1) : dir;

      const run = function () {
        bgEl.setAttribute('data-dir', d > 0 ? '1' : '-1');
        activate(target);
        restart();
      };

      // 目标图尚未加载（例如直接点了很远的圆点）
      if (!slideReady(slides[target])) {
        const wait = parseInt(bg.preloadWait, 10) || 0;
        if (wait > 0) {
          stop();                       // 等待期间先别让自动轮播继续跑
          let done = false;
          const finish = function () { if (!done) { done = true; run(); } };
          loadSlide(slides[target]).then(finish);
          setTimeout(finish, wait);     // 兜底：再慢也不至于卡住不切换
          return;
        }
        loadSlide(slides[target]);
      }

      run();
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function restart() {
      stop();
      if (bg.autoplay === false || slides.length < 2) return;
      timer = setInterval(function () { goTo(current + 1, 1); }, bg.interval || 6000);
    }

    /* 为第 index 张图补一个圆点（探测到新图片时也会调用） */
    function addDot(index) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot';
      dot.setAttribute('aria-label', '第 ' + (index + 1) + ' 张背景图');
      dot.addEventListener('click', function () { goTo(index); });
      dotsBox.appendChild(dot);
      dots.push(dot);
    }

    // 底部圆点指示器
    if (controls && dotsBox) {
      dotsBox.innerHTML = '';
      dots = [];
      slides.forEach(function (_, i) { addDot(i); });

      if (bg.showDots === false) dotsBox.style.display = 'none';
      controls.hidden = false;
    }

    // 左右手动切换
    if (prevBtn) {
      if (bg.showArrows === false) prevBtn.style.display = 'none';
      else prevBtn.addEventListener('click', function () { goTo(current - 1, -1); });
    }
    if (nextBtn) {
      if (bg.showArrows === false) nextBtn.style.display = 'none';
      else nextBtn.addEventListener('click', function () { goTo(current + 1, 1); });
    }

    // 鼠标悬停在首屏时暂停，移出后继续
    if (root && bg.pauseOnHover !== false) {
      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', restart);
    }

    // 页面切到后台时暂停，回到前台再继续
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else restart();
    });

    /* 首次展示不播放进入动画，避免加载时首图从一侧滑入 */
    function start() {
      bgEl.classList.add('is-init');
      activate(0);

      const clearInit = function () { bgEl.classList.remove('is-init'); };
      requestAnimationFrame(function () { requestAnimationFrame(clearInit); });
      setTimeout(clearInit, 400);   // 兜底：防止 rAF 未触发时动画被永久禁用

      restart();
    }

    if (bg.lazyLoad === false) {
      // 关掉懒加载：一次性全部加载完再开始轮播
      Promise.all(slides.map(loadSlide)).then(start);
    } else {
      // 默认：首屏只加载第一张，它一显示出来就去补相邻的图
      loadSlide(slides[0]).then(start);
    }

    /* 后续探测到的新图片（轮播已经跑起来之后才找到的） */
    return {
      add: function (slide) {
        const index = slides.indexOf(slide);
        if (index < 0) return;
        if (dotsBox) addDot(index);
        // 关掉懒加载时，后发现的图也要一起立刻加载，不能落下
        if (bg.lazyLoad === false) loadSlide(slide);
      }
    };
  }

  /* ======================================================================
   *  八、交互：导航栏
   * ==================================================================== */
  function initNavbar() {
    const navbar = $('#navbar');
    const progress = $('#navProgress');
    const toggle = $('#navToggle');
    const links = $('#navLinks');
    const threshold = B.navScrolledAt || 60;

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;

      if (navbar) navbar.classList.toggle('scrolled', y > threshold);

      if (progress && B.navProgress !== false) {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (height > 0 ? (y / height) * 100 : 0) + '%';
      } else if (progress) {
        progress.style.display = 'none';
      }
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    if (toggle && links) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const open = links.classList.toggle('open');
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      $$('.nav-link', links).forEach(function (a) {
        a.addEventListener('click', function () {
          links.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', function (e) {
        if (!links.contains(e.target) && !toggle.contains(e.target)) {
          links.classList.remove('open');
          toggle.classList.remove('open');
        }
      });
    }
  }

  /* 导航高亮当前区块 */
  function initActiveNav() {
    const sections = $$('#app > section[id], .hero[id]');
    const navLinks = $$('.nav-link');
    if (!sections.length || !navLinks.length) return;

    function update() {
      const probe = window.scrollY + window.innerHeight * 0.32;
      let currentId = sections[0].id;

      sections.forEach(function (sec) {
        if (sec.offsetTop <= probe) currentId = sec.id;
      });

      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
      });
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* ======================================================================
   *  九、交互：滚动揭示 / 数字计数 / 悬浮按钮
   * ==================================================================== */
  function initReveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;

    if (B.revealAnimation === false || !('IntersectionObserver' in window) || reduced) {
      items.forEach(function (n) { n.classList.add('in'); });
      return;
    }

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentNode;
        const siblings = parent ? Array.prototype.slice.call(parent.children) : [];
        const idx = Math.min(Math.max(siblings.indexOf(entry.target), 0), 6);
        entry.target.style.transitionDelay = (idx * 90) + 'ms';
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    items.forEach(function (n) { io.observe(n); });
  }

  function initCounters() {
    if (B.countAnimation === false) return;
    const nums = $$('[data-count]');
    if (!nums.length) return;

    function run(node) {
      const target = parseInt(node.dataset.count, 10);
      if (isNaN(target)) return;

      if (reduced) { node.textContent = target; return; }

      const duration = 1700;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
        else node.textContent = target;
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });

    nums.forEach(function (n) { io.observe(n); });
  }

  function initFloatButtons() {
    const fb = B.floatButtons || {};
    const toTop = $('#toTopBtn');
    const toBottom = $('#toBottomBtn');
    const wrap = $('.float-actions');

    if (fb.show === false || !wrap) {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    const buttons = [];
    if (fb.toTop !== false && toTop) buttons.push(toTop);
    else if (toTop) toTop.style.display = 'none';

    if (fb.toBottom !== false && toBottom) buttons.push(toBottom);
    else if (toBottom) toBottom.style.display = 'none';

    const after = fb.showAfter || 0;

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      buttons.forEach(function (btn) { btn.classList.toggle('show', y > after); });
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toTop) toTop.addEventListener('click', function () { scrollToY(0); });
    if (toBottom) toBottom.addEventListener('click', function () {
      scrollToY(document.documentElement.scrollHeight);
    });
  }

  /* ---------- 去除第三方部署平台自动注入的无用元素 ---------- */
  /* 部署到原型托管类平台后，平台会在运行时向页面注入：
       举报按钮(.prototype-report-shield)、原型浏览提醒弹窗(.prototype-overlay)、
       评论互动评论框(.ax-comment-panel)、评论互动折叠按钮(.ax-comment-floating-btn)。
     这些元素并非站点本身内容，需即时移除。 */
  var JUNK_SELECTORS = [
    ".prototype-report-shield",   // 举报按钮
    ".prototype-overlay",         // 原型浏览提醒弹窗
    ".ax-comment-panel",          // 评论互动评论框
    ".ax-comment-floating-btn"    // 评论互动折叠按钮
  ];

  // 移除当前已存在的垃圾元素，返回是否移除过
  function removeInjectedJunk() {
    var removed = false;
    JUNK_SELECTORS.forEach(function (sel) {
      $$(sel).forEach(function (el) {
        if (el && el.parentNode) { el.parentNode.removeChild(el); removed = true; }
      });
    });
    // 原型弹窗可能会给 body 加上滚动锁定，移除后恢复
    if (removed && document.body.style.overflow === "hidden") {
      document.body.style.overflow = "";
    }
    return removed;
  }

  // 持续监听 DOM 变化，平台脚本可能在任意时机注入，发现即删
  function watchInjectedJunk() {
    removeInjectedJunk();
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () { removeInjectedJunk(); });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ======================================================================
   *  启动
   * ==================================================================== */
  function boot() {
    const page = document.body.getAttribute('data-page') || 'home';
    initTheme();
    applyHeadMeta();
    renderNav();
    if (page === 'home') renderHero();
    renderSections(page === 'about'
      ? ['business', 'culture', 'advantage', 'milestones']
      : undefined);
    renderFooter();
    watchInjectedJunk(); // 尽早移除平台注入的无用元素

    initNavbar();
    initActiveNav();
    initReveal();
    initCounters();
    initFloatButtons();

    // 背景图：探测到第一张就立刻开始加载，其余的在后台继续探测
    if (page === 'home') initHeroBackground();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
