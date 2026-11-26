# EBJIS 中国基础培训课程 · 网站

2027 年 1 月 9—10 日，四川大学华西医院。EBJIS 首次在亚洲举办基础培训课程：骨与关节感染的基础与临床知识。

这是一个纯静态网站，无账号、无支付、无后端依赖，可直接部署到 GitHub Pages。

![首页预览](preview/home-hero.png)

## 页面

| 页面 | 文件 |
| --- | --- |
| 首页 | `index.html` |
| 成都课程 | `course.html` |
| 学习资源 | `resources.html` |
| 学术活动 | `events.html` |
| 关于分会 | `about.html` |
| 联系我们 | `contact.html` |

## 本地预览

```bash
python -m http.server 4173
```

打开 `http://localhost:4173/`。也可以直接双击 `index.html`，但建议用本地服务器。

## 部署到 GitHub Pages

1. 新建一个 **Public** 仓库，例如 `ebjis-china`（免费 GitHub Pages 需要公开仓库）。
2. 推送本目录到 `main` 分支。
3. 仓库 **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)**
   - Save
4. 等待 1—2 分钟，访问：
   - 仓库名为 `ebjis-china`：`https://<你的用户名>.github.io/ebjis-china/`
   - 仓库名为 `<你的用户名>.github.io`：`https://<你的用户名>.github.io/`

仓库内已包含 `.nojekyll`，无需构建步骤。

### 常用命令

```bash
git init -b main
git add .
git commit -m "EBJIS China 2027 Chengdu course website"
git remote add origin https://github.com/<你的用户名>/ebjis-china.git
git push -u origin main
```

## 修改内容

- `assets/js/site.config.js`：课程时间、邮箱、电话、外部链接
- `assets/js/resources.data.js`：资源库条目
- `course.html`：课程介绍、日程、讲者、报名与费用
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
├── assets/
│   ├── css/site.css
│   ├── img/                # EBJIS 标识、站点徽标
│   ├── fonts/              # Manrope + Noto Serif SC 子集
│   ├── js/
│   └── files/              # 后续授权的课程资料
├── docs/EBJIS-网站结构拆解.md
└── preview/
```

## 致谢

- 课程信息来自 EBJIS 中国基础培训课程 V8 宣传册；公开版不展示讲者照片与医院标识
- 结构参考 [EBJIS 官网](https://ebjis.org/)
- 字体：Manrope、Noto Serif SC（SIL OFL 1.1）

EBJIS 名称与标识归 European Bone and Joint Infection Society 所有；课程最终信息以主办方与会务组正式通知为准。
