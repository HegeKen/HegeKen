/* ============================================
   HELILAB — 合理实验室
   Main JavaScript — Routing & Interactions
   ============================================ */

// --- Project Data ---
const projects = [
  {
    id: 'hub',
    num: '01',
    name: 'MiROMs HUB',
    nameZh: '小米 ROM 聚合中心',
    tagline: '小米 / Redmi / POCO 设备 ROM 数据平台，覆盖 MIUI 与 HyperOS 全量固件信息查询。',
    description: '面向 ROM 爱好者的一站式数据平台 monorepo。前端站点基于 Nuxt 4 + Vue 3 服务端渲染，提供机型浏览、多维度筛选、每台设备的完整 ROM 分支表格与中英文更新日志；管理后台同样基于 Nuxt 4，直连 MySQL 维护设备、机型、ROM、分支、系列数据。数据由 data/ 下的 miroms 子模块自动生成，前端与数据完全解耦。',
    features: [
      '前端站点：机型浏览、品牌 / Android / 系统版本多维筛选',
      '每台设备完整 ROM 表格：正式版、开发版、运营商定制版、政企版',
      '近 7 日更新概览与中英文更新日志',
      '管理后台：直连 MySQL 维护设备 / ROM / 分支 / 系列，含数据自查',
      'monorepo 结构，web + admin + data 子模块解耦部署'
    ],
    tech: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'MySQL', 'i18n'],
    highlights: '前端 + 后台 + 数据子模块的 monorepo 架构',
    url: 'https://hub.miuier.com',
    github: 'https://github.com/HegeKen/hub.miuier.com',
    image: 'images/hub.png',
    placeholder: 'card-placeholder-hub'
  },
  {
    id: 'miroms',
    num: '02',
    name: 'miroms',
    nameZh: '小米 ROM 数据仓库',
    tagline: 'MiROMs HUB 的数据引擎——326 台设备的全量 ROM 数据与自动化采集管道。',
    description: 'MiROMs HUB 的数据底座。全部数据由纯 Python 3 管道从 MySQL 数据库自动生成，核心包负责抓取并解密小米更新服务器，覆盖 MIUI 与 HyperOS 两代系统及正式版、开发版、运营商定制版、政企版等全部分支。导出 V1 / V2 / V3 三种格式的 JSON API，提交后经 GitHub Pages 自动部署。',
    features: [
      '326 台设备 JSON，V3 全量格式同时覆盖 MIUI + HyperOS',
      '纯 Python 3 实现，零第三方依赖，模块化核心包',
      '小米更新服务器抓取与 AES 解密，自动数据同步',
      'V1 / V2 / V3 多版本 API，附中英文更新日志',
      'GitHub Pages 自动部署，前端 / 后台 / 客户端统一消费'
    ],
    tech: ['Python 3', 'AES Crypto', 'MySQL', 'JSON API', 'GitHub Pages'],
    highlights: 'V3 全量数据 API 与零依赖采集管道',
    url: 'https://api.miuier.com',
    image: 'images/miroms.png',
    github: 'https://github.com/HegeKen/miroms',
    placeholder: 'card-placeholder-miroms'
  },
  {
    id: 'hyperos',
    num: '03',
    name: 'HyperOS.fans',
    nameZh: 'HyperOS 爱好者站',
    tagline: '为小米 HyperOS（澎湃 OS）打造的非官方爱好者网站，追踪 ROM 更新与设备动态。',
    description: '一个专注于 HyperOS 生态的信息聚合站点。采用三层架构设计：Nuxt 前端负责渲染和交互，Python 数据管道从小米 API 逆向采集数据，静态 JSON 数据层通过独立 CDN 分发。覆盖 180+ 款小米/Redmi/POCO 设备。',
    features: [
      'ROM 更新追踪，覆盖十余个区域的稳定版与开发版',
      '逆向小米 OTA API 加密协议，实现自动化数据采集',
      '三层架构：前端 + 数据管道 + 静态数据层完全解耦',
      'Vuetify 4 构建的 Material Design 界面，暗色主题',
      '完整的 i18n 支持（160+ 翻译键），无障碍设计'
    ],
    tech: ['Nuxt 4', 'Vue 3', 'Vuetify 4', 'TypeScript', 'Python', 'Selenium', 'Crypto'],
    highlights: '小米 API 逆向与三层解耦架构',
    url: 'https://hyperos.fans',
    github: 'https://github.com/HegeKen/HyperOS.fans',
    image: 'images/hyperos.png',
    placeholder: 'card-placeholder-hyperos'
  },
  {
    id: 'hyperdata',
    num: '04',
    name: 'HyperData',
    nameZh: 'HyperOS 数据仓库',
    tagline: 'HyperOS.fans 的核心数据层——180+ 设备的 ROM 版本数据与自动化采集管道。',
    description: 'HyperOS.fans 网站的数据引擎。独立的 Git 仓库通过 Cloudflare Pages 托管，存储全部设备 JSON 数据和 Python 爬虫脚本。前端与数据完全解耦，数据更新后自动触发网站重新部署，无需改动任何前端代码。',
    features: [
      '180+ 设备独立 JSON 文件，涵盖 Xiaomi / Redmi / POCO 全线',
      '20+ 区域版本追踪：中国大陆、国际版、欧洲、印度等',
      'Python 爬虫管道：AES 加密通信、数据库集成、Selenium 自动化',
      'Cloudflare Pages 自动部署，Webhook 触发即时更新',
      '完整的 HyperOS 版本跨度：OS1.0 至 OS4.0，Android 13-17'
    ],
    tech: ['Python', 'AES Crypto', 'MySQL', 'Selenium', 'Cloudflare Pages', 'JSON'],
    highlights: '独立数据仓库 + 自动化采集部署管道',
    url: 'https://data.hyperos.fans',
    github: 'https://github.com/HegeKen/HyperData',
    image: 'images/hyperdata.png',
    placeholder: 'card-placeholder-hyperdata'
  },
  {
    id: 'nuxtmr',
    num: '05',
    name: 'NuxtMR',
    nameZh: 'MIUI ROM 仓库',
    tagline: '基于 Nuxt 4 构建的 MIUI 官方 ROM 下载聚合平台，覆盖数百款设备。',
    description: '一个非官方的 MIUI/HyperOS ROM 下载聚合平台。整个网站的内容完全由 JSON 数据驱动——每个设备一个独立文件，通过动态路由按需加载。数据更新与代码部署完全解耦，只需更新数据子模块即可刷新全部内容。',
    features: [
      '设备 ROM 按代号浏览，覆盖稳定版、开发版等多个分支',
      'Python 自动化爬虫从小米 OTA 服务器采集 ROM 数据',
      '完善的无障碍设计：自定义 Vue 指令同步 ARIA 状态',
      '移动端与桌面端差异化布局，响应式全适配',
      'Git Submodule 数据分离架构，前后端数据独立管理'
    ],
    tech: ['Nuxt 4', 'Vue 3', 'TypeScript', 'MDUI', 'i18n', 'Python', 'Git Submodule'],
    highlights: '数据驱动的静态内容架构',
    url: 'https://roms.miuier.com',
    github: 'https://github.com/HegeKen/NuxtMR',
    image: 'images/nuxtmr.png',
    placeholder: 'card-placeholder-nuxtmr'
  },
  {
    id: 'mrdata',
    num: '06',
    name: 'MRData',
    nameZh: 'MIUI ROM 数据仓库',
    tagline: 'NuxtMR 的数据底座——200+ 设备 ROM 数据、爬虫脚本与 CDN 资源的集合。',
    description: 'MIUI ROM 仓库网站的独立数据仓库。包含 200+ 款设备的完整 ROM 数据 JSON、Python 爬虫脚本集合以及前端静态资源。通过 data.miuier.com CDN 独立分发，支持 Cloudflare Pages 自动部署，实现了数据与前端代码的完全分离。',
    features: [
      '200+ 设备 JSON 数据文件，从小米1到最新旗舰全覆盖',
      '20+ Python 爬虫脚本：OTA、Fastboot、Recovery 全类型采集',
      'AES 加密与小米 OTA 服务器通信，逆向 API 协议',
      'Cloudflare Pages 托管 + Webhook 自动部署',
      '双语数据（中/英文），支持 MIUI 12 至 HyperOS 全版本'
    ],
    tech: ['Python', 'AES Crypto', 'Cloudflare Pages', 'JSON', 'REST API'],
    highlights: '数据与前端完全分离的静态内容架构',
    url: 'https://data.miuier.com',
    github: 'https://github.com/HegeKen/MRData',
    image: 'images/mrdata.png',
    placeholder: 'card-placeholder-mrdata'
  },
  {
    id: 'novel',
    num: '07',
    name: 'novel-proofreader',
    nameZh: 'AI 小说校对器',
    tagline: '基于 Tauri 2 的 AI 小说排版与查错桌面/移动应用，专为百万字级网络小说设计。',
    description: '一个为网络小说量身打造的 AI 辅助工具。核心挑战在于处理数百万字的超长文本——通过碎片化处理策略突破大模型上下文限制，逐段逐章分批处理。同时集成了 TTS 流式朗读、角色关系图谱可视化、AI 角色扮演等前沿功能。',
    features: [
      '碎片化处理：信号量队列控制，突破大模型上下文限制',
      'TTS 流式播放：边生成边播放，集成敏感词替换层',
      'OpenAI 兼容接口适配：DeepSeek、通义、Ollama 等',
      '跨平台 UI：React 代码同时适配桌面三栏与移动 Tab',
      '角色关系图谱：可交互网络可视化，节点拖拽与位置持久化'
    ],
    tech: ['Tauri 2', 'React 19', 'TypeScript', 'Zustand', 'Tailwind CSS', 'Vitest'],
    highlights: '百万字级文本处理与 TTS 流式架构',
    url: 'https://proofreader.helilab.cn',
    github: 'https://github.com/HegeKen/novel-proofreader',
    image: 'images/novel.png',
    placeholder: 'card-placeholder-novel'
  },
  {
    id: 'quarantine',
    num: '08',
    name: 'QuarantineRemover',
    nameZh: 'macOS 隔离移除',
    tagline: '一款 macOS 原生工具，一键移除应用隔离属性，解决"无法验证开发者"的困扰。',
    description: '一个精致的 macOS 小工具。通过调用系统 xattr 命令移除应用的隔离标记，让非 App Store 下载的应用正常运行。设计上的亮点是自定义的 Liquid Glass 视觉效果——三层动态模糊光晕模拟半透明玻璃态，零外部依赖，纯 SwiftUI 实现。',
    features: [
      '一键移除 com.apple.quarantine 隔离属性',
      '自动扫描三个系统应用目录，拖放支持',
      'Liquid Glass 视觉效果：动态模糊光晕、玻璃态卡片',
      '完整 CI/CD：GitHub Actions 自动构建 DMG 并发布',
      '零外部依赖，纯 SwiftUI + AppKit 原生实现'
    ],
    tech: ['Swift', 'SwiftUI', 'macOS', 'Xcode', 'GitHub Actions'],
    highlights: 'Liquid Glass 视觉与零依赖原生实现',
    github: 'https://github.com/HegeKen/QuarantineRemover',
    image: 'images/quarantine.png',
    placeholder: 'card-placeholder-quarantine'
  },
  {
    id: 'docsniffer',
    num: '09',
    name: 'DocSniffer',
    nameZh: '本地文件全文搜索',
    tagline: '基于 Tauri 2 + Rust + Tantivy 的跨平台本地文件搜索与内容检索桌面应用。',
    description: '一款跨平台（Windows / macOS / Linux）的本地文件全文检索工具。扫描本地目录、对文件建立 Tantivy 全文索引，支持文件名 / 路径 / 内容检索及高级查询语法，并内置基于规则（正则 / 关键词）的匹配检测。全部数据仅保存在本地。除 GUI 外还提供无 WebView 依赖的服务器模式（docsniffer-server），在采用 nightly + build-std 定制 Win7 目标后，成为 Windows 7 的官方支持途径。',
    features: [
      '目录扫描：递归遍历 + 实时进度，文件监控增量重索引',
      'Tantivy 全文索引：BM25 相关性排序，中文单字 Tokenizer',
      '多格式内容提取：Office（DOCX/XLSX/PPTX/WPS）、PDF、编码自动识别',
      '高级查询语法：path: / ext: / size: / mtime: / 排除 / OR / 短语',
      '服务器模式：单文件无 GUI 依赖，内嵌 Web 界面，支持 Windows 7'
    ],
    tech: ['Tauri 2', 'Rust', 'Tantivy', 'React 18', 'TypeScript', 'Vite 5'],
    highlights: '单文件便携 + 服务器模式兼容 Windows 7',
    github: 'https://github.com/HegeKen/DocSniffer',
    image: 'images/DocSniffer.png',
    placeholder: 'card-placeholder-docsniffer'
  },
  {
    id: 'autorunner',
    num: '10',
    name: 'AutoRunner',
    nameZh: 'Android 自动化录制回放',
    tagline: '基于 Kotlin Multiplatform + Compose Multiplatform 的原生 Android 自动化操作录制与回放应用，UI 全面采用 MIUIX。',
    description: '一个面向 Android 的自动化操作录制与回放工具。通过无障碍服务承载透明捕获层识别点击、长按、滑动与多点触控，再以 dispatchGesture 逐条回放；脚本以 .arscript（JSON）格式保存，可可视化编辑、单次或无限循环执行，并支持两段脚本并行组合运行。悬浮控制面板、黑屏挂机、超级岛状态通知与可选 Root 注入，共同覆盖长时间挂机场景。',
    features: [
      '手势录制与回放：捕获层识别点击 / 长按 / 滑动 / 多点触控',
      '可视化脚本编辑器：动作增删改排序、坐标百分比换算、实时校验',
      '单次 / 重复 / 无限循环执行，组合运行支持两段脚本并行与首轮延迟',
      '悬浮控制面板 + 黑屏挂机面板：媒体控制、通知卡片、弹窗守护',
      '小米超级岛状态通知（可选 Root 解锁），并支持 Root 输入注入'
    ],
    tech: ['Kotlin Multiplatform', 'Compose Multiplatform', 'MIUIX', 'Kotlin', 'Android'],
    highlights: '无障碍手势录制回放与小米超级岛状态集成',
    github: 'https://github.com/HegeKen/AutoRunner',
    image: 'images/AutoRunner.png',
    placeholder: 'card-placeholder-autorunner'
  },
  {
    id: 'remeet',
    num: '11',
    name: 'ReMeet',
    nameZh: '离线会议转写与翻译',
    tagline: '一款完全离线的 Android 会议转写与翻译应用，本地 GGUF 模型完成语音识别与多语言翻译，数据不出设备。',
    description: '面向隐私敏感会议场景的 Android 应用，基于 Kotlin Multiplatform + Compose Multiplatform，UI 全面采用 MIUIX Glass 组件。语音识别使用本地 Qwen3-ASR-1.7B（transcribe.cpp JNI），翻译使用本地 Hy-MT3-7B / 1.8B（llama.cpp JNI），支持 14 种目标语言。ModelLifecycleManager 在有限内存下执行「释放 ASR → 加载 MT → 批量翻译 → 释放 MT → 重载 ASR」的确定性模型切换，翻译窗口期持续缓冲 PCM，恢复后补转写不丢句；总内存 ≥ 12GB 的平板可双模型常驻。另支持会议录音导入、历史回放、SRT / VTT / TXT 导出与模型自管理。',
    features: [
      '本地 ASR：Qwen3-ASR-1.7B 经 transcribe.cpp JNI 运行，VAD 分块批处理，停顿处自然成句',
      '本地翻译：Hy-MT3-7B / 1.8B 经 llama.cpp JNI 运行，支持 14 种目标语言',
      '确定性模型切换：手机端「释放 ASR → 翻译 → 重载 ASR」，翻译期间 PCM 缓冲不丢句',
      '自适应 Glass UI：手机玻璃底栏单列卡片，平板侧栏 + 40% 原文 / 60% 译文双栏',
      '会议录音导入（SAF）与历史回放、SRT / VTT / TXT 导出、模型下载校验自管理'
    ],
    tech: ['Kotlin Multiplatform', 'Compose Multiplatform', 'MIUIX', 'llama.cpp', 'Android'],
    highlights: '全程本地推理，录音与译文不出设备',
    github: 'https://github.com/HegeKen/ReMeet',
    image: 'images/remeet.jpg',
    placeholder: 'card-placeholder-remeet'
  }
];

