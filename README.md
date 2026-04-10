# GLM Design to Code

> **参考设计风格 → 生成全新可运行网页** | Powered by GLM-5V-Turbo 多模态大模型

![GLM Design to Code](https://img.shields.io/badge/GLM-5V-Turbo-Multimodal-blue) ![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8) ![License](https://img.shields.io/badge/License-MIT-green)

## 项目简介

这是一个展示 **GLM-5V-Turbo 多模态大模型** 能力的开源项目。核心功能：

1. **上传风格参考图**（你喜欢的网站截图、Figma 设计稿、手绘草图等）
2. **GLM-5V-Turbo AI 风格理解** — 读懂配色、排版、布局调性、组件风格
3. **基于参考风格，生成同类型的全新可运行网页** — 不是像素级复刻，而是灵感再创造
4. **实时预览 + 一键复制/下载**

> 就像给 AI 看一张装修参考图，它帮你盖一栋同风格的新房子。

## 三种模式（渐进式开发）

| 模式 | 功能 | 状态 |
|------|------|------|
| **Mode 1** | 参考图风格 → 生成全新网页 | ✅ 进行中 |
| Mode 2 | 旧/丑网站 → 现代化重设计 (Before/After) | 📋 规划中 |
| Mode 3 | 选择行业 → AI 生成模板站 | 📋 规划中 |

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS v3
- **AI 模型**: GLM-5V-Turbo (智谱AI 多模态大模型)
- **字体**: Inter (正文) + JetBrains Mono (代码)

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/OreeeeeeeoMax/glm-design-to-code.git

# 进入项目目录
cd glm-design-to-code

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
glm-design-to-code/
├── public/
│   └── favicon.svg              # 网站图标
├── src/
│   ├── assets/
│   │   └── demo-linear.html     # Demo: 参考 Linear 风格生成的页面 (AI生成示例)
│   ├── components/              # 可复用组件
│   ├── styles/
│   │   └── main.css             # 全局样式 + Tailwind 指令
│   ├── App.vue                  # 主应用组件 (Mode 1 核心界面)
│   └── main.js                  # 应用入口
├── index.html                   # HTML 入口
├── package.json
├── vite.config.js               # Vite 配置
├── tailwind.config.js           # Tailwind 自定义配置
└── postcss.config.js            # PostCSS 配置
```

## Demo 演示

项目内置了一个 **参考 Linear 官网风格生成** 的 Demo，展示了 GLM-5V-Turbo 理解设计风格后能生成的代码质量（非像素复刻，而是同风格再创造）：

- 深色主题 + 渐变文字效果
- 玻璃态导航栏 (Glass Morphism)
- Issue 列表 / 任务卡片组件
- Code Review 代码对比界面
- AI Agent 团队展示
- 项目时间线 / Roadmap
- 完整响应式布局

## 核心特性

### Mode 1: 风格参考 → 网页生成器

- [x] 拖拽上传 / 点击选择图片
- [x] 支持 PNG、JPG、WebP、SVG 格式
- [x] GLM-5V-Turbo 风格理解（配色识别、排版分析、调性判断）
- [x] 基于参考风格生成全新 HTML + Tailwind CSS 代码
- [x] iframe 实时预览
- [x] 代码高亮显示
- [x] 一键复制到剪贴板
- [x] 下载为独立 HTML 文件
- [x] 内置 Linear 官网风格 Demo 示例

### 风格理解能力

GLM-5V-Turbo 能够理解并再创造：
- 整体页面风格调性（深色/浅色、极简/丰富、商务/创意）
- 色彩方案（主色、背景色、渐变、透明度）
- 字体排版（字号、字重、行高、字间距）
- 组件类型与风格（按钮、卡片、表单、导航栏）
- 布局结构（Header/Hero/Features/Footer）
- 响应式断点（移动端适配）

## 部署

### Vercel (推荐)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/OreeeeeeeoMax/glm-design-to-code)

### 其他平台

```bash
npm run build
# 将 dist/ 目录部署到任意静态托管服务
```

## 相关链接

- [GLM-5V-Turbo 官方文档](https://open.bigmodel.cn/dev/howuse/glm-4v)
- [智谱 AI 开放平台](https://open.bigmodel.cn/)
- [作者 GitHub](https://github.com/OreeeeeeeoMax)

## License

MIT License © 2026 OreeeeeeeoMax

---

Built with ❤️ using [GLM-5V-Turbo](https://open.bigmodel.cn/) & Vue 3 & Tailwind CSS
