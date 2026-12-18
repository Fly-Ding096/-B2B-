# 外贸独立站 Demo（多页面 · B2B 询盘型）

一个纯 HTML / CSS / 原生 JavaScript 写的**多页面 B2B 外贸独立站高保真 Demo**，虚构品牌为 **Verdant Outdoor**（中国佛山户外家具制造商）。
用于接单作品集：展示多页面结构、产品详情、分类筛选、询盘转化、响应式、原生 JS 交互与 SEO 结构化数据。

> ⚠️ 这是**虚构模板 / 概念演示站（Demo / Spec Site）**：品牌名、文案、联系方式、价格、评价、图片均为示例。放进 Upwork / Fiverr / 作品集时请明确标注 “Demo / Concept”，不要冒充真实客户案例或真实销量。

---

## 一、怎么在本地打开

**最简单：** 直接双击 `index.html`，用 Chrome / Edge 打开即可（所有页面、图片、跳转都在本地，无需联网也能看排版；Google 字体联网时更好看，离线自动回退系统字体）。

**推荐（改代码时用，支持热更新）：**

- VS Code 装 `Live Server` 插件，右键 `index.html` → `Open with Live Server`；
- 或命令行（需要 Python）：

```bash
cd trade-demo-site
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

---

## 二、页面结构与跳转（共 5 个页面）

| 页面 | 文件 | 作用 |
|---|---|---|
| 首页 | `index.html` | Hero、数据滚动、精选产品、B2B 服务条、优势、关于摘要、流程、客户评价、FAQ、CTA |
| 产品中心 | `products.html` | 8 个产品 + 分类筛选（All / Sofas & Sets / Dining Sets / Loungers & Chairs / Accessories），点卡片进详情 |
| 产品详情 | `product-detail.html` | 图库切换、规格表、MOQ 与参考价、数量步进器、询盘 CTA、标签页（描述 / 规格 / 包装物流 / 产品 FAQ）、相关产品 |
| 关于我们 | `about.html` | 公司故事、数据、核心优势、工厂展厅图、认证、发展历程、合作流程 |
| 联系询盘 | `contact.html` | B2B 询盘表单（产品下拉 / 数量 / 需求）、联系信息、地图占位、FAQ |

- 顶部导航和页脚在**每个 HTML 里都完整内联了一份**。这是为了保证你直接双击 `index.html`（`file://` 协议）也能正常跳转——浏览器在 `file://` 下会阻止用 `fetch` 加载公共片段。代价是改导航/页脚时要 5 个文件一起改（正式项目可用模板引擎、SSI 或构建工具解决）。
- 所有产品卡片目前都链接到同一个示例详情页 `product-detail.html`（以柚木沙发为例）。做真实站点时，复制该文件、改内容，为每个产品生成一个详情页即可。

### 多页面联动小细节

- 详情页点 **Request a Quote** 会跳到 `contact.html?product=teak-sofa`，联系页 JS 会自动选中对应产品并在留言框预填一段需求，客户不用重复打字。
- 产品中心的分类筛选是纯原生 JS（`js/main.js`），无需任何框架。

---

## 三、图片说明（已全部下载到本地 `images/`）

- 共 12 张真实户外家具图，**与文案一一对应**：柚木沙发、藤编 sectional、铸铝餐桌、相思木餐桌、泳池躺椅、藤编吊椅、遮阳伞、储物箱、工厂展厅、详情页副图等。
- 图片都在 `images/` 目录，HTML 用相对路径 `images/xxx.jpg` 引用，**不依赖外链**，整个文件夹拷走 / 打包 / 部署都不会裂图。
- 产品卡片图统一用 `object-fit: cover` 裁剪，详情页主图是 1:1 框，任何比例的图都能整齐填充。

> 图片来自公开网络搜索结果，**仅用于本 Demo 的排版演示**。正式上线或作为真实客户案例前，必须替换成你自己拍摄、客户授权或可商用（Pexels / Unsplash / Pixabay 等）的图片，避免版权风险。

---

## 四、怎么改成你自己的外贸站

### 1. 改品牌和文案
全局搜索替换 `Verdant Outdoor`、`Verdant`、`sales@verdantoutdoor.example`、`+86 138 0000 0000`、佛山地址等（5 个 HTML 都要改，`index.html` 里还有一份 JSON-LD 结构化数据）。

### 2. 改产品
- `products.html`：改每张产品卡的图片、名称、分类（`data-category`）、MOQ 文案；筛选按钮的 `data-filter` 要和卡片的 `data-category` 对应。
- 详情页：复制 `product-detail.html`，改主图/副图、标题、价格区间、规格表、MOQ、标签页内容；并把产品卡链接改成新文件名。
- 换品类（LED 灯具 / 五金 / 家居 / 汽配等）时，同步改 Hero、产品名、FAQ（MOQ、打样、交期、认证、付款方式这些 B2B 问题通用，可保留）。

### 3. 换图片
替换 `images/` 里的同名文件最省事，或改 `<img src="...">`。建议：产品主图统一 1:1 或 4:3、压缩到 200–400KB、保留准确的 `alt`（对 SEO 很重要）。

### 4. 接真实询盘表单（现在是前端演示，不会真的发邮件）
`contact.html` 里的 `#inquiryForm` 目前只做前端校验 + 成功提示。上线前二选一接入：

