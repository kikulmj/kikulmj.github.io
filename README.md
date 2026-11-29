# Kiku · Night Flight Notes

Kiku 的个人网站，包含「关于」「开源作品」「博客」三个页面，并支持中英文和深浅色切换。

## 本地预览

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 编辑内容

- `index.html`：首页和「关于」内容。
- `works.html`：开源作品列表。
- `blog.html`：博客主题与空状态。
- `styles.css`：颜色、字体、布局和动效。
- `script.js`：中英文、主题和本地时间切换。

中英文内容分别位于 `data-zh` 与 `data-en` 元素中。新增内容时两边各写一份即可。

## GitHub Pages

仓库名使用 `kikulmj.github.io`，将默认分支的根目录设为 GitHub Pages 来源。发布地址为：

<https://kikulmj.github.io/>