// --- i18n Dictionaries ---
const I18N = {
  zh: {
    'lang.switch': 'EN',
    'nav.home': '首页',
    'nav.projects': '项目',
    'nav.about': '关于',
    'home.heroLabel': '独立开发 · 技术实验',
    'home.heroDesc': '<strong>合理实验室</strong> — 一个独立开发者的技术探索空间。在这里，精密的代码与克制的设计相遇，每一个项目都是一次对「合理性」的追问。',
    'home.ctaProjects': '查看项目',
    'home.ctaAbout': '关于实验室',
    'home.statProjects': '实验项目',
    'home.statStack': '核心技术栈',
    'home.featured': '精选项目',
    'home.allProjects': '全部项目',
    'projects.subtitle': '每一个项目都是一次实验。探索合理实验室的技术实践与成果。',
    'projects.filteredBy': '标签筛选',
    'projects.clearFilter': '清除筛选',
    'projects.noMatch': '没有匹配的项目。',
    'projects.tagCount': '个项目',
    'detail.tagHint': '点击按此标签筛选项目',
    'detail.back': '返回项目列表',
    'detail.viewLarge': '查看大图',
    'detail.intro': '项目介绍',
    'detail.highlights': '核心亮点',
    'detail.tech': '技术栈',
    'detail.breakthrough': '关键突破：',
    'detail.visit': '访问线上版本',
    'common.close': '关闭',
    'about.subtitle': '合理实验室的由来、方向与联系。',
    'about.intro': '<span class="highlight">HelilAb</span>，<span class="highlight">合理实验室</span>，是一个独立开发者的技术探索空间。「合理」二字取自对工程实践的信仰——每一行代码、每一个架构决策，都应经得起推敲，找到复杂度与简洁之间的合理平衡点。<br><br>这里没有炫技式的堆砌，只有对问题的认真分析和对解决方案的克制表达。从 ROM 分发平台到 AI 辅助工具，从 Web 全栈到 macOS 原生应用，每个项目都是一次对「合理性」的实验验证。',
    'about.techTitle': '技术方向',
    'about.tech1.title': 'Web 全栈',
    'about.tech1.desc': 'Nuxt / Vue / TypeScript 生态，SSR/SSG 混合渲染，数据驱动架构',
    'about.tech2.title': '桌面 & 移动',
    'about.tech2.desc': 'Tauri (Rust + React) 跨平台应用，SwiftUI macOS 原生开发',
    'about.tech3.title': 'AI 应用',
    'about.tech3.desc': '大模型集成、碎片化长文本处理、TTS 流式播放、Prompt 工程',
    'about.tech4.title': '数据工程',
    'about.tech4.desc': 'Python 爬虫管道、API 逆向、自动化数据采集与分发',
    'about.contactTitle': '联系方式',
    'about.weibo': '微博',
    'about.miCommunity': '小米社区',
    'about.bilibili': 'B站',
    'footer.lab': '合理实验室',
    'footer.visitors': '访客',
    'footer.pageviews': '访问'
  },
  en: {
    'lang.switch': '中文',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'home.heroLabel': 'Indie Dev · Tech Experiments',
    'home.heroDesc': '<strong>HelilAb</strong> — a technical exploration space by an independent developer. Precise code meets restrained design; every project is an inquiry into what "reasonable" truly means.',
    'home.ctaProjects': 'View Projects',
    'home.ctaAbout': 'About the Lab',
    'home.statProjects': 'Experiments',
    'home.statStack': 'Core Stacks',
    'home.featured': 'Featured',
    'home.allProjects': 'All Projects',
    'projects.subtitle': 'Every project is an experiment. Exploring the engineering practice and outcomes behind HelilAb.',
    'projects.filteredBy': 'Filtered by tag',
    'projects.clearFilter': 'Clear filter',
    'projects.noMatch': 'No matching projects.',
    'projects.tagCount': 'projects',
    'detail.tagHint': 'Filter projects by this tag',
    'detail.back': 'Back to Projects',
    'detail.viewLarge': 'View full image',
    'detail.intro': 'Overview',
    'detail.highlights': 'Highlights',
    'detail.tech': 'Tech Stack',
    'detail.breakthrough': 'Key breakthrough: ',
    'detail.visit': 'Visit Live Site',
    'common.close': 'Close',
    'about.subtitle': 'The origin, focus and contact of HelilAb.',
    'about.intro': '<span class="highlight">HelilAb</span> is a technical exploration space by an independent developer. "Reasonable" reflects a belief in engineering — every line of code and every architectural decision should stand up to scrutiny, finding the right balance between complexity and simplicity.<br><br>No showy piling-up here — only careful analysis of problems and restrained expression of solutions. From ROM distribution platforms to AI-assisted tools, from full-stack web to native macOS apps, every project is an experiment in "reasonableness".',
    'about.techTitle': 'Focus Areas',
    'about.tech1.title': 'Web Full-stack',
    'about.tech1.desc': 'Nuxt / Vue / TypeScript ecosystem, hybrid SSR/SSG rendering, data-driven architecture',
    'about.tech2.title': 'Desktop & Mobile',
    'about.tech2.desc': 'Cross-platform apps with Tauri (Rust + React), native macOS development with SwiftUI',
    'about.tech3.title': 'AI Applications',
    'about.tech3.desc': 'LLM integration, chunked long-text processing, streaming TTS, prompt engineering',
    'about.tech4.title': 'Data Engineering',
    'about.tech4.desc': 'Python crawler pipelines, API reverse engineering, automated data collection & distribution',
    'about.contactTitle': 'Contact',
    'about.weibo': 'Weibo',
    'about.miCommunity': 'Mi Community',
    'about.bilibili': 'Bilibili',
    'footer.lab': 'Reasonable Lab',
    'footer.visitors': 'Visitors',
    'footer.pageviews': 'Page views'
  }
};

