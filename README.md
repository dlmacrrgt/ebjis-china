# EBJIS 中国基础培训课程 · 网站

2027 年 1 月 8—10 日（1 月 8 日报到），四川大学华西医院。EBJIS 首次在亚洲举办基础培训课程：骨与关节感染的基础与临床知识。

这是一个纯静态网站，无账号、无支付、无后端依赖，可直接部署到 GitHub Pages。

全站双语：中文页面保留大面积中文，只保留人名、缩写和必要的英文专名；右上角 **EN** 进入 `/en/` 全英文版，英文页右上角 **中文** 返回。英文版为完整英文页面（含日程、讲者、资源与联系表单）。

![首页预览](preview/home-hero.png)

## 页面

| 页面 | 文件 |
| --- | --- |
| 首页 | `index.html` |
| 成都课程 | `course.html` |
| 学习资源 | `resources.html` |
| 学术活动 | `events.html` |
| 关于我们 | `about.html` |
| 联系我们 | `contact.html` |

## 本地预览

```bash
python -m http.server 4173
```

打开 `http://localhost:4173/`。也可以直接双击 `index.html`，但建议用本地服务器。

## 部署到 GitHub Pages

仓库：<https://github.com/dlmacrrgt/ebjis-china>

1. 仓库 **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)**
   - Save
2. 等待 1—2 分钟，访问：
   - `https://dlmacrrgt.github.io/ebjis-china/`

仓库内已包含 `.nojekyll`，无需构建步骤。

报名与缴费：邮件预登记；标准注册费 1,000 元，双语病历入选可享 500 元优惠；缴费方式、发票、退款与学分安排以会务通知为准。

### 常用命令

```bash
git init -b main
git add .
git commit -m "EBJIS China 2027 Chengdu course website"
git remote add origin https://github.com/dlmacrrgt/ebjis-china.git
git push -u origin main
```

## 修改内容

- `assets/js/site.config.js`：课程时间、邮箱、电话、外部链接
- `assets/js/resources.data.js`：资源库条目
- `course.html`：课程介绍、日程、讲者、预登记与费用
- `assets/css/site.css`：颜色、字体、版式
- `assets/files/`：后续授权的课程资料

## 目录

```text
.
├── index.html
├── course.html
├── resources.html
├── events.html
├── about.html
├── contact.html
├── 404.html
├── en/                     # 完整英文站点（6 页）
├── assets/
│   ├── css/site.css
│   ├── img/                # EBJIS 标识、讲者照片、站点徽标
│   ├── fonts/              # Manrope + Noto Serif SC 子集
│   ├── js/
│   └── files/              # 后续授权的课程资料
├── docs/EBJIS-网站结构拆解.md
└── preview/
```

## 致谢

- 课程信息来自中文版 V4 与英文版 V14 宣传页；讲者照片由本人提供；网页图片不含医院标识，PDF 宣传页以官方版本为准
- 结构参考 [EBJIS 官网](https://ebjis.org/)
- 字体：Manrope、Noto Serif SC（SIL OFL 1.1）

EBJIS 名称与标识归 European Bone and Joint Infection Society 所有；课程最终信息以主办方与会务组正式通知为准。
