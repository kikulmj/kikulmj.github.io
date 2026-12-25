# Kiku

Kiku 的个人网站：象牙白底、墨黑与陶土点缀（Anthropic 式编辑排版），纯静态 HTML / CSS / JS，适配 GitHub Pages 直接部署。桌面端为可折叠侧边栏，手机端为顶部对称文字导航；文章页右侧提供可收起的玻璃目录抽屉。

## 页面结构

- `index.html`：重定向到 `blog.html`（无独立首页）。
- `blog.html`：博客列表页，目前收录 3 篇已发布文章。
- `blog-omarchy.html`：第三篇，《我的 Omarchy 多设备配置：媒体库、平板副屏、scrcpy 与 Tailscale》。
- `blog-luks-btrfs.html`：第二篇，《缩小 LUKS + btrfs 分区》。
- `blog-vibecoding.html`：第一篇，《关于 vibecoding 的一些经历和看法》（文末附 13 份延伸学习资源）。
- `works.html`：开源作品列表（`dler`、`dsh-jupyter`、`hohhot-temp-data-analysis`）。
- `about.html`：独立的「关于」页（简介、统计、兴趣、常用工具、Now 与联系方式）。
- `styles.css`：浅色/深色主题变量、响应式布局、玻璃顶栏与目录抽屉样式。
- `script.js`：中英文切换、深浅色与 `theme-color` 同步、侧边栏折叠、武汉实时时间、本地搜索索引、阅读进度与目录抽屉交互。
- `favicon.svg`：站点图标——一条走走停停的线，最后落成终端光标。

## 本地预览

```bash
/usr/bin/python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## GitHub Pages

发布地址：<https://kikulmj.github.io/>