// English copy for project data (tagline / description / features / highlights)
const PROJECT_I18N = {
  hyperos: {
    tagline: 'An unofficial fan site for Xiaomi HyperOS, tracking ROM updates and device news.',
    description: 'An information hub focused on the HyperOS ecosystem, built on a three-layer architecture: a Nuxt frontend for rendering and interaction, a Python data pipeline that collects data by reverse-engineering Xiaomi APIs, and a static JSON data layer served via an independent CDN. Covering 180+ Xiaomi/Redmi/POCO devices.',
    features: [
      'ROM update tracking across 10+ regions, stable and dev builds',
      'Reverse-engineered Xiaomi OTA API encryption for automated data collection',
      'Three-layer architecture: frontend, data pipeline and static data layer fully decoupled',
      'Material Design UI built with Vuetify 4, dark theme',
      'Full i18n support (160+ keys) with accessible design'
    ],
    highlights: 'Xiaomi API reverse engineering and a fully decoupled three-layer architecture'
  },
  hyperdata: {
    tagline: 'The core data layer of HyperOS.fans — ROM version data for 180+ devices with an automated collection pipeline.',
    description: 'The data engine behind HyperOS.fans. An independent Git repository hosted on Cloudflare Pages, storing all device JSON data and Python crawler scripts. Frontend and data are fully decoupled — data updates automatically trigger site redeployment without touching any frontend code.',
    features: [
      '180+ individual device JSON files covering the full Xiaomi / Redmi / POCO lineup',
      '20+ region build tracking: China, Global, Europe, India, etc.',
      'Python crawler pipeline: AES encrypted communication, database integration, Selenium automation',
      'Cloudflare Pages auto-deployment with instant webhook-triggered updates',
      'Full HyperOS version span: OS1.0 to OS4.0, Android 13-17'
    ],
    highlights: 'Independent data repository + automated collection & deployment pipeline'
  },
  nuxtmr: {
    tagline: 'A MIUI official ROM download aggregator built on Nuxt 4, covering hundreds of devices.',
    description: 'An unofficial MIUI/HyperOS ROM download aggregator. All site content is fully JSON-driven — one file per device, loaded on demand via dynamic routes. Data updates and code deployment are fully decoupled: refreshing the data submodule is all it takes to refresh the entire site.',
    features: [
      'Browse device ROMs by codename across stable, dev and more branches',
      'Python crawler automation collecting ROM data from Xiaomi OTA servers',
      'Solid accessibility: custom Vue directives syncing ARIA states',
      'Distinct mobile and desktop layouts, fully responsive',
      'Git submodule data separation — frontend and data managed independently'
    ],
    highlights: 'A data-driven static content architecture'
  },
  mrdata: {
    tagline: 'The data foundation of NuxtMR — ROM data for 200+ devices, crawler scripts and CDN assets.',
    description: 'The standalone data repository of the MIUI ROM site. Contains complete ROM data JSON for 200+ devices, a collection of Python crawler scripts, and frontend static assets. Distributed independently via the data.miuier.com CDN with Cloudflare Pages auto-deployment, achieving full separation of data and frontend code.',
    features: [
      '200+ device JSON data files, from the original Xiaomi 1 to the latest flagships',
      '20+ Python crawler scripts: OTA, Fastboot and Recovery collection',
      'AES-encrypted communication with Xiaomi OTA servers via reverse-engineered APIs',
      'Cloudflare Pages hosting + webhook auto-deployment',
      'Bilingual data (Chinese/English), covering MIUI 12 through HyperOS'
    ],
    highlights: 'Fully data/frontend-separated static content architecture'
  },
  hub: {
    tagline: 'A ROM data platform for Xiaomi / Redmi / POCO devices, covering MIUI and HyperOS firmware lookup.',
    description: 'A one-stop monorepo data platform for ROM enthusiasts. The frontend site is built on Nuxt 4 + Vue 3 with server-side rendering, offering device browsing, multi-dimensional filtering, full ROM branch tables per device and bilingual changelogs; the admin console, also Nuxt 4, connects directly to MySQL to manage devices, models, ROMs, branches and series. Data is auto-generated by the miroms submodule under data/, fully decoupled from the frontend.',
    features: [
      'Frontend site: device browsing with brand / Android / OS version filters',
      'Full ROM table per device: stable, dev, carrier-customized and enterprise builds',
      'Last-7-days update overview and bilingual changelogs',
      'Admin console: direct MySQL management of devices / ROMs / branches / series with data validation',
      'Monorepo structure — web + admin + data submodule, decoupled deployment'
    ],
    highlights: 'A monorepo architecture of frontend + admin + data submodule'
  },
  miroms: {
    tagline: 'The data engine of MiROMs HUB — full ROM data for 326 devices with an automated collection pipeline.',
    description: 'The data foundation of MiROMs HUB. All data is auto-generated from a MySQL database by a pure Python 3 pipeline; the core package fetches and decrypts Xiaomi update servers, covering both MIUI and HyperOS across stable, dev, carrier-customized and enterprise branches. Exports JSON APIs in V1 / V2 / V3 formats, auto-deployed via GitHub Pages on commit.',
    features: [
      '326 device JSON files; the V3 full format covers MIUI + HyperOS',
      'Pure Python 3, zero third-party dependencies, modular core package',
      'Xiaomi update server scraping with AES decryption, automatic data sync',
      'V1 / V2 / V3 multi-version API with bilingual changelogs',
      'GitHub Pages auto-deployment, consumed uniformly by frontend / admin / clients'
    ],
    highlights: 'V3 full data API and a zero-dependency collection pipeline'
  },
  novel: {
    tagline: 'A Tauri 2 based AI novel proofreading app for desktop and mobile, designed for million-character web novels.',
    description: 'An AI assistant built for web novels. The core challenge is processing multi-million-character texts — a chunked processing strategy overcomes LLM context limits by working paragraph by paragraph, chapter by chapter. Also integrates streaming TTS reading, character relationship graph visualization and AI role-play.',
    features: [
      'Chunked processing with semaphore queue control, breaking LLM context limits',
      'Streaming TTS playback: play while generating, with a sensitive-word replacement layer',
      'OpenAI-compatible API adapters: DeepSeek, Qwen, Ollama, etc.',
      'Cross-platform UI: one React codebase for desktop three-pane and mobile tabs',
      'Character relationship graph: interactive network visualization with node dragging and persisted positions'
    ],
    highlights: 'Million-character text processing and streaming TTS architecture'
  },
  quarantine: {
    tagline: 'A native macOS tool that removes app quarantine attributes in one click, fixing "cannot verify developer" warnings.',
    description: 'A refined macOS utility. It removes the quarantine flag via the system xattr command so apps downloaded outside the App Store run normally. The design highlight is a custom Liquid Glass visual — three layers of dynamic blur glow simulating translucent glass, with zero external dependencies, pure SwiftUI.',
    features: [
      'One-click removal of the com.apple.quarantine attribute',
      'Auto-scans three system application directories with drag-and-drop support',
      'Liquid Glass visuals: dynamic blur glow, glassmorphism cards',
      'Full CI/CD: GitHub Actions builds and releases DMG automatically',
      'Zero external dependencies, pure SwiftUI + AppKit native implementation'
    ],
    highlights: 'Liquid Glass visuals and a zero-dependency native implementation'
  },
  docsniffer: {
    tagline: 'A cross-platform local file search and content retrieval desktop app built on Tauri 2 + Rust + Tantivy.',
    description: 'A cross-platform (Windows / macOS / Linux) local full-text search tool. It scans local directories, builds Tantivy full-text indexes over files, supports filename / path / content search with advanced query syntax, plus rule-based (regex / keyword) matching detection. All data stays local. Beyond the GUI it offers a WebView-free server mode (docsniffer-server); after customizing a Win7 target with nightly + build-std, it becomes the officially supported path for Windows 7.',
    features: [
      'Directory scanning: recursive traversal + live progress, file watching with incremental re-indexing',
      'Tantivy full-text index: BM25 relevance ranking, Chinese unigram tokenizer',
      'Multi-format content extraction: Office (DOCX/XLSX/PPTX/WPS), PDF, encoding auto-detection',
      'Advanced query syntax: path: / ext: / size: / mtime: / negation / OR / phrases',
      'Server mode: single file without GUI dependencies, embedded web UI, Windows 7 support'
    ],
    highlights: 'Single-file portability + server mode compatible with Windows 7'
  },
  autorunner: {
    tagline: 'A native Android automation recording and playback app built on Kotlin Multiplatform + Compose Multiplatform, with a UI fully built on MIUIX.',
    description: 'An automation recording and replay tool for Android. An accessibility service hosts a transparent capture layer that recognizes taps, long presses, swipes and multi-touch gestures, then replays them one by one via dispatchGesture. Scripts are stored as .arscript (JSON) files, can be edited visually, run once or in an endless loop, and two scripts can run in parallel as a combo. A floating control panel, blackout idle screen, Super Island status notification and optional Root injection cover long unattended sessions.',
    features: [
      'Gesture recording and playback: taps / long presses / swipes / multi-touch captured by an overlay',
      'Visual script editor: add, remove, reorder actions, absolute-to-percentage coordinates, live validation',
      'Run once, repeat or loop forever; combo mode runs two scripts in parallel with a first-round delay',
      'Floating control panel + blackout idle screen: media controls, notification cards, dialog guard',
      'Xiaomi Super Island status notification (optional Root unlock) plus optional Root input injection'
    ],
    highlights: 'Accessibility-based gesture recording/playback with Xiaomi Super Island integration'
  },
  remeet: {
    tagline: 'A fully offline Android meeting transcription and translation app — local GGUF models handle both ASR and translation, and your audio never leaves the device.',
    description: 'An Android app for privacy-sensitive meetings, built on Kotlin Multiplatform + Compose Multiplatform with a UI made entirely of MIUIX Glass components. Speech recognition runs Qwen3-ASR-1.7B locally (transcribe.cpp JNI) and translation runs Hy-MT3-7B / 1.8B locally (llama.cpp JNI), covering 14 target languages. ModelLifecycleManager performs a deterministic swap under tight memory — release ASR, load MT, batch translate, release MT, reload ASR — while PCM keeps buffering so no sentence is lost; tablets with 12GB+ RAM keep both models resident. Also supports meeting audio import, history playback, SRT / VTT / TXT export and self-managed models.',
    features: [
      'Local ASR: Qwen3-ASR-1.7B via transcribe.cpp JNI, VAD chunked batching with natural sentence breaks',
      'Local translation: Hy-MT3-7B / 1.8B via llama.cpp JNI, 14 target languages supported',
      'Deterministic model swap on phones: release ASR → translate → reload ASR, with PCM buffered so no sentence is dropped',
      'Adaptive Glass UI: glass bottom bar with single-column cards on phones; rail plus 40% source / 60% translation columns on tablets',
      'Meeting audio import (SAF), history playback, SRT / VTT / TXT export and self-managed model downloads with checksum verification'
    ],
    highlights: 'Fully on-device inference — audio and transcripts never leave the device'
  }
};

