# 典籍书架 · Book Portal

基于 [ThreeUI Bookshelf](https://threeui.com/three-js/bookshelf) 构建的交互式 3D 典籍 Portal。书架展示五本指定书目，点击书封或书目列表即可打开对应的 GitHub 仓库。

在线预览：<https://huauauaa.github.io/book-skills/>

## 功能

- 使用 ThreeUI Bookshelf / Three.js r165 渲染可交互书架。
- 展示五本中文书目：
  - 红楼梦 → <https://github.com/Huauauaa/book-hongloumeng>
  - 三国演义 → <https://github.com/Huauauaa/book-sanguoyanyi>
  - 水浒传 → <https://github.com/Huauauaa/book-shuihuzhuan>
  - 西游记 → <https://github.com/Huauauaa/book-xiyouji>
  - 毛泽东选集 → <https://github.com/Huauauaa/book-maozedongxuanji>
- 点击书封、拖拽旋转视角、滚轮切换书目。
- 响应式布局，适配桌面端与移动端。
- GitHub Pages 自动部署工作流。

## 本地开发

需要 Node.js 22 或更高版本。

```bash
npm ci
npm run dev
```

打开终端中显示的本地地址（默认 `http://localhost:5173`）。

构建生产版本：

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。

## 目录结构

```text
.
├── .github/workflows/deploy-pages.yml  # GitHub Pages 部署工作流
├── public/.nojekyll                    # 阻止 Jekyll 处理静态资源
├── src/
│   ├── components/PortalBookshelf.jsx  # ThreeUI 书架组件封装与点击跳转
│   ├── data/books.js                   # 五本书的元数据与仓库地址
│   ├── App.jsx                         # Portal 页面结构
│   ├── main.jsx                        # 应用入口
│   └── styles.css                      # 页面样式
├── index.html
├── vite.config.js                      # 构建配置与书架卷册替换
└── package.json
```

## GitHub Pages 部署

仓库已配置 `.github/workflows/deploy-pages.yml`：

1. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
2. 推送到 `main` 或 `master` 分支会自动触发部署。
3. 也可在 **Actions → Deploy to GitHub Pages** 中手动点击 **Run workflow**。

`vite.config.js` 设置了 `base: "./"`，因此构建产物使用相对资源路径，兼容 `https://<用户名>.github.io/<仓库名>/` 形式的项目站点，也可用于自定义域名。

## 技术栈

- React 19
- Vite 7
- Three.js r165
- `@designcodeio/threeui` 1.2.0
