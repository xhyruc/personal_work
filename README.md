# 个人成果展示网站（中英双语纯静态版）

零构建依赖、打开即看、可直接免费部署到公网的个人成果展示网站。

## 文件说明

- `index.html`：页面结构
- `styles.css`：极简亮色专业风样式（响应式，适配桌面与手机）
- `data.js`：**唯一需要修改的内容文件**（中英双语个人信息、核心数字、成果案例、方法论文章、联系方式都在这里）
- `app.js`：中英双语切换、分类筛选、成果详情弹窗与图表渲染逻辑

## 1. 本地预览

无需安装任何依赖，两种方式二选一：

- **方式 A**：直接双击 `index.html` 用浏览器打开
- **方式 B**：在终端运行本地静态服务：
  ```bash
  cd personal-site
  python3 -m http.server 8080
  ```
  然后访问 `http://localhost:8080`

## 2. 替换成你的真实内容

打开 `data.js`，按中文注释修改即可：
1. `profile.email` 与 `profile.socials`：替换邮箱和社交链接
2. `zh` 与 `en` 下的 `hero`、`highlights`：替换个人定位与核心亮点数字
3. `projects` 数组：替换你的成果案例（每项包含卡片摘要、详情页的背景/方法/结果与示意柱状图数据）
4. `notes` 与 `about`：替换思考笔记、技能标签与经历时间线

> 提示：对外公网发布前，请确保所有数据、项目代号与业务术语均已完成脱敏。

## 3. 免费部署到公网（3 分钟上线）

### 方案 A：Cloudflare Pages（推荐，国内海外访问均较稳）
1. 在 GitHub 新建一个仓库，把 `personal-site/` 里的 4 个文件推送上去
2. 登录 [Cloudflare Pages](https://pages.cloudflare.com/) → **Create a project** → 连接该 GitHub 仓库
3. 构建命令留空，输出目录填 `/`（或如果整个目录推上去就填 `personal-site`），点击部署
4. 约 30 秒获得 `https://<你的项目名>.pages.dev` 公网 HTTPS 链接

### 方案 B：GitHub Pages（最省事）
1. 在 GitHub 新建公开仓库（如 `portfolio` 或 `<你的用户名>.github.io`），上传这 4 个文件
2. 打开仓库 **Settings → Pages → Source** 选择 `Deploy from a branch`，选 `main` 分支根目录并保存
3. 等待 1–2 分钟即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问

### 方案 C：Vercel
1. 登录 [Vercel](https://vercel.com/) → **Add New Project** → 导入 GitHub 仓库
2. 直接点击 **Deploy**，自动获得 `https://<项目名>.vercel.app`

### 绑定自定义域名（可选）
在 Cloudflare / Porkbun / Namecheap 购买个人域名（如 `yourname.me` / `yourname.dev`），在托管平台的 **Custom Domains** 中添加并按提示配置 CNAME/DNS 记录，HTTPS 证书会自动签发。