// --- Language State ---
let lang = localStorage.getItem('helilab-lang') === 'en' ? 'en' : 'zh';

function t(key) {
  return I18N[lang][key] ?? I18N.zh[key] ?? key;
}

// Localized project field: English copy when available, otherwise the original
function pt(project, field) {
  if (lang === 'en' && PROJECT_I18N[project.id] && PROJECT_I18N[project.id][field] != null) {
    return PROJECT_I18N[project.id][field];
  }
  return project[field];
}

function applyStaticI18n() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = lang === 'en' ? 'HelilAb — Reasonable Lab' : 'HelilAb | 合理实验室';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = t(el.dataset.i18n);
    if (value != null) el.textContent = value;
  });
}

function setLang(next) {
  if (next === lang) return;
  lang = next;
  localStorage.setItem('helilab-lang', lang);
  applyStaticI18n();
  navigate();
}

// --- DOM References ---
const app = document.getElementById('app');
const navLinks = document.querySelectorAll('.nav-link');
const navMobileLinks = document.querySelectorAll('.nav-mobile-link');

// --- Responsive image helpers ---
function isMobileViewport() {
  return window.matchMedia('(max-width: 768px)').matches;
}

function mobileImageFor(project) {
  if (!project.image) return null;
  return project.image.replace(/(\.[a-z0-9]+)$/i, '_mobile$1');
}

