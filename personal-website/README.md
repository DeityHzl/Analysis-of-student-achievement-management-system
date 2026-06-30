# 个人网站

一个简洁、现代的个人作品集网站，基于 [Vite](https://vite.dev/) 构建，支持明暗主题切换与响应式布局。

## 功能特性

- 首屏 Hero 展示个人介绍
- 关于我、技能栈、精选项目、联系表单等完整区块
- 明暗主题切换（自动跟随系统偏好，可手动覆盖）
- 移动端适配与汉堡菜单
- 滚动入场动画与导航高亮
- 联系表单前端校验

## 快速开始

```bash
# 进入项目目录
cd personal-website

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

开发服务器默认运行在 `http://localhost:5173`。

## 自定义内容

| 文件 | 说明 |
|------|------|
| `index.html` | 修改姓名、简介、联系方式等静态文案 |
| `src/data.js` | 修改技能列表与项目展示数据 |
| `src/style.css` | 调整颜色、字体、间距等视觉样式 |

## 部署

构建完成后，`dist/` 目录可部署到任意静态托管平台：

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

## 技术栈

- Vite 8
- 原生 HTML / CSS / JavaScript
- Google Fonts（Noto Serif SC + DM Sans）
