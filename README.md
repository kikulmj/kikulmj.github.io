# Kiku

Kiku 的个人网站：象牙白底、墨黑与陶土点缀（Anthropic 式编辑排版），衬线标题、大留白；纯静态 HTML / CSS / JS，适配 GitHub Pages 直接部署。手机端为底部标签栏导航。

## 页面结构

- `index.html`：首页（站内实时搜索栏、最新文章入口、精选开源作品、关于页入口）。
- `works.html`：开源作品列表（`dler`、`dsh-jupyter`、`hohhot-temp-data-analysis`）。
- `blog.html`：博客列表页，支持分类筛选。
- `blog-luks-btrfs.html`：第二篇，缩小 LUKS + btrfs 分区。
- `blog-vibecoding.html`：第一篇博客《关于 vibecoding 的一些经历和看法》（整理自 6 页原创 PDF 手稿，含阅读进度条、目录高亮与 13 份延伸学习资源）。
- `about.html`：独立的「关于」页（个人简介、基本信息、常用工具与方向、`最近在忙` 时间线）。
- `styles.css`：浅色/深色主题变量、可折叠侧边栏、搜索栏与响应式布局。
- `script.js`：中英文切换、深浅色切换、侧边栏折叠、武汉实时时间、本地实时搜索（支持 `/` 聚焦、`Esc` 清空）与阅读进度。
- `favicon.svg`：站点图标——一条走走停停的线，最后落成终端光标。

## 本地预览

```bash
/usr/bin/python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## GitHub Pages

发布地址：<https://kikulmj.github.io/>