// Display image: prefer the dedicated mobile shot on small screens, fall back to the original
function displayImage(project) {
  if (isMobileViewport()) {
    const mobile = mobileImageFor(project);
    if (mobile) return mobile;
  }
  return project.image;
}

// Inline onerror handler: swap to the original image if the mobile shot is not yet provided
const imgFallback = (project) =>
  `onerror="if(this.src!==this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback}" data-fallback="${project.image}"`;

// --- Router ---
function getRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1);
  return path;
}

function navigate() {
  const path = getRoute();
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update active nav
  updateActiveNav(path);

  // Route
  if (path === '/' || path === '') {
    renderHome();
  } else if (path === '/projects' || path.startsWith('/projects?')) {
    const query = path.includes('?') ? path.slice(path.indexOf('?') + 1) : '';
    renderProjects(new URLSearchParams(query).get('tag'));
  } else if (path === '/about') {
    renderAbout();
  } else if (path.startsWith('/project/')) {
    const id = path.split('/project/')[1];
    renderDetail(id);
  } else {
    renderHome();
  }

  // Setup scroll animations after render
  requestAnimationFrame(() => {
    setupScrollReveal();
    renderVisits();
  });
}

function updateActiveNav(path) {
  let activePage = 'home';
  if (path.startsWith('/projects')) activePage = 'projects';
  else if (path.startsWith('/about')) activePage = 'about';
  else if (path.startsWith('/project/')) activePage = 'projects';

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === activePage);
  });
  navMobileLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === activePage);
  });
}