- **Formspree / Web3Forms**（免费额度够 Demo）：注册拿 endpoint，把表单改成 `action="https://formspree.io/f/你的ID" method="POST"`，或在 `js/main.js` 的提交逻辑里用 `fetch` 提交；
- **EmailJS / 飞书多维表格 / 企业微信机器人**：适合想直接收进自己邮箱或表格的场景。

### 5. 接 WhatsApp
把右下角浮动按钮、联系区、详情页按钮里的 `https://wa.me/8613800000000` 改成你自己的号码（国家码 + 手机号，不带 `+` 和空格）。

### 6. 地图
`contact.html` 里的 `.map-placeholder` 是占位块，正式上线时替换成 Google Maps 嵌入 iframe（或高德/百度地图）。

---

## 五、怎么免费部署成在线链接（给客户看）

任选一个，都是免费静态托管，直接把整个 `trade-demo-site` 文件夹拖上去即可（多页面 + 本地图片都支持）：

1. **Netlify Drop（最快）**：打开 <https://app.netlify.com/drop>，拖入文件夹，几秒得到 `https://xxx.netlify.app`；
2. **Vercel**：`npm i -g vercel`，在项目目录运行 `vercel`；
3. **GitHub Pages**：推到 GitHub 仓库，Settings → Pages → 选分支，得到 `https://你的用户名.github.io/仓库名/`。

> 部署后把链接放进 Upwork / Fiverr 作品集、电鸭、知无不言的服务介绍里，客户点链接就能看到可点击的多页面作品。

---

## 六、Google 运营相关（Demo 已预埋的加分项）

- ✅ 语义化 HTML（`header/nav/main/section/article/footer`，标题层级 h1→h3）
- ✅ 每个页面独立的 `title` / `meta description` / `keywords` / `canonical` / Open Graph
- ✅ JSON-LD 结构化数据：`Organization`（公司信息）、`Product`（详情页产品 + 报价）、`FAQPage`（FAQ 富媒体结果）
- ✅ 图片 `alt`、`loading="lazy"`、响应式 `viewport`、移动端汉堡菜单
- ✅ 原生 JS 交互：筛选、图库、标签页、手风琴、数字滚动、表单校验、回到顶部、滚动动画

上线后建议补齐：

1. **Google Search Console**：验证域名、提交 `sitemap.xml`，看收录和关键词；
2. **Google Analytics 4 (GA4)**：在 `</head>` 前插入 GA4 代码，跟踪询盘转化；
3. **Google Ads**：B2B 外贸适合投搜索广告（如 `outdoor furniture manufacturer`、`wholesale patio furniture`），落地页用产品页 / 联系询盘页；
4. 补 `sitemap.xml` 和 `robots.txt`；
5. 用 [PageSpeed Insights](https://pagespeed.web.dev/) 测 Core Web Vitals，图片压缩 + CDN 后分数更好。

---

## 七、怎么把它变成接单作品集

1. **截图**：桌面端、平板、手机各截几张（Hero、产品网格、详情页、表单、移动端菜单）。
2. **录屏**：录 30–60 秒，展示页面跳转、产品筛选、详情图库/标签、FAQ 展开、表单填写、移动端菜单。
3. **英文案例描述（可直接改）**：
   > “Built a multi-page B2B export website for an outdoor furniture manufacturer using semantic HTML, CSS and vanilla JavaScript. It includes a product catalog with category filtering, a product detail template with gallery/specs/MOQ, an inquiry form with validation and product pre-fill, FAQ schema markup and mobile-first responsive design. SEO-ready with JSON-LD, Open Graph and lazy-loaded imagery.”
4. **给客户看时**：优先发**在线链接**，其次录屏，最后截图。
5. **合规提醒**：作品集里标注 Demo 性质；不要把虚构的客户名、评价、销量当成真实案例；图片商用前先解决版权。

---

## 八、文件结构

```
trade-demo-site/
├── index.html            # 首页（SEO + Organization JSON-LD）
├── products.html         # 产品中心（8 产品 + 分类筛选）
├── product-detail.html   # 产品详情模板（图库/规格/标签/询盘）
├── about.html            # 关于我们（故事/工厂/认证/历程）
├── contact.html          # 联系 + B2B 询盘表单（?product= 预填）
├── css/
│   └── style.css         # 全部样式（设计系统 + 响应式 + 动画）
├── js/
│   └── main.js           # 原生 JS 交互（无依赖，多页面通用）
├── images/               # 12 张本地真实产品/工厂图
└── README.md             # 本说明
```

---

## 九、后续可以继续做的版本

- **WordPress + WooCommerce 版**：用 LocalWP 本地搭建，Astra / Hello Elementor + Elementor + WooCommerce + Yoast SEO，正好展示你“从 0 到 1 用 WordPress 建站”的主打技能（建议再做一个，和这个纯手写版搭配）。
- **Shopify 版**：面向 B2C 跨境电商时用。
- **多语言版**：English / Deutsch / Español 切换（外贸站常见需求）。
- **批量产品详情页**：用脚本或静态生成器（如 11ty / Vite）从一份产品数据批量生成详情页，避免手写重复。

有问题直接改，代码里都有中文注释。
