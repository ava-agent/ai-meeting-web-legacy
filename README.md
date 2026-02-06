# 一站式会议助手 - Web应用

基于AI技术的会议策划平台，帮助用户快速生成会议全链路内容，包括海报、演讲稿、议程、伴手礼等。

## 🚀 功能特性

- **AI智能生成**：基于先进AI技术，一键生成专业级会议内容
- **全链路策划**：从会议主题到执行细节，全程AI辅助策划
- **创意海报设计**：自动生成精美会议海报，支持多种风格定制
- **智能议程安排**：AI优化会议流程，确保时间安排合理高效
- **模板库**：丰富的会议模板，快速开始策划
- **用户中心**：个人项目管理和使用统计

## 🛠️ 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式框架**：Tailwind CSS
- **路由管理**：React Router
- **图标库**：Heroicons + Lucide React
- **HTTP客户端**：Axios

## 📦 安装运行

### 环境要求

- Node.js >= 16
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
src/
├── components/          # 通用组件
│   ├── Header.tsx      # 页面头部
│   └── Footer.tsx      # 页面底部
├── pages/              # 页面组件
│   ├── HomePage.tsx    # 首页
│   ├── LoginPage.tsx   # 登录页
│   ├── RegisterPage.tsx # 注册页
│   ├── Dashboard.tsx   # 用户控制台
│   ├── MeetingPlanner.tsx # 会议策划器
│   └── Templates.tsx   # 模板库
├── App.tsx            # 主应用组件
├── main.tsx          # 应用入口
└── index.css         # 全局样式
```

## 🎯 核心功能

### 1. 会议策划器 (MeetingPlanner)
- 输入会议基本信息（主题、日期、地点、描述等）
- AI自动生成会议议程
- 生成演讲稿内容
- 设计宣传海报
- 推荐伴手礼方案

### 2. 模板库 (Templates)
- 多种会议类型模板
- 模板分类筛选
- 用户评价和使用统计
- 一键使用模板

### 3. 用户中心 (Dashboard)
- 项目管理
- 使用统计
- 快速操作入口

## 🔧 开发说明

### 代码规范

- 使用 TypeScript 进行类型检查
- 遵循 ESLint 配置的代码规范
- 使用 Tailwind CSS 进行样式设计
- 组件采用函数式组件 + Hooks

### 组件设计原则

- 可复用性：组件应设计为可复用的
- 单一职责：每个组件只负责一个功能
- 样式隔离：使用 Tailwind 的实用类确保样式不冲突

## 📋 后续计划

- [ ] 集成真实AI API
- [ ] 添加用户认证系统
- [ ] 实现数据持久化
- [ ] 添加支付功能
- [ ] 移动端响应式优化
- [ ] 多语言支持

## 📄 许可证

本项目采用 MIT 许可证。