// --- Page Renderers ---

function renderHome() {
  const featured = projects.slice(0, 3);

  app.innerHTML = `
    <div class="page home">
      <section class="hero">
        <div class="hero-left">
          <div class="hero-label reveal">${t('home.heroLabel')}</div>
          <h1 class="hero-title reveal reveal-delay-1">
            HELIL<span class="accent">AB</span>
          </h1>
          <p class="hero-desc reveal reveal-delay-2">
            ${t('home.heroDesc')}
          </p>
          <div class="hero-cta reveal reveal-delay-3">
            <a href="#/projects" class="btn-primary">
              ${t('home.ctaProjects')}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#/about" class="btn-ghost">${t('home.ctaAbout')}</a>
          </div>
        </div>
        <div class="hero-right reveal reveal-delay-2">
          <div class="hero-grid-bg" aria-hidden="true"></div>
          <div class="hero-stat">
            <span class="hero-stat-num">${projects.length}</span>
            <span class="hero-stat-label">${t('home.statProjects')}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">6</span>
            <span class="hero-stat-label">${t('home.statStack')}</span>
          </div>
          <div class="hero-coords">
            <span>STATUS</span> &nbsp; ACTIVE<br>
            <span>FOCUS</span> &nbsp;&nbsp; Full-stack · Desktop · Mobile<br>
            <span>STACK</span> &nbsp;&nbsp; Vue · React · Swift · Rust · Python
          </div>
        </div>
      </section>

      <section class="featured">
        <div class="section-header reveal">
          <span class="section-label">${t('home.featured')}</span>
          <a href="#/projects" class="section-link">
            ${t('home.allProjects')}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
        <div class="featured-grid">
          ${featured.map((p, i) => renderProjectCard(p, i)).join('')}
        </div>
      </section>

      ${footerHtml()}
    </div>
  `;
}

