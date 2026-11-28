# EBJIS 网站结构拆解与设计迁移笔记

> 抓取日期：2026-11-25  
> 参考站点：[https://ebjis.org/](https://ebjis.org/)  
> 目的：为「EBJIS China」搭建一个对外展示 + 学习资源共享的静态网站框架，重点服务 2027 年 1 月成都基础培训课程。

---

## 1. 一句话结论

EBJIS 的官网不是一个「功能很重」的网站，而是一个**结构极其清晰的学术组织门户**：

- 用 **深墨绿 + 黄色** 建立稳定的机构识别；
- 用 **超大留白 + 浅灰内容面板** 降低信息密度；
- 用 **区域分会、年会、期刊、会员** 四条主线组织内容；
- 通过 **会员系统（MemberPress）** 承接注册、缴费与会员专区；
- 前端几乎全部由 **WordPress + Elementor** 可视化搭建，页面模板复用度很高。

我们保留它的「视觉骨架」和「内容组织方式」，去掉会员、缴费、登录等重后台能力，把首期目标压缩成两件事：**课程宣传** 与 **学习资料**。

---

## 2. 技术栈与实现方式

从首页 HTML 与资源清单可以确认：

| 层 | 实际使用 |
| --- | --- |
| CMS | WordPress 7.1.5 |
| 主题 | Hello Elementor 2.8.0 |
| 页面构建 | Elementor 4.3.3 + Elementor Pro 4.3.1 |
| 会员/账户 | MemberPress 1.14.3（登录、会员档案、可能包含付费会员） |
| 表格 | WPDataTables 6.5.1.7 |
| 其他 | Extendify、Dynamic Visibility for Elementor、Elementor 图标库 |
| 字体 | Manrope（正文）、Helvetica（标题）、Poppins / Darker Grotesque / Inter（部分组件加载） |
| 容器宽度 | 1344px（Elementor kit） |
| 页头 | 顶部工具条 + 大尺寸圆形 Logo + 横向下拉导航 |
| 交互 | 原生下拉菜单、表单、会员登录；几乎无复杂前端动画 |

### 对我们的启示

1. **静态化完全够用**：当前阶段不需要 CMS 后台，纯 HTML/CSS/JS 即可上线，部署成本最低。
2. **模板化**：EBJIS 的每个内页几乎都是「色块标题 + 浅色内容面板 + 卡片网格」，我们把这套模板抽成了可复用的 CSS 组件。
3. **不要先做会员系统**：MemberPress 说明会员、登录、付费是一条独立的产品线。当前阶段用邮件承接预登记，是更轻、更可控的选择。

---

## 3. 信息架构（IA）

EBJIS 主导航：

```
About EBJIS
├── About EBJIS
├── The EBJIS Executive Committee
├── Country Delegates
├── Statutes
├── Fellowship
└── The History of EBJIS

Annual Meetings
├── EBJIS 2027（Welcome / General information / Sponsorship / Promotional Materials）
├── EBJIS-MSIS 2026
├── Event calendar
├── Newsletter
└── Past Annual Meetings

Regional Chapters
├── ABJIN（African Bone & Joint Infection Network）
│   ├── About us
│   ├── Research and data
│   ├── Clinical Guidelines and Support
│   ├── Education and training
│   └── Get involved
└── BJIN – Asia

Research
├── Publications
└── FUTURE（About us / Get Involved / Research & Data）

JBJI（外链期刊）
Membership
├── Membership
└── Member Area
```

辅助入口：Contact、Account / Login；首页另有年会 Banner、期刊卡、会员卡、页脚订阅。

### 结构特征

- **组织介绍**和**年会**占据了最大的导航权重；
- **区域分会**是 EBJIS 全球化的抓手，其中非洲分会已有完整子站结构，亚洲分会正在建设；
- **Research** 与 **JBJI** 分离：研究项目放站内，期刊导流到独立站点；
- Membership 是转化核心，有独立会员区和登录；
- 内容以「页面」为主，不是资讯流/博客型网站。

### 我们的映射

| EBJIS | 我们的页面 | 说明 |
| --- | --- | --- |
| 首页 Banner + 学会介绍 | 首页 | 聚焦成都课程，品牌介绍后置 |
| Annual Meetings | 成都课程（单独的一级页面） | 当前只有一个核心线下活动，值得给完整落地页 |
| Regional Chapters / Education | 学术活动 | 课程 + 线上病例讨论 + 国际会议 |
| Research / Publications | 学习资源 | 从「论文列表」升级为可检索的资源库 |
| About EBJIS / Committee | 关于我们 | 使命、工作方向、路线图、组织架构 |
| Contact | 联系我们 | 表单 + 邮件 + 常见问题 |
| Membership / Member Area | 不做 | 不设账户、不收费、不设会员专区 |

---

## 4. 设计系统拆解

### 4.1 颜色

Elementor 全局色板：

| Token | 色值 | 用法 |
| --- | --- | --- |
| Primary | `#FFD234` | 高亮、按钮 hover、强调色 |
| Secondary / Accent | `#046464` | 品牌主色、标题色块、按钮 |
| Accent 2 | `#FAA650` | 少量暖色点缀 |
| Headline | `#000000` | 大标题 |
| Body | `rgba(0,0,0,.6)` | 正文 |
| Light | `#FAFAFA` | 页面底色 |
| White | `#FFFFFF` | 卡片 |

整体观感：**深墨绿负责「专业/医疗/学术」，亮黄负责「注意力/行动」**，橙色只做非常轻的点缀。页面底色偏暖白，内容面板偏浅灰，形成层级。

### 4.2 字体

- 正文与按钮：Manrope（几何无衬线，现代、克制）
- 标题：Helvetica（接近系统无衬线，降低设计感，强调机构感）
- 辅助字体：Poppins、Darker Grotesque、Inter

字号特征：根字号 20px，正文偏大；标题字重不夸张；导航字号小、字距略宽。

### 4.3 形状与间距

- 按钮：`border-radius: 100px`，胶囊形，黑底白字，hover 变黄；
- 内容容器：最大 1344px，左右留白充足；
- 板块：大量上下留白，模块之间用 40–100px 的间距；
- 内容面板：浅灰 `#F2F2F2` / `#FAFAFA`，圆角很小（内页标题色块约 8px）；
- 图片：方格或 4:3，弱化装饰，强调内容。

### 4.4 页面模式

**首页**
1. 顶部工具条（Contact / Account）
2. 圆形 Logo + 横向下拉导航
3. 年会大 Banner（整张图，带外链）
4. 浅灰欢迎面板（大标题 + 文案 + Read more）
5. 两栏卡片（期刊 / 会员）
6. 页脚（Logo、社交、联系、隐私、订阅表单）

**内页**
1. 同款页头
2. **整块墨绿色标题区**（只有页面标题，短小、强识别）
3. 浅灰内容面板（What is EBJIS）
4. 卡片网格（Partners / Executive Committee / Publications）
5. 页脚

**人物页**
- 白底浅灰卡片网格，肖像黑白，姓名 + 任期 + 职务 + 单位，信息层级简单直接。

**出版物页**
- 极简列表：论文标题 + 类型标签（Study / Guideline），直接外链 PubMed / PMC。

**区域分会页**
- 品牌化子站结构：About / Research / Guidelines / Education / Get involved，五段式内容，适合复制。

### 4.5 我们继承了什么

- 墨绿 `#046464` + 亮黄 `#FFD234` 的机构色；
- 「顶部工具条 + 圆形印章式 Logo + 简洁横向导航」的页头；
- 内页「整块色块标题区」；
- 浅色内容面板、卡片网格、胶囊按钮；
- 大留白、低信息密度、少动画；
- 页脚组织：品牌 + 快速链接 + 联系 + 版权。

### 4.6 我们刻意改变了什么

| EBJIS | 我们的处理 | 原因 |
| --- | --- | --- |
| 首页大幅年会照片 Banner | 深绿底色 + 课程「票根」信息卡 | 没有授权活动照片；票根更能表达「课程/报名」 |
| 全站无衬线标题 | 中文标题用宋体（Noto Serif SC 子集），英文标签用 Manrope | 中文语境下更有学术出版感，也避免 Microsoft YaHei 的「通用后台感」 |
| 会员、登录、付费 | 全部移除 | 当前阶段不做账户系统，降低合规与维护成本 |
| 邮件订阅表单 | 预登记邮件 + 联系表单（mailto） | 无后端时最诚实的实现，避免“假表单” |
| 复杂的下拉导航 | 六个一级页面，无下拉 | 当前内容量小，扁平结构更清楚 |
| 大量英文机构信息 | 中英双语标签，中文为主 | 面向中国临床医生，同时保留国际学术气质 |

---

## 5. 会员、账户与表单（我们主动放弃的部分）

EBJIS 使用 MemberPress 承接：

- 会员登录 / 账户页；
- 会员档案与会员专区；
- 年会注册、会员费（官网写明 130 欧元/年）；
- 邮件订阅（页脚）。

这些都需要后端、支付、隐私政策、邮件服务与账号安全体系。当前阶段不做，是正确的取舍。

我们的替代方案：

- **课程预登记**：点击按钮 → 打开本地邮件客户端，自动生成包含姓名、单位、科室、职称等字段的草稿；
- **联系表单**：同样用 `mailto:`，并明确告知“不收集表单数据”；
- **资源通知**：整理中的资料可发邮件订阅上线通知；
- 没有任何账户、密码、支付或会员数据。

这也是为什么网站可以在纯静态托管上运行，且没有隐私合规负担。

---

## 6. 页面清单与内容策略

| 页面 | 核心任务 | 关键模块 |
| --- | --- | --- |
| `index.html` | 3 秒内说清「1 月成都有一门什么课」 | 课程 Hero、倒计时、四大模块、学习资源预览、分会介绍、学术日历、CTA |
| `course.html` | 让目标学员完成预登记 | 课程概览、学习目标、两天日程、讲者、报名方式、费用、会务交通、FAQ |
| `resources.html` | 让资料可被发现 | 搜索、类型筛选、12 条资源、详情弹窗、学习路径、投稿入口 |
| `events.html` | 建立学术活动的连续性 | 成都课程主推、EBJIS 2027、线上病例讨论、往期会议 |
| `about.html` | 解释「我们是谁、和 EBJIS 什么关系」 | 使命、EBJIS 介绍、工作方向、区域分会模式、路线图、组织架构、免责声明 |
| `contact.html` | 把咨询变成可处理的邮件 | 表单、会务邮箱、合作邮箱、FAQ |

### 内容优先级

1. 课程（转化）：日期、城市、适合谁、能学到什么、怎么预登记；
2. 资源（留存）：指南、文献、病例、工具，能搜到、能打开；
3. 平台（信任）：我们是谁、与 EBJIS 的关系、组织与路线图；
4. 活动（延续）：课程结束之后还有线上讨论和国际会议。

---

## 7. 技术与可维护性选择

- **纯静态**：HTML + CSS + 原生 JS，无构建步骤，任何静态托管可上线；
- **数据与视图分离**：资源库使用 `assets/js/resources.data.js`，新增资料只改数据；
- **集中配置**：邮箱、课程开始时间、外链集中在 `assets/js/site.config.js`；
- **字体子集**：中文标题使用 Noto Serif SC 子集（约 340KB WOFF2），保证跨平台观感一致；正文使用系统中文字体，平衡性能与可读性；
- **渐进增强**：无 JS 时页面主体仍可阅读；资源库、筛选和弹窗需要 JS；
- **可访问性**：跳转链接、语义化标题、键盘可操作的 tab、`dialog`、focus 样式、`prefers-reduced-motion`。

---

## 8. 参考链接

- EBJIS 首页：https://ebjis.org/
- About EBJIS：https://ebjis.org/about-ebjis/
- Regional Chapters：https://ebjis.org/regional_chapters/
- Publications：https://ebjis.org/publications/
- EBJIS 2027：https://ebjis.org/ebjis2027/
- JBJI：https://www.journal-of-bone-and-joint-infection.net/

> 本文只记录对公开页面的结构与视觉观察，不复制 EBJIS 的受版权保护内容或素材。新的站点使用自绘 SVG 徽标与自有文案。