function renderProjects(tag) {
  // Only honour a tag that actually exists in the data set
  const activeTag = tag && projects.some(p => p.tech.includes(tag)) ? tag : null;
  const list = activeTag ? projects.filter(p => p.tech.includes(activeTag)) : projects;

  app.innerHTML = `
    <div class="page projects-page">
      <div class="page-header reveal">
        <h1 class="page-title">Projects</h1>
        <p class="page-subtitle">${t('projects.subtitle')}</p>
      </div>
      ${activeTag ? `
        <div class="tag-filter reveal">
          <span class="tag-filter-label">${t('projects.filteredBy')}</span>
          <span class="tag-filter-value">${activeTag}</span>
          <span class="tag-filter-count">${list.length} ${t('projects.tagCount')}</span>
          <a href="#/projects" class="tag-filter-clear">${t('projects.clearFilter')}</a>
        </div>
      ` : ''}
      ${list.length ? `
        <div class="projects-list-grid">
          ${list.map((p, i) => renderProjectCard(p, i)).join('')}
        </div>
      ` : `<p class="tag-filter-empty">${t('projects.noMatch')}</p>`}
      ${footerHtml(48)}
    </div>
  `;
}

function renderDetail(id) {
  const project = projects.find(p => p.id === id);
  if (!project) {
    renderHome();
    return;
  }

  // Determine placeholder gradient for detail visual
  const gradients = {
    hyperos: 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #0d1117 100%)',
    hyperdata: 'linear-gradient(135deg, #0d1117 0%, #0d1a2e 50%, #0d1117 100%)',
    nuxtmr: 'linear-gradient(135deg, #0d1117 0%, #1a1a2e 50%, #0a2540 100%)',
    mrdata: 'linear-gradient(135deg, #0d1117 0%, #1a1520 50%, #0d1117 100%)',
    hub: 'linear-gradient(135deg, #0d1117 0%, #1a1520 50%, #0d1117 100%)',
    miroms: 'linear-gradient(135deg, #0d1117 0%, #0d1a2e 50%, #0d1117 100%)',
    novel: 'linear-gradient(135deg, #0d1117 0%, #1a1025 50%, #0d1117 100%)',
    quarantine: 'linear-gradient(135deg, #0d1117 0%, #0d1f2d 50%, #0d1117 100%)',
    docsniffer: 'linear-gradient(135deg, #0d1117 0%, #1a1a2e 50%, #0d1117 100%)',
    autorunner: 'linear-gradient(135deg, #0d1117 0%, #1a1025 50%, #0d1117 100%)',
    remeet: 'linear-gradient(135deg, #0d1117 0%, #101c33 50%, #0d1117 100%)'
  };

  app.innerHTML = `
    <div class="page detail-page">
      <a href="#/projects" class="detail-back reveal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        ${t('detail.back')}
      </a>

      <div class="detail-header">
        <div class="detail-num reveal">${project.num}</div>
        <h1 class="detail-title reveal reveal-delay-1">${project.name}</h1>
        <p class="detail-tagline reveal reveal-delay-2">${pt(project, 'tagline')}</p>
      </div>

      <div class="detail-visual reveal">
        ${project.image
          ? `<div class="detail-visual-placeholder detail-visual-zoom" data-lightbox="${project.image}" role="button" tabindex="0" aria-label="${t('detail.viewLarge')}">
              <img src="${displayImage(project)}" alt="${project.name}" ${imgFallback(project)}>
            </div>`
          : `<div class="detail-visual-placeholder" style="background: ${gradients[project.id]}"><span class="detail-visual-label">DEMO / SCREENSHOT</span></div>`
        }
      </div>

      <div class="detail-grid">
        <div class="reveal">
          <h3 class="detail-section-title">${t('detail.intro')}</h3>
          <div class="detail-text">
            <p>${pt(project, 'description')}</p>
          </div>
        </div>
        <div class="reveal reveal-delay-1">
          <h3 class="detail-section-title">${t('detail.highlights')}</h3>
          <ul class="detail-list">
            ${pt(project, 'features').map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="reveal">
        <h3 class="detail-section-title">${t('detail.tech')}</h3>
        <div class="detail-meta" style="margin-top: 0;">
          ${project.tech.map(tag => `<a class="detail-tag" href="#/projects?tag=${encodeURIComponent(tag)}" title="${t('detail.tagHint')}">${tag}</a>`).join('')}
        </div>
        <div class="detail-text" style="margin-top: 16px;">
          <p><strong style="color: var(--accent);">${t('detail.breakthrough')}</strong>${pt(project, 'highlights')}</p>
        </div>
      </div>

      ${(project.url || project.github) ? `
        <div class="detail-links reveal">
          ${project.url ? `
            <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn-primary">
              ${t('detail.visit')}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          ` : ''}
        ${project.github ? `
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="detail-github-link reveal reveal-delay-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
            <span class="detail-github-repo">${project.github.replace('https://github.com/', '')}</span>
          </a>
        ` : ''}
        </div>
      ` : ''}

      ${footerHtml(48)}
    </div>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <div class="page about-page">
      <div class="page-header reveal">
        <h1 class="page-title">About</h1>
        <p class="page-subtitle">${t('about.subtitle')}</p>
      </div>

      <div class="about-grid">
        <div class="reveal">
          <p class="about-intro">
            ${t('about.intro')}
          </p>
        </div>

        <div class="reveal reveal-delay-1">
          <div class="about-section">
            <h3 class="about-section-title">${t('about.techTitle')}</h3>
            <div class="about-tech-grid">
              <div class="about-tech-card">
                <h4>${t('about.tech1.title')}</h4>
                <p>${t('about.tech1.desc')}</p>
              </div>
              <div class="about-tech-card">
                <h4>${t('about.tech2.title')}</h4>
                <p>${t('about.tech2.desc')}</p>
              </div>
              <div class="about-tech-card">
                <h4>${t('about.tech3.title')}</h4>
                <p>${t('about.tech3.desc')}</p>
              </div>
              <div class="about-tech-card">
                <h4>${t('about.tech4.title')}</h4>
                <p>${t('about.tech4.desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="about-contact reveal">
        <h3 class="about-section-title">${t('about.contactTitle')}</h3>
        <div class="contact-links">
          <a href="mailto:hegeken@foxmail.com" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <span class="label">Email</span>
            <span>hegeken@foxmail.com</span>
          </a>
          <a href="https://github.com/HegeKen" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
            <span class="label">GitHub</span>
            <span>github.com/HegeKen</span>
          </a>
          <a href="https://gitlab.com/HegeKen" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 12l10 10 10-10L12 2z"/><path d="M12 2v20"/><path d="M2 12h20"/></svg>
            <span class="label">GitLab</span>
            <span>gitlab.com/HegeKen</span>
          </a>
          <a href="https://weibo.com/Heliljan" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 118 0c0 2-1.5 3-3 4"/><circle cx="17" cy="7" r="1.5" fill="currentColor"/></svg>
            <span class="label">${t('about.weibo')}</span>
            <span>weibo.com/Heliljan</span>
          </a>
          <a href="https://web.vip.miui.com/page/info/mio/mio/homePage?uid=311975809" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
            <span class="label">${t('about.miCommunity')}</span>
            <span>${t('about.miCommunity')}</span>
          </a>
          <a href="https://space.bilibili.com/19940729" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M10 9l4 0"/><path d="M7 4l2 4"/><path d="M17 4l-2 4"/><path d="M8 18l1-3"/><path d="M16 18l-1-3"/></svg>
            <span class="label">${t('about.bilibili')}</span>
            <span>bilibili.com/19940729</span>
          </a>
          <a href="https://www.helilab.cn" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
            <span class="label">Website</span>
            <span>www.helilab.cn</span>
          </a>
          <a href="https://github.com/HegeKen/HegeKen" target="_blank" rel="noopener noreferrer" class="contact-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            <span class="label">Source</span>
            <span>github.com/HegeKen/HegeKen</span>
          </a>
        </div>
      </div>

      ${footerHtml(48)}
    </div>
  `;
}

function renderProjectCard(project, index) {
  const imageHtml = project.image
    ? `<div class="card-image-placeholder"><img src="${displayImage(project)}" alt="${project.name}" loading="lazy" ${imgFallback(project)}></div>`
    : `<div class="card-image-placeholder ${project.placeholder}"></div>`;
  return `
    <a href="#/project/${project.id}" class="project-card reveal ${index > 0 ? 'reveal-delay-' + Math.min(index, 5) : ''}" data-id="${project.id}">
      <div class="card-header">
        <span class="card-num">${project.num}</span>
        <svg class="card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M7 17L17 7M17 7H7M17 7v10"/>
        </svg>
      </div>
      <h3 class="card-title">${project.name}</h3>
      <p class="card-desc">${pt(project, 'tagline')}</p>
      <div class="card-tags">
        ${project.tech.slice(0, 4).map(tag => `<span class="card-tag">${tag}</span>`).join('')}
      </div>
      ${imageHtml}
    </a>
  `;
}

// --- Footer ---
function footerHtml(marginTop) {
  return `
    <footer class="site-footer"${marginTop ? ` style="margin-top: ${marginTop}px;"` : ''}>
      <span class="footer-text">&copy; 2026 <span class="accent">HelilAb</span> ${t('footer.lab')}</span>
      <span class="footer-text footer-visit">
        ${t('footer.visitors')} <span id="busuanzi_value_site_uv" data-visit="site_uv">—</span>
        · ${t('footer.pageviews')} <span id="busuanzi_value_site_pv" data-visit="site_pv">—</span>
      </span>
      <span class="footer-text">Built with precision & restraint</span>
    </footer>
  `;
}

// --- Visit Count (Busuanzi) ---
const visitStore = {};
let visitPoll = 0;

function captureBusuanzi() {
  [['site_pv', 'busuanzi_value_site_pv'], ['site_uv', 'busuanzi_value_site_uv']].forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const v = el.textContent.trim();
    if (v && v !== '—') visitStore[key] = v;
  });
  return !!visitStore.site_pv && !!visitStore.site_uv;
}

function renderVisits() {
  captureBusuanzi();
  Object.entries(visitStore).forEach(([key, v]) => {
    document.querySelectorAll(`[data-visit="${key}"]`).forEach(node => {
      node.textContent = v;
    });
  });
}

function initVisits() {
  renderVisits();
  const timer = setInterval(() => {
    if (renderVisits() || ++visitPoll > 60) clearInterval(timer);
  }, 1000);
}

// --- Lightbox (Fullscreen image viewer) ---
function openLightbox(src, alt) {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', alt || t('detail.viewLarge'));
  overlay.innerHTML = `
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <button class="lightbox-close" data-lightbox-close aria-label="${t('common.close')}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    <figure class="lightbox-figure">
      <img src="${src}" alt="${alt || ''}">
    </figure>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  overlay.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);
  overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
  requestAnimationFrame(() => overlay.classList.add('lightbox-open'));
}

function closeLightbox() {
  const overlay = document.querySelector('.lightbox');
  if (!overlay) return;
  overlay.classList.remove('lightbox-open');
  document.body.style.overflow = '';
  setTimeout(() => overlay.remove(), 300);
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-lightbox]');
  if (trigger) {
    e.preventDefault();
    openLightbox(trigger.dataset.lightbox, trigger.getAttribute('aria-label') || '');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    return;
  }
  const trigger = e.target.closest('[data-lightbox]');
  if (e.key === 'Enter' || e.key === ' ') {
    if (trigger) {
      e.preventDefault();
      openLightbox(trigger.dataset.lightbox, trigger.getAttribute('aria-label') || '');
    }
  }
});

// --- Scroll Reveal ---
function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');

  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// --- Init ---
const mqMobile = window.matchMedia('(max-width: 768px)');
let isMobile = mqMobile.matches;

window.addEventListener('hashchange', navigate);
window.addEventListener('DOMContentLoaded', () => {
  navigate();
  initVisits();
});

// --- Language Switch Binding ---
document.querySelectorAll('[data-lang-switch]').forEach(btn => {
  btn.addEventListener('click', () => setLang(lang === 'zh' ? 'en' : 'zh'));
});
applyStaticI18n();

// Re-render when crossing the mobile breakpoint so the correct (mobile/original) image is used
mqMobile.addEventListener('change', (e) => {
  if (e.matches !== isMobile) {
    isMobile = e.matches;
    navigate();
  }
});

// Handle initial load
if (!window.location.hash) {
  window.location.hash = '#/';
} else {
  navigate();
}
